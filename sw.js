// Cenovka service worker: keeps the app and its text reader on the phone, so it works offline.
const SHELL = 'cenovka-app-1';
const OCR = 'cenovka-ocr-7.0.0';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon.png'];

// Files under ocr/ do not exist on the site. They are fetched once from the
// jsDelivr library host, saved here, and served as if they were our own.
const CDN = 'https://cdn.jsdelivr.net/npm/';
function source(path) {
  const i = path.indexOf('/ocr/');
  if (i < 0) return null;
  const name = path.slice(i + 5);
  if (name === 'tesseract.min.js' || name === 'worker.min.js') return CDN + 'tesseract.js@7.0.0/dist/' + name;
  if (/^core\/tesseract-core[\w-]*\.wasm\.js$/.test(name)) return CDN + 'tesseract.js-core@7.0.0/' + name.slice(5);
  if (name === 'lang/eng.traineddata.gz') return CDN + '@tesseract.js-data/eng@1.0.0/4.0.0_best_int/eng.traineddata.gz';
  return null;
}

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('cenovka-') && k !== SHELL && k !== OCR).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function reader(request, from) {
  const cache = await caches.open(OCR);
  const hit = await cache.match(request.url);
  if (hit) return hit;
  const r = await fetch(from, { mode: 'cors', credentials: 'omit' });
  if (!r.ok) return new Response('', { status: 502 });
  const type = from.endsWith('.js') ? 'text/javascript' : 'application/octet-stream';
  const made = new Response(await r.arrayBuffer(), { headers: { 'Content-Type': type } });
  await cache.put(request.url, made.clone());
  return made;
}

// The app itself: newest version when online, saved copy when offline or slow.
async function shell(request) {
  const cache = await caches.open(SHELL);
  const saved = await cache.match(request, { ignoreSearch: true }) ||
    (request.mode === 'navigate' ? await cache.match('index.html') : undefined);
  const net = fetch(request).then(r => { if (r.ok) cache.put(request, r.clone()); return r; });
  if (!saved) return net;
  const slow = new Promise(done => setTimeout(() => done(saved), 2500));
  return Promise.race([net.catch(() => saved), slow]);
}

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const from = source(url.pathname);
  e.respondWith(from ? reader(e.request, from) : shell(e.request));
});
