// The printed guide: real pages, laid out like a small travel book. Loaded only when you open it.
// It follows your plan. Every page is laid out at 210 × 297 mm. The A5 editions have their own layout and larger type,
// because they print at 71 %: two pages side by side on each face of an A4 sheet.
// The phrasebook at the back. The polite "usted" suits everyone you meet. "co" and "ec" mark words of one country.
const PHRASES = [
  [["First words", [
    ["Good morning", "Buenos días"], ["Good afternoon, good evening", "Buenas tardes, buenas noches"], ["Please. Thank you very much.", "Por favor. Muchas gracias."],
    ["Excuse me. (to ask, to pass)", "Disculpe. Con permiso."], ["I speak a little Spanish.", "Hablo un poco de español."], ["Do you speak English?", "¿Habla inglés?"],
    ["I do not understand.", "No entiendo."], ["More slowly, please.", "Más despacio, por favor."], ["Can you write it down?", "¿Me lo puede escribir?"]]],
  ["What people say to you", [
    ["How can I help you? (in shops)", "A la orden."], ["Come in, go ahead.", "Siga."], ["How are things?", "¿Qué más?", "co"], ["You are welcome.", "Con mucho gusto."],
    ["Straight on, then right, two blocks.", "Derecho, a la derecha, dos cuadras."], ["Soon, or much later", "Ahorita"], ["Shall I add the tip?", "¿Desea incluir el servicio?", "co"]]],
  ["Paying", [
    ["How much is it?", "¿Cuánto cuesta?"], ["Can I pay by card?", "¿Puedo pagar con tarjeta?"], ["Do you have change?", "¿Tiene cambio?"], ["Where is there a cash machine?", "¿Dónde hay un cajero?"], ["I am only looking, thank you.", "Solo estoy mirando, gracias."]]]],
  [["At the table", [
    ["A table for two, please.", "Una mesa para dos, por favor."], ["What do you recommend?", "¿Qué me recomienda?"], ["The set lunch, please.", "El menú del día, por favor."],
    ["I do not eat meat or fish.", "No como carne ni pescado."], ["I am allergic to peanuts, to seafood.", "Tengo alergia al maní, a los mariscos."], ["Without ice, without chilli", "Sin hielo, sin ají"], ["The bill, please.", "La cuenta, por favor."]]],
  ["On the road", [
    ["Two tickets to…, please.", "Dos pasajes para…, por favor."], ["When does the last bus leave?", "¿A qué hora sale el último bus?"], ["Does this bus go to…?", "¿Este bus va a…?"], ["I get off here, please.", "Me bajo aquí, por favor."],
    ["Can you call me a taxi?", "¿Me puede pedir un taxi?"], ["Is this road safe today?", "¿Es segura esta vía hoy?"], ["Is the road open?", "¿Está abierta la vía?"], ["How long does it take?", "¿Cuánto se demora?"], ["Where does the path start?", "¿Dónde empieza el sendero?"], ["Is it safe to swim here?", "¿Es seguro nadar aquí?"]]],
  ["At the hotel", [
    ["I have a booking for two nights.", "Tengo una reserva para dos noches."], ["Is there hot water?", "¿Hay agua caliente?"], ["Another blanket, please.", "Otra cobija, por favor."], ["Can I leave my bags here?", "¿Puedo dejar aquí mi equipaje?"]]],
  ["If something is wrong", [
    ["Help! Call an ambulance.", "¡Auxilio! Llame a una ambulancia."], ["I need a doctor.", "Necesito un médico."], ["I feel ill from the altitude.", "Me siento mal por la altura."], ["It hurts here.", "Me duele aquí."],
    ["Where is there a pharmacy?", "¿Dónde hay una farmacia?"], ["I have been robbed.", "Me robaron."], ["I have lost my passport.", "Perdí mi pasaporte."], ["No, thank you. Leave me alone.", "No, gracias. Déjeme en paz."]], "help"]]
];
const SOUNDS = [["ll, y", "as y in yes"], ["j, ge, gi", "as a strong h"], ["h", "silent"], ["ñ", "as ny in canyon"], ["z, ce, ci", "as s"], ["que, qui", "as ke, ki"]];
const NUMBERS = "1 uno 2 dos 3 tres 4 cuatro 5 cinco 6 seis 7 siete 8 ocho 9 nueve 10 diez 20 veinte 30 treinta 40 cuarenta 50 cincuenta 60 sesenta 70 setenta 80 ochenta 90 noventa 100 cien 1000 mil".split(" ");
const MENU = [
  ["On most menus", [
    ["Menú del día", "set lunch: soup, a main dish and juice. In Ecuador, ask for the almuerzo"], ["Res, cerdo, pollo", "beef, pork, chicken"], ["Pescado, mariscos", "fish, seafood"], ["Trucha", "trout, from the mountain rivers and ponds"], ["A la plancha", "grilled on a hot plate"],
    ["Patacón", "green plantain, flattened and fried twice"], ["Maduro", "ripe plantain, fried and sweet"], ["Yuca", "cassava, boiled or fried"], ["Fríjoles", "beans"], ["Maní", "peanut"], ["Ají", "chilli sauce, usually served apart"]]],
  ["In Colombia", [
    ["Ajiaco", "chicken soup with three kinds of potato, corn, cream and capers"], ["Arepa", "flat maize cake. De huevo: fried with an egg inside"], ["Bandeja paisa", "beans, rice, minced beef, pork crackling, egg, plantain. Enough for two"], ["Buñuelo", "fried ball of cheese dough"], ["Cabrito", "young goat. Pepitoria, beside it, is rice with offal"],
    ["Calentado", "breakfast of last night’s beans and rice"], ["Changua", "milk and egg soup, for breakfast"], ["Hormigas culonas", "toasted ants"], ["Mondongo", "tripe soup"], ["Mote de queso", "yam and cheese soup"], ["Posta negra", "beef in a dark, sweet sauce"], ["Sancocho", "meat or fish soup with plantain and yuca"]], "co"],
  ["In Ecuador", [
    ["Bizcochos", "flaky biscuits, eaten with queso de hoja, a string cheese"], ["Carne colorada", "pork or beef, red from achiote seed"], ["Choclo, habas", "white corn on the cob, broad beans"], ["Chugchucaras", "fried pork, crackling, corn and plantain"],
    ["Cuy", "guinea pig, roasted whole"], ["Encebollado", "tuna and yuca soup with onion"], ["Hornado", "pork, roasted whole"], ["Humita", "steamed corn cake with cheese"], ["Llapingachos", "potato and cheese cakes"], ["Locro de papa", "potato and cheese soup with avocado"], ["Mote", "boiled hominy corn. Mote pillo: with egg"], ["Seco", "a stew with rice, despite the name “dry”"]], "ec"],
  ["To drink", [
    ["Tinto", "small black coffee, not red wine", "co"], ["Aromática", "herb tea"], ["Aguapanela", "hot cane-sugar drink, often with cheese", "co"], ["Canelazo", "hot cinnamon drink with cane spirit. Sin alcohol: without"], ["Guarapo", "sugar-cane juice, sometimes fermented"],
    ["Jugo en agua, en leche", "fruit juice made with water, with milk"], ["Lulo", "sharp green-orange fruit", "co"], ["Naranjilla", "sharp green-orange fruit", "ec"], ["Maracuyá, mora", "passion fruit, blackberry"], ["Guanábana", "soursop, white and creamy"], ["Agua sin gas, con gas", "still water, sparkling water"]]]
];
const Booklet = x => {
  const { a, gm, venueUrl, availability, esc, by, full, staysFor, PP, DP, framed } = x;
  const day = s => new Date(s + "T12:00"), fmt = (s, o) => day(s).toLocaleDateString("en-GB", o), dm = s => fmt(s, { day: "numeric", month: "short" }), sh = n => Profile.short(n), z = id => zoneOf(id).id, G = id => GUIDE[id];
  const a5 = () => state.paper !== "a4";
  const first = t => { const m = /^.*?[.!?](?=\s|$)/.exec(t); return m && m[0].length > 40 ? m[0] : /^.*?[.!?](?=\s|$).*?[.!?](?=\s|$)/.exec(t)?.[0] || t; };
  const H = (n, c, t) => `<div role="heading" aria-level="${n}" class="${c}">${t}</div>`, pic = (id, c = "", w = 1920) => `<div class="bk-art ${c}"><img src="art/${id}.svg" alt="">${shot(id, w, sh(by[id].n))}</div>`, draw = (kind, zone, seed, c = "", key = "", name = "", w = 960) => `<div class="bk-art ${c}">${Art.draw("sight", kind || "view", zone, Art.hash(seed))}${key ? shot(key, w, name) : ""}</div>`;
  // Keep the original sight index across section changes. Reserve each sight photo
  // for its entry and use destination views for chapter openers and introductions.
  const credits = new Map();
  // Every credit and licence is printed at the end of the book.
  const drawn = [];
  // The A5 book prints its own copies of the wide and the dark photos.
  const printed = url => a5() && PRINT_PHOTOS[url.replace("photos/", "")];
  const paper = url => printed(url) ? url.replace("photos/", "photos/print/") : url;
  const shot = (key, w, name, from = 0) => {
    if (state.pics === "draw") return "";
    const list = Photos.printList(key).slice(from);
    const p = list.find(q => !credits.has(q[0])) || list[0];
    if (!p) return "";
    const [url, credit, source, width, caption, licence] = p;
    const label = caption || name;
    credits.set(url, [caption ? `${name} · ${caption}` : name, credit.replace(/^Photo: /, ""), source, licence]);
    const panorama = isPanorama(p);
    // Bypass previously cached thumbnails. The original path remains the offline fallback.
    const src = panorama && url.startsWith("photos/") ? `${url}?w=${width}` : printed(url) ? paper(url) : Photos.size(p, w);
    return `<img class="bk-ph"${panorama ? " data-panorama" : ""} src="${esc(src)}" data-u="${esc(url)}" alt="${esc(label)}" referrerpolicy="no-referrer-when-downgrade">`;
  };
  const isPanorama = photo => photo?.[6] && photo[3] > 2.1 * photo[6];
  const sightPic = (id, i, c, w) => { const s = G(id).sights[i], key = id + "/" + i; return draw(s.kind, z(id), key, c, Photos.printList(key).length ? key : s.m || key, s.n, w); };
  // Keep the saved "names" preference for links to a venue's own page.
  const linkOptions = { maps: "Maps", dates: "Check dates", names: "Venue sites" };
  const links = {};
  for (const key of Object.keys(linkOptions)) {
    links[key] = true;
    try { links[key] = localStorage.getItem("bklink-" + key) !== "off"; } catch {}
  }
  const linkControls = () => `<div class="bk-actions" role="group" aria-labelledby="bk-actions-title">
    <b id="bk-actions-title">Action links</b>
    ${Object.entries(linkOptions).map(([key, label]) =>
      `<label><input type="checkbox" data-bklink="${key}"${links[key] ? " checked" : ""}>${label}</label>`
    ).join("")}
  </div>`;
  const mapName = (q, name, label = name) => links.maps && q
    ? `<a class="bk-map-link" href="${esc(gm(q))}" target="_blank" rel="noopener" title="Open in Google Maps" aria-label="Open ${esc(label)} in Google Maps">${esc(name)}</a>`
    : esc(name);
  const venueSite = e => {
    const url = links.names && venueUrl(e);
    return url && url !== gm(e[6].q) ? url : "";
  };
  const venueName = (e, name = e[0]) => links.maps ? mapName(e[6].q, name) : a(venueSite(e), esc(name));
  const siteIcon = e => {
    const url = links.maps && venueSite(e);
    if (!url) return "";
    const label = esc("Website for " + e[0]);
    return `<a class="bk-site" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${label}" title="${label}">${ico("web")}</a>`;
  };
  const details = (...parts) => parts.filter(Boolean).join(" · ");
  const span = L => { const a = L[0], b = L.at(-1); return a == b ? dm(a) : a.slice(0, 7) == b.slice(0, 7) ? `${+a.slice(8)}–${dm(b)}` : `${dm(a)} – ${dm(b)}`; };

  // Keep the highest stops legible on a small printed profile. A label must
  // clear the whole ridge beneath its text, not just its own marker.
  const profileLabels = (stops, points, curve) => {
    const ctx = document.createElement("canvas").getContext("2d");
    ctx.font = "600 15px Archivo";
    const taken = [], seen = new Set();
    return stops.map((s, i) => ({ ...s, i })).sort((a, b) => b.m - a.m).map(({ id, i }) => {
      if (seen.has(id) || taken.length >= 6) return "";
      const [x, y] = points[i], name = sh(by[id].n);
      const width = ctx.measureText(name).width + 4;
      const left = Math.max(0, Math.min(720 - width, x - width / 2)), right = left + width;
      if (taken.some(([a, b]) => left < b + 18 && right > a - 18)) return "";
      const peak = Math.min(y, ...curve.filter(([u]) => u >= left - 3 && u <= right + 3).map(([, h]) => h));
      if (y - peak > 34) return "";
      taken.push([left, right]);
      seen.add(id);
      const leader = y - peak > 6 ? `<path d="M${x} ${peak - 6}V${y - 5}" stroke="#68827c"/>` : "";
      return `${leader}<text x="${left + 2}" y="${peak - 10}">${esc(name)}</text>`;
    }).join("");
  };
  // Match the ridge to the stops rather than averaging away the highest ones.
  const land = (stops, len) => {
    const top = Math.max(3000, ...stops.map(s => s.m)), X = t => t * 720 / len, Y = h => 126 - h * 115 / top;
    const points = stops.map(s => [X(s.at), Y(s.m)]);
    const curve = Profile.smooth([[0, points[0][1]], ...points, [720, points.at(-1)[1]]]);
    const ridge = curve.map(([x, y]) => x.toFixed(1) + " " + y.toFixed(1)).join("L");
    const bands = ZONES.map(q => {
      const y = Y(Math.min(top, q.to)), b = q.from ? Y(q.from) : 138;
      return b > y ? `<rect class="z-${q.id}" width="720" y="${y}" height="${b - y + .5}"/>` : "";
    }).join("");
    return `<svg class="bk-land" viewBox="0 -17 720 155" role="img" aria-label="Elevation profile">
      <defs><clipPath id="bk-ridge"><path d="M0 138L${ridge}L720 138Z"/></clipPath></defs>
      ${[1000,2000,3000,4000].filter(h => h <= top).map(h => `<path d="M0 ${Y(h)}H720" stroke="#bccbc6" stroke-dasharray="3 5"/>`).join("")}
      <g clip-path="url(#bk-ridge)">${bands}
        <image href="map/contours.svg" width="360" height="360" y="-130" opacity=".65"/>
        <image href="map/contours.svg" width="360" height="360" y="-130" x="360" opacity=".65"/>
      </g>
      <path class="bk-line" d="M${ridge}" pathLength="1" stroke="#173631" stroke-width="1.8" fill="none"/>
      ${points.map(([x, y], i) => i && stops[i].id === stops[i-1].id ? "" : `<circle class="z-${zoneAt(stops[i].m).id}" cx="${x}" cy="${y}" r="3.6" stroke="#fff" stroke-width="1.8"/>`).join("")}
      ${profileLabels(stops, points, curve)}
    </svg>`;
  };

  /* what goes in */
  const dayList = r => { if (r != "trek") return Plan.days.map((d, i) => ({ i, t: Plan.date(i), p: d.p, h: r === "four" && Plan.date(i) === "2027-01-17" ? "" : d.h, n: Plan.title(i), L: Plan.steps(i), way: Plan.travel(i), tip: ROUTES.all.days[i] && DAY.all[i][5], ...Plan.extra(i) })).filter(d => r == "all" || (r == "four") == (d.t < "2027-01-18"));
    return ROUTES.trek.days.flatMap((q, i) => { const e = DAY.trek[i], o = []; for (let t = day(e[0]); t <= day(e[1] || e[0]); t.setDate(t.getDate() + 1)) { const s = t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0"), f = PP.plan(s, q[2])[0]; o.push({ t: s, p: f ? f[0].id : q[2].at(-1), h: e[2], n: q[1], L: f ? PP.own(f[0].id, f[2].steps) : [], way: o.length ? "" : q[4], tip: o.length ? "" : e[5], rain: f?.[2].rain, cost: f?.[2].cost }); } return o; }); };
  const chapters = (r, D) => { let C; if (r != "trek" && !Plan.changed()) C = CHAPTERS.map((c, k) => ({ n: c[0], who: c[2], ph: c[3], D: D.filter(d => d.i >= c[1] && d.i < (CHAPTERS[k + 1]?.[1] ?? 999)) })).filter(c => c.D.length);
    else { C = []; D.forEach(d => { const k = d.h || d.p, c = C.at(-1); if (!c || c.ph != k && d.p != c.ph) C.push({ n: sh(by[k].n), who: peopleOn(d.t) === 2 ? 2 : 5, ph: k, D: [d] }); else c.D.push(d); }); }
    C.forEach((c, k) => { c.k = k + 1; c.z = z(c.ph); c.stops = [...new Set(c.D.map(d => d.p))]; }); return C; };

  /* pages */
  let root, pages = []; const mm = v => v * 96 / 25.4;
  // The texts mix straight and curly apostrophes. Print only the curly ones,
  // and keep a number on the same line as its unit.
  const curl = el => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const old = w.currentNode.data;
      const text = old.replace(/(?<=[\p{L}\d])'(?=\p{L})|^'(?=s\b)|(?<=s)'(?=\s)/gu, "’").replace(/(?<=\d) (?=(?:mm|cm|m|km|kg|h|min|°C)(?![\p{L}\d]))/gu, "\u00a0");
      if (text !== old) w.currentNode.data = text;
    }
    // The page number comes after the whole word: "Barichara's p. 6".
    for (const link of el.querySelectorAll(".guide-ref")) {
      const next = link.nextSibling, own = next?.nodeType === 3 && /^’s\b/.exec(next.data)?.[0];
      if (own) { link.append(own); next.data = next.data.slice(own.length); link.normalize(); }
    }
    return el;
  };
  const add = (cls, html, o = {}) => { const p = document.createElement("div"); p.className = "bk-p " + (a5() ? "a5 " : "") + cls; p.innerHTML = html; curl(p); p.meta = o; if (o.z) p.classList.add("z-" + o.z); root.append(p); pages.push(p); return p; };
  const low = e => Math.max(0, ...[...e.querySelectorAll(":scope>*,:scope>.bk-s2>*,:scope>.bk-s2>*>*")].map(q => q.getBoundingClientRect().bottom)), foot = b => b.getBoundingClientRect().bottom - parseFloat(getComputedStyle(b).paddingBottom) + 1;
  const over = b => b.getBoundingClientRect().bottom > b.closest(".bk-p").getBoundingClientRect().bottom + 1 || low(b) > foot(b);
  // Each back cover carries a summit survey from the region.
  const peaks = {
    cotopaxi: { name: "Cotopaxi", coords: "0.677° S   78.436° W" },
    ruiz: { name: "Nevado del Ruiz", coords: "4.892° N   75.324° W" }
  };
  const twoDigits = n => String(n).padStart(2, "0");
  const coordinates = p => [Math.abs(p.lat).toFixed(2) + "° " + (p.lat < 0 ? "S" : "N"),
    Math.abs(p.lon).toFixed(2) + "° " + (p.lon < 0 ? "W" : "E")].join("   ");
  const masthead = (label, detail) => `<div class="bk-top"><span>${esc(label)}</span><span>${esc(detail)}</span></div>`;
  // Keep the type live over the engraved regional map, including in printed PDFs.
  const jacketFront = (title, edition, detail, local = false) => {
    const cover = add("bk-cover", `<img src="art/andes-atlas.svg" alt="Illustrated map of the northern Andes">
      <div class="bk-cartouche">
        <span>${esc(edition)}</span>
        ${H(1, "bk-t0", title)}
        <span>${esc(detail)}</span>
      </div>`, { bare: 1 });
    if (local) {
      const heading = cover.querySelector(".bk-t0");
      const scale = Math.min(heading.clientWidth / heading.scrollWidth, mm(32) / heading.offsetHeight);
      if (scale < 1) heading.style.fontSize = Math.floor(parseFloat(getComputedStyle(heading).fontSize) * scale) + "px";
    }
  };
  const front = (S, len, note, dates, trip) => {
    const countries = [...new Set(S.map(s => by[s.id].c))].sort(), count = new Set(S.map(s => s.id)).size;
    const high = S.reduce((a, s) => s.m > a.m ? s : a);
    const title = countries.map(esc).join('<br><i>&amp;</i> ');
    const peak = countries.includes("Ecuador") ? "cotopaxi" : "ruiz";
    jacketFront(title, trip && state.mode === "short" ? "Day by day" : "Travel guide",
      dates || count + (count === 1 ? " place" : " places"));
    const profile = `<div class="bk-profile">
      <div class="bk-peak"><b>Elevation${!trip && count > 1 ? " in contents order" : ""}</b>
      <span>Highest stop · ${esc(sh(by[high.id].n))} · ${metres(high.m)}</span></div>
      ${land(S, len)}
      <div class="bk-key">${ZONES.map(q => `<span class="z-${q.id}"><i></i>${q.n} · ${q.from.toLocaleString("en-US")} m+</span>`).join("")}</div>
    </div>`;
    return { label: countries.join(" & "), note, profile, peak };
  };
  const travelDates = days => {
    const date = d => fmt(d.t, { day: "numeric", month: "short", year: "numeric" });
    return days.length === 1 ? date(days[0]) : date(days[0]) + " – " + date(days.at(-1));
  };
  const cover = (r, D) => {
    const starts = D[0].t;
    const stops = Profile.stops(r === "trek" ? r : "all");
    const offset = Math.round((day(starts) - stops.start) / 864e5);
    const S = stops.filter(s => s.at >= offset && s.at < offset + D.length).map(s => ({ ...s, at: s.at - offset }));
    return front(S, D.length, ROUTES[r].note, travelDates(D), true);
  };
  const coverPlaces = (ids, days) => {
    const S = ids.map((id, i) => ({ id, m: ALT[id], at: i + .5 }));
    const note = ids.includes("cartagena") && ids.includes("cotopaxi")
      ? `Architecture, walks and local food in ${ids.length} places, from the Caribbean coast to the volcanoes of Ecuador.`
      : "Sights, walks and local food, with practical advice for each stop.";
    return front(S, ids.length, note, days ? travelDates(days) : "", false);
  };

  // In a guide to the places, the contents is the key to the map. A trip lists chapters
  // in its contents, so its map keeps a numbered list of destinations.
  const mapSpread = (chapters, profile, el, index) => {
    const stops = [...new Set(chapters.flatMap(c => c.stops))].map(id => by[id]);
    const area = [...new Set(stops.map(p => p.c))].sort().map(esc).join(" &amp; ");
    const rows = stops.map((p,i) => `<li class="z-${z(p.id)}"><span>${twoDigits(i+1)}</span>${mapName(full(p), sh(p.n))}</li>`).join("");
    const islands = stops.some(p => p.id === "galapagos");
    if (index) index(chapters);
    else add(stops.length > 28 ? "bk-atlas compact" : "bk-atlas", `${H(2, "bk-atlas-title", "Destinations")}
      <p>Map of ${area}</p>
      ${profile}
      <ol style="--rows:${Math.ceil(stops.length/2)}">${rows}</ol>
      <small>${islands && stops.length > 1 ? "Galápagos is shown closer to the mainland at the same scale.<br>" : ""}Check hours, prices and road conditions before you go.</small>`, { bare: 1 });
    const page = add("bk-map", `<div class="bk-mapbox"></div><div class="bk-map-scale"></div>`, { bare: 1 });
    page.drawMap = () => {
      BookletMap(page.querySelector(".bk-mapbox"), stops,
        (p,n) => mapName(full(p), twoDigits(n), sh(p.n)), state.map);
    };
    page.drawMap();
    // Let the reader use the first three pages while we measure the chapters. Folded sheets need
    // the back cover and the final page count before they can be paired.
    if (state.paper !== "fold") {
      const view = el.querySelector(".bk-view");
      view.classList.remove("fold");
      view.replaceChildren(sheet([pages[0]]), sheet(pages.slice(1, 3)));
      size(el);
    }
  };
  // Keep the itinerary chronological. A place index also lets someone looking
  // for a restaurant or a bed go straight to that part of a destination.
  const placeIndex = C => {
    const indexes = [["Start", "p"], ["Do", "do"], ["Eat", "eat"], ...(a5() ? [] : [["Sleep", "sleep"]])];
    const drawings = Object.keys(GuideManuscript.atlas.sheets).filter(id => C.some(c => id.startsWith(c.ph+"/")));
    if (drawings.length) indexes.splice(2,0,["Plans","plans"]);
    const wide = C.length <= 10, dense = C.length > 26;
    const split = wide ? C.length : Math.ceil(C.length / 2);
    const column = stops => {
      const groups = countries.map(([country]) => {
        const list = stops.filter(c => by[c.ph].c === country);
        if (!list.length) return "";
        const head = `<div class="bk-index-head">${H(3, "bk-country", esc(country))}${indexes.map(([label]) => `<span>${label}</span>`).join("")}</div>`;
        const rows = list.map(c => `<li class="z-${c.z}">
          <div class="bk-index-place"><b>${twoDigits(c.k)}</b>
            <div>${H(4, "bk-h3", esc(c.n))}${dense ? "" : `<p>${esc(metres(ALT[c.ph]))}</p>`}</div>
          </div>
          ${indexes.map(([label, key]) => `<i data-pg="${key}-${c.ph}" data-label="${esc(c.n)} · ${label}"></i>`).join("")}
        </li>`).join("");
        return `<section>${head}<ol>${rows}</ol></section>`;
      });
      return `<div>${groups.join("")}</div>`;
    };
    const grid = column(C.slice(0, split)) + (wide ? "" : column(C.slice(split)));
    const indexPage = add("bk-toc bk-index" + (wide ? " wide" : dense ? " compact" : ""), `<div class="bk-in">
      ${H(2, "bk-h1", "Contents")}<div class="bk-index-grid">${grid}</div><ul class="bk-toc2"></ul>
      <p class="bk-leg">${ZONES.map(q => `<span class="z-${q.id}"><i></i>${q.n}, ${q.from ? "from " + metres(q.from) : "sea level"}</span>`).join("")}</p>
      ${C.length > 1 && C.some(c => c.ph === "galapagos") ? "<small>Galápagos is shown closer to the mainland at the same scale.</small>" : ""}
    </div>`);
    indexPage.style.setProperty("--columns",indexes.length);
    // Short custom guides have room for a direct index of the buildings.
    if (wide && drawings.length) {
      const area = indexPage.querySelector(".bk-in");
      const entries = drawings.map(id =>
        `<li><a class="guide-ref" data-bk-target="fig-${id}" data-bkjump="888">${esc(GuidePlates.entries[id].name)}</a></li>`);
      area.querySelector(".bk-index-grid").insertAdjacentHTML("afterend",
        `<div class="bk-plan-list">${H(3,"bk-country","Plans and sections")}<ul>${entries.join("")}</ul></div>`);
      if (over(area)) area.querySelector(".bk-plan-list").remove();
    }
  };
  const contents = C => {
    const many = C.length > 12, dense = C.length > 26;
    const rows = C.map(c => {
      const sub = span(c.D.map(d => d.t)) + " · " + c.stops.map(s => sh(by[s].n)).join(", ");
      return `<li class="z-${c.z}">
        <b>${twoDigits(c.k)}</b>
        <div>${H(3, "bk-h3", esc(c.n))}<p>${esc(sub)}</p></div>
        <i data-pg="c${c.k}"></i>
      </li>`;
    }).join("");
    add("bk-toc" + (many ? " many" : "") + (dense ? " dense" : ""), `<div class="bk-in">${H(2, "bk-h1", "Contents")}<ol>${rows}</ol><ul class="bk-toc2"></ul></div>`);
  };

  const calendar = D => { const at = Object.fromEntries(D.map(d => [d.t, d])), a = day(D[0].t), e = day(D.at(-1).t), out = []; a.setDate(a.getDate() - (a.getDay() + 6) % 7); e.setDate(e.getDate() + (7 - e.getDay()) % 7);
    for (let t = new Date(a); t <= e; t.setDate(t.getDate() + 1)) { const s = t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0"), d = at[s], w = (t.getDay() + 6) % 7, m = t.getDate() == 1 || !out.length || d == D[0] ? `<em>${t.toLocaleDateString("en-GB", { month: "short" })}</em>` : "", nb = k => { const q = new Date(t); q.setDate(q.getDate() + k); const i = D.findIndex(x => +day(x.t) == +q); return i >= 0 && D[i].p == d.p; };
      if (!d) { out.push(`<div class="no"><b>${t.getDate()}</b>${m}</div>`); continue; } const L = w && nb(-1), R = w < 6 && nb(1); out.push(`<div class="z-${z(d.p)}${L ? " jl" : ""}${R ? " jr" : ""}"><b>${t.getDate()}</b>${m}${/plane|fly|flight/i.test(d.way) ? ico("fly") : ""}${L ? "" : `<span>${esc(sh(by[d.p].n))}</span>`}</div>`); }
    add("bk-cal", `<div class="bk-in">${H(2, "bk-h1", D.length + " days")}<div class="bk-wd">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(w => `<span>${w}</span>`).join("")}</div><div class="bk-mg" style="--h:${Math.min(34, 205 / (out.length / 7)).toFixed(1)}mm">${out.join("")}</div><p class="bk-leg">${ZONES.slice().reverse().map(q => `<span class="z-${q.id}"><i></i>${q.n}, ${q.t}</span>`).join("")}<span>${ico("fly")}Flight</span></p></div>`); };

  const opener = c => {
    const stops = c.stops.map(s => `<li class="z-${z(s)}"><span>${esc(sh(by[s].n))}</span><span>${metres(ALT[s])}</span><i data-pg="p-${s}"></i></li>`).join("");
    add("bk-op", `<div class="bk-opt">
      ${masthead("Chapter " + twoDigits(c.k), span(c.D.map(d => d.t)) + " · " + (c.who == 5 ? "Five of us" : "The two of us"))}
      ${H(1, "bk-t1", esc(c.n))}<ul>${stops}</ul>
    </div>${pic(c.ph)}`, { z: c.z, bare: 1, tab: c.k, key: "c" + c.k });
  };

  const placesOnly = () => state.mode == "places" || state.key == "choice";
  const drops = rain => `<span class="bk-dr" role="img" aria-label="${["None", "Low", "Moderate", "High"][rain]} rain">
    ${[1,2,3].map(i => `<svg viewBox="0 0 16 20" aria-hidden="true"><path d="M8 1.6C6 5 1.7 9.3 1.7 12.6a6.3 6.3 0 0 0 12.6 0C14.3 9.3 10 5 8 1.6Z" fill="${i <= rain ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.5"/></svg>`).join("")}
  </span>`;
  const facts = p => { const g = G(p.id), N = (DAY[state.key] || DAY.all).filter(d => d[2] === p.id).length; return `<dl class="bk-f"><div><dt>Altitude</dt><dd>${ALT[p.id] < 100 ? "0 m" : metres(ALT[p.id])}</dd></div><div><dt>Night to day</dt><dd>${g.climate.lo}–${g.climate.hi} °C</dd></div><div><dt>Rain</dt><dd>${drops(g.climate.rain)}</dd></div>${placesOnly() ? `<div><dt>To see</dt><dd>${g.sights.length} sights</dd></div>` : `<div><dt>${N ? "Nights" : "Visit"}</dt><dd>${N || "By day"}</dd></div>`}</dl>`; };
  // Reserve three digits before measuring the columns. Bind the real
  // folios only after every chapter has found its final page.
  // A chapter does not refer to its own first page.
  const reserveFolio = city => (link, target) => {
    if (target.id === city) return false;
    link.classList.add("z-" + z(target.city));
    link.dataset.bkTarget = target.id;
    link.dataset.bkjump = "888";
    return true;
  };
  // Print the same passage order as the web reader. Reserve space for folios
  // before laying out columns. The final pass drops links outside this selection.
  const inset = (picture, name, opening = false) => {
    if (!picture || state.pics === "draw") return "";
    const {image:[url,credit,source,licence],caption} = picture;
    if (!opening && (credits.has(url) || a5() && weak.has(url))) return "";
    credits.set(url, [name,credit.replace(/^Photo: /, ""),source,licence]);
    // Pages are measured before the photos load, so each needs its shape.
    const [w,h] = GuideManuscript.sizes[url] || [ratios.get(url) || 1.5, 1];
    const img = `<img class="bk-ph" src="${esc(paper(url))}" data-u="${esc(url)}" style="aspect-ratio:${w}/${h}" alt="${esc(caption || name)}">`;
    if (opening) return `<div class="bk-art">${img}</div>`;
    return `<figure class="bk-inset${w/h < .95 ? " tall" : ""}">${img}
      <figcaption>${esc(caption || name)}</figcaption></figure>`;
  };
  const formatted = (text, title) => title
    ? H(4,"bk-h3 bk-subhead",text)
    : `<p class="bk-pp prose">${text}</p>`;
  const customCopy = html => {
    const doc = document.createElement("template");
    doc.innerHTML = GuideEdition.adapt(html,true);
    return [...doc.content.querySelectorAll(".stops,.copy>h2,.copy>p,aside>p")].map(node =>
      formatted(node.innerHTML,node.matches("h2")));
  };
  const reading = (id,skip = 0) => {
    const r = GuideEdition.get(id);
    const blocks = r.html ? customCopy(r.html) : [];
    for (const [i,text] of (r.text?.split(/\n\n+/) || []).entries()) {
      if (i < skip) continue;
      const illustrated = i+1 === r.after;
      if (r.steps?.[i+1]) {
        const step = r.steps[i+1], draw = state.pics === "draw";
        const anchor = illustrated ? `data-guide="fig-${id}"` : "";
        const {before,figure,after} = GuideEdition.readingStep(r,i+1,text,{print:true,draw,anchor});
        for (const {image} of step.figures) if (image && !draw) {
          const [url,credit,source,licence] = image;
          credits.set(url,[r.name,credit,source,licence]);
        }
        if (before) blocks.push(formatted(before));
        blocks.push(...loosen(tuned(onPaper(figure), id)));
        if (after) blocks.push(formatted(after));
        continue;
      }
      blocks.push(formatted(GuideEdition.inline(text.replace(/^## /,""),true),text.startsWith("## ")));
      const picture = r.photos?.[i+1] || (i+1 === r.detail?.after && r.detail);
      if (picture && picture.image[2] !== r.webCover?.source) blocks.push(inset(picture,r.name || by[id].n));
      const key = r.studies?.[i+1];
      if (key && !(a5() && repeated.has(key)) && (state.pics !== "draw" || !(GuideArt.plates[key].photo || GuideArt.plates[key].views)))
        blocks.push(tuned(uncredited(GuideEdition.study(key,true), esc(GuideArt.plates[key].title)), key));
    }
    for (const alert of r.alerts || []) blocks.push(`<p class="bk-pp"><b>Check before going</b> ${esc(alert)}</p>`);
    if (r.panel) blocks.push(...customCopy(GuideEdition.accessPanel(r,true)));
    return blocks.filter(Boolean);
  };
  const introduction = id => {
    const r = GuideEdition.get(id);
    const start = [];
    // The opening plate has room for two paragraphs. Keep a photograph
    // and its preceding paragraph together in the flowing chapter instead.
    for (const text of r.text.split(/\n\n+/)) {
      if (start.length === 2 || text.startsWith("## ") || r.detail?.after === start.length+1 || r.studies?.[start.length+1]) break;
      start.push(GuideEdition.inline(text,true));
    }
    const rows = reading(id,start.length);
    if (r.warning) rows.unshift(`<p class="bk-pp">${esc(r.warning)} ${a(r.notice[1],esc(r.notice[0]))}</p>`);
    if (id === "bogota") rows.push(...customCopy(GuideManuscript.extras["bogota-plan"].html));
    else if (r.planning) rows.push(`<p class="bk-pp"><b>Planning</b> ${GuideEdition.inline(r.planning,true)}</p>`);
    return {start,rows};
  };
  // Drawings print on bare paper: a faint cream turns into dots on an office laser printer.
  const onPaper = html => html.replace(/<path d="M0 0H600V304H0Z"[^>]*?(?:\/>|><\/path>)/, "").replace(/#fffef9|#fbf6e8/g, "#fff");
  // The A5 chapter explains each of these a few pages later, with a photo and a fuller drawing of the same thing.
  const repeated = new Set(["arena", "bays", "flower", "section-salento", "cantilever", "barranco", "theatre"]);
  const tuned = (html, id) => {
    if (!a5()) return html;
    const template = document.createElement("template");
    template.innerHTML = html.trim();
    // Only an element inside the document can tell its own scale.
    const node = document.importNode(template.content.firstElementChild, true), host = document.createElement("div");
    root.append(host);
    host.append(node);
    if (node.matches(".pair")) node.querySelectorAll("figure").forEach(figure => {
      if (!weak.has(figure.querySelector("img")?.getAttribute("src"))) return;
      figure.remove();
      node.classList.remove("pair");
    });
    node.querySelectorAll('img[src^="photos/"]').forEach(img => img.setAttribute("src", paper(img.getAttribute("src"))));
    node.matches(".edition-study") ? BookletFigures.plain(node, id) : BookletFigures.tune(node, id);
    host.remove();
    return node.outerHTML;
  };
  // The A5 book sets the words of a drawing as ordinary text below it, so that they can fill a column.
  const loosen = html => {
    if (!a5()) return [html];
    const template = document.createElement("template");
    template.innerHTML = html;
    const words = template.content.querySelector(".step-words"), text = [...words?.children || []].map(p => { p.className = "bk-pp prose bk-words"; return p.outerHTML; });
    words?.remove();
    return [template.innerHTML, ...text];
  };
  const chapterSources = (id, essay) => (GuideEdition.get(id).chapterSources || essay.sources).filter(([label, url]) => {
    if (!/\bCC[ 0-]|Public domain/.test(label)) return true;
    const [name, ...credit] = label.split(" · ");
    drawn.push([esc(name), a(url, esc(credit.join(" · ")))]);
    return false;
  });
  const uncredited = (html, name) => {
    const template = document.createElement("template");
    template.innerHTML = onPaper(html);
    const small = [...template.content.querySelectorAll("figcaption small")];
    if (small.length) drawn.push([name, small.map(node => node.innerHTML.replace(/\s*↗/g, "")).join(". ")]);
    small.forEach(node => node.remove());
    return template.innerHTML.trim();
  };
  // One introduction per destination. Longer practical notes join the local tips.
  const stop = (id, c, tail) => {
    const p = by[id], g = G(id), o = p.option, essay = PLACE_ESSAYS[id];
    const meta = { z: z(id), tab: c.k, head: sh(p.n), city: id };
    if (a5()) return stopA5(id, c, tail, meta);
    const S = g?.sights || [];
    const three = S.length && id === c.ph && c.stops.length && state.pics === "draw" && !placesOnly();
    const art = three ? `<div class="bk-tri">${S.map((s, i) => i)
      .filter(i => S.findIndex(q => q.kind === S[i].kind) === i).slice(0, 3)
      .map(i => { seenK.push(S[i].kind); return sightPic(id, i); }).join("")}</div>` : pic(id);
    const {start,rows:sections} = introduction(id);
    const sources = chapterSources(id, essay).map(([label, url]) => `<li>${a(url, esc(label))}</li>`).join("");
    const refs = `<div class="bk-essay-sources">${H(4, "bk-h3", "Sources")}<ul>${sources}</ul></div>`;
    const page = add("bk-stop bk-essay", `<div class="bk-opening">
        ${art}
        <div class="bk-place">
          <span>${esc(p.c)}${g ? "" : " · " + metres(ALT[id])}</span>
          ${H(2, "bk-t2", mapName(full(p), p.n.replace(/ \(.*\)/, "")))}
          <p>${esc(essay.lead)}</p>
          ${o ? `<p>${esc(p.when)}</p>` : ""}
          <div class="bk-coordinates">${coordinates(p)}</div>
        </div>
      </div>
      <div class="bk-in">
        ${g ? facts(p) : ""}
        <div class="bk-s2 even bk-history">${start.map(t => `<p>${t}</p>`).join("")}</div>
        <div class="bk-background">
          ${H(3, "bk-essay-title", "History &amp; architecture")}
          <div class="bk-essay-text">${sections.join("")}</div>${refs}
        </div>
      </div>`, { ...meta, key: "p-" + id });

    const body = page.querySelector(".bk-in");
    GuideLinks.annotate(page, GuideLinks.get(id), ".bk-place p,.bk-history p,.bk-essay-text p", reserveFolio(id));
    if (over(body)) page.classList.add("compact");
    if (over(body)) page.classList.add("long");
    // A longer future essay or wider substitute font can still use the normal paginator.
    if (over(body)) {
      body.querySelector(".bk-background").remove();
      columns("c2 bk-reading", "History &amp; architecture", esc(meta.head), [...sections, refs], meta);
    }
    const notes = g
      ? [["Good to know", p.tip], ["Getting there", p.how], ["Safety", g.safe], ["Getting around", g.around], ["Weather", g.climate.t],
         ["Planning", (o || p.transit) && p.guide.join(" ")]]
      : [["Getting there", p.how], ["Safety", o?.safe], ["Planning", p.guide.join(" ")],
         ...(o ? [] : [["At this stop", p.todo.join(" ")], ["Good to know", p.tip]])];
    const extra = [];
    const practical = document.createElement("div");
    practical.className = "bk-brief bk-l";
    body.append(practical);
    for (const [label, text] of notes) {
      if (!text) continue;
      const row = `<p><b>${label}</b> ${esc(text)}</p>`;
      practical.insertAdjacentHTML("beforeend", row);
      if (over(body)) {
        practical.lastElementChild.remove();
        extra.push(`<div class="bk-it">${row}</div>`);
      }
    }
    // Optional stops suggest one day, with or without a list of sights.
    const sampleDay = () => {
      if (o) {
        add("bk-stop", `<div class="bk-opening">${pic(id)}<div class="bk-place">
          <span>Suggested times · ${esc(p.n)}</span>${H(2,"bk-t2",esc(o.title))}<p>${esc(p.tip)}</p>
        </div></div><div class="bk-in">
          <ol class="bk-option-steps">${o.steps.map(s => `<li><b>${esc(s.at)}</b>${esc(s.t)}</li>`).join("")}</ol>
          <div class="bk-s2 bk-option-notes">
            <div class="bk-l"><p><b>Further reading</b>${o.src.map(([name,url]) => a(url,esc(name))).join("<br>")}</p></div>
            <div class="bk-l"><p><b>Places to visit</b>${p.todo.map(esc).join("<br>")}</p></div>
          </div></div>`, { z:z(id), tab:c.k, head:sh(p.n) });
      }
    };
    if (!g) {
      if (extra.length) columns("c2", "Local tips", esc(meta.head), extra, meta);
      sampleDay();
      return;
    }
    sights(id, { ...meta, destination: id }, tail, extra);
    sampleDay();
  };
  // The A5 chapter: a photo page facing the practical text, then the sights,
  // then the restaurants and hotels together on pages of their own.
  const ratios = new Map();
  // Upright openings crop to the same landscape window. Keep the subject in it.
  const focus = { barichara: 62, cocora: 40, filandia: 45, guatape: 40, zipaquira: 45 };
  // A better view for the wide opening photo than the one that leads the web page.
  const opens = { quito: ["audio/quito-street", 0], cartagena: ["cartagena", 1], cocora: ["cocora", 1] };
  // The A5 book leaves out photos that repeat a neighbour or say too little about the place.
  const weak = new Set([
    "audio-acuna-gallery.jpg", "audio-antioquia-gallery.jpg", "audio-archive.jpg", "audio-arvi.jpg", "audio-barco-brick.jpg", "audio-barco-pools.jpg",
    "audio-barichara-wall.jpg", "audio-barrio-abajo.jpg", "audio-bga-bridge.jpg", "audio-bolivar-plaza.jpg", "audio-botero-court.jpg",
    "audio-bovedas-arches.jpg", "audio-cajas-entry.jpg", "audio-calle-real.jpg", "audio-canyon-car.jpg", "audio-carmen.jpg",
    "audio-chicamocha-river.jpg", "audio-ciespal-hall.jpg", "audio-clock.jpg", "audio-cocora-fields.jpg", "audio-compania-altar.jpg",
    "audio-cotacachi-church.jpg", "audio-crespo-facade.jpg", "audio-cuenca-market.jpg", "audio-cuenca-vado.jpg", "audio-cuicocha-islands.jpg",
    "audio-ecce-cloister.jpg", "audio-fossil.jpg", "audio-francisco-interior.jpg", "audio-hat-press.jpg", "audio-iguaque-forest.jpg",
    "audio-infiernito.jpg", "audio-ingapirca-overview.jpg", "audio-ingapirca-south.jpg", "audio-ingapirca-stores.jpg", "audio-library-cladding.jpg",
    "audio-limpio-plain.jpg", "audio-mambo-air.jpg", "audio-mamm.jpg", "audio-medellin-column.jpg", "audio-medellin-slope.jpg",
    "audio-modern-cartagena.jpg", "audio-palace-flank.jpg", "audio-parade.jpg", "audio-peguche-loom.jpg", "audio-playa-blanca.jpg",
    "audio-quilotoa-caldera.jpg", "audio-quilotoa-descent.jpg", "audio-ribas.jpg", "audio-rosario-aerial.jpg", "audio-salt-dome.jpg",
    "audio-salt-entry.jpg", "audio-san-gabriel.jpg", "audio-shalala.jpg", "audio-sojos.jpg", "audio-trinidad.jpg",
    "audio-uio-runway.jpg", "audio-voto-caiman.jpg", "audio-walls.jpg", "audio-wax-ridge.jpg", "barichara-7.jpg", "barranquilla-0.jpg",
    "bogota-5-hd.jpg", "bogota-9-hd.jpg", "bucaramanga-5-hd.jpg", "cajas-0.jpg", "cajas-2.jpg", "cajas-3.jpg", "cajas-4.jpg", "cajas-alt.jpg",
    "cartagena-7.jpg", "cartagena-8.jpg", "chicamocha-2.jpg", "chicamocha-3.jpg", "cocora-0.jpg", "cocora-4.jpg", "cotopaxi-0.jpg", "cotopaxi-3.jpg",
    "cotopaxi-4.jpg", "cotopaxi-5.jpg", "cuenca-2.jpg", "cuenca-3-view.jpg", "cuenca-6-view.jpg", "filandia-1.jpg", "filandia-3.jpg", "guatape-4.jpg",
    "latacunga-1-hd.jpg", "latacunga-3-hd.jpg", "otavalo-2.jpg", "otavalo-7.jpg", "quilotoa-0.jpg", "quilotoa-3.jpg", "quilotoa-5.jpg",
    "quilotoa-7.jpg", "quito-6-view.jpg", "quito-7-view.jpg", "quito-8.jpg", "quito-9.jpg", "rosario-3.jpg", "rosario-5.jpg", "rosario-6.jpg",
    "salento-3.jpg", "salento-5.jpg", "tababela-1-hd.jpg", "tababela-2-hd.jpg", "villa-de-leyva-0.jpg", "zipaquira-0.jpg", "zipaquira-5.jpg",
  ].map(name => "photos/" + name));
  // Sights whose second photo shows them better than the first.
  const better = {
    "barranquilla/0": "audio-carroza.jpg", "bogota/5": "audio-muisca-raft.jpg", "bogota/9": "audio-eje-ninth.jpg",
    "cartagena/7": "audio-palenque-statue.jpg", "cartagena/8": "audio-popa-court.jpg", "chicamocha/2": "audio-chicamocha-sculpture.jpg",
    "chicamocha/3": "audio-guane-pottery.jpg", "cocora/0": "audio-wax-trunks.jpg", "filandia/3": "audio-filandia-fields.jpg",
    "rosario/3": "audio-bocachica.jpg", "villa-de-leyva/0": "audio-villa-plaza.jpg", "zipaquira/0": "audio-salt-altar.jpg",
    "zipaquira/5": "audio-zipaquira-square.jpg", "cajas/0": "audio-cajas-lake.jpg", "cotopaxi/3": "audio-limpio-path.jpg",
    "cuenca/2": "audio-pumapungo-baths.jpg", "otavalo/7": "audio-animal-market.jpg", "quito/7": "quito-7.jpg", "quito/8": "audio-iqon.jpg",
    "quito/9": "audio-teleferiqo.jpg",
  };
  const measurePhotos = ids => Promise.all(ids.flatMap(id => [id, ...(G(id)?.sights || []).map((_, i) => id + "/" + i)]).flatMap(key => Photos.printList(key).slice(0, key.includes("/") ? 1 : 9)).map(p => new Promise(done => {
    if (ratios.has(p[0])) return done();
    const img = new Image();
    img.onload = () => { ratios.set(p[0], img.naturalWidth / img.naturalHeight); done(); };
    img.onerror = done;
    setTimeout(done, 5000);
    img.src = p[0];
  })));
  // Each chapter of the A5 book ends with a map of its numbered sights, drawn by scripts/local-maps.py.
  const localMaps = new Map();
  const loadMaps = ids => Promise.all(ids.map(async id => {
    if (localMaps.has(id)) return;
    const svg = await fetch(`map/local/${id}.svg`).then(r => r.ok ? r.text() : "").catch(() => "");
    if (svg.startsWith("<svg")) localMaps.set(id, svg);
  }));
  const localMap = (id, m) => {
    const svg = localMaps.get(id), missing = (/data-missing="([^"]*)"/.exec(svg)?.[1] || "").split(" ");
    const rows = G(id).sights.map((s, i) => `<li${missing.includes(String(i + 1)) ? ' class="off"' : ""}><b>${i + 1}</b><span>${esc(s.n.replace(/ \(.*\)$/, ""))}</span><i data-sight="${id}/${i}"></i></li>`);
    add("bk-local", `<div class="bk-in">${H(3, "bk-gt bk-sec", "Map")}${svg}<ol class="bk-sights" style="--rows:${Math.ceil(rows.length / 2)}">${rows.join("")}</ol></div>`, { ...m, key: "map-" + id }).section = "";
  };
  const sightList = id => `<ol class="bk-sights${G(id).sights.length > 8 ? " many" : ""}">${G(id).sights.map((s, i) =>
    `<li><b>${i + 1}</b><span>${esc(s.n.replace(/ \(.*\)$/, ""))}</span><i data-sight="${id}/${i}"></i></li>`).join("")}${localMaps.has(id) ? `<li><b></b><span>Map</span><i data-pg="map-${id}"></i></li>` : ""}</ol>`;
  const stopA5 = (id, c, tail, meta) => {
    const p = by[id], g = G(id), o = p.option, essay = PLACE_ESSAYS[id];
    const {start,rows} = introduction(id);
    const plate = add("bk-plate", `${opens[id] ? `<div class="bk-art">${shot(opens[id][0], 1920, sh(p.n), opens[id][1])}</div>` : pic(id)}<div class="bk-card">
      <small>${esc(p.c)} · ${metres(ALT[id])}</small>
      ${H(2, "bk-t2", mapName(full(p), p.n.replace(/ \(.*\)/, "")))}
      <p class="bk-lede">${esc(essay.lead)}</p>
      ${o ? `<p class="bk-when">${esc(p.when)}</p>` : ""}
      <div class="bk-orient">${g ? sightList(id) : `<div>${start.map(t => `<p>${t}</p>`).join("")}</div>`}<div class="bk-where"></div></div>
    </div>`, { ...meta, key: "p-" + id, bare: 1 });
    if (focus[id]) plate.querySelector(".bk-ph")?.style.setProperty("object-position", `50% ${focus[id]}%`);
    BookletLocator(plate.querySelector(".bk-where"), p, guidePlaces, sh);
    GuideLinks.annotate(plate, GuideLinks.get(id), "p", reserveFolio(id));
    curl(plate);
    const row = (label, text) => text ? `<div class="bk-it"><p><b>${label}</b> ${esc(text)}</p></div>` : "";
    const sec = (title, rows) => rows.length ? [H(3, "bk-gt bk-sec", title), ...rows] : [];
    const practical = (g
      ? [row("Getting there", p.how), row("Getting around", g.around), row("Weather", g.climate.t), row("Safety", g.safe), row("Good to know", p.tip),
         row("Planning", (o || p.transit) && p.guide.join(" "))]
      : [row("Getting there", p.how), row("Safety", o?.safe), row("Planning", p.guide.join(" ")),
         ...(o ? [] : [row("At this stop", p.todo.join(" ")), row("Good to know", p.tip)])]).filter(Boolean);
    if (tail && g) practical.push(...g.tips.map(t => `<div class="bk-it"><p>${esc(t)}</p></div>`));
    const items = [
      ...(g ? start.map(t => formatted(t)) : []),
      ...rows,
      `<p class="bk-refs"><b>Sources</b> ${chapterSources(id, essay).map(([label, url]) => a(url, esc(label))).join("; ")}</p>`,
      ...sec("Practical", practical)
    ];
    if (o) items.push(...sec(esc(o.title), [`<div class="bk-it"><p>${esc(p.tip)}</p></div>`,
      ...o.steps.map(s => `<div class="bk-wp"><b>${esc(s.at)}</b><p>${esc(s.t)}</p></div>`),
      row("Places to visit", p.todo.join(" ")),
      `<p class="bk-refs"><b>Further reading</b> ${o.src.map(([name, url]) => a(url, esc(name))).join("; ")}</p>`]));
    const m = { ...meta, destination: id, opening: "History & architecture" };
    const { items: visits, places } = g ? sightItems(id, tail) : { items: [], places: [] };
    if (visits.length) items.push(...sec("What to see", visits));
    // Set the chapter a few ways and keep the best: large photos are worth some paper.
    const from = pages.length, strip = g ? facts(p) : "";
    const set = (skip, limit, apart, snug = "") => {
      heroes = { skip, limit, seen: 0, used: 0 };
      columns("c2 bk-essay" + snug, "", "", apart ? items : [...items, ...places], m, strip);
      if (apart) columns("c2 bk-addr" + snug, "", "", places, { ...m, opening: "Where to eat" });
      const count = pages.length - from, made = pages.splice(from);
      // How far the text runs down the last page.
      const rest = made.at(-1).querySelector(".bk-end-notes"), last = rest ? 1 - rest.offsetHeight / rest.parentElement.offsetHeight : 1;
      // How much of each page is left white at the foot, beyond an ordinary margin.
      const white = made.reduce((sum, page) => sum + Math.max(0, emptyFoot(page) - .1), 0);
      made.forEach(page => page.remove());
      return { made, used: heroes.used, seen: heroes.seen, cost: count + white * .8 - Math.min(3, heroes.used) * .45 - Math.max(0, heroes.used - 3) * .2 + (apart ? .25 : 0) + (snug ? .5 : 0), last };
    };
    // A handful of addresses does not need a page of its own.
    const homes = places.length >= 8 ? [true, false] : [false];
    const tries = homes.map(apart => set(0, 9, apart));
    const most = Math.max(...tries.map(t => t.used));
    for (const apart of homes) for (let skip = 0; skip < Math.min(3, most); skip++) for (let limit = skip ? 1 : 0; limit <= most; limit++) tries.push(set(skip, limit, apart));
    const least = (a, b) => b.cost < a.cost ? b : a;
    // The last page is not full: smaller photos may save it.
    if (tries.reduce(least).last < .8) for (const apart of homes) for (let limit = 0; limit <= most; limit++) tries.push(set(0, limit, apart, " snug"));
    const best = tries.reduce(least);
    root.append(...best.made);
    pages.push(...best.made);
    if (g && localMaps.has(id)) localMap(id, meta);
  };
  // The share of the text area that stays empty below the last line.
  const emptyFoot = page => {
    const cols = page.querySelector(".bk-cols"), box = page.querySelector(".bk-in").getBoundingClientRect();
    if (cols.querySelector(".bk-end-notes") || cols.nextElementSibling) return .15;
    const low = Math.max(0, ...Array.from(cols.children, e => e.getBoundingClientRect().bottom));
    return Math.max(0, cols.getBoundingClientRect().bottom - low) / box.height;
  };
  const sightFacts = (facts, cls = "") => facts.length ? `<dl class="bk-facts${cls}">${facts.map(([label, text]) =>
    `<div><dt>${esc(label)}</dt><dd>${esc(text)}</dd></div>`).join("")}</dl>` : "";
  const sightItems = (id, tail) => {
    const S = G(id).sights;
    // The title, reading, figures and practical route share one catalogue entry.
    const items = [];
    let number = 0, feature = "";
    S.forEach((s, i) => {
      const key = id + "/" + i, edited = GuideEdition.get(key);
      const v = SIGHT[id + "/" + i], F = [...(v?.facts || [])];
      const date = F.findIndex(([label]) => /^(Built|Formed|Since|Opened|Founded|Made)$/.test(label));
      if (date > 1) F.splice(1, 0, ...F.splice(date, 1));
      const second = a5() && better[key] && [...Object.values(edited.photos || {}), edited.detail].find(q => q?.image[0] === "photos/" + better[key]);
      const opening = second || edited.webCover || edited.opening;
      const listed = Photos.printList(id + "/" + i)[0], drop = a5() && (weak.has((opening?.image || listed)?.[0]) || key === "medellin/1"); // its photo already illustrates the cable car
      const photo = state.pics !== "draw" && !edited.inlineCover && !drop && listed;
      const caption = photo && (opening?.caption || opening?.alt || photo[4]);
      const name = H(3, "bk-dt", mapName(s.q, s.n));
      const serial = `<span>${twoDigits(++number)}</span>`;
      const heading = `<div class="bk-sight-title">${serial}${name}</div>`;
      // A deliberately different view (e.g. the Guatapé inlets) replaces
      // the normal opening photograph instead of occupying a second slot.
      const art = edited.inlineCover || drop ? "" : photo && opening
        ? inset(opening,edited.name,true)
        : sightPic(id, i, "", 960);
      const figure = !art ? "" : `<div class="bk-figure"><div class="bk-sgp">${art}</div>
        ${caption ? `<small class="bk-caption">${esc(caption)}</small>` : ""}</div>`;
      const story = [];
      const lead = number === 1 && !a5() && !!figure;
      const wide = !opening && isPanorama(photo);
      const ratio = wide ? ` style="--photo-ratio:${photo[3]}/${photo[6]}"` : "";
      // The A5 pages open with what a visitor needs: time, price and hours. The history follows in the same table.
      const practical = a5() ? sightFacts(edited.facts, " bk-prac") : "";
      const shape = opening ? GuideManuscript.sizes[opening.image[0]]?.reduce((w, h) => w / h) : ratios.get(photo?.[0]);
      // Only a photo with enough detail for the full width can take it.
      const hero = a5() && photo && !edited.inlineCover && shape > 1.2 && printed((opening?.image || photo)[0])?.[0] >= 960 ? " data-hero" : "";
      const plate = `<div data-guide="${id}/${i}" class="bk-sv${lead ? " bk-feature" : ""}${wide ? " bk-wide" : ""}"${ratio}${hero}>${heading}${figure}${practical}${sightFacts(F)}</div>`;
      if (lead) feature = plate;
      else story.push(plate);
      story.push(...reading(key));
      if (!a5()) story.push(`<small class="bk-hours">${esc(edited.facts.map(([,text]) => text).join(" · "))}</small>`);
      if (edited.sources.length && !GuideEdition.sheet(key)) {
        const refs = edited.sources.slice(0,2).map(([label,url]) => a(url,esc(label)));
        story.push(`<small class="bk-citations">Sources · ${refs.join(" · ")}</small>`);
      }
      if (tail) {
        for (const [visit,canonical] of Object.entries(GuideManuscript.aliases)) {
          if (key !== canonical) continue;
          const guide = ONE[visit], route = routeFor(visit);
          story.push(`<div class="bk-h3 bk-subhead" data-guide="${visit}">${esc(route?.n || "Visiting")}</div>`,
            ...routeItems(guide,route));
        }
      }
      items.push(...story);
    });
    const rest = more(id, tail);
    items.push(...rest.items);
    return { items, places:rest.places, feature };
  };
  const sights = (id, m, tail, extra) => {
    const { items, feature } = sightItems(id, tail);
    const tips = tail ? G(id).tips.map(t => `<div class="bk-it"><p>${esc(t)}</p></div>`) : [];
    if (extra.length || tips.length) items.push(H(3, "bk-gt bk-sec", "Local tips"), ...extra, ...tips);
    columns("c2", "What to see", esc(sh(by[id].n)), items, m, feature);
  };
  const money$ = n => n ? "$".repeat(n) : "";
  // Illustrative dish photos belong only in the website galleries.
  const venuePhotos = e => {
    if (state.pics === "draw" || a5()) return "";
    const photos = Photos.get("venue/" + e[0]).filter(p => ["venue", "hotel", "area"].includes(p[4]));
    if (!photos.length) return "";
    const images = photos.map(([url, , source, , kind], i) => {
      const caption = kind === "area" ? `<span>${Photos.venueLabel(kind)}</span>` : "";
      return a(source, `<img src="${esc(url)}" alt="${esc(e[0])} · ${i + 1}">${caption}`);
    }).join("");
    return `<div class="bk-pair">${images}</div>`;
  };
  const entry = (e, kind, description) => {
    const food = kind === "eat", info = e[6], type = (food ? EATS : STAYS)[info.type][0];
    const detail = [type, info.area, info.friend && "Friends’ pick"].filter(Boolean).join(" · "), price = money$(food ? e[4] : info.level);
    const stays = !food && links.dates && staysFor(by[e[1]], state.key);
    const dates = info.booked ? a(e[5], "Booked, see the listing") : stays && (stays.length ? stays.map(n => a(availability(e, n), dm(n[0]))).join(" · ") : a(availability(e, null), "Check dates"));
    return `<div class="bk-e${description ? " big" : ""}">
      <p class="bk-name"><b>${venueName(e)}</b>${info.rare ? ico("star") : ""}${price ? `<i>${price}</i>` : ""}</p>
      <small>${details(esc(detail), dates, food && links.names && info.menu && a(info.menu, "Menu"))}${siteIcon(e)}</small>
      ${venuePhotos(e)}
      ${description ? `<p>${esc(description)}</p>` : ""}
    </div>`;
  };
  const step = (q, i) => `<div class="bk-wp"><b>${twoDigits(i + 1)}</b><p><b>${esc(q.n)}</b> ${esc(q.t || "")}</p></div>`;
  const routeFor = key => {
    const edited = GuideEdition.get(key);
    return edited.visits.find(v => v.n === (DO.find(d => d[0] === key)?.[1] || MUSEUMS.find(m => m.id === key)?.n)) || edited.visits[0];
  };
  const routeItems = (guide,route,custom = false) => {
    const steps = route ? route.steps.map(([n,t]) => ({n,t})) : guide.steps;
    return [...(custom ? [] : steps.map(step)),
      ...(route?.notes || guide.know).slice(0, 3).map(([k, t]) => `<div class="bk-it"><p><b>${esc(k)}</b> ${esc(t)}</p></div>`)];
  };
  const more = (id, tail) => {
    // A5 keeps the addresses apart, so they can start on a new page.
    const g = G(id), items = [], places = a5() ? [] : items;
    const section = (name, rows, key, list = places) => {
      const ref = key ? ` data-ref="${key}-${id}"` : "";
      if (rows.length) list.push(`<div role="heading" aria-level="3" class="bk-gt bk-sec"${ref}>${name}</div>`, ...rows);
    };
    const effort = ["", "Easy", "Moderate", "Hard"];
    const activity = (type, name, q, facts, opening) => `<div class="bk-activity">
      ${H(4, "bk-dt", mapName(q, name))}
      <small>${esc(details(type, ...facts))}</small>${opening}
    </div>`;
    const visit = (key, opening) => {
      if (!ONE[key] || GuideEdition.key(key) !== key) return [];
      const edited = GuideEdition.get(key), [first,...rest] = reading(key);
      const intro = opening(`<div data-guide="${key}" class="bk-it">${first}</div>`);
      return [intro,inset(edited.opening,edited.name),...rest,
        ...(tail ? routeItems(ONE[key],routeFor(key),edited.html) : [])].filter(Boolean);
    };
    const sites = { church: "Church", fort: "Fortress", building: "Architecture", ruin: "Ruins" };
    section("What to do", [
      ...DO.filter(d => d[2] === id).flatMap(d => visit(d[0], intro => activity(d[3], d[1], ACTIVITY_MAP[d[0]] || full(by[id]), [effort[d[5]], d[7]], intro))),
      ...MUSEUMS.filter(m => m.p === id).flatMap(m => visit(m.id, intro => activity(sites[KIND[m.id]] || "Museum", m.n, m.n + ", " + full(by[id]), [m.open, m.fee], intro))),
      ...(id === "bogota" ? ["walk-brick","walk-sunset"].flatMap(key => {
        const walk = GuideManuscript.extras[key], [first,...rest] = reading(key);
        return [activity("Walk",walk.name,full(by[id]),[walk.time],`<div data-guide="${key}">${first}</div>`), ...rest];
      }) : []),
      ...(tail ? g.walks : []).flatMap(w => {
        const [first, ...rest] = w.route.map(step);
        return [activity("Walk", w.n, w.q || w.route[0]?.ll?.join(",") || full(by[id]), [w.h, effort[w.grade], w.start && "Start: " + w.start], first || ""), ...rest];
      })
    ], "do", items);
    if (!tail) return {items,places:[]};
    section("Local food", id === "bogota" ? customCopy(GuideManuscript.extras["bogota-food"].html) : g.eat.map(e => `<div class="bk-e big"><p class="bk-name"><b>${esc(e.n)}</b></p><p>${esc(e.t)}</p></div>`));
    section("Where to eat", EAT.filter(e => e[1] === id).map(e => entry(e, "eat", e[2])), "eat");
    // Beds are booked before the trip: the website lists them, the A5 book leaves them out.
    if (!a5()) section("Where to sleep", STAY.filter(e => e[1] === id).map(e => entry(e, "sleep", e[3])), "sleep");
    section("From friends", (FRIENDS[id] || []).flatMap(([group, rows]) => rows.map(([name, note, link]) =>
      `<div class="bk-e big"><p class="bk-name"><b>${/^(#|https:|$)/.test(link) ? esc(name) : mapName(link, name)}</b></p><p>${esc(note || group)}</p></div>`)));
    return { items, places };
  };

  const kind = k => /^(fly|bus|drive|taxi|boat|jeep|train|cable)$/.test(k) ? "go" : /eat|coffee|market/.test(k) ? "eat" : /sleep|relax|check/.test(k) ? "off" : "do";
  // 5:00 to 23:00. Night is grey at both ends; what you do is a solid block, a meal an outline, a journey a line
  const bar = L => { const X = m => Math.min(100, Math.max(0, (m - 300) / 10.8)), I = L.map((s, i) => { const a = X(DP.mins(s.at)), n = L[i + 1] ? X(DP.mins(L[i + 1].at)) : 100, w = Math.max(1, Math.min(n - a, X(DP.mins(s.at) + (s.min || 60)) - a)); return { s, a, w, k: kind(s.k) }; });
    return `<div class="bk-bar"><div class="bk-tr"><u style="left:0;width:${X(360)}%"></u><u style="left:${X(1095)}%;right:0"></u>${[9, 12, 15, 18, 21].map(h => `<em style="left:${X(h * 60)}%"></em>`).join("")}${I.map(({ s, a, w, k }) => `<i class="k-${k}" style="left:${a.toFixed(2)}%;width:${w.toFixed(2)}%">${w > (k == "go" ? 3.4 : 3.6) ? `<span>${ico(s.k)}</span>` : ""}</i>`).join("")}</div><p>${[6, 9, 12, 15, 18, 21].map(h => `<span style="left:${X(h * 60)}%">${h}:00</span>`).join("")}</p></div>`; };
  const lasts = m => m >= 600 || !m ? "" : m < 60 ? m + " min" : Math.floor(m / 60) + " h" + (m % 60 ? " " + m % 60 : "");
  const stepText = (s, entries) => {
    if (!entries.length) {
      const q = (s.r?.startsWith("do:") && ACTIVITY_MAP[s.r.slice(3)]) || s.q || DP.sight(s.r)?.s.q;
      return mapName(q, s.t);
    }
    if (s.r?.startsWith("eat:")) return venueName(entries[0], s.t);
    let offset = 0, text = "";
    for (const e of entries) {
      const start = s.t.indexOf(e[0], offset);
      if (start < 0) continue;
      text += esc(s.t.slice(offset, start)) + venueName(e);
      offset = start + e[0].length;
    }
    return text + esc(s.t.slice(offset));
  };
  const dayStep = (s, p) => {
    const visit = ["eat", "coffee", "market", "sleep"].includes(s.k);
    const entries = visit ? DP.venues(s, p) : [];
    return `<li class="k-${kind(s.k)}"><p class="bk-tm"><b>${s.at}</b>${lasts(s.min)}${entries.map(siteIcon).join("")}${ico(s.k)}</p><p class="bk-tt">${stepText(s, entries)}</p>${s.why ? `<p class="bk-w">${esc(s.why)}</p>` : ""}</li>`;
  };
  const dayBox = d => { const e = document.createElement("div"); e.className = "bk-d z-" + z(d.p); e.innerHTML = `<div class="bk-dh"><b>${+d.t.slice(8)}</b><div><p>${fmt(d.t, { weekday: "long" })}, ${fmt(d.t, { month: "long" })}</p>${H(3, "bk-dt", esc(d.n))}<p class="bk-dm"><span>${ico("pin")}${mapName(full(by[d.p]), sh(by[d.p].n))}, ${metres(ALT[d.p])}</span>${d.way ? `<span>${ico(/plane|fly|flight/i.test(d.way) ? "fly" : /boat/i.test(d.way) ? "boat" : "drive")}${esc(d.way)}</span>` : ""}${d.h ? `<span>${ico("sleep")}${mapName("Hotels in " + full(by[d.h]), sh(by[d.h].n))}</span>` : ""}</p></div></div>${d.L.length ? `${bar(d.L)}<ol class="bk-ss">${d.L.map(s => dayStep(s, d.p)).join("")}</ol>` : `<div class="bk-free"><p>A free day. Write your own.</p></div>`}${d.rain || d.cost ? `<div class="bk-df">${d.rain ? `<p>${ico("rain")}<span>${esc(d.rain)}</span></p>` : ""}${d.cost ? `<p>${ico("money")}<span>${esc(d.cost)}</span></p>` : ""}</div>` : ""}`; e.day = d; return curl(e); };
  // two days on a page when they fit; words about journeys and meals go first. What is left becomes a picture
  let seenK = []; const dayPages = (D, m, C) => { let i = 0; while (C && i < D.length) { const c = C.find(c => c.D.includes(D[i])), b = add("bk-days t1 t2 t3", '<div class="bk-in"></div>', { ...m, tab: c.k, z: z(D[i].p), head: c.n }).firstChild; for (; i < D.length; i++) { b.append(dayBox(D[i])); if (over(b) && b.children.length > 1) { b.lastChild.remove(); break; } } b.insertAdjacentHTML("beforeend", '<div class="bk-dots"></div>'); } while (i < D.length) { const p = add("bk-days", '<div class="bk-in"></div>', { ...m, z: z(D[i].p) }), b = p.firstChild; let n = 0;
      b.append(dayBox(D[i])); n = 1; if (over(b)) b.classList.add("t1"); if (over(b)) b.classList.add("t2");
      if (D[i + 1]) { const was = b.className, e = dayBox(D[i + 1]); b.append(e); for (const c of ["", "t1", "t2"]) { b.className = "bk-in " + c; if (c == "t2") b.classList.add("t1"); if (!over(b)) break; } if (over(b)) { e.remove(); b.className = was; } else n = 2; }
      const left = foot(b) - b.getBoundingClientRect().top - [...b.children].reduce((a, e) => a + e.offsetHeight, 0), box = n == 2 ? 0 : left;
      if (box > mm(42) && state.pics !== "draw") {
        const id = D[i].p;
        if (Photos.printList(id).some(p => !credits.has(p[0]))) {
          b.insertAdjacentHTML("afterbegin", pic(id, "fill"));
          b.classList.add("solo");
          if (over(b)) { credits.delete(b.querySelector(".bk-ph").dataset.u); b.firstChild.remove(); b.classList.remove("solo"); }
        }
        if (!b.classList.contains("solo")) b.insertAdjacentHTML("beforeend", '<div class="bk-dots"></div>');
      } else if (box > mm(42)) { const d = D[i], C = [...d.L.map(q => DP.sight(q.r)).filter(Boolean).sort((q, r) => (Photos.list(r.id + "/" + r.n).length ? 1 : 0) - (Photos.list(q.id + "/" + q.n).length ? 1 : 0)), ...(G(d.p)?.sights || []).map((s, n) => ({ s, id: d.p, n }))], old = q => seenK.lastIndexOf(q.s.kind), s = C.find(q => old(q) < 0) || C.slice().sort((q, r) => old(q) - old(r))[0]; if (s) seenK.push(s.s.kind); b.insertAdjacentHTML("afterbegin", s ? sightPic(s.id, s.n, "fill", 1920) : pic(d.p, "fill")); b.classList.add("solo"); if (over(b)) { b.firstChild.remove(); b.classList.remove("solo"); } }
      i += n; } };

  /* columns that fill one after another, over as many pages as needed */
  // An A5 table may run on into the next column, a picture may not.
  const fragmented = cols => a5() ? Array.from(cols.querySelectorAll(".bk-sight-title,.bk-figure,.bk-prac,.bk-step,.bk-inset,.guide-plate,.edition-study")).some(node => node.getClientRects().length > 1) :
    Array.from(cols.children).some(node =>
    node.matches(".bk-sv,.bk-sketch,.bk-inset,.guide-plate,.edition-study") && node.getClientRects().length > 1);
  const spills = cols => cols.scrollWidth > cols.clientWidth + 2 || cols.scrollHeight > cols.clientHeight + 2;
  const columns = (cls, title, lead, items, m, feature = "") => {
    const start = pages.length;
    flow(cls, title, lead, items, m, feature);
    const last = pages.at(-1).querySelector(".bk-cols");
    const halfEmpty = last.lastElementChild?.getBoundingClientRect().right < last.getBoundingClientRect().left + last.clientWidth / 2;
    if (!a5() && pages.length - start > 1 && (last.children.length <= 5 || halfEmpty)) {
      // Only trade space for a tighter setting if it saves a page.
      const original = pages.splice(start);
      original.forEach(p => p.remove());
      flow(cls + " tight", title, lead, items, m, feature);
      if (pages.length - start >= original.length) {
        pages.splice(start).forEach(p => p.remove());
        root.append(...original);
        pages.push(...original);
      }
    }
    if (m.destination) {
      const chapter = pages.slice(start);
      chapter.forEach(p => finishColumns(p.querySelector(".bk-cols"), p === chapter.at(-1)));
      runningHeads(chapter, m.opening);
    }
  };
  // Let the photos on a page grow a little, so both columns end near the foot of the page and level with each other.
  const level = (cols, fits) => {
    const box = cols.getBoundingClientRect(), middle = box.left + box.width / 2, flexible = !!cols.querySelector(".bk-sgp,.bk-inset");
    const hero = cols.previousElementSibling?.matches(".bk-hero") && !cols.previousElementSibling.matches(".bk-wide");
    let best = null;
    const measure = () => {
      let left = box.top, right = box.top;
      for (const e of cols.children) for (const r of e.getClientRects()) if (r.height) {
        if (r.left < middle - 4) left = Math.max(left, r.bottom);
        if (r.right > middle + 4) right = Math.max(right, r.bottom);
      }
      const end = cols.getBoundingClientRect().bottom;
      return Math.abs(left - right) + .45 * (2 * end - left - right);
    };
    const set = (grow, tall, fill) => {
      cols.style.setProperty("--grow", grow + "mm");
      cols.previousElementSibling?.style.setProperty("--tall", tall + "mm");
      cols.style.columnFill = fill;
    };
    for (const tall of hero ? [0, 5, 10, 15] : [0]) for (const grow of flexible ? [0, 3, 6, 9, 12, 15] : [0]) for (const fill of ["", "balance"]) {
      set(grow, tall, fill);
      if (!fits()) continue;
      const score = measure() + mm(grow * .15);
      if (!best || score < best.score) best = { score, grow, tall, fill };
    }
    best ||= { grow: 0, tall: 0, fill: "" };
    set(best.grow, best.tall, best.fill);
  };
  const finishColumns = (cols, last) => {
    if (!cols.children.length) return;
    const body = cols.parentElement;
    const fits = () => cols.clientHeight > 0 && !spills(cols) && !fragmented(cols);
    const depth = () => cols.getBoundingClientRect().bottom - Math.max(...Array.from(cols.children, e => e.getBoundingClientRect().bottom));
    // Once page breaks are known, give a sight that has a page to itself
    // the same two-column treatment as the opening plate.
    const first = cols.firstElementChild;
    const lead = cols.previousElementSibling?.matches(".bk-feature");
    const alone = !cols.querySelector(".bk-sec") && cols.querySelectorAll(".bk-sv").length === (lead ? 0 : 1);
    if (!a5() && !body.querySelector(".bk-drawing") && !lead && alone && first.matches(".bk-sv") && cols.children.length > 1) {
      first.classList.add("bk-feature");
      cols.before(first);
      if (!fits()) {
        first.classList.remove("bk-feature");
        cols.prepend(first);
      }
    }
    if (!a5() && alone && cols.previousElementSibling?.matches(".bk-feature")) {
      body.classList.add("bk-roomy");
      if (!fits()) body.classList.remove("bk-roomy");
    }
    if (a5()) {
      level(cols, fits);
      // A text of three lines cannot be divided without leaving one alone.
      for (const p of cols.querySelectorAll("p")) {
        const parts = p.getClientRects();
        if (parts.length < 2 || parts[parts.length - 1].height > parts[0].height * .6 || parts[0].height > parts[parts.length - 1].height * 2.4) continue;
        p.style.breakInside = "avoid";
        if (!fits()) p.style.breakInside = "";
      }
    }
    else if (cols.children.length > 1) {
      cols.style.columnFill = "balance";
      if (!fits()) cols.style.columnFill = "";
    }
    if (!a5() && depth() > mm(29) && !body.classList.contains("bk-roomy")) {
      cols.classList.add("bk-relaxed");
      if (!fits()) cols.classList.remove("bk-relaxed");
    }
    if (!last) return;
    // A row of notes is useful only if several lines fit. Let the columns
    // reflow with that space reserved, and back out if an entry would spill.
    const room = depth() - mm(8);
    if (room < mm(55)) return;
    const notes = document.createElement("div");
    notes.className = "bk-end-notes";
    notes.style.height = Math.floor(room) + "px";
    notes.innerHTML = `<span>Notes</span><div class="bk-dots"></div>`;
    cols.after(notes);
    if (!fits()) notes.remove();
  };
  // A page can open with a restaurant on the left and a hotel on the right.
  // Read column fragments after pagination, including paragraphs split in two.
  const runningHeads = (chapter, section = "What to see") => {
    // A5 has one plain head on a page: the place on the left, the section on the right.
    if (a5()) {
      chapter.forEach((p, i) => {
        const body = p.querySelector(".bk-in"), titles = body.querySelectorAll(".bk-sec");
        const top = body.firstElementChild.matches(".bk-cols") ? body.firstElementChild.firstElementChild : body.firstElementChild;
        // A page that opens with a section title needs no head repeating it.
        p.section = !i || top?.matches(".bk-sec") ? "" : (titles[0]?.textContent || section);
        if (titles.length) section = titles[titles.length - 1].textContent;
      });
      return;
    }
    let subject = "";
    for (const p of chapter) {
      const cols = p.querySelector(".bk-cols");
      const midpoint = cols.getBoundingClientRect().left + cols.clientWidth / 2;
      const feature = p.querySelector(".bk-feature .bk-dt");
      if (feature) subject = feature.textContent;
      const heads = [];
      for (const item of cols.children) {
        const heading = item.querySelector(".bk-dt");
        if (item.matches(".bk-sec")) {
          section = item.textContent;
          subject = "";
        } else if (heading) subject = heading.textContent;
        if (feature || p === chapter[0] || heads.length === 2) continue;
        for (const rect of item.getClientRects()) {
          const side = rect.left < midpoint ? 0 : 1;
          if (heads[side] !== undefined) continue;
          // A fresh heading already names the entry. Only label continuations.
          heads[side] = heading || item.matches(".bk-sec") ? "" :
            `<b>${esc(section)}</b>${subject ? `<span>${esc(subject)}</span>` : ""}`;
        }
      }
      if (!heads.some(Boolean)) continue;
      if (heads[1] === heads[0]) heads[1] = "";
      cols.insertAdjacentHTML("beforebegin", `<div class="bk-running">${heads.map(h => `<div>${h}</div>`).join("")}</div>`);
    }
  };
  // A sight that starts a page gets the whole width: a large photo, then its facts in two columns.
  // It never leaves a gap, because the page break was already there.
  let heroes = { skip: 0, limit: 9, seen: 0, used: 0 };
  const promote = (page, cols) => {
    const sec = cols.firstElementChild?.matches(".bk-sec") ? cols.firstElementChild : null;
    const plate = sec ? sec.nextElementSibling : cols.firstElementChild;
    if (!plate?.matches("[data-hero]") || heroes.used >= heroes.limit || heroes.seen++ < heroes.skip) return false;
    plate.classList.add("bk-hero");
    cols.before(...[sec, plate].filter(Boolean));
    if (cols.clientHeight > mm(52) && !spills(cols) && !fragmented(cols)) return !!++heroes.used;
    plate.classList.remove("bk-hero");
    cols.prepend(...[sec, plate].filter(Boolean));
    return false;
  };
  const flow = (cls, title, lead, items, m, feature) => {
    let page, cols;
    const next = first => {
      const header = first && title ? `<div class="bk-sh${m.destination ? " bk-locator" : ""}">${H(2, "bk-t2", title)}${lead ? `<p>${lead}</p>` : ""}</div>` : "";
      page = add("bk-dir " + cls, `<div class="bk-in">${header}${first ? feature : ""}<div class="bk-cols"></div></div>`, m);
      cols = page.querySelector(".bk-cols");
    };
    const full = () => spills(cols) || fragmented(cols);
    const across = step => {
      // The facts of a sight that opens with these views run across the page as well.
      const plate = step.previousElementSibling, bare = plate?.matches(".bk-sv") && !plate.querySelector(".bk-figure");
      step.classList.add("bk-across");
      if (bare) plate.classList.add("bk-span");
      if (full()) {
        step.classList.remove("bk-across");
        plate?.classList.remove("bk-span");
      }
      return step.matches(".bk-across");
    };
    next(true);
    // CSS keeps headings with their text across columns. Carry the same
    // groups across physical pages, including a sight's last lines and hours.
    const nodes = items.map(html => {
      const wrapper = document.createElement("div");
      wrapper.innerHTML = html;
      return wrapper.firstElementChild;
    });
    if (m.city) {
      const city = GuideLinks.get(m.city);
      let subject = GuideLinks.get(page.querySelector("[data-guide]")?.dataset.guide) || city;
      let seen = new Set();
      for (const node of nodes) {
        const marker = node.dataset.guide || node.querySelector("[data-guide]")?.dataset.guide;
        if ((marker && !node.matches(".bk-drawing")) || node.matches(".bk-sec")) {
          subject = GuideLinks.get(marker) || city;
          seen = new Set();
        }
        if (node.matches(".bk-pp,.bk-wp,.bk-it,.bk-activity,section"))
          GuideLinks.annotate(node, subject, node.matches(".bk-pp") ? null : "p", reserveFolio(m.city), seen);
      }
    }
    nodes.forEach(curl);
    // Set as much of a text as the page holds and carry the rest over. Neither part is shorter than two lines.
    const divide = item => {
      const text = item.matches(".bk-pp,.bk-refs") ? item : item.matches(".bk-it,.bk-wp") ? item.querySelector("p") : null;
      if (!text || text.textContent.length < 170) return null;
      text.normalize();
      const whole = text.innerHTML, cuts = [];
      let length = 0;
      text.childNodes.forEach((node, i) => {
        if (node.nodeType === 3) for (const m of node.data.matchAll(/\s+(?=\S)/g)) cuts.push([i, m.index, length + m.index]);
        length += node.textContent.length;
      });
      const usable = cuts.filter(c => c[2] > 80 && length - c[2] > 80);
      const cut = ([i, offset]) => {
        text.innerHTML = whole;
        const range = document.createRange();
        range.setStart(text.childNodes[i], offset);
        range.setEnd(text, text.childNodes.length);
        return range.extractContents();
      };
      cols.append(item);
      let low = 0, high = usable.length;
      while (low < high) {
        const mid = (low + high) >> 1;
        cut(usable[mid]);
        if (full()) high = mid; else low = mid + 1;
      }
      if (!low) { text.innerHTML = whole; item.remove(); return null; }
      const rest = item.cloneNode(false);
      const tail = cut(usable[low - 1]);
      if (tail.firstChild?.nodeType === 3) tail.firstChild.data = tail.firstChild.data.trimStart();
      if (text === item) rest.append(tail);
      else {
        if (item.matches(".bk-wp")) rest.append(document.createElement("b"));
        const p = text.cloneNode(false);
        p.append(tail);
        rest.append(p);
      }
      rest.classList.add("bk-cont");
      rest.removeAttribute("id");
      return rest;
    };
    // A photo pushed to the second column leaves a hole in the first. Let the next text go before it.
    const settle = () => {
      const box = cols.getBoundingClientRect(), middle = box.left + box.width / 2;
      const second = [...cols.children].find(e => e.getBoundingClientRect().left > middle && e.getClientRects().length === 1);
      const before = second?.previousElementSibling;
      if (!before || box.bottom - before.getBoundingClientRect().bottom < mm(16)) return false;
      if (second.matches(".bk-sv:not(.bk-short,.bk-wide)") && second.querySelector(".bk-figure")) {
        second.classList.add("bk-short");
        if (second.getBoundingClientRect().left < middle) return true;
        second.classList.remove("bk-short");
      }
      if (!second.matches(".bk-inset") || second.moves > 3) return false;
      const text = second.nextElementSibling || nodes[at];
      if (!text?.matches(".bk-pp")) return false;
      second.moves = (second.moves || 0) + 1;
      if (second.nextElementSibling) text.after(second);
      else {
        second.remove();
        nodes.splice(at, 1, text, second);
      }
      return true;
    };
    // A sight at the foot of a page: photo and opening hours here, its history overleaf under its name.
    const parted = plate => {
      const past = plate.matches(".bk-sv") && plate.querySelector(".bk-figure") && plate.querySelector(".bk-prac+.bk-facts");
      if (!past) return null;
      const rest = document.createElement("div");
      rest.className = "bk-sv bk-past";
      rest.innerHTML = `<small class="bk-name-again">${plate.querySelector(".bk-dt").innerHTML}</small>`;
      rest.append(past);
      cols.append(plate);
      plate.classList.add("bk-short");
      if (!full()) return rest;
      plate.classList.remove("bk-short");
      plate.append(past);
      plate.remove();
      return null;
    };
    let hold = [], at = 0;
    const accept = item => {
      if (item.matches(".bk-gh,.bk-gt,.bk-subhead") || item.matches(".bk-sv") && !(a5() && item.querySelector(".bk-facts")) || a5() && item.matches(".bk-step")) hold.push(item);
      else {
        if (hold.some(el => el.className === "bk-gt")) page.meta = { ...m, key2: "sleep" };
        hold = [];
      }
    };
    while (at < nodes.length) {
      // Measure a run together. On overflow, search just its tail for the
      // last fitting prefix, leaving earlier columns in place.
      let end = at, fit = at, over = Math.min(at + 24, nodes.length);
      const put = n => {
        while (end > n) nodes[--end].remove();
        if (end < n) cols.append(...nodes.slice(end, n));
        end = n;
      };
      put(over);
      if (full()) {
        // The first fragment outside the page gives a close estimate.
        // Confirm it because removing an item can rebalance the columns.
        const edge = cols.getBoundingClientRect().right + 2;
        let guess = at;
        while (guess < over && nodes[guess].getBoundingClientRect().right <= edge) guess++;
        while (over - fit > 1) {
          const mid = guess > fit && guess < over ? guess : (fit + over) >> 1;
          put(mid);
          if (full()) over = mid;
          else fit = mid;
          guess = mid === fit ? mid + 1 : mid - 1;
        }
        put(fit);
      } else fit = over;
      while (at < fit) accept(nodes[at++]);
      if (a5() && fit < over) {
        if (cols.children.length && settle()) continue;
        const item = nodes[at], rest = divide(item) || cols.children.length && parted(item);
        if (rest) {
          nodes.splice(at, 1, item, rest);
          accept(nodes[at++]);
          next();
          continue;
        }
      }
      const alone = !cols.children.length && cols.previousElementSibling?.matches(".bk-hero") && cols.previousElementSibling;
      if (fit < over && alone) {
        // The next figure is too tall to share the page with a large photo. Go back to the ordinary size.
        const sec = alone.previousElementSibling?.matches(".bk-sec") && alone.previousElementSibling;
        alone.classList.remove("bk-hero");
        cols.append(...[sec, alone].filter(Boolean));
        hold = [alone];
        heroes.used--;
      } else if (fit < over) {
        const item = nodes[at++];
        if (item.matches(".bk-hours") && cols.lastElementChild?.matches(".bk-pp")) {
          hold.push(cols.lastElementChild);
        }
        // Two views that are too tall for the column go side by side across the page.
        if (a5() && item.matches(".bk-step.pair")) {
          cols.append(item);
          if (across(item)) { accept(item); continue; }
          item.remove();
          // Or the facts fill the foot of this page and the views open the next one.
          const plate = hold.at(-1);
          if (plate?.matches(".bk-sv") && !plate.querySelector(".bk-figure")) {
            plate.classList.add("bk-span");
            if (full()) plate.classList.remove("bk-span");
            else hold = [];
          }
        }
        // A slightly shorter photo often leaves room for the first lines about a sight.
        const short = a5() && hold.at(-1);
        if (short && short.matches(".bk-sv:not(.bk-hero,.bk-wide)") && short.querySelector(".bk-figure")) {
          short.classList.add("bk-short");
          cols.append(item);
          if (!full()) { accept(item); continue; }
          item.remove();
          short.classList.remove("bk-short");
        }
        if (a5() && item.matches(".bk-inset:not(.tall)")) {
          item.classList.add("bk-short");
          cols.append(item);
          if (!full()) { accept(item); continue; }
          item.remove();
          item.classList.remove("bk-short");
        }
        // Let the text run on and give the photo a place on the next page.
        if (a5() && item.matches(".bk-inset") && nodes[at]?.matches(".bk-pp") && cols.children.length) {
          nodes.splice(at - 1, 2, nodes[at], item);
          at--;
          continue;
        }
        const group = [...hold, item];
        next();
        cols.append(...group);
        if (a5() && item.matches(".bk-step.pair")) across(item);
        if (promote(page, cols)) hold = [];
        else accept(item);
      }
    }
  };
  const directory = ids => { const has = ids.filter(id => EAT.some(e => e[1] == id) || STAY.some(e => e[1] == id));
    columns(a5() ? "c2" : "c4", "Eat", "In the order of the trip. A star means: worth a detour. The dollar signs compare prices. Check opening days and prices for your dates.", [...has.flatMap(id => { const L = EAT.filter(e => e[1] == id).sort((q, s) => (s[6].rare || 0) - (q[6].rare || 0)); return L.length ? [`<div class="bk-gh z-${z(id)}">${mapName(full(by[id]), sh(by[id].n))}</div>`, ...L.map(e => entry(e, "eat"))] : []; }), '<div class="bk-gt">Sleep</div>', ...has.flatMap(id => { const L = STAY.filter(e => e[1] == id).sort((q, s) => (s[6].rare || 0) - (q[6].rare || 0)); return L.length ? [`<div class="bk-gh z-${z(id)}">${mapName(full(by[id]), sh(by[id].n))}</div>`, ...L.map(e => entry(e, "sleep"))] : []; })], { key: "eat", head: "Eat and sleep" }); };

  // Two facing pages of phrases, and one page to read a menu. The menu goes first when the next page is a right-hand one.
  const phrasebook = ids => {
    const here = new Set(ids.map(id => by[id].c === "Ecuador" ? "ec" : "co"));
    const local = L => L.filter(item => !item[2] || here.has(item[2]));
    const group = ([title, L, mark = ""]) => `<section class="${mark}">${H(3, "bk-h3", title)}
      <dl>${local(L).map(([en, es]) => `<div><dt>${esc(en)}</dt><dd lang="es">${esc(es)}</dd></div>`).join("")}</dl></section>`;
    const sounds = `<dl class="bk-sounds">${SOUNDS.map(([k, v]) => `<div><dt lang="es">${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
      <p class="bk-hint">Stress the vowel with an accent. Without one, stress the last syllable but one, or the last if the word ends in a consonant other than n or s.</p>`;
    const thousands = here.has("co") ? "Colombian prices run to thousands, with a point: 45.000 is cuarenta y cinco mil." : "";
    const dollars = here.has("ec") ? "Ecuador uses US dollars." : "";
    const numbers = `<ol class="bk-numbers">${NUMBERS.flatMap((n, i) => i % 2 ? [] : `<li><b>${n}</b><span lang="es">${NUMBERS[i + 1]}</span></li>`).join("")}</ol>
      <p class="bk-hint">${[thousands, dollars].filter(Boolean).join(" ")}</p>`;
    const say = () => {
      add("bk-say", `<div class="bk-in">${H(2, "bk-t2", "Say it in Spanish")}${sounds}${PHRASES[0].map(group).join("")}${numbers}</div>`, { key: "say", head: "Say it in Spanish" });
      add("bk-say", `<div class="bk-in">${PHRASES[1].map(group).join("")}</div>`, { head: "Say it in Spanish" });
    };
    const menu = () => add("bk-menu", `<div class="bk-in">${H(2, "bk-t2", "Read the menu")}<div class="bk-dishes">${MENU.filter(([, , only]) => !only || here.has(only)).map(([title, L, only]) =>
      `${H(3, only === "ec" && here.has("co") ? "bk-h3 new" : "bk-h3", title)}${local(L).map(([es, en]) => `<p><b lang="es">${esc(es)}</b> ${esc(en)}</p>`).join("")}`).join("")}</div></div>`, { key: "menu", head: "Read the menu" });
    for (const page of pages.length % 2 ? [say, menu] : [menu, say]) page();
  };
  const help = r => {
    const number = (country, n) => `<div><span>${country}</span><b>${n}</b></div>`;
    add("bk-sos", `<div class="bk-in">
      ${H(2, "bk-t2", "Emergency")}
      <div class="bk-sosn">
        ${number("Colombia", "123")}
        ${r === "all" || r === "two" ? number("Ecuador", "911") : ""}
      </div>
      <p class="bk-services">Police, ambulance, fire</p>
      <ul>
        <li>Go up slowly. With a bad headache, vomiting or trouble walking, go down and see a doctor.</li>
        <li>If someone wants your phone or bag, give it.</li>
        <li>Take taxis that your hotel or an app calls, above all after dark.</li>
        <li>Read the travel advice of your country again before each part of the trip.</li>
      </ul>
      <div class="bk-fill">${H(3, "bk-h3", "Personal details")}
        ${["Insurance number", "Embassy", "Blood type, allergies", "Call this person"].map(t => `<p><span>${t}</span></p>`).join("")}
      </div>
    </div>`, { key: "sos", head: "Emergency" });
  };
  const fill = () => pages.length % 2 !== 1;
  const noteBody = `<div class="bk-in">${H(2, "bk-h3", "Notes")}</div>`;
  const notes = m => add("bk-notes", noteBody, { ...m, key: 0, head: "Notes" });
  const back = ({ label, note, peak }) => {
    const { name, coords } = peaks[peak];
    add("bk-back", `
      <img class="bk-jacket-art" src="art/${peak}-plan.svg" alt="${name}, summit and contour map">
      <div class="bk-cartouche">
        <span>${esc(label)}</span>
        <p class="bk-blurb">${esc(note)}</p>
        <div class="bk-owner">Belongs to<i></i></div>
      </div>
      <div class="bk-summit"><b>${name}</b><span>${coords}</span></div>
      <div class="bk-src">
        <b>durieux.me/colombia-ecuador-guide</b>
        <span>Natural Earth · USGS / NOAA via Mapzen</span>
      </div>`, { bare: 1 });
  };

  /* the booklet of one place */
  const place = p => { const Z = z(p.id), m = { z: Z, head: sh(p.n) };
    jacketFront(mapName(full(p), sh(p.n)), "Travel guide", p.c + " · " + metres(ALT[p.id]), true);
    stop(p.id, { ph: p.id, stops: [p.id], n: sh(p.n) }, 1);
    if (state.mode != "places") { const D = dayList("all").filter(d => d.p == p.id); if (D.length) dayPages(D, m); }
    thanks(); while (fill()) notes(m); back({ label: sh(p.n) + " · " + p.c, note: p.one, peak: p.c === "Ecuador" ? "cotopaxi" : "ruiz" });
  };
  // the authors of the photos
  const thanks = () => {
    if (!credits.size && !drawn.length) return;
    const illustrated = credits.size <= 14 && !drawn.length;
    const entry = (title, text) => `<div class="bk-e"><p>${title}</p><small>${text}</small></div>`;
    const photos = Array.from(credits, ([url, [name, credit, source, licence]]) => {
      const thumb = illustrated ? `<img src="${esc(url)}" alt="">` : "";
      return entry(`${thumb}<b>${a(source, esc(name))}</b>`, `<span data-photo="${esc(url)}">p. 888 · </span>${a(licence, esc(credit))}`);
    });
    const plans = drawn.map(([name, text]) => entry(`<b>${name}</b>`, text));
    if (plans.length || pages.some(p => p.matches(".bk-local"))) {
      const map = (name, url) => a(url, name);
      plans.unshift(entry("<b>Site maps</b>", `${map("OpenFreeMap", "https://openfreemap.org/")}, ${map("©&nbsp;OpenMapTiles", "https://openmaptiles.org/")}, ${map("©&nbsp;OpenStreetMap contributors", "https://www.openstreetmap.org/copyright")}`));
    }
    const items = photos.length && plans.length
      ? [H(3, "bk-gh", "Photos"), ...photos, H(3, "bk-gh", "Drawings"), ...plans] : [...photos, ...plans];
    const lead = photos.length ? `Photos of sights and destinations come from Wikimedia Commons, resized to JPEG${a5() ? " and cropped. Dark photos are lightened for print" : ""}. In the PDF, select a title for the original or a credit for its licence.${a5() ? "" : " Food and lodging photos link directly to their sources."}` : "";
    columns(illustrated ? "c2 bk-cr illustrated" : a5() ? "c3 bk-cr" : "c4 bk-cr", "Credits", lead, items, { key: "pics", head: "Credits" });
  };
  // Sort by the names printed in the contents. Leave the planner's visit order intact.
  const collator = new Intl.Collator("es", { sensitivity: "base" });
  const guidePlaces = [...PLACES].sort((a, b) =>
    collator.compare(a.c, b.c) || collator.compare(sh(a.n), sh(b.n)));
  const countries = [...new Set(guidePlaces.map(p => p.c))].map(country =>
    [country, guidePlaces.filter(p => p.c === country).map(p => p.id)]);
  const tripPlaces = () => [...new Set(Plan.days.flatMap(d => [d.p, d.h]).filter(Boolean))];
  const chosen = days => {
    const ids = new Set(days ? days.map(d => d.p) : state.pick);
    return guidePlaces.filter(p => ids.has(p.id)).map(p => p.id);
  };
  const guide = async (days, tell, me, el) => { const ids = chosen(days); if (!ids.length) return; const C = ids.map((id, i) => ({ k: i + 1, n: sh(by[id].n), ph: id, z: z(id), stops: [id], D: [] })); const jacket = coverPlaces(ids, days); mapSpread(C, jacket.profile, el, placeIndex);
    for (const c of C) { tell(c.n); await wait(); if (me !== run) return; stop(c.ph, c, 1); } phrasebook(ids); help(ids.some(id => by[id].c == "Ecuador") ? "all" : "four"); thanks(); while (fill()) notes({}); back(jacket); };

  /* put it together */
  const wait = () => new Promise(r => setTimeout(r));
  async function build(key, slim, tell, me, el) {
    credits.clear(); drawn.length = 0;
    const D = by[key] || key === "choice" ? null : dayList(key);
    if (D && !D.length || key === "choice" && !state.pick.length) return [];
    if (state.pics !== "draw" && !slim) {
      const ids = by[key] ? [key] : chosen(D);
      const missing = ids.filter(id => G(id) && (!Photos.printList(id).length || G(id).sights.some((_, i) => !Photos.printList(id + "/" + i).length)));
      if (missing.length && !framed) {
        tell("looking for photos");
        await Promise.race([
          Promise.all([Photos.start(), ...missing.map(id => PP.photos(by[id]))]),
          new Promise(r => setTimeout(r, 15000))
        ]).catch(() => {});
      }
    }
    if (me !== run) return;
    root = document.createElement("div"); root.className = "bk bk-make"; document.body.append(root); pages = []; seenK = [];
    // Final font metrics must be available before measuring column breaks.
    const faces = ["800 40px Archivo", "400 12px Archivo", "600 12px Archivo", '400 16px "Source Serif 4"'];
    await Promise.allSettled(faces.map(face => document.fonts.load(face)));
    if (a5() && !slim) {
      const ids = by[key] ? [key] : D ? [...new Set([...chosen(D), ...D.map(d => d.p)])] : chosen(D);
      await Promise.all([loadMaps(ids), state.pics !== "draw" && measurePhotos(ids)]);
    }
    if (me !== run) return;
    if (by[key]) place(by[key]); else if (state.mode == "places" || key == "choice") await guide(D, tell, me, el); else { const r = key, C = chapters(r, D), seen = new Set, jacket = cover(r, D); mapSpread(C, jacket.profile, el); contents(C); calendar(D);
      if (slim) dayPages(D, { head: "Day by day" }, C); else for (const c of C) { tell(c.n); await wait(); if (me !== run) return; if (!a5() && pages.length % 2 == 0 && pages.length > 4) notes({ tab: c.k - 1, z: C[c.k - 2].z }); opener(c); for (const s of c.stops) { if (!seen.has(s)) { seen.add(s); stop(s, c); } } dayPages(c.D, { tab: c.k, z: c.z, head: c.n }); }
      const ids = [...new Set(D.flatMap(d => [d.p, d.h]).filter(Boolean))]; if (!slim) directory(ids); phrasebook(ids); help(r); thanks(); while (fill()) notes({}); back(jacket); }
    if (me !== run) return;
    /* folios, tabs and page numbers */
    const at = {}; if (slim && !by[key] && state.mode == "short") { const C = chapters(key, D); pages.forEach((p, i) => p.querySelectorAll(".bk-d").forEach(e => { const c = C.find(c => c.D.some(d => d.t == e.day.t)); at["c" + c.k] ??= i + 1; })); } pages.forEach((p, i) => { if (p.meta.key) at[p.meta.key] ??= i + 1; if (p.meta.key2) at[p.meta.key2] ??= i + 1; }); const n = Math.max(1, ...pages.map(p => p.meta.tab || 0));
    // The first pages may already be on screen, outside root.
    const all = q => pages.flatMap(p => [...p.querySelectorAll(q)]);
    const contentsPage = pages.findIndex(p => p.classList.contains("bk-toc")) + 1;
    pages.forEach((p, i) => {
      const m = p.meta;
      p.id = "bk-page-" + (i + 1);
      p.classList.add(i % 2 ? "even" : "odd");
      if (m.tab && !m.bare) p.insertAdjacentHTML("beforeend", `<div class="bk-tab z-${m.z}" style="top:${(18 + (m.tab - 1) * 260 / n).toFixed(1)}mm;height:${(260 / n - 1).toFixed(1)}mm">${twoDigits(m.tab)}</div>`);
      if (m.bare || !i || i === pages.length - 1) return;
      const back = contentsPage && i + 1 !== contentsPage
        ? `<a href="#bk-page-${contentsPage}" data-bkjump="${contentsPage}">Contents</a>` : "";
      if (p.matches(".a5")) {
        // The page number itself leads back to the contents.
        p.insertAdjacentHTML("beforeend", `<div class="bk-fo">${back.replace(">Contents<", ` aria-label="Page ${i + 1}, back to the contents"><b>${i + 1}</b><`) || `<b>${i + 1}</b>`}</div>`);
        const head = m.z && m.key !== 0 ? i % 2 || p.section === undefined ? m.head : p.section : "";
        if (head) p.insertAdjacentHTML("beforeend", `<div class="bk-head">${esc(head)}</div>`);
      } else p.insertAdjacentHTML("beforeend", `<div class="bk-fo"><b>${i + 1}</b><span>${esc(m.head || "")}</span>${back}</div>`);
    });
    const printed = new Map();
    pages.forEach((page, i) => page.querySelectorAll(".bk-ph").forEach(img => printed.has(img.dataset.u) || printed.set(img.dataset.u, i + 1)));
    all("[data-photo]").forEach(el => {
      const n = printed.get(el.dataset.photo);
      el.textContent = n ? `p. ${n} · ` : "";
    });
    all("[data-ref]").forEach(el => {
      at[el.dataset.ref] = Number(el.closest(".bk-p").id.slice(8));
    });
    for (const figure of all(".bk-drawing")) {
      const page = figure.closest(".bk-p");
      at["plans-" + page.meta.city] ??= Number(page.id.slice(8));
    }
    const T2 = all(".bk-toc2")[0]; if (T2) T2.innerHTML = [["eat", "Where to eat"], ["sleep", "Where to sleep"], ["say", "Say it in Spanish"], ["menu", "Read the menu"], ["sos", "Emergency"], ["pics", "Credits"]].filter(([k]) => at[k]).sort(([p], [q]) => at[p] - at[q]).map(([k, t]) => `<li><span>${t}</span><i data-pg="${k}"></i></li>`).join("");
    all("[data-pg]").forEach(e => { const num = at[e.dataset.pg];
      if (!num) {
        if (e.dataset.label) e.textContent = "–";
        return;
      }
      const label = e.dataset.label ? esc(e.dataset.label) + ", page " : "Go to page ";
      e.innerHTML = `<a href="#bk-page-${num}" data-bkjump="${num}" aria-label="${label}${num}">${num}</a>`;
      // Print engines only export real links, not the enlarged screen hit area.
      if (e.dataset.pg.startsWith("p-") && e.dataset.label) {
        const heading = e.closest("li").querySelector(".bk-h3");
        heading.innerHTML = `<a href="#bk-page-${num}" data-bkjump="${num}">${esc(heading.textContent)}</a>`;
      }
    });
    // A selected edition can omit another destination.
    const folios = new Map();
    pages.forEach((page, i) => {
      if (page.matches(".bk-essay,.bk-plate") && !folios.has(page.meta.city)) folios.set(page.meta.city, i+1);
      for (const mark of page.querySelectorAll("[data-guide]"))
        if (!folios.has(mark.dataset.guide)) folios.set(mark.dataset.guide, i+1);
    });
    all("[data-sight]").forEach(e => {
      const num = folios.get(e.dataset.sight);
      if (num) e.innerHTML = `<a href="#bk-page-${num}" data-bkjump="${num}" aria-label="Page ${num}">${num}</a>`;
    });
    pages.forEach((page, i) => {
      for (const link of page.querySelectorAll("[data-bk-target]")) {
        const num = folios.get(link.dataset.bkTarget);
        if (!num || num === i+1) {
          link.replaceWith(link.textContent);
          continue;
        }
        link.href = "#bk-page-" + num;
        link.dataset.bkjump = num;
        link.title += ", page " + num;
      }
    });
    const L = pages; root.remove(); return L; }

  /* on screen: spreads you can leaf through; on paper: pages, or sheets to fold */
  let state = { key: "all", mode: "places", pics: "photo", paper: "cut", map: "ink", pick: [] }, style, run = 0, ready = null; try { const map = localStorage.getItem("bkmap"); if (["ink","graphite","coast","relief"].includes(map)) state.map = map; const paper = localStorage.getItem("bkpaper"); if (["cut","fold","a4"].includes(paper)) state.paper = paper; state.mode = localStorage.getItem("bkmode") || "places"; state.pick = JSON.parse(localStorage.getItem("bkpick") || "null") || []; } catch {} if (!state.pick.length) state.pick = tripPlaces();
  // Only the A5 editions need groups of four. Keep these notes out of
  // the source pages so switching paper never changes a section reference.
  const printedPages = () => {
    const L = pages.slice();
    if (a5() && L.length % 4) {
      const back = L.pop();
      while (L.length % 4 !== 3) {
        const p = document.createElement("div"), n = L.length + 1;
        p.className = "bk-p a5 bk-notes " + (n % 2 ? "odd" : "even");
        p.innerHTML = noteBody + `<div class="bk-fo"><b>${n}</b></div>`;
        p.id = "bk-page-" + n;
        L.push(p);
      }
      L.push(back);
    }
    L.at(-1).id = "bk-page-" + L.length;
    return L;
  };
  const sheet = (pair, title) => {
    const s = document.createElement("div");
    s.className = "bk-sp" + (pair.length === 1 ? " one" : "");
    if (title) s.dataset.t = title;
    pair.forEach(p => {
      const h = document.createElement("div");
      h.className = "bk-h";
      h.append(p);
      s.append(h);
    });
    return s;
  };
  // Ten sheets fold as one booklet. A thicker book is folded in sets of about four sheets, sewn one after another.
  const foldSets = sheets => {
    const k = sheets > 10 ? Math.round(sheets / 4) : 1;
    return Array.from({ length: k }, (_, i) => Math.floor(sheets / k) + (i < sheets % k ? 1 : 0));
  };
  // Marks on the fold: ticks to fold along, holes to sew through, and on the back of each set
  // a black bar one step lower than the last. In the right order the bars make a staircase down the spine.
  const foldMark = (sp, kind, top, height = 0) => {
    const e = document.createElement("i");
    e.className = "bk-mark " + kind;
    e.setAttribute("aria-hidden", "true");
    e.style.top = top / 2.1 + "%";
    if (height) e.style.setProperty("--h", height);
    sp.append(e);
    return e;
  };
  // The book to cut reads as spreads on screen. Only the printer gets its sheets.
  const arrange = (el, printing = false) => {
    const v = el.querySelector(".bk-view"), fold = state.paper == "fold", cut = state.paper == "cut";
    if (!pages.length) return;
    const L = printedPages(), N = L.length, sets = fold ? foldSets(N / 4) : [];
    const out = [];
    if (cut && printing) {
      // Each A4 sheet holds two leaves. The right one is upside down, so both spines
      // lie on the straight factory edges and the hand-cut edge is always the outer one.
      // The right-hand pile, turned around, continues where the left-hand pile ends.
      const half = N / 2;
      for (let i = 0; i < half; i += 2) {
        const front = sheet([L[i], L[half+i]]), back = sheet([L[half+i+1], L[i+1]]);
        front.lastChild.classList.add("turn");
        back.firstChild.classList.add("turn");
        out.push(front, back);
      }
    } else if (fold) {
      const step = Math.min(9, 170 / sets.length);
      let from = 0;
      sets.forEach((count, k) => {
        const S = L.slice(from, from += count * 4), n = S.length, name = sets.length > 1 ? `Set ${k+1}, sheet ` : "Sheet ";
        for (let i = 0; i < count; i++) {
          const front = sheet([S[n-1-2*i], S[2*i]], `${name}${i+1}, front`), back = sheet([S[2*i+1], S[n-2-2*i]], `${name}${i+1}, back`);
          foldMark(back, "tick", 0);
          foldMark(back, "tick", 198);
          if (sets.length > 1) {
            if (!i) foldMark(front, "fold-set", 20 + k * step, step).dataset.n = k ? k + 1 : "";
            if (i === count - 1) for (const y of [15, 51, 87, 123, 159, 195]) foldMark(back, "hole", y);
          }
          out.push(front, back);
        }
      });
    } else {
      out.push(sheet([L[0]]));
      for (let i = 1; i < N-1; i += 2) out.push(sheet([L[i], L[i+1]]));
      out.push(sheet([L[N-1]]));
    }
    v.replaceChildren(...out);
    v.classList.toggle("fold", fold || printing);
    v.classList.toggle("cut", printing);
    size(el);
    if (printing) return;
    style ||= document.body.appendChild(document.createElement("style"));
    // It has to follow style.css, which is linked in the body and sets page margins of its own.
    style.textContent = `@media print{@page{size:${a5() ? "297mm 210mm" : "210mm 297mm"};margin:0}}`;
    const info = el.querySelector(".bk-info");
    info.innerHTML = `<b>${N} pages · ${N / (a5() ? 4 : 2)} A4 sheets</b> <span>${cut ? "Print double-sided and flip on the short edge. Lay a ruler along the marks at the top and bottom of each sheet and cut a few sheets at a time. Turn the right-hand pile around and put it under the left-hand pile. Bind on the uncut edge." : fold ? sets.length > 1 ? `Print double-sided and flip on the short edge. The book comes in ${sets.length} sets of ${[...new Set(sets)].sort().join(" or ")} sheets. Fold each set on its own along the ticks at the top and bottom. Stack the sets: the black bars on the folds make a staircase when the order is right. Pierce the dots in the middle of each set, sew the sets together, then glue the spine.` : "Print double-sided, flip on the short edge, fold along the ticks at the top and bottom, then staple." : "Print double-sided on A4."} Use 100% scale, no margins and background graphics.</span>`;
    const jump = el.querySelector("[data-bksection]");
    jump.innerHTML = '<option value="">Jump to…</option>';
    L.forEach((p, i) => {
      const heading = p.querySelector('[role="heading"]');
      const name = !i ? "Front cover" : i === N-1 ? "Back cover" : 
        p.matches(".bk-plate") || p.matches(".bk-stop") && placesOnly() ? p.meta.head :
        p.matches(".bk-days") ? dm(p.querySelector(".bk-d").day.t) + " · " + heading.textContent :
        p.matches(".bk-map") ? "Map" : p.matches(".bk-atlas,.bk-toc,.bk-stop,.bk-op,.bk-cal") || p.meta?.key || p.querySelector(".bk-sh") ? heading?.textContent : "";
      for (const fig of p.querySelectorAll(".bk-drawing")) {
        jump.add(new Option(`${i+1} · ${fig.querySelector("[role=heading],h3,h4,h5,b,figcaption")?.textContent.replace(/^Fig. \d+ · /,"") || "Drawing"} · Plans`, i+1));
      }
      if (name) jump.add(new Option(`${i+1} · ${name}`, i+1));
    });
    jump.disabled = false;
  };
  const jumpTo = (el, n) => {
    const page = el.querySelector("#bk-page-" + Number(n));
    if (!page) return;
    const target = page.parentElement, bar = el.querySelector(".bk-bar0");
    const top = document.querySelector("body>header").offsetHeight + (getComputedStyle(bar).position === "sticky" ? bar.offsetHeight : 0);
    const y = scrollY + target.getBoundingClientRect().top;
    target.tabIndex = -1;
    target.focus({preventScroll:true});
    scrollTo({top:y - top - (state.paper === "fold" ? 36 : 14), behavior:"instant"});
  };
  const size = el => {
    const v = el.querySelector(".bk-view");
    if (!v) return;
    const two = v.classList.contains("fold") || innerWidth > 760;
    const scale = Math.min(1, (v.clientWidth - 2) / mm(two ? 420 : 210));
    v.style.setProperty("--s", scale.toFixed(5));
  };
  const forPrinter = on => {
    const el = document.querySelector(".bk-page");
    if (!el || state.paper !== "cut" || el.querySelector("[data-bksection]").disabled) return;
    const y = scrollY;
    arrange(el, on);
    if (!on) scrollTo({ top: y, behavior: "instant" });
  };
  addEventListener("beforeprint", () => forPrinter(true));
  addEventListener("afterprint", () => forPrinter(false));
  const onSize = () => { const el = document.querySelector(".bk-page"); el && size(el); };
  const picker = () => { return `<div class="w bk-pick"><div class="row"><b id="bkn">${state.pick.length} places</b>${[["trip", "Only our trip"], ["Colombia", "All of Colombia"], ["Ecuador", "All of Ecuador"], ["all", "Everything"], ["none", "None"]].map(([k, t]) => `<button type="button" class="chip" data-bkset="${k}">${t}</button>`).join("")}<button type="button" class="btn" data-bkgo>Make the booklet</button></div>${countries.map(([t, L]) => `<fieldset><legend>${t}</legend>${L.map(id => `<label class="z-${z(id)}"><input type="checkbox" value="${id}"${state.pick.includes(id) ? " checked" : ""}><i></i>${esc(sh(by[id].n))}</label>`).join("")}</fieldset>`).join("")}</div>`; };
  const html = key => { state.key = key; if (by[key] && state.mode == "short") state.mode = "places"; const o = (v, t, c) => `<option value="${v}"${v == c ? " selected" : ""}>${esc(t)}</option>`; return `<div class="bk-page"><section class="first"><div class="w">
      <h1>The booklet</h1>
      <p class="lead">Choose a trip or a place, then print your guide or save it as a PDF.</p>
    </div></section><div class="bk-bar0"><div class="w"><label>Trip or place<select data-bk="key"><optgroup label="Trips">${Object.entries(ROUTES).map(([k, r]) => o(k, r.s, key)).join("")}</optgroup>${countries.map(([country, ids]) => `<optgroup label="${esc(country)}">${ids.map(id => o(id, sh(by[id].n), key)).join("")}</optgroup>`).join("")}<optgroup label="Your choice">${o("choice", "Choose the places", key)}</optgroup></select></label>${key == "choice" ? "" : `<label>Include<select data-bk="mode">${o("places", "Guide to the places", state.mode)}${o("all", "Guide and day plan", state.mode)}${by[key] ? "" : o("short", "Day plan only, short", state.mode)}</select></label>`}<label>Pictures<select data-bk="pics">${o("photo", "Real photos", state.pics)}${o("compact", "Smaller PDF", state.pics)}${o("draw", "Drawings", state.pics)}</select></label><label>Paper<select data-bk="paper">${o("cut", "A5 book, cut and bind", state.paper)}${o("fold", "A5 book, fold in sets", state.paper)}${o("a4", "A4 pages", state.paper)}</select></label>
    ${by[key] ? "" : `<label>Map<select data-bk="map">${o("ink","Ink atlas",state.map)}${o("relief","White relief",state.map)}${o("graphite","Graphite",state.map)}${o("coast","Coastal relief",state.map)}</select></label>`}
    <label class="bk-sections">Preview<select data-bksection disabled><option>Jump to…</option></select></label>
    ${framed ? '<p class="bk-live">Printing works on the live site.</p>' : `<button type="button" class="btn" data-bkprint>${ico("print")}Print</button>`}
    ${linkControls()}</div></div>${key == "choice" ? picker() : ""}<div class="bk-desk"><div class="w"><p class="bk-info" role="status">Laying out the pages…</p><div class="bk bk-view"></div></div></div></div>`; };
  const pics = () => Promise.all(pages.flatMap(p => [...p.querySelectorAll("img")]).map(async i => { i.loading = "eager"; const ph = i.classList.contains("bk-ph"); try { await i.decode(); if (ph) i.previousElementSibling?.remove(); } catch { if (ph) { try { i.src = i.dataset.u; await i.decode(); i.previousElementSibling?.remove(); } catch { i.remove(); } } } }));
  // Work in unscaled page pixels so a phone and a desktop produce the same PDF.
  // Bake in the visible crop for cover photos. Panoramas keep their full extent.
  const compactImage = (img, canvas) => {
    const w = img.clientWidth, h = img.clientHeight;
    const W = img.naturalWidth, H = img.naturalHeight;
    if (!w || !h || !W || !H) return;
    const css = getComputedStyle(img);
    const cover = css.objectFit === "cover";
    const scale = (cover ? Math.max : Math.min)(w / W, h / H);
    const sw = cover ? w / scale : W, sh = cover ? h / scale : H;
    const [x, y] = css.objectPosition.split(" ").map(v => parseFloat(v) / 100);
    const ppi = img.classList.contains("bk-relief-map") ? 144 : 120;
    const factor = Math.min(1, scale * ppi / 96);
    if (factor === 1 && sw * sh > .85 * W * H) return;
    canvas.width = Math.max(1, Math.round(sw * factor));
    canvas.height = Math.max(1, Math.round(sh * factor));
    const ctx = canvas.getContext("2d", { alpha: false });
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, (W - sw) * x, (H - sh) * y, sw, sh, 0, 0, canvas.width, canvas.height);
    const jpeg = canvas.toDataURL("image/jpeg", .74);
    if (jpeg.startsWith("data:image/jpeg")) img.src = jpeg;
  };
  async function compactImages(el, me, scope = el) {
    // Leave the vector artwork and transparent island overlays untouched.
    const images = [...scope.querySelectorAll('.bk-ph, .bk-pair img, .bk-cr img, .bk-relief-map:not(.island):is([src$=".jpg"], [src$=".webp"])')];
    if (!images.length) return;
    const canvas = document.createElement("canvas");
    const status = document.createElement("span");
    el.querySelector(".bk-info").append(status);
    let skipped = false;
    for (let i = 0; i < images.length; i += 8) {
      if (me !== run) return;
      status.textContent = `Preparing smaller PDF… ${i} of ${images.length} images`;
      await Promise.all(images.slice(i, i + 8).map(async img => {
        const original = img.src;
        try {
          compactImage(img, canvas);
          if (img.src !== original) await img.decode();
        } catch {
          // A remote source may disallow canvas access. Keep the original.
          skipped = true;
          if (img.src !== original) {
            img.src = original;
            await img.decode().catch(() => {});
          }
        }
      }));
      await wait();
    }
    if (skipped) status.textContent = `Some images could not be compressed. Their originals are included.`;
    else status.remove();
  }
  async function mount(el) {
    const me = ++run;
    root?.remove();
    let go;
    ready = new Promise(r => go = r);
    const info = el.querySelector(".bk-info");
    el.querySelector("[data-bksection]").disabled = true;
    const slim = state.mode === "short" && !by[state.key] && state.key !== "choice";
    const L = await build(state.key, slim, tell => { info.textContent = `Laying out the pages… ${tell}`; }, me, el);
    if (me !== run || !el.isConnected) { go(); return; }
    pages = L;
    if (!L.length) {
      info.textContent = state.key === "choice" ? "Choose at least one place." : "No days planned for this part of the trip.";
      el.querySelector(".bk-view").replaceChildren();
      go();
      return;
    }
    arrange(el);
    await pics();
    if (me === run && state.pics === "compact") await compactImages(el, me);
    go();
  }
  const press = async () => { const current = run; await ready; if (current === run && pages.length) print(); };
  document.addEventListener("change", e => {
    const key = e.target.dataset.bklink;
    if (key && Object.hasOwn(linkOptions, key)) {
      links[key] = e.target.checked;
      try { localStorage.setItem("bklink-" + key, links[key] ? "on" : "off"); } catch {}
      mount(e.target.closest(".bk-page"));
      return;
    }
    if (e.target.matches("[data-bksection]")) {
      jumpTo(e.target.closest(".bk-page"), e.target.value);
      e.target.selectedIndex = 0;
      return;
    }
    if (e.target.dataset.bk === "map") {
      state.map = e.target.value;
      try { localStorage.setItem("bkmap", state.map); } catch {}
      const page = pages.find(p => p.drawMap);
      if (page) {
        page.drawMap();
        const me = run, el = e.target.closest(".bk-page");
        ready = Promise.all([ready, ...Array.from(page.querySelectorAll("img"), i => i.decode().catch(() => {}))])
          .then(() => {
            if (me === run && state.pics === "compact") return compactImages(el, me, page);
          });
      }
      return;
    }
    const k = e.target.dataset?.bk; if (!k) return; const el = e.target.closest(".bk-page"); if (k == "key") { location.hash = "booklet-" + e.target.value; return; } const wasA5 = a5(); state[k] = e.target.value; if (k == "mode") try { localStorage.setItem("bkmode", state.mode); } catch {} if (k == "paper") { try { localStorage.setItem("bkpaper", state.paper); } catch {} if (wasA5 !== a5()) mount(el); else if (!el.querySelector("[data-bksection]").disabled) arrange(el); } else mount(el); });
  document.addEventListener("click", e => {
    const link = e.target.closest("[data-bkjump]");
    if (link) {
      e.preventDefault();
      jumpTo(link.closest(".bk-page"), link.dataset.bkjump);
      return;
    }
    if (e.target.closest("[data-bkprint]")) press(); const q = e.target.closest("[data-bkset],[data-bkgo]"), box = q?.closest(".bk-pick"); if (!q) return; const I = [...box.querySelectorAll("input")];
    if ("bkset" in q.dataset) { const k = q.dataset.bkset, on = tripPlaces(); I.forEach(i => { i.checked = k == "all" || (k == "trip" ? on.includes(i.value) : by[i.value].c == k); }); box.dispatchEvent(new Event("change", { bubbles: true })); } else mount(box.closest(".bk-page")); });
  document.addEventListener("change", e => { const box = e.target.closest?.(".bk-pick"); if (!box) return; state.pick = [...box.querySelectorAll("input:checked")].map(i => i.value); box.querySelector("#bkn").textContent = state.pick.length + (state.pick.length == 1 ? " place" : " places"); try { localStorage.setItem("bkpick", JSON.stringify(state.pick)); } catch {} }); addEventListener("resize", onSize);
  return { html, mount, press, stop() { run++; root?.remove(); if (style) { style.remove(); style = null; } } };
};
