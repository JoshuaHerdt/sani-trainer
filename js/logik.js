/* Reine Logik ohne Oberfläche, wird von test/test.js geprüft */
const REGELN = { anzahl: 30, minuten: 45, maxFehler: 10 };

function mische(a, rnd = Math.random) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* Antwort: Liste gewählter Original-Indizes, Text bei Zahlenfragen, Reihenfolge der Indizes bei Ablauffragen */
function istRichtig(q, antw) {
  if (q.a.zahl !== undefined) return String(antw ?? '').trim() !== '' && Number(String(antw).trim().replace(',', '.')) === q.a.zahl;
  if (q.a.folge) return Array.isArray(antw) && antw.length === q.a.folge.length && antw.every((x, i) => x === i);
  const soll = q.a.map((x, i) => x[0] === '+' ? i : -1).filter(i => i >= 0), ist = antw || [];
  return soll.length === ist.length && soll.every(i => ist.includes(i));
}
const beantwortet = (antw, q) => Array.isArray(antw) ? (q && q.a.folge ? antw.length === q.a.folge.length : antw.length > 0) : String(antw ?? '').trim() !== '';

/* ---------- Tage ---------- */
const TAG = 864e5;
const inTagen = (n, jetzt = Date.now()) => { const d = new Date(jetzt); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d.getTime(); };
const datum = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const abstand = (von, bis) => Math.round((Date.parse(bis) - Date.parse(von)) / TAG);
/* Tage in Folge mit mindestens einer Antwort. Der heutige Tag darf noch fehlen. */
function serie(tage, heute) { let n = 0, t = Date.parse(heute); const da = x => tage[new Date(x).toISOString().slice(0, 10)]; if (!da(t)) t -= TAG; while (da(t)) { n++; t -= TAG; } return n; }

/* ---------- Wiederholung in wachsendem Abstand ----------
   Jede Frage hat eine Stufe 0 bis 5. Richtig: eine Stufe höher, sie kommt erst nach TAGE[Stufe] Tagen wieder.
   Falsch: zurück auf 0. Sie kommt in derselben Runde noch einmal und spätestens am nächsten Tag wieder.
   Vor dem Termin wiederholt: kein Aufstieg, sonst wäre Auswendiglernen am selben Tag "sicher". */
const TAGE = [0, 2, 5, 10, 20, 40], SICHER = 2;
const lage = (s, jetzt = Date.now()) => !s ? 'neu' : s.st === 0 ? 'falsch' : s.due <= jetzt ? 'faellig' : 'spaeter';
const streu = id => { let h = 0; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) % 997; return h % 5; };
/* Liegt die nächste Wiederholung hinter dem Prüfungstag, kommt sie in den fünf Tagen davor */
function vorPruefung(due, ziel, id, jetzt) { if (!ziel) return due; const p = inTagen(0, new Date(ziel + 'T12:00').getTime()), rest = abstand(datum(jetzt), ziel); if (rest < 2 || due < p) return due; return inTagen(Math.max(1, rest - 1 - streu(id)), jetzt); }
/* Wertet eine Antwort, ändert den Stand und liefert, was es dafür gab. nach: Wiederholung in derselben Runde */
function werte(stat, q, ok, jetzt = Date.now(), { nach = false, ziel = null } = {}) {
  const l = lage(stat[q.id], jetzt), s = stat[q.id] = stat[q.id] || { r: 0, f: 0, st: 0 };
  if (!ok) { s.f++; s.st = 0; s.due = 0; return { plus: 0, st: 0, due: 0 }; }
  s.r++; if (l === 'spaeter') return { plus: 1, st: s.st, due: s.due };
  s.st = Math.min(5, s.st + 1); s.due = nach ? inTagen(1, jetzt) : vorPruefung(inTagen(TAGE[s.st], jetzt), ziel, q.id, jetzt);
  return { plus: nach ? 1 : q.p, st: s.st, due: s.due };
}
/* Stand aus der ersten Fassung (serie statt Stufe) übernehmen, Punkte aus den bisherigen richtigen Antworten */
function uebernimm(stat, fragen, jetzt = Date.now()) {
  let p = 0; for (const q of fragen) { const s = stat[q.id]; if (!s) continue; p += (s.r || 0) * q.p; if (s.st === undefined) { s.st = Math.min(SICHER, s.serie || 0); s.due = s.st ? inTagen(1, jetzt) : 0; delete s.serie; } } return p;
}
/* Level n beginnt bei 50·n·(n−1) Punkten: 0, 100, 300, 600 … */
function level(p) { let n = 1; while (p >= 50 * n * (n + 1)) n++; const a = 50 * n * (n - 1), b = 50 * n * (n + 1); return { n, fehlt: b - p, anteil: (p - a) / (b - a) }; }

/* ---------- Auswahl ---------- */
const sortiert = (pool, stat, jetzt) => { const t = { falsch: [], faellig: [], neu: [], spaeter: [] }; mische(pool).forEach(q => t[lage(stat[q.id], jetzt)].push(q)); t.spaeter.sort((a, b) => stat[a.id].due - stat[b.id].due); return t; };
/* Freie Übung: Falsche zuerst (höchstens die Hälfte), dann Fällige, dann Neue, gelesene Kapitel vor ungelesenen */
function waehleUebung(pool, stat, n = REGELN.anzahl, jetzt = Date.now(), gelesen = []) {
  const t = sortiert(pool, stat, jetzt), f = t.falsch.splice(0, Math.ceil(n / 2)), d = t.faellig.splice(0, Math.ceil(n / 3)), g = q => gelesen.includes(q.k);
  return mische([...f, ...d, ...t.neu.filter(g), ...t.neu.filter(q => !g(q)), ...t.falsch, ...t.faellig, ...t.spaeter].slice(0, n));
}
/* Fragen am Tag: ohne Termin 20, kurz vor der Prüfung mehr. Mit diesen Werten sitzen nach einem Monat rund 80 % (siehe Probemonat in test/test.js). */
const tagesMenge = (ziel, jetzt = Date.now()) => { const r = ziel ? abstand(datum(jetzt), ziel) : -1; return r < 0 || r > 45 ? 20 : r > 20 ? 25 : 30; };
/* Tägliche Wiederholung: nur was dran ist, dazu neue Fragen aus schon gelernten Kapiteln */
function waehleTag(pool, stat, gelesen, jetzt = Date.now(), max = 20) { const t = sortiert(pool, stat, jetzt); return mische([...t.falsch, ...t.faellig, ...t.neu.filter(q => gelesen.includes(q.k))].slice(0, max)); }
/* Kurz-Check nach einem Kapitel: Ungesehenes zuerst, wichtige Fragen vor unwichtigen */
function waehleCheck(pool, stat, n = 5, jetzt = Date.now()) { const t = sortiert(pool, stat, jetzt), w = l => l.sort((a, b) => b.p - a.p); return mische([...w(t.neu), ...w(t.falsch), ...t.faellig, ...t.spaeter].slice(0, n)); }
/* Schon einmal falsch und noch nicht wieder sicher */
const schwach = (pool, stat) => pool.filter(q => { const s = stat[q.id]; return s && s.f > 0 && s.st < SICHER; });
/* Prüfung: aus jedem Kapitel mindestens eine Frage, der Rest zufällig mit höchstens zwei je Kapitel. Ablauffragen gibt es nur beim Üben. */
function waehlePruefung(alle, n = REGELN.anzahl) {
  const je = {}; mische(alle.filter(q => !q.a.folge)).forEach(q => (je[q.k] = je[q.k] || []).push(q));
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

/* ---------- Tagesplan: höchstens Wiederholen, neue Kapitel und eine Anwendung ----------
   Ohne Termin ein Kapitel am Tag. Mit Termin so viele, dass die letzten drei Tage zum Wiederholen frei bleiben. */
function planeTag({ stat, gelesen, faelle, ziel }, { kapitel, fragen, einsaetze }, jetzt = Date.now()) {
  const heute = datum(jetzt), offen = kapitel.filter(k => !gelesen.includes(k.id)), rest = ziel ? abstand(heute, ziel) : null;
  const proTag = !offen.length ? 0 : rest === null || rest < 0 ? 1 : Math.min(4, Math.ceil(offen.length / Math.max(1, rest - 3)));
  const e = einsaetze.find(f => gelesen.includes(f.k) && faelle[f.id] === undefined);
  return { tag: heute, wdh: waehleTag(fragen, stat, gelesen, jetzt, tagesMenge(ziel, jetzt)).length, kap: offen.slice(0, proTag).map(k => k.id),
    extra: !offen.length || (rest !== null && rest >= 0 && rest <= 7) ? { art: 'pruefung' } : e && gelesen.length >= 5 ? { art: 'fall', id: e.id } : null, fertig: {} };
}
if (typeof module !== 'undefined') module.exports = { REGELN, TAGE, SICHER, mische, istRichtig, beantwortet, inTagen, datum, abstand, serie, lage, werte, uebernimm, level, waehleUebung, tagesMenge, waehleTag, waehleCheck, schwach, waehlePruefung, werteAus, planeTag };
