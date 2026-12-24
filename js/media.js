/* Selbst gezeichnete Abbildungen (SVG) und Einbindung der Fotos und des Videos.
   media('monitor:hf=126,rr=84/50') liefert HTML. Alternativtexte verraten in Fragen keine Lösung. */
const FOTOS = {
  'atemweg-zu': { alt: 'Schnittmodell eines Kopfes mit rot markierter Zunge', c: 'Dr. Lorimer, CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Airway_closed_in_an_unconscious_patient_because_the_head_inflexed_forward.jpg' },
  'atemweg-offen': { alt: 'Schnittmodell eines Kopfes mit rot markierter Zunge', c: 'Dr. Lorimer, CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Airway_open_in_an_unconscious_patient_because_the_head_is_flexed.jpg' },
  'beatmungsbeutel': { alt: 'Medizinisches Gerät aus drei nummerierten Teilen', c: 'Pflegewiki-User Würfel, CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Bag_valve_mask.jpg' },
  'guedeltubus': { alt: 'Mehrere gebogene Kunststoffröhrchen in verschiedenen Größen', c: 'Intersurgical Ltd, CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:One-piece_Guedel_Airways.jpg' },
  'pupillen': { alt: 'Nahaufnahme eines Augenpaars', c: 'Russavia, CC BY 3.0', u: 'https://commons.wikimedia.org/wiki/File:Anisocoria.jpg' },
  'pulsoximeter': { alt: 'Kleines Messgerät am Finger, Anzeige 65 und 99', c: 'Teutotechnik, CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Fingerpulsoximeter.jpg' }
};
const VIDEOS = {
  'herzdruckmassage': { alt: 'Erklärvideo', c: 'Tagesschau (ARD), CC BY-SA 4.0, verkleinert', u: 'https://commons.wikimedia.org/wiki/File:So_funktioniert_die_Herzdruckmassage_%E2%80%93_kurzerkl%C3%A4rt.webm' }
};

const svg = (vb, alt, inner, cls = '') => `<svg class="ill ${cls}" viewBox="${vb}" role="img" aria-label="${alt}">${inner}</svg>`;
const L = (d, w, c = 'p') => `<path class="${c}" d="${d}" stroke-width="${w}"/>`;
const kopf = (x, y, r = 17, c = 'pf') => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
const boden = y => `<path class="bo" d="M20 ${y}H380"/>`;

const POSEN = {
  flach: () => boden(196) + kopf(62, 176) + L('M96 178H204', 26) + L('M210 180H340', 18) + L('M104 184L176 188', 9, 'p2'),
  knie: () => boden(196) + `<circle class="ha" cx="262" cy="176" r="19"/>` + kopf(62, 176) + L('M96 178H200', 26) + L('M208 176L262 138L312 184', 18) + L('M104 184L176 188', 9, 'p2'),
  ok30: () => boden(196) + `<path class="ha" d="M66 194L206 194L66 116Z"/>` + kopf(68, 84) + L('M99 106L198 164', 26) + L('M206 178H344', 18) + L('M106 116L168 170', 9, 'p2'),
  schock: () => boden(196) + `<path class="ha" d="M262 194V160L352 122V194Z"/>` + kopf(62, 176) + L('M96 178H200', 26) + L('M210 174L346 106', 18) + L('M104 184L176 188', 9, 'p2'),
  klapp: () => boden(196) + `<path class="ha" d="M112 194L206 194L112 104Z"/><path class="ha" d="M262 194V164L352 126V194Z"/>` + kopf(102, 58) + L('M126 84L200 160', 26) + L('M210 174L346 110', 18) + L('M130 98L176 172', 9, 'p2'),
  sitz: () => boden(212) + `<path class="ha" d="M112 150H204V210H190V166H126V210H112Z"/>` + kopf(212, 40) + L('M196 70L166 132', 26) + L('M170 140L240 142L244 202H262', 18) + L('M200 78L226 112L240 128', 9, 'p2'),
  seite: () => `<rect class="ha" x="22" y="28" width="356" height="190" rx="10"/>` + kopf(76, 92) + L('M112 104L212 124', 28) + L('M220 122L354 116', 18) + L('M220 132L272 188L336 186', 18) + L('M118 116L122 176L70 180', 10, 'p2') + L('M122 100L98 126L78 116', 10, 'p2')
};
const POSE_ALT = 'Zeichnung einer gelagerten Person von der Seite';

function ekg(hf) {
  const w = Math.max(44, Math.min(150, 6600 / hf)); let d = 'M0 60', x = 0;
  while (x < 420) { d += `h${w * .2}q${w * .05} -8 ${w * .1} 0h${w * .08}l${w * .03} 5l${w * .05} -46l${w * .05} 58l${w * .04} -17h${w * .12}q${w * .08} -14 ${w * .16} 0h${w * .17}`; x += w; }
  return `<g class="lauf" style="--w:${-w}px;--t:${(60 / hf).toFixed(2)}s"><path d="${d}" fill="none" stroke="#3ddc84" stroke-width="2.4" stroke-linejoin="round"/></g>`;
}
function monitor(o) {
  const feld = (x, y, l, v, e, c) => `<text x="${x}" y="${y}" font-size="13" fill="${c}">${l} <tspan opacity=".75">${e}</tspan></text><text x="${x}" y="${y + 38}" font-size="38" font-weight="700" fill="${c}">${v}</text>`;
  return svg('0 0 400 240', `Patientenmonitor: Herzfrequenz ${o.hf}, Blutdruck ${o.rr}, Sauerstoffsättigung ${o.spo2} Prozent, Atemfrequenz ${o.af}`,
    `<rect width="400" height="240" rx="12" fill="#0b1512"/><clipPath id="mc"><rect x="12" y="8" width="376" height="86"/></clipPath><path d="M12 32H388M12 60H388M12 88H388" stroke="#17332a"/><g clip-path="url(#mc)"><g transform="translate(12 4)">${ekg(+o.hf)}</g></g>
    <path d="M12 102H388M200 102V232M12 168H388" stroke="#24453a"/>` +
    feld(20, 120, 'HF', o.hf, '/min', '#3ddc84') + feld(214, 120, 'RR', o.rr, 'mmHg', '#ff8f7a') + feld(20, 186, 'SpO₂', o.spo2, '%', '#6cc8ff') + feld(214, 186, 'AF', o.af, '/min', '#ffd84d'), 'geraet');
}
function auge(x, r, anim) {
  return `<path d="M${x - 78} 110Q${x} 38 ${x + 78} 110Q${x} 176 ${x - 78} 110Z" fill="#fff" stroke="#26332e" stroke-width="4"/><circle cx="${x}" cy="108" r="36" fill="#5f8f7c"/><circle cx="${x}" cy="108" r="${r}" fill="#0c1210">${anim && !ruhig() ? '<animate attributeName="r" dur="3.6s" repeatCount="indefinite" values="21;21;8;8;21" keyTimes="0;.4;.48;.85;1"/>' : ''}</circle><circle cx="${x + 9}" cy="98" r="4" fill="#fff"/>`;
}
const ruhig = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
function koerper(marken, alt) {
  return svg('0 0 400 330', alt, `<g class="kb"><circle cx="200" cy="36" r="24"/><path d="M164 72H236L230 186H170Z" stroke-width="16" stroke-linejoin="round"/><path d="M156 80L128 184" stroke-width="22"/><path d="M244 80L272 184" stroke-width="22"/><path d="M184 194L178 312" stroke-width="28"/><path d="M216 194L222 312" stroke-width="28"/></g>` + marken);
}
const mk = (x, y, tx, t, anker) => `<path class="ml" d="M${x} ${y}L${tx + (anker === 'end' ? 4 : -4)} ${y}"/><circle class="mp" cx="${x}" cy="${y}" r="5"/><text class="mt" x="${tx}" y="${y + 5}" text-anchor="${anker}">${t}</text>`;

const ZEICHNUNG = {
  pose: a => svg('0 0 400 230', POSE_ALT, POSEN[a]()),
  monitor: a => monitor(Object.fromEntries(a.split(',').map(x => x.split('=')))),
  pupillen: a => { const [l, r] = { eng: [6, 6], weit: [29, 29], aniso: [28, 9], licht: [21, 21] }[a]; return svg('0 0 400 210', 'Zeichnung zweier Augen', `<rect width="400" height="210" rx="12" fill="#e9d3c2"/>` + auge(108, l, a === 'licht') + auge(292, r, a === 'licht')); },
  bz: a => svg('0 0 400 240', `Blutzuckermessgerät zeigt ${a} Milligramm pro Deziliter`, `<rect x="106" y="10" width="188" height="206" rx="34" fill="#24453a"/><rect x="190" y="206" width="20" height="30" fill="#f4f6f5" stroke="#24453a" stroke-width="2"/><rect x="126" y="34" width="148" height="104" rx="8" fill="#d5e3d2"/><text x="200" y="102" font-size="58" font-weight="700" text-anchor="middle" fill="#14221d">${a}</text><text x="200" y="126" font-size="15" text-anchor="middle" fill="#14221d">mg/dl</text><circle cx="200" cy="176" r="18" fill="#ffd84d"/>`),
  hdm: () => svg('0 0 400 240', 'Animierte Zeichnung einer Maßnahme mit zwei Personen', boden(216) + kopf(60, 194, 17) + L('M94 198H214', 26) + L('M222 200H350', 18) +
    `<g transform="translate(-20 0)"><g class="druck">${kopf(150, 48, 17, 'hf')}${L('M162 76L236 118', 26, 'h')}${L('M158 84L150 180', 11, 'h')}</g>${L('M240 128L212 206H262', 18, 'h')}</g>`),
  bolus: () => svg('0 0 400 240', 'Animierte Zeichnung einer Maßnahme mit zwei Personen', boden(224) + kopf(108, 74, 17) + L('M130 90L196 124', 26) + L('M202 132L196 176L200 214', 18) + L('M136 104L122 150L150 176', 9, 'p2') +
    kopf(262, 34, 17, 'hf') + L('M260 66L264 132', 26, 'h') + L('M262 140L250 214M268 140L284 214', 16, 'h') + `<g class="schlag">${L('M256 72L206 52L172 82', 11, 'h')}</g>` + L('M256 84L214 130L160 134', 9, 'h')),
  tourniquet: () => svg('0 0 400 230', 'Zeichnung eines Beins mit Wunde und einem angelegten Hilfsmittel', L('M40 110L230 110L360 124', 54) + `<ellipse cx="262" cy="112" rx="22" ry="11" fill="#c4242b"/><path d="M250 122q4 30 -2 46M268 122q3 20 0 32" stroke="#c4242b" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="132" y="76" width="30" height="70" rx="5" fill="#1d2623"/><rect x="100" y="98" width="94" height="10" rx="5" fill="#ffd84d" transform="rotate(-14 147 103)"/><rect x="138" y="86" width="18" height="34" rx="3" fill="none" stroke="#fff" stroke-width="3"/>`),
  aed: () => svg('0 0 400 240', 'Grünes Hinweisschild mit weißen Symbolen', `<rect x="90" y="10" width="220" height="220" rx="8" fill="#008850"/><path d="M192 200C96 138 104 70 148 66c24-2 38 14 44 30 6-16 20-32 44-30 44 4 52 72-44 134Z" fill="#fff"/><path d="M204 80l-34 54h22l-10 42 40-58h-24l14-38Z" fill="#008850"/><path d="M272 34v36M254 52h36" stroke="#fff" stroke-width="12"/>`),
  strom: () => svg('0 0 400 240', 'Gelbes dreieckiges Warnschild mit Blitz', `<path d="M200 22L312 212H88Z" fill="#ffd400" stroke="#111" stroke-width="12" stroke-linejoin="round"/><path d="M214 70L168 138H198L182 180L176 172L180 198L202 184L192 184L230 122H200L222 74Z" fill="#111"/>`),
  brand: () => svg('0 0 400 200', 'Drei Hautausschnitte: Rötung, Blasen, Verkohlung', ['I', 'II', 'III'].map((g, i) => { const x = 10 + i * 130; return `<rect x="${x}" y="20" width="120" height="120" rx="8" fill="#edc4ab"/>` + [`<circle cx="${x + 60}" cy="80" r="44" fill="#e0655a"/>`, `<circle cx="${x + 60}" cy="80" r="46" fill="#dc5a50"/><g fill="#f7dcb4" stroke="#b9473f" stroke-width="2"><circle cx="${x + 46}" cy="68" r="15"/><circle cx="${x + 78}" cy="84" r="11"/><circle cx="${x + 54}" cy="102" r="8"/></g>`, `<circle cx="${x + 60}" cy="80" r="48" fill="#b9473f"/><path d="M${x + 24} 78q14-34 40-28t32 26q-2 36-34 38t-38-36Z" fill="#241c1a"/>`][i] + `<text class="mt" x="${x + 60}" y="170" text-anchor="middle">Grad ${g}</text>`; }).join('')),
  schmerz: () => svg('0 0 400 190', 'Zahlenleiste von 0 bis 10 und fünf Gesichter', Array.from({ length: 11 }, (_, i) => `<rect x="${13 + i * 34}" y="16" width="34" height="40" fill="hsl(${120 - i * 12} 58% 44%)"/><text x="${30 + i * 34}" y="43" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">${i}</text>`).join('') +
    [14, 7, 0, -7, -14].map((k, i) => { const x = 48 + i * 76; return `<circle cx="${x}" cy="124" r="29" fill="#ffd84d" stroke="#26332e" stroke-width="3"/><circle cx="${x - 10}" cy="116" r="3.4" fill="#26332e"/><circle cx="${x + 10}" cy="116" r="3.4" fill="#26332e"/><path d="M${x - 13} ${134 - k / 3}q13 ${k} 26 0" fill="none" stroke="#26332e" stroke-width="3" stroke-linecap="round"/>`; }).join('')),
  lunge: () => svg('0 0 400 240', 'Zeichnung der Lunge mit verengten Bronchien', `<path d="M200 14V92M200 92L150 130M200 92L250 130" class="p2" stroke-width="16"/><path class="lu" d="M180 78C130 70 88 130 86 214C130 226 172 214 182 190Z"/><path class="lu" d="M220 78C270 70 312 130 314 214C270 226 228 214 218 190Z"/><g fill="none" stroke="#c4242b" stroke-width="6" stroke-linecap="round"><path d="M164 122L136 150M150 136L144 178M236 122L264 150M250 136L256 178"/></g>`),
  puls: () => koerper(mk(200, 66, 268, 'A. carotis', 'start') + mk(127, 182, 108, 'A. radialis', 'end') + mk(224, 200, 292, 'A. femoralis', 'start'), 'Körper mit den Taststellen der Pulse'),
  neuner: () => koerper(mk(200, 36, 268, 'Kopf 9 %', 'start') + mk(134, 124, 108, 'je Arm 9 %', 'end') + mk(200, 112, 278, 'Rumpf vorn 18 %', 'start') + mk(200, 150, 278, 'Rumpf hinten 18 %', 'start') + mk(200, 194, 108, 'Genital 1 %', 'end') + mk(222, 260, 268, 'je Bein 18 %', 'start'), 'Körper mit Prozentangaben der 9er-Regel'),
  blut: () => koerper(mk(200, 92, 292, 'Brust 4–5 l', 'start') + mk(200, 134, 292, 'Bauch 4–7 l', 'start') + mk(206, 178, 292, 'Becken bis 5 l', 'start') + mk(149, 106, 116, 'Oberarm 0,8 l', 'end') + mk(133, 162, 108, 'Unterarm 0,4 l', 'end') + mk(182, 226, 116, 'Oberschenkel 2 l', 'end') + mk(179, 292, 116, 'Unterschenkel 1 l', 'end'), 'Körper mit möglichem Blutverlust je Region')
};
function foto(n) { const f = FOTOS[n]; return `<img src="media/${n}.jpg" alt="${f.alt}">`; }
const quelleHtml = o => `<small class="quelle">Quelle: <a href="${o.u}" target="_blank" rel="noopener">${o.c}</a></small>`;

function media(m) {
  if (!m) return '';
  const i = m.indexOf(':'), art = i < 0 ? m : m.slice(0, i), arg = i < 0 ? '' : m.slice(i + 1);
  if (art === 'foto') return foto(arg) + quelleHtml(FOTOS[arg]);
  if (art === 'video') return `<video src="media/${arg}.mp4#t=0.1" controls playsinline preload="metadata" aria-label="${VIDEOS[arg].alt}"></video>` + quelleHtml(VIDEOS[arg]);
  if (art === 'paar') { const [a, b] = arg.split(','); return `<div class="paar"><figure>${foto(a)}<figcaption>Bild A</figcaption></figure><figure>${foto(b)}<figcaption>Bild B</figcaption></figure></div>` + quelleHtml(FOTOS[a]); }
  return ZEICHNUNG[art](arg);
}
