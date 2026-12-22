// One map, two engines: Google Maps when config.js has a working key, our own atlas map when it has none,
// when the key is refused, or without signal. Both show the same numbered pins.
const GMap = (() => {
  const KEY = typeof GOOGLE_MAPS_KEY == "string" && /^[\w-]{20,}$/.test(GOOGLE_MAPS_KEY.trim()) ? GOOGLE_MAPS_KEY.trim() : "";
  const framed = (() => { try { return self !== top; } catch { return true; } })();
  const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt() + ";"), enc = encodeURIComponent;
  let lib, failed = !KEY || framed; const live = new Set;
  window.gm_authFailure = () => { failed = true; live.forEach(m => m.draw()); document.dispatchEvent(new Event("gmfail")); };
  const load = () => lib ||= new Promise((ok, no) => {
    const s = document.createElement("script"), t = setTimeout(no, 10000);
    window.__gmReady = () => Promise.all([google.maps.importLibrary("maps"), google.maps.importLibrary("core")]).then(() => { clearTimeout(t); ok(google.maps); }, no);
    s.src = `https://maps.googleapis.com/maps/api/js?key=${KEY}&v=weekly&loading=async&auth_referrer_policy=origin&callback=__gmReady`;
    s.async = true; s.onerror = () => { clearTimeout(t); no(); }; document.head.append(s);
  }).catch(e => { lib = 0; throw e; });

  /* numbered pins with names. Pins that would overlap become one, marked “+2” */
  const ruler = document.createElement("canvas").getContext("2d"), FONT = 'Archivo,"Segoe UI",sans-serif', wide = {};
  const width = (t, f) => wide[f + t] ||= (ruler.font = f + " " + FONT, ruler.measureText(t).width);
  const hit = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
  function pins(m) {
    const box = document.createElement("div"); box.className = "pins"; let groups = [], visible = new Map();
    const locationPin = document.createElement("i");
    locationPin.className = "me";
    locationPin.title = "You are here";
    box.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; e.stopPropagation(); const g = groups[+b.dataset.g]; if (!g) return;
      const la = g.map(p => p.r.lat), lo = g.map(p => p.r.lon), span = Math.max(Math.max(...la) - Math.min(...la), Math.max(...lo) - Math.min(...lo));
      if (g.length > 1 && span > .0003 && m.eng.closer(g.map(p => [p.r.lat, p.r.lon]))) return; if (g.length > 1 && m.opt.onGroup?.(g.map(p => p.r))) return;
      const i = g.findIndex(p => p.r.k == m.sel); m.pick(g[(i + 1) % g.length].r); });
    const layout = proj => {
      const P = m.rows.map((r, i) => ({ r, n: i + 1 })).filter(p => p.r.lat != null).map(p => { const [x, y] = proj(p.r.lat, p.r.lon); return { ...p, x, y }; });
      const fits = p => !m.cat || !!p.r.cats?.includes(m.cat); P.sort((a, b) => (b.r.k == m.sel) - (a.r.k == m.sel) || fits(b) - fits(a)); groups = [];
      P.forEach(p => { const g = groups.find(g => Math.hypot(g[0].x - p.x, g[0].y - p.y) < 35); g ? (fits(p) || !fits(g[0])) && g.push(p) : groups.push([p]); });
      const taken = groups.map(([p]) => [p.x - 17, p.y - 20, p.x + 20, p.y + 17]);
      const names = groups.map((g, i) => { const p = g[0], on = p.r.k == m.sel, t = m.opt.quiet || (p.r.from || !fits(p)) && !on ? "" : on || g.length == 1 ? (p.r.s || p.r.t.replace(/ \(.*\)/, "")) : p.r.g ? p.r.g : `${(p.r.s || p.r.t.replace(/ \(.*\)/, ""))} +${g.length - 1}`; if (!t) return null;
        const w = width(t, "700 14px") + 6, main = m.cat && fits(p) ? m.cat : p.r.ic, more = on || m.cat ? [] : [...new Set(g.flatMap(q => q.r.cats || []))].filter(c => c != main);
        if (more.length) for (const s of [1, -1]) { const v = Math.max(w, more.length * 18), b = s > 0 ? [p.x + 21, p.y - 14, p.x + 22 + v, p.y + 23] : [p.x - 21 - v, p.y - 14, p.x - 19, p.y + 23]; if (!taken.some((o, j) => j != i && hit(b, o))) { taken.push(b); return [t, s, more]; } }
        for (const s of [1, -1]) { const b = s > 0 ? [p.x + 21, p.y - 9, p.x + 22 + w, p.y + 11] : [p.x - 21 - w, p.y - 10, p.x - 19, p.y + 10]; if (on && s > 0 || !taken.some((o, j) => j != i && hit(b, o))) { taken.push(b); return [t, s]; } } return null; });
      // Keep the button and its icon alive as the camera moves. Only a change
      // of group, category or label needs new markup, even during a long zoom.
      const had = box.contains(document.activeElement), next = new Map();
      groups.forEach((g, i) => {
        const p = g[0], row = p.r, on = row.k == m.sel, many = g.length > 1 && !on, l = names[i];
        let pin = visible.get(row);
        if (!pin) {
          const button = document.createElement("button");
          button.type = "button";
          pin = { button };
          box.append(button);
        }
        next.set(row, pin);
        const b = pin.button;
        b.style.left = p.x.toFixed(1) + "px";
        b.style.top = p.y.toFixed(1) + "px";
        if (b.dataset.g != i) b.dataset.g = i;
        const cls = `pn z-${row.z || "none"}${on ? " on" : many ? " many" : ""}${fits(p) || on ? "" : " dim"}${l && l[1] < 0 ? " lf" : ""}${l?.[2] ? " wk2" : ""}`;
        if (b.className !== cls) b.className = cls;
        const num = m.opt.num ? row.num : m.opt.quiet ? 0 : many && row.g ? g.length : p.n;
        const icon = m.cat && fits(p) ? m.cat : row.ic;
        if (!b.firstChild || pin.num !== num || pin.icon !== icon) {
          b.firstChild?.remove();
          b.insertAdjacentHTML("afterbegin", mark(num, icon));
          pin.num = num;
          pin.icon = icon;
        }
        const title = g.map(q => q.r.t).join(", ");
        const label = `${p.n} ${l ? l[0] : row.t}${g.length > 1 ? ", with " + g.slice(1).map(q => q.r.t).join(", ") : ""}`;
        if (b.title !== title) b.title = title;
        if (pin.label !== label) {
          b.setAttribute("aria-label", label);
          pin.label = label;
        }
        const caption = l ? `<span>${esc(l[0])}${l[2] ? `<small>${l[2].map(c => ico(c)).join("")}</small>` : ""}</span>` : "";
        if (pin.caption !== caption) {
          b.firstChild.nextSibling?.remove();
          if (caption) b.insertAdjacentHTML("beforeend", caption);
          pin.caption = caption;
        }
      });
      visible.forEach(({button}, row) => { if (!next.has(row)) button.remove(); });
      visible = next;
      if (m.here) {
        const [x, y] = proj(...m.here);
        if (!locationPin.isConnected) box.append(locationPin);
        locationPin.style.left = x + "px";
        locationPin.style.top = y + "px";
      } else locationPin.remove();
      if (had && !box.contains(document.activeElement)) box.querySelector(".on")?.focus({ preventScroll: true });
      return taken;
    };
    return { box, layout };
  }

  /* engine 1: Google */
  function Google(m, G) {
    const map = new G.Map(m.el, { center: { lat: 4.5, lng: -75 }, zoom: 6, minZoom: 4, gestureHandling: m.opt.page ? "cooperative" : "greedy", mapTypeControl: !m.opt.page, mapTypeId: "terrain", mapTypeControlOptions: { position: G.ControlPosition.LEFT_BOTTOM }, streetViewControl: true, fullscreenControl: !!m.opt.page, clickableIcons: true });
    const P = pins(m), ov = new G.OverlayView; let line = [];
    ov.onAdd = () => { ov.getPanes().overlayMouseTarget.append(P.box); G.OverlayView.preventMapHitsAndGesturesFrom?.(P.box); };
    ov.draw = () => { const pr = ov.getProjection(); if (pr) P.layout((lat, lng) => { const q = pr.fromLatLngToDivPixel(new G.LatLng(lat, lng)); return [q.x, q.y]; }); };
    ov.onRemove = () => P.box.remove(); ov.setMap(map);
    map.addListener("click", e => m.opt.onClick?.(e.latLng.lat(), e.latLng.lng()));
    const fit = (pts, pad, now, far) => { const b = new G.LatLngBounds; pts.forEach(([lat, lng]) => b.extend({ lat, lng })); const la = pts.map(p => p[0]), lo = pts.map(p => p[1]);
      if (Math.max(...la) - Math.min(...la) < .02 && Math.max(...lo) - Math.min(...lo) < .02) { map.setCenter(b.getCenter()); map.setZoom(far ? 9 : 13); } else map.fitBounds(b, pad); };
    map.addListener("idle", () => m.opt.onMove?.()); return { google: true, box: () => { const b = map.getBounds(); return b && [b.getSouthWest().lat(), b.getSouthWest().lng(), b.getNorthEast().lat(), b.getNorthEast().lng()]; }, layout: () => ov.draw(), fit, pan: (lat, lng) => { const b = map.getBounds?.(); if (!b || !b.contains({ lat, lng })) map.panTo({ lat, lng }); }, closer: pts => { if (map.getZoom() > 18) return false; fit(pts, 90); return true; },
      line: legs => { line.forEach(l => l.setMap(null)); const sym = (path, w, scale) => ({ path, strokeColor: "#17211c", strokeOpacity: 1, strokeWeight: w, scale });
        line = legs.flatMap(([k, , , w]) => { const path = w.map(([x, y]) => ({ lat: MAP.latT - y / MAP.k, lng: MAP.lon0 + x / MAP.k })), o = { map, path, clickable: false }; return k == "r" ? [new G.Polyline({ ...o, strokeColor: "#fff", strokeWeight: 7, strokeOpacity: .9 }), new G.Polyline({ ...o, strokeColor: "#17211c", strokeWeight: 4 })] : [new G.Polyline({ ...o, strokeOpacity: 0, icons: [{ icon: sym("M 0,-1 0,1", 2.5, k == "f" ? 3 : 1), offset: "0", repeat: k == "f" ? "12px" : "8px" }] })]; }); }, stop() { ov.setMap(null); line.forEach(l => l.setMap(null)); } };
  }

  /* engine 2: our own atlas map. Data: basemap.js and the two pictures in map/ */
  const X = lon => (lon - MAP.lon0) * MAP.k, Y = lat => (MAP.latT - lat) * MAP.k, U = { x0: X(-93), y0: Y(17), x1: X(-63), y1: Y(-8) }, O = { x0: X(-99.5), y0: Y(20.5), x1: X(-42.5), y1: Y(-12.5) }, B = { x0: X(-98.5), y0: Y(20), x1: X(-46), y1: Y(-12) }; // U: detailed relief, O: the wider map, B: how far you can move
  const run = a => { const o = []; let x = 0, y = 0; for (let i = 0; i < a.length; i += 2) o.push([(x += a[i]) / 20, (y += a[i + 1]) / 20]); return o; };
  const path = (L, shut) => { const p = new Path2D; L.forEach(a => { run(a).forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); if (shut) p.closePath(); }); return p; };
  let shapes; const geo = () => { if (shapes) return shapes; const land = path(BASE.land, 1), focus = path(BASE.focus, 1), rest = new Path2D(land); rest.addPath(focus);
    return shapes = { land, focus, rest, lake: path(BASE.lake, 1), urban: path(BASE.urban, 1), border: path(BASE.border), adm: path(BASE.adm), river: BASE.river.map(r => path(r[1])), road: BASE.road.map(r => path(r[1])) }; };
  const pics = {}, waiting = new Set, img = n => { if (!pics[n]) { const i = pics[n] = new Image; i.onload = () => { i.ok = 1; clearTimeout(img.t); img.t = setTimeout(() => waiting.forEach(f => f()), Object.values(pics).every(p => p.ok) ? 0 : 400); }; i.src = `map/${n}.webp`; } return pics[n]; };
  // The base map also has detours to places saved for a later trip.
  const legs = {}, plain = r => (BASE.route[r] || [])
    .filter(([, , b]) => spots[b]?.trip !== "later" || ROUTES[r].days.some(d => d[2].includes(b)))
    .map(([m, a, b, w]) => [m, a, b, run(w)]);
  // the whole trip: the known lines if the order is as planned, else a line for each hop (the road when we have it)
  const spots = Object.fromEntries(PLACES.map(p => [p.id, p])), hop = (a, b) => { for (const k of ["four", "two", "trek"]) for (const l of BASE.route[k] || []) if (l[0] != "f" && (l[1] == a && l[2] == b || l[1] == b && l[2] == a)) return [l[0], a, b, run(l[3])]; const p = spots[a], q = spots[b], x0 = X(p.lon), y0 = Y(p.lat), x1 = X(q.lon), y1 = Y(q.lat), d = Math.hypot(x1 - x0, y1 - y0) || 1, cx = (x0 + x1) / 2 + (y1 - y0) / d * d * .14, cy = (y0 + y1) / 2 - (x1 - x0) / d * d * .14; return [d > 90 ? "f" : "b", a, b, [...Array(25)].map((_, i) => { const t = i / 24, u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; })]; };
  const route = r => legs[r] ||= r != "all" ? plain(r) : typeof Plan == "undefined" || !Plan.changed() ? [...plain("four"), ...plain("two")].filter(l => l[2] !== "zipaquira" || (typeof Plan != "undefined" && Plan.days.some(d => d.p == l[2]))) : (() => { const L = [], seen = new Set; let a = ""; Plan.days.forEach(d => { for (const b of [d.p, d.h || d.p]) { if (a && b != a) { const k = [a, b].sort().join(); if (!seen.has(k)) { seen.add(k); L.push(hop(a, b)); } } a = b; } }); return L; })();
  const WORDS = [["C O L O M B I A", -72, 2.7, 15, 0], ["E C U A D O R", -77.35, -1.55, 13, 0], ["VENEZUELA", -67.6, 8.3, 13, 1], ["PERU", -75.2, -4.7, 13, 1], ["BRAZIL", -67.2, -2.2, 13, 1], ["PANAMA", -80.6, 8.55, 11, 1], ["Caribbean Sea", -77.6, 13.2, 16, 2], ["Pacific Ocean", -81.6, 3.4, 16, 2], ["Galápagos Islands", -90.4, .75, 12, 2], ["COSTA RICA", -84.1, 10.1, 11, 1]];

  /* streets: when you zoom in, the squares of OpenStreetMap take over from the terrain. Only the squares you look at are asked for, and none is kept for later (their rules).
     Another map server can be set with MAP_TILES in config.js. The preview inside Claude blocks outside pictures, so it has no streets. */
  const TILES = framed ? "" : typeof MAP_TILES == "string" ? MAP_TILES : "https://tile.openstreetmap.org/{z}/{x}/{y}.png", FROM = 5, MAX = TILES ? 3200 : 1200;
  const sq = new Map, onTile = new Set, net = { ok: 0, bad: 0 }; let tell = 0;
  const news = () => { clearTimeout(tell); tell = setTimeout(() => onTile.forEach(f => f()), 90); };
  addEventListener("online", () => { net.bad = 0; sq.forEach((t, k) => t.bad && sq.delete(k)); news(); });
  const tile = (z, x, y, ask) => { const k = z + "/" + x + "/" + y; let t = sq.get(k); if (t) { sq.delete(k); sq.set(k, t); return t; } if (!ask) return; t = new Image; t.decoding = "async"; sq.set(k, t); t.onload = () => { t.ok = 1; net.ok++; net.bad = 0; news(); }; t.onerror = () => { t.bad = 1; if (++net.bad == 6) news(); }; t.src = TILES.replace("{z}", z).replace("{x}", x).replace("{y}", y); if (sq.size > 420) sq.delete(sq.keys().next().value); return t; };
  const streets = s => !!TILES && s > FROM && net.bad < 6;
  const latOf = (y, n) => Math.atan(Math.sinh(Math.PI * (1 - 2 * y / n))) * 180 / Math.PI, rowOf = (lat, n) => { const f = lat * Math.PI / 180; return (1 - Math.asinh(Math.tan(f)) / Math.PI) / 2 * n; };
  function squares(c, W, H, s, tx, ty, ask) {
    const top = Math.max(6, Math.min(19, Math.round(Math.log2(360 * MAP.k * s / 256) + ((window.devicePixelRatio || 1) > 1.4 ? .45 : 0)))); let all = 0, got = 0;
    for (const z of [top - 3, top - 2, top - 1, top]) { const n = 2 ** z, col = px => ((px - tx) / s / MAP.k + MAP.lon0 + 180) / 360 * n, row = py => rowOf(MAP.latT - (py - ty) / s / MAP.k, n), px = x => Math.round((X(x / n * 360 - 180) * s + tx) * 2) / 2, py = y => Math.round((Y(latOf(y, n)) * s + ty) * 2) / 2;
      for (let y = Math.floor(row(0)); y <= Math.floor(row(H)); y++) for (let x = Math.floor(col(0)); x <= Math.floor(col(W)); x++) { const t = tile(z, x, y, ask && z == top); if (z == top) { all++; t?.ok && got++; } if (t?.ok) { const a = px(x), b = py(y); c.drawImage(t, a, b, px(x + 1) - a, py(y + 1) - b); } } }
    return got / all;
  }

  function paint(c, W, H, s, tx, ty, o = {}) {
    const G = geo(), px = 1 / s, land = img("land"), sea = img("sea"), outer = img("wide"), at = (x, y) => [x * s + tx, y * s + ty], z = Math.log2(s);
    c.save(); c.fillStyle = "#bdd5e3"; c.fillRect(0, 0, W, H); c.imageSmoothingQuality = "high"; c.translate(tx, ty); c.scale(s, s); c.lineJoin = c.lineCap = "round";
    if (sea.ok) c.drawImage(sea, O.x0, O.y0, O.x1 - O.x0, O.y1 - O.y0);
    c.strokeStyle = "rgba(255,255,255,.5)"; c.lineWidth = 7 * px; c.stroke(G.land);
    c.save(); c.clip(G.land, "evenodd"); c.fillStyle = "#c6d4c4"; c.fillRect(O.x0, O.y0, O.x1 - O.x0, O.y1 - O.y0); if (outer.ok) c.drawImage(outer, O.x0, O.y0, O.x1 - O.x0, O.y1 - O.y0); if (land.ok) c.drawImage(land, U.x0, U.y0, U.x1 - U.x0, U.y1 - U.y0); c.restore();
    if (z > 2.2) { c.fillStyle = `rgba(243,243,235,${Math.min(.5, (z - 2.2) * .3)})`; c.fill(G.land, "evenodd"); }
    c.fillStyle = "rgba(247,247,243,.58)"; c.fill(G.rest, "evenodd");
    c.strokeStyle = "rgba(74,112,134,.75)"; c.lineWidth = .9 * px; c.stroke(G.land);
    if (s > 60 && !o.streets) { c.fillStyle = "rgba(244,245,241,.72)"; c.fillRect(-tx / s, -ty / s, W / s, H / s); } else if (s > 1.1) { c.fillStyle = `rgba(122,104,92,${Math.min(.34, .12 + z * .07)})`; c.fill(G.urban, "evenodd"); }
    c.strokeStyle = "#86b3cb"; [[.9, 0], [.7, 1.2], [.6, 2.4]].forEach(([w, from], i) => { if (z >= from - .6) { c.lineWidth = Math.min(w * (1 + Math.max(0, z) * .45), 2.6) * px; c.stroke(G.river[i]); } });
    c.fillStyle = "#bdd5e3"; c.fill(G.lake, "evenodd"); c.strokeStyle = "rgba(74,112,134,.6)"; c.lineWidth = .7 * px; c.stroke(G.lake);
    if (s > 1.5) { c.setLineDash([3 * px, 3 * px]); c.strokeStyle = "rgba(90,84,74,.38)"; c.lineWidth = .8 * px; c.stroke(G.adm); c.setLineDash([]); }
    [[2, 1.9, "#fff", "#cfc4b2", 2.2, 1.1], [1, 1, "#fff", "#c9ae86", 2.8, 1.5], [0, -.4, "#fff", "#c98f45", 3.4, 1.8]].forEach(([i, from, a, b, w, v]) => { if (z < from || s > 90) return; const f = Math.min(1.5, .72 + Math.max(0, z) * .16); c.strokeStyle = a; c.globalAlpha = .85; c.lineWidth = w * f * px; c.stroke(G.road[i]); c.globalAlpha = 1; c.strokeStyle = b; c.lineWidth = v * f * px; c.stroke(G.road[i]); });
    const street = o.streets && (c.save(), c.setTransform(o.D, 0, 0, o.D, 0, 0), squares(c, W, H, s, tx, ty, o.ask)); if (o.streets) c.restore();
    if (!street) { c.strokeStyle = "rgba(94,72,96,.16)"; c.lineWidth = 6 * px; c.stroke(G.border); c.strokeStyle = "#7c6a7e"; c.lineWidth = 1.3 * px; c.setLineDash([7 * px, 3 * px, 1.5 * px, 3 * px]); c.stroke(G.border); c.setLineDash([]); }
    (o.legs || []).forEach(([m, , , w]) => { const p = new Path2D; w.forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); c.strokeStyle = "rgba(255,255,255,.92)"; c.lineWidth = (m == "r" ? 7 : 5) * px; c.stroke(p); c.strokeStyle = "#17211c"; c.lineWidth = (m == "r" ? 3.6 : 2.4) * px; c.setLineDash(m == "f" ? [8 * px, 6 * px] : m == "b" ? [.1, 6 * px] : []); c.stroke(p); c.setLineDash([]); });
    c.restore();
    if (street > .3) return;
    /* names */
    const used = (o.boxes || []).slice(), free = b => !used.some(u => hit(u, b)) && used.push(b);
    const text = (t, x, y, f, col, halo) => { c.font = f; if (halo) { c.strokeStyle = halo; c.lineWidth = 3.2; c.lineJoin = "round"; c.strokeText(t, x, y); } c.fillStyle = col; c.fillText(t, x, y); };
    c.textBaseline = "middle";
    if (!o.small) WORDS.forEach(([t, lo, la, size, k]) => { const [x, y] = at(X(lo), Y(la)); if (x < -80 || y < -20 || x > W + 80 || y > H + 20 || s > 6 || (size < 13 && s < .8)) return; const q = size * Math.min(1.35, Math.max(.82, .9 + z * .14)), f = (k == 2 ? "italic 500 " : "600 ") + q.toFixed(1) + "px " + FONT; c.font = f; const w = c.measureText(t).width; if (free([x - w / 2, y - q / 2, x + w / 2, y + q / 2])) text(t, x - w / 2, y, f, k == 2 ? "#5b87a1" : k ? "rgba(70,66,60,.62)" : "rgba(52,48,42,.78)", k == 2 ? "" : "rgba(255,255,255,.55)"); });
    const top = z < .1 ? 3 : z < .9 ? 4 : z < 1.5 ? 6 : z < 2.3 ? 7 : 12;
    BASE.town.forEach(([t, X0, Y0, rk, cap]) => { if (rk > top || (o.skip || []).includes(t)) return; const [x, y] = at(X0, Y0); if (x < -60 || y < -10 || x > W + 60 || y > H + 10) return; const big = rk <= 3, f = `${big ? 600 : 500} ${big ? 13.5 : 12.5}px ${FONT}`; c.font = f; const w = c.measureText(t).width, r = cap ? 3.4 : big ? 2.8 : 2.2; if (used.some(u => hit(u, [x - 5, y - 5, x + 5, y + 5]))) return;
      const R = [x + 6, y - 8, x + 9 + w, y + 8], Lf = [x - 9 - w, y - 8, x - 6, y + 8], side = free(R) ? 1 : free(Lf) ? -1 : 0; if (!side) return; c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = cap ? "#2b2722" : "#fff"; c.fill(); c.lineWidth = 1.3; c.strokeStyle = "#2b2722"; c.stroke(); text(t, side > 0 ? x + 7 : x - 7 - w, y, f, "#35302a", "rgba(255,255,255,.86)"); });
    if (z > 1.1 && s < 60) BASE.peak.forEach(([t, X0, Y0]) => { const [x, y] = at(X0, Y0), f = `italic 500 12px ${FONT}`; c.font = f; const w = c.measureText(t).width; if (x < 0 || y < 0 || x > W || y > H || !free([x - 5, y - 6, x + 9 + w, y + 7])) return; c.beginPath(); c.moveTo(x, y - 5); c.lineTo(x + 5, y + 4); c.lineTo(x - 5, y + 4); c.closePath(); c.fillStyle = "#7a5a3c"; c.fill(); text(t, x + 7, y, f, "#6b4d31", "rgba(255,255,255,.86)"); });
  }

  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  function Drawn(m) {
    const P = pins(m); m.el.innerHTML = `<div class="dm"><canvas aria-hidden="true"></canvas></div><div class="zm"><button type="button" data-z="1.7" aria-label="Zoom in">+</button><button type="button" data-z=".588" aria-label="Zoom out">−</button>${m.opt.page ? `<button type="button" data-full aria-label="Full screen map" title="Full screen map">${ico("full")}</button>` : ""}${m.opt.locate && !framed ? `<button type="button" data-loc aria-label="Show my position" title="Show my position">${ico("near")}</button>` : ""}</div><div class="sb" aria-hidden="true"><i></i><span></span></div><p class="osm" hidden>© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a></p>${m.opt.street ? `<p class="osm nost" hidden>${framed ? "Streets show on the live site." : "No street map right now."}${m.opt.gq ? ` <a href="https://www.google.com/maps/search/?api=1&amp;query=${enc(m.opt.gq)}" target="_blank" rel="noopener">Google Maps</a>` : ""}</p>` : ""}`;
    const el = m.el.querySelector(".dm"), cv = el.querySelector("canvas"), c = cv.getContext("2d"), bar = m.el.querySelector(".sb"), osm = m.el.querySelector(".osm"); el.append(P.box); let flying = false;
    let s = 1, tx = 0, ty = 0, r = null, boxes = [], late, raf = 0, L = []; const D = m.opt.dpr || Math.min(2, window.devicePixelRatio || 1);
    const size = () => [el.clientWidth || 1, el.clientHeight || 1], low = () => !m.opt.page && matchMedia("(max-width:1000px)").matches, slack = () => low() ? 150 : 0, side = () => low() ? Math.max(0, el.clientWidth - 420) * .7 : !m.opt.page && m.sel && el.clientWidth >= 440 && m.pad.right > 300 ? m.pad.right - 60 : 0, least = () => { const [W, H] = size(); return Math.max((W - side()) / (B.x1 - B.x0), (H - slack()) / (B.y1 - B.y0)) * 1.002; };
    const hold = v => { const [W, H] = size(); v.s = Math.min(MAX, Math.max(least(), v.s)); v.tx = Math.min(-B.x0 * v.s, Math.max(W - side() - B.x1 * v.s, v.tx)); v.ty = Math.min(-B.y0 * v.s + slack(), Math.max(H - B.y1 * v.s, v.ty)); return v; };
    const place = () => { if (r) { const k = s / r.s; cv.style.transform = `translate(${tx - (r.m + r.tx) * k}px,${ty - (r.m + r.ty) * k}px) scale(${k})`; } P.box.style.transform = `translate(${tx}px,${ty}px)`; };
    const pinsAt = () => { boxes = P.layout((lat, lon) => [X(lon) * s, Y(lat) * s]); };
    let up1 = false; const first = () => { up1 = true; Object.keys(wide).forEach(k => delete wide[k]); if (m.eng) { pinsAt(); draw(); } }; ["land", "sea", "wide"].forEach(img); const loaded = () => ["land", "sea", "wide"].every(n => pics[n].ok); up1 = loaded(); setTimeout(() => up1 || first(), 1200);
    const draw = () => { clearTimeout(late); if (!up1) { r = { s, tx, ty, m: 0 }; place(); return; } const [W, H] = size(), on2 = streets(s), M = Math.round(Math.min(W, H) * (on2 ? .16 : .3)), w = W + 2 * M, h = H + 2 * M; if (cv.width != Math.round(w * D) || cv.height != Math.round(h * D)) { cv.width = Math.round(w * D); cv.height = Math.round(h * D); cv.style.width = w + "px"; cv.style.height = h + "px"; }
      r = { s, tx, ty, m: M }; c.setTransform(D, 0, 0, D, 0, 0); paint(c, w, h, s, tx + M, ty + M, { streets: on2, ask: !flying, D, legs: L, boxes: boxes.map(b => [b[0] + tx + M, b[1] + ty + M, b[2] + tx + M, b[3] + ty + M]), skip: m.rows.map(q => q.t) }); place();
      const km = 111.3 / MAP.k / s, step = [.02, .05, .1, .2, .5, 1, 2, 5, 10, 20, 50, 100, 200, 500].filter(v => v / km < 110).at(-1) || 1; bar.firstChild.style.width = step / km + "px"; bar.lastChild.textContent = step < 1 ? step * 1000 + " m" : step + " km"; const no = m.el.querySelector(".nost"); osm.hidden = !on2; if (no) no.hidden = on2; bar.classList.toggle("up", on2 || !!no); if (!flying) m.opt.onMove?.(); };
    let drew = 0; const bare = () => { const [W, H] = size(), k = s / r.s, x = tx - (r.m + r.tx) * k, y = ty - (r.m + r.ty) * k; return x > 0 || y > 0 || x + (W + 2 * r.m) * k < W || y + (H + 2 * r.m) * k < H || k > 2.2; };
    const soonDraw = (t = 110) => { clearTimeout(late); late = setTimeout(draw, t); };
    const jump = v => { flying = false; hold(v); s = v.s; tx = v.tx; ty = v.ty; pinsAt(); draw(); };
    const fly = v => { hold(v); cancelAnimationFrame(raf); if (!r || calm() || document.hidden) return jump(v); const [W, H] = size(), a = { s, x: (W / 2 - tx) / s, y: (H / 2 - ty) / s }, b = { s: v.s, x: (W / 2 - v.tx) / v.s, y: (H / 2 - v.ty) / v.s }, t0 = performance.now(), T = 520;
      if (Math.abs(a.s / b.s - 1) < .002 && Math.hypot(a.x - b.x, a.y - b.y) * s < 1) return jump(v);
      flying = true; if (v.s < s * .99) { const o = [s, tx, ty]; s = v.s; tx = v.tx; ty = v.ty; pinsAt(); draw(); [s, tx, ty] = o; }
      const tick = n => { const t = Math.min(1, (n - t0) / T), e = 1 - (1 - t) ** 3; s = a.s * (b.s / a.s) ** e; const q = Math.abs(b.s - a.s) < 1e-6 ? e : (1 / a.s - 1 / s) / (1 / a.s - 1 / b.s), x = a.x + (b.x - a.x) * q, y = a.y + (b.y - a.y) * q; tx = W / 2 - x * s; ty = H / 2 - y * s; pinsAt(); place(); if (t < 1 && n - drew > 70 && bare()) { drew = n; draw(); } if (t < 1) raf = requestAnimationFrame(tick); else jump(v); }; raf = requestAnimationFrame(tick); };
    const about = (f, x, y) => { const n = Math.min(MAX, Math.max(least(), s * f)); f = n / s; return { s: n, tx: x - (x - tx) * f, ty: y - (y - ty) * f }; };
    const zoom = (f, x, y) => { flying = false; cancelAnimationFrame(raf); const v = hold(about(f, x, y)); s = v.s; tx = v.tx; ty = v.ty; pinsAt(); place(); if (bare()) draw(); else soonDraw(); };
    const shift = (dx, dy) => { const v = hold({ s, tx: tx + dx, ty: ty + dy }); tx = v.tx; ty = v.ty; place(); if (r && Math.max(Math.abs(tx - r.tx), Math.abs(ty - r.ty)) > r.m * .85) draw(); };
    const view = (pts, pad = 40, far, deep = m.opt.street) => { const p = typeof pad == "number" ? { top: pad, right: pad, bottom: pad, left: pad } : pad, [W, H] = size(), xs = pts.map(q => X(q[1])), ys = pts.map(q => Y(q[0])), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), w = Math.max(60, W - p.left - p.right), h = Math.max(60, H - p.top - p.bottom);
      const n = deep && !streets(99) && pts.length < 2 ? 8 : deep ? Math.min(700, w / Math.max(x1 - x0, .08), h / Math.max(y1 - y0, .08)) : x1 - x0 < 1 && y1 - y0 < 1 ? (far ? 3 : 4.5) : Math.min(far ? 3.2 : 9, Math.min(w / Math.max(x1 - x0, 1), h / Math.max(y1 - y0, 1))); return { s: n, tx: p.left + w / 2 - (x0 + x1) / 2 * n, ty: p.top + h / 2 - (y0 + y1) / 2 * n }; };
    const on = new Map; let moved = 0;
    const down = e => { if (e.target.closest("button")) return; flying = false; cancelAnimationFrame(raf); on.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; el.setPointerCapture(e.pointerId); };
    const move = e => { const o = on.get(e.pointerId); if (!o) return; const n = [e.clientX, e.clientY];
      if (on.size == 2) { const q = [...on].find(([i]) => i != e.pointerId)[1], b = el.getBoundingClientRect(), d = Math.hypot(o[0] - q[0], o[1] - q[1]); if (d > 5) zoom(Math.hypot(n[0] - q[0], n[1] - q[1]) / d, (n[0] + q[0]) / 2 - b.left, (n[1] + q[1]) / 2 - b.top); moved = 99; }
      else { moved += Math.abs(n[0] - o[0]) + Math.abs(n[1] - o[1]); shift(n[0] - o[0], n[1] - o[1]); } on.set(e.pointerId, n); };
    const up = e => { if (!on.delete(e.pointerId)) return; if (moved > 6 || e.type != "pointerup") return soonDraw(60); const b = el.getBoundingClientRect(); m.opt.onClick?.(MAP.latT - (e.clientY - b.top - ty) / s / MAP.k, MAP.lon0 + (e.clientX - b.left - tx) / s / MAP.k); };
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    el.addEventListener("dblclick", e => { if (e.target.closest("button")) return; const b = el.getBoundingClientRect(); fly(about(2, e.clientX - b.left, e.clientY - b.top)); });
    el.style.touchAction = m.opt.page && !m.full ? "pan-y" : "none"; el.addEventListener("wheel", e => { if (m.opt.page && !m.opt.wheel && !m.full && !e.ctrlKey) return; e.preventDefault(); const b = el.getBoundingClientRect(); zoom(Math.exp(-Math.max(-120, Math.min(120, e.deltaY)) / 320), e.clientX - b.left, e.clientY - b.top); }, { passive: false });
    m.el.querySelector(".zm").onclick = e => { const b = e.target.closest("button"); if (!b) return; if ("full" in b.dataset) return m.big(); if ("loc" in b.dataset) return m.opt.locate().then(p => m.me(p, 1), t => { b.title = t; b.classList.add("no"); }); { const [W, H] = size(); fly(about(+b.dataset.z, W / 2, H / 2)); } };
    waiting.add(first); const fresh = () => streets(s) && !flying && draw(); onTile.add(fresh);
    return { touch: v => { el.style.touchAction = v; }, box: () => { const [W, H] = size(); return [MAP.latT - (H - ty) / s / MAP.k, MAP.lon0 - tx / s / MAP.k, MAP.latT + ty / s / MAP.k, MAP.lon0 + (W - tx) / s / MAP.k]; }, layout: () => { pinsAt(); draw(); }, fit: (pts, pad, now, far) => now || !r ? jump(view(pts, pad, far)) : fly(view(pts, pad, far)), closer: pts => { if (s > MAX * .96) return false; const v = view(pts, 110, 0, 1); if (v.s <= s * 1.1) { const [W, H] = size(), n = s * 2.2, x = (X(pts[0][1]) + X(pts.at(-1)[1])) / 2, y = (Y(pts[0][0]) + Y(pts.at(-1)[0])) / 2; fly({ s: n, tx: W / 2 - x * n, ty: H / 2 - y * n }); } else fly(v); return true; },
      pan: (lat, lon) => { const p = typeof m.pad == "number" ? { left: 40, right: 40, top: 40, bottom: 40 } : m.pad, x = X(lon) * s + tx, y = Y(lat) * s + ty, [W, H] = size(); if (x < p.left || y < p.top || x > W - p.right || y > H - p.bottom) fly({ s, tx: tx + p.left + (W - p.left - p.right) / 2 - x, ty: ty + p.top + (H - p.top - p.bottom) / 2 - y }); },
      line: l => { L = l; }, stop() { cancelAnimationFrame(raf); clearTimeout(late); waiting.delete(first); onTile.delete(fresh); m.el.innerHTML = ""; } };
  }

  // the small map on a page of its own: a real one, made when it comes into view
  const small = new Set; const liven = el => { if (!el.isConnected) return; const [lat, lon] = el.dataset.at.split(",").map(Number), m = make(el, { page: true, street: 1, quiet: 1, gq: el.dataset.name }); small.add(m); m.set([{ k: "0", t: el.dataset.name, lat, lon, ic: el.dataset.ic || "pin", z: el.dataset.z, q: el.dataset.name }], { pad: 40 }); };
  const near = typeof IntersectionObserver == "undefined" ? null : new IntersectionObserver(L => L.forEach(e => { if (e.isIntersecting) { near.unobserve(e.target); liven(e.target); } }), { rootMargin: "200px" });
  const stills = root => { small.forEach(m => { if (!m.el.isConnected && !m.full) { m.stop(); small.delete(m); } }); root.querySelectorAll("[data-at]:not([data-shot])").forEach(e => { e.dataset.shot = 1; near ? near.observe(e) : liven(e); }); };

  // opt: page (map sits in a scrolling page), onPick(row), onClick(lat, lon)
  function make(el, opt = {}) {
    const m = { el, opt, rows: [], sel: "", cat: "", route: [], here: null, eng: null, pad: 46, seen: "",
      pick: r => m.full ? m.tellOf(r) : opt.onPick?.(r),
      // the map alone on the whole screen, with a line about the pin you tap
      big() { if (m.dlg) return m.dlg.close(); const d = m.dlg = document.createElement("dialog"), hold = document.createComment(""); d.className = "fullmap"; d.setAttribute("aria-label", "Map"); d.innerHTML = `<button type="button" class="btn" data-shutmap>${ico("back")}Back to the page</button><div class="fmi" aria-live="polite" hidden></div>`;
        el.before(hold); d.prepend(el); document.body.append(d); m.full = 1; m.eng?.touch?.("none"); d.showModal();
        d.onclick = e => { const b = e.target.closest("button,a[href^='#']"); if (!b) return; if ("shutmap" in b.dataset || b.hash) d.close(); if ("read" in b.dataset) { const r = m.rows.find(r => r.k == b.dataset.read); d.close(); opt.onPick?.(r); } };
        d.onclose = () => { if (m.dlg != d) return; m.dlg = null; m.full = 0; hold.isConnected ? hold.replaceWith(el) : el.remove(); m.eng?.touch?.("pan-y"); d.remove(); }; },
      tellOf(r) { m.select(r.k); const b = m.dlg.querySelector(".fmi"); b.hidden = false; b.innerHTML = `<b>${esc(r.t)}</b>${r.sub ? `<p>${esc(r.sub)}</p>` : ""}<div class="row">${opt.onPick ? `<button type="button" class="btn" data-read="${esc(r.k)}">Read more</button>` : ""}${r.q ? `<a class="btn b" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&amp;destination=${enc(r.q)}">Directions</a>` : ""}</div>`; },
      box: () => m.eng?.box?.(),
      set(rows, o = {}) { m.rows = rows; m.sel = o.sel || ""; m.route = o.line || []; m.pad = o.pad || m.pad; m.core = o.core; if (!m.eng) return; m.eng.line(m.route); m.eng.layout(); if (o.fit !== false) m.fit(); },
      select(k) { m.sel = k; const r = m.rows.find(r => r.k == k); if (!m.eng) return; m.eng.layout(); if (r && r.lat != null) m.eng.pan(r.lat, r.lon); },
      line(p) { m.route = p; m.eng?.line(p); },
      fit(now) { const p = (m.core || m.rows).filter(r => r.lat != null).map(r => [r.lat, r.lon]); if (p.length && m.eng && el.clientWidth) m.eng.fit(p, m.pad, now); },
      focus(pts) { if (m.eng) { m.eng.layout(); m.eng.fit(pts, m.pad, false, 1); } },
      me(p, go) { m.here = p; if (!m.eng) return; m.eng.layout(); if (go) m.eng.fit([p], m.pad); },
      start(e) { m.eng = e; e.line(m.route); m.fit(1); opt.onEngine?.(!!e.google); },
      draw() { if (m.eng && !m.eng.google) return; m.eng?.stop(); el.replaceChildren(); m.start(Drawn(m)); },
      stop() { m.dlg?.close(); ro.disconnect(); live.delete(m); m.eng?.stop(); m.eng = null; m.dead = true; } };
    let size = ""; const ro = new ResizeObserver(() => { const n = el.clientWidth + "x" + el.clientHeight; if (n != size && el.clientWidth) { size = n; m.fit(1); } }); ro.observe(el); live.add(m);
    if (failed || m.opt.plain) m.draw(); else load().then(G => { if (m.dead) return; failed ? m.draw() : m.start(Google(m, G)); }, () => m.dead || m.draw());
    return m;
  }

  // Google's ready-made frame, found by name, so it shows the exact spot. Free of charge.
  const embed = (mode, p, title) => failed ? "" : `<iframe class="gf" title="${esc(title || "Google map")}" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps/embed/v1/${mode}?key=${KEY}&amp;${Object.entries(p).filter(e => e[1]).map(([k, v]) => k + "=" + enc(v)).join("&amp;")}"></iframe>`;
  const still = (lat, lon, name) => `<div class="still" role="group" aria-label="Where ${esc(name)} is" data-at="${lat},${lon}" data-zoom="2.6" data-name="${esc(name)}"></div>`;
  return { make, embed, still, stills, route, reset: () => { delete legs.all; }, get google() { return !failed; } };
})();
