// Offline support: fresh version from the network first, saved copy when offline
const CACHE='dragon-island-v6';
const FILES=['./', 'bee.js', 'questions.js', 'facts.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'fonts/alegreya-cyrillic-500-normal.woff2', 'fonts/alegreya-cyrillic-700-normal.woff2', 'fonts/alegreya-cyrillic-800-normal.woff2', 'fonts/alegreya-latin-500-normal.woff2', 'fonts/alegreya-latin-700-normal.woff2', 'fonts/alegreya-latin-800-normal.woff2', 'fonts/almendra-latin-400-normal.woff2', 'fonts/almendra-latin-700-normal.woff2', 'fonts/ruslan-display-cyrillic-400-normal.woff2', 'fonts/ruslan-display-latin-400-normal.woff2', 'img/dragon.webp', 'img/fear.webp', 'img/hero-a.jpg', 'img/hero-b.jpg', 'img/hero-c.jpg', 'img/hero.jpg', 'img/people.webp', 'img/ronin.webp', 'img/table.jpg', 'img/things-b.webp', 'img/things.webp', 'snd/crowd.mp3', 'snd/vale.mp3', 'snd/clock.mp3', 'snd/bell.mp3'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('dragon-island-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.status===200){const c=r.clone();e.waitUntil(caches.open(CACHE).then(x=>x.put(e.request,c)))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true})
      .then(r=>part(e.request,r)).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))));
});
// плеер просит звук частями: вырезаем нужный кусок из сохранённой копии
async function part(q,r){const m=/^bytes=(\d+)-(\d*)/.exec(q.headers.get('range')||'');if(!r||!m)return r;const b=await r.blob(),a=+m[1],z=m[2]?Math.min(+m[2],b.size-1):b.size-1;return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Range':`bytes ${a}-${z}/${b.size}`,'Content-Length':z-a+1,'Accept-Ranges':'bytes'}})}
