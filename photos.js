// Where the photos come from.
//
// 1. MY_PHOTOS wins. Put a file in the photos folder and add a line, for example:
//      bogota: [["photos/bogota.jpg", "Photo: me"]],
// 2. Otherwise the site asks Wikipedia for the main free photo of each article below,
//    and shows the photographer and licence under it. "es:" means Spanish Wikipedia.
//    Wrong or missing photo? Change the article name here.
// 3. If neither works (no signal, blocked network), the drawing stays.
const MY_PHOTOS = {
};
const PHOTO_PAGES = {
  // places
  bogota: ["Monserrate", "es:Torres del Parque", "es:Biblioteca Virgilio Barco", "La Candelaria"],
  zipaquira: ["Salt Cathedral of Zipaquirá", "Zipaquirá"],
  "santa-rosa": ["es:Termales de Santa Rosa de Cabal", "Santa Rosa de Cabal"],
  filandia: ["es:Filandia (Quindío)", "Filandia"],
  salento: ["Salento, Quindío", "es:Salento (Quindío)"],
  cocora: ["Cocora valley", "Ceroxylon quindiuense"],
  manizales: ["Manizales Cathedral", "Manizales"],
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
  nuqui: ["Nuquí", "Bahía Solano"],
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
  "casa-de-la-memoria": ["es:Museo Casa de la Memoria"],
  mamm: ["Medellín Museum of Modern Art", "es:Museo de Arte Moderno de Medellín"],
  "san-felipe": ["Castillo San Felipe de Barajas"],
  "museo-historico": ["Palace of the Inquisition (Cartagena, Colombia)"],
  "oro-zenu": ["es:Museo del Oro Zenú", "Zenú"],
  "san-pedro-claver": ["Church of Saint Peter Claver", "es:Iglesia de San Pedro Claver (Cartagena de Indias)"],
  "mam-cartagena": ["es:Museo de Arte Moderno de Cartagena"],
  "oro-tairona": ["es:Museo del Oro Tairona", "Tairona"],
  compania: ["Church of the Society of Jesus, Quito", "es:Iglesia de la Compañía (Quito)"],
  "san-francisco": ["Church and Convent of St. Francis, Quito", "es:Iglesia y Convento de San Francisco (Quito)"],
  "casa-del-alabado": ["es:Museo Casa del Alabado", "Valdivia culture"],
  "capilla-del-hombre": ["La Capilla del Hombre", "es:Capilla del Hombre"],
  "museo-nacional": ["National Museum of Ecuador", "es:Museo Nacional del Ecuador"],
  pumapungo: ["es:Museo Pumapungo", "Tumebamba"],
  // things to do (any activity not listed here uses the photo of its place)
  "salmona-tour": ["es:Torres del Parque", "es:Biblioteca Virgilio Barco"],
  "candelaria-walk": ["La Candelaria", "Muisca raft"],
  monserrate: ["Monserrate"],
  "coffee-farm": ["Coffee production in Colombia", "es:Eje cafetero"],
  "comuna-13": ["Comuna 13", "es:Comuna 13 (Medellín)"],
  metrocable: ["Metrocable (Medellín)", "Arví Park"],
  "camino-real": ["es:Guane (Santander)", "Guane, Santander"],
  "san-felipe-visit": ["Castillo San Felipe de Barajas"],
  palenque: ["San Basilio de Palenque"],
  "wall-sunset": ["es:Murallas de Cartagena"],
  "taganga-walk": ["Taganga"],
  "casa-terracota": ["es:Casa Terracota"],
  "guatavita-lake": ["Lake Guatavita"],
  "pink-dolphins": ["Amazon river dolphin"],
  "amazon-night": ["Red-eyed tree frog", "Amazon rainforest"],
  "quito-walk": ["Historic Center of Quito", "Church and Convent of St. Francis, Quito"],
  "basilica-towers": ["Basilica of the National Vow"],
  "brutalist-quito": ["es:Templo de La Dolorosa (Quito)", "es:Edificio CIESPAL"],
  teleferiqo: ["TelefériQo"],
  "otavalo-market": ["es:Plaza de los Ponchos", "Otavalo (city)"],
  "cuicocha-rim": ["Cuicocha"],
  "hat-workshop": ["Panama hat"]
};

const Photos = (() => {
  const bad = /montage|collage|flag|bandera|escudo|coat[_ ]of|locator|location|\bmap|mapa|logo|\.svg|\.gif/i;
  const found = {}; let ready = false;
  const text = h => new DOMParser().parseFromString(h || "", "text/html").body.textContent.trim().replace(/\s+/g, " ");
  const safe = u => /^https:\/\/([\w-]+\.)*(wikimedia|wikipedia|creativecommons)\.org\//.test(u || "") ? u : "";
  const api = (lang, p) => fetch(`https://${lang}.wikipedia.org/w/api.php?` + new URLSearchParams({ action: "query", format: "json", formatversion: "2", origin: "*", ...p })).then(r => { if (!r.ok) throw r.status; return r.json(); });
  const chunk = (l, n) => l.length ? [l.slice(0, n), ...chunk(l.slice(n), n)] : [];
  async function load() {
    try { const c = JSON.parse(localStorage.getItem("photos2") || "null"); if (c && Date.now() - c.t < 6048e5) { Object.assign(found, c.f); return true; } } catch {}
    const want = { en: new Set, es: new Set }, split = t => t.startsWith("es:") ? ["es", t.slice(3)] : ["en", t];
    Object.values(PHOTO_PAGES).flat().forEach(t => { const [l, n] = split(t); want[l].add(n); });
    const pic = {}, files = {};
    await Promise.all(Object.entries(want).flatMap(([l, s]) => chunk([...s], 45).map(async c => {
      const q = (await api(l, { redirects: 1, prop: "pageimages", piprop: "thumbnail|name", pithumbsize: 960, pilimit: 50, pilicense: "free", titles: c.join("|") })).query, by = {}, to = {};
      (q.pages || []).forEach(p => by[p.title] = p);
      [...(q.normalized || []), ...(q.redirects || [])].forEach(r => to[r.from] = r.to);
      c.forEach(n => { let t = n; for (let i = 0; i < 3 && to[t]; i++) t = to[t]; const p = by[t];
        if (p && p.thumbnail && !bad.test(p.pageimage) && safe(p.thumbnail.source)) { pic[l + ":" + n] = { u: p.thumbnail.source, f: p.pageimage }; files[p.pageimage] = 1; } });
    })));
    const cred = {};
    await Promise.all(chunk(Object.keys(files), 45).map(async c => {
      try { const q = (await api("en", { prop: "imageinfo", iiprop: "extmetadata|url", iiextmetadatafilter: "Artist|LicenseShortName", titles: c.map(f => "File:" + f).join("|") })).query;
        (q.pages || []).forEach(p => { const i = p.imageinfo && p.imageinfo[0]; if (i) cred[p.title.replace(/^File:/, "").replace(/ /g, "_")] = { a: text(i.extmetadata?.Artist?.value).slice(0, 60), l: text(i.extmetadata?.LicenseShortName?.value), h: safe(i.descriptionurl) }; });
      } catch {} }));
    for (const [id, l] of Object.entries(PHOTO_PAGES)) { const seen = new Set;
      found[id] = l.map(t => pic[split(t).join(":")]).filter(p => p && !seen.has(p.f) && seen.add(p.f)).map(p => { const c = cred[p.f.replace(/ /g, "_")] || {}; return [p.u, (c.a || "Wikimedia Commons") + (c.l ? ", " + c.l : ""), c.h || "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(p.f)]; }); }
    try { localStorage.setItem("photos2", JSON.stringify({ t: Date.now(), f: found })); } catch {}
    return true;
  }
  const get = id => MY_PHOTOS[id] || found[id] || [];
  // Puts a photo over the drawing in every [data-ph] box
  function fill(root = document) {
    root.querySelectorAll("[data-ph]:not([data-done])").forEach(b => { const l = get(b.dataset.ph).length ? get(b.dataset.ph) : get(b.dataset.fb), p = l[(+b.dataset.i || 0) % (l.length || 1)]; if (!p) return; b.dataset.done = 1;
      const i = new Image; i.alt = b.dataset.alt || ""; i.loading = b.dataset.eager ? "eager" : "lazy"; i.decoding = "async"; i.referrerPolicy = "no-referrer-when-downgrade";
      i.onload = () => { b.classList.add("has"); if (b.dataset.credit) { const c = document.createElement(p[2] ? "a" : "span"); c.className = "cred"; c.textContent = "Photo: " + p[1].replace(/^Photo: /, ""); if (p[2]) c.href = p[2]; b.append(c); } };
      i.onerror = () => { if (i.crossOrigin) { i.removeAttribute("crossorigin"); i.src = p[0]; } else i.remove(); }; if (/^https:/.test(p[0])) i.crossOrigin = "anonymous"; i.src = p[0]; b.append(i); });
  }
  const start = () => load().then(() => { ready = true; }, () => {}).then(() => { fill(); document.dispatchEvent(new Event("photos")); });
  return { start, fill, get, get ready() { return ready; } };
})();
