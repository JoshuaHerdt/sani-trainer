/* Start: node test/test.js */
const fs = require('fs'), vm = require('vm'), path = require('path'), assert = require('assert');
const w = path.join(__dirname, '..'), lies = f => fs.readFileSync(path.join(w, f), 'utf8');
vm.runInThisContext(['data/lernen.js', 'data/fragen.js', 'data/faelle.js', 'js/media.js'].map(lies).join('\n') + ';Object.assign(globalThis,{KAPITEL,GRUPPEN,FRAGEN,FAELLE,media,FOTOS,VIDEOS})');
const L = require('../js/logik.js');
// Katalog
assert.equal(new Set(FRAGEN.map(q => q.id)).size, FRAGEN.length, 'IDs eindeutig');
for (const q of FRAGEN) {
  assert(KAPITEL.some(k => k.id === q.k), 'Kapitel fehlt: ' + q.k); assert(q.p >= 2 && q.p <= 5); assert(q.e, 'Erklärung fehlt');
  if (Array.isArray(q.a)) { assert(q.a.every(x => /^[+-]/.test(x)), q.f); assert(q.a.some(x => x[0] === '+') && q.a.some(x => x[0] === '-'), q.f); assert.equal(new Set(q.a.map(x => x.slice(1))).size, q.a.length, q.f); } else assert(Number.isFinite(q.a.zahl));
}
for (const x of FAELLE) { assert(KAPITEL.some(k => k.id === x.k)); for (const s of x.schritte) { assert(s.lage && s.f && s.e); assert.equal(s.a.filter(a => a[0] === 1).length, 1, s.f); assert(s.a.length >= 3 && s.a.every(a => a[1] && a[2])); } }
// Medien
for (const m of [...FRAGEN.map(q => q.m), ...FAELLE.flatMap(x => x.schritte.flatMap(s => [s.m, ...s.a.map(a => a[3])])), ...KAPITEL.flatMap(k => [k.m, k.m2, ...[...(k.extra || '').matchAll(/\{\{(.+?)\}\}/g)].map(x => x[1])])].filter(Boolean)) {
  const h = media(m); assert(h && !/undefined|NaN/.test(h), m);
  for (const [, f] of h.matchAll(/src="(media\/[^"#]+)/g)) assert(fs.existsSync(path.join(w, f)), f);
}
for (const [, l] of lies('sw.js').matchAll(/'((?:media|css|js|data)\/[^']+)'/g)) assert(fs.existsSync(path.join(w, l)), 'sw: ' + l);
// Bewertung
const m = { a: ['+x', '-y', '+z'] };
assert(L.istRichtig(m, [2, 0])); assert(!L.istRichtig(m, [0])); assert(!L.istRichtig(m, [0, 1, 2])); assert(!L.istRichtig(m, undefined));
assert(L.istRichtig({ a: { zahl: 30 } }, ' 30 ')); assert(!L.istRichtig({ a: { zahl: 30 } }, '')); assert(!L.istRichtig({ a: { zahl: 30 } }, '3'));
const f = p => ({ p, a: ['+a', '-b'] }), erg = (...p) => L.werteAus(p.map(f), {}).bestanden;
assert(erg()); assert(erg(5)); assert(erg(4, 4, 2)); assert(!erg(5, 5)); assert(!erg(4, 4, 3)); assert(erg(5, 3, 2)); assert(erg(5, 4)); 
// Auswahl
for (let i = 0; i < 300; i++) { const p = L.waehlePruefung(FRAGEN), je = {}; p.forEach(q => je[q.k] = (je[q.k] || 0) + 1);
  assert.equal(p.length, 30); assert.equal(new Set(p).size, 30); assert.equal(Object.keys(je).length, KAPITEL.length); assert(Math.max(...Object.values(je)) <= 2); }
// Punktesystem
const T = new Date(2026, 9, 24, 15).getTime(), tag = n => new Date(2026, 9, 24 + n, 9).getTime(), q0 = FRAGEN[0], s0 = {};  // Zeitraum enthält die Zeitumstellung
assert.equal(L.lage(s0[q0.id], T), 'neu');
let e = L.werte(s0, q0, true, T); assert.deepEqual([e.plus, e.st, L.lage(s0[q0.id], T)], [q0.p, 1, 'spaeter']);
e = L.werte(s0, q0, true, T); assert.deepEqual([e.plus, e.st], [1, 1], 'zu früh: keine neue Stufe');
let d = 1; assert.equal(L.lage(s0[q0.id], tag(d)), 'faellig');
for (const [st, t] of [[2, 3], [3, 7], [4, 14], [5, 30], [5, 30]]) { e = L.werte(s0, q0, true, tag(d)); assert.equal(e.st, st); assert.equal(L.lage(s0[q0.id], tag(d + t - 1)), 'spaeter'); d += t; assert.equal(L.lage(s0[q0.id], tag(d)), 'faellig'); }
e = L.werte(s0, q0, false, tag(d)); assert.deepEqual([e.plus, e.st, L.lage(s0[q0.id], tag(d))], [0, 0, 'falsch']);
const alt = { [q0.id]: { r: 3, f: 1, serie: 2 }, [FRAGEN[1].id]: { r: 0, f: 1, serie: 0 } }; assert.equal(L.uebernimm(alt, FRAGEN, T), 3 * q0.p); assert.equal(alt[q0.id].st, 2); assert.equal(L.lage(alt[FRAGEN[1].id], T), 'falsch');
assert.deepEqual([0, 99, 100, 299, 300].map(p => L.level(p).n), [1, 1, 2, 2, 3]);
// Übungsauswahl
const stand = (f, d, sp) => { const o = {}; FRAGEN.forEach((q, i) => { if (i < f) o[q.id] = { st: 0, due: 0 }; else if (i < f + d) o[q.id] = { st: 2, due: T - 1 }; else if (i < f + d + sp) o[q.id] = { st: 3, due: T + i * 1e6 }; }); return o; };
const arten = o => { const u = L.waehleUebung(FRAGEN, o, 30, T), a = { falsch: 0, faellig: 0, neu: 0, spaeter: 0 }; assert.equal(new Set(u).size, 30); u.forEach(q => a[L.lage(o[q.id], T)]++); return Object.values(a); };
assert.deepEqual(arten(stand(5, 0, 100)), [5, 0, 25, 0]); assert.deepEqual(arten(stand(40, 40, 50)), [15, 10, 5, 0]); assert.deepEqual(arten(stand(3, 2, FRAGEN.length - 5)), [3, 2, 0, 25]); assert.deepEqual(arten(stand(FRAGEN.length, 0, 0)), [30, 0, 0, 0]);
console.log(`OK: ${FRAGEN.length} Fragen, ${KAPITEL.length} Kapitel, ${FAELLE.length} Fälle`);
