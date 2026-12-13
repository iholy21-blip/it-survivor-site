const CACHE = "classlive-v1";
const FILES = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png"];
const CDN = ["https://cdn.jsdelivr.net/", "https://www.gstatic.com/firebasejs/"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("classlive-") && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
// 앱 파일과 라이브러리만 캐시. 실시간 데이터(Firebase)는 항상 네트워크로.
self.addEventListener("fetch", e => {
  const url = e.request.url;
  if (e.request.method !== "GET") return;
  const own = url.startsWith(self.location.origin + self.location.pathname.replace(/sw\.js$/, ""));
  const lib = CDN.some(p => url.startsWith(p));
  if (!own && !lib) return;
  if (own && e.request.mode === "navigate") {
    // 페이지는 새 버전 우선, 끊기면 캐시
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put("./index.html", c)); return r; }).catch(() => caches.match("./index.html")));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); }
    return r;
  })));
});
