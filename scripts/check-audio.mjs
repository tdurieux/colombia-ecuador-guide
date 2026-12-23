// Run after editing a script, place name or sight order. No TTS models required.
import assert from "node:assert/strict";
import { audio, guide, places as destinations, museums, activities } from "./audio-catalog.mjs";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const read = file => readFileSync(new URL("../" + file, import.meta.url));
const load = (file, key) => runInNewContext(read(file) + "\n" + key);
const hash = data => createHash("sha256").update(data).digest("hex").slice(0, 12);
const names = new Map(destinations.map(p => [p.id, p.n]));
const { places, sights, visits, scenes } = audio;
const recordings = load("audio/recordings.js", "GUIDE_AUDIO");
const photos = load("photos/catalog.js", "GUIDE_PHOTOS");
const spots = load("travel.js", "SPOT");
let sceneCount = 0, mapCount = 0;
const requireAll = process.argv.includes("--all");
let count = 0, chapters = 0, seconds = 0, bytes = 0;

function check(key, title, item) {
  const track = recordings[key];
  const id = key.slice(key.indexOf("/") + 1);
  assert(photos[item.photo || id]?.[0], "Missing opening image for " + key);
  for (const [ch, chapter] of item.chapters.entries()) {
    assert(!/\[(?:scene|map):/.test(chapter.s), "Malformed audio tag in " + key);
    const paragraphs = chapter.s.split("\n\n");
    let last = -1;
    for (const ref of chapter.mentions || []) {
      const feature = audio.features[ref.key] || scenes[ref.key];
      assert(feature?.name, "Unknown map feature " + ref.key);
      const [city, i] = feature.photo?.split("/") || [];
      const point = feature.ll || guide[city]?.sights[i]?.ll;
      for (const ll of [point, ...feature.line || []]) {
        assert(ll?.length === 2 && ll.every(Number.isFinite) && Math.abs(ll[0]) <= 90 && Math.abs(ll[1]) <= 180,
          "Missing or invalid map coordinates for " + ref.key);
      }
      assert.equal(paragraphs[ref.index]?.slice(ref.start, ref.start + ref.text.length), ref.text, key);
      assert(ref.at >= 0 && ref.at < 1 && ref.index + ref.at > last, "Invalid map timing for " + ref.key);
      last = ref.index + ref.at;
      mapCount++;
    }
    for (const { index, key: tag } of chapter.scenes || []) {
      const scene = scenes[tag];
      assert(scene?.name && photos[scene.photo]?.[scene.index || 0], "Unknown scene or photo " + tag);
      const [city, sightIndex] = scene.photo.split("/");
      const sight = guide[city]?.sights[sightIndex];
      const area = scene.city && destinations.find(p => p.id === scene.city);
      const [lat, lon] = scene.ll || sight?.ll || spots[sight?.m] || (area ? [area.lat, area.lon] : []);
      assert(Number.isFinite(lat) && Math.abs(lat) <= 90 && Number.isFinite(lon) && Math.abs(lon) <= 180, "Missing or invalid location for " + tag);
      if (track) assert(Number.isFinite(track.cues?.[ch]?.[index]), "Missing timestamp for " + tag);
      sceneCount++;
    }
  }
  if (item.chapters.some(c => c.scenes?.length)) {
    assert.equal(item.chapters[0].scenes?.[0]?.index, 0, "Start with a scene in " + key);
  }
  if (!track && !requireAll && item.type !== "city" && item.type !== "walk") return;
  assert(track && title, "Missing title or recording for " + key);
  assert(track.cues, "Missing transcript timing for " + key);
  if (item.type === "city") {
    assert.equal(item.chapters.length, 6, key);
    assert(item.title && item.sources?.length, "Missing title or further reading for " + key);
  }
  const script = [title, item.chapters.map(c => [c.t, c.s])];
  assert.equal(track.script, hash(JSON.stringify(script)), "Script changed for " + key);
  assert.equal(track.starts.length, item.chapters.length, key);
  assert.equal(track.starts[0], 0, key);
  track.starts.forEach((start, i) => {
    assert(start < track.duration && (!i || start > track.starts[i - 1]), key);
    if (track.cues) {
      const cues = track.cues[i];
      assert.equal(cues.length, item.chapters[i].s.split("\n\n").length, key);
      assert.equal(cues[0], start, key);
      cues.forEach((time, j) => {
        assert(time < (track.starts[i + 1] ?? track.duration) && (!j || time > cues[j - 1]), key);
      });
    }
  });
  const mp3 = read("audio/" + key + ".mp3");
  assert.equal(hash(mp3), track.version, "Recording changed for " + key);
  bytes += mp3.length;
  count++;
  chapters += item.chapters.length;
  seconds += track.duration;
}

for (const [id] of names) assert(places[id], "Missing place script for " + id);
for (const [id, item] of Object.entries(places)) check("places/" + id, names.get(id), item);
for (const [id, place] of Object.entries(guide)) {
  place.sights.forEach((s, i) => assert(sights[id + "/" + i], "Missing script for " + s.n));
  for (const walk of place.walks || []) {
    if (walk.audio) assert(walk.audio.startsWith(id + "/") && sights[walk.audio], "Unknown walk audio for " + walk.n);
  }
}
for (const [id, item] of Object.entries(sights)) {
  const [place, i] = id.split("/");
  check("sights/" + id, guide[place].sights[i].n, item);
}
for (const [id, title] of activities) check("visits/" + id, title, visits[id]);
for (const { id, n, p } of museums) {
  if (!guide[p].sights.some(s => s.m === id)) check("visits/" + id, n, visits[id]);
}
assert.equal(count, Object.keys(recordings).length, "Unexpected recordings in manifest");
console.log(`${count} recordings, ${chapters} chapters, ${sceneCount} scenes, ${mapCount} map links, ${Math.round(seconds / 60)} min, ${(bytes / 1e6).toFixed(1)} MB`);
