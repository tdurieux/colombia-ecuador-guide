// Use the same data and chapter builder as the site's deferred guide loader.
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { pathToFileURL } from "node:url";

const files = ["data", "trips", "photos/catalog", "guides", "visits", "sights", "audio"];
const source = files.map(file => readFileSync(new URL("../" + file + ".js", import.meta.url), "utf8")).join("\n");
export const { audio, guide, places, museums, activities } = runInNewContext(source + `
  completeAudioGuides();
  ({ audio: AUDIO, guide: GUIDE, places: PLACES, museums: MUSEUMS, activities: DO })
`);

// Project onto spoken fields only. Changing a visual cue or citation should
// never invalidate a cached recording.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const all = {};
  function add(key, name, item) {
    if (!name || !item) throw Error("Missing audio for " + key);
    all[key] = { name, chapters: item.chapters.map(({ t, s }) => ({ t, s })) };
    if (process.argv.includes("--pauses")) {
      const [group, city] = key.split("/");
      all[key].pauses = item.chapters.map(({topic, scenes}, i) => {
        if (!i) return .14;
        if (group === "places") return .8;
        if (topic === "Compare") {
          const other = scenes[0].key.split("/")[0];
          return group === "sights" && other !== city ? 1.1 : .8;
        }
        return i === 1 ? .6 : .65;
      });
    }
  }
  for (const { id, n } of places) {
    add("places/" + id, n, audio.places[id]);
    guide[id]?.sights.forEach((s, i) => add("sights/" + id + "/" + i, s.n, audio.sights[id + "/" + i]));
  }
  for (const [id, item] of Object.entries(audio.visits)) add("visits/" + id, item.title, item);
  console.log(JSON.stringify(all));
}
