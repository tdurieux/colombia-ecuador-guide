import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";

const context = createContext();
for (const file of ["data.js", "guides.js", "field/edition-data.js", "visit.js"]) {
  runInContext(readFileSync(new URL("../" + file, import.meta.url), "utf8"), context, {filename:file});
}
const { GUIDE, MUSEUMS, GuideManuscript, VisitHours } = runInContext(
  "({ GUIDE, MUSEUMS, GuideManuscript, VisitHours })", context
);

const escape = text => text.replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const words = text => text.toLowerCase().replace(/[^\p{L}\p{N}&]+/gu, "");
const ranges = text => text.match(/\d{1,2}:\d{2}–\d{1,2}:\d{2}/g) || [];
const summaries = new Map();

// The booklet keeps the original prose. Formatting it for the web must
// preserve all sessions and exceptions, including hand-arranged timetables.
function check(id, text, schedule) {
  const html = VisitHours.format(escape(text), schedule);
  const plain = html.replace(/<[^>]+>/g, "").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n));
  assert.equal(words(plain), words(text), id);
  const times = [...html.matchAll(/<span class="time-range">([^<]+)<\/span>/g)].map(m => m[1]);
  assert.deepEqual(times, ranges(text), id);
  summaries.set(id, html);
}
for (const [city, guide] of Object.entries(GUIDE)) {
  guide.sights.forEach((s, i) => {
    const id = city + "/" + i;
    const access = GuideManuscript.articles[id]?.facts.find(([key]) => key === "Access" || key === "Open");
    check(id, access?.[1] ?? s.open, s.schedule);
  });
}
for (const m of MUSEUMS) check(m.id, m.open);

assert.equal(summaries.get("bogota/5"), summaries.get("museo-del-oro"));
assert.match(summaries.get("bogota/1"), /<small>some galleries.*?<\/small>[\s\S]*Sun and holidays[\s\S]*class="access-note">confirm/);
assert.match(summaries.get("bogota/8"), /class="hours-row"><span>Mon, Wed–Sat<\/span>/);
assert.match(summaries.get("cuenca/5"), /12:30<\/span>, <span class="time-range">14:00/);
assert.match(VisitHours.format(escape("Sun & holidays 9:00–13:00")), /<span>Sun &#38; holidays<\/span>/);
console.log("Checked " + summaries.size + " sight and museum summaries.");
