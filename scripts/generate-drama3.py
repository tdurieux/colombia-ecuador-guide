# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = [
#   "mlx==0.33.0", "mlx-audio==0.6.13", "mlx-whisper==0.4.3",
#   "praat-parselmouth==0.4.7", "imageio-ffmpeg==0.8.2", "scipy", "numpy",
# ]
# ///
"""Render local Drama 3 guides on Metal. See drama3.md for setup and benchmarks."""

import argparse
import hashlib
import json
import re
import shutil
import subprocess
import time
import unicodedata
from concurrent.futures import ProcessPoolExecutor
from contextlib import nullcontext
from difflib import SequenceMatcher
from functools import partial
from multiprocessing import get_context
from pathlib import Path

import mlx.core as mx
import numpy as np
import parselmouth as pm
from huggingface_hub import snapshot_download
from huggingface_hub.errors import LocalEntryNotFoundError
from imageio_ffmpeg import get_ffmpeg_exe
from mlx_audio.codec.models.fish_s1_dac import DAC
from mlx_audio.tts.utils import load_model
from parselmouth.praat import call
from scipy.ndimage import gaussian_filter1d

from drama3_batch import decode, generate_codes

ROOT = Path(__file__).resolve().parents[1]
MODEL = "mlx-community/fish-audio-drama-3-4bit"
REVISION = "2b0c8028998533972e77359cce56b8bf1c5d6d4a"
WHISPER = "mlx-community/whisper-small-mlx-8bit"
FF = get_ffmpeg_exe()
RATE = 44100
TEMPO = 1.16


def digest(data):
    return hashlib.sha256(data).hexdigest()[:12]


def compact(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":"))


def write_atomic(path, data):
    tmp = path.with_name(path.name + ".tmp")
    tmp.write_text(data, encoding="utf-8")
    tmp.replace(path)


def year(match):
    """Expand historical years, leaving place names and quantities alone."""
    units = ("zero one two three four five six seven eight nine ten eleven twelve "
             "thirteen fourteen fifteen sixteen seventeen eighteen nineteen").split()
    tens = "zero ten twenty thirty forty fifty sixty seventy eighty ninety".split()

    def pair(n):
        if n < 20:
            return units[n]
        return tens[n // 10] + ("-" + units[n % 10] if n % 10 else "")

    a, b = int(match[1]), int(match[2])
    if a == 20 and b < 10:
        value = "two thousand" + (" " + pair(b) if b else "")
    elif b == 0:
        value = pair(a) + " hundred"
    else:
        value = pair(a) + (" oh " if b < 10 else " ") + pair(b)
    if match[3]:
        return value[:-1] + "ies" if value.endswith("y") else value + "s"
    return value


def spoken(text, language="en"):
    if language != "en":
        return text
    return re.sub(r"\b(1[5-9]|20)(\d\d)(s?)\b", year, text)


def paragraphs(item):
    return [c["s"].split("\n\n") for c in item["chapters"]]


def reuse_codes(source, settings, jobs):
    """Only post-processing settings may differ between the two runs."""
    previous = json.loads((source / "drama3.json").read_text())

    def synthesis_key(profile):
        revision, voice, transcript, seed, _, version, *extra = profile
        reference_tempo = extra[0] if extra else 1.
        language = extra[2] if len(extra) > 2 else "en"
        return revision, voice, transcript, seed, version, reference_tempo, language

    if synthesis_key(previous) != synthesis_key(settings):
        raise ValueError("The cached model, reference, seed or reference tempo differs")
    copied = 0
    for path in jobs.values():
        src = source / "codes" / path.name
        if not path.exists() and src.is_file():
            tmp = path.with_suffix(".tmp")
            shutil.copyfile(src, tmp)
            tmp.replace(path)
            copied += 1
    print(f"Reused {copied} paragraphs from {source}", flush=True)


def synthesize(model, voice, jobs, batch_size, seed):
    peak = mx.get_peak_memory()
    # Similar predicted durations minimize idle rows near the end of a batch.
    todo = sorted((t for t, f in jobs.items() if not f.exists()),
                  key=lambda t: 4 * len(t.split()) + len(t))
    print(f"{len(todo)} new paragraphs, {len(jobs) - len(todo)} cached", flush=True)
    for attempt in range(2):
        failed = []
        pos = 0
        while pos < len(todo):
            # With large batches, bound the total prompt and KV cache size as
            # the sorted queue moves from short captions to long passages.
            size = min(batch_size, len(todo) - pos)
            if size > 64:
                if pos == 0:
                    size = min(size, 96)
                while size > 64 and size * (40 + len(todo[pos + size - 1].split())) > 11200:
                    size -= 8
                size = max(64, size)
            batch = todo[pos:pos + size]
            mx.reset_peak_memory()
            mx.random.seed(seed + attempt + int(digest(compact(batch).encode())[:7], 16))
            start = time.monotonic()
            codes = generate_codes(model, voice, batch)
            seconds = 0
            for text, arr in zip(batch, codes):
                if arr is None or len(arr) < 4 * len(text.split()):
                    failed.append(text)
                    continue
                path = jobs[text]
                tmp = path.with_suffix(".tmp")
                with tmp.open("wb") as stream:
                    np.save(stream, arr, allow_pickle=False)
                tmp.replace(path)
                seconds += len(arr) * model.codec.frame_length / RATE
            elapsed = time.monotonic() - start
            peak = max(peak, mx.get_peak_memory())
            pos += len(batch)
            print(f"{pos}/{len(todo)} batch {len(batch)}: {seconds:.1f}s audio codes in "
                  f"{elapsed:.1f}s ({seconds / elapsed:.2f}x), "
                  f"peak {mx.get_peak_memory()/1e9:.1f} GB", flush=True)
            mx.clear_cache()
        if not failed:
            return peak
        todo = failed
    raise RuntimeError(f"No usable ending after retry for {len(todo)} passages: {todo[0]}")


def smooth(pcm):
    """Rowan pitch treatment from the audition, with bounded local corrections."""
    sound = pm.Sound(pcm, sampling_frequency=RATE)
    manip = call(sound, "To Manipulation", .005, 60., 300.)
    old = call(manip, "Extract pitch tier")
    indices = range(1, call(old, "Get number of points") + 1)
    times = np.array([call(old, "Get time from index", i) for i in indices])
    pitch = np.array([call(old, "Get value at index", i) for i in indices])
    if not len(pitch):
        raise ValueError("No voiced audio")
    new = call("Create PitchTier", "even", 0., sound.duration)
    for part in np.split(np.arange(len(pitch)), np.flatnonzero(np.diff(times) > .012) + 1):
        a = np.log2(pitch[part])
        core = gaussian_filter1d(a, 9, mode="nearest")
        hz = np.exp2(a + np.clip(.54 * (core - a), -.09, .09))
        hz += .84 * 6 * np.logaddexp(0, (94 - hz) / 6)
        for t, value in zip(times[part], np.minimum(hz, 1.26 * pitch[part])):
            call(new, "Add point", t, value)
    call([new, manip], "Replace pitch tier")
    return call(manip, "Get resynthesis (overlap-add)").values[0].astype("<f4")


def master(pcm, tempo):
    # Apply tempo only after the synthesis benchmark. Keep the same pitch and
    # levels across paragraphs, with a little room for MP3 intersample peaks.
    cmd = [FF, "-v", "error", "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "-"]
    audio = smooth(pcm)
    if tempo != 1:
        raw = subprocess.check_output(cmd + ["-af", f"atempo={tempo}", "-f", "f32le", "-"],
                                      input=audio.tobytes())
        audio = np.frombuffer(raw, "<f4").copy()
    if not np.isfinite(audio).all() or np.max(np.abs(audio)) < .005:
        raise ValueError("Invalid or silent audio")
    power = (audio[:len(audio) // 441 * 441].reshape(-1, 441) ** 2).mean(axis=1)
    speech = np.flatnonzero(power > max(1e-8, power.mean() * .0004))
    # Retain soft onsets and endings. Measure extra silence before adding pauses.
    start = max(0, speech[0] - 12)
    end = min(len(power), speech[-1] + 19)
    audio = audio[start * 441:end * 441]
    audio *= min(.105 / np.sqrt(power[speech].mean()), .79 / np.max(np.abs(audio)))
    fade = np.linspace(0, 1, 220)
    audio[:220] *= fade
    audio[-220:] *= fade[::-1]
    return audio, (speech[0] - start) * 441, (end - speech[-1] - 1) * 441


def normalize(word):
    ascii_text = unicodedata.normalize("NFKD", word).encode("ascii", "ignore").decode()
    return re.sub("[^a-z0-9]", "", ascii_text.lower())


def needs_review(row):
    if recognition_artifact(row["heard"]):
        return True
    # A single extra word at the end of a long paragraph barely changes its score.
    expected = list(map(normalize, row["expected"].split()))
    heard = list(map(normalize, row["heard"].split()))
    if row["match"] < .8 or not heard:
        return True
    edits = SequenceMatcher(None, expected, heard, autojunk=False).get_opcodes()
    return any(op in ("insert", "delete") and
               (i == 0 or j == len(expected) or max(j - i, end - start) >= 3)
               for op, i, j, start, end in edits)


def recognition_artifact(transcript):
    return "<|" in transcript or "sottotitoli" in transcript.lower()


def timings(text, pcm, whisper, language):
    """Align the recognizer's words to guide tokens. Interpolate unmatched names."""
    import mlx_whisper
    from scipy.signal import resample_poly

    samples = resample_poly(pcm, 160, 441)

    def recognize(model):
        return mlx_whisper.transcribe(
            samples, path_or_hf_repo=model, language=language, temperature=0,
            condition_on_previous_text=False, word_timestamps=True,
        )

    result = recognize(whisper)
    # Whisper Small can insert language tokens in the middle of Italian verbs.
    # Retry the same PCM with a second local recognizer before aligning words.
    if language == "it" and recognition_artifact(result["text"]):
        try:
            turbo = snapshot_download(
                "mlx-community/whisper-large-v3-turbo", local_files_only=True,
                revision="a4aaeec0636e6fef84abdcbe3544cb2bf7e9f6fb",
                allow_patterns=["config.json", "weights.safetensors"],
            )
        except LocalEntryNotFoundError:
            pass  # The review report still flags the paragraph.
        else:
            result = recognize(turbo)
    words = [w for s in result["segments"] for w in s["words"]]
    expected = list(map(normalize, text.split()))
    actual = [normalize(w["word"]) for w in words]
    match = SequenceMatcher(None, expected, actual, autojunk=False)
    anchors = {i + k: words[j + k]["start"] for i, j, n in match.get_matching_blocks()
               for k in range(n)}
    if not anchors:
        raise ValueError(f"No words aligned: {text}")
    anchors.setdefault(0, 0)
    anchors[len(expected)] = len(pcm) / RATE
    keys = sorted(anchors)
    starts = np.interp(np.arange(len(expected)), keys, [anchors[i] for i in keys])
    ms = np.clip(np.rint(starts * 1000), 0, int(len(pcm) * 1000 / RATE) - 1)
    return np.maximum.accumulate(ms.astype(int)), match.ratio(), result["text"].strip()


def script_hash(item):
    script = [item["name"], [[c["t"], c["s"]] for c in item["chapters"]]]
    return digest(compact(script).encode())


def word_deltas(chapters):
    """Bundle timings for offline playback, resetting the clock each paragraph."""
    return [[[ms - (row[i - 1] if i else 0) for i, ms in enumerate(row)]
             for row in chapter] for chapter in chapters]


def current(item, path, track):
    if not track or track["script"] != script_hash(item) or not path.is_file():
        return False
    if track["version"] != digest(path.read_bytes()):
        return False
    try:
        words = json.loads(path.with_suffix(".words.json").read_text())
        return (words["script"] == track["script"] and words["version"] == track["version"]
                and [[len(row) for row in chapter] for chapter in words["startsMs"]]
                == [[len(p.split()) for p in chapter] for chapter in paragraphs(item)])
    except (OSError, ValueError, TypeError, KeyError):
        return False


def mastered(item, jobs, decoder, worker, tempo, language):
    # Overlap CPU pitch processing with the next GPU decode. Bound the queue
    # to two paragraphs, regardless of how long a guide is.
    pending = None
    for ci, chapter in enumerate(paragraphs(item)):
        for pi, text in enumerate(chapter):
            cache = jobs[spoken(text, language)]
            pcm = decoder(np.load(cache, allow_pickle=False))
            info = ci, pi, text, cache
            if worker is None:
                yield info, master(pcm, tempo)
                continue
            future = worker.submit(master, pcm, tempo)
            if pending is not None:
                yield pending[0], pending[1].result()
            pending = info, future
    if pending is not None:
        yield pending[0], pending[1].result()


def render(decoder, item, path, jobs, whisper, worker, tempo, language):
    pieces, cues, starts_ms, review = [], [], [], []
    cursor = tail = 0
    for (ci, pi, text, cache), (audio, head, new_tail) in mastered(item, jobs, decoder, worker, tempo, language):
        if pi == 0:
            cues.append([])
            starts_ms.append([])
        gap = (.55 if pi else item["pauses"][ci]) if worker else (.75 if pi else 1.38)
        pause = gap if cursor else .14
        pad = max(0, round(pause * RATE) - head - tail)
        pieces.extend([np.zeros(pad, "<f4"), audio])
        cursor += pad
        offset = round(cursor * 1000 / RATE)
        cues[-1].append(offset / 1000 if ci or pi else 0)
        ms, score, transcript = timings(text, audio, whisper, language)
        starts_ms[-1].append((ms + offset).tolist())
        review.append(dict(chapter=ci + 1, paragraph=pi + 1, match=round(score, 3),
                           expected=text, heard=transcript, cache=cache.name))
        cursor += len(audio)
        tail = new_tail
    pieces.append(np.zeros(round(.5 * RATE), "<f4"))
    track = np.concatenate(pieces)
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(".tmp.mp3")
    subprocess.run([FF, "-v", "error", "-y", "-f", "f32le", "-ar", str(RATE),
                    "-ac", "1", "-i", "-", "-metadata", "title=" + item["name"],
                    "-metadata", "artist=Rowan", "-metadata", "comment=Built with Fish Audio",
                    "-c:a", "libmp3lame", "-b:a", "96k", str(tmp)],
                   input=track.tobytes(), check=True)
    subprocess.run([FF, "-v", "error", "-xerror", "-i", str(tmp), "-f", "null", "-"], check=True)
    hashes = dict(script=script_hash(item), version=digest(tmp.read_bytes()))
    tmp.replace(path)
    write_atomic(path.with_suffix(".words.json"), compact(dict(**hashes, startsMs=starts_ms)))
    return dict(**hashes, voice="Rowan", duration=round(len(track) / RATE, 3),
                starts=[c[0] for c in cues], cues=cues, wordTimes=word_deltas(starts_ms)), review


def translated_catalog(source, path):
    """Translations preserve the keys and paragraph boundaries of the source."""
    catalog = json.loads(path.read_text(encoding="utf-8"))
    if not catalog or not isinstance(catalog, dict) or catalog.keys() - source.keys():
        raise ValueError("Expected translations keyed by valid guide IDs")
    for key, item in catalog.items():
        if item.get("source") != script_hash(source[key]):
            raise ValueError(f"{key}: translation needs the current English script hash")
        item["pauses"] = source[key]["pauses"]
        rows = paragraphs(item)
        if list(map(len, rows)) != list(map(len, paragraphs(source[key]))):
            raise ValueError(f"{key}: translated chapter or paragraph count differs")
        if not item["name"].strip() or not all(c["t"].strip() for c in item["chapters"]):
            raise ValueError(f"{key}: missing title")
        if any(not p.strip() for group in rows for p in group):
            raise ValueError(f"{key}: empty translated paragraph")
    return catalog


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, required=True, help="Dedicated staging folder")
    parser.add_argument("--reference", type=Path, required=True, help="Rowan WAV with adjacent .txt")
    parser.add_argument("--batch-size", type=int)
    parser.add_argument("--language", choices=("en", "fr", "it"), default="en")
    parser.add_argument("--translations", type=Path, help="French or Italian guide catalogue JSON")
    parser.add_argument("--fast", action="store_true", help="Brisk delivery, fast GPU codec and shorter pauses")
    parser.add_argument("--reference-tempo", type=float, help="Pace of the Rowan reference before synthesis")
    parser.add_argument("--tempo", type=float, help="Additional speed change after synthesis")
    parser.add_argument("--reuse-from", type=Path, help="Copy matching speech codes from another staging folder")
    parser.add_argument("--seed", type=int, default=66)
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--only", nargs="+", help="Catalogue keys, e.g. places/bogota")
    group.add_argument("--all", action="store_true")
    args = parser.parse_args()
    start = time.monotonic()
    if args.batch_size is None:
        args.batch_size = 64 if args.fast else 32
    if args.reference_tempo is None:
        args.reference_tempo = 1.36 if args.fast else 1.
    if args.tempo is None:
        args.tempo = 1. if args.fast else TEMPO
    if not all(.8 <= t <= 1.6 for t in (args.reference_tempo, args.tempo)):
        parser.error("Expected tempo multipliers between 0.8 and 1.6")
    out = args.output.resolve()
    audio = out / "audio"
    if (ROOT / "audio").resolve() in (audio.resolve(), *audio.resolve().parents):
        parser.error("Choose a staging folder outside the live audio directory")
    if not 1 <= args.batch_size <= 128:
        parser.error("Expected --batch-size between 1 and 128")
    ref = args.reference.resolve()
    transcript = ref.with_suffix(".txt").read_text().strip()
    catalog = json.loads(subprocess.check_output(["node", ROOT / "scripts/audio-catalog.mjs", "--pauses"]))
    if (args.language != "en") != bool(args.translations):
        parser.error("Use --language fr or it together with --translations")
    if args.translations:
        catalog = translated_catalog(catalog, args.translations)
    if args.only:
        unknown = set(args.only) - catalog.keys()
        if unknown:
            parser.error(f"Unknown track(s): {unknown}")
        catalog = {key: catalog[key] for key in args.only}
    # A staging folder belongs to one voice, recipe and seed. Never import an
    # unrelated recordings.js or copy stale timings from the live site.
    settings = [REVISION, digest(ref.read_bytes()), transcript, args.seed, args.tempo, 1]
    if args.fast or args.reference_tempo != 1. or args.translations:
        settings.extend([args.reference_tempo, args.fast])
    if args.translations:
        settings.append(args.language)
    profile = compact(settings)
    marker = out / "drama3.json"
    if marker.exists():
        if marker.read_text() != profile:
            parser.error("Different rendering profile. Use a fresh output folder.")
    elif audio.exists() or (out / "codes").exists():
        parser.error("An unrelated audio or codes directory already exists here")
    cache = out / "codes"
    cache.mkdir(parents=True, exist_ok=True)
    write_atomic(marker, profile)
    manifest_path = audio / "recordings.js"
    prefix = "const GUIDE_AUDIO = "
    manifest = json.loads(manifest_path.read_text().removeprefix(prefix).rstrip(";\n")) \
        if manifest_path.exists() else {}
    jobs = {}
    pending = {}
    upgraded = False
    for key, item in catalog.items():
        dest = audio / (key + ".mp3")
        if current(item, dest, manifest.get(key)):
            if args.translations and manifest[key].get("source") != item["source"]:
                manifest[key].update(language=args.language, source=item["source"])
                upgraded = True
            # Earlier staged runs used sidecar-only timing files.
            if manifest[key].get("wordTimes") is True:
                data = json.loads(dest.with_suffix(".words.json").read_text())
                manifest[key]["wordTimes"] = word_deltas(data["startsMs"])
                upgraded = True
            continue
        pending[key] = item
        for chapter in paragraphs(item):
            for text in chapter:
                line = spoken(text, args.language)
                jobs[line] = cache / (digest(line.encode()) + ".npy")
    if upgraded:
        write_atomic(manifest_path, prefix + compact(manifest) + ";\n")
    print(f"{len(pending)} of {len(catalog)} tracks to render", flush=True)
    if not pending:
        return
    if args.reuse_from:
        reuse_codes(args.reuse_from, settings, jobs)
    if mx.default_device() != mx.gpu:
        raise RuntimeError("The Metal GPU is required")
    base = snapshot_download(MODEL, revision=REVISION, local_files_only=True)
    whisper = snapshot_download(WHISPER, local_files_only=True)
    peak = 0
    if any(not f.is_file() for f in jobs.values()):
        model = load_model(base)
        codec = model.codec
        reference = str(ref)
        if args.reference_tempo != 1:
            raw = subprocess.check_output([
                FF, "-v", "error", "-i", reference, "-af", f"atempo={args.reference_tempo}",
                "-ac", "1", "-ar", str(RATE), "-f", "f32le", "-",
            ])
            reference = np.frombuffer(raw, "<f4").copy()
        voice = model._voice(reference, transcript)
        peak = synthesize(model, voice, jobs, args.batch_size, args.seed)
        # Keep only the waveform decoder while mastering and aligning the library.
        del voice, model
        mx.clear_cache()
    else:
        codec = DAC.from_pretrained(base)
    if codec.sample_rate != RATE:
        raise RuntimeError("Unexpected codec sample rate")
    print(f"Codes ready after {time.monotonic() - start:.1f}s", flush=True)
    decoder = partial(decode, codec)
    if args.fast:
        from drama3_codec import FastDecoder
        decoder = FastDecoder(codec)
    pool = ProcessPoolExecutor(1, mp_context=get_context("spawn")) if args.fast else nullcontext()
    with pool as worker:
        seconds = 0
        for key, item in pending.items():
            track, review = render(decoder, item, audio / (key + ".mp3"), jobs, whisper, worker, args.tempo, args.language)
            if args.translations:
                track.update(language=args.language, source=item["source"])
            report = out / "review" / (key + ".json")
            report.parent.mkdir(parents=True, exist_ok=True)
            write_atomic(report, json.dumps(review, ensure_ascii=False, indent=2))
            manifest[key] = track
            write_atomic(manifest_path, prefix + compact(manifest) + ";\n")
            seconds += track["duration"]
            low = [f"{r['chapter']}.{r['paragraph']}" for r in review if needs_review(r)]
            print(f"{key} {track['duration']:.1f}s, review {low}, elapsed "
                  f"{time.monotonic() - start:.1f}s", flush=True)
            mx.clear_cache()
    print(f"Rendered {seconds:.1f}s in {time.monotonic() - start:.1f}s, "
          f"peak {max(peak, mx.get_peak_memory())/1e9:.1f} GB", flush=True)


if __name__ == "__main__":
    main()
