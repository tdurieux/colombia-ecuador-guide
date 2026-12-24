"""Channels-last GPU waveform decoder for the causal Fish S1 DAC in MLX Audio 0.6.13."""

import mlx.core as mx
import numpy as np
from mlx_audio.codec.models.fish_s1_dac.fish_s1_dac import (
    CausalWNConv1d, CausalWNConvTranspose1d, DecoderBlock, ResidualUnit, Snake1d,
)


@mx.compile
def _snake(x, alpha):
    y = mx.sin(x * alpha)
    return x + (y * y) / alpha


class FastDecoder:
    """Keep the original quantizer. Run the convolutional decoder in FP16."""

    def __init__(self, codec):
        self.codec = codec
        self.weights = {}
        for layer in codec.decoder.modules():
            if isinstance(layer, Snake1d):
                self.weights[id(layer)] = layer.alpha.reshape(-1).astype(mx.float16)
            elif isinstance(layer, (CausalWNConv1d, CausalWNConvTranspose1d)):
                conv = layer.conv.conv
                if conv.groups != 1 or conv.padding != 0:
                    raise ValueError("Unsupported DAC convolution")
                w = layer._weight().astype(mx.float16).transpose(0, 2, 1)
                if isinstance(layer, CausalWNConvTranspose1d):
                    if w.shape[1] != 2 * conv.stride or conv.dilation != 1:
                        raise ValueError("Expected two overlapping output blocks")
                elif conv.stride != 1:
                    raise ValueError("Expected unit stride")
                self.weights[id(layer)] = (
                    mx.contiguous(w.reshape(w.shape[0], -1)), layer.bias.astype(mx.float16)
                )
        mx.eval(list(self.weights.values()))

    def _step(self, layer, x):
        key = id(layer)
        if isinstance(layer, Snake1d):
            return _snake(x, self.weights[key])
        if isinstance(layer, CausalWNConvTranspose1d):
            # Each input contributes to exactly two adjacent stride-wide blocks.
            # Multiply once, add the overlap, and carry the final half forward.
            weight, bias = self.weights[key]
            stride = layer.conv.stride
            y = (x @ weight).reshape(x.shape[0], x.shape[1], 2, stride, bias.size)
            first = y[:, :, 0]
            prev = self.state.get(key, mx.zeros_like(first[:, :1]))
            self.state[key] = mx.contiguous(y[:, -1:, 1])
            summed = first + mx.concatenate([prev, y[:, :-1, 1]], axis=1)
            return summed.reshape(x.shape[0], -1, bias.size) + bias
        if isinstance(layer, CausalWNConv1d):
            weight, bias = self.weights[key]
            pad = layer.conv.padding
            if pad == 0:
                return mx.addmm(bias, x, weight.T)
            # Convert a dilated causal convolution into a matrix multiply.
            # The saved left context makes the last window end at the last sample.
            batch, length, channels = x.shape
            conv = layer.conv.conv
            buf = self.state.get(key, mx.zeros((batch, pad, channels), dtype=x.dtype))
            x = mx.contiguous(mx.concatenate([buf, x], axis=1))
            self.state[key] = mx.contiguous(x[:, -pad:])
            windows = mx.as_strided(
                x, shape=(batch, length, conv.kernel_size, channels),
                strides=((length + pad) * channels, channels, conv.dilation * channels, 1),
            )
            return windows.reshape(batch, length, -1) @ weight.T + bias
        if isinstance(layer, (ResidualUnit, DecoderBlock)):
            y = x
            for sub in layer.block:
                y = self._step(sub, y)
            return y + x if isinstance(layer, ResidualUnit) else y
        return layer(x)

    def __call__(self, codes):
        self.state = {}
        self.codec.reset_streaming_state()
        out = []
        for i in range(0, len(codes), 64):
            chunk = mx.array(codes[i:i + 64].T)[None]
            z = self.codec.quantizer.decode_step(chunk)
            x = z.transpose(0, 2, 1).astype(mx.float16)
            for layer in self.codec.decoder.model:
                x = self._step(layer, x)
            out.append(np.asarray(x.astype(mx.float32)).ravel())
        pcm = np.concatenate(out)
        if len(pcm) != len(codes) * self.codec.frame_length or not np.isfinite(pcm).all():
            raise ValueError("Invalid fast DAC output")
        return pcm
