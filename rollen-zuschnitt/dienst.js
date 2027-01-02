/* Läuft auch ohne Internet: gespeicherte Seite sofort zeigen, neue Fassung im Hintergrund holen. */
const N = 'rollen-zuschnitt', S = ['', 'manifest.webmanifest', 'manifest-en.webmanifest', 'symbol-192.png', 'symbol-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(N).then(c => c.addAll(S.map(f => './' + f))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), f = u.pathname.slice(new URL('./', self.location).pathname.length); if (e.request.method !== 'GET' || u.origin !== location.origin || !S.includes(f)) return;
  e.respondWith(caches.open(N).then(async c => { const k = './' + f, alt = await c.match(k), neu = fetch(new Request(k, { cache: 'no-cache' })).then(async r => { if (r.ok) await c.put(k, r.clone()); return r; }); if (!alt) return neu; e.waitUntil(neu.catch(() => { })); return alt; }));
});
