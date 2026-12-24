// Validate each language against the English manifest before installing any audio.
// Run after check-audio.mjs --all. See drama3.md for the staging layout.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";
import { parseArgs } from "node:util";
import { audio } from "./audio-catalog.mjs";

const { values } = parseArgs({options: {stage: {type:"string"}, "audio-dir": {type:"string"}}});
const root = fileURLToPath(new URL("../", import.meta.url));
const dir = resolve(values["audio-dir"] || join(root, "audio"));
const stage = values.stage && resolve(values.stage);
const read = file => readFileSync(file, "utf8");
const manifest = path => JSON.parse(read(join(path, "recordings.js")).split("const GUIDE_AUDIO = ")[1].trim().replace(/;$/, ""));
const hash = data => createHash("sha256").update(data).digest("hex").slice(0, 12);
const english = manifest(dir);
const bundle = join(dir, "languages.js");
const prefix = "const GUIDE_AUDIO_LANGUAGES = ";
const installed = !stage && JSON.parse(read(bundle).slice(prefix.length).trim().replace(/;$/, ""));
const { audioWordStarts, translatedChapter, audioPhotoCues } = runInNewContext(
  read(join(root, "audioguide.js")) + "\n({audioWordStarts, translatedChapter, audioPhotoCues})", {
  AUDIO: audio, document: {querySelectorAll: () => []}, ResizeObserver: class {}
});
const output = {}, copies = [];
for (const lang of ["fr", "it"]) {
  const src = stage ? join(stage, lang, "audio") : join(dir, lang);
  const catalog = stage ? join(stage, lang + ".json") : join(src, "catalog.json");
  const scripts = JSON.parse(read(catalog));
  const rendered = stage && manifest(src);
  const entries = output[lang] = {};
  let seconds = 0, words = 0;
  copies.push([catalog, join(dir, lang, "catalog.json")]);
  for (const [key, {name, chapters, source}] of Object.entries(scripts)) {
    const label = lang + "/" + key;
    const original = english[key];
    assert(original && original.script === source, "Stale translation " + label);
    const [group, ...id] = key.split("/");
    const item = audio[group][id.join("/")];
    const track = stage ? rendered[key] : installed[lang][key]?.track;
    assert(track && track.language === lang && track.source === source, label);
    assert.equal(track.script, hash(JSON.stringify([name, chapters.map(c => [c.t, c.s])])), label);
    assert.equal(track.starts[0], 0, label);
    assert(Number.isFinite(track.duration) && track.duration > 0, label);
    assert.equal(track.starts.length, original.starts.length, label);
    assert.equal(chapters.length, track.starts.length, label);
    assert.equal(track.cues.length, chapters.length, label);
    const mp3 = join(src, key + ".mp3"), timing = join(src, key + ".words.json");
    assert.equal(hash(readFileSync(mp3)), track.version, label);
    const sidecar = JSON.parse(read(timing));
    assert.equal(sidecar.script, track.script, label);
    assert.equal(sidecar.version, track.version, label);
    const starts = audioWordStarts(track);
    assert.deepEqual(starts, sidecar.startsMs, label);
    assert.equal(starts.length, chapters.length, label);
    chapters.forEach(({t,s}, ch) => {
      const paras = s.split("\n\n");
      assert(t.trim() && name.trim(), label);
      assert.equal(paras.length, original.cues[ch].length, label);
      assert.equal(paras.length, track.cues[ch].length, label);
      assert.equal(paras.length, starts[ch].length, label);
      assert.equal(track.cues[ch][0], track.starts[ch], label);
      paras.forEach((text, i) => {
        const from = track.cues[ch][i];
        const to = track.cues[ch][i+1] ?? track.starts[ch+1] ?? track.duration;
        const row = starts[ch][i];
        assert(text.trim() && from < to, label);
        assert.equal(row.length, text.trim().split(/\s+/).length, label);
        assert(row.every((ms, j) => Number.isInteger(ms) && ms/1000 >= from && ms/1000 < to &&
          (!j || ms >= row[j-1])), label);
        words += row.length;
      });
    });
    const localized = item.chapters.map((chapter, i) => {
      const local = translatedChapter(chapter, chapters[i]);
      assert.equal(local.mentions.length, chapter.mentions?.length || 0,
        `Check map labels in ${label}, chapter ${i+1}`);
      return local;
    });
    const photos = audioPhotoCues({...item, chapters:localized}, track);
    photos.forEach((photo, i) => {
      const hold = (photos[i+1]?.time ?? track.duration) - photo.time;
      assert(hold >= 6 && hold <= 120, `${label}: ${photo.photo} stays on screen for ${hold.toFixed(1)} seconds`);
    });
    seconds += track.duration;
    entries[key] = {name, chapters, track};
    for (const file of [mp3, timing]) copies.push([file, join(dir, lang, file.slice(src.length + 1))]);
  }
  assert(Object.keys(entries).length > 0);
  console.log(`${lang} · ${Object.keys(entries).length} guides · ${words} word cues · ${Math.round(seconds / 60)} min`);
}
assert.deepEqual(Object.keys(output.fr).sort(), Object.keys(output.it).sort());
const js = prefix + JSON.stringify(output) + ";\n";
if (stage) {
  for (const [src, dest] of copies) {
    mkdirSync(dirname(dest), {recursive:true});
    copyFileSync(src, dest);
  }
  writeFileSync(bundle, js);
} else {
  assert(read(bundle) === js, "Language bundle does not match the catalogues");
}
