# Local Drama 3 narration on Apple silicon

Run from the repository root with Node, uv and the two local Hugging Face snapshots below. The inline Python dependencies pin the version of MLX Audio whose internal decoder API the batcher uses. Model loading is local only. The Rowan reference WAV and matching transcript are kept together outside the repository.

- `mlx-community/fish-audio-drama-3-4bit` at `2b0c8028998533972e77359cce56b8bf1c5d6d4a`
- `mlx-community/whisper-small-mlx-8bit` for word timings and review

## Fast generation and playback

The fast preset uses Rowan’s original recording at 1.36× as the voice reference. Drama 3 follows the quicker delivery during synthesis, so there are fewer frames to generate and decode. The three-guide trial measured about 1.32× raw narration speed. Pacing varies slightly by paragraph. The default fast preset adds no further speed change. It keeps pitch smoothing and independent Whisper transcription, shortens paragraph and chapter pauses, and overlaps CPU pitch processing with GPU decoding.

The fast preset reads the pause before each chapter in seconds from `node scripts/audio-catalog.mjs --pauses`. It allows 0.6 seconds after a short opening, 0.65 between steps, 0.8 between destination chapters or nearby comparisons and 1.1 for a comparison in another destination. All three languages share the plan. The generator subtracts the silence already present in the two takes. The player leaves playback speed alone at the boundary. If only the pause settings change, use a fresh output directory with `--reuse-from` because the script hash covers spoken text and headings.

Run the full catalogue into a separate staging folder with

```sh
dest="$HOME/Downloads/Drama-3-audition/GPU-Rowan"
uv run --offline scripts/generate-drama3.py --fast --batch-size 128 \
  --reference "$dest/Rowan.wav" --output "$dest/Swift" --all
node scripts/check-audio.mjs --audio-dir "$dest/Swift/audio" --all
```

The full run on a 64 GB M5 Pro used `--batch-size 128` as a ceiling. It started with 96 passages, then ran up to 128 together and reduced the batch size for longer paragraphs. Peak MLX memory reached 40.6 GB. The scheduler always allows the final batch to be smaller. Fast mode defaults to 64 if the flag is omitted. Use `--batch-size 32` to reduce memory use.

The faster waveform decoder runs the Fish DAC convolution layers in half precision and leaves the original quantizer intact. It requires the pinned MLX Audio version. For the stock decoder with the same brisk voice, omit `--fast`, set `--reference-tempo 1.36 --tempo 1` and choose a new output directory.

The site uses both the MP3 and its matching `.words.json` file. The generator also bundles the word timings in `recordings.js` for offline use. A resumed run upgrades older sidecar-only entries without resynthesizing them. After validation, copy the complete staged `audio/` directory into the local site and update the service worker and page cache versions together.

To make a faster mix from the same takes, reuse the saved codes in a new directory. This example adds 7.5% to the spoken speed while recomputing word and chapter timings. It avoids another Drama 3 pass for matching paragraphs. Missing paragraphs are synthesized normally.

```sh
dest="$HOME/Downloads/Drama-3-audition/GPU-Rowan"
uv run --offline scripts/generate-drama3.py --fast --tempo 1.075 \
  --reference "$dest/Rowan.wav" --reuse-from "$dest/Swift" \
  --output "$dest/Faster" --only places/bogota
node scripts/check-audio.mjs --audio-dir "$dest/Faster/audio"
```

The previous three-guide run took 4m 05s. The same 52 paragraphs took 79.8 seconds through synthesis and 34.8 seconds for a separate finishing run with fast mode. This includes model loading, decoding, pitch processing, word alignment and MP3 output. The three guides changed from 17m 14s to 15m 06s of finished audio. These are sample measurements. Larger runs depend on batch composition, GPU load and sustained performance.

## Original 1.16× preset

```sh
dest="$HOME/Downloads/Drama-3-audition/GPU-Rowan"
uv run --offline scripts/generate-drama3.py \
  --reference "$dest/Rowan.wav" --output "$dest/Guide" \
  --only places/bogota sights/bogota/0 visits/coffee-farm
node scripts/check-audio.mjs --audio-dir "$dest/Guide/audio"
```

For the complete catalogue, including the tracks already staged, run

```sh
dest="$HOME/Downloads/Drama-3-audition/GPU-Rowan"
uv run --offline scripts/generate-drama3.py \
  --reference "$dest/Rowan.wav" --output "$dest/Guide" --all
node scripts/check-audio.mjs --audio-dir "$dest/Guide/audio" --all
```

Use one process per staging directory. Rerun the same command after an interruption. Every completed batch saves its speech codes under `codes/`. The second pass decodes waveforms, applies the Rowan pitch treatment and 1.16× tempo, then writes MP3s, word timings and the recording manifest under `audio/`. The generator skips finished tracks if the script, MP3 hash and timing sidecar still match. Use a fresh output directory for a different voice reference or seed.

Read `review/<key>.json` alongside the audio. The comparison uses Whisper's transcription and can disagree on place names, dates, spelling and contractions. Unmatched word times are interpolated between aligned words. The checker validates timing structure and file identity. Only listening can establish whether a pronunciation or a take is acceptable. No publishing step runs here.

## GPU settings

The default batch size is 32. Lower it with `--batch-size 16` if other applications need more memory. The model weights alone occupied about 24 GB in the test on a 64 GB M5 Pro. Peak MLX memory depends on batch size and the longest paragraph. The batcher sorts by estimated duration, shares the reference prefix and removes completed rows. It retains the model’s standard sampling settings. Changing batch composition changes the random draws and can change delivery.

For the matched Bogotá test, the original 14 passages were synthesized one at a time in 377.4 seconds. The GPU batch used 71.3 seconds to generate codes and 49.4 seconds to decode them, producing 713 seconds of raw audio. These times exclude model loading, pitch treatment, tempo conversion and word alignment. The site generator uses a separate take per paragraph for accurate navigation and reuse.

On the same machine, a fresh staging run for the three tracks above took 4m 05s wall time, including loading, waveform decoding, mastering, Whisper alignment and encoding. The result was 17m 14s of finished audio with 2,319 word cues. MLX reported a 28.6 GB peak. Extrapolating by word count and amortizing initial loading gives about four hours for all 359 tracks, before listening and any retakes. Sustained performance may differ.

The progress log lists suspect chapter and paragraph numbers for each new track. Review flags include low overall matching, unexpected words at the beginning or end, and long insertions or omissions. A flag can also be a transcription error.

### French and Italian recordings

Open the gear menu in the player to choose **English**, **Français** or **Italiano**. All 407 guides have both translations. The last language you choose becomes the default in this browser across tabs and visits. English-only guides keep your preference for the next translated guide. Switching language during playback resumes at the start of the corresponding paragraph. Each recording has its own word timings and playback position. The rest of the site remains in English.

The editable inputs are `audio/fr/catalog.json` and `audio/it/catalog.json`. Both use the same guide IDs, chapter order and paragraph breaks as the English catalogue. Each entry has a translated `name`, a `chapters` array with `t` and `s` strings, and a `source` matching the English recording’s `script` hash. Review the translation when the original changes before updating that hash. Spell out dates, amounts and times in the target language where appropriate. Keep the two catalogues in sync.

For translated map links, copy each label exactly from its translated paragraph into the chapter’s `mapLabels` object, keyed by the original feature ID. If the same feature appears with different wording in a chapter, use an array instead. Include one label per mention in the order of the English chapter’s `mentions` array, including unchanged labels. Map labels do not change speech hashes.

For Italian, the aligner can optionally retry recognizer artifacts with the local `mlx-community/whisper-large-v3-turbo` snapshot at `a4aaeec0636e6fef84abdcbe3544cb2bf7e9f6fb` (config and safetensors). Without that snapshot, the affected paragraphs appear in the review report.

For a new staging folder, use one subdirectory per language. The following commands reuse completed paragraphs on subsequent runs with the same profile.

```sh
dest="$HOME/Downloads/Drama-3-audition/GPU-Rowan"
stage="$dest/Languages"
mkdir -p "$stage"
for lang in fr it; do
  cp "audio/$lang/catalog.json" "$stage/$lang.json"
  uv run --offline scripts/generate-drama3.py --fast --batch-size 128 \
    --reference "$dest/Rowan.wav" --language "$lang" \
    --translations "$stage/$lang.json" --output "$stage/$lang" --all || exit 1
done
```

Check the generated review files before installing. The installer verifies the English source hashes, both catalogues, audio hashes, chapter and paragraph structure, and word timing files before writing the translated MP3s, sidecars, catalogues and the offline player bundle. Use `--audio-dir` to target a staged copy of the English audio directory. The last command checks the installed files without writing anything.

```sh
node scripts/check-audio.mjs --all
node scripts/audio-languages.mjs --stage "$stage"
node scripts/audio-languages.mjs
```

Bump the page and service worker cache versions together after changing the bundle. Audio files are cached as they are played.
