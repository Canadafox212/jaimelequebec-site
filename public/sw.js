// Service Worker — J'aime le Québec
// Bump CACHE_VER to invalidate all caches on next deploy
const CACHE_VER     = 'v2'
const SHELL_CACHE   = `jlq-shell-${CACHE_VER}`
const PAGES_CACHE   = `jlq-pages-${CACHE_VER}`
const IMAGES_CACHE  = `jlq-images-${CACHE_VER}`
const ALL_CACHES    = [SHELL_CACHE, PAGES_CACHE, IMAGES_CACHE]

const IMAGES_MAX    = 60   // max entries in image cache

// Pre-cache only lightweight stable assets; hashed _next/static handled on demand
const PRECACHE_URLS = [
  '/manifest.json',
  '/manifest-en.json',
  '/icons/icon-192.png',
  '/icons/icon-192-maskable.png',
  '/apple-touch-icon.png',
]

// ── Install ──────────────────────────────────────────────────────────────────
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(SHELL_CACHE)
      .then((c) => c.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  )
})

// ── Activate — purge old caches ──────────────────────────────────────────────
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => !ALL_CACHES.includes(k)).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  )
})

// ── Fetch ────────────────────────────────────────────────────────────────────
self.addEventListener('fetch', (e) => {
  const { request } = e
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  if (url.origin !== location.origin) return

  const path = url.pathname

  // /_next/static/ — immutable hashed assets → cache-first
  if (path.startsWith('/_next/static/')) {
    e.respondWith(cacheFirst(request, SHELL_CACHE))
    return
  }

  // Images & icons & maps → cache-first with size limit
  if (
    path.startsWith('/images/') ||
    path.startsWith('/icons/')  ||
    path.startsWith('/maps/')
  ) {
    e.respondWith(cacheFirstWithLimit(request, IMAGES_CACHE, IMAGES_MAX))
    return
  }

  // HTML pages (accept: text/html) → network-first : toujours la version en ligne,
  // la copie en cache ne sert que hors connexion (sinon une page ancienne, avec des
  // liens vers des articles retirés, pouvait s'afficher pendant des jours).
  if (request.headers.get('accept')?.includes('text/html')) {
    e.respondWith(networkFirstPage(request, PAGES_CACHE))
    return
  }

  // Everything else (API, fonts, other) → network-first
  e.respondWith(networkFirst(request))
})

// ── Strategies ───────────────────────────────────────────────────────────────

async function cacheFirst(request, cacheName) {
  const cached = await caches.match(request)
  if (cached) return cached
  const response = await fetch(request)
  if (response.ok) {
    const cache = await caches.open(cacheName)
    cache.put(request, response.clone())
  }
  return response
}

async function cacheFirstWithLimit(request, cacheName, max) {
  const cached = await caches.match(request)
  if (cached) return cached
  const response = await fetch(request)
  if (response.ok) {
    const cache = await caches.open(cacheName)
    cache.put(request, response.clone())
    // Evict oldest entries beyond limit
    const keys = await cache.keys()
    if (keys.length > max) {
      await cache.delete(keys[0])
    }
  }
  return response
}

async function networkFirstPage(request, cacheName) {
  const cache = await caches.open(cacheName)
  try {
    const response = await fetch(request)
    if (response.ok) {
      const headers = new Headers(response.headers)
      headers.set('sw-cached-at', String(Date.now()))
      cache.put(request, new Response(response.clone().body, { status: response.status, headers }))
    }
    return response
  } catch {
    const cached = await cache.match(request)
    if (cached) return cached
    return new Response('Hors connexion / Offline', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
  }
}

async function networkFirst(request) {
  try {
    const response = await fetch(request)
    return response
  } catch {
    const cached = await caches.match(request)
    return cached || new Response('Offline', { status: 503 })
  }
}
