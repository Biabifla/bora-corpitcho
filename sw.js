const CACHE='bora-corpitcho-v0.1.10';
const FILES=['./','./index.html','./style.css','./app.js','./manifest.webmanifest','./assets/hero.webp','./assets/avatars.webp','./assets/stickers.webp','./assets/display.ttf','./assets/body.ttf','./assets/bold.ttf','./assets/icon-192.png','./assets/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('bora-corpitcho-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 if(req.mode==='navigate'){e.respondWith(fetch(req).catch(()=>caches.match('./index.html')));return}
 e.respondWith(caches.match(req).then(r=>r||fetch(req)));
});
