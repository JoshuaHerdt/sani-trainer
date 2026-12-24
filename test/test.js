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
const st = {}; FRAGEN.slice(0, 5).forEach(q => st[q.id] = { serie: 0 }); FRAGEN.slice(5, 100).forEach(q => st[q.id] = { serie: 3 });
const u = L.waehleUebung(FRAGEN, st); assert.equal(u.length, 30); assert(FRAGEN.slice(0, 5).every(q => u.includes(q)), 'Fehler zuerst'); assert(!FRAGEN.slice(5, 100).some(q => u.includes(q)), 'Sichere zuletzt');
console.log(`OK: ${FRAGEN.length} Fragen, ${KAPITEL.length} Kapitel, ${FAELLE.length} Fälle`);
