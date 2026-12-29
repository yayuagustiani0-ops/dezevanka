// Supaya aplikasi tetap terbuka tanpa internet. Tidak pernah menyimpan catatan, foto, atau suara.
const PAGE='dz-halaman-29231b880f',MODEL='dz-model-2.0.0',FILES=["./", "manifest.webmanifest", "favicon.ico", "apple-touch-icon.png", "aset/vision.bin?v=2.0.0", "aset/ear.bin?v=2.0.0", "aset/face.bin?v=2.0.0", "aset/hand.bin?v=2.0.0", "aset/yamnet.bin?v=2.0.0", "aset/heic.bin?v=2.0.0"];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(PAGE);await Promise.all(FILES.filter(f=>!f.startsWith('aset/')).map(async f=>{const r=await fetch(f,{cache:'no-store',credentials:'same-origin'});if(!r.ok||r.redirected)throw Error(f);await c.put(f,r)}));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('dz-')&&k!==PAGE&&k!==MODEL)await caches.delete(k);await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(e.request.mode==='navigate'){
    // Jaringan dulu supaya pembaruan dan halaman login hosting tetap jalan.
    e.respondWith(fetch(e.request).catch(async()=>await caches.match('./')||Response.error()));return;
  }
  if(u.pathname.includes('/aset/')){
    e.respondWith((async()=>{const c=await caches.open(MODEL),hit=await c.match(e.request);if(hit)return hit;const r=await fetch(e.request);if(r.ok&&!r.redirected)c.put(e.request,r.clone()).catch(()=>{});return r})());return;
  }
  e.respondWith(fetch(e.request).catch(async()=>await caches.match(e.request)||Response.error()));
});
