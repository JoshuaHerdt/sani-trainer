/* Start: node test/test.js */
const fs = require('fs'), vm = require('vm'), path = require('path'), assert = require('assert');
const w = path.join(__dirname, '..'), lies = f => fs.readFileSync(path.join(w, f), 'utf8'), da = f => fs.existsSync(path.join(w, f));
vm.runInThisContext('(() => {' + ['data/lernen.js', 'data/fragen.js', 'data/faelle.js', 'js/media.js'].map(lies).join('\n') + ';Object.assign(globalThis,{KAPITEL,GRUPPEN,FRAGEN,FAELLE,media,SCHRITTE,FILME})})()');
const L = require('../js/logik.js');

// Katalog
assert.equal(new Set(FRAGEN.map(q => q.id)).size, FRAGEN.length, 'IDs eindeutig');
for (const id of JSON.parse(lies('test/alte-ids.json'))) assert(FRAGEN.some(q => q.id === id), 'ID verschwunden, Lernstand ginge verloren: ' + id);
for (const q of FRAGEN) {
  assert(KAPITEL.some(k => k.id === q.k), 'Kapitel fehlt: ' + q.k); assert(q.p >= 2 && q.p <= 5); assert(q.f && q.e, q.id);
  if (Array.isArray(q.a)) {
    assert(q.a.length >= 4, 'weniger als vier Antworten: ' + q.f); assert(q.a.every(x => /^[+-]\S/.test(x)), q.f); assert(q.a.some(x => x[0] === '+') && q.a.some(x => x[0] === '-'), q.f);
    assert.equal(new Set(q.a.map(x => x.slice(1))).size, q.a.length, q.f); q.w.forEach((g, i) => assert(g && q.a[i][0] === '-', 'Begründung an richtiger Antwort: ' + q.f));
    if (q.m && q.m.startsWith('posen:')) assert(q.a.every(x => /^.Bild [A-D]$/.test(x)), q.f);
  } else if (q.a.folge) assert(q.a.folge.length >= 3 && new Set(q.a.folge).size === q.a.folge.length, q.f); else assert(Number.isFinite(q.a.zahl) && q.a.einheit, q.f);
}
for (const k of KAPITEL) { assert(k.t && k.kern && k.text && k.merke && k.quelle, k.id); assert(GRUPPEN.some(g => g.id === k.g)); assert(FRAGEN.filter(q => q.k === k.id).length >= 5, 'zu wenige Fragen für den Kurz-Check: ' + k.id); if (k.marken) assert.equal([...k.marken].length, k.tun.length, k.id); }
for (const x of FAELLE) { assert(KAPITEL.some(k => k.id === x.k)); for (const s of x.schritte) { assert(s.lage && s.f && s.e); assert.equal(s.a.filter(a => a[0] === 1).length, 1, s.f); assert(s.a.length >= 3 && s.a.every(a => a[1] && a[2])); } }
// Medien: jede Angabe liefert HTML, jede Datei liegt im Ordner und im Offline-Speicher
const sw = lies('sw.js'), liste = [...sw.matchAll(/'((?:media|css|js|data)\/[^']+)'/g)].map(x => x[1]);
for (const l of liste) assert(da(l.replace(/\?.*/, '')), 'sw: ' + l);
const inKap = k => [k.m, ...[...(k.extra || '').matchAll(/\{\{(.+?)\}\}/g)].map(x => x[1])], schrittBilder = Object.values(SCHRITTE).flat().map(s => s[0]).filter(b => typeof b === 'string').map(b => b.startsWith('film:') ? b : 'stand:' + b);
for (const m of [...FRAGEN.map(q => q.m), ...FAELLE.flatMap(x => x.schritte.flatMap(s => [s.m, ...s.a.map(a => a[3])])), ...KAPITEL.flatMap(inKap), ...schrittBilder].filter(Boolean)) {
  const h = media(m); assert(h && !/undefined|NaN/.test(h), m);
  for (const f of [...[...h.matchAll(/(?:src|href)="(media\/[^"#]+)/g)].map(x => x[1]), ...[...h.matchAll(/data-film="(\w+)"/g)].map(x => `media/3d/film-${x[1]}.webp`)]) { assert(da(f), f); assert(liste.includes(f), 'fehlt im Offline-Speicher: ' + f); }
}
for (const s of lies('index.html').matchAll(/(?:src|href)="((?:css|js|data)\/[^"]+)"/g)) assert(liste.includes(s[1]), 'Version in index.html und sw.js verschieden: ' + s[1]);

// Bewertung
const m = { a: ['+x', '-y', '+z'] }, fo = { a: { folge: ['a', 'b', 'c'] } }, z30 = { a: { zahl: 30 } };
assert(L.istRichtig(m, [2, 0])); assert(!L.istRichtig(m, [0])); assert(!L.istRichtig(m, [0, 1, 2])); assert(!L.istRichtig(m, undefined));
assert(L.istRichtig(z30, ' 30 ')); assert(!L.istRichtig(z30, '')); assert(!L.istRichtig(z30, '3'));
assert(L.istRichtig(fo, [0, 1, 2])); assert(!L.istRichtig(fo, [1, 0, 2])); assert(!L.istRichtig(fo, [0, 1])); assert(!L.beantwortet([0, 1], fo)); assert(L.beantwortet([2, 1, 0], fo)); assert(L.beantwortet([1], m)); assert(!L.beantwortet([], m));
const f = p => ({ p, a: ['+a', '-b'] }), erg = (...p) => L.werteAus(p.map(f), {}).bestanden;
assert(erg()); assert(erg(5)); assert(erg(4, 4, 2)); assert(!erg(5, 5)); assert(!erg(4, 4, 3)); assert(erg(5, 3, 2)); assert(erg(5, 4));
// Prüfungsauswahl
for (let i = 0; i < 300; i++) { const p = L.waehlePruefung(FRAGEN), je = {}; p.forEach(q => je[q.k] = (je[q.k] || 0) + 1);
  assert.equal(p.length, 30); assert.equal(new Set(p).size, 30); assert.equal(Object.keys(je).length, KAPITEL.length); assert(Math.max(...Object.values(je)) <= 2); assert(p.every(q => !q.a.folge)); }

// Wiederholung (der Zeitraum enthält die Zeitumstellung)
const T = new Date(2026, 9, 24, 15).getTime(), tag = n => new Date(2026, 9, 24 + n, 9).getTime(), q0 = FRAGEN[0], s0 = {};
assert.equal(L.lage(s0[q0.id], T), 'neu');
let e = L.werte(s0, q0, true, T); assert.deepEqual([e.plus, e.st, L.lage(s0[q0.id], T)], [q0.p, 1, 'spaeter']);
e = L.werte(s0, q0, true, T); assert.deepEqual([e.plus, e.st], [1, 1], 'zu früh: keine neue Stufe');
let d = 2; assert.equal(L.lage(s0[q0.id], tag(1)), 'spaeter'); assert.equal(L.lage(s0[q0.id], tag(d)), 'faellig');
for (const [st, t] of [[2, 5], [3, 10], [4, 20], [5, 40], [5, 40]]) { e = L.werte(s0, q0, true, tag(d)); assert.equal(e.st, st); assert.equal(L.lage(s0[q0.id], tag(d + t - 1)), 'spaeter'); d += t; assert.equal(L.lage(s0[q0.id], tag(d)), 'faellig'); }
e = L.werte(s0, q0, false, tag(d)); assert.deepEqual([e.plus, e.st, L.lage(s0[q0.id], tag(d))], [0, 0, 'falsch']);
e = L.werte(s0, q0, true, tag(d), { nach: true }); assert.deepEqual([e.plus, e.st, L.lage(s0[q0.id], tag(d)), L.lage(s0[q0.id], tag(d + 1))], [1, 1, 'spaeter', 'faellig'], 'nach einem Fehler am nächsten Tag wieder');
// Vor der Prüfung ist jede Frage noch einmal dran, aber nie am selben Tag
for (const q of FRAGEN) { const s = { [q.id]: { r: 9, f: 0, st: 4, due: 0 } }; L.werte(s, q, true, T, { ziel: '2026-11-03' }); const n = L.abstand('2026-10-24', L.datum(s[q.id].due)); assert(n >= 5 && n <= 9, n); const k = { [q.id]: { r: 9, f: 0, st: 4, due: 0 } }; L.werte(k, q, true, T, { ziel: '2026-10-26' }); assert.equal(L.abstand('2026-10-24', L.datum(k[q.id].due)), 1); }
const alt = { [q0.id]: { r: 3, f: 1, serie: 2 }, [FRAGEN[1].id]: { r: 0, f: 1, serie: 0 } }; assert.equal(L.uebernimm(alt, FRAGEN, T), 3 * q0.p); assert.equal(alt[q0.id].st, 2); assert.equal(L.lage(alt[FRAGEN[1].id], T), 'falsch');
assert.deepEqual([0, 99, 100, 299, 300].map(p => L.level(p).n), [1, 1, 2, 2, 3]);
// Tage in Folge
assert.equal(L.serie({}, '2026-10-26'), 0); assert.equal(L.serie({ '2026-10-24': 3, '2026-10-25': 1 }, '2026-10-26'), 2, 'heute darf fehlen'); assert.equal(L.serie({ '2026-10-23': 3, '2026-10-25': 1, '2026-10-26': 2 }, '2026-10-26'), 2);

// Übungsauswahl
const stand = (f, d, sp) => { const o = {}; FRAGEN.forEach((q, i) => { if (i < f) o[q.id] = { f: 1, st: 0, due: 0 }; else if (i < f + d) o[q.id] = { f: 0, st: 2, due: T - 1 }; else if (i < f + d + sp) o[q.id] = { f: 0, st: 3, due: T + i * 1e6 }; }); return o; };
const arten = o => { const u = L.waehleUebung(FRAGEN, o, 30, T), a = { falsch: 0, faellig: 0, neu: 0, spaeter: 0 }; assert.equal(new Set(u).size, 30); u.forEach(q => a[L.lage(o[q.id], T)]++); return Object.values(a); };
assert.deepEqual(arten(stand(5, 0, 100)), [5, 0, 25, 0]); assert.deepEqual(arten(stand(40, 40, 50)), [15, 10, 5, 0]); assert.deepEqual(arten(stand(3, 2, FRAGEN.length - 5)), [3, 2, 0, 25]); assert.deepEqual(arten(stand(FRAGEN.length, 0, 0)), [30, 0, 0, 0]);
assert(L.waehleUebung(FRAGEN, {}, 10, T, ['schock']).every(q => q.k === 'schock'), 'neue Fragen zuerst aus gelesenen Kapiteln');
assert.equal(L.waehleTag(FRAGEN, {}, [], T).length, 0); assert(L.waehleTag(FRAGEN, {}, ['schock'], T).every(q => q.k === 'schock')); assert.equal(L.waehleTag(FRAGEN, stand(50, 0, 0), [], T).length, 20);
assert.equal(L.waehleCheck(FRAGEN.filter(q => q.k === 'gi'), {}, 5, T).length, 5); assert.equal(L.schwach(FRAGEN, stand(7, 5, 5)).length, 7);

// Tagesplan
const alles = { kapitel: KAPITEL, fragen: FRAGEN, einsaetze: FAELLE }, ids = KAPITEL.map(k => k.id), P = o => L.planeTag({ stat: {}, gelesen: [], faelle: {}, ziel: null, ...o }, alles, T);
assert.deepEqual(P({}).kap, [ids[0]]); assert.equal(P({}).wdh, 0); assert.equal(P({}).extra, null);
assert.equal(P({ ziel: '2026-11-10' }).kap.length, 3, '29 Kapitel in 14 Lerntagen'); assert.equal(P({ ziel: '2026-10-27' }).kap.length, 4, 'höchstens vier'); assert.equal(P({ ziel: '2026-10-01' }).kap.length, 1, 'Termin vorbei');
assert.deepEqual(P({ gelesen: ids }).extra, { art: 'pruefung' }); assert.deepEqual(P({ gelesen: ids }).kap, []); assert.deepEqual(P({ ziel: '2026-10-29' }).extra, { art: 'pruefung' }, 'letzte Woche');
assert.deepEqual(P({ gelesen: [...ids.slice(0, 5), 'allergie'] }).extra, { art: 'fall', id: 'wespe' }); assert.equal(P({ gelesen: [...ids.slice(0, 5), 'allergie'], faelle: { wespe: 3 } }).extra, null);
/* Einen Monat nach Plan lernen. Die Fehlerquote sinkt mit jeder Begegnung von 40 auf 6 %. Es bleibt machbar, und am Ende sitzt das meiste. */
{ const s = { stat: {}, gelesen: [], faelle: {}, ziel: '2026-11-23' }; let max = 0, summe = 0, z = 7; const wurf = () => (z = z * 48271 % 2147483647) / 2147483647;
  for (let n = 0; n < 30; n++) { const t = tag(n), p = L.planeTag(s, alles, t), o = { ziel: s.ziel }; let anz = 0;
    const uebe = l => l.forEach(q => { const x = s.stat[q.id] || { r: 0, f: 0 }; anz++; if (wurf() < [.4, .25, .12, .06][Math.min(3, x.r + x.f)]) { L.werte(s.stat, q, false, t, o); anz++; L.werte(s.stat, q, true, t, { ...o, nach: true }); } else L.werte(s.stat, q, true, t, o); });
    uebe(L.waehleTag(FRAGEN, s.stat, s.gelesen, t, L.tagesMenge(s.ziel, t))); p.kap.forEach(k => { uebe(L.waehleCheck(FRAGEN.filter(q => q.k === k), s.stat, 5, t)); s.gelesen.push(k); }); max = Math.max(max, anz); summe += anz; }
  const sicher = FRAGEN.filter(q => s.stat[q.id] && s.stat[q.id].st >= L.SICHER).length / FRAGEN.length; console.log(`Probemonat: im Schnitt ${Math.round(summe / 30)}, höchstens ${max} Antworten am Tag, am Ende ${Math.round(sicher * 100)} % sicher`);
  assert.equal(s.gelesen.length, KAPITEL.length); assert(max <= 50, 'zu viel an einem Tag'); assert(sicher > .75, 'am Ende sitzt zu wenig'); }
console.log(`OK: ${FRAGEN.length} Fragen, ${KAPITEL.length} Kapitel, ${FAELLE.length} Einsätze`);
