const CACHE = 'celebriya-free-v4.7';
const CORE_ASSETS = ['./', './index.html', './app.js', './styles.css', './manifest.webmanifest', './icons/celebriya-192.png', './icons/celebriya-512.png', './assets/celebriya-symbol.svg'];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', event => {
  const request=event.request, url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin||url.pathname.startsWith('/.netlify/')||url.pathname.startsWith('/rest/')||url.pathname.startsWith('/auth/')) return;
  if(request.mode==='navigate'||url.pathname.endsWith('/index.html')||url.pathname==='/') {
    event.respondWith((async()=>{try{const response=await fetch(request,{cache:'no-store'});if(response.ok&&response.type==='basic'){const cache=await caches.open(CACHE);await cache.put(request,response.clone());}return response;}catch{return (await caches.match(request))||(await caches.match('./index.html'))||new Response('Celebriya is offline. Please reconnect and try again.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}})());
    return;
  }
  event.respondWith((async()=>{const cached=await caches.match(request);if(cached)return cached;try{const response=await fetch(request);if(response.ok&&response.type==='basic'){const cache=await caches.open(CACHE);await cache.put(request,response.clone());}return response;}catch{return new Response('',{status:503,statusText:'Offline'});}})());
});
