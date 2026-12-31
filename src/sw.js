// Service worker for Top Engineers Club (PWA).
// Pages: network first, fall back to the saved copy when offline.
// Files in assets/: saved copy first, refreshed in the background.
// The build (tools/build.mjs) sets VERSION from the content, so every change makes phones drop their old files.
const VERSION = 'dev';
const CORE = [
  './', 'index.html', 'login.html', 'plans.html', 'legal.html', 'onboarding.html', 'network.html', 'meetup.html', 'earn.html',
  'seminars.html', 'jobs.html', 'courses.html', 'profile.html', 'notifications.html', 'settings.html', 'offline.html',
  'assets/site.css', 'assets/home.css', 'assets/home.js', 'assets/member.css', 'assets/site.js', 'assets/club.js', 'assets/member.js', 'assets/tasks.js', 'assets/mentor.js', 'assets/people.js', 'assets/faces.js', 'assets/seminars.js', 'assets/onboarding.js', 'assets/icons.svg',
  'assets/icons/icon-192.png', 'assets/fonts/instrument-sans-latin-400-normal.woff2', 'assets/fonts/instrument-sans-latin-600-normal.woff2', 'assets/fonts/bricolage-grotesque-latin-700-normal.woff2'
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
