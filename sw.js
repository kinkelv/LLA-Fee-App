const CACHE_NAME = "lla-app-v1";
const ASSETS = ["./", "./index.html", "./logo.jpg", "./manifest.json"];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("fetch", event => {
  // Always go to the network for Google Apps Script API calls
  if (event.request.url.includes("script.google.com")) return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
