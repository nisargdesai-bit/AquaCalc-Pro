const CACHE="aquacalc-pro-v4.1.1";
const FILES=["./","./index.html","./style.css","./app.js","./calculators.js","./membrane-data.js","./vessel-data.js","./icons/aps-logo.webp","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("aquacalc-pro-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{const req=event.request;if(req.method!=="GET"||new URL(req.url).origin!==self.location.origin)return;if(req.mode==="navigate"){event.respondWith(fetch(req).catch(()=>caches.match("./index.html")));return}event.respondWith(caches.match(req).then(r=>r||fetch(req)))});
