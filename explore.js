// The trip explorer, route profiles and shared map entries for the Guide.
// To change a question, its answer or its places, edit TOPICS below.
const Explore = x => {
  const { venueUrl, availability, picE, $, esc, a, gm, full, by, doBy, st, saved, pic, sv, eff, hrs, nice, day, iso, spot, T, store, search, soon } = x, enc = encodeURIComponent;
  const cut = (s, n = 120) => s.length > n ? s.slice(0, s.lastIndexOf(" ", n)) + "…" : s;

  /* every pin or list line has the same shape */
  const venuePoint = e => VENUE_LL[e[1] + ":" + e[0]];
  const row = {
    Place: (p, r = "") => ({ k: p.id, id: p.id, kind: "Place", ic: p.k[0], cats: p.k, t: p.n, s: Profile.short(p.n), sub: p.one, r, lat: p.lat, lon: p.lon, p: p.id, q: full(p), ph: p.id }),
    Do: (d, r) => { const p = by[d[2]], c = spot(d[0]) || [p.lat, p.lon]; return { k: d[0], id: d[0], kind: "To do", ic: KIND[d[0]] || "do", ty: d[3], t: d[1], sub: `${p.n}. ${d[9]}`, r: r ?? hrs(d[4]), lat: c[0], lon: c[1], p: d[2], q: d[10] + ", " + p.c, ph: d[0], eff: d[5], free: /free|donation/i.test(d[7]) }; },
    Museum: m => { const c = spot(m.id); return { k: m.id, id: m.id, kind: "Museum", ic: KIND[m.id] || "museum", ty: ({ museum: "Museum", church: "Church", building: "Building", fort: "Fortress", ruin: "Ruins", library: "Library" })[KIND[m.id] || "museum"] || "Museum", t: m.n, sub: `${by[m.p].n}. ${m.one}`, r: "", lat: c[0], lon: c[1], p: m.p, q: m.n + ", " + full(by[m.p]), ph: m.id, free: /free/i.test(m.fee) }; },
    Sight: ({ s, i, id }) => {
      const p = by[id], [lat, lon] = s.ll || SPOT[s.m] || [p.lat, p.lon];
      return { k: id + "/" + i, p: id, kind: "Sight", t: s.n, sub: s.t, q: s.q, ic: s.kind || "view",
        lat, lon, ph: id + "/" + i, href: x.sightHref(id, i), r: s.time };
    },
    Eat: e => { const p = by[e[1]], ll = venuePoint(e), [lat, lon] = ll || [p.lat, p.lon]; return { cityOnly: !ll, k: "eat:" + p.id + ":" + e[0], kind: "Restaurant", set: "eat", ic: EATS[e[6].type][1], ty: EATS[e[6].type][0], g: Profile.short(p.n), rare: e[6].rare, t: e[0], sub: `${p.n}. ${e[2]}`, r: "$".repeat(e[4]), lat, lon, p: p.id, q: e[6].q, ph: p.id, e }; },
    Stay: e => { const p = by[e[1]], ll = venuePoint(e), [lat, lon] = ll || [p.lat, p.lon]; return { cityOnly: !ll, k: "stay:" + p.id + ":" + e[0], kind: "Hotel", set: "stay", ic: STAYS[e[6].type][1], ty: STAYS[e[6].type][0], g: Profile.short(p.n), rare: e[6].rare, t: e[0], sub: `${p.n}. ${e[2]}${e[4] ? ", " + e[4] : ""}`, r: "", lat, lon, p: p.id, q: e[6].q, ph: p.id, e }; }
  };
  Object.keys(row).forEach(k => { const f = row[k]; row[k] = (...v) => { const o = f(...v); o.z = zoneOf(o.p).id; return o; }; });
  // Only add pins with their own coordinates. A town fallback is useful for
  // an unlocated listing, but would create false street-level recommendations.
  function localPins(rows) {
    const seen = new Set(), details = [];
    function add(pin) {
      const key = [pin.t, pin.lat, pin.lon].join("|");
      if (seen.has(key)) return;
      seen.add(key);
      pin.layer = pin.set || "do";
      details.push(pin);
    }
    for (const place of rows) {
      if (place.kind !== "Place") continue;
      const picks = place.picks || x.guidePicks(by[place.p], false);
      for (const d of picks.activities) if (SPOT[d[0]]) add(row.Do(d));
      for (const m of picks.museums) if (SPOT[m.id]) add(row.Museum(m));
      for (const v of picks.sights) if (v.s.ll || SPOT[v.s.m]) add(row.Sight(v));
      for (const e of picks.eat) if (venuePoint(e)) add(row.Eat(e));
      for (const e of picks.stay) if (venuePoint(e)) add(row.Stay(e));
    }
    return details;
  }
  const P = ids => ids.map(i => by[i] ? row.Place(by[i]) : row.Do(doBy[i]));
  // Each visit has its own month, even when two visits fall in the same one.
  const shortDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
  const spanTxt = dates => {
    const visits = [];
    for (const date of dates) {
      const current = day(date), last = visits.at(-1);
      if (last && current - last[1] < 1e8) last[1] = current;
      else visits.push([current, current]);
    }
    return visits.map(([start, end]) => {
      if (start === end) return shortDate.format(start);
      const first = start.getMonth() === end.getMonth() ? start.getDate() : shortDate.format(start);
      return first + "–" + shortDate.format(end);
    }).join("\n");
  };
  const stops = r => { const dates = {}; ROUTES[r].days.forEach((d, i) => { const [s, e] = DAY[r][i]; for (let z = day(s); iso(z) <= (e || s); z.setDate(z.getDate() + 1)) d[2].forEach(p => (dates[p] ||= []).push(iso(z))); });
    return Object.keys(dates).sort((p, q) => dates[p][0] < dates[q][0] ? -1 : dates[p][0] > dates[q][0] ? 1 : 0).map(p => row.Place(by[p], spanTxt([...new Set(dates[p])]))); };
  const legs = r => { let prev = by[ROUTES[r].origin] || null; const out = []; ROUTES[r].days.forEach((d, i) => { const to = by[DAY[r][i][2]]; if (!to) return; if (prev && to != prev && d[4]) out.push({ k: "leg" + i, day: i, ...(/plane|fly|flight/i.test(d[4]) ? { kind: "Flight", ic: "fly" } : { kind: "Journey", ic: /boat/i.test(d[4]) ? "boat" : "drive" }), t: `${prev.n} to ${to.n}`, sub: d[4], r: spanTxt([DAY[r][i][0]]), lat: (prev.lat + to.lat) / 2, lon: (prev.lon + to.lon) / 2, p: to.id, q: full(to), ph: to.id, from: prev, to, z: zoneOf(to.id).id }); prev = to; }); return out; };
  const near = () => T.here ? T.all().filter(i => i.kind != "Place").map(i => ({ ...i, km: T.km(T.here, [i.lat, i.lon]) })).sort((p, q) => p.km - q.km).slice(0, 15).map(i => ({ ...(i.kind == "Museum" ? row.Museum(MUSEUMS.find(m => m.id == i.id)) : i.kind == "To do" ? row.Do(doBy[i.id]) : own(i)), r: T.far(i.km) })) : [];
  const own = i => ({ k: "mine:" + (i.pin || i.name), kind: "Mine", ic: "pin", t: i.name, sub: i.sub, r: "", lat: i.lat, lon: i.lon, p: "", q: i.q, pin: i.pin });
  const mine = () => [...T.all().filter(i => i.kind == "Mine").map(own), ...PLACES.filter(p => saved.has(p.id)).map(p => row.Place(p)), ...DO.filter(d => saved.has(d[0])).map(d => row.Do(d)), ...MUSEUMS.filter(m => saved.has(m.id)).map(row.Museum)];

  /* q: the button. re: words that mean this question. a: the answer. n: what to call the results when you add a town, "easy" or "free" */
  const TOPICS = [
    { id: "trip", q: "Our trip", re: /^our trip$|\bitinerary\b/, a: () => ROUTES[st.trip].note, n: ["stop", "stops"], rows: () => stops(st.trip), line: 1, trips: 1 },
    { id: "hike", q: "Where can we hike?", re: /\b(hik\w*|walks?|walking|trek\w*|trails?)\b/, a: () => "Start with Cocora: palms, river and swinging bridges in one morning.", n: ["hike", "hikes"], rows: () => DO.filter(d => d[3] == "Hike").map(d => row.Do(d)) },
    { id: "arch", q: "What should an architect see?", re: /\b(architect\w*|buildings?|brutalis\w*)\b/, a: () => "Bogotá for brick, Barichara for earth, Cartagena for walls, Quito for gold and concrete.", n: ["place for an architect", "places for an architect"], rows: () => P(["bogota", "salmona-tour", "barichara", "earth-workshops", "medellin", "cartagena", "villa-de-leyva", "casa-terracota", "quito", "brutalist-quito", "cuenca"]) },
    { id: "sea", q: "Where do we swim?", re: /\b(swim\w*|sea|beach\w*|snorkel\w*|islands?|caribbean)\b/, a: () => "The Caribbean, not the Pacific. The Rosario islands are easiest. In Tayrona, swim only at La Piscina and Cabo San Juan.", n: ["place to swim", "places to swim"], rows: () => P(["rosario", "rosario-snorkel", "tayrona", "tayrona-walk", "san-andres", "santa-marta"]) },
    { id: "eat", q: "Where do we eat?", re: /\b(eat\w*|food|restaurants?|dinner|lunch|breakfast)\b/, a: () => "Book Celele in Cartagena first. Use Directions to confirm the address.", n: ["place to eat", "places to eat"], rows: () => EAT.map(row.Eat) },
    { id: "stay", q: "Where do we sleep?", re: /\b(sleep\w*|stay\w*|hotels?|hostels?|airbnb|rooms?)\b/, a: () => "Bogotá is booked. Reserve three nights in Salento for five, and keep one Cartagena room for two on 17 January.", n: ["place to sleep", "places to sleep"], rows: () => STAY.map(row.Stay) },
    { id: "mus", q: "Which museums?", re: /\b(museums?|galler\w*|church\w*)\b/, a: () => "The Gold Museum in Bogotá, if you only have time for one. Check opening days before you go.", n: ["museum or church", "museums and churches"], rows: () => MUSEUMS.map(row.Museum) },
    { id: "move", q: "Do we fly or drive?", re: /\b(fly|flights?|planes?|bus|buses|drive|driving|transport)\b/, a: () => `Fly between regions and drive inside them: ${FACTS[st.trip].flights} flights on this trip, and no night buses.`, n: ["journey", "journeys"], rows: () => legs(st.trip), trips: 1 },
    { id: "do", q: "What can we do?", re: /\b(things to do|activit\w*|tours?|excursions?)\b/, a: () => "Hikes, tours, museums and workshops. Add a town, or the word free, to narrow it down.", n: ["thing to do", "things to do"], rows: () => [...DO.map(d => row.Do(d)), ...MUSEUMS.map(row.Museum)] },
    { id: "safe", q: "Is it safe?", re: /\b(safe\w*|danger\w*|risk\w*|crime)\b/, a: () => `Review advice on crowds and mountain roads before setting out. Check these places before you go, and read the advice for ${a("https://www.gov.uk/foreign-travel-advice/colombia", "Colombia")} and ${a("https://www.gov.uk/foreign-travel-advice/ecuador", "Ecuador")}.`, n: ["place to check first", "places to check first"], rows: () => PLACES.filter(p => p.check).map(p => row.Place(p)) },
    { id: "near", q: "What's near me?", re: /\bnear (me|us|here)\b|\bwhere (am|are) (i|we)\b/, a: () => T.here ? "The closest things in this guide. Distances are straight lines." : "Share your position to see what is close.", n: ["thing near you", "things near you"], rows: near, near: 1 },
    { id: "mine", q: "Saved and our pins", re: /\b(saved|favou?rites?|our pins|my pins)\b/, a: () => "Everything you gave a heart, your bookings with a map link, and your own pins.", n: ["saved place", "saved places"], rows: mine, add: 1 }
  ];
  /* filters of the list on the front page. They also decide which pins you see */
  const none = () => ({ w: "all", t: "all", s: 0, v: 0 }); let F = none(), topic = "";
  const onTrip = id => Plan.days.some(d => d.p == id || d.h == id), inW = r => F.w == "all" || r.p == F.w || (F.w == "trip" ? r.p && onTrip(r.p) : by[r.p]?.c == F.w), pass = r => inW(r) && (F.t == "all" || r.ty == F.t) && (!F.s || r.rare), used = () => F.w != "all" || F.t != "all" || F.s;
  const count = (L, f) => L.reduce((o, r) => { const k = f(r); if (k) o[k] = (o[k] || 0) + 1; return o; }, {});
  const pick = (k, label, o) => `<select data-f="${k}" aria-label="${label}">${o.map(([v, t]) => Array.isArray(t) ? `<optgroup label="${esc(v)}">${t.map(([v, t]) => `<option value="${esc(v)}"${F[k] == v ? " selected" : ""}>${esc(t)}</option>`).join("")}</optgroup>` : `<option value="${esc(v)}"${F[k] == v ? " selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
  const filters = () => { const A = res.all || [], id = res.t?.id; if (["trip", "move", "near", "safe"].includes(id) || A.length < 9) return ""; const P = count(A, r => r.p), T2 = count(A.filter(inW), r => r.ty), N = Object.keys(P), C = ["Colombia", "Ecuador"].filter(c => N.some(p => by[p].c == c));
    return `<div class="flt" role="group" aria-label="Filter the list">${N.length < 2 && F.w == "all" ? "" : pick("w", "Where", [["all", "Everywhere"], ["trip", "On our trip"], ...C.map(c => [c, "All of " + c]), ...C.map(c => ["Places in " + c, PLACES.filter(p => p.c == c && P[p.id]).map(p => [p.id, `${Profile.short(p.n)} (${P[p.id]})`])])])}${Object.keys(T2).length > 1 || F.t != "all" ? pick("t", "Type", [["all", "Every type"], ...Object.keys(T2).sort().map(t => [t, `${t} (${T2[t]})`])]) : ""}${A.some(r => r.rare) ? `<button type="button" class="chip" data-star aria-pressed="${!!F.s}">${ico("star")}Worth a detour</button>` : ""}<button type="button" class="chip" data-inview aria-pressed="${!!F.v}">${ico("map")}Only what the map shows</button><p aria-live="polite"><span id="fcount"></span>${used() ? '<button type="button" data-clearf>Clear filters</button>' : ""}</p></div>`; };
  // “Only what the map shows”: the list follows the map while you move it
  const follow = () => { const ol = document.querySelector("#exlist .rows"); if (!ol) return; const b = F.v && map?.box(); let n = 0; [...ol.children].forEach((li, i) => { const r = res.rows[i], ok = (!cat || r.cats?.includes(cat)) && (!b || r.lat != null && r.lat > b[0] && r.lat < b[2] && r.lon > b[1] && r.lon < b[3]); li.hidden = !ok; n += ok; }); const c = $("fcount"); if (c) c.textContent = n == (res.all || []).length ? `${n} in the list` : `${n} of ${res.all.length}`; };
  const refilter = () => { const was = $("exlist").scrollTop, y = $("exlist").querySelector(".flt")?.offsetTop || 0, e = document.activeElement?.dataset, k = e && (e.f ? `[data-f="${e.f}"]` : "star" in e ? "[data-star]" : "inview" in e ? "[data-inview]" : ""); ask(1, 1); if (wide()) $("exlist").scrollTop = Math.min(was, Math.max(0, y - 90)); if (k) $("exlist").querySelector(k)?.focus({ preventScroll: true }); };
  const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const STOP = new Set("a an and are at can do for from go good best nice in is it me my near of on or our see should some the there to we what where which with i us around visit find show places place things thing january february".split(" "));
  const NAMES = PLACES.flatMap(p => norm(p.n.replace(/\(.*?\)/g, "")).split(/\/|,| and /).map(s => [s.replace(/\b(valle de|islas del|national park|canyon|carnival|salt cathedral|de indias|de cabal)\b/g, "").trim(), p])).filter(n => n[0].length > 3);

  function answer(q) {
    const n = " " + norm(q).replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim() + " ", key = n.trim();
    const t = !key ? TOPICS[0] : TOPICS.find(t => norm(t.q).replace(/[^a-z0-9 ]+/g, " ").trim() == key) || TOPICS.find(t => t.re.test(key));
    if (!t) { const r = search(q); return { rows: r, a: r.length ? `${r.length} ${r.length == 1 ? "result" : "results"} for “${esc(q.trim())}”` : `Nothing here for “${esc(q.trim())}”. Try a town, a dish, or a word like “lake”.` }; }
    let rows = t.rows(), left = n; const whole = !key || norm(t.q).replace(/[^a-z0-9 ]+/g, " ").trim() == key; if (whole) return { t, rows, a: t.a() };
    const at = NAMES.filter(([w]) => n.includes(" " + w + " ")).map(([w, p]) => (left = left.replace(w, " "), p)), c = ["Colombia", "Ecuador"].filter(c => n.includes(c.toLowerCase())), say = [];
    if (at.length) rows = rows.filter(r => at.some(p => p.id == r.p)); else if (c.length == 1) rows = rows.filter(r => r.p && by[r.p].c == c[0]);
    const easy = /\beasy\b/.test(n) && rows.some(r => r.eff), free = /\bfree\b/.test(n); if (easy) rows = rows.filter(r => r.eff == 1); if (free) rows = rows.filter(r => r.free);
    const w = left.replace(new RegExp(t.re.source, "g"), " ").split(" ").filter(w => w.length > 2 && !STOP.has(w) && !/^(easy|free|colombia|ecuador)$/.test(w)), f = w.length ? rows.filter(r => w.every(v => norm(r.t + " " + r.sub).includes(v))) : []; if (f.length) rows = f;
    const place = at.length ? [...new Set(at.map(p => p.n))].join(" and ") : c.length == 1 ? c[0] : "", ad = [easy && "easy", free && "free"].filter(Boolean).join(", ");
    if (!place && !ad && !f.length) return { t, rows, a: t.a() };
    return { t, rows, a: `${rows.length || "No"} ${ad ? ad + " " : ""}${t.n[rows.length == 1 ? 0 : 1]}${place ? " in " + esc(place) : ""}${rows.length ? "." : " in this guide."}`, none: !rows.length };
  }

  /* the card of the chosen place */
  const dl = l => `<dl>${l.filter(r => r[1]).map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join("")}</dl>`;
  const go = (r, mode) => `https://www.google.com/maps/dir/?api=1${r.from ? "&origin=" + enc(full(r.from)) : ""}&destination=${enc(r.q)}${mode ? "&travelmode=" + mode : ""}`;
  // The trip map and the day links use the same itinerary, including return visits.
  const visitDate = i => {
    const [start, end] = DAY[st.trip][i];
    return end ? ROUTES[st.trip].days[i][0] : shortDate.format(day(start));
  };
  function cityVisit(p) {
    const trip = st.trip, visits = [];
    ROUTES[trip].days.forEach(([, title, stops], i) => {
      if (!stops.includes(p.id)) return;
      const link = a(`#day-${trip}-${i}`, `<b>${esc(visitDate(i))}</b><span>${esc(title)}</span>${ico("next")}`, "city-day");
      if (i === selectedDay) visits.unshift(link);
      else visits.push(link);
    });
    const limit = selectedDay == null ? 2 : 1;
    const more = visits.length - limit;
    const days = visits.length ? `<div class="city-days">${visits.slice(0, limit).join("")}${more > 0 ? `<details><summary>${more} more ${more === 1 ? "day" : "days"}</summary>${visits.slice(limit).join("")}</details>` : ""}</div>` : "";
    const note = (label, text) => text ? `<p class="city-note"><b>${label}</b> ${esc(text)}</p>` : "";
    return `<p class="city-intro">${esc(p.one)}</p>${days}${note("Start with", p.todo[0])}${note("Getting there", p.how)}${note("Entry", p.fee)}${note("Local tip", p.tip)}`;
  }

  const cityGuide = p => typeof GUIDE === "undefined" ? null : GUIDE[p.id];
  function cityClimate(p) {
    const c = cityGuide(p)?.climate;
    return `<span>${ico("peak")}${metres(ALT[p.id])}</span>${c ? `<span>${c.lo}–${c.hi} °C</span><span>${ico("rain")}${RAIN[c.rain]}</span>` : `<span>${zoneOf(p.id).t}</span>`}`;
  }
  function cityPanel(p, key) {
    if (key === "visit") return cityVisit(p);
    const item = (url, name, detail, icon, price = "") => a(url,
      `${ico(icon)}<span><b>${esc(name)}</b><small>${esc(detail)}</small></span>${price ? `<strong>${esc(price)}</strong>` : ico("next")}`, "city-item");
    // Put the user's planned stops first and keep the guide's order for the rest.
    const planned = new Map();
    if (key !== "stay") DAY[st.trip].forEach(([, , sleep, activities, meals], i) => {
      if (key === "eat" && sleep !== p.id && !ROUTES[st.trip].days[i][2].includes(p.id)) return;
      for (const id of key === "do" ? activities : meals) if (!planned.has(id)) planned.set(id, i);
    });
    const rank = entry => planned.get(entry[0]) ?? DAY[st.trip].length;
    const byPlan = (a, b) => rank(a) - rank(b);
    const detail = (entry, ...parts) => [planned.has(entry[0]) && visitDate(rank(entry)), ...parts].filter(Boolean).join(" · ");
    if (key === "do") {
      const sights = cityGuide(p)?.sights || [];
      const activities = DO.filter(d => d[2] === p.id).sort(byPlan).map(d =>
        item("#" + d[0], d[1], detail(d, hrs(d[4]), d[8] && "Book ahead"), KIND[d[0]] || "do"));
      const places = sights.map((s, i) => item(x.sightHref(p.id, i), s.n, [s.time, s.fee].filter(Boolean).join(" · "), s.kind));
      return activities.join("") + places.join("") || p.todo.map(t => `<p class="city-note">${esc(t)}</p>`).join("");
    }
    const eat = key === "eat", venues = (eat ? EAT : STAY).filter(e => e[1] === p.id);
    const label = eat ? "Restaurant guide" : "Accommodation guide";
    const all = a(`#${key}/${p.id}`, `${label} (${venues.length})${ico("next")}`, "city-all");
    return all + venues.sort(byPlan).slice(0, 4).map(e => {
      const meta = e[6], description = eat ? detail(e, meta.dish || e[2]) : detail(e, e[2], meta.area, e[4]);
      const level = eat ? e[4] : !e[4] && meta.level;
      return item(venueUrl(e), e[0], description, (eat ? EATS : STAYS)[meta.type][1], level ? "$".repeat(level) : "");
    }).join("");
  }

  function cityCard(r, p) {
    if (r.picks?.drawings) return `<div class="cb city-body drawing-panel">
      <div class="ch"><h2>${a("#"+p.id,esc(p.n))}</h2><button type="button" class="x" data-shut aria-label="Close">×</button></div>
      <div id="city-panel" tabindex="0">${r.picks.sights.map(v=>GuideEdition.preview(p.id,v.i)).join("")}</div></div>`;
    const options = [["visit", "Visit"], ["do", "Do"]];
    if (EAT.some(e => e[1] === p.id)) options.push(["eat", "Eat"]);
    if (STAY.some(e => e[1] === p.id)) options.push(["stay", "Sleep"]);
    return `<div class="cb city-body z-${r.z}">
      <div class="city-photos">${Photos.list(p.id).slice(0, 2).map((_, i) =>
        pic(p.id, "", `data-list="1" data-i="${i}" data-alt="${esc(p.n)}"`, 0)).join("") || pic(p.id, "", "", 0)}</div>
      <div class="ch"><div><small>${esc(p.c)}</small><h2>${a("#" + p.id, esc(p.n))}</h2></div>
        ${sv(p.id, p.n)}<button type="button" class="x" data-shut aria-label="Close">×</button></div>
      <div class="city-climate">${cityClimate(p)}</div>
      <div class="city-options" role="group" aria-label="Explore ${esc(p.n)}">${options.map(([key, label]) =>
        `<button type="button" data-city="${key}" aria-controls="city-panel" aria-pressed="${key === "visit"}">${label}</button>`).join("")}</div>
      <div id="city-panel" tabindex="0">${cityVisit(p)}</div>
      <div class="city-actions"><div class="city-audio">${x.audioLink(p.id, "icon")}</div>${a("#" + p.id, "Read guide" + ico("next"), "btn")}${a(go(r), ico("map") + "Directions", "btn b")}</div>
    </div>`;
  }

  function card(r) {
    const p = by[r.p];
    if (r.kind === "Place") return cityCard(r, p);
    const d = r.kind == "To do" && doBy[r.id], m = r.kind == "Museum" && MUSEUMS.find(m => m.id == r.id), L = [];
    let one = r.sub, tip = "", btn = "";
    if (d) { one = d[9]; L.push(["Where", a("#" + p.id, esc(p.n))], ["Time", hrs(d[4])], ["Effort", eff(d[5])], ["Price", esc(d[7])], ["Start", esc(d[10])]); tip = d[8] ? "Book this one ahead." : ""; }
    if (m) { one = m.one; L.push(["City", a("#" + p.id, esc(p.n))], ["Open", esc(m.open)], ["Entry", esc(m.fee)], ["Time", esc(m.time)]); }
    if (r.kind == "Restaurant") { one = r.e[2]; L.push(["City", a("#" + p.id, esc(p.n))], ["Price", r.r]); tip = r.e[3]; }
    if (r.kind == "Hotel") { one = r.e[3]; L.push(["City", a("#" + p.id, esc(p.n))], ["Type", esc(r.e[2])], ["Price", esc(r.e[4])]); }
    if (r.cityOnly) L.push(["Map", "City only. Use Directions for the venue."]);
    if (r.from) { L.push(["Date", r.r]); }
    if (r.kind == "Mine") btn = r.pin ? `<button type="button" class="btn b" data-unpin="${esc(r.pin)}">Remove pin</button>` : a("#now", "Bookings", "btn b");
    else btn = r.href ? a(r.href, "Read guide", "btn b") : r.id ? a("#" + r.id, "Read guide", "btn b") : r.kind === "Hotel" ? a(availability(r.e), "Check dates", "btn b") : r.e ? a(venueUrl(r.e), r.e[6].web ? "Website" : "Google Maps", "btn b") : a("#" + r.p, "Read guide", "btn b");
    if (GuideEdition.get(r.k)?.after && (r.href || r.id)) btn += a((r.href || "#"+r.id)+"/figure","Drawing","btn b");
    return `${r.set ? picE(r.set, r.e) : r.ph ? pic(r.ph, "", `data-fb="${r.p}"`) : ""}<div class="cb"><div class="ch"><h2>${r.e ? a(venueUrl(r.e), esc(r.t)) : esc(r.t)}</h2>${r.id ? sv(r.id, r.t) : ""}<button type="button" class="x" data-shut aria-label="Close">×</button></div><p>${esc(one)}</p>${dl(L)}${tip ? `<p class="tip">${esc(tip)}</p>` : ""}<div class="row two2">${a(go(r), "Directions", "btn")}${btn}</div></div>`;
  }

  /* the page */
  let guideRows, cards, map, box, res = { rows: [] }, sel = "", cat = "", adding = false, last = "";
  const wide = () => GMap.split.matches;
  const tablet = matchMedia("(max-width:1240px)");
  const docked = () => wide() && (tablet.matches || !!cards);
  const pad = () => !wide() && innerWidth > innerHeight && innerHeight <= 500
    ? { top: 28, left: 34, bottom: 32, right: 64 }
    : guideRows
    ? { top: wide() ? 42 : 136, left: 36, bottom: wide() ? 66 : 42, right: sel && wide() && !docked() ? 450 : wide() ? 92 : 64 }
    : wide() ? { top: 96, left: 60, bottom: res.t?.id == "trip" ? 50 : 96, right: sel && !docked() ? 530 : 110 } : { top: 136, left: 40, bottom: sel ? Math.max(48, innerHeight * .54 - (innerHeight - Math.min(innerHeight * .56, 470)) + 30) : res.t?.id == "trip" ? 130 : 48, right: 100 };
  // Reserve the complete network for Travel. In Our trip, use the date
  // under the cursor so separate visits to the same city stay distinct.
  const noRoute = [];
  let selectedDay;
  const route = (key, day) => {
    if (key === undefined) { key = sel; day = selectedDay; }
    if (res.t?.id === "move") {
      const journey = key && res.rows.find(r => r.k === key);
      return journey ? GMap.dayRoute(st.trip, journey.day).line : GMap.route(st.trip);
    }
    if (!key || (res.t?.id !== "trip" && guideRows?.[0]?.kind !== "Place")) return noRoute;
    const trip = guideRows ? "all" : st.trip;
    const index = day ?? Profile.stops(trip).find(s => s.id === key)?.i;
    return index == null ? noRoute : GMap.dayRoute(trip, index).line;
  };
  const list = () => { const t = res.t, one = t?.trips ? `<select id="which" aria-label="Which trip">${Object.entries(ROUTES).map(([k, r]) => `<option value="${k}"${k == st.trip ? " selected" : ""}>${esc(r.s)}</option>`).join("")}</select>` : "";
    const intro = guideRows ? (!guideRows.length ? '<p class="map-note">No matches. Try clearing filters.</p>' : "") : `<a class="back-guide" href="#guide/map">${ico("map")}Guide map</a>${t?.id == "trip" ? soon() : ""}<div class="an">${t?.id == "trip" ? `<p class="edition">${esc(ROUTES[st.trip].d)} · ${res.rows.length} stops</p>` : ""}<h1>${t?.id == "trip" ? esc(ROUTES[st.trip].n) : res.a}</h1>${t?.id == "trip" ? `<p>${res.a}</p>` : ""}${one || t?.near || t?.add || res.none ? `<div class="row">${one}${t?.id == "trip" ? a("#trip-" + st.trip, "Day by day", "btn b") : ""}${t?.near ? `<button type="button" class="btn" data-near>${T.here ? "Update my position" : "Use my position"}</button>` : ""}${t?.add ? `<button type="button" class="btn b" data-add aria-pressed="${adding}">${adding ? "Now tap the map" : "Add a pin"}</button>` : ""}${res.none ? `<button type="button" class="btn b" data-ask="${esc(t.q)}">See all ${t.n[1]}</button>` : ""}</div>` : ""}<p class="sub" id="exmsg" aria-live="polite">${t?.id == "mine" && !res.rows.length ? "Nothing saved yet. Tap a heart on any place." : ""}</p></div>${filters()}`;
    return `${intro}
<ol class="rows">${res.rows.map((r, i) => r.lat == null ? `<li><a class="rw" href="${esc(r.href)}"><i>${i + 1}</i><span><b>${esc(r.t)}</b><small>${esc(cut(r.sub))}</small></span><em>${r.kind}</em></a></li>` : `<li${cat && !r.cats?.includes(cat) ? " hidden" : ""}><button type="button" class="rw z-${r.z || "none"}" data-r="${i}" aria-pressed="${r.k == sel}"><i>${String(i+1).padStart(2, "0")}</i><span><b>${esc(r.t)}</b><small>${esc(cut(r.sub))}</small></span><em>${esc(r.r || (t ? "" : r.kind))}</em></button></li>`).join("")}</ol>
${t?.near && T.here ? `<div class="row ps">${["restaurants", "supermarket", "pharmacy", "ATM", "coffee", "bus terminal"].map(w => a(`https://www.google.com/maps/search/${enc(w)}/@${T.here.join(",")},15z`, w[0].toUpperCase() + w.slice(1), "btn b")).join("")}</div>` : ""}`; };
  // Reserve space only when the card reaches the elevation strip. Keep the
  // scale stable while the pointer is moving between stops of different sizes.
  let scrubbing = false;
  const fitProfile = () => {
    const card = $("excard"), strip = $("exprof");
    if (scrubbing || !card || !strip) return;
    const overlaps = wide() && !docked() && !card.hidden && card.offsetTop + card.offsetHeight > strip.offsetTop;
    strip.classList.toggle("inset", overlaps);
  };
  const profileLayout = new ResizeObserver(fitProfile);
  const refit = () => {
    if (!map || !$("exmap")) return;
    fitProfile();
    map.eng?.touch?.(guideRows && !wide() ? "pan-y" : "none");
    map.pad = pad();
    map.fit(true);
    if (sel) map.select(sel);
  };
  GMap.split.addEventListener("change", refit);
  tablet.addEventListener("change", refit);
  // Hover never commits a selection, scrolls the list or opens a card.
  let previewKey = "", previewDay;
  function preview(key = "", fromChart = false, day) {
    if (key === previewKey && day === previewDay) return;
    previewDay = day;
    map?.line(key ? route(key, day) : route());
    previewKey = key;
    map?.highlight(key);
    const list = $("exlist");
    list?.querySelector(".preview")?.classList.remove("preview");
    if (key) list?.querySelector(`[data-${cards ? "pin" : "r"}="${res.rows.findIndex(r => r.k === key)}"]`)?.classList.add("preview");
    if (!fromChart && prof) prof.preview(key ? prof.stops.findIndex(s => s.id === key) : null);
  }
  let prof, profOf = "";
  const legend = () => `<span class="leg">${ZONES.slice().reverse().map(z => `<span class="z-${z.id}">${z.n}</span>`).join("")}</span>`;
  const selectedPlace = () => map.details.find(r => r.k === sel)?.p || sel;
  function strip() {
    const e = $("exprof"), ex = document.querySelector(".ex");
    if (!e) return;
    const profile = guideRows?.[0]?.kind === "Place" ? guideRows : res.t?.id === "trip" ? st.trip : null;
    ex.classList.toggle("pf", !!profile);
    ex.classList.toggle("sel", !!sel);
    const guideBar = `<div class="guide-key"><a class="route-link" data-mt="all" href="#home">${ico("trip")}<span>Route<span class="route-suffix"> &amp; elevation</span></span></a>
      ${guideRows?.[0]?.e ? "<span>Approximate locations</span>" : legend()}${profile ? '<span class="elevation-value" aria-hidden="true"></span>' : ""}</div>`;
    if (!profile) {
      prof?.stop();
      prof = null;
      e.innerHTML = guideRows ? guideBar : legend();
      return;
    }
    if (!prof || profOf !== profile || !e.querySelector(".prof")) {
      prof?.stop();
      profOf = profile;
      const topics = `<p><span class="cats" role="group" aria-label="Show one kind of place">${Object.entries(CATS).map(([k, t]) => `<button type="button" data-cat="${k}" aria-pressed="${k == cat}">${ico(k)}${t}</button>`).join("")}</span><b>Drag along the trip</b>${legend()}</p>`;
      e.innerHTML = (guideRows ? guideBar : topics) + "<div></div>";
      prof = Profile.mount(e.lastChild, profile, { readout: e.querySelector(".elevation-value"), hover: s => preview(s?.id, true, s?.i), pick: s => {
        scrubbing = true;
        ex.classList.add("scrubbing");
        if (sel != s.id || selectedDay !== s.i) choose(s.id, 1, s);
      }, done: () => {
        scrubbing = false;
        ex.classList.remove("scrubbing");
        ex.classList.toggle("sel", !!sel);
        fitProfile();
      } });
    }
    const place = selectedPlace();
    const i = prof.stops.findIndex(s => s.id == place && (selectedDay == null || s.i === selectedDay));
    prof.set(guideRows?.length === 1 ? 0 : i);
  }
  const showCard = () => {
    const r = res.rows.find(r => r.k === sel) || map.details.find(r => r.k === sel), c = $("excard");
    if (!c) return;
    c.hidden = !r;
    c.innerHTML = r ? card(r) : "";
    AudioGuide.mapCard(!!r);
    if (!r) return;
    c.scrollTop = 0;
    Photos.fill(c); Art.all(c); Shots.arm(c);
    if (r.kind === "Place" && !cityGuide(by[r.p])) x.loadGuides();
  };
  // Fill in deferred guide data without resetting the open section or map selection.
  const guidesReady = () => {
    if (res.t?.id === "trip" && map) {
      map.details = localPins(res.rows);
      map.eng?.layout();
    }
    const city = $("excard")?.querySelector(".city-body");
    if (!city) { if (st.q) ask(); return; }
    const p = by[sel];
    city.querySelector(".city-climate").innerHTML = cityClimate(p);
    city.querySelector(".city-audio").innerHTML = x.audioLink(p.id, "icon");
    if (city.querySelector('[data-city="do"][aria-pressed="true"]')) $("city-panel").innerHTML = cityPanel(p, "do");
  };
  const tick = () => {
    const place = selectedPlace();
    document.querySelectorAll("#exlist [data-r]").forEach(b => b.setAttribute("aria-pressed", res.rows[+b.dataset.r].k === place));
  };
  function choose(k, scroll, drag) { preview(); selectedDay = drag?.i; sel = k; tick(); showCard(); if (!drag) strip(); map.pad = pad(); map.line(route()); map.select(k); if (k && !wide() && !guideRows) scrollTo({ top: 0 }); if (scroll && k) {
      if (cards) x.finishResults();
      const row = cards ? $("exlist").querySelector(`[data-pin="${guideRows.findIndex(r => r.k === selectedPlace())}"]`) : $("exlist").querySelector('.rw[aria-pressed="true"]');
      row?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
    } }
  function ask(keep, refit) { if (guideRows || !$("exlist")) return; preview(); selectedDay = undefined; res = answer(st.q); if ((res.t?.id || st.q) != topic) { topic = res.t?.id || st.q; F = none(); } res.all = res.rows; if (res.all.length > 8) res.rows = res.all.filter(pass); if (res.t?.id != "trip") cat = ""; map.cat = cat; map.numbered = res.t?.id === "trip"; const old = sel; sel = keep && res.rows.some(r => r.k == old) ? old : wide() && st.q.trim() && res.rows.length < (docked() ? 2 : 4) && res.rows[0]?.lat != null ? res.rows[0].k : ""; if (!keep) adding = false;
    $("exlist").innerHTML = list(); if (!keep) $("exlist").scrollTop = 0; showCard(); strip(); map.set(res.rows, { here: T.here, details: res.t?.id === "trip" ? localPins(res.rows) : [], sel, line: route(), pad: pad(), fit: !keep || refit || last != st.q }); follow(); last = st.q;
    $("asks").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.ask == (res.t && !res.none && res.t.q)));
    const c = $("asks").querySelector("[aria-pressed=true]"); if (c) $("asks").scrollTo({ left: c.offsetLeft - 60 }); else $("asks").scrollTo({ left: 0 }); }

  // open the map with one place chosen
  const show = id => { cat = ""; if (stops("all").some(r => r.k == id)) { st.trip = "all"; st.q = ""; sel = id; } else st.q = by[id].n; location.hash = "home"; };
  // The host and map canvas stay connected when opening a guide or
  // changing filters. Only the content around them belongs to the page.
  const shell = document.createElement("div");
  const host = document.createElement("div");
  shell.append(host);
  // Keep just the last unexpanded place index, including its loaded photos.
  // Compare rendered markup so filters, new guide data and edits invalidate it.
  let index;
  function results(page) {
    if (page.cacheIndex && page.cacheIndex === index?.html &&
        index.list.querySelectorAll(".guide-stop").length === page.rows.length) {
      page.more = null;
      const list = index.list;
      list.querySelector(".preview")?.classList.remove("preview");
      list.querySelectorAll("[data-s]").forEach(b => b.setAttribute("aria-pressed", saved.has(b.dataset.s)));
      list.querySelectorAll(".listen").forEach(b => delete b.dataset.action);
      return list;
    }
    const list = document.createElement("div");
    list.id = "exlist";
    if (page.body) list.innerHTML = `<div class="guide-results">${page.body}</div>`;
    if (page.cacheIndex) index = { html: page.cacheIndex, list };
    return list;
  }
  function clearContent() {
    for (const child of [...shell.children]) if (child !== host) child.remove();
  }
  function render(page, reading) {
    if (shell.parentNode !== main) main.replaceChildren(shell);
    else while (shell.previousSibling) shell.previousSibling.remove();
    clearContent();
    shell.className = reading ? "reading-shell" : "ex";
    host.id = reading ? "reading-map" : "exmap";
    host.className = reading ? "" : "exmap";
    host.setAttribute("role", "region");
    host.setAttribute("aria-label", "Guide map");
    if (reading) {
      const article = document.createElement("div");
      article.className = "reading-body";
      article.innerHTML = page;
      shell.append(article);
    } else {
      guideRows = page.rows;
      cards = !!page.body;
      if (page.head) shell.insertAdjacentHTML("beforebegin", page.head);
      host.before(results(page));
      host.insertAdjacentHTML("afterend", '<div id="exprof"></div><div id="excard" hidden aria-live="polite"></div>');
    }
  }
  function mount() {
    const reading = $("reading-map");
    const at = reading || $("exmap");
    if (!at) {
      // Release article DOM when leaving the map for a different section.
      clearContent();
      prof?.stop();
      prof = null;
      profileLayout.disconnect();
      return;
    }
    scrubbing = false;
    profileLayout.disconnect();
    if (!reading) {
      profileLayout.observe(at);
      profileLayout.observe($("excard"));
    } else {
      prof?.stop();
      prof = null;
    }
    if (!box) {
      box = document.createElement("div");
      box.className = "mapbox";
      at.append(box);
      map = GMap.make(box, { overview: true, imagery: true, page: true, locate: T.locate,
        showingCard: () => $("excard") && !$("excard").hidden,
        onAudioOpen: () => { if ($("excard") && sel) choose(""); },
        onPick: r => {
          if (!$("reading-map")) return r.lat != null && choose(r.k, 1);
          if (r.e) return window.open(venueUrl(r.e), "_blank", "noopener");
          if (r.article != null) {
            $("s-" + r.article)?.scrollIntoView({ block: wide() ? "center" : "start" });
          } else if (r.href || r.id) location.hash = r.href || r.id;
        },
        onMove: () => F.v && follow(),
        onGroup: pins => {
          if ($("reading-map") || pins.some(r => r.layer)) return false;
          const p = pins[0].p;
          if (!pins[0].g || pins.some(r => r.p !== p)) return false;
          if (guideRows) return x.filterCity(p);
          if (F.w === p) return false;
          F.w = p;
          sel = "";
          refilter();
          return true;
        },
        onEngine: google => {
          box.dataset.g = google ? 1 : "";
          map?.eng?.touch?.($("reading-map") || guideRows && !wide() ? "pan-y" : "none");
        },
        onClick: (lat, lon) => !$("reading-map") && adding && name(+lat.toFixed(5), +lon.toFixed(5))
      });
    }
    if (!box.isConnected && !map.full) at.append(box);
    map.opt.page = map.opt.street = !!reading;
    map.opt.compactLabels = !!reading || !!guideRows;
    if (reading) {
      map.highlight("");
      map.cat = "";
      map.numbered = false;
      map.eng?.touch?.("pan-y");
      map.here = T.here;
      return map;
    }
    map.eng?.touch?.(guideRows && !wide() ? "pan-y" : "none");
    if (!guideRows) { ask(1); return map; }
    // Guide filters have already run. Keep the very same results and order here.
    preview();
    selectedDay = undefined;
    if (!res.guide || !guideRows.some(r => r.k === sel)) sel = "";
    res = { guide: true, rows: guideRows };
    F = none();
    adding = false;
    map.cat = cat = "";
    map.numbered = !cards && !guideRows[0]?.e;
    last = null;
    if (cards) {
      const items = $("exlist").querySelectorAll(".guide-stop,.flist .card,.fgrid .fc");
      items.forEach((card, i) => { card.dataset.pin = i; });
    } else $("exlist").innerHTML = list();
    showCard();
    strip();
    map.set(guideRows, { here: T.here, instant: true, details: localPins(guideRows), sel, line: route(), pad: pad() });
    return map;
  }
  function name(lat, lon) { const d = document.createElement("dialog"); d.className = "nm"; d.innerHTML = `<form method="dialog"><label for="pinname">Name this pin</label><input id="pinname" required maxlength="60" autocomplete="off"><div class="row"><button class="btn" value="ok">Add pin</button><button class="btn b" value="" formnovalidate>Cancel</button></div></form>`;
    d.onclose = () => { const n = d.querySelector("input").value.trim(); if (d.returnValue == "ok" && n) { T.addPin(n, lat, lon); adding = false; ask(1); } d.remove(); }; document.body.append(d); d.showModal(); }

  const topics = { trip: "Our trip", hike: "Hikes", arch: "Architecture", sea: "Beaches", eat: "Eat", stay: "Sleep", mus: "Museums", move: "Travel", do: "Activities", safe: "Safety", near: "Nearby", mine: "Saved" };
  const asks = $("asks");
  asks.innerHTML = TOPICS.map(t => `<button type="button" title="${esc(t.q)}" data-ask="${esc(t.q)}" aria-pressed="false">${ico(({ arch: "arch", mus: "museum", move: "fly", mine: "heart" })[t.id] || t.id)}${topics[t.id]}</button>`).join("");
  // The topic list also works with a mouse when it extends beyond the map.
  const prev = $("topic-prev"), next = $("topic-next");
  const arrows = () => {
    const overflow = asks.scrollWidth - asks.clientWidth;
    prev.disabled = asks.scrollLeft < 1;
    next.disabled = asks.scrollLeft >= overflow - 1;
  };
  asks.addEventListener("scroll", arrows, { passive: true });
  new ResizeObserver(arrows).observe(asks);
  for (const [button, direction] of [[prev, -1], [next, 1]]) {
    button.onclick = () => asks.scrollBy({ left: direction * asks.clientWidth * .78 });
  }

  const main = $("main");
  main.addEventListener("keydown", e => {
    if (e.key === "Escape" && !document.querySelector("dialog[open]")) $("excard")?.querySelector("[data-shut]")?.click();
  });
  const hoverTarget = ".ex [data-pin], .ex .rw[data-r], .ex .pn, [data-tmap] .pn, .scrolly .dy, [data-sg-stop]";
  const track = e => {
    if (e.pointerType === "touch" || (e.type === "pointerover" && e.buttons)) return;
    if (e.type === "focusin" && !e.target.matches(":focus-visible")) return;
    const target = e.target.closest(hoverTarget);
    if (!target || target.contains(e.relatedTarget)) return;
    const enter = e.type === "pointerover" || e.type === "focusin";
    if (target.classList.contains("local")) return;
    if (target.dataset.sgStop) {
      map?.highlight(enter ? target.dataset.sgStop : "");
    } else if (target.closest(".ex")) {
      preview(enter ? target.dataset.stop || res.rows[target.dataset.pin ?? target.dataset.r]?.k : "");
    } else {
      const { i: day, stop: key } = target.dataset;
      tm?.highlight(enter ? day == null ? key : dayPlace(+day) : "");
    }
  };
  for (const event of ["pointerover", "pointerout", "focusin", "focusout"]) main.addEventListener(event, track);
  main.addEventListener("click", e => { const b = e.target.closest("button"); if (!b || !main.querySelector(".ex")) return; const d = b.dataset;
    if (d.r) {
      choose(sel == res.rows[+d.r].k && !wide() ? "" : res.rows[+d.r].k);
      if (docked()) $("excard").querySelector("[data-shut]")?.focus({ preventScroll: true });
    }
    else if (d.city) {
      b.parentElement.querySelectorAll("button").forEach(tab => tab.setAttribute("aria-pressed", tab === b));
      const panel = $("city-panel");
      panel.innerHTML = cityPanel(by[sel], d.city);
      panel.scrollTop = 0;
    }
    else if ("star" in d) { F.s = F.s ? 0 : 1; refilter(); }
    else if ("inview" in d) { F.v = F.v ? 0 : 1; b.setAttribute("aria-pressed", !!F.v); follow(); }
    else if ("clearf" in d) { F = { ...none(), v: F.v }; refilter(); }
    else if (d.cat) { cat = cat == d.cat ? "" : d.cat; map.cat = cat; if (sel && cat && !res.rows.find(r => r.k == sel)?.cats?.includes(cat)) sel = ""; $("exlist").innerHTML = list(); follow(); b.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x.dataset.cat == cat)); choose(sel); }
    else if ("shut" in d) {
      const current = $("exlist").querySelector('.rw[aria-pressed="true"]');
      choose("");
      if (docked()) current?.focus({ preventScroll: true });
    }
    else if ("add" in d) { adding = !adding; b.textContent = adding ? "Now tap the map" : "Add a pin"; b.setAttribute("aria-pressed", adding); }
    else if (d.unpin) { T.unpin(d.unpin); sel = ""; ask(1); }
    else if ("near" in d) { b.textContent = "Looking…"; T.locate().then(() => ask(), m => { $("exmsg").textContent = m; b.textContent = "Use my position"; }); } });
  main.addEventListener("change", e => { const f = e.target.dataset.f; if (f) { F[f] = e.target.value; if (f == "w" && F.t != "all" && !res.all.some(pass)) F.t = "all"; refilter(); return; } if (e.target.id == "which") { st.trip = e.target.value; store.set("trip2", st.trip); ask(); $("which")?.focus(); } });

  /* a trip page: the map and the profile follow the day you are reading */
  let tm, seen, dayPlace, tripChapter = () => {}, P2 = [];
  const tripMap = r => {
    tm?.stop(); seen?.disconnect(); tm = null; tripChapter = () => {};
    const el = document.querySelector("[data-tmap]");
    if (!el) return;
    const rows = stops(r);
    const trip = tm = GMap.make(el, {
      page: true, imagery: true, wheel: 1, locate: T.locate,
      onPick(q) {
        if (q.e) window.open(venueUrl(q.e), "_blank", "noopener");
        else location.hash = q.href || q.id;
      }
    });
    const pad = wide() ? { top: 60, left: 60, bottom: 60, right: 130 } : {
      get top() { return innerHeight > 500 ? 94 : 24; }, left: 36, bottom: 24, right: 84
    };
    if (typeof GUIDE === "undefined") x.loadGuides().then(() => {
      if (tm !== trip) return;
      trip.details = localPins(rows);
      trip.eng?.layout();
    });
    const D = ROUTES[r].days;
    let days = [], now = -1;
    dayPlace = i => D[i][2].includes(DAY[r][i][2]) ? DAY[r][i][2] : D[i][2].at(-1);
    const show = i => {
      if (i === now) return;
      now = i;
      days.forEach(d => d.classList.toggle("on", +d.dataset.i === i));
      const { stops, line } = GMap.dayRoute(r, i), k = dayPlace(i);
      tm.sel = k;
      tm.line(line);
      tm.focus(stops.map(id => [by[id].lat, by[id].lon]));
    };
    // A chapter opens with all its stops in view. Reading on moves the map to each day.
    tripChapter = (from, to, k) => {
      const legs = [], ids = new Set;
      for (let i = from; i <= to; i++) {
        const { stops, line } = GMap.dayRoute(r, i);
        legs.push(...line);
        (i === from ? [dayPlace(i)] : stops).forEach(id => ids.add(id));
      }
      now = -1;
      seen.disconnect();
      days = [...main.querySelectorAll(".chapter-days:not([hidden]) .dy")];
      days.forEach(d => { d.classList.remove("on"); seen.observe(d); });
      tm.sel = "";
      const points = [...ids].map(id => [by[id].lat, by[id].lon]);
      if (!trip.rows.length) {
        trip.set(rows, { pad, details: localPins(rows), line: legs, at: points, instant: true });
      } else {
        trip.line(legs);
        trip.focus(points);
      }
      P2.forEach(p => { if (p.kind === "hero") { p.set(-1); p.open(k); } });
    };
    seen = new IntersectionObserver(l => { const e = l.filter(e => e.isIntersecting && days.includes(e.target)).at(-1); if (e) show(+e.target.dataset.i); }, { rootMargin: wide() ? "-30% 0px -65% 0px" : "-44% 0px -50% 0px" }); };
  const profiles = r => { P2.forEach(p => p.stop()); P2 = [...document.querySelectorAll("[data-prof]")].map(el => { const k = el.dataset.prof, t = el.dataset.r || r, S = Profile.stops(t); let picked;
    const o = { hero: { chapters: k === "hero" && x.chapters(t), pick: s => { picked = s; } }, place: { at: S.findIndex(s => s.id == el.dataset.id), pick: s => location.hash = s.id }, today: { at: S.findIndex(s => iso(s.date) == el.dataset.day), pick: s => T.showDay(iso(s.date)) } }[k];
    // Drag along the trip, then let go to open that day. On a phone a drag scrolls the strip and a tap opens the day.
    if (k === "hero") {
      el.onclick = e => x.toDay((picked || chart.near(e)).i);
      el.onkeydown = e => { if (e.key === "Enter" && picked) x.toDay(picked.i); };
    }
    const chart = Object.assign(Profile.mount(el, t, o), { kind: k });
    return chart; }); };
  return { render, mount, localPins, ask, show, guidesReady, tripMap, tripChapter: (...d) => tripChapter(...d), profiles, rowOf: row, TOPICS };
};
