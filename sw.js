/* Mubexo Digital: keeps the site working offline. Pages load fresh when online. */
const CACHE = "mubexo-v2";
const SHELL = ["./", "index.html", "privacy.html", "404.html", "assets/pages.css", "assets/icon-192.png", "assets/icon-512.png", "assets/favicon-32.png", "manifest.webmanifest"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || /\.mp4$/.test(u.pathname)) return;
  if (r.mode === "navigate") {
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); return res; }).catch(() => caches.match(r).then(m => m || caches.match("index.html"))));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok && /\.(png|jpg|css|webmanifest)$/.test(u.pathname)) { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); } return res; })));
});
