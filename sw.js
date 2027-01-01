const C="adhkar-2.9.1",F=["./","index.html","manifest.webmanifest","logo-192.png","logo-512.png","icon-maskable-192-v3.png","icon-maskable-512-v3.png","apple-touch-icon-180-v3.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(n=>{const k=n.clone();if(n.ok||n.type==="opaque")caches.open(C).then(c=>c.put(e.request,k));return n}).catch(()=>caches.match(e.request)))});
self.addEventListener("message",e=>{if(e.data==="skip")self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("adhkar-")&&x!==C).map(x=>caches.delete(x))))));
