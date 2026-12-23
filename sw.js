// Service worker for Top Engineers Club (PWA).
// Pages: network first, fall back to the saved copy when offline.
// Files in assets/: saved copy first, refreshed in the background.
// Change VERSION when you want every phone to drop its old saved files.
const VERSION = 'tec-v10';
const CORE = [
  './', 'index.html', 'login.html', 'plans.html', 'legal.html', 'onboarding.html',
  'profile.html', 'jobs.html', 'courses.html', 'settings.html', 'notifications.html', 'network.html', 'earn.html', 'meetup.html', 'offline.html',
  'assets/site.css', 'assets/site.js', 'assets/icons.svg', 'assets/pwa.js',
  'assets/icons/icon-192.png', 'assets/fonts/space-grotesk-latin-700-normal.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // WhatsApp, Apify proxy, etc. go straight to the network

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put(req, copy));
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('offline.html')))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(hit => {
      const fresh = fetch(req).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => hit);
      return hit || fresh;
    })
  );
});
