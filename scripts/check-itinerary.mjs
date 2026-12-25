// Run with node scripts/check-itinerary.mjs. Load the same global scripts as index.html.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";

const context = createContext({
  window: {}, Path2D: class {}, addEventListener() {}, matchMedia: () => ({}),
  document: { createElement: () => ({ getContext() {} }) }
});
for (const name of ["data", "trips", "food", "days", "alt", "map", "basemap", "planner", "gmap", "guides"]) {
  const script = readFileSync(new URL("../" + name + ".js", import.meta.url), "utf8");
  runInContext(script, context, { filename: name + ".js" });
}
const { DAY, ROUTES, Plan, GMap, GUIDE, PLACES, ALT, DO, EAT, FACTS, tasksFor, CHAPTERS, TREK_CHAPTERS, DAY_LINES, HIGHLIGHTS } = runInContext(
  "({DAY, ROUTES, Plan, GMap, GUIDE, PLACES, ALT, DO, EAT, FACTS, tasksFor, CHAPTERS, TREK_CHAPTERS, DAY_LINES, HIGHLIGHTS})", context);
const places = new Map(PLACES.map(p => [p.id, p]));
const visits = key => ROUTES[key].days.map(d => d[2][0]);
const nights = key => DAY[key].map(d => d[2]).filter(Boolean);
const itinerary = {
  all: [0, 56, "bogota", "bogota"],
  four: [0, 18, "bogota", "cartagena"],
  two: [18, 38, "quito", "bogota"],
  trek: [41, 15, "santa-marta", "bogota"]
};
assert.equal(Plan.date(0), "2026-12-31");
assert.equal(Plan.date(17), "2027-01-17");
assert.equal(Plan.date(55), "2027-02-24");
assert.deepEqual(visits("all"), visits("four").concat(visits("two")));
assert.deepEqual(nights("all"), nights("four").concat("cartagena", nights("two")));
assert.equal(nights("four").join(), ["bogota","salento","medellin","cartagena","rosario","cartagena"]
  .flatMap((base, i) => Array([4,3,4,2,2,2][i]).fill(base)).join());
assert(!visits("four").includes("barichara"));
assert(visits("two").includes("barichara"));
assert(!visits("all").includes("ciudad-perdida"));
assert(visits("trek").includes("ciudad-perdida"));

// Ecuador is one uninterrupted stay for the continuing pair, including both airport nights.
const crossings = [
  ["2027-01-18", "Colombia", "Ecuador", "f"],
  ["2027-02-04", "Ecuador", "Colombia", "f"]
];
const country = id => id === "PEI" ? "Colombia" : places.get(id).c;
assert.equal(nights("two").filter(id => country(id) === "Ecuador").length, 17);
assert(!tasksFor("four").some(t => /Ecuador|Quito|Cuenca/.test(t[1])));
assert(tasksFor("two").some(t => t[0] === "reentry"));
for (const [key, [start, count, first, last]] of Object.entries(itinerary)) {
  assert.equal(ROUTES[key].days.length, count);
  assert.equal(DAY[key].length, count);
  assert.equal(nights(key).length, count - 1);
  assert.equal(visits(key)[0], first);
  assert.equal(visits(key).at(-1), last);
  const borders = [];
  let flights = 0;
  DAY[key].forEach(([date, , bed, activities, meals], i) => {
    const id = visits(key)[i];
    assert.equal(date, Plan.date(start + i), key);
    for (const stop of [id, bed].filter(Boolean)) {
      assert(places.has(stop) && Number.isFinite(ALT[stop]), stop);
      const inEcuador = date >= "2027-01-18" && date < "2027-02-04";
      assert.equal(country(stop), inEcuador ? "Ecuador" : "Colombia", date + " " + stop);
    }
    for (const item of activities) assert(DO.some(d => d[0] === item), item);
    for (const item of meals) assert(EAT.some(d => d[0] === item), item);
    if (key === "all" && !places.get(id).transit) {
      const plan = GUIDE[id].days.find(d => d.d === date);
      assert(plan?.steps.length, date + " " + id);
      for (const step of plan.steps) if (step.i != null) assert(GUIDE[id].sights[step.i], date);
    }
    for (const [mode, from, to, points] of GMap.dayRoute(key, i).line) {
      if (country(from) !== country(to)) borders.push([date, country(from), country(to), mode]);
      if (mode === "f") flights++;
      assert(points.length > 1 && points.flat().every(Number.isFinite), date);
    }
  });
  assert.deepEqual(borders, key === "all" || key === "two" ? crossings : [], key + " border crossings");
  assert.equal(flights, FACTS[key].flights, key + " flight count");
}
// A change of excursion should never change the reserved base or the next transfer.
for (let i = 0; i < Plan.count; i++) {
  for (const id of Plan.others(i)) {
    const bed = Plan.days[i].h, next = Plan.travel(i + 1);
    Plan.swap(i, id);
    assert.equal(Plan.days[i].h, bed);
    assert(Plan.steps(i).length, id);
    assert.equal(Plan.travel(i + 1), next);
    Plan.undo();
    assert(!Plan.changed());
  }
}
// Alternative stops are discoverable without taking dates from either group.
for (const id of ["minca", "palomino", "rincon-del-mar", "cali", "la-guajira"]) {
  const p = places.get(id);
  assert.equal(p.trip, "later");
  assert(!visits("all").includes(id));
  assert(places.has(p.option.compare));
  assert(p.option.safe && p.option.src.length && p.option.steps.length >= 4);
  assert(Number.isFinite(ALT[id]) && Number.isFinite(p.lat) && Number.isFinite(p.lon));
  Plan.place(42, id);
  assert.equal(Plan.steps(42).length, p.option.steps.length);
  assert.equal(Plan.title(42), p.option.title);
  assert.equal(Plan.days[42].h, id);
  const route = GMap.dayRoute("all", 42);
  assert(route.stops.includes(id));
  assert(route.line.some(([, , to, points]) => to === id && points.flat().every(Number.isFinite)));
  Plan.undo();
  assert(!Plan.changed());
}
const stopsOn = (id, date) => GUIDE[id].days.find(d => d.d === date).steps;
assert(stopsOn("bogota", "2027-01-02").some(step => step.i === 8));
assert(stopsOn("bogota", "2027-02-20").some(step => step.i === 5));
assert(stopsOn("guatape", "2027-01-08").filter(step => step.k === "bus").length === 2);
assert(stopsOn("cartagena", "2027-01-12").some(step => step.at === "10:00" && step.k === "walk"));
assert(stopsOn("villa-de-leyva", "2027-02-20").some(step => step.k === "bus"));
// The Trip page shows a sentence for every day and one or two highlights in every chapter.
const keys = new Set(["all", "trek"].flatMap(r => DAY[r].map(d => d[6])));
for (const key of keys) assert(DAY_LINES[key], "No sentence for " + key);
for (const key of [...Object.keys(DAY_LINES), ...HIGHLIGHTS]) assert(keys.has(key), "Unknown day " + key);
for (const [route, chapters] of [["all", CHAPTERS], ["trek", TREK_CHAPTERS]]) {
  assert.equal(chapters[0][1], 0);
  chapters.forEach(([name, from], k) => {
    const days = DAY[route].slice(from, chapters[k + 1]?.[1]), best = days.filter(d => HIGHLIGHTS.has(d[6])).length;
    assert(from >= 0 && days.length && best >= 1 && best <= 2, name + " has " + best + " highlights");
  });
}

console.log("Verified all 56 dates, both group itineraries, the optional trek, mapped flights and five optional destinations.");
