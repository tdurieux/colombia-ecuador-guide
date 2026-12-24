// The planner: the trip as a list of days that you can move. DAYS (days.js) is the starting point.
// Your version stays in this browser (localStorage "plan2"; "plan1" is from when the trip began on 1 January) and drives the map, the profile, Today and the calendar.
const Plan = (() => {
  const START = DAYS[0][0], KEY = "plan2", iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"), day = s => new Date(s + "T12:00"), date = i => { const d = day(START); d.setDate(d.getDate() + i); return iso(d); };
  const by = Object.fromEntries(PLACES.map(p => [p.id, p])), base = Object.fromEntries(DAYS.map(d => [d[0], d])), clone = o => JSON.parse(JSON.stringify(o)), str = (s, n = 200) => String(s ?? "").slice(0, n);
  // one day: g = "place|date" of the guide plan it uses, p = place, h = sleep in, n = own title, s = own steps (else the guide's)
  const fresh = () => DAYS.map(d => ({ g: d[1] + "|" + d[0], p: d[9] || d[1], h: d[3] }));
  const tidy = L => (Array.isArray(L) ? L : []).slice(0, 120).filter(d => d && by[d.p]).map(d => ({ g: /^[a-z-]*\|[\d-]*$/.test(d.g) ? d.g : "", p: d.p, h: by[d.h] ? d.h : "", ...(d.n ? { n: str(d.n, 80) } : {}), ...(Array.isArray(d.s) ? { s: d.s.slice(0, 30).map(x => ({ at: /^\d\d:\d\d$/.test(x.at) ? x.at : "12:00", min: Math.min(1440, Math.max(5, +x.min || 60)), k: str(x.k, 12).replace(/[^a-z]/g, ""), t: str(x.t, 260), ...(x.why ? { why: str(x.why, 400) } : {}), ...(x.m != null ? { m: +x.m || 0 } : {}), ...(x.q ? { q: str(x.q, 160) } : {}), ...(/^https?:\/\//.test(x.url) ? { url: str(x.url, 400) } : {}), ...(x.leg && typeof x.leg == "object" ? { leg: { by: str(x.leg.by, 20), ...(+x.leg.min ? { min: +x.leg.min } : {}), ...(+x.leg.km ? { km: +x.leg.km } : {}), ...(x.leg.cost ? { cost: str(x.leg.cost, 60) } : {}) } } : {}), ...(/^(sight|do|eat):/.test(x.r) ? { r: str(x.r, 90) } : {}) })) } : {}) }));
  let P, past = []; try { const v = JSON.parse(localStorage.getItem(KEY) || "null"), old = v ? null : JSON.parse(localStorage.getItem("plan1") || "null"); P = v ? tidy(v) : old ? [fresh()[0], ...tidy(old)] : null; } catch {} if (!P?.length) P = fresh();
  const pack = L => JSON.stringify(L), changed = () => pack(P) != pack(fresh());
  // Spare days reuse the planned excursion while keeping the same hotel.
  const excursion = (id, t) => base[t]?.[8]?.includes(id) && DAYS.find(row => row[1] === id);
  const guide = d => { const [id, t] = d.g.split("|"); return typeof GUIDE == "undefined" || !t ? null : GUIDE[id]?.days.find(x => x.d == (excursion(id, t)?.[0] || t)) || null; };
  const src = d => { const [id, t] = d.g.split("|"); return base[t]?.[1] == id ? base[t] : excursion(id, t) || null; };
  const own = (id, s) => { const { i, ...x } = s; return i == null ? { ...x } : { ...x, r: `sight:${id}/${i}` }; };
  const steps = i => { const d = P[i]; if (!d) return []; if (d.s) return d.s; const g = guide(d); return g ? g.steps.map(s => own(d.g.split("|")[0], s)) : []; };
  const title = i => { const d = P[i]; return d.n || src(d)?.[2] || guide(d)?.n || (d.g ? by[d.p].n : "A free day in " + by[d.p].n); };
  const extra = i => { const g = guide(P[i]); return g && !P[i].s ? { rain: g.rain, cost: g.cost } : {}; };

  /* how to get from one day's place to the next */
  const km = (a, b) => { const r = Math.PI / 180, h = Math.sin((b.lat - a.lat) * r / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin((b.lon - a.lon) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
  const from = i => i ? P[i - 1].h || P[i - 1].p : "";
  const WAY = { "salento>santa-rosa": "Return driver from Salento to San Vicente, allow a full day" }; DAYS.forEach((d, i) => { if (i && d[7]) WAY[(DAYS[i - 1][3] || DAYS[i - 1][1]) + ">" + (d[9] || d[1])] = d[7]; });
  const travel = i => { const a = from(i), b = P[i].p; const original = src(P[i]);
    if (original && original[1] === b && (!i || a === DAYS[DAYS.indexOf(original) - 1]?.[3])) return original[7];
    if (!i) return ""; if (a == b && !(P[i].g.split("|")[0] != b)) return ""; const w = WAY[a + ">" + b]; if (w) return w; if (a == b) return src(P[i])?.[7] || ""; const n = Math.round(km(by[a], by[b])); return n > 260 ? `Plane, about ${n} km. Check the route` : `By road, ${n} km in a straight line. Check the time`; };

  /* what the rest of the site reads */
  const shortDate = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short" });
  const label = t => shortDate.format(day(t));
  function apply() {
    const R = ROUTES.all, D = P.map((d, i) => { const s = src(d); return { t: date(i), s, d }; });
    R.days = D.map(({ t, d, s }, i) => [label(t), title(i), [d.p], s && s[6] || "", travel(i)]);
    R.d = `${day(date(0)).toLocaleDateString("en-GB", { day: "numeric", month: "long" })} – ${day(date(P.length - 1)).toLocaleDateString("en-GB", { day: "numeric", month: "long" })}`;
    DAY.all = D.map(({ t, d, s }) => [t, "", d.h, s && !d.s ? s[4] : (d.s || []).filter(x => /^do:/.test(x.r)).map(x => x.r.slice(3)).filter(k => DO.some(q => q[0] == k)), s && !d.s ? s[5] : (d.s || []).filter(x => /^eat:/.test(x.r)).map(x => x.r.slice(4)).filter(k => EAT.some(e => e[0] == k)), s ? s[6] : "", d.g]);
    R.days.forEach(d => { if (d[3]) d[3] = ""; });
    Profile.reset?.("all"); if (typeof GMap != "undefined") GMap.reset?.();
  }
  const keep = () => { try { changed() ? localStorage.setItem(KEY, pack(P)) : localStorage.removeItem(KEY); } catch {} };
  const act = f => { const old = pack(P), r = f(); if (r === false || pack(P) == old) return false; past.push(old); if (past.length > 60) past.shift(); keep(); apply(); return true; };
  const undo = () => { const p = past.pop(); if (!p) return false; P = JSON.parse(p); keep(); apply(); return true; };
  const reset = () => act(() => { P = fresh(); }), load = L => act(() => { const n = tidy(L); if (!n.length) return false; P = n; });

  /* changes */
  const mine = i => P[i].s ||= clone(steps(i)), sort = L => L.sort((a, b) => a.at < b.at ? -1 : a.at > b.at ? 1 : 0);
  // move n days that start at i, to stand before position j
  const move = (i, n, j) => act(() => { if (j >= i && j <= i + n) return false; const L = P.splice(i, n); P.splice(j > i ? j - n : j, 0, ...L); });
  const remove = i => act(() => { if (P.length < 2) return false; P.splice(i, 1); });
  const newDay = p => {
    const o = by[p]?.option;
    return { g: "", p, h: p, ...(o ? { n: o.title, s: clone(o.steps) } : { s: [] }) };
  };
  const insert = (i, p) => act(() => { P.splice(i, 0, { g: "", p, h: p, s: [] }); });
  const place = (i, p) => act(() => { P[i] = newDay(p); });
  const swap = (i, id) => act(() => { const t = P[i].g.split("|")[1]; P[i] = { g: id + "|" + t, p: id, h: base[t][3] }; });
  const others = i => { const [id, t] = P[i].g.split("|"), b = base[t]; if (!b || P[i].s) return []; return [b[1], ...b[8]].filter(q => q != id); };
  const add = (i, x) => act(() => { mine(i).push(x); sort(P[i].s); });
  const drop = (i, j) => act(() => { mine(i).splice(j, 1); });
  const send = (i, j, k) => act(() => { if (i == k) return false; const [x] = mine(i).splice(j, 1); mine(k).push(x); sort(P[k].s); });
  const time = (i, j, t) => act(() => { mine(i)[j].at = t; sort(P[i].s); });
  const name = (i, n) => act(() => { n.trim() && n.trim() != (src(P[i])?.[2] || "") ? P[i].n = n.trim().slice(0, 80) : delete P[i].n; });

  /* warnings, only for what you moved */
  const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const shut = (open, w) => { const o = String(open || ""); if (new RegExp("closed[^.;]*" + LONG[w].slice(0, 3), "i").test(o)) return true; const r = [...o.matchAll(/\b(Sun|Mon|Tue|Wed|Thu|Fri|Sat)[a-z]*(?:[–-](Sun|Mon|Tue|Wed|Thu|Fri|Sat)[a-z]*)?/g)]; if (!r.length || /daily|always|every day|holiday|\d (Jan|Feb)|only on|festival/i.test(o) || !r.some(q => q[2]) || !/\d/.test(o)) return false; const ok = new Set; r.forEach(([, a, b]) => { let k = WD.indexOf(a); const e = b ? WD.indexOf(b) : k; for (let n = 0; n < 7; n++) { ok.add(k); if (k == e) break; k = (k + 1) % 7; } }); return !ok.has(w); };
  function warn(i) { const d = P[i], t = date(i), [id, was] = d.g.split("|"), w = day(t).getDay(), out = [], md = t.slice(5); 
    if (d.p == "tayrona" && md >= "02-01" && md <= "02-15") out.push("Tayrona usually closes from 1 to 15 February. Confirm the 2027 dates with the park.");
    if (was && was != t) { const o = was.slice(5);
      if (id == "riosucio") out.push("The carnival's calabash parade is only on 6 January.");
      if (id == "barranquilla" && o >= "02-06" && o <= "02-09") out.push(`Carnival has fixed dates: this day is planned for ${label(was)}.`);
      if (id == "otavalo" && o == "01-23" && w != 6) out.push("The big Otavalo market is on Saturday.");
      if (id == "ciudad-perdida") out.push("The Lost City has a permit and a guide with fixed dates. Ask the agency.");
      if (id == "bogota" && o == "02-23" && (w == 0 || w == 6)) out.push("The Salmona foundation guides on weekdays only."); }
    if (!was || was != t || d.s) { const g = typeof GUIDE == "undefined" ? null : GUIDE; steps(i).forEach(x => { const m = /^sight:([\w-]+)\/(\d+)$/.exec(x.r || ""), s = m && g?.[m[1]]?.sights[+m[2]]; if (s && shut(s.open, w)) out.push(`${s.n}: probably closed on ${LONG[w]} (${s.open}).`); }); }
    const a = i && ALT[P[i - 1].h || P[i - 1].p], b = ALT[d.p]; if (i && was != t && b - a > 2300 && b > 3000) out.push(`From ${a < 100 ? "sea level" : a.toLocaleString("en-US") + " m"} to ${b.toLocaleString("en-US")} m in a day. Sleep a night or two in between.`);
    return [...new Set(out)]; }

  /* a link that holds the plan. Steps that come from a guide are sent as [place|date, number, time], so the link stays short */
  const lib = () => { const L = {}; if (typeof GUIDE != "undefined") for (const [id, g] of Object.entries(GUIDE)) g.days.forEach(d => { if (d.d) L[id + "|" + d.d] = d.steps.map(s => own(id, s)); }); return L; };
  const code = () => { const f = fresh(), L = lib(), all = Object.entries(L).flatMap(([k, S]) => S.map((s, n) => [k, n, s.t])), s = JSON.stringify(P.map(d => { const k = f.findIndex(x => pack(x) == pack(d)); if (k >= 0) return k; return d.s ? { ...d, s: d.s.map(x => { const m = all.find(q => q[2] == x.t); return m ? [m[0], m[1], x.at] : x; }) } : d; })); return btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
  const decode = c => { try { const f = fresh(), L = lib(), v = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(c.replace(/-/g, "+").replace(/_/g, "/")), x => x.charCodeAt(0)))); const n = tidy(v.map(d => typeof d == "number" ? f[d] : d && Array.isArray(d.s) ? { ...d, s: d.s.map(x => Array.isArray(x) ? L[x[0]]?.[x[1]] && { ...L[x[0]][x[1]], at: x[2] } : x).filter(Boolean) } : d)); return n.length ? n : null; } catch { return null; } };
  apply();
  return { get days() { return P; }, get count() { return P.length; }, get past() { return past.length; }, get raw() { return P; }, date, label, steps, title, extra, travel, from, changed, undo, reset, load, move, remove, insert, place, swap, others, add, drop, send, time, name, warn, code, decode, apply, keep };
})();
