// Offline support: keeps a copy of every app file. Shows the saved copy right away and
// quietly fetches the newest version in the background, so updates appear on the next open.
const CACHE = 'nasm-course-a46ec9fd70';
const FILES = ["./", "apple-touch-icon.png", "beta.js", "data/module1.js", "data/module2.js", "data/module3.js", "data/module4.js", "data/module5.js", "data/module6.js", "data/module7.js", "data/nasm-glossary.js", "favicon.png", "gym-online.js", "icon-192.png", "icon-512.png", "img/Muscle_posterior_labeled.png", "img/Muscles_anterior_labeled.png", "img/anterior-pelvic-tilt.svg", "img/backdrop.jpg", "img/cardiac-output.svg", "img/concentric.svg", "img/eccentric.svg", "img/energy-systems.svg", "img/ift-cardio-phases.svg", "img/ift-cardio-zones.svg", "img/ift-model.svg", "img/ift-muscular-phases.svg", "img/isometric.svg", "img/knee-valgus.svg", "img/lower-crossed.svg", "img/muscle-fibers.svg", "img/opt-model.svg", "img/phase3-load-goals.svg", "img/planes.svg", "img/rpe-scale.svg", "img/stages-of-change.svg", "img/supercompensation.svg", "img/upper-crossed.svg", "img/vt-curve.svg", "index.html", "manifest.webmanifest", "maskable-512.png"];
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
