const CACHE="lumeria-v2.1.0-photos";
const ASSETS=[
  "./","./index.html","./css/app.css","./js/app.js","./js/data.js","./js/state.js",
  "./js/audio.js","./js/effects.js","./js/ui.js","./js/challenges.js","./js/pwa.js","./js/photos.js",
  "./manifest.webmanifest","./assets/images/crest.svg","./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png","./assets/icons/apple-touch-icon.png"
];
self.addEventListener("install",event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET")return;
  event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
    const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));return response;
  }).catch(()=>caches.match("./index.html"))));
});
