// One map, two engines: Google Maps when config.js has a working key, our own atlas map when it has none,
// when the key is refused, or without signal. Both show the same numbered pins.
const GMap = (() => {
  // Match the two-column layout, leaving short landscape phones in the stacked view.
  const split = matchMedia("(min-width:1001px), (min-width:740px) and (height > 500px)");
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
    // Keep a preview separate from the clickable groups. Even a hidden member
    // of a cluster can be indicated at its own coordinates without regrouping.
    const preview = document.createElement("div");
    preview.setAttribute("aria-hidden", "true");
    let points = [], highlighted = "";
    const highlight = (key, reposition = false, offsetX, offsetY) => {
      if (!reposition && highlighted === key) return;
      highlighted = key;
      const p = key && points.find(p => p.r.k === key);
      if (!p) { preview.remove(); return; }
      // During a zoom the canvas transform is applied after pin layout.
      // Use this frame's offsets and never pin a distant place to the edge.
      const bounds = m.el.getBoundingClientRect();
      if (offsetY == null) {
        const origin = box.getBoundingClientRect();
        offsetX = origin.left - bounds.left;
        offsetY = origin.top - bounds.top;
      }
      const x = p.x + offsetX, y = p.y + offsetY;
      const right = bounds.width - (m.pad.right > 300 ? m.pad.right - 100 : 0);
      const top = m.opt.page || m.opt.compactLabels && split.matches ? 0 : split.matches ? 55 : 110;
      if (x < 23 || x > right - 23 || y < top + 23 || y > bounds.height - 23) {
        preview.remove();
        return;
      }
      preview.className = `pin-preview z-${p.r.z || "none"}${x > right / 2 ? " left" : ""}`;
      preview.style.left = p.x + "px";
      preview.style.top = p.y + "px";
      preview.style.setProperty("--label-width", Math.max(80, Math.max(x, right - x) - 38) + "px");
      if (!reposition || !preview.isConnected) preview.innerHTML = `<i>${String(p.n).padStart(2, "0")}</i><span>${esc(p.r.s || p.r.t)}</span>`;
      if (!preview.isConnected) box.append(preview);
    };
    const locationPin = document.createElement("i");
    locationPin.className = "me";
    locationPin.title = "You are here";
    box.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; e.stopPropagation(); const g = groups[+b.dataset.g]; if (!g) return;
      const la = g.map(p => p.r.lat), lo = g.map(p => p.r.lon), span = Math.max(Math.max(...la) - Math.min(...la), Math.max(...lo) - Math.min(...lo));
      if (g[0].r.scene && m.audio) {
        const nearby = g.filter(p => p.r.scene);
        if (nearby.length > 1 && m.eng.closer(nearby.map(p => [p.r.lat, p.r.lon]))) return;
        const i = nearby.findIndex(p => p.r.k === m.audio?.sel);
        return m.audio?.jump(nearby[(i + 1) % nearby.length].r);
      }
      if (m.opt.pickDirect) return m.pick(g[0].r);
      if (g.length > 1 && span > .0003 && m.eng.closer(g.map(p => [p.r.lat, p.r.lon]))) return; if (g.length > 1 && m.opt.onGroup?.(g.map(p => p.r))) return;
      const i = g.findIndex(p => p.r.k == m.sel); m.pick(g[(i + 1) % g.length].r); });
    const layout = (proj, originX, zoom, originY) => {
      const selected = m.audio?.sel ?? m.sel;
      const edge = m.opt.compactLabels && m.el.clientWidth;
      // Local recommendations never affect the overview's numbering or fit.
      // Keep a margin around the viewport for smooth dragging between redraws.
      const P = m.rows.map((r, i) => ({ r, n: (r.article ?? i) + 1 })).filter(p => p.r.lat != null && !(zoom >= localZoom && p.r.cityOnly));
      if (m.audio) for (const r of m.audio.rows) P.push({ r, n: r.num });
      if (zoom >= localZoom && m.details.length && !m.cat) {
        const bounds = m.box();
        if (bounds) {
          const [s, w, n, e] = bounds, dy = n - s, dx = e - w;
          for (const r of m.details) {
            if (r.lat >= s - dy && r.lat <= n + dy && r.lon >= w - dx && r.lon <= e + dx) P.push({ r });
          }
        }
      }
      for (const p of P) [p.x, p.y] = proj(p.r.lat, p.r.lon);
      points = P;
      if (highlighted) highlight(highlighted, true, originX, originY);
      const fits = p => p.r.scene || !m.cat || !!p.r.cats?.includes(m.cat); P.sort((a, b) => (b.r.k == selected) - (a.r.k == selected) || Number(!!b.r.scene) - Number(!!a.r.scene) || fits(b) - fits(a)); groups = [];
      P.forEach(p => {
        const g = groups.find(([q]) => Math.hypot(q.x - p.x, q.y - p.y) < (q.r.layer && p.r.layer ? 45 : 35));
        if (!g) groups.push([p]);
        else if (fits(p) || !fits(g[0])) g.push(p);
      });
      const layers = groups.map(g => !g[0].r.scene && m.details.length && g.length > 1 && g[0].r.k !== selected
        ? ["do", "eat", "stay"].filter(key => g.some(p => p.r.layer === key)) : []);
      const taken = groups.map(([p], i) => layers[i].length > 1
        ? [p.x - 24, p.y - 26, p.x + 30, p.y + 21] : [p.x - 17, p.y - 20, p.x + 20, p.y + 17]);
      const names = groups.map((g, i) => { const p = g[0], on = p.r.k == selected;
        if (p.r.layer && g.length > 1 && !on) return null;
        const t = (p.r.scene && !on) || m.opt.quiet || (p.r.from || !fits(p)) && !on ? "" : on || g.length == 1 ? (p.r.s || p.r.t.replace(/ \(.*\)/, "")) : p.r.g ? p.r.g : `${(p.r.s || p.r.t.replace(/ \(.*\)/, ""))} +${g.length - 1}`; if (!t) return null;
        const w = width(t, "700 14px") + 6, main = m.cat && fits(p) ? m.cat : p.r.ic, more = edge || m.numbered || on || m.cat ? [] : [...new Set(g.flatMap(q => q.r.cats || []))].filter(c => c != main);
        if (more.length) for (const s of [1, -1]) { const v = Math.max(w, more.length * 18), b = s > 0 ? [p.x + 21, p.y - 14, p.x + 22 + v, p.y + 23] : [p.x - 21 - v, p.y - 14, p.x - 19, p.y + 23]; if (!taken.some((o, j) => j != i && hit(b, o))) { taken.push(b); return [t, s, more]; } }
        // Keep labels inside the narrow Guide map, even at the edge of a cluster.
        const x = p.x + originX;
        if (edge && (x < 0 || x > edge)) return null;
        // Leave the zoom and layer controls clear on the right.
        if (edge && on && p.r.scene) {
          const left = x - Math.max(34, (m.pad.left || 0) + 14), right = edge - x - 84;
          const room = Math.max(left, right);
          if (room < 82) return null;
          return [t, left > right ? -1 : 1, null, room];
        }
        const sides = edge && x + w + 30 > edge ? [-1, 1] : [1, -1];
        for (const s of sides) {
          if (edge && !on && (s < 0 ? x : edge - x) < w + 26) continue;
          const b = s > 0 ? [p.x + 21, p.y - 9, p.x + 22 + w, p.y + 11] : [p.x - 21 - w, p.y - 10, p.x - 19, p.y + 10]; if (on || !taken.some((o, j) => j != i && hit(b, o))) { taken.push(b); return [t, s]; } }
        // A nearby venue can block both sides of the city name.
        if (p.r.kind === "Place" && zoom >= localZoom && (!edge || Math.min(x, edge - x) > w / 2)) {
          const above = [p.x - w / 2, p.y - 51, p.x + w / 2, p.y - 30];
          if (!taken.some(o => hit(above, o))) { taken.push(above); return [t, 0]; }
        }
        return null;
      });
      // Keep the button and its icon alive as the camera moves. Only a change
      // of group, category or label needs new markup, even during a long zoom.
      const had = box.contains(document.activeElement), next = new Map();
      groups.forEach((g, i) => {
        const p = g[0], row = p.r, on = row.k == selected, many = g.length > 1 && !on, l = names[i];
        let pin = visible.get(row);
        if (!pin) {
          const button = document.createElement("button");
          button.type = "button";
          button.dataset.stop = row.k;
          pin = { button };
          box.append(button);
        }
        next.set(row, pin);
        const b = pin.button;
        b.style.left = p.x.toFixed(1) + "px";
        b.style.top = p.y.toFixed(1) + "px";
        if (b.dataset.g != i) b.dataset.g = i;
        const mixed = layers[i].length > 1;
        const local = mixed ? "mix" : row.layer;
        const cls = `pn${row.scene ? " audio-pin" : ""} z-${row.z || "none"}${local ? " local local-" + local : ""}${on ? " on" : many ? " many" : ""}${fits(p) || on ? "" : " dim"}${l?.[1] === 0 ? " above" : l && l[1] < 0 ? " lf" : ""}${l?.[2] ? " wk2" : ""}`;
        if (b.className !== cls) b.className = cls;
        const num = row.scene ? row.num : local ? (many ? g.length : 0) : m.numbered ? String(p.n).padStart(2, "0") : m.opt.num ? row.num : m.opt.quiet ? 0 : many && row.g ? g.length : p.n;
        const icon = row.scene ? null : mixed ? layers[i].join(" ") : row.layer || (m.numbered ? null : m.cat && fits(p) ? m.cat : row.ic);
        if (!b.firstChild || pin.num !== num || pin.icon !== icon) {
          b.firstChild?.remove();
          b.insertAdjacentHTML("afterbegin", mixed
            ? `<i>${layers[i].map(key => ico(key, "local-" + key)).join("")}<sup>${num}</sup></i>`
            : mark(num, icon));
          pin.num = num;
          pin.icon = icon;
        }
        const title = g.map(q => q.r.t).join(", ");
        const label = row.scene ? "Audio scene " + row.num + " · " + row.t : m.opt.pickDirect ? (row.num + " " + row.t) : local ? g.map(q => q.r.kind + " " + q.r.t).join(", ") : `${p.n} ${l ? l[0] : row.t}${g.length > 1 ? ", with " + g.slice(1).map(q => q.r.t).join(", ") : ""}`;
        if (b.title !== title) b.title = title;
        if (pin.label !== label) {
          b.setAttribute("aria-label", label);
          pin.label = label;
        }
        if (l?.[3]) b.style.setProperty("--label-room", Math.floor(l[3]) + "px");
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
    return { box, layout, highlight, hasPreview: () => !!highlighted };
  }

  // Switch from terrain to imagery once, then leave the layer choice to the reader.
  const localZoom = 11.5;
  const aerialZoom = zoom => zoom >= 9;
  const tileZoom = s => Math.log2(360 * MAP.k * s / 256);

  /* engine 1: Google */
  function Google(m, G) {
    const map = new G.Map(m.el, { center: { lat: 4.5, lng: -75 }, zoom: 6, minZoom: 4, gestureHandling: m.opt.page ? "cooperative" : "greedy", mapTypeControl: !m.opt.page, mapTypeId: "terrain", mapTypeControlOptions: { position: G.ControlPosition.LEFT_BOTTOM }, streetViewControl: true, fullscreenControl: !!m.opt.page, clickableIcons: true });
    if (m.opt.imagery) {
      let automatic = true, type = "terrain";
      map.addListener("maptypeid_changed", () => {
        if (map.getMapTypeId() !== type) automatic = false;
      });
      map.addListener("zoom_changed", () => {
        if (!automatic) return;
        type = aerialZoom(map.getZoom()) ? "hybrid" : "terrain";
        if (map.getMapTypeId() !== type) map.setMapTypeId(type);
      });
    }
    const P = pins(m), ov = new G.OverlayView; let line = [];
    ov.onAdd = () => { ov.getPanes().overlayMouseTarget.append(P.box); G.OverlayView.preventMapHitsAndGesturesFrom?.(P.box); };
    ov.draw = () => { const pr = ov.getProjection(); if (pr) P.layout((lat, lng) => { const q = pr.fromLatLngToDivPixel(new G.LatLng(lat, lng)); return [q.x, q.y]; }, m.opt.compactLabels ? P.box.getBoundingClientRect().left - m.el.getBoundingClientRect().left : 0, map.getZoom()); };
    ov.onRemove = () => P.box.remove(); ov.setMap(map);
    map.addListener("click", e => m.opt.onClick?.(e.latLng.lat(), e.latLng.lng()));
    const fit = (pts, pad, now, far) => { const b = new G.LatLngBounds; pts.forEach(([lat, lng]) => b.extend({ lat, lng })); const la = pts.map(p => p[0]), lo = pts.map(p => p[1]);
      if (Math.max(...la) - Math.min(...la) < .02 && Math.max(...lo) - Math.min(...lo) < .02) { map.setCenter(b.getCenter()); map.setZoom(far ? 9 : 13); } else map.fitBounds(b, pad); };
    map.addListener("idle", () => m.opt.onMove?.()); return { google: true, highlight: P.highlight, box: () => { const b = map.getBounds(); return b && [b.getSouthWest().lat(), b.getSouthWest().lng(), b.getNorthEast().lat(), b.getNorthEast().lng()]; }, layout: () => ov.draw(), fit, pan: (lat, lng) => { const b = map.getBounds?.(); if (!b || !b.contains({ lat, lng })) map.panTo({ lat, lng }); }, closer: pts => { if (map.getZoom() > 18) return false;
        if (map.getZoom() >= 13) {
          const bounds = new G.LatLngBounds();
          pts.forEach(([lat, lng]) => bounds.extend({ lat, lng }));
          map.setCenter(bounds.getCenter());
          map.setZoom(Math.min(19, map.getZoom() + 2));
        } else fit(pts, 90);
        return true; },
      line: legs => {
        line.forEach(l => l.setMap(null));
        line = strokes(legs).map(([kind, , , points]) => {
          const path = points.map(([x, y]) => ({ lat: MAP.latT - y / MAP.k, lng: MAP.lon0 + x / MAP.k }));
          const stroke = routeInk(kind, legs.length);
          const icons = stroke.dash ? [{ icon: { path: "M0,0 V" + stroke.dash[0], strokeColor: stroke.color, strokeWeight: stroke.width, strokeOpacity: stroke.opacity, scale: 1 }, repeat: stroke.dash[1] + "px" }] : [];
          return new G.Polyline({ map, path, clickable: false, strokeColor: stroke.color, strokeOpacity: icons.length ? 0 : stroke.opacity, strokeWeight: stroke.width, icons });
        });
      }, stop() { ov.setMap(null); line.forEach(l => l.setMap(null)); } };
  }

  /* engine 2: our own atlas map. Data: basemap.js and the two pictures in map/ */
  const X = lon => (lon - MAP.lon0) * MAP.k, Y = lat => (MAP.latT - lat) * MAP.k, U = { x0: X(-93), y0: Y(17), x1: X(-63), y1: Y(-8) }, O = { x0: X(-99.5), y0: Y(20.5), x1: X(-42.5), y1: Y(-12.5) }, B = { x0: X(-98.5), y0: Y(20), x1: X(-46), y1: Y(-12) }; // U: detailed relief, O: the wider map, B: how far you can move
  const run = a => { const o = []; let x = 0, y = 0; for (let i = 0; i < a.length; i += 2) o.push([(x += a[i]) / 20, (y += a[i + 1]) / 20]); return o; };
  const path = (L, shut) => { const p = new Path2D; L.forEach(a => { run(a).forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); if (shut) p.closePath(); }); return p; };
  let shapes; const geo = () => { if (shapes) return shapes; const land = path(BASE.land, 1), focus = path(BASE.focus, 1), rest = new Path2D(land); rest.addPath(focus);
    return shapes = { land, focus, rest, lake: path(BASE.lake, 1), urban: path(BASE.urban, 1), border: path(BASE.border), adm: path(BASE.adm), river: BASE.river.map(r => path(r[1])), road: BASE.road.map(r => path(r[1])) }; };
  const pics = {}, waiting = new Set();
  function img(name) {
    if (pics[name]) return pics[name];
    const entry = pics[name] = {};
    const image = new Image();
    image.onload = async () => {
      // Decode the relief once at native size. Otherwise the first city zoom
      // can synchronously decode the whole atlas at a higher resolution.
      try { entry.source = await createImageBitmap(image); }
      catch { entry.source = image; }
      clearTimeout(img.t);
      const ready = Object.values(pics).every(p => p.source);
      img.t = setTimeout(() => waiting.forEach(f => f()), ready ? 0 : 400);
    };
    image.src = `map/${name}.webp`;
    return entry;
  }
  // Plan the line from that day's stops, including the return to the hotel.
  // Reuse traced roads where available. New links are schematic, not directions.
  const legs = {}, journeys = {};
  const spots = Object.fromEntries(PLACES.map(p => [p.id, p]));
  const airports = { PEI: { lat: 4.81, lon: -75.74 } };
  const names = { BOG: "bogota", SMR: "santa-marta", BGA: "bucaramanga", CUE: "cuenca" };
  const pair = (a, b) => [a,b].sort().join("|");
  const paths = new Map();
  for (const [mode, from, to, points] of Object.values(BASE.route).flat()) {
    const a = names[from] || from, b = names[to] || to;
    if (a !== b) paths.set(pair(a,b), [mode,a,b,points]);
  }
  function hop(a, b, mode) {
    const known = paths.get(pair(a,b));
    if (known && (!mode || mode === known[0])) {
      const line = run(known[3]);
      return [known[0], a, b, known[1] === a ? line : line.reverse()];
    }
    const p = spots[a] || airports[a], q = spots[b] || airports[b];
    const x = X(p.lon), y = Y(p.lat), dx = X(q.lon) - x, dy = Y(q.lat) - y;
    const curve = mode === "f" ? .28 : 0;
    return [mode || "r", a, b, Array.from({length:25}, (_,j) => {
      const t = j / 24, k = curve * t * (1 - t);
      return [x + t * dx + k * dy, y + t * dy - k * dx];
    })];
  }
  function dayRoute(r, i) {
    const days = ROUTES[r].days;
    if (!days[i]) return { stops: [], line: [] };
    const cache = journeys[r] ||= [];
    if (cache[i]) return cache[i];
    const start = i ? DAY[r][i - 1][2] || days[i - 1][2].at(-1) : ROUTES[r].origin;
    const stops = [start, ...days[i][2], DAY[r][i][2]].filter(Boolean);
    const line = [], seen = new Set();
    function add(a, b, mode) {
      if (a === b || seen.has(pair(a,b))) return;
      seen.add(pair(a,b));
      line.push(hop(a,b,mode));
    }
    for (let j = 1; j < stops.length; j++) {
      const a = stops[j-1], b = stops[j];
      if (a === b) continue;
      const fly = j === 1 && /plane|fly|flight/i.test(days[i][4]);
      if (fly && b === "salento") {
        add(a,"PEI","f"); add("PEI",b,"r");
      } else if (fly && a === "salento") {
        add(a,"PEI","r"); add("PEI",b,"f");
      } else if (fly && /via Bogotá/.test(days[i][4])) {
        add(a,"bogota","f"); add("bogota",b,"f");
      } else add(a,b,fly ? "f" : undefined);
    }
    return cache[i] = { stops: [...new Set([...stops, ...line.flatMap(l => l.slice(1,3)).filter(id => spots[id])])], line };
  }
  function route(r) {
    if (legs[r]) return legs[r];
    const network = new Map();
    ROUTES[r].days.forEach((_,i) => {
      for (const l of dayRoute(r,i).line) network.set(pair(l[1],l[2]),l);
    });
    return legs[r] = [...network.values()];
  }
  function featureLine(path, axis) {
    const points = path.map(([lat, lon]) => [X(lon), Y(lat)]);
    const kind = axis ? "axis" : "street";
    return [[kind + "-halo", null, null, points], [kind, null, null, points]];
  }
  // A dotted sequence between known locations, never a turn-by-turn path.
  function stopLine(a, b, active) {
    if (a.lat === b.lat && a.lon === b.lon) return [];
    const points = [a, b].map(p => [X(p.lon), Y(p.lat)]);
    return [["stops-halo", null, null, points], [active ? "stops-active" : "stops", null, null, points]];
  }
  // Put the pale keyline underneath the entire journey, so intersections
  // stay legible on satellite imagery and on detailed street tiles.
  function strokes(legs) {
    const base = legs.filter(([kind]) => ["r", "f", "b"].includes(kind))
      .map(([kind, a, b, path]) => [kind + "-under", a, b, path]);
    return base.concat(legs);
  }
  // Dash length and spacing are in screen pixels at every zoom level.
  function routeInk(kind, count) {
    if (kind.endsWith("-under")) {
      const ink = routeInk(kind.slice(0, -6), count);
      return { ...ink, width: ink.width + 2.6, color: "#fffef8", opacity: count > 6 ? .56 : .88 };
    }
    if (kind.startsWith("stops")) {
      const halo = kind === "stops-halo", active = kind === "stops-active";
      return { color: halo ? "#fffdf3" : active ? "#a13817" : "#124f50",
        width: halo ? 6 : active ? 3.8 : 2.6, opacity: halo ? .87 : 1, dash: [1, 8] };
    }
    if (kind === "street" || kind === "axis" || kind === "street-halo" || kind === "axis-halo") {
      const halo = kind.endsWith("-halo");
      return { color: halo ? "#fffdf3" : "#096665", width: halo ? 8 : 4, opacity: halo ? .85 : 1,
        dash: kind.startsWith("axis") ? [7, 13] : null };
    }
    const road = kind === "r";
    return { color: "#0d5556", width: road ? 2.4 : 1.8, opacity: count > 6 ? (road ? .72 : .5) : .93,
      dash: road ? null : kind === "f" ? [5, 12] : [.5, 5] };
  }
  const WORDS = [["C O L O M B I A", -72, 2.7, 15, 0], ["E C U A D O R", -77.35, -1.55, 13, 0], ["VENEZUELA", -67.6, 8.3, 13, 1], ["PERU", -75.2, -4.7, 13, 1], ["BRAZIL", -67.2, -2.2, 13, 1], ["PANAMA", -80.6, 8.55, 11, 1], ["Caribbean Sea", -77.6, 13.2, 16, 2], ["Pacific Ocean", -81.6, 3.4, 16, 2], ["Galápagos Islands", -90.4, .75, 12, 2], ["COSTA RICA", -84.1, 10.1, 11, 1]];

  // Live tiles only. Keep failures and cached images separate by provider.
  const TILES = framed ? "" : typeof MAP_TILES == "string" ? MAP_TILES : "https://tile.openstreetmap.org/{z}/{x}/{y}.png", FROM = 5;
  const token = (() => {
    const re = /^pk\.[\w.-]+$/;
    const decode = s => { try { return atob(s.trim()); } catch { return ""; } };
    const list = typeof MAPBOX_TOKENS !== "undefined" && Array.isArray(MAPBOX_TOKENS)
      ? MAPBOX_TOKENS.map(t => typeof t === "string" ? decode(t) : "").filter(t => re.test(t))
      : [];
    if (list.length === 1) return list[0];
    if (list.length > 1) {
      // The token is part of the HTTP cache key. Keep URLs stable across
      // visits without copying a token into the guide's saved settings.
      const key = "guide.mapbox.slot";
      try {
        const slot = localStorage.getItem(key);
        if (slot !== null && /^\d+$/.test(slot) && +slot < list.length) return list[+slot];
        const chosen = Math.floor(Math.random() * list.length);
        localStorage.setItem(key, String(chosen));
        return list[chosen];
      } catch {
        return list[0];
      }
    }
    return typeof MAPBOX_TOKEN === "string" && re.test(MAPBOX_TOKEN.trim()) ? MAPBOX_TOKEN.trim() : "";
  })();
  const mapbox = token && typeof MAP_TILES !== "string" && TILES ? {
    url: `https://api.mapbox.com/styles/v1/mapbox/satellite-v9/tiles/512/{z}/{x}/{y}${window.devicePixelRatio > 1.4 ? "@2x" : ""}.webp?access_token=${enc(token)}`,
    bad: 0, retryAt: 0, cache: new Map
  } : null;
  // Share only the server's cooldown across tabs, never the token or tile URLs.
  const cooldownKey = "guide.mapbox.retryAt";
  if (mapbox) {
    try { mapbox.retryAt = Number(localStorage.getItem(cooldownKey)) || 0; } catch {}
    addEventListener("storage", event => {
      if (event.key === cooldownKey) mapbox.retryAt = Math.max(mapbox.retryAt, Number(event.newValue) || 0);
    });
  }
  const roads = { url: TILES, bad: 0 };
  const satellite = {
    url: "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2025_3857/default/g/{z}/{y}/{x}.jpg", bad: 0
  };
  // One queue across the page, the audio player and the historical comparison.
  // Cache hits paint immediately. Only the latest settled view can start downloads.
  const sq = new Map, batches = new Map;
  let loading = 0;
  function cancelTiles(m) {
    clearTimeout(m.tileTimer);
    batches.delete(m);
  }
  async function loadTile(image, source, url) {
    // An <img> alone cannot tell a 429 from a successful placeholder tile.
    if (source !== mapbox) {
      image.src = url;
      return;
    }
    try {
      // Reuse fresh disk entries across sessions. Leave expiry, revalidation
      // and eviction to the browser using the tile's own Cache-Control.
      const response = await fetch(url, { cache: "default" });
      if (!response.ok) {
        if (response.status === 429) {
          const after = response.headers.get("Retry-After");
          const now = Date.now();
          const until = /^\d+$/.test(after) ? now + Number(after) * 1000 : Date.parse(after);
          source.retryAt = Math.max(source.retryAt, now + 60000, Number.isFinite(until) ? until : 0);
          try { localStorage.setItem(cooldownKey, String(source.retryAt)); } catch {}
        }
        throw new Error("Tile unavailable");
      }
      image.src = URL.createObjectURL(await response.blob());
    } catch {
      image.dispatchEvent(new Event("error"));
    }
  }
  function pump() {
    if (document.hidden || navigator.onLine === false) return;
    for (const [m, batch] of batches) {
      const { source, jobs } = batch;
      if (!visible(m) || source.retryAt > Date.now() || source.bad >= (source === roads ? 6 : 3)) {
        batches.delete(m);
        continue;
      }
      while (jobs.length && loading < 4) {
        const { key, z, x, y } = jobs.shift();
        const cache = source.cache || sq;
        // A second view may already be loading this exact tile.
        if (cache.has(key)) continue;
        const image = new Image();
        image.decoding = "async";
        cache.set(key, image);
        loading++;
        image.onload = image.onerror = event => {
          loading--;
          if (source === mapbox && image.src.startsWith("blob:")) URL.revokeObjectURL(image.src);
          image.onload = image.onerror = null;
          if (event.type === "load") {
            image.ok = true;
            source.bad = 0;
          } else if (source === mapbox) {
            cache.delete(key);
            source.retryAt = Math.max(source.retryAt, Date.now() + 60000);
          } else {
            image.bad = true;
            source.bad++;
          }
          for (const view of live) {
            if (view.tileKeys?.has(key)) view.eng.refreshTiles();
          }
          pump();
        };
        loadTile(image, source, source.url.replace("{z}", z).replace("{x}", x).replace("{y}", y));
      }
      if (!jobs.length) batches.delete(m);
      if (loading >= 4) break;
    }
  }
  function visible(m) {
    if (document.hidden || !m.inView || m.dead || !m.el.isConnected) return false;
    const modal = document.querySelector("dialog:modal");
    if (modal && !modal.contains(m.el)) return false;
    const rect = m.el.getBoundingClientRect();
    return rect.width && rect.height && rect.right > 0 && rect.bottom > 0 &&
      rect.left < innerWidth && rect.top < innerHeight && getComputedStyle(m.el).visibility === "visible";
  }
  const resumeMaps = () => live.forEach(m => m.eng?.visibility?.());
  addEventListener("visibilitychange", resumeMaps);
  addEventListener("pageshow", resumeMaps);
  addEventListener("close", e => { if (e.target.tagName === "DIALOG") resumeMaps(); }, true);
  addEventListener("online", () => {
    roads.bad = satellite.bad = 0;
    sq.forEach((t, k) => t.bad && sq.delete(k));
    resumeMaps();
  });
  function trim(cache, limit) {
    if (cache.size <= limit) return;
    const views = [...live];
    for (const [key, image] of cache) {
      if (!image.ok && !image.bad) continue;
      if (views.some(m => m.tileKeys?.has(key))) continue;
      cache.delete(key);
      if (cache.size <= limit) break;
    }
  }
  const streets = s => !!TILES && s > FROM && roads.bad < 6;
  const latOf = (y, n) => Math.atan(Math.sinh(Math.PI * (1 - 2 * y / n))) * 180 / Math.PI, rowOf = (lat, n) => { const f = lat * Math.PI / 180; return (1 - Math.asinh(Math.tan(f)) / Math.PI) / 2 * n; };
  function squares(c, W, H, s, tx, ty, source, view, density) {
    // Shared tile edges must hit a whole canvas pixel at every pixel density.
    const snap = x => Math.round(x * density) / density;
    // 512 px tiles cover the same area as four 256 px tiles one level higher.
    // Mapbox supplies high-DPI pixels via @2x. EOX stops gaining detail at z14.
    const offset = source === mapbox ? -1 : window.devicePixelRatio > 1.4 ? .45 : 0;
    const top = Math.max(6, Math.min(source === satellite ? 14 : 19, Math.round(tileZoom(s) + offset))); let all = 0, got = 0;
    for (const z of [top - 3, top - 2, top - 1, top]) { const n = 2 ** z, col = px => ((px - tx) / s / MAP.k + MAP.lon0 + 180) / 360 * n, row = py => rowOf(MAP.latT - (py - ty) / s / MAP.k, n), px = x => snap(X(x / n * 360 - 180) * s + tx), py = y => snap(Y(latOf(y, n)) * s + ty);
      const cache = source.cache || sq;
      for (let y = Math.floor(row(0)); y <= Math.floor(row(H)); y++) for (let x = Math.floor(col(0)); x <= Math.floor(col(W)); x++) {
        const key = (source === roads ? "road" : source === mapbox ? "mb" : "sat") + "/" + z + "/" + x + "/" + y;
        const t = cache.get(key);
        const a = px(x), b = py(y), right = px(x + 1), bottom = py(y + 1);
        // The extra canvas border smooths pans. Never fetch tiles just for it.
        const margin = view.margin;
        if (z === top && right > margin && bottom > margin && a < W - margin && b < H - margin) {
          all++;
          view.keys.add(key);
          if (t) {
            cache.delete(key);
            cache.set(key, t);
            if (t.ok) got++;
          } else view.jobs.push({ key, z, x, y });
        }
        if (t?.ok) c.drawImage(t, a, b, right - a, bottom - b);
      }
    }
    return got / all;
  }

  // Small marks from the jacket, drawn in open water at regional scales.
  const waves = new Path2D("M0 0q7 1 11-5 5 7 12 4 5 0 8-5 4 6 11 5m6 1q7 1 11-5 5 7 12 4 5 0 8-5 4 6 11 5M24 13q7 1 11-5 5 7 12 4 5 0 8-5 4 6 11 5");
  const boat = new Path2D("M-37-4l73-1-14 11-43 1ZM-2-68V-4m1-64 18 4-18 4");
  const sails = new Path2D("M-9-56Q-4-26-8-13l-28 1q17-13 27-44ZM5-52q22 16 23 39l-23 1Z");
  function paint(c, W, H, s, tx, ty, o = {}) {
    const G = geo(), px = 1 / s, land = img("land"), sea = img("sea"), outer = img("wide"), at = (x, y) => [x * s + tx, y * s + ty], z = Math.log2(s);
    c.save(); c.fillStyle = "#a8ccca"; c.fillRect(0, 0, W, H); c.imageSmoothingQuality = "high"; c.translate(tx, ty); c.scale(s, s); c.lineJoin = c.lineCap = "round";
    if (sea.source) c.drawImage(sea.source, O.x0, O.y0, O.x1 - O.x0, O.y1 - O.y0);
    // A restrained sea wash retains the underlying bathymetry.
    c.fillStyle = "rgba(120,187,172,.39)";
    c.fillRect(-tx / s, -ty / s, W / s, H / s);
    c.strokeStyle = "rgba(255,249,230,.75)"; c.lineWidth = 7 * px; c.stroke(G.land);
    c.save(); c.clip(G.land, "evenodd"); c.fillStyle = "#c6d4c4"; c.fillRect(O.x0, O.y0, O.x1 - O.x0, O.y1 - O.y0); if (outer.source) c.drawImage(outer.source, O.x0, O.y0, O.x1 - O.x0, O.y1 - O.y0); if (land.source) c.drawImage(land.source, U.x0, U.y0, U.x1 - U.x0, U.y1 - U.y0); c.restore();
    if (z > 2.2) { c.fillStyle = `rgba(243,243,235,${Math.min(.5, (z - 2.2) * .3)})`; c.fill(G.land, "evenodd"); }
    c.fillStyle = "rgba(255,248,221,.23)"; c.fill(G.land, "evenodd");
    c.fillStyle = "rgba(252,249,235,.69)"; c.fill(G.rest, "evenodd");
    c.strokeStyle = "rgba(22,99,97,.76)"; c.lineWidth = .9 * px; c.stroke(G.land);
    if (s > 60 && !o.streets) { c.fillStyle = "rgba(244,245,241,.72)"; c.fillRect(-tx / s, -ty / s, W / s, H / s); } else if (s > 1.1) { c.fillStyle = `rgba(122,104,92,${Math.min(.34, .12 + z * .07)})`; c.fill(G.urban, "evenodd"); }
    c.strokeStyle = "#79aeb0"; [[.9, 0], [.7, 1.2], [.6, 2.4]].forEach(([w, from], i) => { if (z >= from - .6) { c.lineWidth = Math.min(w * (1 + Math.max(0, z) * .45), 2.6) * px; c.stroke(G.river[i]); } });
    c.fillStyle = "#a8ccca"; c.fill(G.lake, "evenodd"); c.strokeStyle = "rgba(74,112,134,.6)"; c.lineWidth = .7 * px; c.stroke(G.lake);
    if (s > 1.5) { c.setLineDash([3 * px, 3 * px]); c.strokeStyle = "rgba(90,84,74,.38)"; c.lineWidth = .8 * px; c.stroke(G.adm); c.setLineDash([]); }
    [[2, 1.9, "#fff", "#cfc4b2", 2.2, 1.1], [1, 1, "#fff", "#c9ae86", 2.8, 1.5], [0, -.4, "#fff", "#c98f45", 3.4, 1.8]].forEach(([i, from, a, b, w, v]) => { if (z < from || s > 90) return; const f = Math.min(1.5, .72 + Math.max(0, z) * .16); c.strokeStyle = a; c.globalAlpha = .85; c.lineWidth = w * f * px; c.stroke(G.road[i]); c.globalAlpha = 1; c.strokeStyle = b; c.lineWidth = v * f * px; c.stroke(G.road[i]); });
    const street = o.streets && (c.save(), c.setTransform(o.D, 0, 0, o.D, 0, 0), squares(c, W, H, s, tx, ty, o.streets, o.view, o.D)); if (o.streets) c.restore();
    if (!street && !o.small && s < 2) {
      // Four-degree graticule, fixed to the geography as the map moves.
      c.beginPath();
      for (let lon = -96; lon < -42; lon += 4) {
        c.moveTo(X(lon), O.y0); c.lineTo(X(lon), O.y1);
      }
      for (let lat = -12; lat <= 20; lat += 4) {
        c.moveTo(O.x0, Y(lat)); c.lineTo(O.x1, Y(lat));
      }
      c.lineWidth = px;
      c.strokeStyle = "rgba(27,95,88,.12)";
      c.stroke();
      if (s > .42) {
        c.save();
        c.translate(X(-82.4), Y(4.65));
        c.scale(.83, .83);
        c.strokeStyle = c.fillStyle = "#176668";
        c.globalAlpha = .68;
        c.lineWidth = 2.4;
        c.stroke(boat);
        c.fill(sails);
        c.translate(-46, 20);
        c.stroke(waves);
        c.restore();
      }
    }
    if (!street) { c.strokeStyle = "rgba(37,94,83,.10)"; c.lineWidth = 6 * px; c.stroke(G.border); c.strokeStyle = "#517d71"; c.lineWidth = 1.3 * px; c.setLineDash([7 * px, 3 * px, 1.5 * px, 3 * px]); c.stroke(G.border); c.setLineDash([]); }
    c.restore();
    if (street > .3) return;
    /* names */
    const used = (o.boxes || []).slice(), free = b => !used.some(u => hit(u, b)) && used.push(b);
    const text = (t, x, y, f, col, halo) => { c.font = f; if (halo) { c.strokeStyle = halo; c.lineWidth = 3.2; c.lineJoin = "round"; c.strokeText(t, x, y); } c.fillStyle = col; c.fillText(t, x, y); };
    c.textBaseline = "middle";
    if (!o.small) WORDS.forEach(([t, lo, la, size, k]) => { const [x, y] = at(X(lo), Y(la)); if (x < -80 || y < -20 || x > W + 80 || y > H + 20 || s > 6 || (size < 13 && s < .8)) return; const q = size * Math.min(1.35, Math.max(.82, .9 + z * .14)), f = (k == 2 ? "italic 500 " : "600 ") + q.toFixed(1) + "px " + FONT; c.font = f; const w = c.measureText(t).width; if (free([x - w / 2, y - q / 2, x + w / 2, y + q / 2])) text(t, x - w / 2, y, f, k == 2 ? "#2c676b" : k ? "rgba(70,66,60,.62)" : "rgba(15,76,71,.87)", k == 2 ? "" : "rgba(255,255,255,.55)"); });
    const top = z < .1 ? 3 : z < .9 ? 4 : z < 1.5 ? 6 : z < 2.3 ? 7 : 12;
    BASE.town.forEach(([t, X0, Y0, rk, cap]) => { if (rk > top || (o.skip || []).includes(t)) return; const [x, y] = at(X0, Y0); if (x < -60 || y < -10 || x > W + 60 || y > H + 10) return; const big = rk <= 3, f = `${big ? 600 : 500} ${big ? 13.5 : 12.5}px ${FONT}`; c.font = f; const w = c.measureText(t).width, r = cap ? 3.4 : big ? 2.8 : 2.2; if (used.some(u => hit(u, [x - 5, y - 5, x + 5, y + 5]))) return;
      const R = [x + 6, y - 8, x + 9 + w, y + 8], Lf = [x - 9 - w, y - 8, x - 6, y + 8], side = free(R) ? 1 : free(Lf) ? -1 : 0; if (!side) return; c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = cap ? "#2b2722" : "#fff"; c.fill(); c.lineWidth = 1.3; c.strokeStyle = "#2b2722"; c.stroke(); text(t, side > 0 ? x + 7 : x - 7 - w, y, f, "#35302a", "rgba(255,255,255,.86)"); });
    if (z > 1.1 && s < 60) BASE.peak.forEach(([t, X0, Y0]) => { const [x, y] = at(X0, Y0), f = `italic 500 12px ${FONT}`; c.font = f; const w = c.measureText(t).width; if (x < 0 || y < 0 || x > W || y > H || !free([x - 5, y - 6, x + 9 + w, y + 7])) return; c.beginPath(); c.moveTo(x, y - 5); c.lineTo(x + 5, y + 4); c.lineTo(x - 5, y + 4); c.closePath(); c.fillStyle = "#7a5a3c"; c.fill(); text(t, x + 7, y, f, "#6b4d31", "rgba(255,255,255,.86)"); });
  }

  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  function Drawn(m) {
    const MAX = mapbox && m.opt.imagery ? 6400 : TILES ? 3200 : 1200;
    const P = pins(m); m.el.innerHTML = `<div class="dm"><canvas aria-hidden="true"></canvas></div><div class="zm"><button type="button" data-z="1.7" aria-label="Zoom in">+</button><button type="button" data-z=".588" aria-label="Zoom out">−</button>${m.opt.page ? `<button type="button" data-full aria-label="Full screen map" title="Full screen map">${ico("full")}</button>` : ""}${m.opt.locate && !framed ? `<button type="button" data-loc aria-label="Show my position" title="Show my position">${ico("near")}</button>` : ""}</div><div class="sb" aria-hidden="true"><i></i><span></span></div><p class="osm" hidden>© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a></p>${m.opt.street ? `<p class="osm nost" hidden>${framed ? "Map detail available on the live site." : "Map detail unavailable"}${m.opt.gq ? ` <a href="https://www.google.com/maps/search/?api=1&amp;query=${enc(m.opt.gq)}" target="_blank" rel="noopener">Google Maps</a>` : ""}</p>` : ""}`;
    const el = m.el.querySelector(".dm"), cv = el.querySelector("canvas"), c = cv.getContext("2d"), bar = m.el.querySelector(".sb"), osm = m.el.querySelector(".osm"); el.append(P.box); let flying = false;
    let preferSatellite = true;
    const layers = document.createElement("button");
    layers.type = "button";
    layers.hidden = true;
    layers.innerHTML = ico("map", "to-streets") + ico("satellite", "to-satellite");
    const streetCredit = osm.innerHTML;
    const mapboxCredit = `<a href="https://www.mapbox.com/" target="_blank" rel="noopener"><img src="map/mapbox.svg" width="65" height="16" alt="Mapbox"></a>
      <button type="button" aria-label="Map attribution" aria-expanded="false"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="5.5" r="1.4" fill="currentColor"/><path d="M8 9h2v6m-2 0h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
      <span><a href="https://www.mapbox.com/about/maps" target="_blank" rel="noopener">© Mapbox</a>
      <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>
      <a href="https://www.maxar.com/" target="_blank" rel="noopener">© Maxar</a>
      <a data-feedback target="_blank" rel="noopener">Improve this map</a></span>`;
    let credited = null;
    const imageCredit = `<a href="https://cloudless.eox.at/" target="_blank" rel="noopener">EOxCloudless</a> © <a href="https://maps.eox.at/" target="_blank" rel="noopener">EOX</a> · <span title="Contains modified Copernicus Sentinel data 2025">Sentinel-2 2025</span> · <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA</a>`;
    if (m.opt.imagery && TILES && typeof MAP_TILES !== "string") {
      // Let the scale and credits share one corner without overlapping.
      const key = document.createElement("div");
      key.className = "map-key";
      m.el.append(key);
      key.append(bar, osm);
      const closeCredits = () => osm.querySelector("button")?.setAttribute("aria-expanded", "false");
      osm.onclick = e => {
        const toggle = e.target.closest("button");
        if (toggle) toggle.setAttribute("aria-expanded", toggle.getAttribute("aria-expanded") !== "true");
      };
      osm.onkeydown = e => {
        const toggle = osm.querySelector('button[aria-expanded="true"]');
        if (e.key === "Escape" && toggle) {
          e.stopPropagation();
          closeCredits();
          toggle.focus();
        }
      };
      osm.onfocusout = e => { if (!osm.contains(e.relatedTarget)) closeCredits(); };
      el.addEventListener("pointerdown", closeCredits);
      m.el.querySelector(".zm").prepend(layers);
      layers.onclick = e => {
        e.stopPropagation();
        preferSatellite = !preferSatellite;
        draw();
      };
    }
    function source() {
      const z = tileZoom(s);
      const detailed = mapbox && z >= localZoom && Date.now() >= mapbox.retryAt;
      const available = layers.isConnected && aerialZoom(z) && (detailed || satellite.bad < 3);
      const aerial = available && preferSatellite;
      const tiles = aerial ? (detailed ? mapbox : satellite) : streets(s) ? roads : null;
      layers.hidden = !available;
      layers.title = aerial ? "Show streets" : "Show satellite imagery";
      layers.setAttribute("aria-label", "Satellite imagery");
      layers.setAttribute("aria-pressed", aerial);
      if (credited !== tiles) {
        credited = tiles;
        osm.classList.toggle("imagery", aerial);
        osm.classList.toggle("mb-credit", aerial && detailed);
        osm.innerHTML = aerial ? (detailed ? mapboxCredit : imageCredit) : streetCredit;
      }
      if (aerial && detailed) {
        const [w, h] = size();
        const lon = MAP.lon0 + (w / 2 - tx) / (s * MAP.k), lat = MAP.latT - (h / 2 - ty) / (s * MAP.k);
        osm.querySelector("[data-feedback]").href = `https://apps.mapbox.com/feedback/#/${lon.toFixed(5)}/${lat.toFixed(5)}/${z.toFixed(2)}`;
      }
      return tiles;
    }
    // Routes move with the pins. Changing one does not repaint the terrain.
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const layer = document.createElementNS(svg.namespaceURI, "g");
    svg.setAttribute("class", "journey-lines");
    svg.setAttribute("aria-hidden", "true");
    svg.append(layer);
    P.box.before(svg);
    const line = legs => {
      layer.replaceChildren(...strokes(legs).map(([kind, , , points]) => {
        const path = document.createElementNS(svg.namespaceURI, "path");
        const ink = routeInk(kind, legs.length);
        path.setAttribute("d", "M" + points.join("L"));
        path.setAttribute("vector-effect", "non-scaling-stroke");
        path.setAttribute("stroke", ink.color);
        path.setAttribute("stroke-width", ink.width);
        path.setAttribute("stroke-opacity", ink.opacity);
        if (ink.dash) path.setAttribute("stroke-dasharray", [ink.dash[0], ink.dash[1] - ink.dash[0]].join(" "));
        return path;
      }));
    };
    let s = 1, tx = 0, ty = 0, r = null, boxes = [], late, raf = 0; const D = m.opt.dpr || Math.min(2, window.devicePixelRatio || 1);
    const size = () => [el.clientWidth || 1, el.clientHeight || 1], low = () => !m.opt.page && !split.matches, slack = () => low() ? 150 : 0, side = () => low() ? Math.max(0, el.clientWidth - 420) * .7 : !m.opt.page && m.sel && el.clientWidth >= 440 && m.pad.right > 300 ? m.pad.right - 60 : 0, least = () => { const [W, H] = size(); return Math.max((W - side()) / (B.x1 - B.x0), (H - slack()) / (B.y1 - B.y0)) * 1.002; };
    const hold = v => { const [W, H] = size(); v.s = Math.min(MAX, Math.max(least(), v.s)); v.tx = Math.min(-B.x0 * v.s, Math.max(W - side() - B.x1 * v.s, v.tx)); v.ty = Math.min(-B.y0 * v.s + slack(), Math.max(H - B.y1 * v.s, v.ty)); return v; };
    const place = () => { if (r) { const k = s / r.s; cv.style.transform = `translate(${tx - (r.m + r.tx) * k}px,${ty - (r.m + r.ty) * k}px) scale(${k})`; } P.box.style.transform = `translate(${tx}px,${ty}px)`; layer.setAttribute("transform", `translate(${tx} ${ty}) scale(${s})`); m.opt.onTransform?.(); };
    const pinsAt = () => { boxes = P.layout((lat, lon) => [X(lon) * s, Y(lat) * s], tx, tileZoom(s), ty); };
    let up1 = false; const first = () => { up1 = true; Object.keys(wide).forEach(k => delete wide[k]); if (m.eng) { pinsAt(); draw(); } }; ["land", "sea", "wide"].forEach(img); const loaded = () => ["land", "sea", "wide"].every(n => pics[n].source); up1 = loaded(); setTimeout(() => up1 || first(), 1200);
    let refresh;
    const draw = (request = true) => {
      if (request) {
        clearTimeout(late);
        cancelTiles(m);
      }
      if (!visible(m)) return;
      if (!up1) { r = { s, tx, ty, m: 0 }; place(); return; }
      const [W, H] = size(), previous = credited, tiles = source();
      const M = Math.round(Math.min(W, H) * (tiles ? .16 : .3)), w = W + 2 * M, h = H + 2 * M;
      if (cv.width !== Math.round(w * D) || cv.height !== Math.round(h * D)) {
        cv.width = Math.round(w * D);
        cv.height = Math.round(h * D);
        cv.style.width = w + "px";
        cv.style.height = h + "px";
      }
      const view = { margin: M, keys: new Set(), jobs: [], source: tiles };
      r = { s, tx, ty, m: M }; c.setTransform(D, 0, 0, D, 0, 0); paint(c, w, h, s, tx + M, ty + M, { streets: tiles, view, D, boxes: boxes.map(b => [b[0] + tx + M, b[1] + ty + M, b[2] + tx + M, b[3] + ty + M]), skip: m.rows.map(q => q.t) }); place();
      m.tileKeys = view.keys;
      if (tiles) trim(tiles.cache || sq, tiles === mapbox ? 32 : 420);
      // A repaint for newly arrived tiles should not restart the batch.
      if (!request && tiles !== previous) cancelTiles(m);
      if ((request || tiles !== previous) && !flying && (!on.size || !moved) && view.jobs.length) {
        m.tileTimer = setTimeout(() => {
          batches.set(m, view);
          pump();
        }, 140);
      }
      const km = 111.3 / MAP.k / s, step = [.02, .05, .1, .2, .5, 1, 2, 5, 10, 20, 50, 100, 200, 500].filter(v => v / km < 110).at(-1) || 1; bar.firstChild.style.width = step / km + "px"; bar.lastChild.textContent = step < 1 ? step * 1000 + " m" : step + " km"; const no = m.el.querySelector(".nost"); osm.hidden = !tiles; if (no) no.hidden = !!tiles; bar.classList.toggle("up", !!tiles || !!no); if (request && !flying) m.opt.onMove?.(); };
    let drew = 0; const bare = () => { const [W, H] = size(), k = s / r.s, x = tx - (r.m + r.tx) * k, y = ty - (r.m + r.ty) * k; return x > 0 || y > 0 || x + (W + 2 * r.m) * k < W || y + (H + 2 * r.m) * k < H || k > 2.2; };
    const soonDraw = (t = 110) => { clearTimeout(late); late = setTimeout(draw, t); };
    const jump = v => { cancelAnimationFrame(raf); flying = false; hold(v); s = v.s; tx = v.tx; ty = v.ty; pinsAt(); draw(); };
    const fly = v => { cancelTiles(m); hold(v); cancelAnimationFrame(raf); if (!r || calm() || !visible(m)) return jump(v); const [W, H] = size(), a = { s, x: (W / 2 - tx) / s, y: (H / 2 - ty) / s }, b = { s: v.s, x: (W / 2 - v.tx) / v.s, y: (H / 2 - v.ty) / v.s }, t0 = performance.now(), T = 520;
      if (Math.abs(a.s / b.s - 1) < .002 && Math.hypot(a.x - b.x, a.y - b.y) * s < 1) return jump(v);
      flying = true; if (v.s < s * .99) { const o = [s, tx, ty]; s = v.s; tx = v.tx; ty = v.ty; pinsAt(); draw(); [s, tx, ty] = o; }
      const tick = n => { const t = Math.min(1, (n - t0) / T), e = 1 - (1 - t) ** 3; s = a.s * (b.s / a.s) ** e; const q = Math.abs(b.s - a.s) < 1e-6 ? e : (1 / a.s - 1 / s) / (1 / a.s - 1 / b.s), x = a.x + (b.x - a.x) * q, y = a.y + (b.y - a.y) * q; tx = W / 2 - x * s; ty = H / 2 - y * s; pinsAt(); place(); if (t < 1 && n - drew > 70 && bare()) { drew = n; draw(); } if (t < 1) raf = requestAnimationFrame(tick); else jump(v); }; raf = requestAnimationFrame(tick); };
    const about = (f, x, y) => { const n = Math.min(MAX, Math.max(least(), s * f)); f = n / s; return { s: n, tx: x - (x - tx) * f, ty: y - (y - ty) * f }; };
    const zoom = (f, x, y) => {
      cancelTiles(m);
      flying = false;
      cancelAnimationFrame(raf);
      const v = hold(about(f, x, y));
      s = v.s; tx = v.tx; ty = v.ty;
      pinsAt();
      place();
      // Reuse the scaled canvas during a pinch or wheel burst. Request the
      // final satellite level when the gesture settles instead of every step.
      if (f >= 1 && mapbox && m.opt.imagery && preferSatellite && tileZoom(s) >= localZoom) soonDraw();
      else if (!r || bare()) draw();
      else soonDraw();
    };
    const shift = (dx, dy) => { cancelTiles(m); const v = hold({ s, tx: tx + dx, ty: ty + dy }); tx = v.tx; ty = v.ty; if (P.hasPreview() || m.details.length && tileZoom(s) >= localZoom) pinsAt(); place(); if (r && Math.max(Math.abs(tx - r.tx), Math.abs(ty - r.ty)) > r.m * .85) draw(); };
    const view = (pts, pad = 40, far, deep = m.opt.street) => { const p = typeof pad == "number" ? { top: pad, right: pad, bottom: pad, left: pad } : pad, [W, H] = size(), xs = pts.map(q => X(q[1])), ys = pts.map(q => Y(q[0])), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), w = Math.max(60, W - p.left - p.right), h = Math.max(60, H - p.top - p.bottom);
      const n = deep && !streets(99) && pts.length < 2 ? 8 : deep ? Math.min(m.opt.fitLimit ?? 700, w / Math.max(x1 - x0, .08), h / Math.max(y1 - y0, .08)) : x1 - x0 < 1 && y1 - y0 < 1 ? (far ? 3 : 4.5) : Math.min(far ? 3.2 : 9, Math.min(w / Math.max(x1 - x0, 1), h / Math.max(y1 - y0, 1)));
      // On a tall Guide map the terrain can run out before all outlying islands fit.
      // Keep the main cluster in view when the minimum zoom forces a crop.
      if (m.opt.compactLabels && n < least() && w < (x1 - x0) * least()) {
        const scale = least();
        const mid = xs.sort((a, b) => a - b)[xs.length >> 1];
        const center = Math.max(x0 + w / scale / 2, Math.min(mid, x1 - w / scale / 2));
        return { s: scale, tx: p.left + w / 2 - center * scale, ty: p.top + h / 2 - (y0 + y1) / 2 * scale };
      }
      return { s: n, tx: p.left + w / 2 - (x0 + x1) / 2 * n, ty: p.top + h / 2 - (y0 + y1) / 2 * n }; };
    const on = new Map; let moved = 0;
    const down = e => { if (e.target.closest("button")) return; flying = false; cancelAnimationFrame(raf); on.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; el.setPointerCapture(e.pointerId); };
    const move = e => { const o = on.get(e.pointerId); if (!o) return; const n = [e.clientX, e.clientY];
      if (on.size == 2) { const q = [...on].find(([i]) => i != e.pointerId)[1], b = el.getBoundingClientRect(), d = Math.hypot(o[0] - q[0], o[1] - q[1]); if (d > 5) zoom(Math.hypot(n[0] - q[0], n[1] - q[1]) / d, (n[0] + q[0]) / 2 - b.left, (n[1] + q[1]) / 2 - b.top); moved = 99; }
      else { moved += Math.abs(n[0] - o[0]) + Math.abs(n[1] - o[1]); shift(n[0] - o[0], n[1] - o[1]); } on.set(e.pointerId, n); };
    const up = e => { if (!on.delete(e.pointerId)) return; if (moved > 6 || e.type != "pointerup") return soonDraw(60); if (moved || !r) soonDraw(60); const b = el.getBoundingClientRect(); m.opt.onClick?.(MAP.latT - (e.clientY - b.top - ty) / s / MAP.k, MAP.lon0 + (e.clientX - b.left - tx) / s / MAP.k); };
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    el.addEventListener("dblclick", e => { if (e.target.closest("button")) return; const b = el.getBoundingClientRect(); fly(about(2, e.clientX - b.left, e.clientY - b.top)); });
    el.style.touchAction = m.opt.page && !m.full ? "pan-y" : "none"; el.addEventListener("wheel", e => { if (m.opt.page && !m.opt.wheel && !m.full && !e.ctrlKey) return; e.preventDefault(); const b = el.getBoundingClientRect(); zoom(Math.exp(-Math.max(-120, Math.min(120, e.deltaY)) / 320), e.clientX - b.left, e.clientY - b.top); }, { passive: false });
    m.el.querySelector(".zm").onclick = e => { const b = e.target.closest("button"); if (!b) return; if ("full" in b.dataset) return m.big(); if ("loc" in b.dataset) return m.opt.locate().then(p => m.me(p, 1), t => { b.title = t; b.classList.add("no"); }); const [W, H] = size(), p = m.pad;
      // Use the same centre as fit() so repeated taps don't push a city off-screen.
      const padded = typeof p === "object" && m.details.length;
      fly(about(+b.dataset.z, padded ? (W + p.left - p.right) / 2 : W / 2, padded ? (H + p.top - p.bottom) / 2 : H / 2)); };
    waiting.add(first);
    const visibility = () => {
      if (visible(m)) draw();
      else {
        cancelTiles(m);
        m.tileKeys = null;
      }
    };
    m.inView = typeof IntersectionObserver === "undefined";
    const viewport = m.inView ? null : new IntersectionObserver(entries => {
      m.inView = entries.at(-1).isIntersecting;
      visibility();
    });
    viewport?.observe(m.el);
    return { visibility, refreshTiles() {
        if (refresh) return;
        refresh = setTimeout(() => {
          refresh = 0;
          if (!flying && (!on.size || !moved) && m.eng) draw(false);
        }, 60);
      }, highlight: P.highlight, refreshPins: pinsAt, resizeHeight(delta) {
        jump({ s, tx, ty: ty + delta / 2 });
      }, touch: v => { el.style.touchAction = v; }, box: () => { const [W, H] = size(); return [MAP.latT - (H - ty) / s / MAP.k, MAP.lon0 - tx / s / MAP.k, MAP.latT + ty / s / MAP.k, MAP.lon0 + (W - tx) / s / MAP.k]; }, layout: () => { pinsAt(); draw(); }, fit(pts, pad, now, far, deep) {
        const target = view(pts, pad, far, deep);
        if (now || !r) jump(target);
        else fly(target);
      }, closer: pts => { if (s > MAX * .96) return false; const pad = m.details.length ? m.pad : 110;
        const v = view(pts, pad, 0, 1);
        if (v.s <= s * 1.1) {
          const [W, H] = size(), n = Math.min(MAX, s * 2.2);
          const cx = typeof pad === "number" ? W / 2 : (W + pad.left - pad.right) / 2;
          const cy = typeof pad === "number" ? H / 2 : (H + pad.top - pad.bottom) / 2;
          fly({ s: n, tx: cx - (cx - v.tx) * n / v.s, ty: cy - (cy - v.ty) * n / v.s });
        } else fly(v);
        return true; },
      pan: (lat, lon) => { const p = typeof m.pad == "number" ? { left: 40, right: 40, top: 40, bottom: 40 } : m.pad, x = X(lon) * s + tx, y = Y(lat) * s + ty, [W, H] = size(); if (x < p.left || y < p.top || x > W - p.right || y > H - p.bottom) fly({ s, tx: tx + p.left + (W - p.left - p.right) / 2 - x, ty: ty + p.top + (H - p.top - p.bottom) / 2 - y }); },
      line, stop() { cancelAnimationFrame(raf); clearTimeout(late); clearTimeout(refresh); cancelTiles(m); viewport?.disconnect(); waiting.delete(first); m.el.innerHTML = ""; } };
  }

  // the small map on a page of its own: a real one, made when it comes into view
  const small = new Set; const liven = el => { if (!el.isConnected) return; const [lat, lon] = el.dataset.at.split(",").map(Number), m = make(el, { page: true, street: 1, quiet: 1, gq: el.dataset.name }); small.add(m); m.set([{ k: "0", t: el.dataset.name, lat, lon, ic: el.dataset.ic || "pin", z: el.dataset.z, q: el.dataset.name }], { pad: 40 }); };
  const near = typeof IntersectionObserver == "undefined" ? null : new IntersectionObserver(L => L.forEach(e => { if (e.isIntersecting) { near.unobserve(e.target); liven(e.target); } }));
  const stills = root => { small.forEach(m => { if (!m.el.isConnected && !m.full) { m.stop(); small.delete(m); } }); root.querySelectorAll("[data-at]:not([data-shot])").forEach(e => { e.dataset.shot = 1; near ? near.observe(e) : liven(e); }); };

  // opt: page (map sits in a scrolling page), onPick(row), onClick(lat, lon)
  function make(el, opt = {}) {
    const m = { el, opt, rows: [], details: [], sel: "", cat: "", route: [], here: null, eng: null, pad: 46, seen: "",
      pick: r => m.full && !opt.pickDirect ? m.tellOf(r) : opt.onPick?.(r),
      // the map alone on the whole screen, with a line about the pin you tap
      big() { if (m.dlg) return m.dlg.close(); const d = m.dlg = document.createElement("dialog"), hold = document.createComment(""); d.className = "fullmap"; d.setAttribute("aria-label", "Map"); d.innerHTML = `<button type="button" class="btn" data-shutmap>${ico("back")}Back to the page</button><div class="fmi" aria-live="polite" hidden></div>`;
        el.before(hold); d.prepend(el); document.body.append(d); m.full = 1; m.eng?.touch?.("none"); d.showModal();
        d.onclick = e => { const b = e.target.closest("button,a[href^='#']"); if (!b) return; if ("shutmap" in b.dataset || b.hash) d.close(); if ("read" in b.dataset) { const r = m.lookup(b.dataset.read); d.close(); opt.onPick?.(r); } };
        d.onclose = () => { if (m.dlg != d) return; m.dlg = null; m.full = 0; hold.isConnected ? hold.replaceWith(el) : el.remove(); m.eng?.touch?.("pan-y"); d.remove(); }; },
      tellOf(r) { m.select(r.k); const b = m.dlg.querySelector(".fmi"); b.hidden = false; b.innerHTML = `<b>${esc(r.t)}</b>${r.sub ? `<p>${esc(r.sub)}</p>` : ""}<div class="row">${opt.onPick ? `<button type="button" class="btn" data-read="${esc(r.k)}">Read more</button>` : ""}${r.q ? `<a class="btn b" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&amp;destination=${enc(r.q)}">Directions</a>` : ""}</div>`; },
      box: () => m.eng?.box?.(),
      set(rows, o = {}) { m.at = o.at || null; m.rows = rows; m.details = o.details || []; m.sel = o.sel || ""; m.route = o.line || []; m.pad = o.pad || m.pad; m.core = o.core;
        if ("here" in o) m.here = o.here;
        if (!m.eng) return;
        m.eng.line(m.lines());
        // A synchronous canvas fit already projects all pins at the final scale.
        if (o.instant && o.fit !== false && !m.eng.google && (m.core || rows).some(r => r.lat != null)) {
          width = el.clientWidth;
          height = el.clientHeight;
          m.fit(true);
        } else {
          m.eng.layout();
          if (o.fit !== false) m.fit(o.instant);
        }
      },
      highlight(k) { if (!m.audio) m.eng?.highlight(k); },
      lookup(k) { return m.rows.find(r => r.k === k) || m.details.find(r => r.k === k); },
      select(k) { m.sel = k; if (m.audio) return; const r = m.lookup(k); if (!m.eng) return; m.eng.layout(); if (r && r.lat != null) m.eng.pan(r.lat, r.lon); },
      lines() { return m.audio?.line.length ? m.route.concat(m.audio.line) : m.route; },
      line(p) { if (p === m.route) return; m.route = p; m.eng?.line(m.lines()); },
      // Changing the active pin never changes the overview camera.
      scenes(layer) {
        if (!layer) m.pendingStops = null;
        if (!m.audio && !layer) return;
        if (layer) m.eng?.highlight("");
        m.audio = layer;
        m.eng?.line(m.lines());
        if (el.isConnected && m.eng) (m.eng.refreshPins || m.eng.layout)();
      },
      frameStops(points = m.audio?.rows.map(r => [r.lat, r.lon])) {
        if (!points || points.length < 2) return;
        if (!m.eng || !el.clientWidth || !el.clientHeight) {
          m.pendingStops = points;
          return;
        }
        m.eng.fit(points, m.pad, false, false, true);
      },
      // A resize or a late start keeps the stops in focus, not the whole route.
      fit(now) {
        if (!m.eng || !el.clientWidth || !el.clientHeight) return;
        if (m.pendingStops) {
          const points = m.pendingStops;
          m.pendingStops = null;
          return m.eng.fit(points, m.pad, now, false, true);
        }
        if (m.at) return m.eng.fit(m.at, m.pad, now, 1);
        const p = (m.core || m.rows).filter(r => r.lat != null).map(r => [r.lat, r.lon]);
        if (p.length) m.eng.fit(p, m.pad, now);
      },
      focus(pts) { m.at = pts; if (m.eng) { m.eng.layout(); m.eng.fit(pts, m.pad, false, 1); } },
      me(p, go) { m.here = p; if (!m.eng) return; m.eng.layout(); if (go) m.eng.fit([p], m.pad); },
      start(e) { m.eng = e; e.line(m.lines()); m.fit(1); opt.onEngine?.(!!e.google); },
      draw() { if (m.eng && !m.eng.google) return; m.eng?.stop(); el.replaceChildren(); m.start(Drawn(m)); },
      stop() { m.dlg?.close(); ro.disconnect(); live.delete(m); m.eng?.stop(); m.eng = null; m.dead = true; } };
    let width = 0, height = 0;
    const ro = new ResizeObserver(() => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h || (w === width && h === height)) return;
      // The mobile dock changes height on expansion and when switching
      // panels. Keep the same geographic centre and scale above it.
      if (opt.overview && width === w && height && !m.full) {
        if (m.eng?.resizeHeight) m.eng.resizeHeight(h - height);
        else m.eng?.layout();
      } else m.fit(1);
      width = w;
      height = h;
    });
    ro.observe(el);
    live.add(m);
    if (failed || m.opt.plain) m.draw(); else load().then(G => { if (m.dead) return; failed ? m.draw() : m.start(Google(m, G)); }, () => m.dead || m.draw());
    return m;
  }

  // Google's ready-made frame, found by name, so it shows the exact spot. Free of charge.
  const embed = (mode, p, title) => failed ? "" : `<iframe class="gf" title="${esc(title || "Google map")}" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps/embed/v1/${mode}?key=${KEY}&amp;${Object.entries(p).filter(e => e[1]).map(([k, v]) => k + "=" + enc(v)).join("&amp;")}"></iframe>`;
  const still = (lat, lon, name) => `<div class="still" role="group" aria-label="Where ${esc(name)} is" data-at="${lat},${lon}" data-zoom="2.6" data-name="${esc(name)}"></div>`;
  return { make, embed, still, stills, route, dayRoute, featureLine, stopLine, split, reset: () => { delete legs.all; delete journeys.all; }, get google() { return !failed; } };
})();
