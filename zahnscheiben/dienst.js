/* Das Programm läuft auch ohne Internet: gespeicherte Seite sofort zeigen, neue Fassung im Hintergrund holen (ab dem nächsten Start).
   Die Seite zum Installieren kommt immer frisch. Andere Seiten dieser Adresse bleiben unberührt. */
const N='zahnscheiben-programm',S=['programm.html','manifest.webmanifest','manifest-en.webmanifest','symbol-192.png','symbol-512.png','symbol.ico'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(S)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),f=u.pathname.slice(new URL('./',self.location).pathname.length);if(e.request.method!=='GET'||u.origin!==location.origin||!S.includes(f))return;
 e.respondWith(caches.open(N).then(async c=>{const alt=await c.match(f),neu=fetch(new Request(f,{cache:'no-cache'})).then(async r=>{if(r.ok)await c.put(f,r.clone());return r;});if(!alt)return neu;e.waitUntil(neu.catch(()=>{}));return alt;}));});
