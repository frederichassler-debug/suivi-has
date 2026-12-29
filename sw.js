/* Réseau d'abord (mises à jour immédiates), copie locale sans Internet */
const C='suivi-had';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','police-400.woff2','police-700.woff2','icone-192.png','manifest.webmanifest','propositions.json','pdfjs/pdf.min.js','pdfjs/pdf.worker.min.js'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json'))return;
  e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(u.origin+u.pathname,k)))}return r}).catch(()=>caches.match(u.origin+u.pathname).then(r=>r||Response.error())))});
