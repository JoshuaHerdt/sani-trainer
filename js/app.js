const app = document.getElementById('app');
const KAP = Object.fromEntries(KAPITEL.map(k => [k.id, k])), QID = Object.fromEntries(FRAGEN.map(q => [q.id, q]));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------- Speicher (nur auf diesem Gerät) ---------- */
const LEER = () => ({ stat: {}, merk: [], gelesen: [], pruef: [], sitzung: null, faelle: {}, fall: null });
let S = LEER();
try { S = Object.assign(S, JSON.parse(localStorage.getItem('sani-trainer') || '{}')); } catch (e) { /* defekter Stand: neu beginnen */ }
if (S.sitzung && !S.sitzung.ids.every(i => QID[i])) S.sitzung = null;
const sichern = () => { try { localStorage.setItem('sani-trainer', JSON.stringify(S)); } catch (e) { /* privater Modus */ } };
const merke = (q, ok) => { const s = S.stat[q.id] = S.stat[q.id] || { r: 0, f: 0, serie: 0 }; ok ? (s.r++, s.serie++) : (s.f++, s.serie = 0); };
const standVon = liste => { let sicher = 0, fehler = 0; liste.forEach(q => { const s = S.stat[q.id]; if (s) s.serie >= 2 ? sicher++ : s.serie === 0 && fehler++; }); return { sicher, fehler, n: liste.length }; };
const fragenVon = k => FRAGEN.filter(q => q.k === k);
const fehlerFragen = () => FRAGEN.filter(q => S.stat[q.id] && S.stat[q.id].serie === 0);
const balken = s => `<div class="balken" aria-hidden="true"><i style="width:${s.sicher / s.n * 100}%"></i><i style="width:${s.fehler / s.n * 100}%"></i></div>`;

/* ---------- Start ---------- */
function start() {
  const s = standVon(FRAGEN), l = S.sitzung && !S.sitzung.ende ? S.sitzung : null;
  app.innerHTML = `<div class="start"><div><h1>Sicher durch die Sanitätshelfer-Prüfung</h1>
    <p class="leise">Kapitel lesen, Fragen üben, Prüfung simulieren. Dein Lernstand bleibt auf diesem Gerät.</p>
    <a class="kn" href="${l ? '#/quiz' : '#/lernen'}">${l ? (l.art === 'pruefung' ? 'Prüfung fortsetzen' : 'Übung fortsetzen') : 'Mit dem Lernen beginnen'}</a></div>
    <section class="stand" aria-label="Lernstand"><b class="zahl">${s.sicher} / ${s.n}</b>Fragen sitzen sicher${balken(s)}
    <span class="klein leise">Sicher heißt: zweimal in Folge richtig. ${s.fehler ? `Zuletzt falsch: ${s.fehler}.` : ''}</span></section></div>
    <div class="modi">
    <a href="#/lernen"><strong>Lernen</strong><span>${KAPITEL.length} Kapitel, einfach erklärt. ${S.gelesen.length} gelesen.</span><em aria-hidden="true">›</em></a>
    <a href="#/ueben"><strong>Üben</strong><span>30 Fragen mit sofortiger Auflösung und Erklärung.</span><em aria-hidden="true">›</em></a>
    <a href="#/faelle"><strong>Fallbeispiele</strong><span>${FAELLE.length} Einsätze, in denen du Schritt für Schritt entscheidest.</span><em aria-hidden="true">›</em></a>
    <a href="#/pruefung"><strong>Prüfung</strong><span>30 Fragen, 45 Minuten, Fehlerpunkte wie beim Führerschein.</span><em aria-hidden="true">›</em></a></div>
    <p class="klein leise" style="margin-top:2rem">Zum Lernen für Kurs und Prüfung. Die App ersetzt keine Ausbildung. Im Notfall 112 wählen. <a href="#/info">Quellen und Lernstand verwalten</a></p>`;
}

/* ---------- Lernen ---------- */
function lernen() {
  app.innerHTML = `<h1>Lernen</h1><p class="leise">Arbeite dich von oben nach unten durch. Die Kapitel bauen aufeinander auf.</p>` + GRUPPEN.map(g => `<section class="gruppe"><h2>${g.t}</h2><p class="leise">${g.d}</p><ul class="kap">${KAPITEL.filter(k => k.g === g.id).map(k => {
    const s = standVon(fragenVon(k.id));
    return `<li><a href="#/lernen/${k.id}"><span><b>${k.t}</b><small>${k.kurz}</small></span><span class="mini">${balken(s)}${S.gelesen.includes(k.id) ? 'gelesen' : 'neu'}, ${s.sicher}/${s.n}</span></a></li>`;
  }).join('')}</ul></section>`).join('');
}
const liste = (t, l) => l ? `<div><h3>${t}</h3><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></div>` : '';
const tabelle = t => t ? `<div class="tab"><table><thead><tr>${t.kopf.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${t.zeilen.map(z => `<tr>${z.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
const box = (t, x, c = '') => x ? `<div class="box ${c}"><b>${t}</b>${x}</div>` : '';
const fuelle = h => (h || '').replace(/\{\{foto:([\w-]+)\}\}/g, (_, n) => foto(n) + quelleHtml(FOTOS[n])).replace(/\{\{([\w:-]+)\}\}/g, (_, n) => `<div class="bildfeld">${media(n)}</div>`);

function lektion(id) {
  const k = KAP[id]; if (!k) return lernen();
  const i = KAPITEL.indexOf(k), vor = KAPITEL[i - 1], nach = KAPITEL[i + 1];
  if (!S.gelesen.includes(id)) { S.gelesen.push(id); sichern(); }
  app.innerHTML = `<article class="lektion"><p class="klein"><a href="#/lernen">Alle Kapitel</a></p><h1>${k.t}</h1><p class="kurz">${k.kurz}</p>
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
function ueben() {
  const f = fehlerFragen(), m = FRAGEN.filter(q => S.merk.includes(q.id));
  app.innerHTML = `<h1>Üben</h1><p class="leise">Nach jeder Frage siehst du sofort die Lösung mit Erklärung. Fragen, die du zuletzt falsch hattest, kommen zuerst wieder.</p>${offen()}
    <div class="reihe"><button class="kn" id="u30">30 Fragen starten</button><button class="kn z" id="uf" ${f.length ? '' : 'disabled'}>Meine Fehler (${f.length})</button><button class="kn z" id="um" ${m.length ? '' : 'disabled'}>Markierte (${m.length})</button><button class="kn z" id="ub">Nur Bild, Video und Ton (${FRAGEN.filter(q => q.m).length})</button></div>
    <p style="margin-top:1.4rem"><a href="#/faelle">Fallbeispiele: Einsätze Schritt für Schritt entscheiden</a></p>
    <h2 style="margin-top:2.2rem">Themen auswählen</h2><p class="leise">Ohne Auswahl kommen Fragen aus allen Themen.</p>
    <ul class="wahl">${KAPITEL.map(k => `<li><label><input type="checkbox" value="${k.id}"><span>${k.t} <span class="leise klein">(${fragenVon(k.id).length})</span></span></label></li>`).join('')}</ul>`;
  const wahl = () => [...app.querySelectorAll('.wahl input:checked')].map(x => x.value), knopf = document.getElementById('u30');
  const pool = () => { const w = wahl(); return w.length ? FRAGEN.filter(q => w.includes(q.k)) : FRAGEN; };
  app.querySelector('.wahl').onchange = () => knopf.textContent = `${Math.min(30, pool().length)} Fragen starten`;
  knopf.onclick = () => beginne('uebung', waehleUebung(pool(), S.stat));
  document.getElementById('uf').onclick = () => beginne('uebung', mische(fehlerFragen()).slice(0, 30));
  document.getElementById('ub').onclick = () => beginne('uebung', waehleUebung(pool().filter(q => q.m), S.stat));
  document.getElementById('um').onclick = () => beginne('uebung', mische(m).slice(0, 30));
}

/* ---------- Prüfung ---------- */
function pruefung() {
  app.innerHTML = `<h1>Prüfung</h1>${offen()}<p>Du bekommst ${REGELN.anzahl} Fragen aus allen Kapiteln und hast ${REGELN.minuten} Minuten Zeit. Die Auflösung siehst du erst nach der Abgabe.</p>
    <ul><li>Jede Frage zählt 2 bis 5 Fehlerpunkte, je nach Bedeutung.</li><li>Eine Frage ist nur richtig, wenn <b>alle</b> richtigen Antworten angekreuzt sind und keine falsche.</li><li>Bestanden hast du mit höchstens ${REGELN.maxFehler} Fehlerpunkten.</li><li>Ausnahme: Zwei falsche Fragen mit je 5 Punkten bedeuten nicht bestanden.</li></ul>
    <button class="kn" id="ps">Prüfung starten</button>
    <p class="klein leise" style="margin-top:1rem">Die Bewertung ist der Führerscheinprüfung nachgebaut. Deine echte Prüfung kann andere Regeln haben.</p>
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
  S.sitzung = { art, ids: fragen.map(q => q.id), folge: fragen.map(q => folgeFuer(q)), antw: {}, geprueft: {}, i: 0, bis: art === 'pruefung' ? Date.now() + REGELN.minuten * 60000 : null, ende: null };
  sichern(); location.hash === '#/quiz' ? zeige() : location.hash = '#/quiz';
}
let uhr;
const restzeit = () => Math.max(0, S.sitzung.bis - Date.now());
const mmss = ms => { const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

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
  app.innerHTML = `<div class="qk"><span><b>Frage ${z.i + 1}</b> von ${n}</span><span class="leise">${q.p} Punkte</span>${z.bis && !nurSehen ? `<span class="uhr" role="timer" id="uhr">${mmss(restzeit())}</span>` : `<span class="leise klein">${KAP[q.k].t}</span>`}</div>
    <section class="frage"><div class="inhalt ${q.m ? 'mitbild' : ''}"><div><h1 id="ft">${esc(q.f)}</h1><p class="klein leise">${zahl ? 'Gib eine Zahl ein.' : 'Es können mehrere Antworten richtig sein.'}</p>
    <fieldset class="antw ${auf ? 'fertig' : ''}" aria-labelledby="ft">${antw}</fieldset></div>${q.m ? `<div class="med">${media(q.m)}</div>` : ''}</div>
    <div aria-live="polite">${auf ? `<div class="erkl ${ok ? '' : 'f'}"><strong>${ok ? 'Richtig' : `Leider falsch, ${q.p} Fehlerpunkte`}</strong>${zahl && !ok ? `<p>Richtig ist: <b>${q.a.zahl} ${q.a.einheit}</b></p>` : ''}<p>${esc(q.e)}</p><a href="#/lernen/${q.k}">Im Kapitel nachlesen</a></div>` : ''}</div></section>
    <div class="fuss"><button class="kn z" id="zur" ${z.i ? '' : 'disabled'}>Zurück</button><button class="kn z" id="mk" aria-pressed="${gemerkt}">${gemerkt ? 'Markierung entfernen' : 'Markieren'}</button>
    ${z.art === 'uebung' && !auf ? '<button class="kn" id="pr" disabled>Antwort prüfen</button>' : (nurSehen || alleFertig) && letzte ? `<button class="kn" id="erg">Zum Ergebnis</button>` : `<button class="kn" id="we" ${letzte ? 'disabled' : ''}>Weiter</button>`}</div>
    <div class="raster" role="group" aria-label="Fragenübersicht">${z.ids.map((id, i) => { const fertig = nurSehen || z.geprueft[i], r = fertig && istRichtig(QID[id], z.antw[i]);
      const c = fertig ? (r ? 'ok' : 'nein') : beantwortet(z.antw[i]) ? 'be' : '', wort = fertig ? (r ? 'richtig' : 'falsch') : c ? 'beantwortet' : 'offen', g = S.merk.includes(id);
      return `<button data-i="${i}" class="${c} ${g ? 'ma' : ''}" ${i === z.i ? 'aria-current="true"' : ''} aria-label="Frage ${i + 1}, ${wort}${g ? ', markiert' : ''}">${i + 1}</button>`; }).join('')}</div>
    ${nurSehen ? '<p><a href="#/ergebnis">Zurück zum Ergebnis</a></p>' : `<button class="kn ${z.art === 'pruefung' ? '' : 'z'}" id="ab">${z.art === 'pruefung' ? 'Prüfung abgeben' : 'Übung beenden'}</button>`}`;
  const $ = id => document.getElementById(id), geh = i => { z.i = i; sichern(); quiz(true); scrollTo(0, 0); };
  const eingabe = () => { z.antw[z.i] = zahl ? $('zf').value : [...app.querySelectorAll('[data-o]:checked')].map(x => +x.dataset.o); sichern();
    if ($('pr')) $('pr').disabled = !beantwortet(z.antw[z.i]);
    if (!auf) app.querySelector(`.raster [data-i="${z.i}"]`).classList.toggle('be', beantwortet(z.antw[z.i])); };
  app.querySelector('.antw').oninput = eingabe;
  if ($('pr')) { $('pr').disabled = !beantwortet(a); $('pr').onclick = () => { z.geprueft[z.i] = true; merke(q, istRichtig(q, z.antw[z.i])); sichern(); quiz(); ($('we') && !$('we').disabled ? $('we') : $('erg') || $('ab')).focus({ preventScroll: true }); app.querySelector('.erkl').scrollIntoView({ block: 'nearest' }); }; }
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
    Object.assign(z, { ids: idx.map(i => z.ids[i]), folge: idx.map(i => z.folge[i]), antw: nimm(z.antw), geprueft: nimm(z.geprueft) });
  }
  z.ende = Date.now(); z.i = 0;
  if (z.art === 'pruefung') { z.ids.forEach((id, i) => merke(QID[id], istRichtig(QID[id], z.antw[i]))); const e = werteAus(z.ids.map(i => QID[i]), z.antw); S.pruef.push({ t: z.ende, punkte: e.punkte, ok: e.bestanden }); }
  sichern(); location.hash = '#/ergebnis';
}
function ergebnis() {
  const z = S.sitzung; if (!z || !z.ende) return start();
  const fr = z.ids.map(i => QID[i]), e = werteAus(fr, z.antw), pr = z.art === 'pruefung', gut = fr.length - e.falsch;
  app.innerHTML = `<div class="erg ${pr && !e.bestanden ? 'f' : ''}"><h1>${pr ? (e.bestanden ? 'Bestanden' : 'Nicht bestanden') : 'Übung beendet'}</h1><b>${pr ? e.punkte : `${gut} / ${fr.length}`}</b>${pr ? `Fehlerpunkte, erlaubt sind ${REGELN.maxFehler}. ${gut} von ${fr.length} Fragen richtig.` : 'Fragen richtig'}
    ${pr && !e.bestanden && e.punkte === 10 ? '<p>Zwei falsche Fragen mit je 5 Punkten führen zum Nichtbestehen.</p>' : ''}</div>
    ${e.falsch ? `<h2>Das solltest du wiederholen</h2><ul class="kap">${fr.map((q, i) => istRichtig(q, z.antw[i]) ? '' : `<li><a href="#/quiz" data-i="${i}"><span><b>${esc(q.f)}</b><small>${KAP[q.k].t}</small></span><span class="mini">${q.p} Punkte</span></a></li>`).join('')}</ul>` : '<p>Alles richtig.</p>'}
    <div class="reihe" style="margin-top:1.5rem"><a class="kn" href="${pr ? '#/pruefung' : '#/ueben'}">${pr ? 'Neue Prüfung' : 'Weiter üben'}</a><a class="kn z" href="#/quiz" data-i="0">Alle Fragen ansehen</a></div>`;
  app.querySelectorAll('[data-i]').forEach(l => l.addEventListener('click', () => { z.i = +l.dataset.i; sichern(); }));
}

/* ---------- Fallbeispiele ---------- */
const FALL = Object.fromEntries(FAELLE.map(f => [f.id, f]));
const fallRichtig = z => z.wahl.filter((o, i) => FALL[z.id].schritte[i].a[o][0]).length;
function fallListe() {
  const l = S.fall && FALL[S.fall.id] && !S.fall.ende ? S.fall : null;
  app.innerHTML = `<h1>Fallbeispiele</h1><p class="leise">Du bist als Sanitätshelfer im Einsatz. Jede Entscheidung hat Folgen für deinen Patienten.</p>
    ${l ? `<div class="box gelb"><b>Einsatz läuft: ${FALL[l.id].t}</b><p>Schritt ${l.i + 1} von ${FALL[l.id].schritte.length}</p><a class="kn z" href="#/faelle/${l.id}">Fortsetzen</a></div>` : ''}
    <ul class="kap">${FAELLE.map(f => { const b = S.faelle[f.id]; return `<li><a href="#/faelle/${f.id}"><span><b>${f.t}</b><small>${f.meldung}</small></span><span class="mini">${b === undefined ? 'neu' : `Bestes Ergebnis ${b}/${f.schritte.length}`}</span></a></li>`; }).join('')}</ul>`;
}
function fallStart(id) { S.fall = { id, i: 0, wahl: [], folge: FALL[id].schritte.map(s => mische(s.a.map((_, i) => i))), ende: false }; sichern(); fallZeige(); scrollTo(0, 0); }
function fall(id) {
  if (!FALL[id]) return fallListe();
  if (S.fall && S.fall.id === id) return fallZeige();
  const f = FALL[id];
  app.innerHTML = `<article class="lektion"><p class="klein"><a href="#/faelle">Alle Fallbeispiele</a></p><h1>${f.t}</h1><div class="box gelb"><b>Einsatzmeldung</b>${f.meldung}</div>
    <p>Der Einsatz hat ${f.schritte.length} Entscheidungen. Du wählst jeweils eine Möglichkeit und siehst sofort, was passiert. Zurücknehmen geht nicht.</p><button class="kn" id="fs">Einsatz starten</button></article>`;
  document.getElementById('fs').onclick = () => { if (!S.fall || S.fall.ende || !S.fall.wahl.length || confirm(`Der laufende Einsatz „${FALL[S.fall.id].t}“ wird verworfen. Neu beginnen?`)) { fallStart(id); app.focus({ preventScroll: true }); } };
}
function fallZeige() {
  const z = S.fall, f = FALL[z.id]; if (z.ende) return fallEnde();
  const s = f.schritte[z.i], w = z.wahl[z.i], fertig = w !== undefined, o = fertig ? s.a[w] : null, bild = (o && o[3]) || s.m, letzter = z.i === f.schritte.length - 1;
  app.innerHTML = `<div class="qk"><span><b>${f.t}</b></span><span class="leise">Schritt ${z.i + 1} von ${f.schritte.length}</span></div>
    <div class="spur" aria-hidden="true">${f.schritte.map((x, i) => `<i class="${z.wahl[i] === undefined ? (i === z.i ? 'jetzt' : '') : x.a[z.wahl[i]][0] ? 'ok' : 'nein'}"></i>`).join('')}</div>
    <section class="frage"><div class="inhalt ${bild ? 'mitbild' : ''}"><div><p class="lage">${s.lage}</p><h1 id="ft">${s.f}</h1>
    <div class="wege ${fertig ? 'fertig' : ''}" role="group" aria-labelledby="ft">${z.folge[z.i].map(k => { const a = s.a[k], c = !fertig ? '' : a[0] ? 'ri' : k === w ? 'fa' : '', u = !fertig ? '' : k === w ? (a[0] ? 'Deine Wahl, richtig' : 'Deine Wahl, falsch') : a[0] ? 'Richtig wäre gewesen' : '';
      return `<button data-k="${k}" class="${c}" ${fertig ? 'disabled' : ''}>${a[1]}${u ? `<span class="urt">${u}</span>` : ''}</button>`; }).join('')}</div></div>
    ${bild ? `<div class="med">${o && o[3] ? '<p class="neu">Neue Werte</p>' : ''}${media(bild)}</div>` : ''}</div>
    <div aria-live="polite">${fertig ? `<div class="erkl ${o[0] ? '' : 'f'}"><strong>${o[0] ? 'Gute Entscheidung' : 'Keine gute Entscheidung'}</strong><p>${o[2]}</p><p>${s.e}</p></div>` : ''}</div></section>
    <div class="fuss"><a class="kn z" href="#/faelle">Pause</a>${fertig ? `<button class="kn" id="we">${letzter ? 'Zur Nachbesprechung' : 'Weiter im Einsatz'}</button>` : ''}</div>`;
  app.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { z.wahl[z.i] = +b.dataset.k; sichern(); fallZeige(); const n = document.getElementById('we'); n.focus({ preventScroll: true }); app.querySelector('.erkl').scrollIntoView({ block: 'nearest' }); });
  if (fertig) document.getElementById('we').onclick = () => { if (letzter) { z.ende = true; S.faelle[z.id] = Math.max(S.faelle[z.id] || 0, fallRichtig(z)); } else z.i++; sichern(); fallZeige(); scrollTo(0, 0); app.focus({ preventScroll: true }); };
}
function fallEnde() {
  const z = S.fall, f = FALL[z.id], r = fallRichtig(z), n = f.schritte.length;
  app.innerHTML = `<div class="erg ${r < n - 2 ? 'f' : ''}"><h1>Nachbesprechung</h1><b>${r} / ${n}</b>richtige Entscheidungen<p>${r === n ? 'Fehlerfrei. Dein Patient war in guten Händen.' : r >= n - 2 ? 'Gut gelöst. Sieh dir die Fehler noch einmal an.' : 'Lies das Kapitel noch einmal und versuche den Einsatz erneut.'}</p></div>
    <h2>${f.t}: der richtige Ablauf</h2><ol class="ablauf">${f.schritte.map((s, i) => { const o = s.a[z.wahl[i]]; return `<li class="${o[0] ? '' : 'falsch'}"><span><b>${s.a.find(a => a[0])[1]}</b>${o[0] ? '' : `<br><span class="falschtext">Du hattest gewählt: ${o[1]}</span>`}<br><span class="leise">${s.e}</span></span></li>`; }).join('')}</ol>
    <div class="reihe"><button class="kn" id="nochmal">Einsatz wiederholen</button><a class="kn z" href="#/faelle">Anderer Einsatz</a><a class="kn z" href="#/lernen/${f.k}">Kapitel lesen</a></div>`;
  document.getElementById('nochmal').onclick = () => { fallStart(z.id); app.focus({ preventScroll: true }); };
}

/* ---------- Info ---------- */
function info() {
  const bilder = [...Object.values(FOTOS), ...Object.values(VIDEOS), ...Object.values(TOENE)];
  app.innerHTML = `<article class="lektion"><h1>Quellen und Lernstand</h1><h2>Inhalte</h2><p>Die Lerntexte und Fragen sind eigene Formulierungen auf Grundlage des Kursskripts „Ausbildung zum Sanitätshelfer“ (ADAC gelbhilft GmbH, Version 2, 2022). Die App ist kein Angebot des Herausgebers. Wo Inhalte ergänzt sind oder abweichen, steht es im Kapitel.</p>
    <h2>Bilder, Videos und Töne</h2><p>Zeichnungen und Animationen sind eigens für die App erstellt. Fotos, Videos und Tonaufnahmen stammen von Wikimedia Commons:</p><ul>${bilder.map(b => `<li><a href="${b.u}" target="_blank" rel="noopener">${b.c}</a></li>`).join('')}</ul>
    <h2>Lernstand</h2><p>Der Lernstand liegt nur in diesem Browser. Zurücksetzen löscht Antworten, Markierungen und Prüfungen endgültig.</p><button class="kn rot" id="rs">Lernstand zurücksetzen</button></article>`;
  document.getElementById('rs').onclick = () => { if (confirm('Gesamten Lernstand endgültig löschen?')) { S = LEER(); sichern(); location.hash = '#/'; } };
}

/* ---------- Navigation ---------- */
function zeige() {
  clearInterval(uhr);
  const [, a = '', b] = location.hash.split('/');
  ({ '': start, lernen: () => b ? lektion(b) : lernen(), ueben, faelle: () => b ? fall(b) : fallListe(), pruefung, quiz, ergebnis, info }[a] || start)();
  const bereich = a === 'quiz' || a === 'ergebnis' ? (S.sitzung && S.sitzung.art === 'pruefung' ? 'pruefung' : 'ueben') : a === 'faelle' ? 'ueben' : a;
  document.querySelectorAll('nav a').forEach(l => l.hash === '#/' + bereich ? l.setAttribute('aria-current', 'page') : l.removeAttribute('aria-current'));
  scrollTo(0, 0); app.focus({ preventScroll: true });
}
addEventListener('hashchange', zeige); zeige();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
