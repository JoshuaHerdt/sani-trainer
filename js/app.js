const app = document.getElementById('app');
const KAP = Object.fromEntries(KAPITEL.map(k => [k.id, k])), QID = Object.fromEntries(FRAGEN.map(q => [q.id, q]));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------- Speicher (nur auf diesem Gerät) ---------- */
const LEER = () => ({ stat: {}, merk: [], gelesen: [], pruef: [], sitzung: null, faelle: {}, fall: null });
let S = LEER();
try { S = Object.assign(S, JSON.parse(localStorage.getItem('sani-trainer') || '{}')); } catch (e) { /* defekter Stand: neu beginnen */ }
if (S.sitzung && !S.sitzung.ids.every(i => QID[i])) S.sitzung = null;
const sichern = () => { try { localStorage.setItem('sani-trainer', JSON.stringify(S)); } catch (e) { /* privater Modus */ } };
if (S.punkte === undefined) { S.punkte = uebernimm(S.stat, FRAGEN); sichern(); }
const merke = (q, ok) => { const e = werte(S.stat, q, ok); S.punkte += e.plus; return e; };
const zaehle = l => { const z = { sicher: 0, arbeit: 0, falsch: 0, faellig: 0, neu: 0, n: l.length }; l.forEach(q => { const s = S.stat[q.id], a = lage(s); if (!s) z.neu++; else { s.st >= SICHER ? z.sicher++ : s.st ? z.arbeit++ : z.falsch++; if (a === 'faellig') z.faellig++; } }); return z; };
const fragenVon = k => FRAGEN.filter(q => q.k === k), kapitelVon = g => KAPITEL.filter(k => k.g === g), fragenAus = g => FRAGEN.filter(q => KAP[q.k].g === g);
const fehlerFragen = () => FRAGEN.filter(q => lage(S.stat[q.id]) === 'falsch');
const balken = z => `<div class="balken" aria-hidden="true">${['sicher', 'arbeit', 'falsch'].map(x => `<i class="${x}" style="width:${z[x] / z.n * 100}%"></i>`).join('')}</div>`;
const legende = z => `<ul class="legende"><li class="sicher"><b>${z.sicher}</b> sicher</li><li class="arbeit"><b>${z.arbeit}</b> einmal richtig</li><li class="falsch"><b>${z.falsch}</b> zuletzt falsch</li><li><b>${z.neu}</b> neu</li></ul>`;
const mz = (n, e, m) => `${n} ${n === 1 ? e : m}`;
const frist = due => { const t = Math.round((inTagen(0, due) - inTagen(0)) / 864e5); return t <= 0 ? 'heute' : t === 1 ? 'morgen' : `in ${t} Tagen`; };
const motiv = (n, w = 640, h = 640) => `<img class="motiv" src="media/motiv/${n}.jpg" width="${w}" height="${h}" alt="">`;
const banner = (n, h) => `<header class="banner"><div>${h}</div>${motiv(n)}</header>`;

/* ---------- Start ---------- */
/* Ein Vorschlag, was jetzt am meisten bringt */
function naechstes() {
  const z = zaehle(FRAGEN), k = KAPITEL.find(x => !S.gelesen.includes(x.id)), dran = z.falsch + z.faellig;
  if (laufend()) return { t: S.sitzung.art === 'pruefung' ? 'Prüfung fortsetzen' : 'Übung fortsetzen', d: `Du bist bei Frage ${S.sitzung.i + 1} von ${S.sitzung.ids.length}.`, h: '#/quiz' };
  if (!S.gelesen.length && z.neu === z.n) return { t: 'Erstes Kapitel lesen', d: `Los geht es mit: ${k.t}.`, h: '#/lernen/' + k.id };
  if (dran) return { t: 'Jetzt wiederholen', d: `${mz(dran, 'Frage ist', 'Fragen sind')} heute dran.`, ueben: true };
  if (k) return { t: 'Nächstes Kapitel lesen', d: k.t, h: '#/lernen/' + k.id };
  return z.neu ? { t: 'Neue Fragen üben', d: `${mz(z.neu, 'Frage', 'Fragen')} hast du noch nie gesehen.`, ueben: true } : { t: 'Prüfung machen', d: 'Heute ist nichts fällig. Teste dich.', h: '#/pruefung' };
}
const levelHtml = () => { const l = level(S.punkte); return `<div class="level"><b class="stufe">Level ${l.n}</b><span>${S.punkte} Lernpunkte</span><div class="balken" aria-hidden="true"><i class="gelb" style="width:${l.anteil * 100}%"></i></div><small>Noch ${mz(l.fehlt, 'Punkt', 'Punkte')} bis Level ${l.n + 1}</small></div>`; };
const bereiche = (ziel, tag) => `<ul class="karten">${GRUPPEN.map(g => { const z = zaehle(fragenAus(g.id)), k = kapitelVon(g.id), r = k.filter(x => S.gelesen.includes(x.id)).length;
  const i = `${motiv(g.id)}<span class="kt"><b>${g.t}</b><small>${tag === 'button' ? `${z.sicher} von ${z.n} Fragen sicher` : k.length === 1 ? (r ? '1 Kapitel, gelesen' : '1 Kapitel') : `${r} von ${k.length} Kapiteln gelesen`}</small>${balken(z)}</span>`;
  return `<li>${tag === 'button' ? `<button data-g="${g.id}">${i}</button>` : `<a href="${ziel}${g.id}">${i}</a>`}</li>`; }).join('')}</ul>`;
function start() {
  const z = zaehle(FRAGEN), v = naechstes();
  app.innerHTML = `<section class="held"><div><h1>Sicher durch die Sanitätshelfer-Prüfung</h1><p>${v.d}</p>
    ${v.ueben ? `<button class="kn gross" id="los">${v.t}</button>` : `<a class="kn gross" href="${v.h}">${v.t}</a>`}</div>${motiv('start', 1000, 720)}</section>
    <section class="stand" aria-label="Lernstand">${levelHtml()}<div><b>${z.sicher} von ${z.n} Fragen sitzen sicher</b>${balken(z)}${legende(z)}</div></section>
    <h2>Trainieren</h2><ul class="karten drei">
    <li><a href="#/ueben">${motiv('ueben')}<span class="kt"><b>Üben</b><small>30 Fragen mit sofortiger Lösung. Schwierige kommen öfter.</small></span></a></li>
    <li><a href="#/faelle">${motiv('faelle')}<span class="kt"><b>Einsätze</b><small>${FAELLE.length} Fallbeispiele, in denen du Schritt für Schritt entscheidest.</small></span></a></li>
    <li><a href="#/pruefung">${motiv('pruefung')}<span class="kt"><b>Prüfung</b><small>30 Fragen in 45 Minuten, bewertet wie beim Führerschein.</small></span></a></li></ul>
    <h2>Themenbereiche</h2>${bereiche('#/bereich/')}
    <p class="klein leise ende">Zum Lernen für Kurs und Prüfung. Die App ersetzt keine Ausbildung. Im Notfall 112 wählen. <a href="#/info">Quellen und Lernstand verwalten</a></p>`;
  const b = document.getElementById('los'); if (b) b.onclick = () => beginne('uebung', waehleUebung(FRAGEN, S.stat));
}

/* ---------- Lernen ---------- */
function lernen() {
  const k = KAPITEL.find(x => !S.gelesen.includes(x.id));
  app.innerHTML = `<h1>Lernen</h1><p class="leise">${S.gelesen.length} von ${KAPITEL.length} Kapiteln gelesen. Die Bereiche bauen aufeinander auf.</p>
    ${k ? `<a class="weiter" href="#/lernen/${k.id}"><span><small>${S.gelesen.length ? 'Als Nächstes' : 'Hier geht es los'}</small><b>${k.t}</b></span><em aria-hidden="true">›</em></a>` : ''}${bereiche('#/bereich/')}`;
}
function bereich(id) {
  const g = GRUPPEN.find(x => x.id === id); if (!g) return lernen();
  const f = fragenAus(id), z = zaehle(f);
  app.innerHTML = `<p class="pfad"><a href="#/lernen">Lernen</a></p>${banner(id, `<h1>${g.t}</h1><p>${g.d}</p>${balken(z)}<p class="klein">${z.sicher} von ${z.n} Fragen sicher</p><button class="kn" id="gb">${z.n < 30 ? z.n : 30} Fragen üben</button>`)}
    <h2>Kapitel</h2><ul class="kap">${kapitelVon(id).map(k => { const s = zaehle(fragenVon(k.id)), r = S.gelesen.includes(k.id);
    return `<li><a href="#/lernen/${k.id}"><span><b>${k.t}</b><small>${k.kurz}</small></span><span class="mini">${balken(s)}${r ? 'gelesen' : 'neu'}, ${s.sicher}/${s.n}</span></a></li>`; }).join('')}</ul>`;
  document.getElementById('gb').onclick = () => beginne('uebung', waehleUebung(f, S.stat));
}
const liste = (t, l) => l ? `<div><h3>${t}</h3><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></div>` : '';
const tabelle = t => t ? `<div class="tab"><table><thead><tr>${t.kopf.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${t.zeilen.map(z => `<tr>${z.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
const box = (t, x, c = '') => x ? `<div class="box ${c}"><b>${t}</b>${x}</div>` : '';
const fuelle = h => (h || '').replace(/\{\{foto:([\w-]+)\}\}/g, (_, n) => foto(n) + quelleHtml(FOTOS[n])).replace(/\{\{([\w:-]+)\}\}/g, (_, n) => `<div class="bildfeld">${media(n)}</div>`);

function lektion(id) {
  const k = KAP[id]; if (!k) return lernen();
  const i = KAPITEL.indexOf(k), vor = KAPITEL[i - 1], nach = KAPITEL[i + 1];
  if (!S.gelesen.includes(id)) { S.gelesen.push(id); sichern(); }
  app.innerHTML = `<article class="lektion"><p class="pfad"><a href="#/lernen">Lernen</a> <a href="#/bereich/${k.g}">${GRUPPEN.find(g => g.id === k.g).t}</a></p><h1>${k.t}</h1><p class="kurz">${k.kurz}</p>
    ${k.text}${k.m ? `<div class="bildfeld">${media(k.m)}</div>` : ''}
    ${k.ablauf ? `<h3>So gehst du vor</h3><ol class="ablauf">${k.ablauf.map(x => `<li><span>${x}</span></li>`).join('')}</ol>` : ''}
    ${k.m2 ? `<div class="bildfeld">${media(k.m2)}</div>` : ''}${tabelle(k.tabelle)}
    ${liste('Daran erkennst du es', k.sym)}
    <div class="zwei">${liste('Basismaßnahmen', k.basis)}${liste('Erweiterte Maßnahmen', k.erw)}</div>
    ${box('Achtung', k.achtung, 'rot')}${fuelle(k.extra)}
    ${(k.vokabeln || []).map(([t, l]) => `<h3>${t}</h3><div class="tab"><table><tbody>${l.map(z => `<tr><td>${z[0]}</td><td>${z[1]}</td></tr>`).join('')}</tbody></table></div>`).join('')}
    ${box('Merke', k.merke)}${box('Gut zu wissen', k.hinweis, 'gelb')}
    <p class="klein leise">Im Skript: Seite ${k.quelle}</p>
    <button class="kn" id="kq">${fragenVon(id).length} Fragen zu diesem Kapitel</button>
    <div class="vor">${vor ? `<a href="#/lernen/${vor.id}">Zurück: ${vor.t}</a>` : '<span></span>'}${nach ? `<a href="#/lernen/${nach.id}">Weiter: ${nach.t}</a>` : ''}</div></article>`;
  document.getElementById('kq').onclick = () => beginne('uebung', mische(fragenVon(id)));
}

/* ---------- Üben ---------- */
const laufend = () => S.sitzung && !S.sitzung.ende;
const offen = () => laufend() ? `<div class="box gelb"><b>${S.sitzung.art === 'pruefung' ? 'Eine Prüfung' : 'Eine Übung'} läuft noch</b><p>Ein neuer Start verwirft sie.</p><a class="kn z" href="#/quiz">Fortsetzen</a></div>` : '';
const regeln = () => `<details><summary>So funktionieren Punkte und Wiederholung</summary>
    <p>Jede Frage hat eine Stufe von 0 bis 5. Je höher die Stufe, desto seltener kommt die Frage.</p>
    <ul><li><b>Richtig:</b> Die Frage steigt eine Stufe. Du bekommst 2 bis 5 Lernpunkte, je nach Bedeutung der Frage.</li><li><b>Falsch:</b> Die Frage fällt auf Stufe 0 und kommt in den nächsten Übungen bevorzugt wieder.</li><li><b>Zu früh wiederholt:</b> Beantwortest du eine Frage richtig, bevor sie wieder dran ist, gibt es 1 Punkt und die Stufe bleibt.</li><li><b>Sicher</b> ist eine Frage ab Stufe ${SICHER}.</li></ul>
    <div class="tab"><table><thead><tr><th>Stufe</th><th>Kommt wieder</th><th>Deine Fragen</th></tr></thead><tbody>${TAGE.map((t, i) => `<tr><td>${i}</td><td>${!i ? 'sofort' : t === 1 ? 'am nächsten Tag' : `nach ${t} Tagen`}</td><td>${FRAGEN.filter(q => S.stat[q.id] && S.stat[q.id].st === i).length}</td></tr>`).join('')}</tbody></table></div>
    <p>Die Prüfung wählt ihre Fragen unabhängig von den Stufen aus.</p></details>`;
function ueben() {
  const f = fehlerFragen(), m = FRAGEN.filter(q => S.merk.includes(q.id)), b = FRAGEN.filter(q => q.m), r = waehleUebung(FRAGEN, S.stat), a = { falsch: 0, faellig: 0, neu: 0, spaeter: 0 };
  r.forEach(q => a[lage(S.stat[q.id])]++);
  const mix = [a.falsch && `${a.falsch} zuletzt falsch`, a.faellig && `${a.faellig} zur Wiederholung`, a.neu && `${a.neu} neu`, a.spaeter && `${a.spaeter} vorgezogen`].filter(Boolean).join(', ');
  app.innerHTML = `${banner('ueben', `<h1>Üben</h1><p>Deine nächste Runde: ${mix}.</p><button class="kn gross" id="u30">30 Fragen starten</button>`)}${offen()}
    <h2>Gezielt üben</h2><div class="gezielt"><button id="uf" ${f.length ? '' : 'disabled'}><b>Meine Fehler</b><span>${f.length ? mz(f.length, 'Frage', 'Fragen') : 'Zurzeit keine'}</span></button><button id="um" ${m.length ? '' : 'disabled'}><b>Markierte</b><span>${m.length ? mz(m.length, 'Frage', 'Fragen') : 'Noch keine markiert'}</span></button><button id="ub"><b>Bild, Video und Ton</b><span>${b.length} Fragen</span></button></div>
    <h2>Nach Bereich üben</h2>${bereiche('', 'button')}
    <details id="kw"><summary>Einzelne Kapitel auswählen</summary><ul class="wahl">${KAPITEL.map(k => `<li><label><input type="checkbox" value="${k.id}"><span>${k.t} <span class="leise klein">(${fragenVon(k.id).length})</span></span></label></li>`).join('')}</ul><button class="kn" id="uk" disabled>Kapitel auswählen</button></details>${regeln()}`;
  const $ = id => document.getElementById(id), los = l => beginne('uebung', waehleUebung(l, S.stat));
  const pool = () => { const w = [...app.querySelectorAll('.wahl input:checked')].map(x => x.value); return FRAGEN.filter(q => w.includes(q.k)); };
  app.querySelector('.wahl').onchange = () => { const n = pool().length; $('uk').disabled = !n; $('uk').textContent = n ? `${Math.min(30, n)} Fragen starten` : 'Kapitel auswählen'; };
  $('u30').onclick = () => beginne('uebung', r); $('uk').onclick = () => los(pool()); $('uf').onclick = () => los(f); $('um').onclick = () => los(m); $('ub').onclick = () => los(b);
  app.querySelectorAll('[data-g]').forEach(x => x.onclick = () => los(fragenAus(x.dataset.g)));
}

/* ---------- Prüfung ---------- */
function pruefung() {
  app.innerHTML = `${banner('pruefung', `<h1>Prüfung</h1><p>${REGELN.anzahl} Fragen, ${REGELN.minuten} Minuten, höchstens ${REGELN.maxFehler} Fehlerpunkte.</p><button class="kn gross" id="ps">Prüfung starten</button>`)}${offen()}<h2>So wird bewertet</h2><p>Du bekommst ${REGELN.anzahl} Fragen aus allen Kapiteln und hast ${REGELN.minuten} Minuten Zeit. Die Auflösung siehst du erst nach der Abgabe.</p>
    <ul><li>Jede Frage zählt 2 bis 5 Fehlerpunkte, je nach Bedeutung.</li><li>Eine Frage ist nur richtig, wenn <b>alle</b> richtigen Antworten angekreuzt sind und keine falsche.</li><li>Bestanden hast du mit höchstens ${REGELN.maxFehler} Fehlerpunkten.</li><li>Ausnahme: Zwei falsche Fragen mit je 5 Punkten bedeuten nicht bestanden.</li></ul>
    <p class="klein leise">Die Bewertung ist der Führerscheinprüfung nachgebaut. Deine echte Prüfung kann andere Regeln haben.</p>
    ${S.pruef.length ? `<h2 style="margin-top:2rem">Bisherige Prüfungen</h2><div class="tab"><table><thead><tr><th>Datum</th><th>Fehlerpunkte</th><th>Ergebnis</th></tr></thead><tbody>${S.pruef.slice(-10).reverse().map(p => `<tr><td>${new Date(p.t).toLocaleDateString('de-DE')}</td><td>${p.punkte}</td><td>${p.ok ? 'bestanden' : 'nicht bestanden'}</td></tr>`).join('')}</tbody></table></div>` : ''}`;
  document.getElementById('ps').onclick = () => beginne('pruefung', waehlePruefung(FRAGEN));
}

/* ---------- Quiz ---------- */
/* Antworten mischen, außer bei "Bild A, Bild B ...": dort alphabetisch */
function folgeFuer(q) {
  if (!Array.isArray(q.a)) return [];
  const i = q.a.map((_, x) => x);
  return q.a.some(x => /^.Bild [A-D]$/.test(x)) ? i.sort((a, b) => q.a[a].slice(1).localeCompare(q.a[b].slice(1), 'de')) : mische(i);
}
function beginne(art, fragen) {
  if (!fragen.length) return;
  if (laufend() && Object.values(S.sitzung.antw).some(beantwortet) && !confirm('Die laufende Runde wird verworfen. Neu beginnen?')) return;
  S.sitzung = { art, ids: fragen.map(q => q.id), folge: fragen.map(q => folgeFuer(q)), antw: {}, geprueft: {}, lohn: {}, i: 0, bis: art === 'pruefung' ? Date.now() + REGELN.minuten * 60000 : null, ende: null };
  sichern(); location.hash === '#/quiz' ? zeige() : location.hash = '#/quiz';
}
let uhr, rasterOffen = false;
const restzeit = () => Math.max(0, S.sitzung.bis - Date.now());
const mmss = ms => { const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

const zu = h => `<a class="zu" href="${h}" aria-label="Unterbrechen, dein Stand bleibt gespeichert"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></a>`;
const lohnHtml = l => !l ? '' : `<p class="lohn">${l.plus ? `<b>+${mz(l.plus, 'Lernpunkt', 'Lernpunkte')}</b> Stufe ${l.st} von 5, kommt ${frist(l.due)} wieder.` : 'Zurück auf Stufe 0. Die Frage kommt bald wieder.'}</p>`;
function quiz(fokus) {
  const z = S.sitzung; if (!z) return ueben();
  if (z.art === 'pruefung' && !z.ende && !restzeit()) return beende();
  const nurSehen = !!z.ende, q = QID[z.ids[z.i]], a = z.antw[z.i], auf = nurSehen || z.geprueft[z.i], ok = istRichtig(q, a), n = z.ids.length;
  const zahl = q.a.zahl !== undefined, gemerkt = S.merk.includes(q.id);
  const antw = zahl ? `<div class="zahlf"><label for="zf">Antwort:</label><input id="zf" inputmode="decimal" autocomplete="off" value="${esc(a ?? '')}" ${auf ? 'disabled' : ''}><span>${q.a.einheit}</span></div>`
    : z.folge[z.i].map((o, nr) => { const w = (a || []).includes(o), r = q.a[o][0] === '+';
      const u = !auf ? '' : r ? (w ? 'Richtig angekreuzt' : 'Richtig, hat gefehlt') : (w ? 'Falsch angekreuzt' : '');
      return `<label class="${auf ? (r ? 'ri' : w ? 'fa' : '') : ''}"><input type="checkbox" data-o="${o}" ${w ? 'checked' : ''} ${auf ? 'disabled' : ''}><span class="txt">${esc(q.a[o].slice(1))}${u ? `<span class="urt">${u}</span>` : ''}</span></label>`; }).join('');
  const letzte = z.i === n - 1, alleFertig = z.art === 'uebung' && z.ids.every((_, i) => z.geprueft[i]);
  app.innerHTML = `<div class="qk">${nurSehen ? '' : zu(z.art === 'pruefung' ? '#/pruefung' : '#/ueben')}<span><b>Frage ${z.i + 1}</b> von ${n}</span>${z.art === 'pruefung' ? `<span class="leise">${q.p} Fehlerpunkte</span>` : ''}${z.bis && !nurSehen ? `<span class="uhr" role="timer" id="uhr">${mmss(restzeit())}</span>` : `<span class="leise klein">${KAP[q.k].t}</span>`}</div>
    <div class="spur" aria-hidden="true">${z.ids.map((id, i) => `<i class="${nurSehen || z.geprueft[i] ? (istRichtig(QID[id], z.antw[i]) ? 'ok' : 'nein') : i === z.i ? 'jetzt' : beantwortet(z.antw[i]) ? 'be' : ''}"></i>`).join('')}</div>
    <section class="frage"><div class="inhalt ${q.m ? 'mitbild' : ''}"><div><h1 id="ft">${esc(q.f)}</h1><p class="klein leise">${zahl ? 'Gib eine Zahl ein.' : 'Es können mehrere Antworten richtig sein.'}</p>
    <fieldset class="antw ${auf ? 'fertig' : ''}" aria-labelledby="ft">${antw}</fieldset></div>${q.m ? `<div class="med">${media(q.m)}</div>` : ''}</div>
    <div aria-live="polite">${auf ? `<div class="erkl ${ok ? '' : 'f'}"><strong>${ok ? 'Richtig' : z.art === 'pruefung' ? `Leider falsch, ${q.p} Fehlerpunkte` : 'Leider falsch'}</strong>${zahl && !ok ? `<p>Richtig ist: <b>${q.a.zahl} ${q.a.einheit}</b></p>` : ''}<p>${esc(q.e)}</p>${lohnHtml((z.lohn || {})[z.i])}<a href="#/lernen/${q.k}">Im Kapitel nachlesen</a></div>` : ''}</div></section>
    <div class="fuss"><button class="kn z" id="zur" aria-label="Zurück" ${z.i ? '' : 'disabled'}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Zurück</span></button><button class="kn z" id="mk" aria-label="Frage markieren" aria-pressed="${gemerkt}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4h11l-2.5 4L17 12H6"/></svg><span>${gemerkt ? 'Markiert' : 'Markieren'}</span></button>
    ${z.art === 'uebung' && !auf ? '<button class="kn" id="pr" disabled>Antwort prüfen</button>' : (nurSehen || alleFertig) && letzte ? `<button class="kn" id="erg">Zum Ergebnis</button>` : `<button class="kn" id="we" ${letzte ? 'disabled' : ''}>Weiter</button>`}</div>
    <details class="uebersicht" ${z.art === 'pruefung' || rasterOffen ? 'open' : ''}><summary>Alle Fragen</summary><div class="raster" role="group" aria-label="Fragenübersicht">${z.ids.map((id, i) => { const fertig = nurSehen || z.geprueft[i], r = fertig && istRichtig(QID[id], z.antw[i]);
      const c = fertig ? (r ? 'ok' : 'nein') : beantwortet(z.antw[i]) ? 'be' : '', wort = fertig ? (r ? 'richtig' : 'falsch') : c ? 'beantwortet' : 'offen', g = S.merk.includes(id);
      return `<button data-i="${i}" class="${c} ${g ? 'ma' : ''}" ${i === z.i ? 'aria-current="true"' : ''} aria-label="Frage ${i + 1}, ${wort}${g ? ', markiert' : ''}">${i + 1}</button>`; }).join('')}</div></details>
    ${nurSehen ? '<p><a href="#/ergebnis">Zurück zum Ergebnis</a></p>' : `<button class="kn ${z.art === 'pruefung' ? '' : 'z'}" id="ab">${z.art === 'pruefung' ? 'Prüfung abgeben' : 'Übung beenden'}</button>`}`;
  const $ = id => document.getElementById(id), geh = i => { z.i = i; sichern(); quiz(true); scrollTo(0, 0); };
  const eingabe = () => { z.antw[z.i] = zahl ? $('zf').value : [...app.querySelectorAll('[data-o]:checked')].map(x => +x.dataset.o); sichern();
    if ($('pr')) $('pr').disabled = !beantwortet(z.antw[z.i]);
    if (!auf) app.querySelector(`.raster [data-i="${z.i}"]`).classList.toggle('be', beantwortet(z.antw[z.i])); };
  app.querySelector('.uebersicht').ontoggle = e => { if (z.art !== 'pruefung') rasterOffen = e.target.open; };
  app.querySelector('.antw').oninput = eingabe;
  if ($('pr')) { $('pr').disabled = !beantwortet(a); $('pr').onclick = () => { z.geprueft[z.i] = true; (z.lohn = z.lohn || {})[z.i] = merke(q, istRichtig(q, z.antw[z.i])); sichern(); quiz(); ($('we') && !$('we').disabled ? $('we') : $('erg') || $('ab')).focus({ preventScroll: true }); app.querySelector('.erkl').scrollIntoView({ block: 'nearest' }); }; }
  if (zahl && !auf) $('zf').onkeydown = e => { if (e.key === 'Enter') ($('pr') || $('we')).click(); };
  if ($('we')) $('we').onclick = () => geh(z.i + 1);
  if ($('erg')) $('erg').onclick = () => nurSehen ? location.hash = '#/ergebnis' : beende();
  $('zur').onclick = () => geh(z.i - 1);
  $('mk').onclick = () => { S.merk = gemerkt ? S.merk.filter(x => x !== q.id) : [...S.merk, q.id]; sichern(); quiz(); $('mk').focus(); };
  app.querySelectorAll('.raster button').forEach(b => b.onclick = () => geh(+b.dataset.i));
  if ($('ab')) $('ab').onclick = () => { const o = z.ids.filter((_, i) => z.art === 'pruefung' ? !beantwortet(z.antw[i]) : !z.geprueft[i]).length;
    if (!o || confirm(z.art === 'pruefung' ? `${o} Fragen sind noch offen und zählen als falsch. Trotzdem abgeben?` : `${o} Fragen sind noch offen. Übung beenden?`)) beende(); };
  if (fokus) app.focus({ preventScroll: true });
  clearInterval(uhr);
  if (z.bis && !nurSehen) uhr = setInterval(() => { const r = restzeit(), u = $('uhr'); if (!r) return beende(); if (u) { u.textContent = mmss(r); u.classList.toggle('knapp', r < 300000); } }, 500);
}
function beende() {
  clearInterval(uhr); const z = S.sitzung; if (!z || z.ende) return;
  if (z.art === 'uebung') { /* nur bearbeitete Fragen werten */
    const idx = z.ids.map((_, i) => i).filter(i => z.geprueft[i]);
    if (!idx.length) { S.sitzung = null; sichern(); location.hash = '#/ueben'; return; }
    const nimm = o => Object.fromEntries(idx.map((alt, neu) => [neu, o[alt]]));
    Object.assign(z, { ids: idx.map(i => z.ids[i]), folge: idx.map(i => z.folge[i]), antw: nimm(z.antw), geprueft: nimm(z.geprueft), lohn: nimm(z.lohn || {}) });
  }
  z.ende = Date.now(); z.i = 0;
  if (z.art === 'pruefung') { z.lohn = {}; z.ids.forEach((id, i) => z.lohn[i] = merke(QID[id], istRichtig(QID[id], z.antw[i]))); const e = werteAus(z.ids.map(i => QID[i]), z.antw); S.pruef.push({ t: z.ende, punkte: e.punkte, ok: e.bestanden }); }
  sichern(); location.hash = '#/ergebnis';
}
function ergebnis() {
  const z = S.sitzung; if (!z || !z.ende) return start();
  const fr = z.ids.map(i => QID[i]), e = werteAus(fr, z.antw), pr = z.art === 'pruefung', gut = fr.length - e.falsch, plus = Object.values(z.lohn || {}).reduce((x, l) => x + (l ? l.plus : 0), 0);
  app.innerHTML = `<div class="erg ${pr && !e.bestanden ? 'f' : ''}"><h1>${pr ? (e.bestanden ? 'Bestanden' : 'Nicht bestanden') : 'Übung beendet'}</h1><b>${pr ? e.punkte : `${gut} / ${fr.length}`}</b>${pr ? `Fehlerpunkte, erlaubt sind ${REGELN.maxFehler}. ${gut} von ${fr.length} Fragen richtig.` : 'Fragen richtig'}
    ${pr && !e.bestanden && e.punkte === 10 ? '<p>Zwei falsche Fragen mit je 5 Punkten führen zum Nichtbestehen.</p>' : ''}</div>
    <section class="stand eins">${levelHtml()}<p><b>+${mz(plus, 'Lernpunkt', 'Lernpunkte')}</b> in dieser Runde. ${e.falsch ? `${mz(e.falsch, 'Frage kommt', 'Fragen kommen')} bald wieder, die richtigen erst später.` : 'Diese Fragen kommen erst später wieder.'}</p></section>
    ${e.falsch ? `<h2>Das solltest du wiederholen</h2><ul class="kap">${fr.map((q, i) => istRichtig(q, z.antw[i]) ? '' : `<li><a href="#/quiz" data-i="${i}"><span><b>${esc(q.f)}</b><small>${KAP[q.k].t}</small></span><span class="mini">${pr ? `${q.p} Fehlerpunkte` : 'ansehen'}</span></a></li>`).join('')}</ul>` : '<p>Alles richtig.</p>'}
    <div class="reihe" style="margin-top:1.5rem"><a class="kn" href="${pr ? '#/pruefung' : '#/ueben'}">${pr ? 'Neue Prüfung' : 'Weiter üben'}</a><a class="kn z" href="#/quiz" data-i="0">Alle Fragen ansehen</a></div>`;
  app.querySelectorAll('[data-i]').forEach(l => l.addEventListener('click', () => { z.i = +l.dataset.i; sichern(); }));
}

/* ---------- Fallbeispiele ---------- */
const FALL = Object.fromEntries(FAELLE.map(f => [f.id, f]));
const fallRichtig = z => z.wahl.filter((o, i) => FALL[z.id].schritte[i].a[o][0]).length;
function fallListe() {
  const l = S.fall && FALL[S.fall.id] && !S.fall.ende ? S.fall : null;
  app.innerHTML = `${banner('faelle', '<h1>Einsätze</h1><p>Du bist als Sanitätshelfer unterwegs. Jede Entscheidung hat Folgen für deinen Patienten.</p>')}
    ${l ? `<div class="box gelb"><b>Einsatz läuft: ${FALL[l.id].t}</b><p>Schritt ${l.i + 1} von ${FALL[l.id].schritte.length}</p><a class="kn z" href="#/faelle/${l.id}">Fortsetzen</a></div>` : ''}
    <ul class="kap">${FAELLE.map(f => { const b = S.faelle[f.id]; return `<li><a href="#/faelle/${f.id}"><span><b>${f.t}</b><small>${f.meldung}</small></span><span class="mini">${b === undefined ? 'neu' : `Bestes Ergebnis ${b}/${f.schritte.length}`}</span></a></li>`; }).join('')}</ul>`;
}
function fallStart(id) { S.fall = { id, i: 0, wahl: [], folge: FALL[id].schritte.map(s => mische(s.a.map((_, i) => i))), ende: false }; sichern(); fallZeige(); scrollTo(0, 0); }
function fall(id) {
  if (!FALL[id]) return fallListe();
  if (S.fall && S.fall.id === id) return fallZeige();
  const f = FALL[id];
  app.innerHTML = `<article class="lektion"><p class="pfad"><a href="#/faelle">Einsätze</a></p><h1>${f.t}</h1><div class="box gelb"><b>Einsatzmeldung</b>${f.meldung}</div>
    <p>Der Einsatz hat ${f.schritte.length} Entscheidungen. Du wählst jeweils eine Möglichkeit und siehst sofort, was passiert. Zurücknehmen geht nicht.</p><button class="kn" id="fs">Einsatz starten</button></article>`;
  document.getElementById('fs').onclick = () => { if (!S.fall || S.fall.ende || !S.fall.wahl.length || confirm(`Der laufende Einsatz „${FALL[S.fall.id].t}“ wird verworfen. Neu beginnen?`)) { fallStart(id); app.focus({ preventScroll: true }); } };
}
function fallZeige() {
  const z = S.fall, f = FALL[z.id]; document.body.classList.toggle('fokus', !z.ende); if (z.ende) return fallEnde();
  const s = f.schritte[z.i], w = z.wahl[z.i], fertig = w !== undefined, o = fertig ? s.a[w] : null, bild = (o && o[3]) || s.m, letzter = z.i === f.schritte.length - 1;
  app.innerHTML = `<div class="qk">${zu('#/faelle')}<span><b>${f.t}</b></span><span class="leise">Schritt ${z.i + 1} von ${f.schritte.length}</span></div>
    <div class="spur" aria-hidden="true">${f.schritte.map((x, i) => `<i class="${z.wahl[i] === undefined ? (i === z.i ? 'jetzt' : '') : x.a[z.wahl[i]][0] ? 'ok' : 'nein'}"></i>`).join('')}</div>
    <section class="frage"><div class="inhalt ${bild ? 'mitbild' : ''}"><div><p class="lage">${s.lage}</p><h1 id="ft">${s.f}</h1>
    <div class="wege ${fertig ? 'fertig' : ''}" role="group" aria-labelledby="ft">${z.folge[z.i].map(k => { const a = s.a[k], c = !fertig ? '' : a[0] ? 'ri' : k === w ? 'fa' : '', u = !fertig ? '' : k === w ? (a[0] ? 'Deine Wahl, richtig' : 'Deine Wahl, falsch') : a[0] ? 'Richtig wäre gewesen' : '';
      return `<button data-k="${k}" class="${c}" ${fertig ? 'disabled' : ''}>${a[1]}${u ? `<span class="urt">${u}</span>` : ''}</button>`; }).join('')}</div></div>
    ${bild ? `<div class="med">${o && o[3] ? '<p class="neu">Neue Werte</p>' : ''}${media(bild)}</div>` : ''}</div>
    <div aria-live="polite">${fertig ? `<div class="erkl ${o[0] ? '' : 'f'}"><strong>${o[0] ? 'Gute Entscheidung' : 'Keine gute Entscheidung'}</strong><p>${o[2]}</p><p>${s.e}</p></div>` : ''}</div></section>
    ${fertig ? `<div class="fuss"><span></span><button class="kn" id="we">${letzter ? 'Zur Nachbesprechung' : 'Weiter im Einsatz'}</button></div>` : ''}`;
  app.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { z.wahl[z.i] = +b.dataset.k; sichern(); fallZeige(); const n = document.getElementById('we'); n.focus({ preventScroll: true }); app.querySelector('.erkl').scrollIntoView({ block: 'nearest' }); });
  if (fertig) document.getElementById('we').onclick = () => { if (letzter) { const alt = S.faelle[z.id] || 0, neu = Math.max(alt, fallRichtig(z)); z.ende = true; z.plus = (neu - alt) * 5; S.punkte += z.plus; S.faelle[z.id] = neu; } else z.i++; sichern(); fallZeige(); scrollTo(0, 0); app.focus({ preventScroll: true }); };
}
function fallEnde() {
  const z = S.fall, f = FALL[z.id], r = fallRichtig(z), n = f.schritte.length;
  app.innerHTML = `<div class="erg ${r < n - 2 ? 'f' : ''}"><h1>Nachbesprechung</h1><b>${r} / ${n}</b>richtige Entscheidungen<p>${r === n ? 'Fehlerfrei. Dein Patient war in guten Händen.' : r >= n - 2 ? 'Gut gelöst. Sieh dir die Fehler noch einmal an.' : 'Lies das Kapitel noch einmal und versuche den Einsatz erneut.'}</p>${z.plus ? `<p><strong>+${z.plus} Lernpunkte</strong></p>` : ''}</div>
    <h2>${f.t}: der richtige Ablauf</h2><ol class="ablauf">${f.schritte.map((s, i) => { const o = s.a[z.wahl[i]]; return `<li class="${o[0] ? '' : 'falsch'}"><span><b>${s.a.find(a => a[0])[1]}</b>${o[0] ? '' : `<br><span class="falschtext">Du hattest gewählt: ${o[1]}</span>`}<br><span class="leise">${s.e}</span></span></li>`; }).join('')}</ol>
    <div class="reihe"><button class="kn" id="nochmal">Einsatz wiederholen</button><a class="kn z" href="#/faelle">Anderer Einsatz</a><a class="kn z" href="#/lernen/${f.k}">Kapitel lesen</a></div>`;
  document.getElementById('nochmal').onclick = () => { fallStart(z.id); app.focus({ preventScroll: true }); };
}

/* ---------- Info ---------- */
function info() {
  const bilder = [...Object.values(FOTOS), ...Object.values(VIDEOS), ...Object.values(TOENE)];
  app.innerHTML = `<article class="lektion"><h1>Quellen und Lernstand</h1><h2>Inhalte</h2><p>Die Lerntexte und Fragen sind eigene Formulierungen auf Grundlage des Kursskripts „Ausbildung zum Sanitätshelfer“ (ADAC gelbhilft GmbH, Version 2, 2022). Die App ist kein Angebot des Herausgebers. Wo Inhalte ergänzt sind oder abweichen, steht es im Kapitel.</p>
    <h2>Bilder, Videos und Töne</h2><p>Zeichnungen, Animationen und die 3D-Motive der Bereiche sind eigens für die App erstellt. Fotos, Videos und Tonaufnahmen stammen von Wikimedia Commons:</p><ul>${bilder.map(b => `<li><a href="${b.u}" target="_blank" rel="noopener">${b.c}</a></li>`).join('')}</ul>
    <h2>Lernstand</h2><p>Der Lernstand liegt nur in diesem Browser. Zurücksetzen löscht Lernpunkte, Antworten, Markierungen und Prüfungen endgültig.</p><button class="kn rot" id="rs">Lernstand zurücksetzen</button></article>`;
  document.getElementById('rs').onclick = () => { if (confirm('Gesamten Lernstand endgültig löschen?')) { S = LEER(); S.punkte = 0; sichern(); location.hash = '#/'; } };
}

/* ---------- Navigation ---------- */
function zeige() {
  clearInterval(uhr);
  const [, a = '', b] = location.hash.split('/');
  ({ '': start, lernen: () => b ? lektion(b) : lernen(), bereich: () => bereich(b), ueben, faelle: () => b ? fall(b) : fallListe(), pruefung, quiz, ergebnis, info }[a] || start)();
  const tab = a === 'quiz' || a === 'ergebnis' ? (S.sitzung && S.sitzung.art === 'pruefung' ? 'pruefung' : 'ueben') : a === 'bereich' ? 'lernen' : a;
  document.body.classList.toggle('fokus', a === 'quiz' && !!laufend());
  document.querySelectorAll('nav a').forEach(l => l.hash === '#/' + tab ? l.setAttribute('aria-current', 'page') : l.removeAttribute('aria-current'));
  scrollTo(0, 0); app.focus({ preventScroll: true });
}
addEventListener('hashchange', zeige); zeige();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
