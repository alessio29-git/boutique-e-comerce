// Service Worker for caching and performance
const CACHE_NAME = "boutique-v1"
const urlsToCache = [
  "/",
  "/styles.css",
  "/script.js",
  "/shop.html",
  "/about.html",
  "/contact.html",
  "/public/minimalist-flatlay.webp",
  "/public/minimalist-flatlay.jpg",
  "https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;500;600&family=Montserrat:wght@600;700;900&display=swap",
  "https://cdnjs.cloudflare.com/ajax/libs/lucide/0.263.1/lucide.min.css",
]

// Install event - cache resources
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache)
    }),
  )
})

// Fetch event - serve from cache, fallback to network
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      // Return cached version or fetch from network
      return response || fetch(event.request)
    }),
  )
})

// Activate event - clean up old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName)
          }
        }),
      )
    }),
  )
})
