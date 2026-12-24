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

/* Übung: zuletzt falsche zuerst, dann neue, dann unsichere, dann sichere; innerhalb zufällig */
function waehleUebung(pool, stat, n = REGELN.anzahl) {
  const rang = q => { const s = stat[q.id]; return !s ? 1 : s.serie === 0 ? 0 : s.serie === 1 ? 2 : 3; };
  return mische(mische(pool).sort((a, b) => rang(a) - rang(b)).slice(0, n));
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
if (typeof module !== 'undefined') module.exports = { REGELN, mische, istRichtig, beantwortet, waehleUebung, waehlePruefung, werteAus };
