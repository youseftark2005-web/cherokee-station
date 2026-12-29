/* the newest version always comes from the internet first, so price changes show at once; the saved copy is only for when there is no connection */
const V="cherokee-1935b71f6e",LIB="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js",
 CORE=["./","ramadan.html","eid.html","menu.js","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(async c=>{await c.addAll(CORE.map(u=>new Request(u,{cache:"reload"})));try{await c.add(new Request(LIB,{mode:"cors",credentials:"omit"}))}catch{}await self.skipWaiting()})));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("cherokee-")&&n!=V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!="GET")return;
 if(r.url==LIB){e.respondWith(caches.match(r.url).then(h=>h||fetch(r)));return}
 if(u.origin!=location.origin||!u.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(V),key=u.origin+u.pathname.replace(/index\.html$/,"");
  const net=fetch(r.mode=="navigate"?new Request(u.href,{cache:"no-cache",credentials:"same-origin"}):new Request(r,{cache:"no-cache"})).then(x=>{if(x.ok&&x.type=="basic"&&!x.redirected)c.put(key,x.clone());return x});net.catch(()=>{});
  const old=await c.match(key);if(!old)return net;
  /* a very slow connection falls back to the saved copy after 6 seconds */
  return Promise.race([net.catch(()=>old),new Promise(f=>setTimeout(()=>f(old),6000))])})())});
