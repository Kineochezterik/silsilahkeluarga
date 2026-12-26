const C='silsilah-v28',F=['./','index.html','app.js','data.json','manifest.json','favicon.ico','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
// ambil versi terbaru bila online, pakai simpanan bila offline
// permintaan ke situs lain (mis. GitHub API) tidak disentuh atau disimpan
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==self.location.origin||u.searchParams.has('segar')||u.pathname.endsWith('.apk'))return;e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const s=r.clone();caches.open(C).then(c=>c.put(e.request,s))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
