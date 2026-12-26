const app = document.getElementById('app'), $ = id => document.getElementById(id);
const KAP = Object.fromEntries(KAPITEL.map(k => [k.id, k])), QID = Object.fromEntries(FRAGEN.map(q => [q.id, q])), GRP = Object.fromEntries(GRUPPEN.map(g => [g.id, g])), FALL = Object.fromEntries(FAELLE.map(f => [f.id, f]));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const mz = (n, e, m) => `${n} ${n === 1 ? e : m}`;
const ICON = { haken: 'M5 12.5l4.5 4.5L19 7.5', zu: 'M6 6l12 12M18 6L6 18', pfeil: 'M9 5l7 7-7 7', zurueck: 'M15 5l-7 7 7 7', fahne: 'M6 21V4h11l-2.5 4L17 12H6' };
const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;
const motiv = (n, w = 512, h = 512) => `<img class="motiv" src="media/3d/${n}.webp" width="${w}" height="${h}" alt="">`;

/* ---------- Speicher (nur auf diesem Gerät) ---------- */
const SP = 'sani-trainer', LEER = () => ({ v: 5, stat: {}, merk: [], gelesen: [], pruef: [], faelle: {}, fall: null, sitzung: null, punkte: 0, ziel: null, terminAus: false, plan: null, tage: {}, runde: 20 });
/* Ältere Stände behalten Antworten, Punkte, Markierungen, Kapitel und Prüfungen. Nur eine laufende Runde entfällt. */
function lade(alt) {
  const n = Object.assign(LEER(), alt); if (alt.v !== 5) { if (alt.punkte === undefined) n.punkte = uebernimm(n.stat, FRAGEN); n.sitzung = null; n.v = 5; }
  if (n.sitzung && !n.sitzung.ids.every(i => QID[i])) n.sitzung = null; if (n.fall && !FALL[n.fall.id]) n.fall = null; n.gelesen = n.gelesen.filter(k => KAP[k]); return n;
}
let S = LEER(); try { const a = JSON.parse(localStorage.getItem(SP) || 'null'); if (a) S = lade(a); } catch (e) { /* defekter Stand: neu beginnen */ }
const sichern = () => { try { localStorage.setItem(SP, JSON.stringify(S)); } catch (e) { /* privater Modus */ } };
const merke = (q, ok, nach) => { const e = werte(S.stat, q, ok, Date.now(), { nach, ziel: S.ziel }), h = datum(); S.punkte += e.plus; S.tage[h] = (S.tage[h] || 0) + 1; return e; };

/* ---------- Helfer für die Anzeige ---------- */
const fragenVon = k => FRAGEN.filter(q => q.k === k), kapitelVon = g => KAPITEL.filter(k => k.g === g);
const sicher = l => l.filter(q => S.stat[q.id] && S.stat[q.id].st >= SICHER).length;
const balken = (a, n) => `<span class="balken" aria-hidden="true"><i style="width:${n ? a / n * 100 : 0}%"></i></span>`;
const frist = due => { const t = Math.round((inTagen(0, due) - inTagen(0)) / 864e5); return t <= 0 ? 'heute' : t === 1 ? 'morgen' : `in ${t} Tagen`; };
const tagLang = t => new Date(t + 'T12:00').toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
function setze(html, ruhigBleiben) { app.innerHTML = html; belebe(app); if (!ruhigBleiben) { app.classList.remove('neu'); void app.offsetWidth; app.classList.add('neu'); } }
const kopf = (n, h) => `<header class="held"><div>${h}</div>${motiv(n)}</header>`;
const zeile = (o) => `<li>${o.h ? `<a href="${o.h}"` : `<button data-z="${o.id}" ${o.aus ? 'disabled' : ''}`} class="zeile">${o.vor || ''}<span><b>${o.t}</b><small>${o.d}</small></span>${o.aus ? '' : icon('pfeil')}</${o.h ? 'a' : 'button'}></li>`;

/* ---------- Heute ---------- */
function plan() { const h = datum(); if (!S.plan || S.plan.tag !== h) { S.plan = planeTag(S, { kapitel: KAPITEL, fragen: FRAGEN, einsaetze: FAELLE }); sichern(); } return S.plan; }
function planPunkte() {
  const p = plan(), l = [], w = waehleTag(FRAGEN, S.stat, S.gelesen, Date.now(), tagesMenge(S.ziel));
  if (p.wdh) { const ok = !!p.fertig.wdh || !w.length; l.push({ ok, t: 'Wiederholen', d: ok ? 'Erledigt' : mz(w.length, 'Frage ist', 'Fragen sind') + ' heute dran', min: Math.ceil(w.length * .5), geh: () => beginne('tag', w) }); }
  p.kap.forEach(id => { const ok = S.gelesen.includes(id); l.push({ ok, t: KAP[id].t, d: ok ? 'Kapitel abgeschlossen' : 'Neues Kapitel mit Kurz-Check', min: 5, geh: () => { location.hash = '#/lernen/' + id; } }); });
  if (p.extra) { const f = p.extra.art === 'fall' && FALL[p.extra.id], ok = !!p.fertig.extra || (f && S.faelle[f.id] !== undefined); l.push({ ok, t: f ? `Einsatz: ${f.t}` : 'Prüfung simulieren', d: ok ? 'Erledigt' : f ? 'Fallbeispiel Schritt für Schritt entscheiden' : `${REGELN.anzahl} Fragen in ${REGELN.minuten} Minuten`, min: f ? 5 : 20, geh: () => { location.hash = f ? '#/faelle/' + f.id : '#/pruefung'; } }); }
  return l;
}
const naechster = () => planPunkte().find(x => !x.ok), naechstesKapitel = () => KAPITEL.find(k => !S.gelesen.includes(k.id));
/* Das iPhone trägt beim Öffnen des Kalenders sofort „heute“ ein. Dort zählt der Termin erst, wenn der Kalender wieder zu ist, und „heute“ gilt als nicht gewählt. */
const IOS = !!(window.CSS && CSS.supports('-webkit-touch-callout', 'none'));
function beiDatum(el, f) {
  const h = datum(), alt = S.ziel || '';
  el[IOS ? 'onblur' : 'onchange'] = () => { const v = el.value; if (v === alt) return; if (v ? v < h || (IOS && v === h) : !alt) { if (IOS) el.value = alt; return; } f(v); };
}
function heute() {
  const l = planPunkte(), off = l.filter(x => !x.ok), neu = !S.gelesen.length && !Object.keys(S.stat).length, h = datum(), rest = S.ziel ? abstand(h, S.ziel) : null, lv = level(S.punkte), si = sicher(FRAGEN), se = serie(S.tage, h), lauf = laufend(), kn = naechstesKapitel();
  const morgen = FRAGEN.filter(q => S.stat[q.id] && S.stat[q.id].due <= inTagen(1)).length, min = off.reduce((s, x) => s + x.min, 0);
  const text = neu ? 'Jeden Tag ein kurzer Plan: ein Kapitel lesen, ein paar Fragen beantworten, Schwieriges wiederholen. Mehr brauchst du nicht.' + (rest > 0 ? ` <b>Noch ${mz(rest, 'Tag', 'Tage')} bis zur Prüfung.</b>` : '') : off.length ? `Noch ${mz(off.length, 'Aufgabe', 'Aufgaben')}, etwa ${min} Minuten.` : `${morgen ? `Morgen ${mz(morgen, 'ist Frage', 'Fragen')}`.replace(/Morgen 1 ist Frage/, 'Morgen ist 1 Frage').replace(/Morgen (\d+) Fragen/, 'Morgen sind $1 Fragen') + ' dran.' : 'Morgen geht es weiter.'} Du kannst aufhören oder freiwillig weitermachen.`;
  setze(`<section class="held ${off.length || neu ? '' : 'fertig'}"><div><p class="ober">${tagLang(h)}</p><h1>${neu ? 'Willkommen' : off.length ? 'Dein Plan für heute' : 'Für heute fertig'}</h1><p>${text}</p>
    ${lauf ? '<a class="kn gross" href="#/quiz">Runde fortsetzen</a>' : off.length ? `<button class="kn gross" id="los">${neu ? 'Erstes Kapitel starten' : 'Weiter lernen'}</button>` : `<a class="kn gross z" href="${kn ? '#/lernen/' + kn.id : '#/ueben'}">${kn ? 'Noch ein Kapitel' : 'Weiterüben'}</a>`}</div>${motiv(off.length || neu ? 'gruss' : 'jubel', 720, 878)}</section>
    ${neu ? '' : `<ol class="plan" aria-label="Plan für heute">${l.map((x, i) => `<li><button data-p="${i}" class="zeile ${x.ok ? 'ok' : x === off[0] ? 'dran' : ''}" ${x.ok ? 'disabled' : ''}><i class="kreis">${x.ok ? icon('haken') : i + 1}</i><span><b>${x.t}</b><small>${x.d}</small></span>${x.ok ? '' : icon('pfeil')}</button></li>`).join('')}</ol>`}
    ${S.ziel || S.terminAus ? '' : '<form class="termin karte"><label for="tz"><b>Wann ist deine Prüfung?</b><small>Dann verteilt der Plan die Kapitel passend auf die Tage.</small></label><div><input type="date" id="tz" required min="' + h + '"><button type="button" class="kn z" id="ta">Weiß ich noch nicht</button></div></form>'}
    ${neu ? '' : `<ul class="werte"><li><span class="ring" style="--p:${Math.round(si / FRAGEN.length * 100)}"><b>${Math.round(si / FRAGEN.length * 100)}<small>%</small></b></span><span>${si} von ${FRAGEN.length} Fragen sicher</span></li><li><b class="zahl">${se}</b><span>${se === 1 ? 'Tag' : 'Tage'} in Folge gelernt</span></li><li><a href="#/mehr"><b class="zahl">${rest === null || rest < 0 ? '–' : rest}</b><span>${rest === null || rest < 0 ? 'Prüfungstermin eintragen' : rest === 0 ? 'Heute ist Prüfung' : (rest === 1 ? 'Tag' : 'Tage') + ' bis zur Prüfung'}</span></a></li></ul>
    <p class="level"><b>Level ${lv.n}</b>${balken(lv.anteil, 1)}<small>${S.punkte} Punkte, noch ${lv.fehlt} bis Level ${lv.n + 1}</small></p>`}`);
  if ($('los')) $('los').onclick = off[0].geh;
  app.querySelectorAll('[data-p]').forEach(b => b.onclick = () => l[+b.dataset.p].geh());
  if ($('tz')) { beiDatum($('tz'), v => { neuerTermin(v); heute(); }); $('ta').onclick = () => { S.terminAus = true; sichern(); heute(); }; }
}
function neuerTermin(z) { S.ziel = z || null; const f = S.plan && S.plan.fertig; S.plan = null; if (f) plan().fertig = f; sichern(); }

/* ---------- Lernen ---------- */
function lernen(offen) {
  const k = naechstesKapitel(), akt = GRP[offen] ? offen : k && k.g;
  setze(`<h1>Lernen</h1><p class="leise">${S.gelesen.length} von ${KAPITEL.length} Kapiteln abgeschlossen. Die Themen bauen aufeinander auf.</p>
    ${GRUPPEN.map(g => { const l = kapitelVon(g.id), n = l.filter(x => S.gelesen.includes(x.id)).length;
    return `<details class="gruppe karte" name="gruppe" ${g.id === akt ? 'open' : ''}><summary>${motiv(g.id)}<span><b>${g.t}</b><small>${n === l.length ? 'Alles abgeschlossen' : `${n} von ${mz(l.length, 'Kapitel', 'Kapiteln')}`}</small>${balken(n, l.length)}</span>${icon('pfeil')}</summary>
    <ul class="zeilen">${l.map(x => { const da = S.gelesen.includes(x.id), f = fragenVon(x.id), s = sicher(f); return zeile({ h: '#/lernen/' + x.id, t: x.t, d: x === k ? 'Als Nächstes' : da ? `${s} von ${f.length} Fragen sicher` : 'Noch offen', vor: `<i class="kreis ${da ? 'ok' : x === k ? 'dran' : ''}">${da ? icon('haken') : ''}</i>` }); }).join('')}</ul></details>`; }).join('')}`);
}
const feld = (m, t = BILDTEXT[m]) => m ? `<figure class="bild"><div class="feld">${media(m)}</div>${t ? `<figcaption>${t}</figcaption>` : ''}</figure>` : '';
const tabelle = t => t ? `<div class="tab"><table><thead><tr>${t.kopf.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${t.zeilen.map(z => `<tr>${z.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
const box = (t, x, c = '') => x ? `<div class="box ${c}"><b>${t}</b>${x}</div>` : '';
const fuelle = h => (h || '').replace(/\{\{(.+?)\}\}/g, (_, n) => feld(n));
const punkte = (t, l) => l ? `<h2>${t}</h2><ul class="punkte">${l.map(x => `<li>${x}</li>`).join('')}</ul>` : '';
const decke = h => `<div class="deck"><button type="button" class="kn z klein" data-decke aria-pressed="false">Zum Abfragen abdecken</button>${h}</div>`;
function lektion(id) {
  const k = KAP[id]; if (!k) return lernen(); const i = KAPITEL.indexOf(k), vor = KAPITEL[i - 1], nach = KAPITEL[i + 1], da = S.gelesen.includes(id), f = fragenVon(id), n = Math.min(5, f.length);
  setze(`<article class="lektion"><a class="pfad" href="#/bereich/${k.g}">${icon('zurueck')}${GRP[k.g].t}</a><h1>${k.t}</h1><p class="kern">${k.kern}</p>
    ${feld(k.m, k.mt)}${k.text ? `<h2>${k.titel || 'Was passiert da?'}</h2>${k.text}` : ''}${punkte(k.zeichenTitel || 'So erkennst du es', k.zeichen)}
    ${k.tun ? `<h2>${k.tunTitel || 'Das tust du'}</h2><ol class="ablauf">${k.tun.map(([a, b], x) => `<li${k.marken ? ` data-b="${k.marken[x]}"` : ''}><span><b>${a}</b>${b ? `<br>${b}` : ''}</span></li>`).join('')}</ol>` : ''}
    ${k.geraet ? `<h2>Mit Ausrüstung</h2><dl class="geraet">${k.geraet.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : ''}
    ${box('Achtung', k.achtung, 'rot')}${k.tabelle ? (k.decke ? decke(tabelle(k.tabelle)) : tabelle(k.tabelle)) : ''}${fuelle(k.extra)}
    ${k.vokabeln ? decke(k.vokabeln.map(([t, l]) => `<h3>${t}</h3><div class="tab"><table><tbody>${l.map(z => `<tr><td>${z[0]}</td><td>${z[1]}</td></tr>`).join('')}</tbody></table></div>`).join('')) : ''}
    ${box('Merke', k.merke)}${k.hinweis ? `<details class="mehr"><summary>Gut zu wissen</summary><p>${k.hinweis}</p></details>` : ''}
    <section class="check karte">${da ? `<i class="kreis ok">${icon('haken')}</i>` : ''}<h2>${da ? 'Kapitel abgeschlossen' : 'Kurz-Check'}</h2><p>${da ? 'Du kannst die Fragen jederzeit noch einmal machen.' : `${mz(n, 'Frage', 'Fragen')} zu diesem Kapitel. Was falsch ist, kommt gleich noch einmal. Danach ist das Kapitel abgeschlossen.`}</p><button class="kn gross ${da ? 'z' : ''}" id="kc">${da ? 'Noch einmal prüfen' : 'Kurz-Check starten'}</button></section>
    <nav class="vor" aria-label="Weitere Kapitel">${vor ? `<a href="#/lernen/${vor.id}"><small>Zurück</small>${vor.t}</a>` : '<span></span>'}${nach ? `<a href="#/lernen/${nach.id}"><small>Weiter</small>${nach.t}</a>` : ''}</nav><p class="klein leise">Im Skript: Seite ${k.quelle}</p></article>`);
  $('kc').onclick = () => beginne('check', waehleCheck(f, S.stat), { kap: id });
  app.querySelectorAll('[data-decke]').forEach(b => { const d = b.parentNode; b.onclick = () => { const zu = d.classList.toggle('verdeckt'); b.setAttribute('aria-pressed', zu); b.textContent = zu ? 'Alles zeigen' : 'Zum Abfragen abdecken'; d.querySelectorAll('.auf').forEach(x => x.classList.remove('auf')); }; d.addEventListener('click', e => { const z = e.target.closest('tr'); if (z && d.classList.contains('verdeckt')) z.classList.toggle('auf'); }); });
}

/* ---------- Üben ---------- */
const laufend = () => S.sitzung && !S.sitzung.ende;
const offenBox = () => laufend() ? `<div class="box gelb"><b>${S.sitzung.art === 'pruefung' ? 'Eine Prüfung läuft noch' : 'Eine Runde läuft noch'}</b><div class="reihe"><a class="kn" href="#/quiz">Fortsetzen</a><button class="kn z" id="weg">Verwerfen</button></div></div>` : '';
const wegKnopf = f => { if ($('weg')) $('weg').onclick = () => { if (confirm('Die laufende Runde verwerfen? Schon beantwortete Fragen bleiben gezählt.')) { S.sitzung = null; sichern(); f(); } }; };
const regeln = () => `<details class="mehr"><summary>So funktioniert die Wiederholung</summary><p><b>Richtig</b> beantwortete Fragen kommen erst später wieder, mit jedem Mal nach längerer Zeit: ${TAGE.slice(1).join(', ')} Tage. <b>Falsch</b> beantwortete kommen in derselben Runde noch einmal und am nächsten Tag wieder.</p><p><b>Sicher</b> ist eine Frage, wenn du sie an ${SICHER} verschiedenen Tagen richtig hattest. Für jede richtige Antwort gibt es 2 bis 5 Punkte, je nach Bedeutung der Frage, bei vorgezogenen und wiederholten 1 Punkt.</p>${S.ziel ? '<p>Dein Prüfungstermin ist eingetragen. Fragen, die erst danach fällig wären, kommen in den letzten Tagen davor noch einmal.</p>' : ''}</details>`;
function ueben() {
  const sw = schwach(FRAGEN, S.stat), m = FRAGEN.filter(q => S.merk.includes(q.id)), je = {}; sw.forEach(q => je[q.k] = (je[q.k] || 0) + 1);
  const top = Object.keys(je).sort((x, y) => je[y] - je[x]).slice(0, 2).map(k => KAP[k].t).join(' und '), pools = { sw, m };
  setze(`<h1>Üben</h1>${offenBox()}<section class="held flach karte"><div><h2>Gemischte Runde</h2><p>Erst Schwieriges und Fälliges, dann neue Fragen.</p>
    <div class="anzahl" role="radiogroup" aria-label="Anzahl der Fragen">${[10, 20, 30].map(n => `<label><input type="radio" name="n" value="${n}" ${S.runde === n ? 'checked' : ''}><span>${n}</span></label>`).join('')}</div><button class="kn gross" id="u">Runde starten</button></div>${motiv('ueben')}</section>
    <ul class="zeilen karte">${zeile({ id: 'sw', t: 'Schwachstellen', d: sw.length ? `${mz(sw.length, 'Frage', 'Fragen')}, vor allem ${top}` : 'Zurzeit keine. Hier landet, was du falsch hattest.', aus: !sw.length })}${zeile({ h: '#/themen', t: 'Nach Thema', d: 'Kapitel oder Frageart selbst auswählen' })}${m.length ? zeile({ id: 'm', t: 'Markierte Fragen', d: mz(m.length, 'Frage', 'Fragen') }) : ''}${zeile({ h: '#/faelle', t: 'Einsätze', d: `Fallbeispiele entscheiden, ${Object.keys(S.faelle).length} von ${FAELLE.length} gespielt` })}</ul>${regeln()}`);
  app.querySelectorAll('[name=n]').forEach(x => x.onchange = () => { S.runde = +x.value; sichern(); });
  $('u').onclick = () => beginne('uebung', waehleUebung(FRAGEN, S.stat, S.runde, Date.now(), S.gelesen)); wegKnopf(ueben);
  app.querySelectorAll('[data-z]').forEach(x => x.onclick = () => beginne('uebung', waehleUebung(pools[x.dataset.z], S.stat, S.runde, Date.now(), S.gelesen)));
}
const ARTEN = { '#bild': ['Mit Bild, Video oder Ton', q => q.m], '#folge': ['Abläufe ordnen', q => q.a.folge] };
function themen() {
  setze(`<a class="pfad" href="#/ueben">${icon('zurueck')}Üben</a><h1>Nach Thema üben</h1>${GRUPPEN.map(g => `<fieldset class="themen karte"><legend>${g.t}</legend>${kapitelVon(g.id).map(k => `<label><input type="checkbox" value="${k.id}"><span>${k.t}</span><small>${mz(fragenVon(k.id).length, 'Frage', 'Fragen')}</small></label>`).join('')}</fieldset>`).join('')}<fieldset class="themen karte"><legend>Besondere Fragen</legend>${Object.entries(ARTEN).map(([a, [t, f]]) => `<label><input type="checkbox" value="${a}"><span>${t}</span><small>${FRAGEN.filter(f).length} Fragen</small></label>`).join('')}</fieldset><div class="fuss"><button class="kn gross" id="tk" disabled>Kapitel auswählen</button></div>`);
  const pool = () => { const w = [...app.querySelectorAll('.themen input:checked')].map(x => x.value); return FRAGEN.filter(q => w.includes(q.k) || w.some(x => ARTEN[x] && ARTEN[x][1](q))); };
  app.onchange = () => { if (!$('tk')) return; const n = Math.min(S.runde, pool().length); $('tk').disabled = !n; $('tk').textContent = n ? `${mz(n, 'Frage', 'Fragen')} starten` : 'Kapitel auswählen'; };
  $('tk').onclick = () => beginne('uebung', waehleUebung(pool(), S.stat, S.runde));
}

/* ---------- Prüfung ---------- */
function pruefung() {
  const l = S.pruef.slice(-12), ok = S.pruef.filter(p => p.ok).length;
  setze(`${kopf('pruefung', `<h1>Prüfung</h1><p>${REGELN.anzahl} Fragen aus allen Kapiteln, ${REGELN.minuten} Minuten. Die Auflösung kommt erst am Ende.</p>${laufend() ? '' : '<button class="kn gross" id="ps">Prüfung starten</button>'}`)}${offenBox()}
    ${l.length ? `<section class="karte"><h2>Deine Prüfungen</h2><p class="leise">${ok} von ${S.pruef.length} bestanden. Unter der Linie ist bestanden.</p><div class="verlauf" role="img" aria-label="Fehlerpunkte der letzten Prüfungen: ${l.map(p => p.punkte).join(', ')}"><span class="grenze">${REGELN.maxFehler} Fehlerpunkte</span>${l.map(p => `<i class="${p.ok ? 'ok' : 'nein'}" style="height:${Math.max(3, Math.min(100, p.punkte / 40 * 100))}%"><b>${p.punkte}</b></i>`).join('')}</div></section>` : ''}
    <details class="mehr" ${l.length ? '' : 'open'}><summary>So wird bewertet</summary><ul><li>Jede Frage zählt 2 bis 5 Fehlerpunkte, je nach Bedeutung.</li><li>Richtig ist sie nur, wenn <b>alle</b> richtigen Antworten angekreuzt sind und keine falsche.</li><li>Bestanden hast du mit höchstens ${REGELN.maxFehler} Fehlerpunkten. Ausnahme: Zwei falsche Fragen mit je 5 Punkten bedeuten nicht bestanden.</li></ul><p class="klein leise">Die Bewertung ist der Führerscheinprüfung nachgebaut. Deine echte Prüfung kann andere Regeln haben.</p></details>`);
  if ($('ps')) $('ps').onclick = () => beginne('pruefung', waehlePruefung(FRAGEN)); wegKnopf(pruefung);
}

/* ---------- Fragenrunde ---------- */
/* Antworten mischen, außer bei "Bild A, Bild B ...": dort alphabetisch. Abläufe nie in der richtigen Reihenfolge zeigen. */
function folgeFuer(q) {
  if (q.a.folge) { const i = q.a.folge.map((_, x) => x); let m; do m = mische(i); while (m.every((x, k) => x === k)); return m; }
  if (!Array.isArray(q.a)) return []; const i = q.a.map((_, x) => x);
  return q.a.some(x => /^.Bild [A-D]$/.test(x)) ? i.sort((a, b) => q.a[a].slice(1).localeCompare(q.a[b].slice(1), 'de')) : mische(i);
}
function beginne(art, fragen, mit = {}) {
  if (!fragen.length) return;
  if (laufend() && Object.keys(S.sitzung.antw).length && !confirm('Die laufende Runde wird verworfen. Neu beginnen?')) return;
  S.sitzung = { art, ...mit, n0: fragen.length, ids: fragen.map(q => q.id), folge: fragen.map(folgeFuer), antw: {}, geprueft: {}, lohn: {}, i: 0, bis: art === 'pruefung' ? Date.now() + REGELN.minuten * 60000 : null, ende: null };
  sichern(); location.hash === '#/quiz' ? zeige() : location.hash = '#/quiz';
}
let uhr; const restzeit = () => Math.max(0, S.sitzung.bis - Date.now()), mmss = ms => { const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const zu = h => `<a class="ib" href="${h}" aria-label="Unterbrechen, dein Stand bleibt gespeichert">${icon('zu')}</a>`;
const loesung = q => q.a.zahl !== undefined ? `${q.a.zahl} ${q.a.einheit}` : q.a.folge ? q.a.folge.map((x, i) => `${i + 1}. ${esc(x)}`).join('<br>') : q.a.filter(x => x[0] === '+').map(x => esc(x.slice(1))).join('<br>');
const gewaehlt = (q, a) => !beantwortet(a) ? 'keine Antwort' : q.a.zahl !== undefined ? `${esc(a)} ${q.a.einheit}` : q.a.folge ? a.map((x, i) => `${i + 1}. ${esc(q.a.folge[x])}`).join('<br>') : a.map(o => esc(q.a[o].slice(1))).join('<br>');
function antwortHtml(q, z, auf) {
  const a = z.antw[z.i], folge = z.folge[z.i];
  if (q.a.zahl !== undefined) return `<div class="zahlf"><label for="zf">Antwort</label><input id="zf" inputmode="decimal" autocomplete="off" value="${esc(a ?? '')}" ${auf ? 'disabled' : ''}><span>${q.a.einheit}</span></div>`;
  if (q.a.folge) return auf ? `<ol class="ord fertig">${q.a.folge.map((x, i) => `<li class="${a[i] === i ? 'ri' : 'fa'}"><i class="kreis">${i + 1}</i><span>${esc(x)}${a[i] === i ? '' : `<small>Bei dir an Stelle ${a.indexOf(i) + 1}</small>`}</span></li>`).join('')}</ol>` : `<div class="ord">${folge.map(o => { const p = (a || []).indexOf(o); return `<button type="button" data-f="${o}" aria-pressed="${p >= 0}"><i class="kreis ${p >= 0 ? 'dran' : ''}">${p >= 0 ? p + 1 : ''}</i><span>${esc(q.a.folge[o])}</span></button>`; }).join('')}</div>`;
  const bilder = q.m && q.m.startsWith('posen:') ? q.m.slice(6).split(',') : null;
  return `<fieldset class="antw ${auf ? 'fertig' : ''} ${bilder ? 'bilder' : ''}" aria-labelledby="ft">${folge.map(o => { const w = (a || []).includes(o), r = q.a[o][0] === '+', t = q.a[o].slice(1), u = !auf ? '' : r ? (w ? 'Richtig' : 'Hätte dazugehört') : w ? 'Falsch' : '', g = auf && w && !r && q.w && q.w[o];
    return `<label class="${auf ? (r ? 'ri' : w ? 'fa' : 'aus') : ''}">${bilder ? bild3d(bilder['ABCD'.indexOf(t.slice(-1))], POSE_ALT) : ''}<input type="checkbox" data-o="${o}" ${w ? 'checked' : ''} ${auf ? 'disabled' : ''}><span class="txt">${esc(t)}${u ? `<span class="urt">${u}</span>` : ''}${g ? `<span class="grund">${esc(g)}</span>` : ''}</span></label>`; }).join('')}</fieldset>`;
}
function quiz(neu) {
  clearInterval(uhr); const z = S.sitzung; if (!z) return ueben(); if (z.ende) return ergebnis(); const pr = z.art === 'pruefung'; if (pr && !restzeit()) return beende();
  const i = z.i, q = QID[z.ids[i]], auf = !!z.geprueft[i], ok = auf && istRichtig(q, z.antw[i]), n = z.ids.length, letzte = i === n - 1, nach = i >= z.n0, gemerkt = S.merk.includes(q.id), k = KAP[q.k], lohn = z.lohn[i];
  const gel = new Set(z.ids.filter((id, x) => z.geprueft[x] && istRichtig(QID[id], z.antw[x]))).size, da = z.ids.filter((id, x) => beantwortet(z.antw[x], QID[id])).length, kommtNoch = auf && !ok && z.ids.indexOf(q.id, i + 1) > 0;
  setze(`<div class="qk">${zu(pr ? '#/pruefung' : z.art === 'uebung' ? '#/ueben' : '#/')}${balken(pr ? i + 1 : gel, pr ? n : z.n0)}${pr ? `<span>${i + 1}/${n}</span><span class="uhr" role="timer" id="uhr">${mmss(restzeit())}</span>` : `<span>${letzte ? 'Letzte Frage' : `Noch ${n - i}`}</span>`}</div>
    <section class="frage"><div class="fk"><span class="chip">${k.t}</span>${nach ? '<span class="chip gelb">Noch einmal</span>' : pr ? `<span class="chip">${q.p} Fehlerpunkte</span>` : ''}<button class="ib" id="mk" aria-label="Frage markieren" aria-pressed="${gemerkt}">${icon('fahne')}</button></div>
    <h1 id="ft">${esc(q.f)}</h1><p class="tipp">${q.a.zahl !== undefined ? 'Gib eine Zahl ein.' : q.a.folge ? 'Tippe die Schritte in der richtigen Reihenfolge an.' : 'Es können mehrere Antworten richtig sein.'}</p>
    ${q.m && !q.m.startsWith('posen:') ? feld(q.m) : ''}${antwortHtml(q, z, auf)}
    <div aria-live="polite">${auf ? `<div class="erkl ${ok ? '' : 'f'}"><p class="ek"><strong>${ok ? 'Richtig' : 'Noch nicht richtig'}</strong>${lohn && lohn.plus ? `<span class="plus">+${lohn.plus}</span>` : ''}</p>${q.a.zahl !== undefined && !ok ? `<p>Richtig ist <b>${loesung(q)}</b>.</p>` : ''}<p>${esc(q.e)}</p><p class="klein leise">${ok ? `Kommt ${frist(lohn.due)} wieder.` : kommtNoch ? 'Kommt in dieser Runde noch einmal.' : 'Kommt morgen wieder.'}</p><details><summary>Kapitel „${k.t}“ in Kürze</summary><p>${k.kern}</p>${k.merke || ''}<p><a href="#/lernen/${k.id}">Ganzes Kapitel lesen</a></p></details></div>` : ''}</div></section>
    <div class="fuss">${pr ? `<button class="kn z" id="zur" ${i ? '' : 'disabled'}>Zurück</button><button class="kn" id="we">${letzte ? 'Abgeben' : 'Weiter'}</button>` : `<button class="kn gross" id="we">${auf ? (letzte ? 'Zum Ergebnis' : 'Weiter') : 'Prüfen'}</button>`}</div>
    ${pr ? `<details class="mehr uebersicht"><summary>Übersicht, ${da} von ${n} beantwortet</summary><div class="raster">${z.ids.map((id, x) => { const b = beantwortet(z.antw[x], QID[id]), g = S.merk.includes(id); return `<button data-i="${x}" class="${b ? 'be' : ''} ${g ? 'ma' : ''}" ${x === i ? 'aria-current="true"' : ''} aria-label="Frage ${x + 1}, ${b ? 'beantwortet' : 'offen'}${g ? ', markiert' : ''}">${x + 1}</button>`; }).join('')}</div><button class="kn z" id="ab">Jetzt abgeben</button></details>` : ''}`, !neu);
  const we = $('we'), geh = x => { z.i = x; sichern(); quiz(true); scrollTo(0, 0); app.focus({ preventScroll: true }); }, frei = () => { if (!pr) we.disabled = !auf && !beantwortet(z.antw[i], q); };
  const abgabe = () => { const o = z.ids.filter((id, x) => !beantwortet(z.antw[x], QID[id])).length; if (!o || confirm(`${o === 1 ? 'Eine Frage ist' : o + ' Fragen sind'} noch offen und zählen als falsch. Trotzdem abgeben?`)) beende(); };
  const pruefe = () => { const r = istRichtig(q, z.antw[i]); z.geprueft[i] = true; z.lohn[i] = merke(q, r, nach); if (!r && z.ids.filter(x => x === q.id).length < 3) { z.ids.push(q.id); z.folge.push(folgeFuer(q)); } sichern(); quiz(); $('we').focus({ preventScroll: true }); app.querySelector('.erkl').scrollIntoView({ block: 'nearest', behavior: ruhig() ? 'auto' : 'smooth' }); };
  frei();
  we.onclick = () => pr ? (letzte ? abgabe() : geh(i + 1)) : !auf ? pruefe() : letzte ? beende() : geh(i + 1);
  if (!auf) { const f = app.querySelector('.antw'); if (f) f.oninput = () => { z.antw[i] = [...f.querySelectorAll(':checked')].map(x => +x.dataset.o); sichern(); frei(); };
    if ($('zf')) { $('zf').oninput = e => { z.antw[i] = e.target.value; sichern(); frei(); }; $('zf').onkeydown = e => { if (e.key === 'Enter' && !we.disabled) { e.stopPropagation(); we.click(); } }; }
    app.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const o = +b.dataset.f, a = z.antw[i] || []; z.antw[i] = a.includes(o) ? a.filter(x => x !== o) : [...a, o]; sichern(); quiz(); app.querySelector(`[data-f="${o}"]`).focus({ preventScroll: true }); }); }
  $('mk').onclick = () => { S.merk = gemerkt ? S.merk.filter(x => x !== q.id) : [...S.merk, q.id]; sichern(); $('mk').setAttribute('aria-pressed', !gemerkt); quiz(); $('mk').focus({ preventScroll: true }); };
  if (pr) { $('zur').onclick = () => geh(i - 1); $('ab').onclick = abgabe; app.querySelectorAll('.raster button').forEach(b => b.onclick = () => geh(+b.dataset.i));
    uhr = setInterval(() => { const r = restzeit(), u = $('uhr'); if (!r) return beende(); if (u) { u.textContent = mmss(r); u.classList.toggle('knapp', r < 300000); } }, 500); }
}
/* Tastatur: Ziffern wählen Antworten, Enter prüft oder geht weiter */
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || !document.body.classList.contains('fokus') || /^(TEXTAREA|SELECT)$/.test(e.target.tagName) || (e.target.tagName === 'INPUT' && e.target.type !== 'checkbox')) return;
  if (/^[1-9]$/.test(e.key)) { const x = app.querySelectorAll('.antw input:not(:disabled), .ord button, .wege button:not(:disabled)')[+e.key - 1]; if (x) x.click(); }
  else if (e.key === 'Enter' && !/^(BUTTON|A|SUMMARY)$/.test(e.target.tagName)) { const w = $('we'); if (w && !w.disabled) { e.preventDefault(); w.click(); } }
});
function beende() {
  clearInterval(uhr); const z = S.sitzung; if (!z || z.ende) return; const pr = z.art === 'pruefung', p = plan(); z.ende = Date.now();
  if (pr) { z.ids.forEach((id, i) => z.lohn[i] = merke(QID[id], istRichtig(QID[id], z.antw[i]))); const e = werteAus(z.ids.map(i => QID[i]), z.antw); S.pruef.push({ t: z.ende, punkte: e.punkte, ok: e.bestanden }); if (p.extra && p.extra.art === 'pruefung') p.fertig.extra = true; }
  if (z.art === 'tag') p.fertig.wdh = true;
  if (z.art === 'check' && KAP[z.kap] && !S.gelesen.includes(z.kap)) { S.gelesen.push(z.kap); z.neu = true; }
  sichern(); location.hash = '#/ergebnis';
  /* Safari räumt Webspeicher nach längerer Pause auf. Firefox würde nachfragen, dort lassen wir es. */
  if (navigator.storage && navigator.storage.persist && !/Firefox/.test(navigator.userAgent)) navigator.storage.persist().catch(() => {});
}
const donut = (a, n, t, c = '') => `<div class="donut ${c}" role="img" aria-label="${t}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="w" cx="60" cy="60" r="52" pathLength="100" stroke-dasharray="${n ? a / n * 100 : 0} 100"/></svg><b>${a}<small>/${n}</small></b></div>`;
function ergebnis() {
  const z = S.sitzung; if (!z || !z.ende) return heute(); const n = z.n0, fr = z.ids.slice(0, n).map(i => QID[i]), e = werteAus(fr, z.antw), pr = z.art === 'pruefung', gut = n - e.falsch, plus = Object.values(z.lohn).reduce((s, l) => s + (l ? l.plus : 0), 0), falsch = fr.filter((q, i) => !istRichtig(q, z.antw[i])), w = naechster();
  const titel = pr ? (e.bestanden ? 'Bestanden' : 'Nicht bestanden') : z.art === 'check' ? 'Kapitel abgeschlossen' : gut === n ? 'Fehlerfrei' : 'Runde geschafft';
  const text = pr ? `${mz(e.punkte, 'Fehlerpunkt', 'Fehlerpunkte')}, erlaubt sind ${REGELN.maxFehler}.${!e.bestanden && e.punkte === 10 ? ' Zwei falsche Fragen mit je 5 Punkten führen zum Nichtbestehen.' : ''}` : gut === n ? 'Alles beim ersten Mal richtig.' : `${gut} von ${n} beim ersten Mal richtig. ${e.falsch === 1 ? 'Die andere kommt' : 'Die anderen kommen'} morgen wieder.`;
  const haupt = pr ? (falsch.length ? ['f', 'Fehler jetzt üben'] : ['h', 'Zurück zu Heute']) : w ? ['w', `Weiter: ${w.t}`] : z.art === 'uebung' ? ['u', 'Noch eine Runde'] : ['h', 'Zurück zu Heute'];
  setze(`<section class="erg ${pr && !e.bestanden ? 'f' : ''}">${donut(gut, n, `${gut} von ${n} richtig`)}<h1>${titel}</h1><p>${text}</p>${plus ? `<p class="plus">+${plus} Punkte</p>` : ''}<div class="reihe mitte"><button class="kn gross" id="hp">${haupt[1]}</button>${haupt[0] === 'h' ? '' : '<a class="kn gross z" href="#/">Fertig</a>'}</div></section>
    ${falsch.length ? `<h2>Zum Nachlesen</h2><div class="karte fehler">${falsch.map(q => { const i = fr.indexOf(q); return `<details><summary><span><b>${esc(q.f)}</b><small>${KAP[q.k].t}${pr ? `, ${q.p} Fehlerpunkte` : ''}</small></span>${icon('pfeil')}</summary><div><p class="fa"><small>Deine Antwort</small>${gewaehlt(q, z.antw[i])}</p><p class="ri"><small>Richtig</small>${loesung(q)}</p><p>${esc(q.e)}</p><a href="#/lernen/${q.k}">Kapitel lesen</a></div></details>`; }).join('')}</div>` : ''}`);
  $('hp').onclick = () => haupt[0] === 'f' ? beginne('uebung', falsch) : haupt[0] === 'w' ? w.geh() : haupt[0] === 'u' ? beginne('uebung', waehleUebung(FRAGEN, S.stat, S.runde, Date.now(), S.gelesen)) : location.hash = '#/';
}

/* ---------- Einsätze ---------- */
const fallRichtig = z => z.wahl.filter((o, i) => FALL[z.id].schritte[i].a[o][0]).length;
function fallListe() {
  const l = S.fall && !S.fall.ende ? S.fall : null;
  setze(`<a class="pfad" href="#/ueben">${icon('zurueck')}Üben</a>${kopf('faelle', '<h1>Einsätze</h1><p>Du entscheidest Schritt für Schritt. Jede Entscheidung hat Folgen für den Patienten.</p>')}
    ${l ? `<div class="box gelb"><b>Einsatz läuft: ${FALL[l.id].t}</b><a class="kn" href="#/faelle/${l.id}">Fortsetzen</a></div>` : ''}
    <ul class="zeilen karte">${FAELLE.map(f => { const b = S.faelle[f.id]; return zeile({ h: '#/faelle/' + f.id, t: f.t, d: b === undefined ? f.meldung : `Bestes Ergebnis: ${b} von ${f.schritte.length}`, vor: `<i class="kreis ${b === undefined ? '' : 'ok'}">${b === undefined ? '' : icon('haken')}</i>` }); }).join('')}</ul>`);
}
function fallStart(id) { S.fall = { id, i: 0, wahl: [], folge: FALL[id].schritte.map(s => mische(s.a.map((_, i) => i))), ende: false }; sichern(); fallZeige(true); scrollTo(0, 0); app.focus({ preventScroll: true }); }
function fall(id) {
  if (!FALL[id]) return fallListe(); if (S.fall && S.fall.id === id) return fallZeige(true); const f = FALL[id];
  setze(`<a class="pfad" href="#/faelle">${icon('zurueck')}Einsätze</a>${kopf('faelle', `<p class="ober">Einsatzmeldung</p><h1>${f.t}</h1><p>${f.meldung}</p><button class="kn gross" id="fs">Einsatz starten</button>`)}<p class="leise">${f.schritte.length} Entscheidungen. Du siehst sofort, was passiert. Zurücknehmen geht nicht.</p>`);
  $('fs').onclick = () => { if (!S.fall || S.fall.ende || !S.fall.wahl.length || confirm(`Der laufende Einsatz „${FALL[S.fall.id].t}“ wird verworfen. Neu beginnen?`)) fallStart(id); };
}
function fallZeige(neu) {
  const z = S.fall, f = FALL[z.id]; document.body.classList.toggle('fokus', !z.ende); if (z.ende) return fallEnde();
  const s = f.schritte[z.i], w = z.wahl[z.i], fertig = w !== undefined, o = fertig ? s.a[w] : null, bild = (o && o[3]) || s.m, letzter = z.i === f.schritte.length - 1;
  setze(`<div class="qk">${zu('#/faelle')}${balken(z.i + (fertig ? 1 : 0), f.schritte.length)}<span>${z.i + 1}/${f.schritte.length}</span></div>
    <section class="frage"><div class="fk"><span class="chip">${f.t}</span></div><p class="lage">${s.lage}</p>${bild ? `<div class="feld">${o && o[3] ? '<p class="neuw">Neue Werte</p>' : ''}${media(bild)}</div>` : ''}<h1 id="ft">${s.f}</h1>
    <div class="wege ${fertig ? 'fertig' : ''}" role="group" aria-labelledby="ft">${z.folge[z.i].map(k => { const a = s.a[k], c = !fertig ? '' : a[0] ? 'ri' : k === w ? 'fa' : 'aus', u = !fertig ? '' : k === w ? (a[0] ? 'Deine Wahl, richtig' : 'Deine Wahl') : a[0] ? 'Besser' : ''; return `<button data-k="${k}" class="${c}" ${fertig ? 'disabled' : ''}>${a[1]}${u ? `<span class="urt">${u}</span>` : ''}</button>`; }).join('')}</div>
    <div aria-live="polite">${fertig ? `<div class="erkl ${o[0] ? '' : 'f'}"><p class="ek"><strong>${o[0] ? 'Gute Entscheidung' : 'Keine gute Entscheidung'}</strong></p><p>${o[2]}</p><p>${s.e}</p></div>` : ''}</div></section>
    ${fertig ? `<div class="fuss"><button class="kn gross" id="we">${letzter ? 'Zur Nachbesprechung' : 'Weiter im Einsatz'}</button></div>` : ''}`, !neu);
  app.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { z.wahl[z.i] = +b.dataset.k; sichern(); fallZeige(); $('we').focus({ preventScroll: true }); app.querySelector('.erkl').scrollIntoView({ block: 'nearest', behavior: ruhig() ? 'auto' : 'smooth' }); });
  if (fertig) $('we').onclick = () => { if (letzter) { const alt = S.faelle[z.id] || 0, n = Math.max(alt, fallRichtig(z)), h = datum(); z.ende = true; z.plus = (n - alt) * 5; S.punkte += z.plus; S.faelle[z.id] = n; S.tage[h] = (S.tage[h] || 0) + 1; } else z.i++; sichern(); fallZeige(true); scrollTo(0, 0); app.focus({ preventScroll: true }); };
}
function fallEnde() {
  const z = S.fall, f = FALL[z.id], r = fallRichtig(z), n = f.schritte.length, w = naechster();
  setze(`<section class="erg ${r < n - 2 ? 'f' : ''}">${donut(r, n, `${r} von ${n} Entscheidungen richtig`)}<h1>Nachbesprechung</h1><p>${r === n ? 'Fehlerfrei. Dein Patient war in guten Händen.' : r >= n - 2 ? 'Gut gelöst. Sieh dir die Abweichungen noch einmal an.' : 'Lies das Kapitel noch einmal und versuche den Einsatz erneut.'}</p>${z.plus ? `<p class="plus">+${z.plus} Punkte</p>` : ''}<div class="reihe mitte"><button class="kn gross ${w ? 'z' : ''}" id="nochmal">Wiederholen</button>${w ? `<button class="kn gross" id="hp">Weiter: ${w.t}</button>` : '<a class="kn gross z" href="#/">Fertig</a>'}</div></section>
    <h2>Der richtige Ablauf</h2><ol class="ablauf">${f.schritte.map((s, i) => { const o = s.a[z.wahl[i]]; return `<li class="${o[0] ? '' : 'falsch'}"><span><b>${s.a.find(a => a[0])[1]}</b>${o[0] ? '' : `<small class="fa">Du hattest gewählt: ${o[1]}</small>`}<small>${s.e}</small></span></li>`; }).join('')}</ol><p><a href="#/lernen/${f.k}">Kapitel „${KAP[f.k].t}“ lesen</a></p>`);
  $('nochmal').onclick = () => fallStart(z.id); if ($('hp')) $('hp').onclick = () => w.geh();
}

/* ---------- Einstellungen ---------- */
function mehr() {
  const h = datum(), rest = S.ziel ? abstand(h, S.ziel) : null, offen = KAPITEL.length - S.gelesen.length, bilder = [...Object.values(FOTOS), ...Object.values(VIDEOS), ...Object.values(TOENE)], pk = plan().kap.length;
  setze(`<h1>Einstellungen</h1><section class="karte"><h2>Prüfungstermin</h2><p>${rest !== null && rest >= 0 ? `Noch ${mz(rest, 'Tag', 'Tage')}. ${offen ? `Offen sind ${mz(offen, 'Kapitel', 'Kapitel')}, davon heute ${pk}.` : 'Alle Kapitel sind abgeschlossen, der Plan setzt auf Wiederholen und Prüfungen.'}` : 'Mit Termin verteilt der Plan die Kapitel so, dass die letzten Tage zum Wiederholen frei bleiben.'}</p><div class="reihe"><input type="date" id="zt" aria-label="Prüfungstermin" required min="${h}" value="${S.ziel || ''}">${S.ziel ? '<button class="kn z" id="zw">Entfernen</button>' : ''}</div></section>
    <section class="karte"><h2>Lernstand</h2><p>Er liegt nur auf diesem Gerät. Sichere ihn als Datei, wenn du das Gerät wechselst oder ganz sicher gehen willst.</p><div class="reihe"><button class="kn" id="ex">Sichern</button><label class="kn z" for="im">Laden</label><input type="file" id="im" accept="application/json,.json" class="versteckt"></div><p class="klein leise" id="im-t" role="status"></p></section>
    <section class="karte"><h2>Als App nutzen</h2><p>iPhone: Teilen, „Mehr anzeigen“, dann „Zum Home-Bildschirm“. Android: Menü, dann „App installieren“. Danach funktioniert alles auch ohne Internet.</p><p>Auf dem iPhone beginnt die App mit leerem Lernstand. Hast du schon im Browser gelernt, tippe dort auf „Sichern“ und danach in der App auf „Laden“.</p></section>
    <details class="mehr"><summary>Inhalte und Quellen</summary><p>Lerntexte und Fragen sind eigene Formulierungen auf Grundlage des Kursskripts „Ausbildung zum Sanitätshelfer“ (ADAC gelbhilft GmbH, Version 2, 2022). Die App ist kein Angebot des Herausgebers. Wo Inhalte ergänzt sind oder abweichen, steht es im Kapitel unter „Gut zu wissen“.</p><p>3D-Figuren, Animationen und Zeichnungen sind eigens für die App erstellt. Fotos, Videos und Töne stammen von Wikimedia Commons:</p><ul class="klein">${bilder.map(b => `<li><a href="${b.u}" target="_blank" rel="noopener">${b.c}</a></li>`).join('')}</ul></details>
    <details class="mehr"><summary>Lernstand löschen</summary><p>Löscht Punkte, Antworten, Markierungen und Prüfungen endgültig.</p><button class="kn rot" id="rs">Alles löschen</button></details><p class="klein leise">Die App ersetzt keine Ausbildung und keine ärztliche Hilfe. Im Notfall 112.</p>`);
  beiDatum($('zt'), v => { neuerTermin(v); mehr(); }); if ($('zw')) $('zw').onclick = () => { neuerTermin(null); mehr(); };
  $('ex').onclick = async () => { const d = new File([JSON.stringify(S)], `sani-trainer-${h}.json`, { type: 'application/json' }); if (navigator.canShare && navigator.canShare({ files: [d] }) && matchMedia('(pointer:coarse)').matches) { try { return await navigator.share({ files: [d] }); } catch (e) { if (e.name === 'AbortError') return; } } const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(d), download: d.name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
  $('im').onchange = async e => { try { const n = JSON.parse(await e.target.files[0].text()); if (!n || typeof n.stat !== 'object' || !Array.isArray(n.gelesen)) throw 0; if (Object.keys(S.stat).length && !confirm('Der Lernstand auf diesem Gerät wird ersetzt. Fortfahren?')) return; S = lade(n); sichern(); mehr(); $('im-t').textContent = 'Lernstand geladen.'; } catch (x) { $('im-t').textContent = 'Das ist keine Lernstand-Datei dieser App.'; } };
  $('rs').onclick = () => { if (confirm('Gesamten Lernstand endgültig löschen?')) { S = LEER(); sichern(); location.hash = '#/'; } };
}

/* ---------- Navigation ---------- */
function zeige() {
  clearInterval(uhr); app.onchange = null; const [, a = '', b] = location.hash.split('/');
  document.body.classList.toggle('fokus', a === 'quiz' && !!laufend());
  ({ '': heute, lernen: () => b ? lektion(b) : lernen(), bereich: () => lernen(b), ueben, themen, faelle: () => b ? fall(b) : fallListe(), pruefung, quiz: () => quiz(true), ergebnis, mehr, info: mehr }[a] || heute)();
  const art = S.sitzung && S.sitzung.art, tab = a === 'quiz' || a === 'ergebnis' ? { pruefung: 'pruefung', uebung: 'ueben' }[art] || '' : { bereich: 'lernen', themen: 'ueben', faelle: 'ueben', info: 'mehr' }[a] || a;
  document.querySelectorAll('nav.tabs a, a.rad').forEach(l => l.hash === '#/' + tab ? l.setAttribute('aria-current', 'page') : l.removeAttribute('aria-current'));
  document.title = (app.querySelector('h1') ? app.querySelector('h1').textContent + ' – ' : '') + 'Sani-Trainer'; scrollTo(0, 0); app.focus({ preventScroll: true });
}
addEventListener('keydown', e => { if (/^(Tab|Arrow)/.test(e.key)) document.documentElement.classList.add('tasten'); }); addEventListener('pointerdown', () => document.documentElement.classList.remove('tasten'));
addEventListener('hashchange', zeige); zeige();
/* Über Nacht offen gelassen: neuer Tag, neuer Plan */
document.addEventListener('visibilitychange', () => { if (!document.hidden && /^#?\/?$/.test(location.hash) && S.plan && S.plan.tag !== datum()) heute(); });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(r => { if (r.active && !(navigator.connection && navigator.connection.saveData)) r.active.postMessage('medien'); }).catch(() => {});
