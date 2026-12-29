// service worker to cache the images and css

const CACHE_NAME = "shop-cache-v1";

const filesToCache = [
  "styles.css",
  "images/headphones.svg",
  "images/mug.svg",
  "images/backpack.svg"
];

// save the files when the worker installs
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(filesToCache);
    })
  );
});

// use the cached file if we have it, otherwise get it from the server
self.addEventListener("fetch", function (event) {
  event.respondWith(
    caches.match(event.request).then(function (response) {
      if (response) {
        return response;
      }
      return fetch(event.request)
    })
  );
});
