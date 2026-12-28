/* global self, caches, URL, fetch */
const prefix = 'xero-experience-'
const current = prefix + '__VERSION__'
const assets = [/* precache */].flat()

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(current).then((cache) => cache.addAll(assets)))
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(
        keys
          .filter((key) => key.startsWith(prefix) && key !== current)
          .map((key) => caches.delete(key)),
      )
      await self.clients.claim()
    })(),
  )
})
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return
  const home =
    request.mode === 'navigate' && ['/', '/experience', '/experience/'].includes(url.pathname)
  const key = home ? '/index.html' : url.pathname
  if (!assets.includes(key)) return
  event.respondWith(
    caches.open(current).then(async (cache) => (await cache.match(key)) ?? fetch(request)),
  )
})
