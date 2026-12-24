const V="discounts-v6";
const LOCAL=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
const LIBS=["https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js","https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js","https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;800&display=swap"];
self.addEventListener("install",e=>{e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(LOCAL);await Promise.all(LIBS.map(u=>c.add(new Request(u,{mode:"no-cors"})).catch(()=>{})));self.skipWaiting()})())});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const same=new URL(r.url).origin===location.origin;
  e.respondWith((async()=>{
    const c=await caches.open(V),hit=await c.match(r,{ignoreSearch:same});
    const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==="opaque"))c.put(r,res.clone());return res}).catch(()=>null);
    if(hit){if(same)e.waitUntil(net);return hit}
    const res=await net;
    if(res)return res;
    if(r.mode==="navigate")return (await c.match("index.html"))||Response.error();
    return Response.error();
  })())});
