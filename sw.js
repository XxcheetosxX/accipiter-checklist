/* Internet primeiro; sem sinal na pista, abre a última versão salva no aparelho. */
const C='accipiter-checklist-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim().then(()=>fetch('./',{cache:'no-store'})).then(async r=>{if(r.ok)await (await caches.open(C)).put('./',r)}).catch(()=>{})));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith((async()=>{
    const c=await caches.open(C);
    try{const r=await fetch(e.request,{cache:'no-store',signal:AbortSignal.timeout?AbortSignal.timeout(8000):undefined});if(r.ok)await c.put('./',r.clone());return r}
    catch(x){return (await c.match('./'))||Response.error()}
  })());
});
