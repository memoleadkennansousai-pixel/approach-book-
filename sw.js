const CACHE_NAME="funeral-app"

self.addEventListener("install",e=>{
e.waitUntil(
caches.open(CACHE_NAME).then(cache=>{
return cache.addAll([
"./",
"./index.html",
"./style.css",
"./data.js",
"./app.js",
"./viewer.js",
"./draw.js"
])
})
)
})

self.addEventListener("fetch",e=>{
e.respondWith(
caches.match(e.request).then(res=>{
return res || fetch(e.request)
})
)
})
