/* global self, caches, URL, fetch, Response */
const prefix = 'xero-experience-'
const current = prefix + '__VERSION__'
const assets = [/* precache */].flat()

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(current)
      .then((cache) => cache.addAll(assets))
      .then(() => self.skipWaiting()),
  )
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
  // A refresh should load the latest intro, even with an older tab open.
  // Keep the matching, precached shell available when the device is offline.
  if (home) {
    event.respondWith(
      fetch(request, { cache: 'no-cache' }).catch(async () => {
        const cached = await (await caches.open(current)).match(key)
        return cached ?? Response.error()
      }),
    )
    return
  }
  event.respondWith(
    caches.open(current).then(async (cache) => (await cache.match(key)) ?? fetch(request)),
  )
})
