/* Offline-Betrieb: erst Netz (damit Updates ankommen), sonst Zwischenspeicher.
   Beim Installieren kommt das Nötigste. Bilder, Filme und Töne folgen danach im Hintergrund, ausgelöst von app.js. */
const C = 'sani-trainer-v5';
const KERN = ['./', 'index.html', 'manifest.webmanifest', 'css/style.css?v=5', 'data/lernen.js?v=5', 'data/fragen.js?v=5', 'data/faelle.js?v=5', 'js/media.js?v=5', 'js/logik.js?v=5', 'js/app.js?v=5', 'media/icon.svg', 'media/icon-192.png', 'media/3d/gruss.webp', 'media/3d/jubel.webp', 'media/3d/grund.webp', 'media/3d/leben.webp', 'media/3d/innere.webp', 'media/3d/trauma.webp', 'media/3d/umwelt.webp', 'media/3d/wort.webp', 'media/3d/ueben.webp', 'media/3d/faelle.webp', 'media/3d/pruefung.webp'];
const MEDIEN = ['media/3d/aed.webp', 'media/3d/ansprechen.webp', 'media/3d/atemkontrolle.webp', 'media/3d/f-arml-beinl.webp', 'media/3d/f-armr-arml.webp', 'media/3d/f-kopf-rumpf.webp', 'media/3d/film-atmung.webp', 'media/3d/film-beatmung.webp', 'media/3d/film-gesicht.webp', 'media/3d/film-hdm.webp', 'media/3d/film-hdmfalsch.webp', 'media/3d/film-krampf.webp', 'media/3d/film-krampfhilfe.webp', 'media/3d/film-oberbauch.webp', 'media/3d/film-ruecken.webp', 'media/3d/film-seitenlage.webp', 'media/3d/flach.webp', 'media/3d/klapp.webp', 'media/3d/knie.webp', 'media/3d/koerper.webp', 'media/3d/neun-h.webp', 'media/3d/neun-v.webp', 'media/3d/ok30.webp', 'media/3d/schmerzort.webp', 'media/3d/schock.webp', 'media/3d/seite.webp', 'media/3d/sitz.webp', 'media/3d/tourniquet.webp', 'media/absaugpumpe.jpg', 'media/aedgeraet.jpg', 'media/atemweg-offen.jpg', 'media/atemweg-zu.jpg', 'media/autoinjektor.jpg', 'media/beatmungsbeutel.jpg', 'media/beckenschlinge.mp4', 'media/brandwunde.jpg', 'media/giemen.mp3', 'media/guedeltubus.jpg', 'media/halskrause.jpg', 'media/halsvene.jpg', 'media/herzdruckmassage.mp4', 'media/manschette.jpg', 'media/pneumothorax.jpg', 'media/pulsoximeter.jpg', 'media/pupillen.jpg', 'media/quaddeln.jpg', 'media/rasseln.mp3', 'media/recap.jpg', 'media/sauerstoffbrille.jpg', 'media/sauerstoffmaske.jpg', 'media/stethoskop.jpg', 'media/stridor.mp3', 'media/tourniquet.mp4', 'media/vernebler.jpg', 'media/zyanose.jpg'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(KERN)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('sani-trainer-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'medien') e.waitUntil(caches.open(C).then(async c => { for (const m of MEDIEN) if (!await c.match(m)) await c.add(m).catch(() => {}); })); });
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
