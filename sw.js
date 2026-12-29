/* Keeps Writ on the phone. Change V whenever any file changes, so phones fetch the new version. */
const V='writ-2-3';
const FILES=["./", "app.js", "constitution.js", "desk.js", "guides.js", "icon-180.png", "icon-192.png", "icon-512.png", "icon-mask.png", "lumen.js", "manifest.webmanifest", "poppins-light.woff", "poppins-medium.woff", "poppins-regular.woff", "pwa.js", "story.js", "apps/eyewise.webp", "apps/itihas.webp", "apps/meridian.webp", "apps/noor.webp", "apps/parsec.webp", "apps/torque.webp", "apps/writ.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(async c=>{for(let i=0;i<FILES.length;i+=8)await c.addAll(FILES.slice(i,i+8).map(f=>new Request(f,{cache:'reload'})));}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('writ-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>x.ok?x:caches.match('./').then(c=>c||x)).catch(()=>caches.match('./')));return;}
 if(u.origin===location.origin){e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>c||fetch(r)));return;}});
