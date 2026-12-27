// Where the photos come from.
//
// 1. MY_PHOTOS wins. Put a file in the photos folder and add a line, for example:
//      bogota: [["photos/bogota.jpg", "Photo: me"]],
// 2. Otherwise the site asks Wikipedia for the main free photo of each article below,
//    and shows the photographer and licence under it. "es:" means Spanish Wikipedia.
//    Use "File:" for a specific Wikimedia Commons image when the article has none.
// 3. The sights inside a guide name their own articles, in guides.js ("wiki"). MY_PHOTOS wins there too:
//    "barichara/2" is the third sight of Barichara.
// 4. If none of these works (no signal, blocked network), the drawing stays.
const MY_PHOTOS = {
};
const PHOTO_PAGES = {
  minca: ["es:Minca (Santa Marta)", "Minca, Colombia"],
  "rincon-del-mar": ["es:Rincón del Mar"],
  cali: ["Cali", "es:San Antonio (Cali)"],
  palomino: ["es:Palomino (La Guajira)"],
  "la-guajira": ["Cabo de la Vela", "Punta Gallinas"],
  // places
  bogota: ["Monserrate", "es:Torres del Parque", "es:Biblioteca Virgilio Barco", "La Candelaria"],
  zipaquira: ["Salt Cathedral of Zipaquirá", "Zipaquirá"],
  "santa-rosa": ["es:Termales de Santa Rosa de Cabal", "Santa Rosa de Cabal"],
  filandia: ["es:Filandia (Quindío)", "Filandia"],
  salento: ["Salento, Quindío", "es:Salento (Quindío)"],
  cocora: ["Cocora valley", "Ceroxylon quindiuense"],
  manizales: ["es:Catedral basílica de Nuestra Señora del Rosario (Manizales)", "Manizales Cathedral"],
  riosucio: ["es:Carnaval de Riosucio", "es:Riosucio (Caldas)", "Riosucio, Caldas"],
  medellin: ["es:Plaza Botero", "Metrocable (Medellín)", "es:Orquideorama", "Comuna 13"],
  guatape: ["El Peñón de Guatapé", "Guatapé", "es:Guatapé"],
  jardin: ["Jardín, Antioquia", "es:Jardín (Antioquia)", "Jericó, Antioquia"],
  barichara: ["Barichara", "es:Barichara", "es:Guane (Santander)"],
  chicamocha: ["Chicamocha Canyon", "Chicamocha National Park"],
  cartagena: ["Castillo San Felipe de Barajas", "es:Getsemaní (Cartagena de Indias)", "es:Centro histórico de Cartagena de Indias", "es:Torre del Reloj (Cartagena de Indias)"],
  rosario: ["Corales del Rosario and San Bernardo National Natural Park", "Rosario Islands", "es:Islas del Rosario"],
  "santa-marta": ["Santa Marta Cathedral", "Taganga", "Santa Marta"],
  "ciudad-perdida": ["Ciudad Perdida", "es:Ciudad Perdida (Colombia)"],
  tayrona: ["Tayrona National Natural Park", "es:Parque nacional natural Tayrona"],
  barranquilla: ["Barranquilla's Carnival", "es:Carnaval de Barranquilla", "es:Hotel El Prado"],
  "villa-de-leyva": ["Villa de Leyva", "es:Villa de Leyva"],
  leticia: ["Puerto Nariño", "Amazon river dolphin", "Leticia, Colombia"],
  "san-andres": ["Providencia Island, Colombia", "San Andrés (island)"],
  guatavita: ["Lake Guatavita", "Chingaza National Natural Park"],
  "san-agustin": ["San Agustín Archaeological Park", "San Agustín, Huila"],
  tatacoa: ["Tatacoa Desert"],
  mompox: ["Mompox", "Santa Cruz de Mompox"],
  cocuy: ["Sierra Nevada del Cocuy", "El Cocuy National Park"],
  nuqui: ["es:Nuquí", "es:Parque nacional natural Utría"],
  quito: ["Basilica of the National Vow", "Church and Convent of St. Francis, Quito", "Historic Center of Quito", "La Ronda (Quito)"],
  otavalo: ["Cuicocha", "Otavalo (city)", "es:Plaza de los Ponchos"],
  cotopaxi: ["Cotopaxi", "Cotopaxi National Park"],
  quilotoa: ["Quilotoa"],
  cuenca: ["New Cathedral of Cuenca", "Cuenca, Ecuador", "es:Catedral de la Inmaculada Concepción de Cuenca"],
  cajas: ["El Cajas National Park", "Cajas National Park"],
  ingapirca: ["Ingapirca"],
  banos: ["Pailón del Diablo", "Baños de Agua Santa", "Tungurahua"],
  mindo: ["Mindo, Ecuador", "Mindo-Nambillo"],
  chimborazo: ["Chimborazo"],
  galapagos: ["Galápagos tortoise", "Marine iguana", "Bartolomé Island", "Galápagos Islands"],
  // museums and churches
  "museo-del-oro": ["Muisca raft", "Gold Museum, Bogotá", "es:Museo del Oro (Bogotá)"],
  "museo-botero": ["Museo Botero"],
  fragmentos: ["es:Fragmentos, Espacio de Arte y Memoria", "Doris Salcedo"],
  mambo: ["Bogotá Museum of Modern Art"],
  "museo-de-antioquia": ["Museum of Antioquia", "es:Museo de Antioquia"],
  "casa-de-la-memoria": ["File:Exposición 2 Museo Casa de la Memoria. Medellín.jpg"],
  mamm: ["Medellín Museum of Modern Art", "es:Museo de Arte Moderno de Medellín"],
  "san-felipe": ["Castillo San Felipe de Barajas"],
  "museo-historico": ["Palace of the Inquisition (Cartagena, Colombia)"],
  "oro-zenu": ["es:Museo del Oro Zenú", "Zenú"],
  "san-pedro-claver": ["File:Iglesia de San Pedro Claver, Cartagena 03.jpg"],
  "mam-cartagena": ["File:Museo de Arte Moderno de Cartagena.jpg"],
  "oro-tairona": ["es:Museo del Oro Tairona", "Tairona"],
  compania: ["Church of the Society of Jesus, Quito", "es:Iglesia de la Compañía (Quito)"],
  "san-francisco": ["Church and Convent of St. Francis, Quito", "es:Iglesia y Convento de San Francisco (Quito)"],
  "casa-del-alabado": ["es:Museo de arte precolombino Casa del Alabado"],
  "capilla-del-hombre": ["La Capilla del Hombre", "es:Capilla del Hombre"],
  "museo-nacional": ["National Museum of Ecuador", "es:Museo Nacional del Ecuador"],
  pumapungo: ["es:Museo Pumapungo", "Tumebamba"],
  // things to do (any activity not listed here uses the photo of its place)
  "chicamocha-park": ["Chicamocha National Park"],
  "cartagena-walk": ["es:Torre del Reloj (Cartagena de Indias)"],
  "tayrona-walk": ["es:Parque nacional natural Tayrona"],
  "salmona-tour": ["es:Torres del Parque", "es:Biblioteca Virgilio Barco"],
  "candelaria-walk": ["La Candelaria", "Muisca raft"],
  monserrate: ["Monserrate"],
  "coffee-farm": ["Coffee production in Colombia", "es:Eje cafetero"],
  "comuna-13": ["Comuna 13", "es:Comuna 13 (Medellín)"],
  metrocable: ["Metrocable (Medellín)", "Arví Park"],
  "camino-real": ["es:Guane (Santander)", "Guane, Santander"],
  "san-felipe-visit": ["Castillo San Felipe de Barajas"],
  palenque: ["San Basilio de Palenque"],
  "wall-sunset": ["File:City walls of Cartagena 03.jpg"],
  "taganga-walk": ["Taganga"],
  "casa-terracota": ["File:Casa Terracota, Villa de Leyva.jpg"],
  "guatavita-lake": ["Lake Guatavita"],
  "pink-dolphins": ["Amazon river dolphin"],
  "amazon-night": ["Red-eyed tree frog", "Amazon rainforest"],
  "quito-walk": ["Historic Center of Quito", "Church and Convent of St. Francis, Quito"],
  "basilica-towers": ["Basilica of the National Vow"],
  "brutalist-quito": ["File:CIESPAL.jpg"],
  teleferiqo: ["TelefériQo"],
  "otavalo-market": ["es:Plaza de los Ponchos", "Otavalo (city)"],
  "cuicocha-rim": ["Cuicocha"],
  "hat-workshop": ["Panama hat"]
};

const Photos = (() => {
  // A match is per image. A restaurant can have a named source and a dish example.
  const venueLabel = kind => ({ venue: "At this venue", hotel: "At the hotel", area: "Nearby", example: "Example" })[kind] || "Example";
  const bad = /montage|collage|flag|bandera|escudo|coat[_ ]of|locator|location|\bmap|mapa|logo|\.svg|\.gif/i;
  const found = {}; let ready = false;
  const text = h => new DOMParser().parseFromString(h || "", "text/html").body.textContent.trim().replace(/\s+/g, " ");
  const safe = u => /^https:\/\/([\w-]+\.)*(wikimedia|wikipedia|creativecommons)\.org\//.test(u || "") ? u : "";
  const api = (lang, p) => fetch(`https://${lang}.wikipedia.org/w/api.php?` + new URLSearchParams({ action: "query", format: "json", formatversion: "2", origin: "*", ...p })).then(r => { if (!r.ok) throw r.status; return r.json(); });
  const chunk = (l, n) => l.length ? [l.slice(0, n), ...chunk(l.slice(n), n)] : [];
  const split = t => /^(en|es):/.test(t) ? [t.slice(0, 2), t.slice(3)] : ["en", t];
  // { id: [article, …] } in, { id: [[photo, credit, link], …] } out
  async function ask(pages) {
    const want = { en: new Set, es: new Set }, files = new Set, pic = {}, out = {};
    for (const t of Object.values(pages).flat()) {
      if (t.startsWith("File:")) files.add(t.slice(5));
      else { const [l, n] = split(t); want[l].add(n); }
    }
    const batches = await Promise.allSettled(Object.entries(want).flatMap(([l, s]) => chunk([...s], 45).map(async c => {
      const q = (await api(l, { redirects: 1, prop: "pageimages", piprop: "thumbnail|name|original", pithumbsize: 960, pilimit: 50, pilicense: "free", titles: c.join("|") })).query, by = {}, to = {};
      (q.pages || []).forEach(p => by[p.title] = p);
      [...(q.normalized || []), ...(q.redirects || [])].forEach(r => to[r.from] = r.to);
      c.forEach(n => { let t = n; for (let i = 0; i < 3 && to[t]; i++) t = to[t]; const p = by[t];
        if (p && p.thumbnail && !bad.test(p.pageimage) && safe(p.thumbnail.source)) { pic[l + ":" + n] = { u: p.thumbnail.source, f: p.pageimage, w: p.original?.width || p.thumbnail.width }; files.add(p.pageimage); } });
    })));
    let partial = batches.some(b => b.status === "rejected");
    const cred = {};
    await Promise.all(chunk([...files], 40).map(async c => {
      try { const q = (await api("en", { prop: "imageinfo", iiprop: "extmetadata|url|size", iiurlwidth: 960, iiextmetadatafilter: "Artist|LicenseShortName", titles: c.map(f => "File:" + f).join("|") })).query;
        for (const p of q.pages || []) {
          const i = p.imageinfo?.[0], f = p.title.replace(/^File:/, "");
          if (!i) continue;
          cred[f.replace(/ /g, "_")] = { a: text(i.extmetadata?.Artist?.value).slice(0, 60), l: text(i.extmetadata?.LicenseShortName?.value), h: safe(i.descriptionurl) };
          if (safe(i.thumburl)) pic["en:" + p.title] = { u: i.thumburl, f, w: i.width };
        }
      } catch { partial = true; } }));
    for (const [id, l] of Object.entries(pages)) { const seen = new Set;
      out[id] = l.map(t => pic[split(t).join(":")]).filter(p => p && !seen.has(p.f) && seen.add(p.f)).map(p => { const c = cred[p.f.replace(/ /g, "_")] || {}; return [p.u, (c.a || "Wikimedia Commons") + (c.l ? ", " + c.l : ""), c.h || "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(p.f), p.w]; }); }
    return { out, partial };
  }
  // asks once a week, and keeps the answer on this device
  async function keep(key, pages, extra) {
    let cached;
    try {
      cached = JSON.parse(localStorage.getItem(key) || "null");
      if (cached) Object.assign(found, cached.f);
      if (cached && Date.now() - cached.t < 6048e5 && cached.version === 2 && Object.keys(pages).every(id => id in cached.f)) return;
    } catch {}
    const { out: f, partial } = await ask(pages);
    const incomplete = extra && await extra(f);
    for (const id of Object.keys(f)) if (!f[id].length && cached?.f[id]?.length) f[id] = cached.f[id];
    Object.assign(found, f);
    // A failed batch must not hide those places for a week.
    if (!partial && !incomplete) try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), version: 2, f })); } catch {}
  }
  const load = () => keep("photos3", PHOTO_PAGES);
  // Sights without a Wikipedia article: look for a photo on Wikimedia Commons whose file name carries the name of the sight
  const DULL = new Set("museo museum iglesia church catedral cathedral parque park plaza square casa house centro center centre edificio building mercado market laguna lake sendero trail playa beach calle street mirador view viewpoint barrio puente bridge torre tower santa nacional national santuario colombia ecuador from with town walk route great little north south".split(" "));
  const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  async function look({ name, town }, max = 1) {
    const words = plain(name).split(/[^a-z0-9]+/).filter(w => w.length > 4 && !DULL.has(w) && !plain(town).includes(w)); if (!words.length) return [];
    const r = await fetch("https://commons.wikimedia.org/w/api.php?" + new URLSearchParams({ action: "query", format: "json", formatversion: "2", origin: "*", generator: "search", gsrnamespace: "6", gsrlimit: max > 1 ? "40" : "12", gsrsearch: `${name} ${town} filetype:bitmap`, prop: "imageinfo", iiprop: "url|size|extmetadata", iiurlwidth: "960", iiextmetadatafilter: "Artist|LicenseShortName" }));
    if (!r.ok) throw r.status;
    const q = (await r.json()).query;
    return (q?.pages || []).sort((a, b) => a.index - b.index).filter(p => { const i = p.imageinfo?.[0], t = plain(p.title); return i && i.width >= 900 && (max > 1 || i.width > i.height) && !bad.test(p.title) && words.some(w => t.includes(w)) && safe(i.thumburl); }).slice(0, max).map(({ title, imageinfo: [i] }) => [i.thumburl, (text(i.extmetadata?.Artist?.value).slice(0, 60) || "Wikimedia Commons") + (i.extmetadata?.LicenseShortName?.value ? ", " + text(i.extmetadata.LicenseShortName.value) : ""), safe(i.descriptionurl), i.width]);
  }
  // the same photo in another size. Wikimedia keeps a few fixed widths
  const size = (p, w) => {
    const m = /^https:\/\/(?:upload|thumb)\.wikimedia\.org\/(.+?)\/thumb\/(.+?)\/\d+px-[^/]+$/.exec(p[0]);
    if (!m) return p[0];
    const width = [330, 500, 960, 1280, 1920, 3840].find(q => q >= w) || 3840;
    if (p[3] && width >= p[3]) return `https://upload.wikimedia.org/${m[1]}/${m[2]}`;
    return p[0].replace(/\/\d+px-/, `/${width}px-`);
  };
  // Only use local photos without contextual captions on uncaptioned website cards.
  const sightPhotos = id => id?.includes("/") && !GUIDE_PHOTOS[id]?.[0]?.[4] && GUIDE_PHOTOS[id];
  // photos of the sights in one guide, asked for when that page opens. L: [{ id, pages, name, town }]
  async function more(key, sights) {
    sights = sights.filter(s => !sightPhotos(s.id) && !MY_PHOTOS[s.id]);
    if (!sights.length) return fill();
    const pages = Object.fromEntries(sights.map(s => [s.id, s.pages]));
    await keep("ph4-" + key, pages, async f => {
      const missing = sights.filter(s => !f[s.id]?.length && !MY_PHOTOS[s.id]);
      const results = await Promise.allSettled(missing.map(async s => { f[s.id] = await look(s); }));
      return results.some(r => r.status === "rejected");
    });
    fill();
  }
  // a handful of photos of one thing, for its own page
  async function plenty(id, o) {
    const key = id + "*";
    await keep("ph5-" + id, { [key]: o.pages }, async f => {
      let extra = [], failed = false;
      try { extra = await look(o, 7); } catch { failed = true; }
      const seen = new Set(get(id).map(p => p[2] || p[0]));
      f[key] = [...f[key], ...extra].filter(p => !seen.has(p[2] || p[0]) && seen.add(p[2] || p[0])).slice(0, 7);
      return failed;
    });
    return !!found[key]?.length;
  }
  const list = id => id ? [...get(id), ...(found[id + "*"] || [])] : [];
  // Use curated photos for print even when the gallery has cached a different result.
  const printList = id => MY_PHOTOS[id] || GUIDE_PHOTOS[id] || list(id);
  // Use the same opening photo and credit as the book, even without signal.
  // Keep the rest of the online gallery available without repeating the opener.
  const get = id => {
    const override = MY_PHOTOS[id] || VENUE_PHOTOS[id] || sightPhotos(id);
    if (override) return override;
    const remote = found[id] || [];
    if (!id || id.includes("/") || !GUIDE_PHOTOS[id]) return remote;
    const local = GUIDE_PHOTOS[id].filter(p => !p[4]);
    return local.concat(remote.filter(p => !local.some(q => q[2] === p[2])));
  };
  function choices(box) {
    const { ph, fb, list: gallery } = box.dataset;
    if (box.hasAttribute("data-study-photo")) return GUIDE_PHOTOS[ph] || [];
    const primary = !gallery && get(ph).length ? get(ph) : list(ph);
    return primary.length ? primary : get(fb);
  }
  // The saved 960px thumbnail may be the only copy available offline.
  function loadImage(img, photo, width, failed, preview) {
    const urls = [...new Set([size(photo, width), preview, photo[0]].filter(Boolean))];
    if (/^https:/.test(photo[0])) img.crossOrigin = "anonymous";
    img.onerror = () => {
      if (urls.length) { img.src = urls.shift(); return; }
      if (img.crossOrigin) {
        img.removeAttribute("crossorigin");
        img.src = photo[0];
        return;
      }
      img.onerror = null;
      failed();
    };
    img.src = urls.shift();
  }
  function fill(root = document) {
    // Measure the slots together. Appending each image before measuring the
    // next one forces a layout pass for every card on the page.
    const boxes = root.querySelectorAll("[data-ph]:not([data-done])");
    const slots = Array.from(boxes, box => {
      const photos = choices(box);
      const p = photos.length ? photos[(+box.dataset.i || 0) % photos.length] : null;
      // Only remote Wikimedia thumbnails have selectable sizes.
      const width = p && p[0].includes("/thumb/") ? box.clientWidth || 480 : 480;
      return { box, p, width };
    });
    slots.forEach(({ box, p, width }) => {
      if (!p) return;
      box.dataset.done = 1;
      const img = new Image;
      img.alt = box.dataset.alt || "";
      img.loading = box.dataset.eager ? "eager" : "lazy";
      img.decoding = "async";
      img.referrerPolicy = "no-referrer-when-downgrade";
      img.onload = () => {
        box.classList.add("has");
        if (!box.dataset.credit) return;
        const credit = document.createElement(p[2] ? "a" : "span");
        credit.className = "cred";
        credit.textContent = "Photo: " + p[1].replace(/^Photo: /, "");
        if (p[2]) credit.href = p[2];
        box.append(credit);
      };
      loadImage(img, p, width * Math.min(2, window.devicePixelRatio || 1) * .9, () => {
        img.remove();
        // Cards keep their local artwork. Extra gallery tiles have no drawing.
        const gallery = box.closest(".mos,.vgal");
        if (!gallery) { delete box.dataset.done; return; }
        box.remove();
        const n = gallery.childElementCount;
        if (!n) gallery.remove();
        else gallery.className = gallery.matches(".mos") ? "mos m" + n : "vgal v" + n;
      });
      box.append(img);
    });
  }
  let loading;
  const start = () => loading ||= load().then(() => { ready = true; }, () => {}).then(() => { fill(); document.dispatchEvent(new Event("photos")); });
  return { start, fill, get, list, printList, venueLabel, size, loadImage, plenty, more, get ready() { return ready; } };
})();
