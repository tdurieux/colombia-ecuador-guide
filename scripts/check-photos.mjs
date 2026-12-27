// Run with node scripts/check-photos.mjs after changing the guide or photo catalogue.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { runInNewContext } from "node:vm";

const read = path => readFileSync(new URL("../" + path, import.meta.url));
const guide = runInNewContext(read("guides.js") + "\nGUIDE");
const places = runInNewContext(read("data.js") + "\nPLACES");
const photos = runInNewContext(read("photos/catalog.js") + "\nGUIDE_PHOTOS");
const files = new Map(), sources = new Set();

function checkFile(path) {
  assert.match(path, /^photos\/(?:venues\/)?[\w-]+\.jpg$/);
  const bytes = read(path);
  assert.equal(bytes.readUInt16BE(0), 0xffd8, path);
  assert.equal(bytes.readUInt16BE(bytes.length - 2), 0xffd9, path);
  const hash = createHash("sha256").update(bytes).digest("hex");
  assert(!files.has(hash), path + " duplicates " + files.get(hash));
  files.set(hash, path);
}

function check(key, count) {
  assert.equal(photos[key]?.length, count, key + " needs " + count + " photos");
  for (const [path, credit, source, width, , licence] of photos[key]) {
    checkFile(path);
    assert(width > 0 && credit && (licence || credit.endsWith("Public domain")), path);
    assert.match(source, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    assert(!sources.has(source), "Repeated source for " + path);
    sources.add(source);
  }
}

// Include overnight stops and optional destinations, even without a long guide.
for (const { id } of places) {
  check(id, 2);
  assert(photos[id].every(p => !p[4]), id + " needs two photos usable on uncaptioned cards");
}
for (const [id, place] of Object.entries(guide)) {
  place.sights.forEach((_, i) => check(id + "/" + i, 1));
}
for (const key of Object.keys(photos)) if (/^(audio|cover)\//.test(key)) check(key, 1);
const { EAT, STAY } = runInNewContext(read("food.js") + "\n({ EAT, STAY })");
const venues = runInNewContext(read("photos/venues.js") + "\nVENUE_PHOTOS");
for (const entries of [EAT, STAY]) {
  const kinds = entries === EAT ? ["venue", "example"] : ["hotel", "area"];
  for (const name of new Set(entries.map(e => e[0]))) {
    const pair = venues["venue/" + name];
    assert.equal(pair?.length, 2, name + " needs two photos");
    for (const [path, site, source, width, kind] of pair) {
      checkFile(path);
      assert(kinds.includes(kind), path + " needs a valid photo label");
      assert(width > 0 && site && new URL(source).protocol === "https:", path);
    }
  }
}
console.log(files.size + " distinct photos checked across " + places.length + " destinations and " + (EAT.length + STAY.length) + " listings.");
