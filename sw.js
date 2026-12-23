const key='wortbild-app-v2', files=['./','./index.html','./icon.png','./manifest.webmanifest'];
const links=files.map(x=>new URL(x,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(key);
 await c.addAll(links.map(x=>new Request(x,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim();
 for(const k of await caches.keys())if(k.startsWith('wortbild-app-')&&k!==key)await caches.delete(k);
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);u.search='';
 if(e.request.method!=='GET'||!links.includes(u.href))return;
 e.respondWith((async()=>{const c=await caches.open(key);return await c.match(u.href)||fetch(e.request)})());
});
