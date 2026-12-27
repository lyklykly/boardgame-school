/* 비행기 모드에서도 열리도록 모든 파일을 기기에 저장한다 */
const CACHE='flipped-mini-games-v1';
const FILES=['./','sweet-workshop/','number-stairs/','wild-patch/','tile-trail/','offline.js','fonts.css','manifest.webmanifest','icon-180.png','icon-512.png'];
const abs=f=>new URL(f,self.registration.scope).href;

self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  await c.addAll(FILES.map(f=>new Request(abs(f),{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('flipped-mini-games-')&&k!==CACHE)await caches.delete(k);
  await self.clients.claim();
})()));

/* 인터넷이 되면 최신 파일, 안 되거나 2.5초 넘게 느리면 저장된 파일 */
async function answer(req,key){
  const c=await caches.open(CACHE),saved=await c.match(key);
  const fresh=fetch(req).then(r=>{if(r.ok&&!r.redirected&&r.type==='basic')c.put(key,r.clone());return r});
  if(!saved)return fresh;
  fresh.catch(()=>{});
  if(!navigator.onLine)return saved.clone();
  const slow=new Promise(r=>setTimeout(()=>r(null),2500));
  try{const r=await Promise.race([fresh,slow]);return r&&r.ok&&!r.redirected?r:saved.clone()}catch(err){return saved.clone()}
}
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.hostname==='fonts.googleapis.com'){e.respondWith(caches.match(abs('fonts.css')).then(r=>r||fetch(e.request)));return}
  if(!u.href.startsWith(self.registration.scope))return;
  let key=u.origin+u.pathname.replace(/index\.html$/,'');
  if(e.request.mode==='navigate'&&!key.endsWith('/'))key+='/';
  if(!FILES.some(f=>abs(f)===key))return;
  e.respondWith(answer(e.request,key));
});
