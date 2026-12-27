// One day, drawn: light, altitude and how long each thing takes. Used on the trip, on Today, in the guides and on paper.
const DayPlan = x => {
  const { venueUrl, menuLink, esc, a, gm, full, by, audioLink } = x, enc = encodeURIComponent;
  const mins = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; }, clock = m => String(Math.floor(m / 60) % 24).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"), long = m => m >= 600 ? "" : m < 60 ? m + " min" : Math.floor(m / 60) + " h" + (m % 60 ? " " + m % 60 : "");
  const GO = new Set("fly bus drive taxi boat jeep train cable walk hike".split(" "));
  const NAME = { fly: "Flight", bus: "Bus", drive: "By car", taxi: "Taxi", boat: "Boat", jeep: "Jeep", train: "Train", cable: "Cable car", walk: "Walk", hike: "Hike", see: "Visit", museum: "Museum", church: "Church", view: "View", eat: "Meal", coffee: "Coffee", market: "Market", swim: "Swim", relax: "Rest", party: "Festival", shop: "Shopping", sleep: "Sleep", tour: "Tour", check: "To do" };
  const sight = r => { const m = /^sight:([\w-]+)\/(\d+)$/.exec(r || ""); const s = m && typeof GUIDE != "undefined" && GUIDE[m[1]]?.sights[+m[2]]; return s ? { s, id: m[1], n: +m[2] } : null; };

  // A night at the hotel is the last event, not an extra day on the chart.
  const endOfDay = L => {
    const last = L.at(-1);
    return mins(last.at) + (last.k === "sleep" ? 0 : last.min || 60);
  };
  // the picture on top: the climate bands under the line of your altitude, night on both sides, a bar for every step
  function chart(L, p, trip = false) {
    // The full trip can include pre-dawn transfers and plans past midnight.
    // Keep the fixed scale for comparison in the guide and booklet.
    const from = trip ? Math.floor(mins(L[0].at) / 60) * 60 : 300;
    const to = trip ? Math.max(from + 180, Math.ceil(Math.max(endOfDay(L), mins(L.at(-1).at) + 30) / 60) * 60) : 1380;
    const step = Math.ceil((to - from) / 300) * 60;
    const ticks = trip ? [from] : [360, 540, 720, 900, 1080, 1260];
    if (trip) {
      for (let t = from + step; t <= to - step * .7; t += step) ticks.push(t);
      ticks.push(to);
    }
    const X = m => Math.min(100, Math.max(0, (m - from) / (to - from) * 100));
    const M = L.map(s => s.m ?? ALT[p] ?? 0), lo = Math.min(...M), hi = Math.max(...M), span = Math.max(500, (hi - lo) * 1.45), b = Math.max(0, (hi + lo) / 2 - span * .62), t = b + span, Y = m => 100 - (m - b) / (t - b) * 100 * .78;
    if (hi - lo <= 120) M.fill((hi + lo) / 2);
    const pt = [[0, Y(M[0])], ...L.flatMap((s, i) => { const at = X(mins(s.at)), e = X(mins(s.at) + Math.min(s.min || 60, i + 1 < L.length ? mins(L[i + 1].at) - mins(s.at) : 600)); return GO.has(s.k) ? [[at, Y(M[i])]] : [[at, Y(M[i])], [Math.max(at + .2, e - .3), Y(M[i])]]; }), [100, Y(M.at(-1))]].filter((q, i, A) => !i || q[0] > A[i - 1][0] + .05);
    const line = Profile.smooth(pt.map(([q, y]) => [q * 10, y * 2])).map(q => q.map(v => v.toFixed(1)).join(" ")).join("L"), u = "dc" + Math.random().toString(36).slice(2, 8), show = hi - lo > 120;
    const bars = L.map((s, i) => { const at = X(mins(s.at)), n = L[i + 1] ? X(mins(L[i + 1].at)) : 100, w = Math.max(1, Math.min(n - at, X(mins(s.at) + (s.min || 60)) - at)), k = GO.has(s.k) && !/walk|hike|cable/.test(s.k) ? "go" : /eat|coffee|market/.test(s.k) ? "eat" : /sleep|relax|check/.test(s.k) ? "off" : "do"; return `<i class="k-${k}${w < 6.6 ? " nr" : ""}" style="left:${at.toFixed(2)}%;width:${w.toFixed(2)}%" title="${esc(s.at + " " + s.t)}">${w > (k == "go" ? 3.2 : 4) ? `<b>${ico(s.k)}</b>` : ""}</i>`; }).join("");
    return `<div class="dch" role="img" aria-label="${esc(`From ${L[0].at} to ${trip ? clock(endOfDay(L)) : L.at(-1).at}` + (show ? `, between ${lo.toLocaleString("en-US")} and ${hi.toLocaleString("en-US")} metres` : ""))}">${show ? `<div class="dcg"><svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><clipPath id="${u}"><path d="M0 200L${line}L1000 200Z"/></clipPath><g clip-path="url(#${u})">${ZONES.map(z => { const y0 = Math.max(0, Y(Math.min(z.to, t)) * 2), y1 = Math.min(200, Y(Math.max(z.from, b)) * 2); return z.to > b && z.from < t && y1 > y0 ? `<rect class="z-${z.id}" x="0" width="1000" y="${(z.to >= t ? 0 : y0).toFixed(1)}" height="${(( z.from <= b ? 200 : y1) - (z.to >= t ? 0 : y0) + .5).toFixed(1)}"/>` : ""; }).join("")}<rect class="ngt" width="1000" height="200" fill="url(#${u}n)"/></g><defs><linearGradient id="${u}n"><stop offset="0"/><stop offset="${X(335) / 100}"/><stop offset="${X(385) / 100}" stop-opacity="0"/><stop offset="${X(1070) / 100}" stop-opacity="0"/><stop offset="${X(1125) / 100}"/><stop offset="1"/></linearGradient></defs><path class="rg" d="M${line}" vector-effect="non-scaling-stroke"/></svg><span class="dhi">${lo.toLocaleString("en-US")} to ${hi.toLocaleString("en-US")} m</span></div>` : ""}<div class="dtl"><u style="left:0;width:${X(360)}%"></u><u style="left:${X(1095)}%;right:0"></u>${ticks.slice(1).map(time => `<em style="left:${X(time)}%"></em>`).join("")}${bars}</div><div class="dax">${ticks.map(time => `<span style="left:${X(time)}%">${time / 60 % 24}:00</span>`).join("")}</div></div>`;
  }
  const chip = (href, icon, t) => `<a class="lnkc" href="${esc(href)}"${ext(href)}>${ico(icon)}${t}</a>`;
  const leg = (s, prev) => { const l = s.leg; if (!l || !l.by) return ""; const b = l.by.toLowerCase(), k = /fly|flight|plane/.test(b) ? "fly" : /bus/.test(b) ? "bus" : /boat|ferry|launch/.test(b) ? "boat" : /jeep|4x4|willys/.test(b) ? "jeep" : /cable|gondola/.test(b) ? "cable" : /metro|tram|train/.test(b) ? "train" : /foot|walk/.test(b) ? "walk" : "drive";
    return `<p class="leg2">${ico(k)}<span>${esc([l.by[0].toUpperCase() + l.by.slice(1), l.min && long(l.min) || (l.min ? Math.round(l.min / 60) + " h" : ""), l.km && l.km + " km", l.cost].filter(Boolean).join(" · "))}</span>${s.q && prev?.q && prev.q != s.q ? a(`https://www.google.com/maps/dir/?api=1&origin=${enc(prev.q)}&destination=${enc(s.q)}${k == "walk" ? "&travelmode=walking" : /bus|train|cable/.test(k) ? "&travelmode=transit" : ""}`, "Route") : ""}</p>`; };
  // A planned meal can have a custom title. Keep its saved destination.
  const venues = (s, p) => {
    if (s.r?.startsWith("eat:")) {
      const e = EAT.find(e => e[0] === s.r.slice(4));
      return e ? [e] : [];
    }
    const list = s.k === "sleep" ? STAY : EAT;
    return list.filter(e => e[1] === p && s.t.includes(e[0])).sort((a, b) => s.t.indexOf(a[0]) - s.t.indexOf(b[0]));
  };
  const stepLinks = (s, p, trip) => {
    const g = sight(s.r), links = [];
    if (g) {
      const href = g.s.m ? "#" + g.s.m : `#sight-${g.id}-${g.n}`;
      links.push(chip(href, g.s.kind || "see", esc(g.s.n.replace(/[:(].*/, "").trim())));
      if (trip) links.push(audioLink(g.id + "/" + g.n, "icon"));
    }
    for (const e of venues(s, p)) links.push(chip(venueUrl(e), s.k === "sleep" ? "stay" : EATS[e[6].type][1], esc(e[0])), menuLink(e));
    if (s.q) links.push(chip(gm(s.q), "pin", "Map"));
    const url = s.url || g?.s.url;
    if (url) links.push(chip(url, "web", "Details"));
    return links.length ? `<p class="lks">${links.join("")}</p>` : "";
  };
  const row = (s, i, L, p, trip) => {
    return `<li class="k-${GO.has(s.k) ? "go" : /eat|coffee|market/.test(s.k) ? "eat" : "do"}">${leg(s, L[i - 1])}<div class="dst"><span class="dic">${ico(s.k)}</span><div><p class="dtm"><b>${s.at}</b>${s.min && s.min < 600 ? ` to ${clock(mins(s.at) + s.min)} · ${long(s.min)}` : ""}<span>${NAME[s.k] || ""}</span></p><p class="dtt">${esc(s.t)}</p>${s.why ? `<p class="dwy">${esc(s.why)}</p>` : ""}${stepLinks(s, p, trip)}</div></div></li>`; };
  // "05:30–18:00", with a mark when the day ends past midnight
  const range = L => { const end = endOfDay(L); return L[0].at + "–" + clock(end) + (end >= 1440 ? ' <abbr title="Next day">(+1)</abbr>' : ""); };
  // Place pages share a single time column across days, including suggested itineraries.
  function agenda({ p, t, date, L, compact }, notes) {
    const heights = L.map(s => s.m ?? ALT[p] ?? 0);
    const low = Math.min(...heights), high = Math.max(...heights);
    const altitude = high - low > 120 ? `<small>${ico("hike")}${low.toLocaleString("en-US")}–${high.toLocaleString("en-US")} m</small>` : "";
    const steps = L.map((s, i) => {
      const end = s.min && s.min < 600 ? mins(s.at) + s.min : null;
      return `<li>${leg(s, L[i - 1])}
        <div class="agenda-time"><b>${esc(s.at)}</b>${end ? `<span>–${clock(end)}${end >= 1440 ? " (+1)" : ""}</span>` : ""}</div>
        <div class="agenda-kind">${ico(s.k)}${NAME[s.k] || ""}</div>
        <div class="agenda-plan">${esc(s.t)}${s.why ? `<p class="dwy">${esc(s.why)}</p>` : ""}${stepLinks(s, p)}</div>
      </li>`;
    }).join("");
    const heading = `${date ? `<time>${esc(date)}</time>` : ""}${t ? `<h3>${esc(t)}</h3>` : ""}${altitude}`;
    const body = `<ol>${steps}</ol>${notes}`;
    if (compact && heading) return `<details class="agenda-day">
      <summary>${heading}<svg class="ic chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>${body}
    </details>`;
    return `<article class="agenda-day">${heading ? `<header>${heading}</header>` : ""}${body}</article>`;
  }
  // o: { p place id, t title, date, L steps, rain, cost, here (id of the guide page you are on), trip (scale the chart to the day, play buttons beside the sights) }
  const card = o => { const L = o.L; if (!L.length) return `<article class="dc2 z-${zoneOf(o.p).id}">${o.t ? `<header>${o.date ? `<time>${esc(o.date)}</time>` : ""}<h3>${esc(o.t)}</h3></header>` : ""}<p class="sub">Nothing planned yet.</p></article>`;
    const notes = o.rain || o.cost ? `<div class="dft">${o.rain ? `<p>${ico("rain")}<span><b>If it rains or something is shut</b> ${esc(o.rain)}</span></p>` : ""}${o.cost ? `<p>${ico("money")}<span><b>Cost for one person</b> ${esc(o.cost)}</span></p>` : ""}</div>` : "";
    if (o.here) return agenda(o, notes);
    const list = `<ol class="dls">${L.map((s, i) => row(s, i, L, o.p, o.trip)).join("")}</ol>${notes}`;
    return `<article class="dc2 z-${zoneOf(o.p).id}">${o.t ? `<header>${o.date ? `<time>${esc(o.date)}</time>` : ""}<h3>${esc(o.t)}</h3></header>` : ""}${chart(L, o.p, o.trip)}${list}</article>`; };
  return { card, chart, range, sight, clock, mins, NAME, venues };
};
