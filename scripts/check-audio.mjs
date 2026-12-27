// Run after editing a script, place name or sight order. No TTS models required.
import assert from "node:assert/strict";
import { audio, guide, places as destinations, museums, activities } from "./audio-catalog.mjs";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";

const read = file => readFileSync(new URL("../" + file, import.meta.url));
const load = (file, key) => runInNewContext(read(file) + "\n" + key);
const hash = data => createHash("sha256").update(data).digest("hex").slice(0, 12);
const names = new Map(destinations.map(p => [p.id, p.n]));
const { places, sights, visits, scenes } = audio;
const dirIndex = process.argv.indexOf("--audio-dir");
const staged = dirIndex !== -1;
if (staged) assert(process.argv[dirIndex + 1] && !process.argv[dirIndex + 1].startsWith("--"), "Expected a directory after --audio-dir");
const audioDir = staged ? resolve(process.argv[dirIndex + 1]) : fileURLToPath(new URL("../audio/", import.meta.url));
const recordings = runInNewContext(readFileSync(resolve(audioDir, "recordings.js"), "utf8") + "\nGUIDE_AUDIO");
for (const key of Object.keys(audio.features)) {
  assert(!scenes[key], "Ambiguous photo and map key " + key);
}
const photos = load("photos/catalog.js", "GUIDE_PHOTOS");
const spots = load("travel.js", "SPOT");
assert.deepEqual(audio.features.jimenez.ll, audio.features.gaitan.ll, "Both references should mark the same crossing");
const art = load("audio-art.js", "GuideArt");
load("audio-studies.js", "addGuideStudies")(audio, art.plates);
// A written article may point inside a chapter. A valid chapter alone doesn't
// guarantee that its illustration or start paragraph still exists after edits.
const essays = load("place-essays.js", "PLACE_ESSAYS");
const editorial = load("editorial.js", "EDITORIAL");
const sightCopy = load("sights.js", "SIGHT");
const visitCopy = load("visits.js", "ONE");
const openings = new Set();
for (const [id, item] of Object.entries(places)) {
  const essay = essays[id];
  assert.equal(essay.passages.length, essay.sections.length, id);
  openings.add(essay.intro[0]);
  for (const [ch, index, caption] of essay.passages) {
    const chapter = item.chapters[ch];
    assert(chapter?.s.split("\n\n")[index], `Missing passage at ${id}/${ch}/${index}`);
    if (caption) {
      const cue = chapter.scenes?.find(s => s.index === index);
      const scene = scenes[cue?.key];
      assert(photos[scene?.photo]?.[scene?.index || 0], `Missing captioned photograph at ${id}/${ch}/${index}`);
    }
  }
}
for (const [id, item] of Object.entries(sights)) {
  const {reading, story, intent} = sightCopy[id];
  if (!intent) {
    const [city, i] = id.split("/");
    const {lead, t, look} = guide[city].sights[i];
    assert(lead && t && look, "Missing short guide text for " + id);
    assert.equal(item.chapters[0].s, lead, id);
    assert.equal(item.chapters[1].topic, "Background", id);
    if (id === "cali/5") assert.match(item.chapters[2].s, /chontaduro.*salt and honey/);
    else assert.equal(item.chapters[2].s, look, id);
    assert.equal(item.chapters[3]?.topic, "Compare", id);
    openings.add(lead);
  } else if (reading) {
    for (const part of reading) assert(item.chapters[part.chapter], id);
    openings.add(story[0]);
  } else {
    const copy = editorial.sights[id];
    assert(copy?.heading && copy.history && copy.focus && copy.opening && copy.detail && item.chapters[2], id);
    openings.add(copy.opening);
  }
}
for (const [id, item] of Object.entries(visits)) {
  const copy = editorial.visits[id];
  assert(copy?.heading && copy.focus && copy.opening && copy.detail, id);
  openings.add(copy.opening);
  for (const step of visitCopy[id].steps)
    assert(item.chapters.slice(1).some(c => c.t === step.n), `Missing passage for ${id} / ${step.n}`);
}
// A staged render may contain only the guides whose text changed.
const scriptCount = [places, sights, visits].reduce((n, group) => n + Object.keys(group).length, 0);
assert.equal(openings.size, scriptCount, "Each recording should have a distinct written opening");

let now = 0;
const field = runInNewContext(read("field-guide.js") + "\nFieldGuide", {performance:{now: () => now}});
// The enlarged map must pick up the inline position, including after a
// backward seek or a manual adjustment.
{
  const reveal = field.planReveal();
  function view() {
    const input = { get valueAsNumber() { return Number(this.value); } };
    const disconnect = reveal.connect({querySelector: () => input, style:{setProperty() {}}});
    return {input, disconnect};
  }
  const inline = view();
  reveal.follow(0);
  assert.equal(inline.input.value, 50);
  reveal.follow(.65);
  const expanded = view();
  assert(expanded.input.value > 50);
  assert.equal(expanded.input.value, inline.input.value);
  expanded.input.value = 12;
  expanded.input.oninput();
  reveal.follow(.7);
  assert.equal(inline.input.value, 12);
  now += 2500;
  reveal.follow(1);
  assert.equal(expanded.input.value, 12);
  reveal.reset();
  assert.equal(expanded.input.value, 50);
  expanded.disconnect();
  reveal.follow(.1);
  assert.equal(inline.input.value, 50);
  assert.equal(expanded.input.value, 50);
  inline.disconnect();
}
const notes = load("field/notes.js", "FIELD_NOTES");
assert.equal(new Set(notes.map(note => note.key)).size, notes.length);
for (const note of notes) {
  for (const id of note.places) assert(places[id] || sights[id] || visits[id], "Missing field note destination " + id);
  if (note.plate) assert(art.plates[note.plate]?.strokes?.length, "Missing section or plan for " + note.key);
  const source = note.url || places[note.places[0]].sources[note.source][1];
  assert(note.title && note.text && note.credit && new URL(source).protocol === "https:", note.key);
}
for (const key of [...notes.map(note => note.key), "penguin", "potoo", "screamer"]) {
  assert(read("field/" + key + ".mp3").length > 10000, "Missing field audio " + key);
}
assert.deepEqual(jpegSize("field/bogota-1890.jpg"), [1400, 1700], "Check the historical map registration");
// A reference to a square is not a route, and the river photograph is
// context for the move uphill, not a tracing of an individual rock.
assert(!visits["riosucio-carnival"].chapters.at(-1).drawings?.length);
assert(!Object.values(art.plates).some(plate => plate.photo === "salento/5"));
assert.deepEqual(Array.from(art.plates["compare-salento-5"].views, view => view.photo), ["salento/5", "salento/2"]);
// A narrated crossing should coincide on both lines and with its pin.
const { septimaAxis, jimenez, gaitan, transmi, tunal } = audio.features;
for (const street of [septimaAxis, jimenez]) {
  assert(street.line.some(([lat, lon]) => lat === gaitan.ll[0] && lon === gaitan.ll[1]), street.name + " misses the crossing");
}
assert.deepEqual(transmi.line.at(-1), tunal.ll, "TransMiCable should end at Portal El Tunal");
let drawingCount = 0, comparisonCount = 0;
const planCues = [];
let sceneCount = 0, mapCount = 0, additionalPhotos = 0;
const requireAll = process.argv.includes("--all");
let count = 0, chapters = 0, seconds = 0, bytes = 0, wordCount = 0;

// Exercise the same offline matcher as the player without requiring a browser.
const { indexAudioTopics: indexTopics, audioPhotoCues, audioWordStarts } = runInNewContext(read("audioguide.js") + "\n({ indexAudioTopics, audioPhotoCues, audioWordStarts })", {
  AUDIO: audio, document: { querySelectorAll: () => [] }, ResizeObserver: class {}
});
// A changed crop can silently move a line off the landmark it describes.
// Read the JPEG frame dimensions without pulling in an image library.
function jpegSize(path) {
  const file = read(path);
  for (let i = 2; i + 8 < file.length && file[i] === 0xff;) {
    const marker = file[i + 1];
    if (marker >= 0xc0 && marker <= 0xc3) return [file.readUInt16BE(i+7), file.readUInt16BE(i+5)];
    if (marker === 0xda) break;
    i += 2 + file.readUInt16BE(i+2);
  }
  assert.fail("Cannot read JPEG dimensions for " + path);
}
for (const plate of Object.values(art.plates)) {
  if (!plate.photo) continue;
  const [path] = photos[plate.photo][plate.index || 0];
  assert.deepEqual([...plate.size], jpegSize(path), "Check the tracing on " + path);
}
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
assert.match(visits["coffee-farm"].chapters[coffee("Milling")[0].ch].t, /Wet mill/);
assert.match(coffee("Milling")[0].text, /depulping machine/);
assert.match(coffee("Tasting")[0].text, /compost heap/);
assert.match(visits["coffee-farm"].chapters.at(-1).s, /brewed coffee/);
assert.equal(sights["salento/1"].chapters.at(-1).scenes[0].key, "filandia/2");

// Catch copied material even if a paragraph is split, re-punctuated or
// introduced with different opening words. Short place names can recur.
const spokenPhrases = new Map();

const links = runInNewContext(read("guide-links.js") + "\nGuideLinks", {
  PLACES: destinations, GUIDE: guide, MUSEUMS: museums, DO: activities, AUDIO: audio
});
links.init();
assert.equal(links.get("bogota/5").href, "#museo-del-oro");
assert.equal(links.get("bogota/0").href, "#sight-bogota-0");
assert.equal(links.get("bogota/9").href, "#sight-bogota-9");

function check(key, title, item) {
  const track = recordings[key];
  const id = key.slice(key.indexOf("/") + 1);
  const source = links.get(id);
  assert.equal(source.kind + "s/" + source.id, key);
  const related = links.related(source);
  assert(related.length >= 1 && related.length <= 2, "Missing or excessive suggestions for " + key);
  assert.equal(new Set(related.map(t => t.href)).size, related.length);
  for (const target of related) {
    assert.notEqual(target.href, source.href);
    if (!staged || requireAll) assert(recordings[target.kind + "s/" + target.id], "Missing suggested recording for " + key);
  }
  const last = item.chapters.at(-1);
  if (last.topic === "Compare") assert.equal(related[0].id, last.scenes[0].key, "Closing comparison in " + key);
  const points = new Set();
  const search = indexTopics(item, title);
  assert(photos[item.photo || id]?.[0], "Missing opening image for " + key);
  for (const [ch, chapter] of item.chapters.entries()) {
    const start = search("chapter " + (ch + 1))[0];
    assert(start && start.ch === ch && !start.index && !start.offset, "Chapter lookup in " + key);
    if (chapter.topic) assert.equal(search(chapter.topic)[0]?.ch, ch, chapter.topic + " in " + key);
    assert(!/\[(?:scene|map|draw):/.test(chapter.s), "Malformed audio tag in " + key);
    const paragraphs = chapter.s.split("\n\n");
    for (const paragraph of paragraphs) {
      const words = paragraph.toLowerCase().match(/[\p{L}\p{N}]+/gu);
      assert(words?.length, "Empty narration in " + key);
      for (let i = 0; i + 12 <= words.length; i++) {
        const phrase = words.slice(i, i + 12).join(" ");
        const other = spokenPhrases.get(phrase);
        if (other && other !== key) assert.fail(`Repeated passage in ${key} and ${other} — ${phrase}`);
        spokenPhrases.set(phrase, key);
      }
    }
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
      const [city, sightIndex] = (scene.subject || scene.photo).split("/");
      const sight = guide[city]?.sights[sightIndex];
      const area = scene.city && destinations.find(p => p.id === scene.city);
      const point = scene.ll || sight?.ll || spots[sight?.m] || spots[scene.visit];
      if (scene.mapLabel) {
        assert(scene.mapLabel.trim() && scene.radius > 0 && scene.ll, "Incomplete map reference for " + tag);
      }
      if (scene.subject && !key.startsWith("places/")) assert(point, "Unmapped detail photo in " + key);
      const [lat, lon] = point || (area ? [area.lat, area.lon] : []);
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
  } else if (item.type === "activity" && item.chapters.at(-1).topic !== "Compare") {
    const last = item.chapters.at(-1);
    assert(last.topic && last.t !== "Look closer", "Name the closing observation in " + key);
  } else {
    const last = item.chapters.at(-1);
    // The Candelaria walk revisits Jiménez to reconstruct the crossing on the 1890 plan.
    if (item.type === "activity" && sights[item.photo] && id !== "candelaria-walk") {
      assert.notEqual(last.scenes?.[0]?.key, sights[item.photo].chapters.at(-1).scenes[0].key,
        "Activity repeats its sight’s comparison in " + key);
    }
    const cue = last.scenes?.[0];
    assert.equal(last.topic, "Compare", key);
    assert.equal(cue?.index, 0, "Missing comparison scene in " + key);
    assert(sights[cue.key] && cue.key !== id, "Expected a related sight in " + key);
    assert.equal(scenes[cue.key].city, cue.key.split("/")[0], "Wrong map area in " + key);
  }
  if (item.chapters.some(c => c.scenes?.length)) {
    assert.equal(item.chapters[0].scenes?.[0]?.index, 0, "Start with a scene in " + key);
  }
  if (!track && !requireAll && (staged || (item.type !== "city" && item.type !== "walk"))) return;
  assert(track && title, "Missing title or recording for " + key);
  assert(track.cues, "Missing transcript timing for " + key);
  let previous = -1;
  const photoCues = audioPhotoCues(item, track);
  if (!key.startsWith("places/")) {
    const first = photoCues[0];
    const [city, index] = (first.subject || first.photo).split("/");
    const sight = guide[city]?.sights[index];
    const ll = first.ll || sight?.ll || spots[sight?.m] || spots[first.visit] || spots[id];
    assert(ll?.length === 2 && ll.every(Number.isFinite) && Math.abs(ll[0]) <= 90 && Math.abs(ll[1]) <= 180,
      "Missing or invalid opening map point in " + key);
  }
  if (key === "places/zipaquira") {
    const photoAt = (ch, paragraph) => photoCues.findLast(c => c.time <= track.cues[ch][paragraph])?.photo;
    assert.equal(photoAt(2, 2), "zipaquira/0", "Show the nave while describing the piers");
    assert.equal(photoAt(2, 3), "zipaquira/2", "Show the dome at its paragraph");
    assert.equal(photoAt(3, 0), "zipaquira/1", "Return to the Stations of the Cross");
  }
  for (const [i, cue] of photoCues.entries()) {
    assert(cue.time > previous && cue.time < track.duration, "Photo out of order in " + key);
    const next = photoCues[i + 1];
    assert(!next || next.photo !== cue.photo || (next.index || 0) !== (cue.index || 0),
      "Consecutive duplicate photo in " + key);
    if (!staged) {
      const hold = (next?.time ?? track.duration) - cue.time;
      assert(hold >= 6, "Brief photo in " + key);
      assert(hold <= 120, `${key}: ${cue.photo} stays on screen for ${hold.toFixed(1)} seconds`);
    }
    assert(photos[cue.photo]?.[cue.index || 0], "Unknown photo in " + key);
    assert(!cue.city || names.has(cue.city), "Unknown photo location in " + key);
    if (cue.fromMention) additionalPhotos++;
    previous = cue.time;
  }
  // A tracing must remain registered to its photograph or street for the
  // entire cue, including any extra photos inserted by mapped mentions.
  const drawings = art.cues(item, track);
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
    if (plate.views) {
      comparisonCount++;
      assert(!plate.strokes && !plate.photo && !plate.map, "Comparison must use clean photos " + message);
      assert.equal(plate.views.length, 2, message);
      if (chapter.topic === "Compare") {
        assert.equal(plate.views[0].photo, id, message);
        assert.equal(plate.views[1].photo, scenes[chapter.scenes[0].key].photo, message);
      }
      assert.notEqual(plate.views[0].photo, plate.views[1].photo, message);
      for (const view of plate.views) {
        assert(!view.trace && view.label && photos[view.photo]?.[0], message);
      }
    }
    if (plate.archive) {
      assert.equal(plate.archive, "bogota", message);
      planCues.push([key, ch, index]);
      assert(chapter.s.split("\n\n")[index].match(/Jiménez|San Francisco/), message);
      continue;
    }
    if (plate.map) {
      assert(audio.features[plate.map]?.line?.length >= 2, "Missing street " + message);
      const mentions = chapter.mentions?.filter(r => r.index === index && r.at >= ref.from && r.at < ref.to);
      assert(mentions?.length === 1 && mentions[0].key === plate.map && mentions[0].at === ref.from,
        "Align the drawing with its map mention " + message);
    } else {
      assert(plate.views || plate.strokes?.length, "Missing strokes " + message);
      for (const [from,to,d,color,width] of plate.strokes || [])
        assert(from >= 0 && from < to && to <= 1 && d.startsWith("M") && color && width > 0, message);
      for (const [from,d,color] of plate.fills || [])
        assert(from >= 0 && from <= .9 && d.startsWith("M") && d.endsWith("Z") && color, message);
      for (const [from,x,y,label] of plate.labels || [])
        assert(from >= 0 && from < 1 && x > 0 && x < 640 && y > 0 && y < 360 && label, message);
      for (const [label,url] of plate.sources || [])
        assert(label && new URL(url).protocol === "https:", message);
      if (plate.photo) {
        const image = photoCues.findLast(p => p.time <= time);
        assert(image?.photo === plate.photo && (image.index || 0) === (plate.index || 0), "Wrong photo " + message);
        assert(!photoCues.some(p => p.time > time && p.time < end), "Photo changes during " + message);
        assert(plate.size?.length === 2 && plate.size.every(n => n > 0), "Missing image size " + message);
      }
    }
    if (!plate.views) drawingCount++;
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
  const mp3 = readFileSync(resolve(audioDir, key + ".mp3"));
  assert.equal(hash(mp3), track.version, "Recording changed for " + key);
  const timingFile = resolve(audioDir, key + ".words.json");
  if (requireAll) assert(track.wordTimes, "Missing word timings for " + key);
  assert.equal(!!track.wordTimes, existsSync(timingFile), "Word timing flag out of date for " + key);
  if (existsSync(timingFile)) {
    const {script, version, startsMs} = JSON.parse(readFileSync(timingFile));
    assert.equal(script, track.script, "Word timings belong to another script " + key);
    assert.equal(version, track.version, "Word timings belong to another recording " + key);
    // Standalone previews may still use the separate timing file.
    if (!staged || track.wordTimes !== true) {
      assert.deepEqual(JSON.parse(JSON.stringify(audioWordStarts(track))), startsMs, "Bundled word timings differ for " + key);
    }
    assert.equal(startsMs.length, item.chapters.length, key);
    startsMs.forEach((rows, i) => {
      const paragraphs = item.chapters[i].s.split("\n\n");
      assert.equal(rows.length, paragraphs.length, key);
      rows.forEach((row, j) => {
        const from = track.cues[i][j], to = track.cues[i][j+1] ?? track.starts[i+1] ?? track.duration;
        const label = `Word timings in ${key}, chapter ${i+1}, paragraph ${j+1}`;
        wordCount += row.length;
        assert.equal(row.length, paragraphs[j].trim().split(/\s+/).length, label);
        assert(row.every((ms, n) => Number.isInteger(ms) && ms/1000 >= from && ms/1000 < to &&
          (!n || ms >= row[n-1])), label);
      });
    });
  }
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
if (requireAll) assert.deepEqual(planCues.sort(), [
  ["places/bogota", 2, 0], ["sights/bogota/9", 0, 1],
  ["visits/candelaria-walk", 5, 0], ["visits/candelaria-walk", 8, 0]
], "Check the historical plan against the narrated passages");
assert.equal(count, Object.keys(recordings).length, "Unexpected recordings in manifest");
console.log(`${notes.length} field notes, 3 field recordings`);
console.log(`${count} recordings, ${chapters} chapters, ${wordCount} word cues, ${sceneCount} scenes + ${additionalPhotos} timed photos, ${mapCount} map links, ${drawingCount} drawings and map traces, ${comparisonCount} photo pairs, ${planCues.length} historical plan cues, ${Math.round(seconds / 60)} min, ${(bytes / 1e6).toFixed(1)} MB`);
