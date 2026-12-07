const V='promptlab-v3-11-dagnerui-40';
const FILES=['dagner-ui/mobile-nav.css?v=1','dagner-ui/mobile-nav.js?v=1','dagner-ui/rail.css?v=38','dagner-ui/rail.js?v=38','./','index.html','manifest.json?v=311','favicon.png','apple-touch-icon.png','icon-192.png','icon-512.png','icon-maskable-mobile-192.png','icon-maskable-mobile-512.png','brand-promptlab.webp','dagner-ui/tokens.css?v=39','dagner-ui/promptlab.css?v=39','dagner-ui/foundation.css?v=38','dagner-ui/icons.css?v=38','dagner-ui/fonts/tabler-icons.woff2',...['400','500','600','700','800'].map(w=>'fonts/inter-'+w+'.woff')];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('promptlab-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c));}return res}).catch(async()=>{const cache=await caches.open(V);return (await cache.match(r))||(r.mode==='navigate'?(await cache.match('index.html')):undefined)||Response.error()}));
});
