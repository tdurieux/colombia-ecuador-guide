// The front page: ask a question on top, get a short answer, a list and a map of just those places.
// To change a question, its answer or its places, edit TOPICS below.
const Explore = x => {
  const { venueUrl, availability, picE, whenOf, $, esc, a, gm, full, by, doBy, st, saved, pic, sv, eff, hrs, nice, day, iso, spot, T, store, search, soon } = x, enc = encodeURIComponent;
  const cut = (s, n = 120) => s.length > n ? s.slice(0, s.lastIndexOf(" ", n)) + "…" : s;

  /* every pin or list line has the same shape */
  const row = {
    Place: (p, r = "") => ({ k: p.id, id: p.id, kind: "Place", ic: p.k[0], cats: p.k, t: p.n, s: Profile.short(p.n), sub: p.one, r, lat: p.lat, lon: p.lon, p: p.id, q: full(p), ph: p.id }),
    Do: (d, r) => { const p = by[d[2]], c = spot(d[0]) || [p.lat, p.lon]; return { k: d[0], id: d[0], kind: "To do", ic: KIND[d[0]] || "do", ty: d[3], t: d[1], sub: `${p.n}. ${d[9]}`, r: r ?? hrs(d[4]), lat: c[0], lon: c[1], p: d[2], q: d[10] + ", " + p.c, ph: d[0], eff: d[5], free: /free|donation/i.test(d[7]) }; },
    Museum: m => { const c = spot(m.id); return { k: m.id, id: m.id, kind: "Museum", ic: KIND[m.id] || "museum", ty: ({ museum: "Museum", church: "Church", building: "Building", fort: "Fortress", ruin: "Ruins", library: "Library" })[KIND[m.id] || "museum"] || "Museum", t: m.n, sub: `${by[m.p].n}. ${m.one}`, r: "", lat: c[0], lon: c[1], p: m.p, q: m.n + ", " + full(by[m.p]), ph: m.id, free: /free/i.test(m.fee) }; },
    Eat: e => { const p = by[e[1]]; return { k: "eat:" + p.id + ":" + e[0], kind: "Restaurant", set: "eat", ic: EATS[e[6].type][1], ty: EATS[e[6].type][0], g: Profile.short(p.n), rare: e[6].rare, t: e[0], sub: `${p.n}. ${e[2]}`, r: "$".repeat(e[4]), lat: p.lat, lon: p.lon, p: p.id, q: e[6].q, ph: p.id, e }; },
    Stay: e => { const p = by[e[1]]; return { k: "stay:" + p.id + ":" + e[0], kind: "Hotel", set: "stay", ic: STAYS[e[6].type][1], ty: STAYS[e[6].type][0], g: Profile.short(p.n), rare: e[6].rare, t: e[0], sub: `${p.n}. ${e[2]}${e[4] ? ", " + e[4] : ""}`, r: "", lat: p.lat, lon: p.lon, p: p.id, q: e[6].q, ph: p.id, e }; }
  };
  Object.keys(row).forEach(k => { const f = row[k]; row[k] = (...v) => { const o = f(...v); o.z = zoneOf(o.p).id; return o; }; });
  const P = ids => ids.map(i => by[i] ? row.Place(by[i]) : row.Do(doBy[i]));
  const spanTxt = l => { const two = new Set(l.map(s => s.slice(0, 7))).size > 1; const d = l.map(s => day(s)), f = (z, m) => z.getDate() + (m ? " " + z.toLocaleDateString("en-GB", { month: "short" }) : ""); const out = []; d.forEach((z, i) => { const o = out.at(-1); if (o && z - o[1] < 1e8) o[1] = z; else out.push([z, z]); });
    return out.map(([s, e], i) => { const last = i == out.length - 1, same = s.getMonth() == e.getMonth(); return s - e ? f(s, !same) + "–" + f(e, last || !same || two) : f(s, last || two); }).join(", "); };
  const stops = r => { const dates = {}; ROUTES[r].days.forEach((d, i) => { const [s, e] = DAY[r][i]; for (let z = day(s); iso(z) <= (e || s); z.setDate(z.getDate() + 1)) d[2].forEach(p => (dates[p] ||= []).push(iso(z))); });
    return Object.keys(dates).sort((p, q) => dates[p][0] < dates[q][0] ? -1 : dates[p][0] > dates[q][0] ? 1 : 0).map(p => row.Place(by[p], spanTxt([...new Set(dates[p])]))); };
  const legs = r => { let prev = r == "two" ? by.cartagena : null; const out = []; ROUTES[r].days.forEach((d, i) => { const to = by[DAY[r][i][2]]; if (!to) return; if (prev && to != prev && d[4]) out.push({ k: "leg" + i, ...(/plane|fly|flight/i.test(d[4]) ? { kind: "Flight", ic: "fly" } : { kind: "Journey", ic: /boat/i.test(d[4]) ? "boat" : "drive" }), t: `${prev.n} to ${to.n}`, sub: d[4], r: spanTxt([DAY[r][i][0]]), lat: (prev.lat + to.lat) / 2, lon: (prev.lon + to.lon) / 2, p: to.id, q: full(to), ph: to.id, from: prev, to, z: zoneOf(to.id).id }); prev = to; }); return out; };
  const near = () => T.here ? T.all().filter(i => i.kind != "Place").map(i => ({ ...i, km: T.km(T.here, [i.lat, i.lon]) })).sort((p, q) => p.km - q.km).slice(0, 15).map(i => ({ ...(i.kind == "Museum" ? row.Museum(MUSEUMS.find(m => m.id == i.id)) : i.kind == "To do" ? row.Do(doBy[i.id]) : own(i)), r: T.far(i.km) })) : [];
  const own = i => ({ k: "mine:" + (i.pin || i.name), kind: "Mine", ic: "pin", t: i.name, sub: i.sub, r: "", lat: i.lat, lon: i.lon, p: "", q: i.q, pin: i.pin });
  const mine = () => [...T.all().filter(i => i.kind == "Mine").map(own), ...PLACES.filter(p => saved.has(p.id)).map(p => row.Place(p)), ...DO.filter(d => saved.has(d[0])).map(d => row.Do(d)), ...MUSEUMS.filter(m => saved.has(m.id)).map(row.Museum)];

  /* q: the button. re: words that mean this question. a: the answer. n: what to call the results when you add a town, "easy" or "free" */
  const TOPICS = [
    { id: "trip", q: "Our trip", re: /^our trip$|\bitinerary\b/, a: () => ROUTES[st.trip].note, n: ["stop", "stops"], rows: () => stops(st.trip), line: 1, trips: 1 },
    { id: "hike", q: "Where can we hike?", re: /\b(hik\w*|walks?|walking|trek\w*|trails?)\b/, a: () => "Start with Cocora: palms, river and swinging bridges in one morning.", n: ["hike", "hikes"], rows: () => DO.filter(d => d[3] == "Hike").map(d => row.Do(d)) },
    { id: "arch", q: "What should an architect see?", re: /\b(architect\w*|buildings?|brutalis\w*)\b/, a: () => "Bogotá for brick, Barichara for earth, Cartagena for walls, Quito for gold and concrete.", n: ["place for an architect", "places for an architect"], rows: () => P(["bogota", "salmona-tour", "barichara", "earth-workshops", "medellin", "cartagena", "villa-de-leyva", "casa-terracota", "quito", "brutalist-quito", "cuenca"]) },
    { id: "sea", q: "Where do we swim?", re: /\b(swim\w*|sea|beach\w*|snorkel\w*|islands?|caribbean)\b/, a: () => "The Caribbean, not the Pacific. The Rosario islands are easiest. In Tayrona, swim only at La Piscina and Cabo San Juan.", n: ["place to swim", "places to swim"], rows: () => P(["rosario", "rosario-snorkel", "tayrona", "tayrona-walk", "san-andres", "santa-marta"]) },
    { id: "eat", q: "Where do we eat?", re: /\b(eat\w*|food|restaurants?|dinner|lunch|breakfast)\b/, a: () => "Book Celele in Cartagena first. The pin shows the town; the card opens the exact address.", n: ["place to eat", "places to eat"], rows: () => EAT.map(row.Eat) },
    { id: "stay", q: "Where do we sleep?", re: /\b(sleep\w*|stay\w*|hotels?|hostels?|airbnb|rooms?)\b/, a: () => "Book Barichara first: 11 January is a public holiday. The pin shows the town.", n: ["place to sleep", "places to sleep"], rows: () => STAY.map(row.Stay) },
    { id: "mus", q: "Which museums?", re: /\b(museums?|galler\w*|church\w*)\b/, a: () => "The Gold Museum in Bogotá, if you only have time for one. Check opening days before you go.", n: ["museum or church", "museums and churches"], rows: () => MUSEUMS.map(row.Museum) },
    { id: "move", q: "Do we fly or drive?", re: /\b(fly|flights?|planes?|bus|buses|drive|driving|transport)\b/, a: () => `Fly between regions and drive inside them: ${FACTS[st.trip].flights} flights on this trip, and no night buses.`, n: ["journey", "journeys"], rows: () => legs(st.trip), trips: 1 },
    { id: "do", q: "What can we do?", re: /\b(things to do|activit\w*|tours?|excursions?)\b/, a: () => "Hikes, tours, museums and workshops. Add a town, or the word free, to narrow it down.", n: ["thing to do", "things to do"], rows: () => [...DO.map(d => row.Do(d)), ...MUSEUMS.map(row.Museum)] },
    { id: "safe", q: "Is it safe?", re: /\b(safe\w*|danger\w*|risk\w*|crime)\b/, a: () => `The main January stops are outside the UK's warning areas. Check these places before you go, and read the advice for ${a("https://www.gov.uk/foreign-travel-advice/colombia", "Colombia")} and ${a("https://www.gov.uk/foreign-travel-advice/ecuador", "Ecuador")}.`, n: ["place to check first", "places to check first"], rows: () => PLACES.filter(p => p.check).map(p => row.Place(p)) },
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
  function card(r) {
    const p = by[r.p], d = r.kind == "To do" && doBy[r.id], m = r.kind == "Museum" && MUSEUMS.find(m => m.id == r.id), L = [], E = p ? EAT.filter(e => e[1] == p.id).slice(0, 2).map(e => a(venueUrl(e), esc(e[0]))).join(", ") : "", S = p && STAY.find(e => e[1] == p.id); let one = r.sub, tip = "", btn = "";
    if (r.kind == "Place") { L.push(["Altitude", `${metres(ALT[p.id])}. ${zoneOf(p.id).n}, ${zoneOf(p.id).t}`], ["When", esc(whenOf(p))], ["Arrive", esc(p.how)], ["Do first", esc(p.todo[0])], ["Eat", E], ["Sleep", S && a(venueUrl(S), esc(S[0]))]); tip = p.tip; }
    if (d) { one = d[9]; L.push(["Where", a("#" + p.id, esc(p.n))], ["Time", hrs(d[4])], ["Effort", eff(d[5])], ["Price", esc(d[7])], ["Start", esc(d[10])]); tip = d[8] ? "Book this one ahead." : ""; }
    if (m) { one = m.one; L.push(["City", a("#" + p.id, esc(p.n))], ["Open", esc(m.open)], ["Entry", esc(m.fee)], ["Time", esc(m.time)]); }
    if (r.kind == "Restaurant") { one = r.e[2]; L.push(["City", a("#" + p.id, esc(p.n))], ["Price", r.r]); tip = r.e[3]; }
    if (r.kind == "Hotel") { one = r.e[3]; L.push(["City", a("#" + p.id, esc(p.n))], ["Type", esc(r.e[2])], ["Price", esc(r.e[4])]); }
    if (r.from) { L.push(["Date", r.r]); }
    if (r.kind == "Mine") btn = r.pin ? `<button type="button" class="btn b" data-unpin="${esc(r.pin)}">Remove pin</button>` : a("#now", "Bookings", "btn b");
    else btn = r.id ? a("#" + r.id, "Read guide", "btn b") : r.kind === "Hotel" ? a(availability(r.e), "Check dates", "btn b") : r.e ? a(venueUrl(r.e), r.e[6].web ? "Website" : "Google Maps", "btn b") : a("#" + r.p, "Read guide", "btn b");
    return `${r.set ? picE(r.set, r.e) : r.ph ? pic(r.ph, "", `data-fb="${r.p}"`) : ""}<div class="cb"><div class="ch"><h2>${r.e ? a(venueUrl(r.e), esc(r.t)) : esc(r.t)}</h2>${r.id ? sv(r.id, r.t) : ""}<button type="button" class="x" data-shut aria-label="Close">×</button></div><p>${esc(one)}</p>${dl(L)}${tip ? `<p class="tip">${esc(tip)}</p>` : ""}<div class="row two2">${a(go(r), "Directions", "btn")}${btn}</div></div>`;
  }

  /* the page */
  let map, box, res = { rows: [] }, sel = "", cat = "", adding = false, last = "";
  const wide = () => matchMedia("(min-width:1001px)").matches;
  const pad = () => wide() ? { top: 96, left: 60, bottom: res.t?.id == "trip" ? 50 : 96, right: sel ? 530 : 130 } : { top: 136, left: 40, bottom: sel ? Math.max(48, innerHeight * .54 - (innerHeight - 54 - Math.min(innerHeight * .56, 470)) + 30) : res.t?.id == "trip" ? 130 : 48, right: 100 };
  const route = () => res.t?.trips ? GMap.route(st.trip) : [];
  const list = () => { const t = res.t, one = t?.trips ? `<select id="which" aria-label="Which trip">${Object.entries(ROUTES).map(([k, r]) => `<option value="${k}"${k == st.trip ? " selected" : ""}>${esc(r.s)}</option>`).join("")}</select>` : "";
    return `${t?.id == "trip" ? soon() : ""}<div class="an"><h1>${t?.id == "trip" ? esc(ROUTES[st.trip].n) : res.a}</h1>${t?.id == "trip" ? `<p>${res.a}</p>` : ""}${one || t?.near || t?.add || res.none ? `<div class="row">${one}${t?.id == "trip" ? a("#trip-" + st.trip, "Day by day", "btn b") : ""}${t?.near ? `<button type="button" class="btn" data-near>${T.here ? "Update my position" : "Use my position"}</button>` : ""}${t?.add ? `<button type="button" class="btn b" data-add aria-pressed="${adding}">${adding ? "Now tap the map" : "Add a pin"}</button>` : ""}${res.none ? `<button type="button" class="btn b" data-ask="${esc(t.q)}">See all ${t.n[1]}</button>` : ""}</div>` : ""}<p class="sub" id="exmsg" aria-live="polite">${t?.id == "mine" && !res.rows.length ? "Nothing saved yet. Tap a heart on any place." : ""}</p></div>${filters()}
<ol class="rows">${res.rows.map((r, i) => r.lat == null ? `<li><a class="rw" href="${esc(r.href)}"><i>${i + 1}</i><span><b>${esc(r.t)}</b><small>${esc(cut(r.sub))}</small></span><em>${r.kind}</em></a></li>` : `<li${cat && !r.cats?.includes(cat) ? " hidden" : ""}><button type="button" class="rw z-${r.z || "none"}" data-r="${i}" aria-pressed="${r.k == sel}">${mark(i + 1, cat && r.cats?.includes(cat) ? cat : r.ic)}<span><b>${esc(r.t)}</b><small>${esc(cut(r.sub))}</small></span><em>${esc(r.r || (t ? "" : r.kind))}</em></button></li>`).join("")}</ol>
${t?.near && T.here ? `<div class="row ps">${["restaurants", "supermarket", "pharmacy", "ATM", "coffee", "bus terminal"].map(w => a(`https://www.google.com/maps/search/${enc(w)}/@${T.here.join(",")},15z`, w[0].toUpperCase() + w.slice(1), "btn b")).join("")}</div>` : ""}`; };
  // Reserve space only when the card reaches the elevation strip. Keep the
  // scale stable while the pointer is moving between stops of different sizes.
  let scrubbing = false;
  const fitProfile = () => {
    const card = $("excard"), strip = $("exprof");
    if (scrubbing || !card || !strip) return;
    const overlaps = wide() && !card.hidden && card.offsetTop + card.offsetHeight > strip.offsetTop;
    strip.classList.toggle("inset", overlaps);
  };
  const profileLayout = new ResizeObserver(fitProfile);
  let prof, profOf = ""; const strip = () => { const e = $("exprof"), ex = document.querySelector(".ex"), on = res.t?.id == "trip"; if (!e) return; ex.classList.toggle("pf", on); ex.classList.toggle("sel", !!sel); if (!on) { prof?.stop(); prof = null; e.innerHTML = `<div class="leg">${ZONES.map(z => `<span class="z-${z.id}">${z.n}</span>`).join("")}</div>`; return; }
    if (!prof || profOf != st.trip || !e.querySelector(".prof")) { prof?.stop(); profOf = st.trip; e.innerHTML = `<p><span class="cats" role="group" aria-label="Show one kind of place">${Object.entries(CATS).map(([k, t]) => `<button type="button" data-cat="${k}" aria-pressed="${k == cat}">${ico(k)}${t}</button>`).join("")}</span><b>Drag along the trip</b><span class="leg">${ZONES.slice().reverse().map(z => `<span class="z-${z.id}">${z.n}</span>`).join("")}</span></p><div></div>`; prof = Profile.mount(e.lastChild, st.trip, { pick: s => {
      scrubbing = true;
      if (sel != s.id) choose(s.id, 1, 1);
    }, done: () => {
      scrubbing = false;
      document.querySelector(".ex")?.classList.toggle("sel", !!sel);
      fitProfile();
    } }); }
    const i = prof.stops.findIndex(s => s.id == sel); prof.set(i); };
  const showCard = () => { const r = res.rows.find(r => r.k == sel), c = $("excard"); if (!c) return; c.hidden = !r; c.innerHTML = r ? card(r) : ""; if (r) { c.scrollTop = 0; Photos.fill(c); Art.all(c); Shots.arm(c); } };
  const tick = () => { document.querySelectorAll("#exlist [data-r]").forEach(b => b.setAttribute("aria-pressed", res.rows[+b.dataset.r].k == sel)); };
  function choose(k, scroll, drag) { sel = k; tick(); showCard(); if (!drag) strip(); map.pad = pad(); map.line(route()); map.select(k); if (k && !wide()) scrollTo({ top: 0 }); if (scroll && k && wide()) document.querySelector('#exlist [aria-pressed="true"].rw')?.scrollIntoView({ block: "nearest" }); }
  function ask(keep, refit) { if (!$("exlist")) return; res = answer(st.q); if ((res.t?.id || st.q) != topic) { topic = res.t?.id || st.q; F = none(); } res.all = res.rows; if (res.all.length > 8) res.rows = res.all.filter(pass); if (res.t?.id != "trip") cat = ""; map.cat = cat; const old = sel; sel = keep && res.rows.some(r => r.k == old) ? old : wide() && st.q.trim() && res.rows.length < 4 && res.rows[0]?.lat != null ? res.rows[0].k : ""; if (!keep) adding = false;
    $("exlist").innerHTML = list(); if (!keep) $("exlist").scrollTop = 0; showCard(); strip(); map.me(T.here); map.set(res.rows, { sel, line: route(), pad: pad(), fit: !keep || refit || last != st.q }); follow(); last = st.q;
    $("asks").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.ask == (res.t && !res.none && res.t.q)));
    const c = $("asks").querySelector("[aria-pressed=true]"); if (c) $("asks").scrollTo({ left: c.offsetLeft - 60 }); else $("asks").scrollTo({ left: 0 }); }

  // open the map with one place chosen
  const show = id => { cat = ""; if (stops("all").some(r => r.k == id)) { st.trip = "all"; st.q = ""; sel = id; } else st.q = by[id].n; location.hash = "home"; };
  const view = () => `<div class="ex"><div id="exlist"></div><div class="exmap" id="exmap"></div><div id="exprof"></div><div id="excard" hidden aria-live="polite"></div></div>`;
  function mount() {
    const at = $("exmap");
    if (!at) return;
    scrubbing = false;
    profileLayout.disconnect();
    profileLayout.observe(at);
    profileLayout.observe($("excard"));
    if (!box) { box = document.createElement("div"); box.className = "mapbox"; at.append(box);
      map = GMap.make(box, { onPick: r => r.lat != null && choose(r.k, 1), onMove: () => F.v && follow(), onGroup: L => { const p = L[0].p; if (!L[0].g || F.w == p || L.some(r => r.p != p)) return false; F.w = p; sel = ""; refilter(); return true; }, onEngine: g => box.dataset.g = g ? 1 : "", onClick: (lat, lon) => adding && name(+lat.toFixed(5), +lon.toFixed(5)) }); } else at.append(box); ask(1); }
  function name(lat, lon) { const d = document.createElement("dialog"); d.className = "nm"; d.innerHTML = `<form method="dialog"><label for="pinname">Name this pin</label><input id="pinname" required maxlength="60" autocomplete="off"><div class="row"><button class="btn" value="ok">Add pin</button><button class="btn b" value="" formnovalidate>Cancel</button></div></form>`;
    d.onclose = () => { const n = d.querySelector("input").value.trim(); if (d.returnValue == "ok" && n) { T.addPin(n, lat, lon); adding = false; ask(1); } d.remove(); }; document.body.append(d); d.showModal(); }

  $("asks").innerHTML = TOPICS.map(t => `<button type="button" data-ask="${esc(t.q)}" aria-pressed="false">${ico(({ arch: "arch", mus: "museum", move: "fly", mine: "heart" })[t.id] || t.id)}${esc(t.q)}</button>`).join("");
  const main = $("main");
  main.addEventListener("click", e => { const b = e.target.closest("button"); if (!b || !main.querySelector(".ex")) return; const d = b.dataset;
    if (d.r) choose(sel == res.rows[+d.r].k && !wide() ? "" : res.rows[+d.r].k);
    else if ("star" in d) { F.s = F.s ? 0 : 1; refilter(); }
    else if ("inview" in d) { F.v = F.v ? 0 : 1; b.setAttribute("aria-pressed", !!F.v); follow(); }
    else if ("clearf" in d) { F = { ...none(), v: F.v }; refilter(); }
    else if (d.cat) { cat = cat == d.cat ? "" : d.cat; map.cat = cat; if (sel && cat && !res.rows.find(r => r.k == sel)?.cats?.includes(cat)) sel = ""; $("exlist").innerHTML = list(); follow(); b.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x.dataset.cat == cat)); choose(sel); }
    else if ("shut" in d) choose("");
    else if ("add" in d) { adding = !adding; b.textContent = adding ? "Now tap the map" : "Add a pin"; b.setAttribute("aria-pressed", adding); }
    else if (d.unpin) { T.unpin(d.unpin); sel = ""; ask(1); }
    else if ("near" in d) { b.textContent = "Looking…"; T.locate().then(() => { ask(); map.me(T.here); }, m => { $("exmsg").textContent = m; b.textContent = "Use my position"; }); } });
  main.addEventListener("change", e => { const f = e.target.dataset.f; if (f) { F[f] = e.target.value; if (f == "w" && F.t != "all" && !res.all.some(pass)) F.t = "all"; refilter(); return; } if (e.target.id == "which") { st.trip = e.target.value; store.set("trip2", st.trip); ask(); $("which")?.focus(); } });

  /* a trip page: the map and the profile follow the day you are reading */
  let tm, seen, P2 = []; const tripMap = r => { tm?.stop(); seen?.disconnect(); tm = null; const el = document.querySelector("[data-tmap]"); if (!el) return; tm = GMap.make(el, { page: true, wheel: 1, locate: T.locate, onPick: q => location.hash = q.id }); const pad = { top: 60, left: 60, bottom: 60, right: 130 }; tm.set(stops(r), { line: GMap.route(r), pad });
    const D = ROUTES[r].days, days = [...document.querySelectorAll(".dy")]; let now = -1;
    const show = i => { if (i == now) return; now = i; days.forEach((d, k) => d.classList.toggle("on", k == i)); const ids = [...(i ? [D[i - 1][2].at(-1)] : []), ...D[i][2]], S = Profile.stops(r); const k = D[i][2].includes(DAY[r][i][2]) ? DAY[r][i][2] : D[i][2].at(-1); tm.sel = k; tm.focus([...new Set(ids)].map(k => [by[k].lat, by[k].lon])); P2.forEach(p => p.kind == "side" && p.set(S.findLastIndex(s => s.i == i && s.id == k))); };
    seen = new IntersectionObserver(l => { const e = l.filter(e => e.isIntersecting).at(-1); if (e) show(+e.target.dataset.i); }, { rootMargin: wide() ? "-30% 0px -65% 0px" : "-55% 0px -40% 0px" }); days.forEach(d => seen.observe(d)); };
  const profiles = r => { P2.forEach(p => p.stop()); P2 = [...document.querySelectorAll("[data-prof]")].map(el => { const k = el.dataset.prof, t = el.dataset.r || r, S = Profile.stops(t), jump = s => { const d = document.getElementById("d-" + s.i); d?.scrollIntoView({ block: "start" }); };
    const o = { hero: { names: true, pick: jump }, side: { pick: jump }, place: { at: S.findIndex(s => s.id == el.dataset.id), pick: s => location.hash = s.id }, today: { at: S.findIndex(s => iso(s.date) == el.dataset.day), pick: s => T.showDay(iso(s.date)) } }[k]; return Object.assign(Profile.mount(el, t, o), { kind: k }); }); };
  return { view, mount, ask, show, tripMap, profiles, rowOf: row, TOPICS };
};
