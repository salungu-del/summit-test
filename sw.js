const C='dat-health-v4',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','cisco_logo_white.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))));