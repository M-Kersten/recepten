const VERSIE='rvj-17db482b01'
const KERN=['./',"art/10.svg","art/11.svg","art/12.svg","art/13.svg","art/14.svg","art/15.svg","art/16.svg","art/17.svg","art/18.svg","art/19.svg","art/20.svg","art/21.svg","art/22.svg","art/23.svg","art/24.svg","art/34.svg","art/4.svg","art/5.svg","art/6.svg","art/7.svg","art/8.svg","art/9.svg","favicon.svg","fonts/fraunces-italic.woff2","fonts/fraunces.woff2","fonts/hand-700.woff2","fonts/nunito-italic.woff2","fonts/nunito.woff2","icons/apple-touch-icon.png","icons/badge-96.png","icons/icon-192.png","icons/icon-512.png","icons/kort-lijst.png","icons/kort-verras.png","icons/kort-wekker.png","icons/maskable-512.png","index.html","js/firebase.js","manifest.webmanifest","photos/bloemkool.webp","photos/challa.webp","photos/cheesecake.webp","photos/citroen.webp","photos/cookies.webp","photos/framboos.webp","photos/kerst.webp","photos/kleintjes.webp","photos/matcha.webp","photos/mokka.webp","photos/pantxineta.webp","photos/pie.webp","photos/pinda.webp","photos/roosjes.webp","photos/sinaas.webp","photos/sticky.webp","photos/wellington.webp","wake.mp4"]
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSIE).then(c=>c.addAll(KERN)).then(()=>self.skipWaiting()))})
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rvj-')&&x!==VERSIE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))})
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url)
 if(r.method!=='GET'||u.origin!==location.origin)return
 if(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')){
  e.respondWith(fetch(r).then(res=>{const k=res.clone();caches.open(VERSIE).then(c=>c.put('./',k));return res}).catch(()=>caches.match('./')))
  return
 }
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const k=res.clone();caches.open(VERSIE).then(c=>c.put(r,k))}return res})))
})
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const w=l.find(x=>'focus' in x);return w?w.focus():clients.openWindow('./')}))})
