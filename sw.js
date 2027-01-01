/* Mubexo Digital: keeps the site working offline. Pages load fresh when online. */
const CACHE = "mubexo-v16";
const SHELL = ["./", "index.html", "privacy.html", "404.html", "assets/pages.css", "assets/icon-192.png", "assets/favicon-32.png", "manifest.webmanifest"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || /\.mp4$/.test(u.pathname)) return;
  if (r.mode === "navigate") {
    /* fresh page when the network is quick, saved page after 1.2 s when it is slow; the saved copy is refreshed either way */
    const net = fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); } return res; });
    const saved = () => caches.match(r, { ignoreSearch: true });
    e.waitUntil(net.catch(() => {}));
    e.respondWith(Promise.race([net.catch(() => null), new Promise(d => setTimeout(d, 1200))]).then(x => x || saved().then(m => m || net.catch(() => caches.match("index.html")))));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok && /\.(png|jpg|webp|woff2|css|webmanifest)$/.test(u.pathname)) { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); } return res; })));
});
