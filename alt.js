// Altitude is the backbone of the site: it decides the colours, the packing and the trip profile.
// Metres above sea level, rounded. Towns: GeoNames elevation data. Hikes: the point you actually reach.
const ALT = { minca: 650, "rincon-del-mar": 5, palomino: 15, cali: 1018, "la-guajira": 5, latacunga: 2800, tababela: 2400, bucaramanga: 960, bogota: 2600, zipaquira: 2600, "santa-rosa": 1700, filandia: 1900, salento: 1900, cocora: 2400, manizales: 2100, riosucio: 1800, medellin: 1500, guatape: 1900, jardin: 1800, barichara: 1300, chicamocha: 450, cartagena: 0, rosario: 0, "santa-marta": 10, "ciudad-perdida": 1200, tayrona: 0, barranquilla: 20, "villa-de-leyva": 2100, leticia: 80, "san-andres": 0, guatavita: 3000, "san-agustin": 1650, tatacoa: 400, mompox: 20, cocuy: 2800, nuqui: 0, quito: 2850, otavalo: 2550, cotopaxi: 3800, quilotoa: 3900, cuenca: 2550, cajas: 3900, ingapirca: 3150, banos: 1800, mindo: 1250, chimborazo: 4850, galapagos: 0 };

// Colombia's own climate bands ("pisos térmicos"): one every 1,000 metres
const RAIN = ["", "Mostly dry", "Some showers", "Often wet"];
const ZONES = [
  { id: "hot", n: "Hot", from: 0, to: 1000, t: "24 °C and up", wear: "Light clothes, sun cream, swimwear. Walk early or late." },
  { id: "mild", n: "Mild", from: 1000, to: 2000, t: "18 to 24 °C", wear: "Spring clothes and a rain jacket. A jumper after dark." },
  { id: "cool", n: "Cool", from: 2000, to: 3000, t: "12 to 18 °C", wear: "Layers and a warm jacket at night. Slow down on the first day." },
  { id: "cold", n: "Cold", from: 3000, to: 9000, t: "Under 12 °C", wear: "Down jacket, hat and gloves. Sleep high only after a few days at 2,500 metres." }
];
const zoneAt = m => ZONES.find(z => m < z.to), zoneOf = id => zoneAt(ALT[id] ?? 0);
const metres = m => m < 100 ? "Sea level" : m.toLocaleString("en-US") + " m";

const Profile = (() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt() + ";"), short = n => n.replace(/ \(.*\)| de Indias| de Cabal| National Park| Salt Cathedral| canyon| and the Peñol rock| and Providencia| and Puerto Nariño| Carnival| and Cuicocha| and Taganga/g, "").replace("Valle de ", "").replace("Islas del ", "");
  const day = s => new Date(s + "T12:00"), add = (s, n) => { const d = day(s); d.setDate(d.getDate() + n); return d; };
  const len = d => d[1] ? Math.round((day(d[1]) - day(d[0])) / 864e5) + 1 : 1;

  // every stop in order, with its place on the time axis (in days)
  const cache = {};
  function stops(r) { if (cache[r]) return cache[r]; const by = Object.fromEntries(PLACES.map(p => [p.id, p])), out = []; let t = 0;
    ROUTES[r].days.forEach((d, i) => { const n = len(DAY[r][i]), L = d[2]; L.forEach((id, k) => { const at = t + n * (k + .5) / L.length; out.push({ id, i, from: t, k: out.length, name: by[id].n, m: ALT[id] ?? 0, at, date: add(DAY[r][i][0], Math.floor(n * (k + .5) / L.length)), fly: k == 0 && /plane|fly|flight/i.test(d[4]) }); }); t += n; });
    out.days = t; out.start = day(DAY[r][0][0]); return cache[r] = out; }

  // a smooth line through the stops that never rises or dips more than they do
  const smooth = p => { const n = p.length, h = [], d = [], m = [], o = []; for (let i = 0; i < n - 1; i++) { h[i] = p[i + 1][0] - p[i][0] || 1e-6; d[i] = (p[i + 1][1] - p[i][1]) / h[i]; } m[0] = d[0]; m[n - 1] = d[n - 2]; for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
    for (let i = 0; i < n - 1; i++) for (let k = 0; k < 14; k++) { const t = k / 14, a = t * t, b = a * t; o.push([p[i][0] + t * h[i], (2 * b - 3 * a + 1) * p[i][1] + (b - 2 * a + t) * h[i] * m[i] + (3 * a - 2 * b) * p[i + 1][1] + (b - a) * h[i] * m[i + 1]]); } o.push(p[n - 1]); return o; };

  // a wordless little version for cards
  const mini = (r, W = 300, H = 64) => { const S = stops(r), top = Math.max(...S.map(s => s.m), 2600) * 1.08, x = v => v / S.days * W, y = m => H - m / top * H, pts = [[0, S[0].m], ...S.map(s => [s.at, s.m]), [S.days, S.at(-1).m]].map(([a, m]) => `${x(a).toFixed(1)} ${y(m).toFixed(1)}`).join("L"), id = "mp" + r;
    return `<svg class="mini-p" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><clipPath id="${id}"><path d="M0 ${H}L${pts}L${W} ${H}Z"/></clipPath><g clip-path="url(#${id})">${ZONES.map(z => `<rect class="z-${z.id}" x="0" width="${W}" y="${y(Math.min(z.to, top)).toFixed(1)}" height="${Math.max(0, y(z.from) - y(Math.min(z.to, top)) + .5).toFixed(1)}"/>`).join("")}</g></svg>`; };

  // Every Guide result gets equal space. Only itinerary stops have dates.
  function places(rows) {
    const points = rows.map((row, k) => ({
      id: row.p, name: row.t, m: ALT[row.p] ?? 0, k, at: k + .5,
      number: String(k + 1).padStart(2, "0")
    }));
    points.days = points.length;
    return points;
  }
  function placeAxis(points, x, w, h) {
    const step = Math.max(1, Math.ceil(points.length * 28 / w));
    return points.map((s, i) => {
      if (i !== points.length - 1 && (i % step || (i && points.length - 1 - i < step))) return "";
      const center = Math.max(9, Math.min(w - 9, x(s.at)));
      return `<text class="ax" x="${center.toFixed(1)}" y="${h - 6}" text-anchor="middle">${s.number}</text>`;
    }).join("");
  }

  // the plane of a flight, drawn around 0,0: on the line and in the key
  const badge = (turn = 45) => `<g class="plane"><circle r="9.5"/><g transform="rotate(${turn}) scale(.56) translate(-12 -12)">${ICONS.fly}</g></g>`;

  // The Trip page: one column for each chapter, as wide as its card below, so a chapter's heights stand
  // on its own picture. The figure is the highest stop of the chapter. o.chapters holds each chapter's first day.
  function strip(S, o, W, H) {
    const N = o.chapters.length, col = W / N, head = 24, foot = 6, top = Math.max(...S.map(s => s.m), 2600);
    const from = o.chapters.map(i => S.find(s => s.i === i).from), colAt = v => Math.max(0, from.findLastIndex(f => f <= v));
    const X = v => { const k = colAt(v); return (k + (v - from[k]) / ((from[k + 1] ?? S.days) - from[k])) * col; };
    const Y = m => H - foot - m / top * (H - foot - head), n = v => v.toFixed(1);
    const P = smooth([[0, S[0].m], ...S.map(s => [s.at, s.m]), [S.days, S.at(-1).m]].map(([a, m]) => [X(a), Y(m)]));
    const crest = (x, w) => Math.min(...P.filter(p => Math.abs(p[0] - x) < w / 2).map(p => p[1]));
    // the cards have 4 px on each side, so the land ends where the first and last pictures end
    const line = P.map(([x, y]) => n(Math.max(4, Math.min(W - 4, x))) + " " + n(y)).join("L"), id = "ps" + Math.random().toString(36).slice(2, 7);
    const cols = from.map((_, k) => {
      const own = S.filter(s => colAt(s.at) === k), high = own.reduce((a, s) => s.m > a.m ? s : a), flat = own.every(s => metres(s.m) === metres(high.m));
      const text = metres(high.m), w = text.length * 6.6 + 6, mid = flat ? (k + .5) * col : X(high.at);
      const x = Math.max(k * col + w / 2 + 2, Math.min((k + 1) * col - w / 2 - 2, mid));
      const y = Math.min(crest(x, w), Y(high.m)) - 11;
      return { own, label: `<text x="${n(x)}" y="${n(y)}" text-anchor="middle" data-col="${k}">${text}</text>` };
    });
    // a plane where a flight joins two stops. It climbs or descends with the line and stands in for a dot too close to it.
    const planes = S.filter(s => s.fly && s.k).map(s => {
      const x = X(s.from), j = P.findIndex(p => p[0] >= x), a = P[j - 1], b = P[j], up = s.m - S[s.k - 1].m;
      return { x, y: a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0] || 1), turn: Math.abs(up) < 300 ? 45 : up > 0 ? 15 : 75 };
    });
    const clear = s => planes.every(p => Math.hypot(p.x - X(s.at), p.y - Y(s.m)) > 14);
    // the climate bands, in the colours of the map: strong in the open chapter, pale in the others
    const bands = ZONES.filter(z => z.from < top).map(z => { const a = Y(Math.min(z.to, top)), b = z.from ? Y(z.from) : H; return `<rect class="z-${z.id}" width="100%" y="${n(a)}" height="${n(b - a + .5)}"/>`; }).join("");
    const contours = Array.from({ length: Math.ceil(W / 320) }, (_, i) => `<image href="map/contours.svg" x="${i * 320}" y="${H - 320}" width="320" height="320" opacity=".5"/>`).join("");
    return { X, Y, crest, html: `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">
      <clipPath id="${id}"><path d="M4 ${H}L${line}L${W - 4} ${H}Z"/></clipPath>
      <g clip-path="url(#${id})"><g class="land">${bands}</g>${cols.map((_, k) => `<svg class="open" data-col="${k}" x="${n(k * col + 4)}" width="${n(col - 8)}" height="${H}">${bands}</svg>`).join("")}${contours}</g>
      <path class="rg" d="M${line}"/>
      ${cols.map((c, k) => `<g class="arrivals" data-col="${k}">${c.own.filter((s, i) => s.id !== c.own[i - 1]?.id && clear(s)).map(s => `<circle cx="${n(X(s.at))}" cy="${n(Y(s.m))}" r="4"/>`).join("")}</g>${c.label}`).join("")}
      ${planes.map(p => `<g transform="translate(${n(p.x)} ${n(p.y)})">${badge(p.turn)}</g>`).join("")}
    </svg>` };
  }

  // the big one. o: { hover(stop) for a preview, pick(stop) while dragging, done() on release, names, axis }
  function mount(el, r, o = {}) {
    const S = Array.isArray(r) ? places(r) : stops(r); let cur = o.at ?? -1, W = 0, H = 0, X, Y, crest, open = -1; el.classList.add("prof"); el.tabIndex = 0; el.setAttribute("role", "slider"); el.setAttribute("aria-label", Array.isArray(r) ? "Elevation of places in the guide. Use the arrow keys to move between places." : "Altitude along the trip. Use the arrow keys to move from stop to stop"); el.setAttribute("aria-valuemin", 1); el.setAttribute("aria-valuemax", S.length);
    const say = s => `${s.number || s.date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}, ${s.name}, ${metres(s.m)}${s.fly ? ", arrive by plane" : ""}`;
    const draw = () => { W = el.clientWidth; H = el.clientHeight; if (!W || !H) return;
      if (o.chapters) {
        const s = strip(S, o, W, H); ({ X, Y, crest } = s);
        el.innerHTML = s.html + '<div class="cu" hidden><i></i><b></b></div>';
        show(open); mark(cur);
        return;
      }
      // The compact guide puts its readout in the legend row.
      const head = parseFloat(getComputedStyle(el).getPropertyValue("--profile-head")) || (o.names ? 34 : 30);
      const base = o.axis === false ? 4 : 24, L = 0, top = Math.max(...S.map(s => s.m), 2600); X = v => L + v / S.days * (W - L); Y = m => H - base - m / top * (H - base - head);
      const P = smooth([[0, S[0].m], ...S.map(s => [s.at, s.m]), [S.days, S.at(-1).m]].map(([a, m]) => [X(a), Y(m)])), line = P.map(p => p.map(v => v.toFixed(1)).join(" ")).join("L"), floor = H - base + 5, u = "pr" + Math.random().toString(36).slice(2, 7);
      const levels = [1000, 2000, 3000, 4000].filter(m => m < top - 150);
      const first = new Set(), used = levels.map(m => [W - 66, Y(m) - 19, W, Y(m)]);
      const names = !o.names ? "" : S.filter(s => !first.has(s.id) && first.add(s.id)).sort((a, b) => b.m - a.m).map(s => {
        const x = X(s.at), t = short(s.name), w = t.length * 7.7 + 10;
        let a = x - w / 2, an = "middle", tx = x;
        if (a < 2) { a = 2; an = "start"; tx = 2; }
        if (a + w > W - 2) { a = W - 2 - w; an = "end"; tx = W - 2; }
        const y = Math.min(...P.filter(q => q[0] > a + 2 && q[0] < a + w - 2).map(q => q[1]), Y(s.m)) - 10;
        const b = [a, y - 14, a + w, y + 5];
        if (used.some(q => b[0] < q[2] && q[0] < b[2] && b[1] < q[3] && q[1] < b[3])) return "";
        used.push(b);
        const leader = Y(s.m) - y > 22 ? `<path class="gl" d="M${x.toFixed(1)} ${(y + 5).toFixed(1)}V${(Y(s.m) - 6).toFixed(1)}"/>` : "";
        return `${leader}<text class="nm-p" x="${tx.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${an}">${esc(t)}</text>`;
      }).join("");
      const step = W / S.days < 22 ? (W / S.days < 9 ? 7 : 3) : 1, axis = o.axis === false ? "" : Array.isArray(r) ? placeAxis(S, X, W, H) : [...Array(S.days)].map((_, i) => i % step || (i && X(i + .5) < 64) ? "" : `<text class="ax" x="${Math.max(2, X(i + .5) - (i ? 0 : 14)).toFixed(1)}" y="${H - 6}" text-anchor="${i ? "middle" : "start"}">${add(DAY[r][0][0], i).getDate()}${i == 0 || add(DAY[r][0][0], i).getDate() <= step ? " " + add(DAY[r][0][0], i).toLocaleDateString("en-GB", { month: "short" }) : ""}</text>`).join("");
      // Mark arrivals, thinning only the drawing when adjacent stops would overlap.
      let lastX = -Infinity, lastY = 0;
      const points = S.map((s, i) => {
        const x = X(s.at), y = Y(s.m);
        if (S[i - 1]?.id === s.id || Math.hypot(x - lastX, y - lastY) < 12) return "";
        lastX = x; lastY = y;
        return `<circle class="z-${zoneAt(s.m).id}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${o.names ? 4 : 3.25}"/>`;
      }).join("");
      const bands = ZONES.map(z => {
        const a = Y(Math.min(z.to, top)), b = z.from ? Y(z.from) : floor;
        return a < b ? `<rect class="z-${z.id}" width="${W}" y="${a.toFixed(1)}" height="${(b - a + .5).toFixed(1)}"/>` : "";
      }).join("");
      let heights = "";
      const guides = levels.map(m => {
        const y = Y(m).toFixed(1);
        if (o.names) heights += `<text class="ax gt" x="${W - 6}" y="${Y(m) - 5}" text-anchor="end">${m.toLocaleString("en-US")} m</text>`;
        return `<path class="gl" d="M0 ${y}H${W}"/>`;
      }).join("");
      const tile = H > 200 ? 520 : 320;
      const contours = Array.from({length: Math.ceil(W / tile)}, (_, i) =>
        `<image href="map/contours.svg" x="${i * tile}" y="${floor - tile}" width="${tile}" height="${tile}"/>`).join("");
      // Redrawing during resize or when opening a card should never replay the trace.
      const enter = !el.querySelector("svg");
      el.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true" class="${enter ? "trace" : ""}">
        <defs>
          <clipPath id="${u}"><path d="M0 ${floor}L${line}L${W} ${floor}Z"/></clipPath>
          <linearGradient id="${u}-light" x2="0" y2="1">
            <stop stop-color="#fff" stop-opacity=".16"/>
            <stop offset="1" stop-color="#081d32" stop-opacity=".09"/>
          </linearGradient>
        </defs>
        ${guides}
        <g clip-path="url(#${u})">
          ${bands}<rect width="${W}" height="${floor}" fill="url(#${u}-light)"/>
          <g opacity=".56">${contours}</g>
        </g>
        <path class="rg" pathLength="1" d="M${line}"/>
        <g class="arrivals">${points}</g>
        ${names}${heights}${axis}
      </svg><div class="cu" hidden><i></i><b></b></div>`;
      mark(cur);
    };
    const show = k => { open = k; el.querySelectorAll("[data-col]").forEach(e => e.classList.toggle("on", +e.dataset.col === k)); };
    const mark = i => { cur = i; const s = S[i], c = el.querySelector(".cu"); if (!c) return; c.hidden = !s; if (!s) { if (o.readout) o.readout.textContent = ""; el.setAttribute("aria-valuenow", 1); el.setAttribute("aria-valuetext", "No stop chosen"); return; } el.setAttribute("aria-valuenow", i + 1); el.setAttribute("aria-valuetext", say(s));
      const x = X(s.at), y = Y(s.m); c.style.transform = `translate(${x}px,0)`; c.style.setProperty("--y", y + "px"); c.className = "cu z-" + zoneAt(s.m).id; const b = c.querySelector("b"); b.textContent = `${s.number || s.date.toLocaleDateString("en-GB", { day: "numeric", month: "short" })} · ${o.chapters && s.fly ? "Fly to " : ""}${short(s.name)} · ${metres(s.m)}`;
      if (o.readout) o.readout.textContent = b.textContent;
      const w = b.offsetWidth; b.style.transform = `translate(${Math.min(Math.max(-w / 2, 4 - x), W - 4 - w - x)}px,0)`;
      if (crest) c.style.setProperty("--crest", crest(Math.min(Math.max(x, 4 + w / 2), W - 4 - w / 2), w) + "px"); };
    const near = e => { const x = e.clientX - el.getBoundingClientRect().left; return S.reduce((a, s) => Math.abs(X(s.at) - x) < Math.abs(X(S[a].at) - x) ? s.k : a, 0); };
    let held = false, keep = -1;
    const choose = i => { o.hover?.(null); if (i === cur && held === true) return; el.querySelector(".trace")?.classList.remove("trace"); mark(i); keep = i; o.pick?.(S[i]); };
    el.addEventListener("pointerdown", e => { if (e.button || o.chapters && e.pointerType === "touch") return; held = "new"; keep = cur; el.setPointerCapture(e.pointerId); choose(near(e)); held = true; });
    el.addEventListener("pointermove", e => { if (held) choose(near(e)); else if (e.pointerType === "mouse" || e.pointerType === "pen") {
      const i = near(e);
      if (i !== cur) mark(i);
      o.hover?.(S[i]);
    } });
    const up = () => { if (held) o.done?.(); held = false; }; el.addEventListener("pointerup", up); el.addEventListener("pointercancel", () => { up(); o.hover?.(null); mark(keep); });
    el.addEventListener("pointerleave", () => { if (!held) { mark(keep); o.hover?.(null); } });
    el.addEventListener("keydown", e => { const n = { ArrowRight: cur + 1, ArrowUp: cur + 1, ArrowLeft: cur - 1, ArrowDown: cur - 1, Home: 0, End: S.length - 1 }[e.key]; if (n == null) return; e.preventDefault(); choose(Math.min(S.length - 1, Math.max(0, n))); o.done?.(); });
    const ro = new ResizeObserver(() => { if (el.clientWidth != W || el.clientHeight != H) draw(); }); ro.observe(el); keep = cur;
    return { stops: S, near: e => S[near(e)], open: show, preview(i) { if (!held) mark(i ?? keep); }, set(i) { keep = i; mark(i); }, stop() { ro.disconnect(); }, draw };
  }
  return { mount, badge, mini, stops, short, smooth, reset: r => { delete cache[r]; } };
})();
