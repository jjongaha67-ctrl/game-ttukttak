const CACHE = "game-ttukttak-v12";
const ASSETS = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png",
  "./memory-card/index.html", "./number-reverse/index.html", "./reaction-test/index.html",
  "./whack-a-mole/index.html", "./color-match/index.html", "./math-quiz/index.html",
  "./rock-paper-scissors/index.html", "./number-guess/index.html",
  "./rabbit-bike-3d/index.html", "./fruit-catch-3d/index.html", "./balloon-pop-3d/index.html", "./rabbit-boat-3d/index.html", "./rabbit-match3/index.html", "./brick-breaker/index.html", "./watermelon-game/index.html"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
