"""Batched Fish Drama 3 decoder for mlx-audio 0.6.13 on Apple silicon."""

import mlx.core as mx
import numpy as np
from mlx_audio.tts.models.fish_drama3 import drama3 as d


def _prefill(model, voice, texts):
    rows = [model.build_frames(voice.references, [], text) for text in texts]
    offset = rows[0][1]
    caches = model._start_caches(rows[0][0], offset, voice)
    # Share the precomputed voice prompt, then give each row its own state.
    for group in caches:
        for cache in group:
            cache.state = [mx.repeat(x, len(rows), axis=0) for x in cache.state]

    common = min(len(x) for x, _ in rows)
    frames = mx.stack([x[:common] for x, _ in rows])
    backbone, tower = caches
    chunk = frames[:, offset:]
    hidden = model.backbone.model(None, cache=backbone, input_embeddings=model._embed(chunk))
    model.tower.prefill(hidden[:, :-1], chunk[:, :-1], chunk[:, 1:], tower)
    mx.eval(hidden, [cache.state for group in caches for cache in group])

    # The prompts have different lengths. Feed the remaining text tokens while
    # shorter rows start speaking. No padding tokens ever enter attention.
    delays = [len(x) - common for x, _ in rows]
    tail = np.zeros((max(delays), len(rows)), np.int32)
    for i, (x, _) in enumerate(rows):
        tail[:delays[i], i] = np.asarray(x[common:, 0])
    state = hidden[:, -1:], frames[:, -1:], frames[:, -d.RAS_WINDOW:, 0]
    return caches, state, delays, mx.array(tail)


def _step(model, caches, state, forced=None):
    """Same sampling as Drama 3's _step, with independent repetition histories."""
    hidden, previous, history = state
    backbone, tower = caches
    logits = model.semantic_head(hidden[:, 0]).astype(mx.float32)

    def draw(temperature, k, p):
        ids = d.sample_top_k_top_p(logits, temperature, k, p, keep_crossing=True)
        return model._candidate_ids[ids]

    first = draw(d.DEFAULT_TEMPERATURE, d.DEFAULT_TOP_K, d.DEFAULT_TOP_P)
    retry = draw(d.RAS_TEMPERATURE, d.RAS_TOP_K, d.RAS_TOP_P)
    repeated = (history == first[:, None]).any(axis=1)
    main = mx.where(repeated & model.tower.is_semantic(first), retry, first)
    if forced is not None:
        mask, tokens = forced
        main = mx.where(mask, tokens, main)
    semantic = model.tower.is_semantic(main)[:, None]
    c0 = mx.clip(main - model.semantic_begin, 0, model.tower.vocab_size - 1)

    def sample(head):
        return d.sample_top_k_top_p(
            head[:, 0], d.DEFAULT_TEMPERATURE, d.CODEBOOK_TOP_K, d.DEFAULT_TOP_P
        )[:, None]

    codes = model.tower.residual_codes(hidden, c0[:, None], semantic, previous, tower, sample)
    audio = mx.concatenate(codes, axis=1)
    if forced is not None:
        audio = mx.where(mask[:, None], 0, audio)
    frame = mx.concatenate([main[:, None], audio], axis=1)[:, None].astype(mx.int32)
    hidden = model.backbone.model(None, cache=backbone, input_embeddings=model._embed(frame))
    history = mx.concatenate([history[:, 1:], main[:, None]], axis=1)
    mx.async_eval(hidden, frame, history, main)
    return (hidden, frame, history), main


def generate_codes(model, voice, texts):
    """Return one [frames, codebooks] array per text, or None for a failed take."""
    caches, state, delays, tail = _prefill(model, voice, texts)
    lengths = mx.array(delays)
    active = list(range(len(texts)))
    output = [None] * len(texts)
    # A missing EOS must not keep the entire batch running indefinitely.
    limits = [delay + 100 + 17 * len(text.split()) for delay, text in zip(delays, texts)]
    frames = []

    def advance(i, state):
        forced = (lengths > i, tail[i]) if i < len(tail) else None
        return _step(model, caches, state, forced)

    pending = advance(0, state)
    done = set()
    for i in range(max(limits)):
        state, main = pending
        # Queue the next step before synchronizing on this step's stop tokens.
        pending = advance(i + 1, state)
        frame = np.asarray(state[1])[:, 0]
        frames.append(frame)
        for j, token in enumerate(main.tolist()):
            row = active[j]
            if j in done or i < delays[row]:
                continue
            if token == model.eos_id or i + 1 >= limits[row]:
                done.add(j)
                if token == model.eos_id and i > delays[row]:
                    end = i - int(frames[i - 1][j, 0] == model.semantic_begin)
                    if end > delays[row]:
                        output[row] = np.stack([f[j, 1:] for f in frames[delays[row]:end]])
        if len(done) == len(active):
            break
        # Compact only once enough rows finish to justify copying KV state.
        if i >= len(tail) and len(done) * 4 >= len(active):
            keep = [j for j in range(len(active)) if j not in done]
            idx = mx.array(keep)
            for group in caches:
                for cache in group:
                    cache.state = [a[idx] for a in cache.state]
            state, main = pending
            pending = tuple(x[idx] for x in state), main[idx]
            frames = [f[keep] for f in frames]
            active = [active[j] for j in keep]
            done.clear()
    return output


def decode(codec, codes):
    """Bound codec memory independently of the number of simultaneous texts."""
    codec.reset_streaming_state()
    pieces = []
    for begin in range(0, len(codes), d.DECODE_FRAMES):
        chunk = mx.array(codes[begin:begin + d.DECODE_FRAMES].T)[None]
        pieces.append(np.asarray(codec.streaming_step(chunk)[0, 0], dtype=np.float32))
    return np.concatenate(pieces)
