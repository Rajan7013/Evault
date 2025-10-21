const CACHE_NAME = 'acadeshare-v1'
const STATIC_ASSETS = [
  '/',
  '/documents',
  '/search',
  '/favorites',
  '/downloads'
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_ASSETS))
  )
})

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return

  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) return response
        return fetch(event.request)
      })
      .catch(() => caches.match('/'))
  )
})