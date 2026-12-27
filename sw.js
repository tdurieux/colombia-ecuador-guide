// Makes the site work without signal. Own files: newest when online, saved copy when not.
// Photos: kept once seen, or all at once from "Trip > Today > Offline". Google Maps is never stored (Google's rules): without signal you see our own map.
const V = "guide-277", PHOTOS = "guide-photos", OWN = ["./", "index.html", "style.css", "map.js", "basemap.js", "map/mapbox.svg", "map/land.webp", "map/sea.webp", "map/wide.webp", "data.js", "trips.js", "alt.js", "fonts/archivo.woff2", "fonts/source-serif-4.woff2", "map/contours.svg", "map/ink-frame.svg", "map/andes-ink.svg", "map/galapagos-ink.svg", "map/andes-graphite.jpg", "map/andes-lines.svg", "map/andes-coast.webp", "map/andes-relief.jpg", "map/galapagos-relief.webp", "icon.svg", "photos/catalog.js", "photos/venues.js", "photos.js", "travel.js", "place.js", "guides.js", "place-essays.js", "editorial.js", "food.js", "venue-locations.js", "venue-data-licenses.txt", "days.js", "icons.js", "art.js", "planner.js", "dayplan.js", "board.js", "app.js", "visit.js", "audio/recordings.js", "audio/languages.js", "photos/bogota-0-hd.jpg", "photos/quito-4.jpg", "photos/filandia-eaves.jpg", "field/atlas-view.js", "field/edition.js", "field/edition-data.js", "photos/bogota-1.jpg", "photos/bogota-4.jpg", "photos/medellin-1.jpg", "photos/medellin-2.jpg", "photos/cartagena-0.jpg", "photos/cartagena-1.jpg", "photos/mompox-2.jpg", "photos/quito-0.jpg", "photos/quito-1.jpg", "photos/cuenca-0.jpg", "photos/cuenca-1.jpg", "photos/cuenca-3-view.jpg", "photos/bogota-0.jpg", "photos/salento-0.jpg", "photos/audio-septima.jpg", "photos/audio-salento-steps.jpg", "photos/audio-bogota-court.jpg", "photos/audio-unal-steps.jpg", "photos/filandia-1.jpg", "photos/audio-santo-domingo.jpg", "photos/cover-orquideorama.jpg", "photos/cover-san-felipe.jpg", "photos/audio-bovedas-arches.jpg", "photos/cover-santa-barbara.jpg", "photos/cover-compania.jpg", "photos/cover-san-francisco.jpg", "photos/audio-ciespal-hall.jpg", "photos/audio-domes-cuenca.jpg", "photos/cover-tomebamba.jpg", "photos/cover-cuenca-municipal.jpg", "photos/audio-compania-nave.jpg", "field/architecture.js", "design/guide/atlas.html", "field/plates.js", "field/notes.js", "field/bogota-streets.svg", "field/bogota-river.webp", "field/avenue.svg", "field-guide.js", "guide-links.js", "audioguide.js", "audio.js", "audio-art.js", "audio-studies.js", "visits.js", "sights.js", "booklet.js", "booklet-map.js", "booklet-figures.js", "photos/print.js", "booklet.css", "config.js", "gmap.js", "explore.js", "manifest.webmanifest", "icon-192.png", "art/andes.svg", "art/andes-strip.svg", "art/north.svg", "art/andes-atlas.svg", "art/cotopaxi-plan.svg", "art/ruiz-plan.svg", "art/banos.svg", "art/barichara.svg", "art/barranquilla.svg", "art/bogota.svg", "art/bucaramanga.svg", "art/minca.svg", "art/cali.svg", "art/palomino.svg", "art/rincon-del-mar.svg", "art/la-guajira.svg", "art/latacunga.svg", "art/tababela.svg", "art/cajas.svg", "art/cartagena.svg", "art/chicamocha.svg", "art/chimborazo.svg", "art/ciudad-perdida.svg", "art/cocora.svg", "art/cocuy.svg", "art/cotopaxi.svg", "art/cuenca.svg", "art/filandia.svg", "art/galapagos.svg", "art/guatape.svg", "art/guatavita.svg", "art/ingapirca.svg", "art/jardin.svg", "art/leticia.svg", "art/manizales.svg", "art/medellin.svg", "art/mindo.svg", "art/mompox.svg", "art/nuqui.svg", "art/otavalo.svg", "art/quilotoa.svg", "art/quito.svg", "art/riosucio.svg", "art/rosario.svg", "art/salento.svg", "art/san-agustin.svg", "art/san-andres.svg", "art/santa-marta.svg", "art/santa-rosa.svg", "art/tatacoa.svg", "art/tayrona.svg", "art/villa-de-leyva.svg", "art/zipaquira.svg"];
// Raise the number in V and every "?v=" in index.html together, at each update: a browser must never mix files of two versions.
const VER = "?v=" + V.split("-")[1], here = new URL("./", location).pathname, own = new Set(OWN.map(u => new URL(u, location).pathname));
addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(OWN.map(u => new Request(u, { cache: "reload" })))).then(() => skipWaiting())));
addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("guide-") && x !== V && x !== PHOTOS).map(x => caches.delete(x)))).then(() => clients.claim())));
const keep = async (name, req, res) => { if (res.ok) { const c = await caches.open(name); await c.put(req, res.clone()); } return res; };
// Cache one complete guide on first play. Browsers request byte ranges for
// playback and seeking, but Cache Storage cannot store partial (206) responses.
async function guideAudio(request) {
  const cache = await caches.open(V);
  let response = await cache.match(request.url);
  if (!response) {
    response = await fetch(request.url);
    if (response.status !== 200) return response;
    await cache.put(request.url, response.clone()).catch(() => {});
  }
  const range = /^bytes=(\d*)-(\d*)$/i.exec(request.headers.get("Range"));
  if (!range) return response;
  const blob = await response.blob();
  const start = range[1] ? Number(range[1]) : Math.max(0, blob.size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), blob.size - 1) : blob.size - 1;
  if (start > end) return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + blob.size } });
  return new Response(blob.slice(start, end + 1, "audio/mpeg"), {
    status: 206, headers: { "Accept-Ranges": "bytes", "Content-Length": String(end - start + 1),
      "Content-Range": `bytes ${start}-${end}/${blob.size}` }
  });
}
addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url); if (r.method !== "GET") return;
  if (u.origin === location.origin && u.pathname.startsWith(here)) {
    if (u.pathname.endsWith(".mp3") && (u.pathname.startsWith(here + "audio/") || u.pathname.startsWith(here + "field/"))) {
      e.respondWith(guideAudio(r));
      return;
    }
    if (u.search && u.search !== VER && u.search.startsWith("?v=")) return; // a newer page asks for its own files: straight from the network
    if (!own.has(u.pathname) && u.pathname.startsWith(here + "photos/") && u.pathname.endsWith(".jpg")) {
      e.respondWith(caches.open(PHOTOS).then(async c => await c.match(r) || keep(PHOTOS, r, await fetch(r))));
      return;
    }
    e.respondWith((async () => {
      const page = r.mode === "navigate", saved = await (await caches.open(V)).match(r, { ignoreSearch: true }), net = fetch(r, page ? { cache: "no-cache" } : {}).then(x => own.has(u.pathname) ? x : keep(V, r, x));
      if (!saved) return net;
      e.waitUntil(net.catch(() => {}));
      return Promise.race([net.catch(() => saved), new Promise(ok => setTimeout(ok, 2500, saved))]);
    })());
  } else if (u.hostname === "upload.wikimedia.org" || u.hostname === "thumb.wikimedia.org") e.respondWith(caches.match(r).then(h => h || fetch(r).then(x => keep(PHOTOS, r, x))));
});
