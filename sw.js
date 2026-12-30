/* Uso senza rete: prima la rete (così gli aggiornamenti arrivano subito), poi la copia salvata.
   Le librerie esterne hanno versione fissa: prima la copia salvata. Aggiungendo un file: metterlo in FILE e aumentare COPIA. */
const COPIA = 'geometria-v4', CDN = 'https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg-full.js';
const FILE = ['./', 'index.html', 'manifest.webmanifest', ...['stile.css', 'algebra.js', 'elenco.js', 'lezioni.js', 'esercizi.js', 'piano.js', 'icona-192.png'].map(n => 'motore/' + n), ...['teoria', 'sistemi', 'spazi', 'lineari', 'autovalori', 'jordan', 'euclideo', 'affine', 'coniche'].map(n => 'esercizi/' + n + '.js'), ...['gauss', 'matrici', 'spazi', 'basi', 'somma', 'lineari', 'cambio', 'proiezioni', 'determinante', 'autovalori', 'jordan', 'euclideo', 'spettrale', 'rette', 'coniche', 'teoria', 'compito'].map(n => 'lezioni/' + n + '.js')];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(COPIA).then(c => Promise.allSettled([...FILE.map(f => c.add(f)), fetch(CDN, { mode: 'cors' }).then(r => r.ok && c.put(CDN, r))]))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('geometria-') && x !== COPIA).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || !r.url.startsWith('http')) return;
  const mio = new URL(r.url).origin === location.origin;
  const salva = x => { if (x && (x.ok || x.type === 'opaque')) { const y = x.clone(); caches.open(COPIA).then(c => c.put(r, y)); } return x; };
  const copia = () => caches.open(COPIA).then(c => c.match(r, { ignoreSearch: mio }));
  e.respondWith(mio ? fetch(r, { cache: 'no-cache' }).then(salva).catch(() => copia().then(x => x || Response.error())) : copia().then(x => x || fetch(r).then(salva)));
});
