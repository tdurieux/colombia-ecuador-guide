// Keeps the site working without signal: own files are refreshed in the background, photos are kept once seen.
const V = "guide-1", OWN = ["./", "index.html", "style.css", "map.js", "art.js", "data.js", "trips.js", "photos.js", "app.js"];
addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(OWN)).then(() => skipWaiting())));
addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V && x.startsWith("guide-")).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener("fetch", e => {
  const u = new URL(e.request.url); if (e.request.method !== "GET") return;
  const own = u.origin === location.origin, img = u.hostname === "upload.wikimedia.org", font = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!own && !img && !font) return;
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(e.request);
    const net = fetch(e.request).then(r => { if (r.ok || r.type === "opaque") c.put(e.request, r.clone()); return r; });
    if (hit) { if (own) e.waitUntil(net.catch(() => {})); else net.catch(() => {}); return hit; }
    return net;
  }));
});
