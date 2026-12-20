// Offline support: keeps a copy of every app file. Shows the saved copy right away and
// quietly fetches the newest version in the background, so updates appear on the next open.
const CACHE = 'nasm-practice-exam-c10c1da264';
const FILES = ["./", "apple-touch-icon.png", "beta.js", "data/nasm-flashcards.js", "data/nasm-questions.js", "favicon.png", "gym-online.js", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest", "maskable-512.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k.startsWith(CACHE.replace(/-[^-]+$/, '-'))).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req, { ignoreSearch: true });
    const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
