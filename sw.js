// Always asks the website for the newest version first. The saved copy is only for when there is no connection.
const STORE='minichess',FILES=['./','peerjs.min.js','logo.svg','icon-192.png','manifest.webmanifest'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(STORE).then(c=>c.addAll(FILES).then(()=>c.add('crown.webp').catch(()=>{}))))});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||u.origin!==location.origin)return;
  const[own,kind]=/^.*(\/(?:road|boss)\/)[^/]+\//.exec(u.pathname)||[];
  if(own)return e.respondWith(caches.match(q).then(s=>s||fetch(q).then(r=>{
    if(r.ok){const k=r.clone();e.waitUntil(caches.open(STORE).then(async c=>{for(const x of await c.keys()){const p=new URL(x.url).pathname;if(p.includes(kind)&&!p.startsWith(own))await c.delete(x)}await c.put(q,k)}).catch(()=>{}))}
    return r;
  })));
  const page=q.mode==='navigate',saved=()=>caches.match(page?'./':q,{ignoreSearch:true});
  const fresh=fetch(q.url,{cache:'no-cache'}).then(async r=>{
    if(r.ok){const c=await caches.open(STORE);await c.put(page?'./':q,r.clone())}
    return r;
  });
  // A dead slow connection falls back to the saved copy after 5 seconds.
  const slow=new Promise(ok=>setTimeout(ok,5000)).then(saved).then(r=>r||fresh);
  e.respondWith(Promise.race([fresh.catch(async()=>await saved()||Response.error()),slow]));
});
