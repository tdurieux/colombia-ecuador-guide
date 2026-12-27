// The page of a place: cover, glance, story, sights with a map, walks with their profile, your days, food, practical.
// The words and numbers come from guides.js, which loads after the first screen.
const PlacePage = x => {
  const { guideProse, DP, whenOf, nights, picks, venueList, venueOrder, planBtn, zid, $, esc, a, gm, full, by, musBy, day, nice, pic, cover, guideLi, friendLi, book, doCard, musCard, placeCard, hrs, T, framed } = x;
  const G = id => typeof GUIDE == "undefined" ? null : GUIDE[id];
  const svg = (d, c = "ic") => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const I = { clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.500v5l3.200 2"/>'), fee: svg('<path d="M4 8h16v3a2 2 0 0 0 0 4v2H4v-2a2 2 0 0 0 0-4Z"/><path d="M14 8.500v8" stroke-dasharray="1.500 2"/>'), time: svg('<path d="M7 4h10M7 20h10M8 4c0 5 8 6 8 16M16 4c0 5-8 6-8 16"/>'), eye: svg('<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12Z"/><circle cx="12" cy="12" r="2.800"/>'), shield: svg('<path d="M12 3.500 19 6v5.500c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6Z"/>'), go: svg('<path d="M5 19 19 5M9 5h10v10"/>'), bag: svg('<path d="M5 8.500h14V20H5ZM9 8.500V6a3 3 0 0 1 6 0v2.500"/>') };
  const drop = on => `<svg class="dr${on ? " on" : ""}" viewBox="0 0 20 26" aria-hidden="true"><path d="M10 2c4 6 7.500 9.500 7.500 14.200A7.500 7.500 0 0 1 10 24a7.500 7.500 0 0 1-7.500-7.800C2.500 11.500 6 8 10 2Z"/></svg>`;
  const dates = id => { const o = new Set; DAY.all.forEach((d, i) => { if (!ROUTES.all.days[i][2].includes(id) && d[2] != id) return; for (let z = day(d[0]); z <= day(d[1] || d[0]); z.setDate(z.getDate() + 1)) o.add(Math.round((z - day("2027-01-01")) / 864e5)); }); return o; };

  /* four small drawings under the title */
  const glance = (p, g) => { const m = ALT[p.id], D = dates(p.id), top = 5000, Y = v => 92 - v / top * 84, c = g?.climate;
    const peak = `<svg viewBox="0 0 200 96" preserveAspectRatio="none" class="gl-a" aria-hidden="true"><defs><clipPath id="gl${p.id}"><path d="M0 92 19 75 29 73 51 46 64 58 86 31 92 28 104 8 116 25 123 29 146 55 158 43 171 64 182 70 200 92Z"/></clipPath></defs><g clip-path="url(#gl${p.id})">${ZONES.map(z => `<rect class="z-${z.id}" x="0" width="200" y="${Y(Math.min(z.to, top)).toFixed(1)}" height="${(Y(z.from) - Y(Math.min(z.to, top)) + .5).toFixed(1)}" opacity="${zoneOf(p.id) == z ? 1 : .32}"/>`).join("")}
      <path d="M104 8 101 35 108 31 92 66 101 62 87 92H200V8ZM51 46 41 74 57 64 64 58Z" fill="#192655" opacity=".16"/>
      <path d="m87 30 17-22 19 21-12-5 3 10-10-12-10 13 3-10Z" fill="#fff" opacity=".83"/>
    </g><path class="rg" d="M0 ${Y(m).toFixed(1)}H200" vector-effect="non-scaling-stroke"/></svg><i class="elevation-dot" aria-hidden="true" style="top:${Y(m) / 96 * 100}%"></i>`;
    const temp = c ? `<div class="gl-t"><span style="left:${(c.lo + 5) / 45 * 100}%;right:${100 - (c.hi + 5) / 45 * 100}%"></span><em style="left:${(c.lo + 5) / 45 * 100}%">${c.lo}°</em><em style="left:${(c.hi + 5) / 45 * 100}%">${c.hi}°</em></div>` : "";
    const cal = [["Dec", -1, 1], ["Jan", 0, 31], ["Feb", 31, 28]].map(([n, s, l]) => `<div><b>${n}</b>${[...Array(l)].map((_, i) => `<i class="${D.has(s + i) ? "on" : ""}"></i>`).join("")}</div>`).join("");
    return `<div class="glance z-${zoneOf(p.id).id}"><div class="gl-m"><div style="position:relative">${peak}</div><p><b>${metres(m)}</b>${m < 100 ? "" : ` of ${top.toLocaleString("en-US")}`}</p></div>${c ? `<div>${temp}<p><b>${c.lo} to ${c.hi} °C</b> night and day</p></div><div><div class="gl-r" role="img" aria-label="${RAIN[c.rain]}">${[1, 2, 3].map(i => drop(i <= c.rain)).join("")}</div><p><b>${RAIN[c.rain]}</b>${D.size ? " when you are here" : ""}</p></div>` : ""}<div><div class="gl-c" aria-hidden="true">${cal}</div><p>${D.size ? `<b>${esc(whenOf(p))}</b>` : "<b>Not on your route</b>"}</p></div></div>`; };

  /* sights, beside a map you can move */
  const known = (p, g) => g.sights.map((s, i) => ({ ...s, i, ll: s.ll || SPOT[s.m] })).filter(s => s.ll);
  const src = (g, s) => (s || []).map(i => g.src[i] && `<a class="fn" target="_blank" rel="noopener" href="${esc(g.src[i][1])}" title="${esc(g.src[i][0])}"><span class="sr">Source: ${esc(g.src[i][0])}</span><span aria-hidden="true">${i + 1}</span></a>`).join("");
  // Keep the original sight indices for map pins, audio and day plans.
  const sightState = id => history.state?.sights?.id === id ? history.state.sights : { kind: "all", open: [] };
  const matchesKind = (kind, city, i, s) => kind === "all" ||
    (kind === "drawings" ? !!GuideEdition.get(city + "/" + i)?.after : s?.kind === kind);
  const sights = (p, g) => {
    const { kind, open } = sightState(p.id);
    const counts = new Map([["all", g.sights.length]]);
    const illustrated = g.sights.filter((s,i) => matchesKind("drawings",p.id,i,s)).length;
    if (illustrated) counts.set("drawings", illustrated);
    for (const s of g.sights) counts.set(s.kind, (counts.get(s.kind) || 0) + 1);
    const filters = [...counts].map(([key, n]) =>
      `<button type="button" data-sg-kind="${key}" aria-pressed="${kind === key}">${key === "all" ? "All" : key === "drawings" ? "Drawings" : esc(KN[key] || "Sight")}<small>${n}</small></button>`).join("");
    return `<div class="sgs"><h2>What to do</h2>
      <div class="sg-filters" role="group" aria-label="Filter sights by category">${filters}</div>
      ${g.sights.map((s, i) => sight(p, g, s, i, kind, open.includes(i))).join("")}</div>`;
  };
  const sight = (p, g, s, i, kind, expanded) => {
    const k = p.id + "/" + i, m = s.m && musBy[s.m], href = x.PV.href(p.id, i);
    const edited = GuideEdition.get(k), access = edited && Object.fromEntries(edited.facts);
    const facts = typeof SIGHT !== "undefined" && SIGHT[k]?.facts;
    const preview = s.lead || /^.*?[.!?](?=\s|$)/.exec(s.t)?.[0] || s.t;
    return `<article class="sg z-${zid(p.id)}" id="s-${i}" data-i="${i}" data-sg-stop="${k}"${matchesKind(kind,p.id,i,s) ? "" : " hidden"}>
      <div class="pic num" data-ph="${m && !s.wiki ? m.id : k}" data-credit="1" data-alt="${esc(s.n)}">
        ${Art.box("sight", s.kind || "viewpoint", zid(p.id), k)}<b>${i + 1}</b>
      </div>
      <div class="sgb">
        <div class="sg-meta">
          <span class="sg-kind">${ico(s.kind || "view")}${esc(KN[s.kind] || "Sight")}</span>
          <span class="sg-time">${esc(access?.Visit || access?.Time || s.time)}</span>
          ${x.audioLink(k)}
        </div>
        <div class="sg-heading"><h3>${a(href, esc(s.n))}</h3></div>
        <p class="sg-preview">${esc(preview)}</p>
        <div class="sg-actions">
          <button type="button" data-sg-expand aria-label="Details for ${esc(s.n)}" aria-controls="sg-extra-${i}" aria-expanded="${expanded}">Details${svg('<path d="m6 9 6 6 6-6"/>')}</button>
          ${edited?.after ? `<a href="${href}/figure" aria-label="View drawing for ${esc(s.n)}">${svg('<path d="M3 4h18v16H3ZM11 4v7H3m8 4v5m4-8h6"/>')}Drawing</a>` : ""}
          ${a(gm(s.q), ico("pin") + "Map")}${planBtn("sight:" + k, s.n)}
        </div>
      </div>
      <div class="sg-extra" id="sg-extra-${i}"${expanded ? "" : " hidden"}>
        <ul class="mt"><li>${I.clock}${esc(access?.Access || access?.Status || s.open)}</li><li>${I.fee}${esc(access?.Admission || s.fee)}</li></ul>
        ${facts ? `<p class="sgf">${facts.slice(0, 2).map(([q, t]) => `<span><b>${esc(q)}</b> ${esc(t)}</span>`).join("")}</p>` : ""}
        <p>${esc(s.t)} ${src(g, s.s)}</p>
        <p class="look">${I.eye}<span><b>Look for</b> ${esc(s.look)}</span></p>
        <p class="lks">${a(href, ico(m ? "museum" : "view") + (m ? "Museum guide" : "The full story"), "lnkc")}${s.url ? a(s.url, ico("web") + "Website", "lnkc") : ""}</p>
      </div>
    </article>`;
  };

  /* a hike, drawn: height in the colours of the climate bands, numbered stops on the line */
  const at = (P, k) => { for (let i = 1; i < P.length; i++) if (k <= P[i][0]) { const [a0, b0] = P[i - 1], [a1, b1] = P[i]; return b0 + (b1 - b0) * (k - a0) / (a1 - a0); } return P.at(-1)[1]; };
  const climb = P => P.reduce((s, q, i) => i && q[1] > P[i - 1][1] ? s + q[1] - P[i - 1][1] : s, 0), down = P => climb(P.map(q => [q[0], -q[1]]));
  const chart = w => { const P = w.prof; if (!P) return ""; const lo = Math.min(...P.map(q => q[1])), hi = Math.max(...P.map(q => q[1])), pad = Math.max(60, (hi - lo) * .35), b = Math.max(0, lo - pad), t = hi + pad * .5, K = P.at(-1)[0], W = 1000, H = 300, X = k => k / K * W, Y = m => H - (m - b) / (t - b) * H, L = Profile.smooth(P.map(([k, m]) => [X(k), Y(m)])).map(q => q.map(v => v.toFixed(1)).join(" ")).join("L"), u = "w" + Math.random().toString(36).slice(2, 7);
    const pin = (w.route || []).map((r, i) => r.km == null || r.km > K + .3 ? "" : `<i class="wpin" style="left:${X(Math.min(K, r.km)) / W * 100}%;top:${Y(at(P, Math.min(K, r.km))) / H * 100}%"><b>${i + 1}</b></i>`).join("");
    const sp = [1, 2, 5, 10, 20].find(s => K / s <= 7) || 20;
    return `<div class="wch"><div class="wcg" role="img" aria-label="${esc(`${w.n}: from ${P[0][1]} to ${P.at(-1)[1]} metres, lowest ${lo}, highest ${hi}`)}"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><clipPath id="${u}"><path d="M0 ${H}L${L}L${W} ${H}Z"/></clipPath><g clip-path="url(#${u})">${ZONES.map(z => { const y0 = Math.max(0, Y(Math.min(z.to, t))), y1 = Math.min(H, Y(Math.max(z.from, b))); return y1 > y0 ? `<rect class="z-${z.id}" x="0" width="${W}" y="${y0.toFixed(1)}" height="${(y1 - y0 + .5).toFixed(1)}"/>` : ""; }).join("")}</g><path class="rg" d="M${L}" vector-effect="non-scaling-stroke"/></svg>${pin}<span class="hi" style="top:${Y(hi) / H * 100}%">${hi.toLocaleString("en-US")} m</span></div><div class="wax">${[...Array(Math.floor(K / sp) + 1)].map((_, i) => `<span style="left:${i * sp / K * 100}%">${i * sp}${i ? "" : " km"}</span>`).join("")}</div></div>`; };
  const walk = (g, w) => {
    const stats = `<span>${x.eff(w.grade)}${["", "Easy", "Moderate", "Hard"][w.grade]}</span>
      ${w.km ? `<span>${I.go}${w.km} km</span>` : ""}
      ${w.prof ? `<span>↑ ${Math.round(climb(w.prof) / 10) * 10} m ↓ ${Math.round(down(w.prof) / 10) * 10} m</span>` : ""}`;
    return `<article class="wk">
      <details>
        ${x.walkSummary(w.n, w.h, w.route.length, stats)}
        ${chart(w)}
        <div class="wkb">
          <ol class="st${w.prof ? "" : " ln"}">${w.route.map((r, i) => `<li><b>${i + 1}</b><div><h4>${esc(r.n)}</h4><p>${esc(r.t)}</p></div></li>`).join("")}</ol>
          <div class="walk-notes">
            <p><b>Start</b> ${esc(w.start)}</p>
            <p><b>Know before you go</b> ${esc(w.know)} ${src(g, w.s)}</p>
            ${w.prof ? "<p>The profile connects known heights. Elevation between stops is approximate.</p>" : ""}
          </div>
        </div>
      </details>
      ${w.audio ? x.audioLink(w.audio, "hero") : ""}
    </article>`;
  };

  const KN = { church: "Church", museum: "Museum", square: "Square", street: "Street", building: "Building", ruin: "Ruins", fort: "Fortress", market: "Market", library: "Library", viewpoint: "Viewpoint", peak: "Peak", volcano: "Volcano", lake: "Lake", river: "River", waterfall: "Waterfall", hotspring: "Hot springs", beach: "Beach", island: "Island", reef: "Reef", forest: "Forest", trail: "Trail", cave: "Underground", village: "Village", park: "Park", wildlife: "Wildlife", festival: "Festival", workshop: "Workshop", farm: "Farm", monument: "Monument" };
  const own = (id, L) => L.map(({ i, ...s }) => i == null ? s : { ...s, r: `sight:${id}/${i}` });
  // days here: from the plan when this place is in it, else the guide's own suggestion
  function days(p, g) {
    const planned = [];
    Plan.days.forEach((d, i) => {
      if (d.p !== p.id) return;
      const L = Plan.steps(i);
      if (L.length) planned.push({ t: Plan.title(i), date: Plan.label(Plan.date(i)), L, ...Plan.extra(i) });
    });
    if (!planned.length && !g.days.length) return "";
    const entries = planned.length ? planned : g.days.map(d => ({
      t: d.n, L: own(p.id, d.steps), rain: d.rain, cost: d.cost
    }));
    return `<section id="p-days"><div class="w">
      <div class="agenda-head"><h2>${planned.length ? "Your days here" : "A day here"}</h2>
        <a href="#planner">${ico("edit")}Edit trip</a>
      </div>
      <div class="agenda">${entries.map(d => DP.card({ p: p.id, here: p.id, compact: entries.length > 1, ...d })).join("")}</div>
    </div></section>`;
  }
  // the hour-by-hour plan for one date, from whichever place holds it
  const plan = (t, ids) => (ids || PLACES.map(p => p.id)).flatMap(id => { const g = G(id); return g ? g.days.filter(d => d.d == t).map(d => [by[id], g, d]) : []; });

  const next = p => { const S = Profile.stops("all"), i = S.findIndex(s => s.id == p.id), j = S.findLastIndex(s => s.id == p.id); if (i < 0) return ""; const l = [i && [S[i - 1], "Before"], j < S.length - 1 && [S[j + 1], "Next"]].filter(Boolean);
    return `<nav class="nx" aria-label="Along the trip">${l.map(([s, t]) => `<a href="#${s.id}" class="z-${zoneAt(s.m).id}"><small>${t} on the trip, ${s.date.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</small><b>${esc(Profile.short(s.name))}</b><span>${metres(s.m)}</span></a>`).join("")}</nav>`; };

  const gallery = p => {
    const many = Photos.get(p.id).length;
    return many > 1 ? `<div class="mos m${Math.min(4, many - 1)}">${[...Array(Math.min(4, many - 1))].map((_, i) => `<div class="pic" data-ph="${p.id}" data-i="${i + 1}" data-credit="1" data-alt="${esc(p.n)}"></div>`).join("")}</div>` : "";
  };
  // On a direct link the article often renders before its photo list arrives.
  function fillGallery(root, p) {
    const story = root.querySelector("#p-why .story");
    if (story && !story.parentElement.querySelector(".mos,.building-reading")) story.insertAdjacentHTML("afterend", gallery(p));
  }

  function optionDay(p) {
    const o = p.option;
    return `<section class="tint" id="p-days"><div class="w"><h2>${esc(o.title)}</h2>
      <p class="sub">${esc(p.when)}. Times are approximate.</p>
      <div class="agenda">${DP.card({ p:p.id, L:o.steps, here:p.id })}</div>
      <h3>How it fits</h3><p class="sub">${esc(p.tip)}</p>
      <div class="row">${a("#" + o.compare, "Compare with " + esc(by[o.compare].n), "btn b")}${a("#planner","Edit trip","btn b")}</div>
    </div></section>`;
  }
  function placeEssay(essay, p) {
    if (!essay) return "";
    const parts = essay.sections.map(([heading, text], i) => {
      const [chapter, paragraph, caption] = essay.passages[i];
      return {heading, text:[text], chapter, paragraph, caption};
    });
    return `<div class="place-essay">
      <h2>History &amp; architecture</h2>
      ${GuideLinks.get(p.id) ? x.PV.reading("place", p.id, p.n, parts) : `<div class="essay-sections">${essay.sections.map(([title, text]) =>
        `<div class="essay-section"><h3>${esc(title)}</h3><div class="guide-prose">${guideProse([text])}</div></div>`).join("")}</div>`}
      <div class="essay-sources"><b>Sources</b><ul>${essay.sources.map(([name, url]) =>
        `<li>${a(url, esc(name))}</li>`).join("")}</ul></div>
    </div>`;
  }

  function practical(p, g, zone) {
    const safety = g?.safe || p.option?.safe;
    // Short stopover and alternative guides also contain itinerary advice.
    const tips = [...(p.transit || p.option ? p.guide : []), ...(p.option ? [] : [p.tip]), ...(g?.tips || [])].filter(Boolean);
    const note = (icon, title, text, cls = "") => text ?
      `<div class="prac-note ${cls}"><h3>${icon}${title}</h3>${guideProse([text])}</div>` : "";
    return `<div class="prac-head"><h2>Practical</h2>
      <button type="button" class="btn" data-print>${ico("print")}Printed booklet</button>
    </div>
    <div class="prac">
      <div>
        ${note(ico("trip"), "Getting there", p.how)}
        ${note(ico("walk"), "Getting around", g?.around)}
        ${note(I.fee, "Price", p.fee)}
        ${note(I.bag, "What to wear", [zone.wear, g?.climate.t].filter(Boolean).join(" "))}
      </div>
      <div>
        ${note(I.shield, "Safety", safety, "prac-safety")}
        ${tips.length ? `<div class="prac-note"><h3>${ico("info")}Local tips</h3>
          <ul class="tipl">${tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>` : ""}
      </div>
    </div>`;
  }
  function html(p, defer) {
    const g = G(p.id), z = zoneOf(p.id), E = EAT.filter(e => e[1] == p.id), S = STAY.filter(e => e[1] == p.id), GD = GUIDES.filter(e => e[1] == p.id), D = DO.filter(d => d[2] == p.id), M = MUSEUMS.filter(m => m.p == p.id && !g?.sights.some(s => s.m == m.id));
    const alternatives = PLACES.filter(q => q.option?.compare === p.id);
    const scheduled = Plan.days.some((d, i) => d.p === p.id && Plan.steps(i).length);
    // Sights cite g.src by position, so the sources of an optional stop follow them.
    const sources = (g || p.option) && [...(g?.src || []), ...(p.option ? [...p.option.src,
      ["France Diplomatie · Colombia regional safety advice","https://www.diplomatie.gouv.fr/fr/information-par-pays/colombie/conseils-aux-voyageurs-securite"],
      ["Belgian Foreign Affairs · Colombia travel advice","https://diplomatie.belgium.be/fr/pays/colombie/voyager-en-colombie-conseils-aux-voyageurs/derniere-mise-jour-en-colombie"]] : [])].filter((s, i, all) => i < (g?.src.length || 0) || all.findIndex(q => q[1] === s[1]) === i);
    const tab = [["p-why", "Story"], ["p-do", p.doing || "What to do"], g?.walks.length && ["p-walk", "Walks"], (g?.days.length || p.option || (g && scheduled)) && ["p-days", !p.option && Plan.days.some(d => d.p == p.id) ? "Your days" : "A day here"], (E.length || g) && ["p-eat", "Eat"], (S.length || nights(p)) && ["p-stay", "Sleep"], FRIENDS[p.id] && ["p-friends", "From friends"], ["p-tips", "Practical"]].filter(Boolean);
    const essay = typeof PLACE_ESSAYS !== "undefined" && PLACE_ESSAYS[p.id];
    const edition = GuideEdition.article(p.id,"place",p.n);
    const story = guideProse(essay?.intro || g?.story || p.guide);
    const intro = `<div class="pp z-${z.id}">${cover(p.id, p.n, essay?.lead || p.one, [["#guide", "Guide"]], null)}<div class="w">${glance(p, g)}</div>
<nav class="tabs" aria-label="This guide"><div class="w"><div class="tb">${tab.map(([i, t]) => `<a href="#${i}" data-to>${t}</a>`).join("")}</div>${x.hop(p)}</div></nav>
<section id="p-why"><div class="w"><h2 class="sr">Story</h2>${p.check ? `<p class="warn" style="margin-bottom:24px">Check conditions before you go: ${p.c == "Ecuador" ? "roads and weather change daily this season." : "ask your hotel or operator about safety and roads."}</p>` : ""}${edition || `<div class="story guide-prose">${story}</div>${essay && GuideLinks.get(p.id) ? "" : gallery(p)}${placeEssay(essay,p)}`}</div></section>`;
    const sections = () => `${g ? `<section id="p-do" class="sights scrolly"><div class="w">${sights(p, g)}</div></section>` : `<section id="p-do"><div class="w"><h2>${p.doing || "What to do"}</h2><ul class="ok" style="margin-top:16px">${p.todo.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div></section>`}
${g?.walks.length ? `<section class="tint" id="p-walk"><div class="w"><h2>${g.walks.length > 1 ? "Walks" : "The walk"}</h2>${p.id === "bogota" ? GuideEdition.extra("walk-brick") + GuideEdition.extra("walk-sunset") : ""}${g.walks.map(w => walk(g, w)).join("")}</div></section>` : ""}
${p.option && !(g && scheduled) ? optionDay(p) : ""}
${g ? days(p, g) : ""}
${p.id === "bogota" ? `<div class="w">${GuideEdition.extra("bogota-days","Original itinerary notes by date")}</div>` : ""}
${E.length || g ? `<section class="tint" id="p-eat"><div class="w"><h2>What to eat, and where</h2>${p.id === "bogota" ? GuideEdition.extra("bogota-food","Breakfast, markets and addresses") : ""}${g && (p.id !== "bogota" || !edition) ? `<div class="dishes">${g.eat.map(e => `<div><h3>${esc(e.n)}</h3><p>${esc(e.t)}</p></div>`).join("")}</div>` : ""}${picks(p.id)}${venueList("eat", E.sort(venueOrder))}</div></section>` : ""}
${S.length || nights(p) ? `<section id="p-stay"><div class="w"><h2>Where to sleep</h2>${book(p)}${venueList("stay", S.sort(venueOrder))}</div></section>` : ""}
${FRIENDS[p.id] ? `<section id="p-friends"><div class="w"><h2>From friends</h2><p class="sub">Places recommended by friends who know Colombia. It is a while since their last visit, so check opening days before you go.${E.some(e => e[6].friend) ? ` Their restaurants and cafés are under <a href="#p-eat" data-to>Eat</a>, marked “Friends’ pick”.` : ""}</p>${FRIENDS[p.id].map(([group, items]) => `<h3 style="margin:26px 0 6px">${esc(group)}</h3><ul class="li cols">${items.map(friendLi).join("")}</ul>`).join("")}</div></section>` : ""}
<section class="tint" id="p-tips"><div class="w">${p.id === "bogota" ? GuideEdition.extra("bogota-plan","Planning a stay in Bogotá") : GuideEdition.get(p.id)?.planning ? `<p class="edition-planning">${GuideEdition.inline(GuideEdition.get(p.id).planning)}</p>` : ""}${practical(p, g, z)}<h3 style="margin:34px 0 12px">Weather this week</h3>${T.weather(p.id)}${GMap.google ? `<div style="margin-top:24px">${T.town(p)}</div>` : ""}${GD.length ? `<h3 style="margin:34px 0 6px">Guides and tours</h3><ul class="li cols">${GD.map(guideLi).join("")}</ul>` : ""}</div></section>
${D.length ? `<section><div class="w"><h2>Book something here</h2><div class="grid" style="margin-top:18px">${D.map(doCard).join("")}</div></div></section>` : ""}${M.length ? `<section class="tint"><div class="w"><h2>More museums and churches</h2><div class="grid" style="margin-top:18px">${M.map(musCard).join("")}</div></div></section>` : ""}
${alternatives.length ? `<section class="tint"><div class="w"><h2>Other ways to spend these days</h2><div class="grid">${alternatives.map(placeCard).join("")}</div></div></section>` : ""}
<section><div class="w">${next(p) || `<h2>Nearby</h2><div class="grid" style="margin-top:18px">${PLACES.filter(o => o != p).map(o => [Math.hypot(o.lat - p.lat, o.lon - p.lon), o]).sort((q, r) => q[0] - r[0]).slice(0, 4).map(q => placeCard(q[1])).join("")}</div>`}${sources ? `<details class="srcs"><summary>Sources, read in December 2026</summary><p style="margin-bottom:12px">Prices, hours, rules and safety come from these pages. Much of the history, the details to look for, map positions and usual temperatures is general knowledge, not checked page by page. Where we could not confirm something, the guide says so.</p><ol>${sources.map(s => `<li>${a(s[1], esc(s[0]))}</li>`).join("")}</ol></details>` : ""}</div></section>`;
    if (defer) defer(sections);
    return intro + (defer ? "" : sections()) + "</div>";
  }

  const photoInfo = (p, s, i) => ({
    id: p.id + "/" + i, pages: s.wiki || [], name: s.n.replace(/[:(].*/, ""),
    town: s.q.split(",").slice(-2, -1)[0]?.trim() || Profile.short(p.n)
  });
  const photos = p => Photos.more(p.id, (G(p.id)?.sights || []).map((s, i) => photoInfo(p, s, i)));
  // A trip or a visit can be opened before any of the place guides.
  function relatedPhotos(root) {
    const ids = new Set([...root.querySelectorAll('.dy [data-ph*="/"],.card [data-ph*="/"]')].map(e => e.dataset.ph));
    const requested = [];
    for (const id of ids) {
      const [place, i] = id.split("/"), sight = G(place)?.sights[i];
      if (sight) requested.push(photoInfo(by[place], sight, i));
    }
    if (requested.length) Photos.more(root.querySelector(".dy") ? "trip" : "related-" + requested[0].id.split("/")[0], requested);
  }
  let onScroll, tick, events;
  function stop() {
    events?.abort();
    if (onScroll) removeEventListener("scroll", onScroll);
    cancelAnimationFrame(tick);
    onScroll = tick = null;
  }

  function mount(root, map, p, detail) {
    stop();
    if (!p || !map) return relatedPhotos(root);
    const { rowOf, localPins } = x.explorer;
    const place = rowOf.Place(p), g = G(p.id);
    const L = g ? known(p, g) : [];
    const rows = L.map(s => {
      const pin = rowOf.Sight({ s, i: s.i, id: p.id });
      pin.s = s.n.replace(/ \(.*\)|[:,].*/g, "").replace(/^(.{14,28}) .*$/, "$1").replace(/( (de|del|la|las|los|el|to|and|y|of|the|San|Santo|Santa))+$/, "");
      if (!detail) pin.article = s.i;
      return pin;
    });
    let focus;
    if (detail) {
      relatedPhotos(root);
      if (detail.s) focus = rows.find(r => r.k === p.id + "/" + detail.i);
      else {
        const id = detail.id || detail[0];
        focus = rows.find(r => g.sights[+r.k.split("/")[1]]?.m === id);
        if (!focus && SPOT[id]) {
          focus = detail.id ? rowOf.Museum(detail) : rowOf.Do(detail);
          rows.unshift(focus);
        }
      }
    } else if (g) photos(p);

    // Keep outlying excursions out of the initial city extent.
    const median = list => list.sort((a, b) => a - b)[list.length >> 1];
    const lat = median(L.map(s => s.ll[0])), lon = median(L.map(s => s.ll[1]));
    const far = L.map(s => Math.hypot(s.ll[0] - lat, s.ll[1] - lon));
    const radius = far.slice().sort((a, b) => a - b)[Math.ceil(L.length * .7) - 1] || 0;
    const core = rows.filter((_, i) => far[i] <= Math.max(radius * 2.6, .004));
    if (!rows.length) rows.push(place);
    const details = localPins([place]).filter(pin => !rows.some(r => r.k === pin.k ||
      (r.lat === pin.lat && r.lon === pin.lon)));
    const pad = {
      get top() { return !GMap.split.matches && innerHeight > 500 ? 94 : 44; },
      // Landscape phones put the floating search at the left of the map.
      get left() { return !GMap.split.matches && innerHeight <= 500 && innerWidth >= 560
        ? Math.max(280, Math.round(innerWidth * .36)) + 32 : 36; },
      right: 76, bottom: 42
    };
    const showPins = kind => {
      if (kind === "all") {
        map.set(rows, { instant: true, sel: focus?.k, pad, core: focus ? [focus] : core.length ? core : [place], details });
      } else {
        const matching = rows.filter(r => matchesKind(kind,p.id,r.article,g.sights[r.article]));
        // No exact coordinates for this category: keep the city in view.
        map.set(matching, { instant: true, pad, core: matching.length ? matching : [place] });
      }
    };
    if (detail || !g) return showPins("all");
    let { kind } = sightState(p.id);
    showPins(kind);

    let cards;
    let was = -1;
    const read = () => {
      tick = 0;
      const line = innerHeight * .45;
      const bounds = root.querySelector("#p-do")?.getBoundingClientRect();
      if (!bounds || (was < 0 && (bounds.top > line || bounds.bottom <= line))) return;
      cards ||= [...root.querySelectorAll(".sg")];
      const i = cards.findIndex(c => {
        const rect = c.getBoundingClientRect();
        return rect.top <= line && rect.bottom > line;
      });
      if (i === was) return;
      was = i;
      cards.forEach((c, n) => c.classList.toggle("on", n === i));
      map.select(i < 0 ? "" : p.id + "/" + i);
    };
    onScroll = () => { tick ||= requestAnimationFrame(read); };
    // Sections can arrive after the map. Delegate once per destination.
    events = new AbortController();
    root.addEventListener("click", e => {
      const button = e.target.closest("[data-sg-kind],[data-sg-expand]");
      if (!button) return;
      const list = button.closest(".sgs");
      cards ||= [...list.querySelectorAll(".sg")];
      if (button.dataset.sgKind) {
        if (kind === button.dataset.sgKind) return;
        kind = button.dataset.sgKind;
        list.querySelectorAll("[data-sg-kind]").forEach(b => b.setAttribute("aria-pressed", b === button));
        cards.forEach((card, i) => {
          card.hidden = !matchesKind(kind,p.id,i,g.sights[i]);
          card.classList.remove("on");
        });
        was = -1;
        showPins(kind);
      } else {
        const extra = $(button.getAttribute("aria-controls"));
        extra.hidden = !extra.hidden;
        button.setAttribute("aria-expanded", !extra.hidden);
      }
      const open = cards.filter(c => !c.querySelector(".sg-extra").hidden).map(c => +c.dataset.i);
      try { history.replaceState({ ...history.state, sights: { id: p.id, kind, open } }, ""); } catch {}
      onScroll();
    }, { signal: events.signal });
    addEventListener("scroll", onScroll, { passive: true });
    read();
  }
  return { html, mount, stop, plan, own, photos, relatedPhotos, fillGallery, has: id => !!G(id) };
};
