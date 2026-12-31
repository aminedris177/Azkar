const C="adhkar-v2",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(n=>{const k=n.clone();if(n.ok||n.type==="opaque")caches.open(C).then(c=>c.put(e.request,k));return n}).catch(()=>caches.match(e.request)))});
