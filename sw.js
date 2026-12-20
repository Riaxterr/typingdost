const CACHE_NAME = "typingdost-v68";
const ASSETS_TO_CACHE = [
  "/",
  "/style.min.css?v=14.0",
  "/script.min.js?v=14.0",
  "/languageConfig.min.js?v=13.8",
  "/fontSystem.min.js?v=13.8",
  "/certVerify.min.js?v=13.1",
  "/manifest.json",
  "/favicon.ico",
  "/favicon-32x32.png",
  "/typingdost_brand.png",
  "/typingdost_brand.webp",
  "/typingdost_welcome.webp",
  "/typingdost_sleeping.webp",
  "/typingdost_determined.webp",
  "/typingdost_happy.webp",
  "/cyber_coffee_icon.webp"
];

// Service Worker Install Lifecycle (safe precache without breaking cold-load images)
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        ASSETS_TO_CACHE.map((assetUrl) => cache.add(assetUrl))
      );
    }).then(() => self.skipWaiting())
  );
});

// Service Worker Activation Lifecycle
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
});

// Service Worker Fetch Event Interception (Network First for HTML/Code, Cache First for Images/Audio)
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) {
    return;
  }

  const url = new URL(e.request.url);
  if (url.pathname === "/robots.txt" || url.pathname === "/sitemap.xml" || url.pathname === "/ads.txt") {
    return;
  }

  const isStaticMedia = /\.(png|jpe?g|ico|webp|woff2|svg)$/i.test(url.pathname);

  if (isStaticMedia) {
    e.respondWith(
      caches.match(e.request).then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }
        return fetch(e.request).then((networkResponse) => {
          if (networkResponse && networkResponse.ok && networkResponse.type === "basic") {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(e.request, responseToCache);
            });
          }
          return networkResponse;
        }).catch(() => caches.match(e.request));
      })
    );
  } else {
    e.respondWith(
      fetch(e.request).then((networkResponse) => {
        if (networkResponse && networkResponse.ok && networkResponse.type === "basic") {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(e.request, responseToCache);
          });
        }
        return networkResponse;
      }).catch(() => {
        return caches.match(e.request);
      })
    );
  }
});
