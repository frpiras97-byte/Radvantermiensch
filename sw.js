const CACHE = "termien-v1";
const ASSETS = ["/radvantermiensch/", "/radvantermiensch/index.html", "/radvantermiensch/manifest.json", "/radvantermiensch/logo.png", "/radvantermiensch/icon-192.png", "/radvantermiensch/icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener("fetch", e => {
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
