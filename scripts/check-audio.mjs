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
for (const key of Object.keys(audio.features)) {
  assert(!scenes[key], "Ambiguous photo and map key " + key);
}
const photos = load("photos/catalog.js", "GUIDE_PHOTOS");
const spots = load("travel.js", "SPOT");
const art = load("audio-art.js", "GuideArt");
load("audio-studies.js", "addGuideStudies")(audio, art.plates);
let drawingCount = 0;
let sceneCount = 0, mapCount = 0, additionalPhotos = 0;
const requireAll = process.argv.includes("--all");
let count = 0, chapters = 0, seconds = 0, bytes = 0;

// Exercise the same offline matcher as the player without requiring a browser.
const { indexAudioTopics: indexTopics, audioPhotoCues } = runInNewContext(read("audioguide.js") + "\n({ indexAudioTopics, audioPhotoCues })", {
  AUDIO: audio, document: { querySelectorAll: () => [] }, ResizeObserver: class {}
});
const bogota = indexTopics(places.bogota, "Bogotá");
assert.match(bogota("When was Bogota founded?")[0].text, /1538/);
assert.match(bogota("Take me to the river under Avenida Jimenez")[0].text, /San Francisco River/);
assert.match(bogota("Tell me about Bogotá’s architecture")[0].text, /Salmona/);
assert.equal(bogota("go to chapter 3")[0].ch, 2);
assert.equal(bogota("chapter 99").length, 0);
assert.equal(bogota("unicorns").length, 0);
assert.equal(bogota("  ").length, 0);
const match = indexTopics(places.filandia, "Filandia")("clothes basket")[0];
assert(match.index > 0);
assert(places.filandia.chapters[match.ch].s.slice(match.offset).startsWith(match.text));
assert.match(match.text, /clothes basket/);
const torres = indexTopics(sights["bogota/0"], "Torres del Parque");
assert.equal(torres("Virgilio Barco Library")[0].ch, sights["bogota/0"].chapters.length - 1);

const coffee = indexTopics(visits["coffee-farm"], visits["coffee-farm"].title);
assert.match(coffee("Milling")[0].text, /Wet mill/);
assert.equal(coffee("Weavers of Barrio San José")[0].ch, visits["coffee-farm"].chapters.length - 1);

function check(key, title, item) {
  const track = recordings[key];
  const id = key.slice(key.indexOf("/") + 1);
  const points = new Set();
  const search = indexTopics(item, title);
  assert(photos[item.photo || id]?.[0], "Missing opening image for " + key);
  for (const [ch, chapter] of item.chapters.entries()) {
    const start = search("chapter " + (ch + 1))[0];
    assert(start && start.ch === ch && !start.index && !start.offset, "Chapter lookup in " + key);
    if (chapter.topic) assert.equal(search(chapter.topic)[0]?.ch, ch, chapter.topic + " in " + key);
    assert(!/\[(?:scene|map|draw):/.test(chapter.s), "Malformed audio tag in " + key);
    const paragraphs = chapter.s.split("\n\n");
    let last = -1;
    for (const ref of chapter.mentions || []) {
      const feature = audio.features[ref.key] || scenes[ref.key];
      assert(feature?.name, "Unknown map feature " + ref.key);
      const [city, i] = feature.photo?.split("/") || [];
      const point = feature.ll || guide[city]?.sights[i]?.ll;
      if (feature.line) assert(feature.line.length >= 2, "Incomplete map line for " + ref.key);
      for (const ll of [point, ...feature.line || []]) {
        assert(ll?.length === 2 && ll.every(Number.isFinite) && Math.abs(ll[0]) <= 90 && Math.abs(ll[1]) <= 180,
          "Missing or invalid map coordinates for " + ref.key);
      }
      assert.equal(paragraphs[ref.index]?.slice(ref.start, ref.start + ref.text.length), ref.text, key);
      points.add(point.join(","));
      if (track) assert(Number.isFinite(track.cues?.[ch]?.[ref.index]), "Missing paragraph timing for " + ref.key);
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
  assert.equal(item.chapters.filter(c => c.topic).length, 3, "Topic shortcuts in " + key);
  assert(item.sources?.length, "Missing further reading for " + key);
  for (const [label, url] of item.sources) {
    assert(label && /^https?:$/.test(new URL(url).protocol), "Invalid reading link in " + key);
  }
  if (key.startsWith("places/")) {
    assert(points.size >= 2, "Expected distinct timed map locations in " + key);
    assert(item.title, "Missing title for " + key);
  } else {
    const last = item.chapters.at(-1);
    const cue = last.scenes?.[0];
    assert.equal(last.topic, "Compare", key);
    assert.equal(cue?.index, 0, "Missing comparison scene in " + key);
    assert(sights[cue.key] && cue.key !== id, "Expected a related sight in " + key);
    assert.equal(scenes[cue.key].city, cue.key.split("/")[0], "Wrong map area in " + key);
  }
  if (item.chapters.some(c => c.scenes?.length)) {
    assert.equal(item.chapters[0].scenes?.[0]?.index, 0, "Start with a scene in " + key);
  }
  if (!track && !requireAll && item.type !== "city" && item.type !== "walk") return;
  assert(track && title, "Missing title or recording for " + key);
  assert(track.cues, "Missing transcript timing for " + key);
  let previous = -1;
  const photoCues = audioPhotoCues(item, track);
  for (const cue of photoCues) {
    assert(cue.time > previous && cue.time < track.duration, "Photo out of order in " + key);
    assert(photos[cue.photo]?.[cue.index || 0], "Unknown photo in " + key);
    assert(!cue.city || names.has(cue.city), "Unknown photo location in " + key);
    if (cue.fromMention) additionalPhotos++;
    previous = cue.time;
  }
  // A tracing must remain registered to its photograph or street for the
  // entire cue, including any extra photos inserted by mapped mentions.
  const drawings = art.cues(item, track);
  assert(drawings.length, "No drawing in " + key);
  let previousDrawingEnd = 0;
  for (const drawing of drawings) {
    const { ch, index, plate, time, end } = drawing;
    const message = key + " · drawing " + drawing.key;
    assert(plate?.title && plate.description && time < end, message);
    const chapter = item.chapters[ch];
    assert(time >= previousDrawingEnd && drawing.offset < drawing.until, "Overlap or empty cue " + message);
    previousDrawingEnd = end;
    const ref = chapter.drawings.find(r => r.index === index && r.key === drawing.key);
    assert(ref.from >= 0 && ref.to <= 1, "Invalid cue range " + message);
    if (plate.map) {
      assert(audio.features[plate.map]?.line?.length >= 2, "Missing street " + message);
      const mentions = chapter.mentions?.filter(r => r.index === index && r.at >= ref.from && r.at < ref.to);
      assert(mentions?.length === 1 && mentions[0].key === plate.map && mentions[0].at === ref.from,
        "Align the drawing with its map mention " + message);
    } else {
      assert(plate.strokes?.length, "Missing strokes " + message);
      for (const [from,to,d,color,width] of plate.strokes)
        assert(from >= 0 && from < to && to <= 1 && d.startsWith("M") && color && width > 0, message);
      if (plate.photo) {
        const image = photoCues.findLast(p => p.time <= time);
        assert(image?.photo === plate.photo && (image.index || 0) === (plate.index || 0), "Wrong photo " + message);
        assert(!photoCues.some(p => p.time > time && p.time < end), "Photo changes during " + message);
        assert(plate.size?.length === 2 && plate.size.every(n => n > 0), "Missing image size " + message);
      }
    }
    drawingCount++;
  }
  if (item.type === "city") {
    assert.equal(item.chapters.length, 6, key);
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
console.log(`${count} recordings, ${chapters} chapters, ${sceneCount} scenes + ${additionalPhotos} timed photos, ${mapCount} map links, ${drawingCount} drawings, ${Math.round(seconds / 60)} min, ${(bytes / 1e6).toFixed(1)} MB`);
