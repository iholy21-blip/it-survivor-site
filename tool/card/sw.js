const CACHE = "mycard-v5";
const FILES = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("mycard-") && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

// 같은 사이트 파일은 캐시 우선, 글꼴·QR 라이브러리(CDN)는 받아 온 뒤 캐시에 저장
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: false }).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok && e.request.url.startsWith("https://cdn.jsdelivr.net/")) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match("./index.html")))
  );
});
