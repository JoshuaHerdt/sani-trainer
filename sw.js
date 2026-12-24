/* Offline-Betrieb: erst Netz (damit Updates ankommen), sonst Zwischenspeicher */
const C = 'sani-trainer-v4';
const DATEIEN = ['./', 'index.html', 'css/style.css', 'data/lernen.js', 'data/fragen.js', 'data/faelle.js', 'js/media.js', 'js/logik.js', 'js/app.js', 'manifest.webmanifest', 'media/icon.svg', 'media/motiv/start.jpg', 'media/motiv/grund.jpg', 'media/motiv/leben.jpg', 'media/motiv/innere.jpg', 'media/motiv/trauma.jpg', 'media/motiv/umwelt.jpg', 'media/motiv/wort.jpg', 'media/motiv/ueben.jpg', 'media/motiv/faelle.jpg', 'media/motiv/pruefung.jpg', 'media/icon-192.png', 'media/atemweg-zu.jpg', 'media/atemweg-offen.jpg', 'media/beatmungsbeutel.jpg', 'media/guedeltubus.jpg', 'media/pupillen.jpg', 'media/pulsoximeter.jpg', 'media/herzdruckmassage.mp4', 'media/beckenschlinge.mp4', 'media/tourniquet.mp4', 'media/giemen.mp3', 'media/stridor.mp3', 'media/rasseln.mp3', 'media/sauerstoffmaske.jpg', 'media/sauerstoffbrille.jpg', 'media/halskrause.jpg', 'media/quaddeln.jpg', 'media/brandwunde.jpg', 'media/zyanose.jpg', 'media/recap.jpg', 'media/halsvene.jpg', 'media/absaugpumpe.jpg', 'media/pneumothorax.jpg', 'media/autoinjektor.jpg', 'media/vernebler.jpg', 'media/manschette.jpg', 'media/stethoskop.jpg', 'media/aedgeraet.jpg'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('sani-trainer-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(async r => { if (r.status === 200) (await caches.open(C)).put(e.request, r.clone()); return r; }).catch(async () => {
    const r = await caches.match(e.request); if (!r) return Response.error();
    /* Safari verlangt für Videos Teilantworten */
    const b = /bytes=(\d+)-(\d*)/.exec(e.request.headers.get('range') || ''); if (!b) return r;
    const d = await r.arrayBuffer(), v = +b[1], bis = b[2] ? +b[2] : d.byteLength - 1;
    return new Response(d.slice(v, bis + 1), { status: 206, headers: { 'Content-Type': r.headers.get('Content-Type'), 'Content-Range': `bytes ${v}-${bis}/${d.byteLength}`, 'Accept-Ranges': 'bytes' } });
  }));
});
