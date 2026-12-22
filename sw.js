// Makes the site work without signal. Own files: newest when online, saved copy when not.
// Photos: kept once seen, or all at once from "On the road > Offline". Google Maps is never stored (Google's rules): without signal you see our own map.
const V = "guide-5", PHOTOS = "guide-photos", OWN = ["./", "index.html", "style.css", "map.js", "basemap.js", "map/land.webp", "map/sea.webp", "map/wide.webp", "data.js", "trips.js", "photos.js", "travel.js", "app.js", "config.js", "gmap.js", "explore.js", "manifest.webmanifest", "icon-192.png"];
addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(OWN)).then(() => skipWaiting())));
addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("guide-") && x !== V && x !== PHOTOS).map(x => caches.delete(x)))).then(() => clients.claim())));
const keep = async (name, req, res) => { if (res.ok) { const c = await caches.open(name); await c.put(req, res.clone()); } return res; };
addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url); if (r.method !== "GET") return;
  if (u.origin === location.origin) {
    e.respondWith((async () => {
      const saved = await caches.match(r, { ignoreSearch: true }), net = fetch(r).then(x => keep(V, r, x));
      if (!saved) return net;
      e.waitUntil(net.catch(() => {}));
      return Promise.race([net.catch(() => saved), new Promise(ok => setTimeout(ok, 2500, saved))]);
    })());
  } else if (u.hostname === "upload.wikimedia.org") e.respondWith(caches.match(r).then(h => h || fetch(r).then(x => keep(PHOTOS, r, x))));
  else if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(caches.match(r).then(h => h || fetch(r).then(x => keep(V, r, x))));
});
