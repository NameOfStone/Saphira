const CACHE_NAME = 'saphira-shell-v8';
const LEGACY_CACHE_NAMES = new Set(['pediatric-calc-v1']);
const APP_SHELL = [
  './index.html',
  './manifest.json',
  './icon.png',
  './assets/css/app.css',
  './assets/js/data/drug-data.mjs',
  './assets/js/data/age-based.mjs',
  './assets/js/data/antibiotic.mjs',
  './assets/js/data/antipyretic.mjs',
  './assets/js/data/respiratory.mjs',
  './assets/js/data/gastro.mjs',
  './assets/js/data/antifungal.mjs',
  './assets/js/data/antihistamine.mjs',
  './assets/js/data/injectable.mjs',
  './assets/js/app.js',
  './assets/js/core/formatters.mjs',
  './assets/js/features/drug-search.mjs',
  './assets/js/features/weight-mode.mjs',
  './assets/js/features/age-mode.mjs',
  './assets/js/calculators/weight-calculator.mjs',
  './assets/js/calculators/age-calculator.mjs'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(
        names
          .filter(name =>
            LEGACY_CACHE_NAMES.has(name) ||
            (name.startsWith('saphira-shell-') && name !== CACHE_NAME)
          )
          .map(name => caches.delete(name))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            event.waitUntil(
              caches.open(CACHE_NAME).then(cache => cache.put(request, copy))
            );
          }
          return response;
        })
        .catch(async () => {
          const cachedPage = await caches.match(request);
          return cachedPage || caches.match('./index.html');
        })
    );
    return;
  }

  const isAppAsset = /\.(?:html|css|js|mjs|json|png|svg|ico|webmanifest)$/i.test(requestUrl.pathname);
  if (!isAppAsset) return;

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          event.waitUntil(
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy))
          );
        }
        return response;
      });
    })
  );
});
