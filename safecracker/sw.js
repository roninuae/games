// Offline support: fresh version from the network first, saved copy when offline
const CACHE='safecracker-v3';
const FILES=['./','bee.js','ronin.webp','manifest.webmanifest','icon-192.png','icon-512.png','fonts/alegreya-sans-cyrillic-500-normal.woff2','fonts/alegreya-sans-cyrillic-800-normal.woff2','fonts/alegreya-sans-latin-500-normal.woff2','fonts/alegreya-sans-latin-800-normal.woff2','fonts/yeseva-one-cyrillic-400-normal.woff2','fonts/yeseva-one-latin-400-normal.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('safecracker-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(CACHE).then(x=>x.put(e.request,c)))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))));
});
