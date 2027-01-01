const CACHE_NAME = "seeinghands9-pwa-v3";
const APP_SHELL = [
  "/seeinghands9massage/",
  "/seeinghands9massage/index.html",
  "/seeinghands9massage/japanese-style-massage.html",
  "/seeinghands9massage/foot-massage.html",
  "/seeinghands9massage/logo.png",
  "/seeinghands9massage/app-icon.svg",
  "/seeinghands9massage/manifest.webmanifest",
  "/seeinghands9massage/assets/gallery/processed/IMG_20250709_143505-natural.webp",
  "/seeinghands9massage/assets/gallery/processed/IMG_20250709_143539-natural.webp",
  "/seeinghands9massage/assets/gallery/processed/IMG_20250709_143610-natural.webp",
  "/seeinghands9massage/assets/gallery/processed/IMG_20250709_143638-natural.webp",
  "/seeinghands9massage/assets/gallery/processed/IMG_20250709_143743-natural.webp",
  "/seeinghands9massage/assets/gallery/processed/IMG_20250709_143755-natural.webp",
  "/seeinghands9massage/assets/gallery/processed/IMG_20250709_155101-natural.webp",
  "/seeinghands9massage/assets/gallery/processed/IMG_20250709_155428-natural.webp"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith("seeinghands9-pwa-") && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || !url.pathname.startsWith("/seeinghands9massage/")) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put("/seeinghands9massage/index.html", copy));
        }
        return response;
      }).catch(async () => {
        return (await caches.match(request)) || (await caches.match("/seeinghands9massage/index.html"));
      })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => cached || fetch(request).then(response => {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }))
  );
});
