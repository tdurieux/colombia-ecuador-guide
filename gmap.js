// One map, two engines: Google Maps when config.js has a working key, a drawn map when it has none,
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

  /* numbered pins, grouped when they would overlap */
  function pins(m) {
    const box = document.createElement("div"); box.className = "pins"; let groups = [];
    box.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; e.stopPropagation(); const g = groups[+b.dataset.g]; if (!g) return;
      const la = g.map(p => p.r.lat), lo = g.map(p => p.r.lon), span = Math.max(Math.max(...la) - Math.min(...la), Math.max(...lo) - Math.min(...lo));
      if (g.length > 1 && span > .0006 && m.eng.closer(g.map(p => [p.r.lat, p.r.lon]))) return;
      const i = g.findIndex(p => p.r.k == m.sel); m.pick(g[(i + 1) % g.length].r); });
    const layout = proj => {
      const P = m.rows.map((r, i) => ({ r, n: i + 1 })).filter(p => p.r.lat != null).map(p => { const [x, y] = proj(p.r.lat, p.r.lon); return { ...p, x, y }; });
      P.sort((a, b) => (b.r.k == m.sel) - (a.r.k == m.sel)); groups = [];
      P.forEach(p => { const g = groups.find(g => Math.hypot(g[0].x - p.x, g[0].y - p.y) < (g[0].r.k == m.sel ? 20 : 31)); g ? g.push(p) : groups.push([p]); });
      const had = box.contains(document.activeElement);
      box.innerHTML = groups.map((g, i) => { const p = g[0], on = p.r.k == m.sel, many = g.length > 1 && !on;
        return `<button type="button" data-g="${i}" class="pn${on ? " on" : many ? " many" : ""}" style="left:${p.x}px;top:${p.y}px" aria-label="${esc(many ? g.length + " places here: " + g.map(q => q.r.t).join(", ") : p.r.t)}" title="${esc(many ? g.map(q => q.r.t).join(", ") : p.r.t)}">${on && !p.r.from ? `${p.n}&ensp;${esc(p.r.t)}` : many ? g.length + " here" : p.n}</button>`; }).join("") + (m.here ? (() => { const [x, y] = proj(...m.here); return `<i class="me" style="left:${x}px;top:${y}px" title="You are here"></i>`; })() : "");
      if (had) box.querySelector(".on")?.focus({ preventScroll: true });
    };
    return { box, layout };
  }

  /* engine 1: Google */
  function Google(m, G) {
    const map = new G.Map(m.el, { center: { lat: 4.5, lng: -75 }, zoom: 6, minZoom: 4, gestureHandling: m.opt.page ? "cooperative" : "greedy", mapTypeControl: !m.opt.page, mapTypeControlOptions: { position: G.ControlPosition.TOP_LEFT }, streetViewControl: true, fullscreenControl: !!m.opt.page, clickableIcons: true });
    const P = pins(m), ov = new G.OverlayView; let line = null;
    ov.onAdd = () => { ov.getPanes().overlayMouseTarget.append(P.box); G.OverlayView.preventMapHitsAndGesturesFrom?.(P.box); };
    ov.draw = () => { const pr = ov.getProjection(); if (pr) P.layout((lat, lng) => { const q = pr.fromLatLngToDivPixel(new G.LatLng(lat, lng)); return [q.x, q.y]; }); };
    ov.onRemove = () => P.box.remove(); ov.setMap(map);
    map.addListener("click", e => m.opt.onClick?.(e.latLng.lat(), e.latLng.lng()));
    const fit = (pts, pad) => { const b = new G.LatLngBounds; pts.forEach(([lat, lng]) => b.extend({ lat, lng })); const la = pts.map(p => p[0]), lo = pts.map(p => p[1]);
      if (Math.max(...la) - Math.min(...la) < .02 && Math.max(...lo) - Math.min(...lo) < .02) { map.setCenter(b.getCenter()); map.setZoom(13); } else map.fitBounds(b, pad); };
    return { google: true, layout: () => ov.draw(), fit, pan: (lat, lng) => { const b = map.getBounds?.(); if (!b || !b.contains({ lat, lng })) map.panTo({ lat, lng }); }, closer: pts => { if (map.getZoom() > 18) return false; fit(pts, 90); return true; },
      line: pts => { line?.setMap(null); line = pts.length > 1 ? new G.Polyline({ map, path: pts.map(([lat, lng]) => ({ lat, lng })), strokeOpacity: 0, clickable: false, icons: [{ icon: { path: "M 0,-1 0,1", strokeColor: "#11603d", strokeOpacity: 1, strokeWeight: 4, scale: 2 }, offset: "0", repeat: "13px" }] }) : null; }, stop() { ov.setMap(null); line?.setMap(null); } };
  }

  /* engine 2: drawn */
  const X = lon => (lon - MAP.lon0) * MAP.k, Y = lat => (MAP.latT - lat) * MAP.k;
  const land = `<path d="${MAP.nb}" class="nb"/><path d="${MAP.co}" class="ld"/><path d="${MAP.ec}" class="ld"/><g class="ld" transform="translate(${X(-90.9)} ${Y(-.5)})"><ellipse rx="22" ry="11"/><ellipse cx="38" cy="4" rx="13" ry="10"/><ellipse cx="78" cy="14" rx="9" ry="6"/></g>`;
  function Drawn(m) {
    const P = pins(m); m.el.innerHTML = `<div class="dm"><svg aria-hidden="true"><g>${land}<path class="rt" d=""/><g class="lb"><text x="${X(-72.4)}" y="${Y(3)}">COLOMBIA</text><text x="${X(-77.9)}" y="${Y(-1.9)}">ECUADOR</text></g></g></svg></div><div class="zm"><button type="button" data-z="1.6" aria-label="Zoom in">+</button><button type="button" data-z=".625" aria-label="Zoom out">−</button></div>`;
    const el = m.el.querySelector(".dm"), g = el.querySelector("g"); el.append(P.box); let s = 1, tx = 0, ty = 0;
    const paint = () => { g.setAttribute("transform", `translate(${tx} ${ty}) scale(${s})`); P.box.style.transform = `translate(${tx}px,${ty}px)`; };
    const layout = () => { P.layout((lat, lon) => [X(lon) * s, Y(lat) * s]); paint(); };
    const zoom = (f, x = el.clientWidth / 2, y = el.clientHeight / 2) => { const n = Math.min(24, Math.max(.25, s * f)); f = n / s; tx = x - (x - tx) * f; ty = y - (y - ty) * f; s = n; layout(); };
    const fit = (pts, pad = 40) => { const p = typeof pad == "number" ? { top: pad, right: pad, bottom: pad, left: pad } : pad, xs = pts.map(q => X(q[1])), ys = pts.map(q => Y(q[0])), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), w = Math.max(60, el.clientWidth - p.left - p.right), h = Math.max(60, el.clientHeight - p.top - p.bottom);
      s = Math.min(9, Math.max(.25, Math.min(w / Math.max(x1 - x0, 1), h / Math.max(y1 - y0, 1)))); if (x1 - x0 < 1 && y1 - y0 < 1) s = 2.4; tx = p.left + w / 2 - (x0 + x1) / 2 * s; ty = p.top + h / 2 - (y0 + y1) / 2 * s; layout(); };
    const at = new Map; let moved = 0;
    const down = e => { if (e.target.closest("button")) return; at.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; el.setPointerCapture(e.pointerId); };
    const move = e => { const o = at.get(e.pointerId); if (!o) return; const n = [e.clientX, e.clientY];
      if (at.size == 2) { const q = [...at].find(([i]) => i != e.pointerId)[1], r = el.getBoundingClientRect(), d = Math.hypot(o[0] - q[0], o[1] - q[1]); if (d > 5) zoom(Math.hypot(n[0] - q[0], n[1] - q[1]) / d, (n[0] + q[0]) / 2 - r.left, (n[1] + q[1]) / 2 - r.top); moved = 99; }
      else { tx += n[0] - o[0]; ty += n[1] - o[1]; moved += Math.abs(n[0] - o[0]) + Math.abs(n[1] - o[1]); paint(); } at.set(e.pointerId, n); };
    const up = e => { if (!at.delete(e.pointerId) || moved > 6 || e.type != "pointerup") return; const r = el.getBoundingClientRect(); m.opt.onClick?.(MAP.latT - (e.clientY - r.top - ty) / s / MAP.k, MAP.lon0 + (e.clientX - r.left - tx) / s / MAP.k); };
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    if (m.opt.page) el.style.touchAction = "pan-y"; else el.addEventListener("wheel", e => { e.preventDefault(); const r = el.getBoundingClientRect(); zoom(Math.exp(-e.deltaY / 400), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
    m.el.querySelector(".zm").onclick = e => { const b = e.target.closest("button"); if (b) zoom(+b.dataset.z); };
    return { layout, fit, closer: pts => { if (s > 20) return false; const b = s; fit(pts, 110); if (s <= b * 1.05) zoom(b * 2.2 / s); return true; },
      pan: (lat, lon) => { const x = X(lon) * s + tx, y = Y(lat) * s + ty, W = el.clientWidth, H = el.clientHeight; if (x < 30 || y < 30 || x > W - 30 || y > H - 30) { tx += W / 2 - x; ty += H / 2 - y; paint(); } },
      line: pts => el.querySelector(".rt").setAttribute("d", pts.length > 1 ? "M" + pts.map(([a, b]) => X(b).toFixed(1) + " " + Y(a).toFixed(1)).join("L") : ""), stop() { m.el.innerHTML = ""; } };
  }

  // opt: page (map sits in a scrolling page), onPick(row), onClick(lat, lon)
  function make(el, opt = {}) {
    const m = { el, opt, rows: [], sel: "", route: [], here: null, eng: null, pad: 46, seen: "",
      pick: r => opt.onPick?.(r),
      set(rows, o = {}) { m.rows = rows; m.sel = o.sel || ""; m.route = o.line || []; m.pad = o.pad || m.pad; if (!m.eng) return; m.eng.line(m.route); m.eng.layout(); if (o.fit !== false) m.fit(); },
      select(k) { m.sel = k; const r = m.rows.find(r => r.k == k); if (!m.eng) return; m.eng.layout(); if (r && r.lat != null) m.eng.pan(r.lat, r.lon); },
      line(p) { m.route = p; m.eng?.line(p); },
      fit() { const p = m.rows.filter(r => r.lat != null).map(r => [r.lat, r.lon]); if (p.length && m.eng && el.clientWidth) m.eng.fit(p, m.pad); },
      me(p, go) { m.here = p; if (!m.eng) return; m.eng.layout(); if (go) m.eng.fit([p], m.pad); },
      start(e) { m.eng = e; e.line(m.route); e.layout(); m.fit(); opt.onEngine?.(!!e.google); },
      draw() { if (m.eng && !m.eng.google) return; m.eng?.stop(); el.replaceChildren(); m.start(Drawn(m)); },
      stop() { ro.disconnect(); live.delete(m); m.eng?.stop(); m.eng = null; m.dead = true; } };
    let size = ""; const ro = new ResizeObserver(() => { const n = el.clientWidth + "x" + el.clientHeight; if (n != size && el.clientWidth) { size = n; m.fit(); } }); ro.observe(el); live.add(m);
    if (failed) m.draw(); else load().then(G => { if (m.dead) return; failed ? m.draw() : m.start(Google(m, G)); }, () => m.dead || m.draw());
    return m;
  }

  // Google's ready-made frame, found by name, so it shows the exact spot. Free of charge.
  const embed = (mode, p, title) => failed ? "" : `<iframe class="gf" title="${esc(title || "Google map")}" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps/embed/v1/${mode}?key=${KEY}&amp;${Object.entries(p).filter(e => e[1]).map(([k, v]) => k + "=" + enc(v)).join("&amp;")}"></iframe>`;
  const still = (lat, lon, name) => `<div class="still" role="img" aria-label="Where ${esc(name)} is"><svg viewBox="${X(lon) - 300} ${Y(lat) - 200} 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${land}<circle cx="${X(lon)}" cy="${Y(lat)}" r="14"/><text x="${X(lon) + 24}" y="${Y(lat) + 9}">${esc(name)}</text></svg></div>`;
  return { make, embed, still, get google() { return !failed; } };
})();
