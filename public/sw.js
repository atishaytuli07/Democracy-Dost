const CACHE_VERSION = 'democracy-dost-v1';
const SHELL_URLS = [
  '/',
  '/quiz',
  '/hierarchy',
  '/journey',
  '/forms',
  '/manifest.webmanifest',
  '/icon.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_VERSION)
      .then((cache) => cache.addAll(SHELL_URLS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== CACHE_VERSION)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Network-only for the chat API — no offline mode for live LLM calls.
  if (url.pathname.startsWith('/api/')) return;

  // Stale-while-revalidate for navigations and static assets.
  event.respondWith(
    caches.open(CACHE_VERSION).then(async (cache) => {
      const cached = await cache.match(request);
      const networkPromise = fetch(request)
        .then((response) => {
          if (response && response.ok && response.type === 'basic') {
            cache.put(request, response.clone());
          }
          return response;
        })
        .catch(() => null);

      if (cached) {
        // Update in background without blocking the response.
        networkPromise.catch(() => {});
        return cached;
      }

      const network = await networkPromise;
      if (network) return network;

      // Offline navigation fallback — serve the cached home page.
      if (request.mode === 'navigate') {
        const fallback = await cache.match('/');
        if (fallback) return fallback;
      }

      return new Response('Offline', { status: 503, statusText: 'Offline' });
    }),
  );
});
