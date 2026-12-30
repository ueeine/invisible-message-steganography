// Keeps a copy of the page so it opens offline. Online visits always fetch the latest version.
const CACHE = "tuckaway-v1";
const FILES = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("tuckaway-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener("fetch", e => {
  if(e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try{
      const res = await fetch(e.request);
      if(res.ok) await cache.put(e.request, res.clone());
      return res;
    }catch{
      return (await cache.match(e.request, {ignoreSearch:true})) || (e.request.mode === "navigate" && await cache.match("./")) || Response.error();
    }
  })());
});
