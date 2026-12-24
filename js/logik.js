/* Reine Logik ohne Oberfläche, wird von test/test.js geprüft */
const REGELN = { anzahl: 30, minuten: 45, maxFehler: 10 };

function mische(a, rnd = Math.random) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* Antwort: Liste gewählter Original-Indizes oder Text bei Zahlenfragen */
function istRichtig(q, antw) {
  if (q.a.zahl !== undefined) return String(antw ?? '').trim() !== '' && Number(String(antw).trim().replace(',', '.')) === q.a.zahl;
  const soll = q.a.map((x, i) => x[0] === '+' ? i : -1).filter(i => i >= 0), ist = antw || [];
  return soll.length === ist.length && soll.every(i => ist.includes(i));
}
const beantwortet = antw => Array.isArray(antw) ? antw.length > 0 : String(antw ?? '').trim() !== '';

/* ---------- Punktesystem: Stufen mit wachsendem Abstand ----------
   Jede Frage hat eine Stufe 0 bis 5. Richtig: eine Stufe höher, sie kommt später wieder. Falsch: zurück auf 0, sie kommt sofort wieder.
   Wer eine Frage vor ihrem Termin noch einmal richtig beantwortet, steigt nicht auf (sonst wäre Auswendiglernen am selben Tag "sicher"). */
const TAGE = [0, 1, 3, 7, 14, 30], SICHER = 2;
const inTagen = (n, jetzt = Date.now()) => { const d = new Date(jetzt); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d.getTime(); };
const lage = (s, jetzt = Date.now()) => !s ? 'neu' : s.st === 0 ? 'falsch' : s.due <= jetzt ? 'faellig' : 'spaeter';
/* Wertet eine Antwort, ändert den Stand und liefert, was es dafür gab */
function werte(stat, q, ok, jetzt = Date.now()) {
  const l = lage(stat[q.id], jetzt), s = stat[q.id] = stat[q.id] || { r: 0, f: 0, st: 0 };
  if (!ok) { s.f++; s.st = 0; s.due = 0; return { plus: 0, st: 0, due: 0 }; }
  s.r++; if (l === 'spaeter') return { plus: 1, st: s.st, due: s.due };
  s.st = Math.min(5, s.st + 1); s.due = inTagen(TAGE[s.st], jetzt); return { plus: q.p, st: s.st, due: s.due };
}
/* Lernstände aus der Zeit vor den Stufen übernehmen; liefert die Startpunkte */
function uebernimm(stat, fragen, jetzt = Date.now()) {
  let punkte = 0; for (const q of fragen) { const s = stat[q.id]; if (!s) continue; punkte += s.r * q.p; if (s.st === undefined) { s.st = Math.min(3, s.serie || 0); s.due = s.st ? inTagen(TAGE[s.st], jetzt) : 0; delete s.serie; } }
  return punkte;
}
/* Level n beginnt bei 50·n·(n−1) Punkten: 0, 100, 300, 600, 1000 ... */
function level(punkte) { let n = 1; while (50 * (n + 1) * n <= punkte) n++; const von = 50 * n * (n - 1), bis = 50 * n * (n + 1); return { n, von, bis, anteil: (punkte - von) / (bis - von), fehlt: bis - punkte }; }

/* Übung: höchstens 15 falsche und 10 fällige, der Rest neu. Reicht das nicht, wird aufgefüllt.
   Fragen, die noch nicht dran sind, kommen nur, wenn sonst nichts übrig ist, die am frühesten fälligen zuerst. */
function waehleUebung(pool, stat, n = REGELN.anzahl, jetzt = Date.now()) {
  const t = { falsch: [], faellig: [], neu: [], spaeter: [] }; mische(pool).forEach(q => t[lage(stat[q.id], jetzt)].push(q));
  const f = t.falsch.splice(0, Math.ceil(n / 2)), d = t.faellig.splice(0, Math.ceil(n / 3));
  t.spaeter.sort((a, b) => stat[a.id].due - stat[b.id].due);
  return mische([...f, ...d, ...t.neu, ...t.falsch, ...t.faellig, ...t.spaeter].slice(0, n));
}
/* Prüfung: aus jedem Kapitel mindestens eine Frage, der Rest zufällig mit höchstens zwei je Kapitel */
function waehlePruefung(alle, n = REGELN.anzahl) {
  const je = {}; mische(alle).forEach(q => (je[q.k] = je[q.k] || []).push(q));
  const kap = mische(Object.keys(je)), wahl = kap.slice(0, n).map(k => je[k][0]);
  for (const k of mische(kap)) { if (wahl.length >= n) break; if (je[k][1]) wahl.push(je[k][1]); }
  return mische(wahl);
}
function werteAus(fragen, antworten) {
  const falsch = fragen.filter((q, i) => !istRichtig(q, antworten[i]));
  const punkte = falsch.reduce((s, q) => s + q.p, 0), fuenfer = falsch.filter(q => q.p === 5).length;
  /* wie in der Führerscheinprüfung: höchstens 10 Punkte, aber nicht zwei falsche 5-Punkte-Fragen */
  return { falsch: falsch.length, punkte, fuenfer, bestanden: punkte <= REGELN.maxFehler && !(punkte === 10 && fuenfer === 2) };
}
if (typeof module !== 'undefined') module.exports = { REGELN, mische, istRichtig, beantwortet, waehleUebung, waehlePruefung, werte, uebernimm, level, lage, inTagen, TAGE, werteAus };
