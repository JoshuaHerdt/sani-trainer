/* Bilder, Filme und Zeichnungen. media('monitor:hf=126,rr=84/50') liefert HTML, belebe() startet danach die Filme.
   Alternativtexte verraten in Fragen keine Lösung. Die 3D-Bilder entstehen mit werkzeug/figuren.js. */
const FOTOS = {
  'atemweg-zu': { alt: 'Schnittmodell eines Kopfes mit rot markierter Zunge', c: 'Dr. Lorimer, CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Airway_closed_in_an_unconscious_patient_because_the_head_inflexed_forward.jpg' },
  'atemweg-offen': { alt: 'Schnittmodell eines Kopfes mit rot markierter Zunge', c: 'Dr. Lorimer, CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Airway_open_in_an_unconscious_patient_because_the_head_is_flexed.jpg' },
  'beatmungsbeutel': { alt: 'Medizinisches Gerät aus drei nummerierten Teilen', c: 'Pflegewiki-User Würfel, CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Bag_valve_mask.jpg' },
  'guedeltubus': { alt: 'Mehrere gebogene Kunststoffröhrchen in verschiedenen Größen', c: 'Intersurgical Ltd, CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:One-piece_Guedel_Airways.jpg' },
  'pupillen': { alt: 'Nahaufnahme eines Augenpaars', c: 'Russavia, CC BY 3.0', u: 'https://commons.wikimedia.org/wiki/File:Anisocoria.jpg' },
  'pulsoximeter': { alt: 'Kleines Messgerät am Finger, Anzeige 65 und 99', c: 'Teutotechnik, CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Fingerpulsoximeter.jpg' },
  'sauerstoffmaske': { alt: 'Person mit einer Maske, an der ein Beutel hängt', c: 'James Heilman, CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:NRBer.JPG' },
  'sauerstoffbrille': { alt: 'Person mit einem dünnen Schlauch unter der Nase', c: 'James Heilman, CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Nasalprongs.JPG' },
  'halskrause': { alt: 'Person auf einer Trage mit einem Hilfsmittel am Hals', c: 'Alexisrael, CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Cervical_Collar_Emergency.jpg' },
  'quaddeln': { alt: 'Nahaufnahme veränderter Haut', c: 'James Heilman, CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Hives2010.JPG' },
  'brandwunde': { alt: 'Verletzte Hand', c: 'Westchaser, gemeinfrei', u: 'https://commons.wikimedia.org/wiki/File:Major-2nd-degree-burn.jpg' },
  'zyanose': { alt: 'Hand mit verfärbter Haut', c: 'James Heilman, CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Cynosis.JPG' },
  'recap': { alt: 'Untersuchung am Fuß einer Übungspuppe', c: 'G. R. Doyle und J. A. McCutcheon, CC BY 4.0', u: 'https://commons.wikimedia.org/wiki/File:Assess_capillary_refill.jpg' },
  'halsvene': { alt: 'Hals eines Patienten, ein Pfeil zeigt auf eine Stelle', c: 'James Heilman, CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Elevated_JVP.JPG' },
  'absaugpumpe': { alt: 'Tragbares medizinisches Gerät mit Behälter und Schlauch', c: 'Massimiliano Mariani, CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Absaugpumpe_von_Laerdal_im_blau-gelben_Corporate-Design.jpg' },
  'pneumothorax': { alt: 'Zeichnung zweier Lungenflügel, einer ist kleiner', c: 'BruceBlaus, CC BY 3.0, zugeschnitten', u: 'https://commons.wikimedia.org/wiki/File:Blausen_0742_Pneumothorax.png' },
  'autoinjektor': { alt: 'Gelber Stift mit oranger und blauer Kappe', c: 'Tokyogirl79, CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Epi-Pen_2016.jpg' },
  'vernebler': { alt: 'Person mit einer Maske, an der ein kleiner Behälter hängt', c: 'James Heilman, CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Nebulizer.JPG' },
  'manschette': { alt: 'Messgerät mit Stoffband, Schlauch und Zeigerinstrument', c: 'ML5, gemeinfrei', u: 'https://commons.wikimedia.org/wiki/File:Sphygmomanometer%26Cuff.JPG' },
  'stethoskop': { alt: 'Medizinisches Instrument mit Schlauch und Ohrbügeln', c: 'Doc James, CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:StethoscopebyTarek.jpg' },
  'aedgeraet': { alt: 'Gerät mit drei Tasten, darüber zwei Klebeflächen mit Kabel', c: 'おむこさん志望, CC BY 3.0', u: 'https://commons.wikimedia.org/wiki/File:Medtronic_aed_training_kit.jpg' }
};
const VIDEOS = {
  'herzdruckmassage': { alt: 'Erklärvideo', c: 'Tagesschau (ARD), CC BY-SA 4.0, verkleinert', u: 'https://commons.wikimedia.org/wiki/File:So_funktioniert_die_Herzdruckmassage_%E2%80%93_kurzerkl%C3%A4rt.webm' },
  'beckenschlinge': { alt: 'Video einer Maßnahme am Patienten, ohne Ton', c: 'James Heilman, CC BY-SA 4.0, verkleinert', u: 'https://commons.wikimedia.org/wiki/File:PelvicBinding.webm' },
  'tourniquet': { alt: 'Video einer Maßnahme am Oberschenkel, ohne Ton', c: 'Dctrzl, CC BY 2.0, aufgehellt', u: 'https://commons.wikimedia.org/wiki/File:SOF_Tactical_Tourniquet_application_ukr.webm' }
};
const TOENE = {
  'giemen': { c: 'James Heilman, CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Wheeze2O.ogg' },
  'stridor': { c: 'Natural Philo / James Heilman, CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Stridor_NP_OGG_2.ogg' },
  'rasseln': { c: 'James Heilman, CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Crackles_pneumoniaO.ogg' }
};

const svg = (vb, alt, inner, cls = '') => `<svg class="ill ${cls}" viewBox="${vb}" role="img" aria-label="${alt}">${inner}</svg>`;
const L = (d, w, c = 'p') => `<path class="${c}" d="${d}" stroke-width="${w}"/>`;
function ekg(hf, arr) {
  const beat = w => `h${w * .2}q${w * .05} -8 ${w * .1} 0h${w * .08}l2 5l3 -46l3 58l3 -17h${w * .52 - 11}`;
  if (arr) { const f = [70, 42, 96, 56, 110, 46], d = 'M0 60' + [...f, ...f].map(w => beat(w) + `h${w * .1}`).join(''); return `<g class="lauf" style="--w:-420px;--t:4.4s"><path d="${d}" fill="none" stroke="#3ddc84" stroke-width="2.4" stroke-linejoin="round"/></g>`; }
  const w = Math.max(44, Math.min(150, 6600 / hf)); let d = 'M0 60', x = 0;
  while (x < 420) { d += `h${w * .2}q${w * .05} -8 ${w * .1} 0h${w * .08}l${w * .03} 5l${w * .05} -46l${w * .05} 58l${w * .04} -17h${w * .12}q${w * .08} -14 ${w * .16} 0h${w * .17}`; x += w; }
  return `<g class="lauf" style="--w:${-w}px;--t:${(60 / hf).toFixed(2)}s"><path d="${d}" fill="none" stroke="#3ddc84" stroke-width="2.4" stroke-linejoin="round"/></g>`;
}
function monitor(o) {
  const feld = (x, y, l, v, e, c) => `<text x="${x}" y="${y}" font-size="13" fill="${c}">${l} <tspan opacity=".75">${e}</tspan></text><text x="${x}" y="${y + 38}" font-size="38" font-weight="700" fill="${c}">${v}</text>`;
  return svg('0 0 400 240', `Patientenmonitor: Herzfrequenz ${o.hf}, Blutdruck ${o.rr}, Sauerstoffsättigung ${o.spo2} Prozent, Atemfrequenz ${o.af}`,
    `<rect width="400" height="240" rx="12" fill="#0b1512"/><clipPath id="mc"><rect x="12" y="8" width="376" height="86"/></clipPath><path d="M12 32H388M12 60H388M12 88H388" stroke="#17332a"/><g clip-path="url(#mc)"><g transform="translate(12 4)">${ekg(+o.hf, o.rh === 'arr')}</g></g>
    <path d="M12 102H388M200 102V232M12 168H388" stroke="#24453a"/>` +
    feld(20, 120, 'HF', o.hf, '/min', '#3ddc84') + feld(214, 120, 'RR', o.rr, 'mmHg', '#ff8f7a') + feld(20, 186, 'SpO₂', o.spo2, '%', '#6cc8ff') + feld(214, 186, 'AF', o.af, '/min', '#ffd84d'), 'geraet');
}
const ruhig = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 3D-Bilder ---------- */
const D3 = n => `media/3d/${n}.webp`;
const unter = (...l) => `<div class="unter">${l.map(x => `<span>${x}</span>`).join('')}</div>`;
const bild3d = (n, alt, w = 960, h = 600) => `<img class="d3" src="${D3(n)}" width="${w}" height="${h}" alt="${alt}">`;
const POSEN = ['flach', 'knie', 'ok30', 'schock', 'klapp', 'sitz', 'seite'], POSE_ALT = '3D-Bild einer gelagerten Person';
const STAND = { ansprechen: 'Eine Person kniet neben einer liegenden Person und fasst sie an den Schultern', atemkontrolle: 'Eine Person beugt sich dicht über das Gesicht einer liegenden Person', aed: 'Liegende Person von oben, auf der Brust zwei Klebeelektroden mit Kabel zu einem Gerät', tourniquet: 'Liegende Person mit Wunde am Unterschenkel und einem Band am Oberschenkel' };
/* Filme: ein Streifen aus Einzelbildern je Datei. [Bilder, Breite, Höhe, Millisekunden je Durchlauf, Alternativtext] */
const FILME = {
  hdm: [14, 640, 400, 60000 / 110, 'Animation: Eine Person kniet neben einer liegenden Person'], hdmfalsch: [14, 640, 400, 60000 / 110, 'Animation: Eine Person kniet neben einer liegenden Person'],
  beatmung: [14, 640, 400, 2800, 'Animation: Eine Person kniet am Kopf einer liegenden Person'], atmung: [14, 640, 356, 5000, 'Animation: Oberkörper einer liegenden Person'],
  krampf: [8, 640, 400, 900, 'Animation: Person am Boden, daneben ein Tisch'], krampfhilfe: [8, 640, 400, 900, 'Animation: Person am Boden, eine zweite Person kniet daneben'],
  ruecken: [10, 480, 600, 1000, 'Animation: Zwei stehende Personen'], oberbauch: [10, 480, 600, 1300, 'Animation: Zwei stehende Personen'],
  gesicht: [12, 480, 384, 2800, 'Animation: Gesicht einer Person von vorn'],
  licht: [12, 640, 337, 4600, 'Animation: Eine Lampe leuchtet in ein Auge'], stecker: [12, 640, 400, 3800, 'Animation: Ein Stecker wird aus der Steckdose gezogen'], seitenlage: [31, 640, 320, 0, 'Liegende Person in der Seitenlage oder auf dem Weg dorthin']
};
const HALT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="an" d="M9 6v12M15 6v12"/><path class="aus" d="M8 5l11 7-11 7z"/></svg>';
const film = (n, ms) => { const [, w, h, d, alt] = FILME[n]; return `<div class="film${h > w ? ' hoch' : ''}"><canvas data-film="${n}" data-ms="${ms ?? d}" width="${w}" height="${h}" role="img" aria-label="${alt}"></canvas>${(ms ?? d) === 0 && n === 'seitenlage' ? '' : `<button type="button" class="halt" aria-label="Animation anhalten oder starten">${HALT}</button>`}</div>`; };
/* Schrittfolgen zum Durchklicken. Bild: Nummer im Filmstreifen, Name eines Standbilds oder film:name */
const SCHRITTE = {
  seitenlage: [[0, 'Ausgangslage', 'Der Patient liegt auf dem Rücken, reagiert nicht und atmet normal. Du kniest seitlich, das ist hier deine Blickrichtung.'], [6, 'Naher Arm', 'Lege den dir nahen Arm angewinkelt nach oben, die Handfläche zeigt nach oben.'], [12, 'Ferner Arm', 'Führe die ferne Hand über die Brust an die dir nahe Wange und halte sie dort fest.'], [18, 'Fernes Knie', 'Ziehe das ferne Knie hoch, bis der Fuß flach auf dem Boden steht.'], [24, 'Herüberrollen', 'Ziehe am Knie und rolle den Patienten zu dir. Das obere Bein liegt angewinkelt und stützt.'], [30, 'Atemweg sichern', 'Überstrecke den Kopf nach hinten und öffne den Mund, er ist der tiefste Punkt. Prüfe die Atmung weiter.']],
  rea: [['ansprechen', 'Ansprechen und anfassen', 'Sprich laut an und fasse an den Schultern an. Keine Reaktion: Rufe um Hilfe.'], ['atemkontrolle', 'Atmung prüfen', 'Mund ansehen, Kopf überstrecken. Höchstens 10 Sekunden sehen, hören und fühlen. Keine normale Atmung: Notruf.'], ['film:hdm', '30-mal drücken', 'Mitte des Brustkorbs, Arme gestreckt, 5 bis 6 cm tief, 100 bis 120-mal pro Minute. Der Film läuft im richtigen Tempo.'], ['film:beatmung', '2-mal beatmen', 'Maske dicht aufsetzen, Beutel zusammendrücken, bis sich der Brustkorb hebt. Danach sofort weiterdrücken.'], ['aed', 'AED anlegen', 'Ein Pad unter das rechte Schlüsselbein, eins seitlich links unter die Achsel. Dann den Ansagen folgen.']]
};
const schritte = n => { const s = SCHRITTE[n]; return `<div class="schritte" data-schritte="${n}" data-i="0"><div class="sbild">${typeof s[0][0] === 'number' ? film('seitenlage', 0) : ''}</div><div class="stext" aria-live="polite"></div><div class="sbar"><button type="button" class="kn z" data-w="-1">Zurück</button><span class="spunkte" aria-hidden="true">${s.map(() => '<i></i>').join('')}</span><button type="button" class="kn" data-w="1">Weiter</button></div></div>`; };
/* Körperkarte: Beschriftung über dem gerenderten Körper */
const karte = (marken, alt) => svg('0 0 400 330', alt, `<image href="${D3('koerper')}" x="113.6" y="5" width="172.8" height="320"/>` + marken, 'kk');
const mk = (x, y, tx, t, anker) => `<path class="ml" d="M${x} ${y}L${tx + (anker === 'end' ? 4 : -4)} ${y}"/><circle class="mp" cx="${x}" cy="${y}" r="4.5"/><text class="mt" x="${tx}" y="${y + 5}" text-anchor="${anker}">${t}</text>`;
const pz = (x, y, t) => `<text class="pz" x="${x}" y="${y}" text-anchor="middle">${t}</text>`;

const ZEICHNUNG = {
  pose: a => bild3d(a, POSE_ALT),
  posen: a => `<div class="paar vier">${a.split(',').map((p, i) => `<figure>${ZEICHNUNG.pose(p)}<figcaption>Bild ${'ABCD'[i]}</figcaption></figure>`).join('')}</div>`,
  stand: a => bild3d(a, STAND[a]),
  film: a => film(a),
  schritte: a => schritte(a),
  atmung: a => `<div class="atem">${film('atmung', +a ? 60000 / a : 0)}<svg class="stoppuhr" viewBox="0 0 100 100" role="img" aria-label="Uhr mit Sekundenzeiger"><circle cx="50" cy="50" r="46"/><path d="M50 8v8M50 84v8M8 50h8M84 50h8M29 13.600l3 5.200M71 13.600l-3 5.200M13.6 29l5.2 3M86.4 29l-5.2 3M13.6 71l5.2-3M86.4 71l-5.2-3M29 86.400l3-5.200M71 86.400l-3-5.2"/><g class="zeiger"><path d="M50 58V16"/><circle cx="50" cy="50" r="4"/></g></svg></div>`,
  flaeche: a => bild3d('f-' + a.split(',').join('-'), '3D-Bild eines Körpers von vorn mit rot markierten Flächen', 460, 852),
  schmerzort: () => bild3d('schmerzort', '3D-Bild eines Oberkörpers mit rot markierten Stellen', 720, 900),
  puls: () => karte(mk(205, 66, 268, 'A. carotis', 'start') + mk(132, 160, 112, 'A. radialis', 'end') + mk(211, 165, 292, 'A. femoralis', 'start'), 'Körper mit den Taststellen der Pulse'),
  neuner: () => svg('0 0 400 350', 'Körper von vorn und hinten mit Prozentangaben der 9er-Regel', `<image href="${D3('neun-v')}" x="20" y="0" width="172.8" height="320"/><image href="${D3('neun-h')}" x="207" y="0" width="172.8" height="320"/>` + pz(106, 42, '9') + pz(106, 114, '18') + pz(51.5, 121, '9') + pz(161, 121, '9') + pz(86, 214, '18') + pz(127, 214, '18') + pz(106, 166, '1') + pz(293, 114, '18') + `<text class="mt" x="106" y="342" text-anchor="middle">vorn</text><text class="mt" x="293" y="342" text-anchor="middle">hinten</text>`, 'kk'),
  blut: () => karte(mk(200, 98, 292, 'Brust 4–5 l', 'start') + mk(200, 132, 292, 'Bauch 4–7 l', 'start') + mk(206, 160, 292, 'Becken bis 5 l', 'start') + mk(158, 104, 112, 'Oberarm 0,8 l', 'end') + mk(140, 143, 112, 'Unterarm 0,4 l', 'end') + mk(182, 200, 130, 'Oberschenkel 2 l', 'end') + mk(180, 272, 130, 'Unterschenkel 1 l', 'end'), 'Körper mit möglichem Blutverlust je Region'),
  monitor: a => monitor(Object.fromEntries(a.split(',').map(x => x.split('=')))),
  pupillen: a => bild3d('auge-' + a, 'Nahaufnahme zweier Augen', 800, 421),
  bz: a => svg('0 0 400 240', `Blutzuckermessgerät zeigt ${a} Milligramm pro Deziliter`, `<rect x="106" y="10" width="188" height="206" rx="34" fill="#24453a"/><rect x="190" y="206" width="20" height="30" fill="#f4f6f5" stroke="#24453a" stroke-width="2"/><rect x="126" y="34" width="148" height="104" rx="8" fill="#d5e3d2"/><text x="200" y="102" font-size="58" font-weight="700" text-anchor="middle" fill="#14221d">${a}</text><text x="200" y="126" font-size="15" text-anchor="middle" fill="#14221d">mg/dl</text><circle cx="200" cy="176" r="18" fill="#ffd84d"/>`),
  aed: () => svg('0 0 400 240', 'Grünes Hinweisschild mit weißen Symbolen', `<rect x="90" y="10" width="220" height="220" rx="8" fill="#008850"/><path d="M192 200C96 138 104 70 148 66c24-2 38 14 44 30 6-16 20-32 44-30 44 4 52 72-44 134Z" fill="#fff"/><path d="M204 80l-34 54h22l-10 42 40-58h-24l14-38Z" fill="#008850"/><path d="M272 34v36M254 52h36" stroke="#fff" stroke-width="12"/>`),
  strom: () => svg('0 0 400 240', 'Gelbes dreieckiges Warnschild mit Blitz', `<path d="M200 22L312 212H88Z" fill="#ffd400" stroke="#111" stroke-width="12" stroke-linejoin="round"/><path d="M214 70L168 138H198L182 180L176 172L180 198L202 184L192 184L230 122H200L222 74Z" fill="#111"/>`),
  decke: () => bild3d('decke', 'Liegende Person, bis zum Hals in eine goldene Rettungsdecke gewickelt'),
  gift: () => bild3d('gift', 'Flasche mit Totenkopf-Gefahrenzeichen, daneben eine umgekippte Tablettendose', 800, 444),
  brand: () => bild3d('haut', 'Drei Hautwürfel im Schnitt: gerötet, mit Blasen, verkohlt', 800, 364) + unter('Grad I', 'Grad II', 'Grad III'),
  schmerz: () => svg('0 0 400 190', 'Zahlenleiste von 0 bis 10 und fünf Gesichter', Array.from({ length: 11 }, (_, i) => `<rect x="${13 + i * 34}" y="16" width="34" height="40" fill="hsl(${120 - i * 12} 58% 44%)"/><text x="${30 + i * 34}" y="43" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">${i}</text>`).join('') +
    [14, 7, 0, -7, -14].map((k, i) => { const x = 48 + i * 76; return `<circle cx="${x}" cy="124" r="29" fill="#ffd84d" stroke="#26332e" stroke-width="3"/><circle cx="${x - 10}" cy="116" r="3.4" fill="#26332e"/><circle cx="${x + 10}" cy="116" r="3.4" fill="#26332e"/><path d="M${x - 13} ${134 - k / 3}q13 ${k} 26 0" fill="none" stroke="#26332e" stroke-width="3" stroke-linecap="round"/>`; }).join('')),
  lunge: () => bild3d('bronchien', 'Zwei aufgeschnittene Atemwege: links weit offen, rechts fast verschlossen', 800, 400) + unter('gesund', 'bei Asthma')
};
function foto(n) { const f = FOTOS[n]; return `<img src="media/${n}.jpg" alt="${f.alt}">`; }
const quelleHtml = o => `<small class="quelle">Quelle: <a href="${o.u}" target="_blank" rel="noopener">${o.c}</a></small>`;

const BILDTEXT = {
  'stand:tourniquet': 'Tourniquet: bindet das Bein oberhalb der Wunde ab', schmerz: 'Oben die Zahlenskala, unten die Smiley-Skala', puls: 'Hier tastest du den Puls', 'film:licht': 'Licht an: Beide Pupillen werden eng',
  'film:krampfhilfe': 'Kopf polstern, Möbel wegrücken, Zeit messen', 'film:gesicht': 'Beim Lächeln hängt ein Mundwinkel', 'film:ruecken': 'Kräftige Schläge zwischen die Schulterblätter', 'film:oberbauch': 'Oberbauchkompression: kräftig nach hinten oben ziehen',
  'pose:sitz': 'Aufrecht sitzen, Arme auf den Knien abstützen', 'pose:klapp': 'Klappmesserlage: Oberkörper und Beine hoch', 'pose:schock': 'Schocklage: flach liegen, Beine hoch', 'pose:seite': 'Stabile Seitenlage', 'pose:knie': 'Flach liegen, eine Rolle unter den Knien',
  lunge: 'Atemweg im Schnitt: Bei Asthma ist er eng und verschleimt', blut: 'So viel Blut kann je Region verloren gehen', 'pupillen:aniso': 'Eine Pupille weit, eine eng: Alarmzeichen', brand: 'Haut im Schnitt: Der Schaden reicht von Grad zu Grad tiefer',
  'film:stecker': 'Zuerst Strom aus, dann erst anfassen', decke: 'Zudecken und auch von unten isolieren', gift: 'Verpackung und Reste aufheben, der Giftnotruf fragt danach', 'foto:pneumothorax': 'Links gesund, rechts zusammengefallen' };

function media(m) {
  if (!m) return '';
  const i = m.indexOf(':'), art = i < 0 ? m : m.slice(0, i), arg = i < 0 ? '' : m.slice(i + 1);
  if (art === 'foto') return foto(arg) + quelleHtml(FOTOS[arg]);
  if (art === 'video') return `<video src="media/${arg}.mp4#t=0.1" controls playsinline preload="metadata" aria-label="${VIDEOS[arg].alt}"></video>` + quelleHtml(VIDEOS[arg]);
  if (art === 'ton') return `<div class="ton"><span>Tonaufnahme anhören</span><audio src="media/${arg}.mp3" controls preload="metadata"></audio></div>` + quelleHtml(TOENE[arg]);
  if (art === 'paar') { const [a, b] = arg.split(','); return `<div class="paar"><figure>${foto(a)}<figcaption>Bild A</figcaption></figure><figure>${foto(b)}<figcaption>Bild B</figcaption></figure></div>` + quelleHtml(FOTOS[a]) + (FOTOS[b].u !== FOTOS[a].u ? quelleHtml(FOTOS[b]) : ''); }
  return ZEICHNUNG[art](arg);
}

/* ---------- Filme abspielen ---------- */
const STREIFEN = {}; let schleife = 0;
function male(c, i) { const im = STREIFEN[c.dataset.film]; if (!im || !im.naturalWidth || c._i === i) return; const h = im.naturalHeight / FILME[c.dataset.film][0], w = im.naturalWidth, x = c.getContext('2d'); if (c.width !== w) { c.width = w; c.height = h; } c._i = i; x.clearRect(0, 0, w, h); x.drawImage(im, 0, Math.round(i * h), w, h, 0, 0, w, h); }
function takt(t) {
  const l = document.querySelectorAll('canvas[data-film]'); schleife = l.length ? requestAnimationFrame(takt) : 0;
  for (const c of l) {
    if (c._ziel !== undefined) { const d = c._ziel - (c._i ?? 0); if (!d) { c._ziel = undefined; continue; } if (t - (c._zt || 0) < 70) continue; c._zt = t; male(c, ruhig() ? c._ziel : (c._i ?? 0) + Math.sign(d)); continue; }
    const ms = +c.dataset.ms; if (!ms || c._aus) continue; c._t0 ??= t; male(c, Math.floor(((t - c._t0) % ms) / ms * FILME[c.dataset.film][0]));
  }
}
function schritt(el, i, sofort) {
  const s = SCHRITTE[el.dataset.schritte], [b, t, d] = s[i], bild = el.querySelector('.sbild'); el.dataset.i = i;
  if (typeof b === 'number') { const c = bild.querySelector('canvas'); if (sofort) c.dataset.i = b; else c._ziel = b; } else { bild.innerHTML = b.startsWith('film:') ? film(b.slice(5)) : ZEICHNUNG.stand(b); belebe(bild); }
  el.querySelector('.stext').innerHTML = `<b>${i + 1}. ${t}</b><p>${d}</p>`; el.querySelectorAll('.spunkte i').forEach((p, k) => p.className = k <= i ? 'da' : '');
  const [z, w] = el.querySelectorAll('.sbar button'); z.disabled = !i; w.textContent = i === s.length - 1 ? 'Von vorn' : 'Weiter';
}
/* Nach dem Einsetzen von HTML aufrufen: lädt die Filmstreifen und startet Schrittfolgen */
function belebe(wo) {
  wo.querySelectorAll('.schritte').forEach(el => { if (el._da) return; el._da = 1; schritt(el, 0, true); el.querySelectorAll('.sbar button').forEach(k => k.onclick = () => { const n = SCHRITTE[el.dataset.schritte].length; schritt(el, (+el.dataset.i + +k.dataset.w + n) % n); }); });
  wo.querySelectorAll('canvas[data-film]').forEach(c => { const n = c.dataset.film, im = STREIFEN[n] = STREIFEN[n] || Object.assign(new Image(), { src: D3('film-' + n) }); c._aus = ruhig(); const erst = () => { c._i = undefined; male(c, +(c.dataset.i || 0)); };
    im.complete && im.naturalWidth ? erst() : im.addEventListener('load', erst, { once: true }); const k = c.parentNode.querySelector('.halt'); if (k) { const z = () => k.classList.toggle('steht', !!c._aus); z(); k.onclick = () => { c._aus = !c._aus; c._t0 = undefined; z(); }; } });
  if (!schleife) schleife = requestAnimationFrame(takt);
}
if (typeof module !== 'undefined') module.exports = { media };
