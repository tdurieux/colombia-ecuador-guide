// Makes the site work without signal. Own files: newest when online, saved copy when not.
// Photos: kept once seen, or all at once from "Trip > Today > Offline". Google Maps is never stored (Google's rules): without signal you see our own map.
const V = "guide-79", PHOTOS = "guide-photos", OWN = ["./", "index.html", "style.css", "map.js", "basemap.js", "map/mapbox.svg", "map/land.webp", "map/sea.webp", "map/wide.webp", "data.js", "trips.js", "alt.js", "fonts/archivo.woff2", "fonts/source-serif-4.woff2", "map/contours.svg", "map/ink-frame.svg", "map/andes-ink.svg", "map/galapagos-ink.svg", "map/andes-graphite.jpg", "map/andes-lines.svg", "map/andes-coast.webp", "map/andes-relief.jpg", "map/galapagos-relief.webp", "icon.svg", "photos/catalog.js", "photos/venues.js", "photos.js", "travel.js", "place.js", "guides.js", "food.js", "venue-locations.js", "venue-data-licenses.txt", "days.js", "icons.js", "art.js", "planner.js", "dayplan.js", "board.js", "app.js", "visit.js", "visits.js", "sights.js", "booklet.js", "booklet-map.js", "booklet.css", "config.js", "gmap.js", "explore.js", "manifest.webmanifest", "icon-192.png", "art/andes.svg", "art/andes-strip.svg", "art/north.svg", "art/andes-atlas.svg", "art/cotopaxi-plan.svg", "art/ruiz-plan.svg", "art/banos.svg", "art/barichara.svg", "art/barranquilla.svg", "art/bogota.svg", "art/cajas.svg", "art/cartagena.svg", "art/chicamocha.svg", "art/chimborazo.svg", "art/ciudad-perdida.svg", "art/cocora.svg", "art/cocuy.svg", "art/cotopaxi.svg", "art/cuenca.svg", "art/filandia.svg", "art/galapagos.svg", "art/guatape.svg", "art/guatavita.svg", "art/ingapirca.svg", "art/jardin.svg", "art/leticia.svg", "art/manizales.svg", "art/medellin.svg", "art/mindo.svg", "art/mompox.svg", "art/nuqui.svg", "art/otavalo.svg", "art/quilotoa.svg", "art/quito.svg", "art/riosucio.svg", "art/rosario.svg", "art/salento.svg", "art/san-agustin.svg", "art/san-andres.svg", "art/santa-marta.svg", "art/santa-rosa.svg", "art/tatacoa.svg", "art/tayrona.svg", "art/villa-de-leyva.svg", "art/zipaquira.svg"];
// Raise the number in V and every "?v=" in index.html together, at each update: a browser must never mix files of two versions.
const VER = "?v=" + V.split("-")[1], here = new URL("./", location).pathname, own = new Set(OWN.map(u => new URL(u, location).pathname));
addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(OWN.map(u => new Request(u, { cache: "reload" })))).then(() => skipWaiting())));
addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("guide-") && x !== V && x !== PHOTOS).map(x => caches.delete(x)))).then(() => clients.claim())));
const keep = async (name, req, res) => { if (res.ok) { const c = await caches.open(name); await c.put(req, res.clone()); } return res; };
addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url); if (r.method !== "GET") return;
  if (u.origin === location.origin && u.pathname.startsWith(here)) {
    if (u.search && u.search !== VER && u.search.startsWith("?v=")) return; // a newer page asks for its own files: straight from the network
    if (u.pathname.startsWith(here + "photos/") && u.pathname.endsWith(".jpg")) {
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
