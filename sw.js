const v="pupu-finals-01",urls=["./","index.html","study.bin","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","maskable.png","teach.webp"];
self.oninstall=e=>e.waitUntil(caches.open(v).then(c=>c.addAll(urls)).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(self.clients.claim());
self.onfetch=e=>{if(e.request.method==="GET"&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(v).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))};
