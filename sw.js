// يحفظ ما تم فتحه ليعمل دون إنترنت (عدا التلاوات)
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.destination==='audio'||r.url.endsWith('.mp3')||r.headers.has('range'))return;
  e.respondWith(fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open('rimal-v1').then(k=>k.put(r,c))}return res}).catch(()=>caches.match(r).then(m=>m||Response.error())))});

