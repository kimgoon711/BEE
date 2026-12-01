// 양봉장 배치도 - 오프라인용 서비스 워커
// 앱을 고친 뒤에는 VERSION 숫자를 올려야 새 버전이 확실히 퍼집니다.
const VERSION = 'v1';
const CACHE = 'bee-app-' + VERSION;
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('bee-app-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 저장해 둔 파일을 먼저 보여주고(인터넷 없어도 열림), 인터넷이 되면 뒤에서 새 파일로 바꿔 둠
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const isPage = req.mode === 'navigate';
  const key = isPage ? './index.html' : req;

  event.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(key, { ignoreSearch: true });
    const fresh = fetch(req).then(res => {
      if (res && res.ok) cache.put(key, res.clone());
      return res;
    }).catch(() => null);
    if (cached) { event.waitUntil(fresh); return cached; }
    const res = await fresh;
    return res || new Response('인터넷 연결이 필요합니다 (처음 한 번)', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }));
});
