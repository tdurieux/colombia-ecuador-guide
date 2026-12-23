// Use the same data and chapter builder as the site's deferred guide loader.
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { pathToFileURL } from "node:url";

const files = ["data", "trips", "photos/catalog", "guides", "visits", "sights", "audio"];
const source = files.map(file => readFileSync(new URL("../" + file + ".js", import.meta.url), "utf8")).join("\n");
export const { audio, guide, places, museums, activities } = runInNewContext(source + `
  completeAudioGuides();
  // Only the long guides have narrated chapters.
  ({ audio: AUDIO, guide: GUIDE, places: PLACES.filter(p => GUIDE[p.id]), museums: MUSEUMS, activities: DO })
`);

// Project onto spoken fields only. Changing a visual cue or citation should
// never invalidate a cached recording.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const all = {};
  function add(key, name, item) {
    if (!name || !item) throw Error("Missing audio for " + key);
    all[key] = { name, chapters: item.chapters.map(({ t, s }) => ({ t, s })) };
  }
  for (const { id, n } of places) {
    add("places/" + id, n, audio.places[id]);
    guide[id].sights.forEach((s, i) => add("sights/" + id + "/" + i, s.n, audio.sights[id + "/" + i]));
  }
  for (const [id, item] of Object.entries(audio.visits)) add("visits/" + id, item.title, item);
  console.log(JSON.stringify(all));
}
