/* Selbst gezeichnete Abbildungen (SVG) und Einbindung der Fotos und des Videos.
   media('monitor:hf=126,rr=84/50') liefert HTML. Alternativtexte verraten in Fragen keine Lösung. */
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
function auge(x, r, anim) {
  return `<path d="M${x - 78} 110Q${x} 38 ${x + 78} 110Q${x} 176 ${x - 78} 110Z" fill="#fff" stroke="#26332e" stroke-width="4"/><circle cx="${x}" cy="108" r="36" fill="#5f8f7c"/><circle cx="${x}" cy="108" r="${r}" fill="#0c1210">${anim && !ruhig() ? '<animate attributeName="r" dur="3.6s" repeatCount="indefinite" values="21;21;8;8;21" keyTimes="0;.4;.48;.85;1"/>' : ''}</circle><circle cx="${x + 9}" cy="98" r="4" fill="#fff"/>`;
}
const ruhig = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
function koerper(marken, alt) {
  return svg('0 0 400 330', alt, `<g class="kb"><circle cx="200" cy="36" r="24"/><path d="M164 72H236L230 186H170Z" stroke-width="16" stroke-linejoin="round"/><path d="M156 80L128 184" stroke-width="22"/><path d="M244 80L272 184" stroke-width="22"/><path d="M184 194L178 312" stroke-width="28"/><path d="M216 194L222 312" stroke-width="28"/></g>` + marken);
}
const mk = (x, y, tx, t, anker) => `<path class="ml" d="M${x} ${y}L${tx + (anker === 'end' ? 4 : -4)} ${y}"/><circle class="mp" cx="${x}" cy="${y}" r="5"/><text class="mt" x="${tx}" y="${y + 5}" text-anchor="${anker}">${t}</text>`;

const ZEICHNUNG = {
  posen: a => `<div class="paar vier">${a.split(',').map((p, i) => `<figure>${ZEICHNUNG.pose(p)}<figcaption>Bild ${'ABCD'[i]}</figcaption></figure>`).join('')}</div>`,
  atmung: a => svg('0 0 400 240', 'Animierte Person im Liegen, daneben eine Uhr mit Sekundenzeiger', boden(206) + kopf(62, 182) + L('M210 190H340', 18) +
    `<path class="pf" d="M88 200V178Q150 150 216 180V200Z">${+a ? `<animate attributeName="d" dur="${60 / a}s" repeatCount="indefinite" values="M88 200V178Q150 158 216 180V200Z;M88 200V176Q150 116 216 180V200Z;M88 200V178Q150 158 216 180V200Z" keyTimes="0;.4;1"/>` : ''}</path>` +
    `<circle cx="320" cy="66" r="48" class="ha"/><path d="M320 24v9M320 99v9M278 66h9M353 66h9" class="ml"/><path d="M320 66V30" stroke="#c4242b" stroke-width="4" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 320 66" to="360 320 66" dur="60s" repeatCount="indefinite"/></path><circle cx="320" cy="66" r="5" fill="#c4242b"/>`),
  flaeche: a => { const v = a.split(','), c = t => v.includes(t) ? 'fill="#c4242b" stroke="#c4242b"' : 'class="kf"'; return svg('0 0 400 330', 'Körper von vorn mit rot markierten Flächen', `<g stroke-linecap="round"><circle ${c('kopf')} cx="200" cy="36" r="24"/><path ${c('rumpf')} d="M164 72H236L230 186H170Z" stroke-width="16" stroke-linejoin="round"/><path ${c('armr')} d="M144 82L118 184" stroke-width="22"/><path ${c('arml')} d="M256 82L282 184" stroke-width="22"/><path ${c('beinr')} d="M183 212L178 312" stroke-width="28"/><path ${c('beinl')} d="M217 212L222 312" stroke-width="28"/></g>`); },
  schmerzort: () => koerper(`<g fill="#c4242b"><circle cx="200" cy="100" r="26" opacity=".35"/><circle cx="200" cy="100" r="15"/><path d="M212 94L252 94L272 176" fill="none" stroke="#c4242b" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/><path d="M204 88L208 54" stroke="#c4242b" stroke-width="7" stroke-linecap="round" opacity=".75"/></g>`, 'Körper mit rot markiertem Schmerzbereich'),
  gesicht: () => svg('0 0 400 240', 'Gezeichnetes Gesicht von vorn', `<path d="M124 100Q124 20 200 20T276 100Q276 226 200 226T124 100Z" fill="#e9c3a6" stroke="#26332e" stroke-width="4"/><path d="M122 96Q126 10 200 12T278 96Q262 50 200 52T122 96Z" fill="#5a4636"/><g fill="#fff" stroke="#26332e" stroke-width="3"><path d="M150 104q17 -16 34 0q-17 14 -34 0Z"/><path d="M218 110q16 -7 34 2q-17 9 -34 -2Z"/></g><circle cx="167" cy="103" r="6" fill="#26332e"/><circle cx="235" cy="111" r="4.5" fill="#26332e"/><g fill="none" stroke="#26332e" stroke-width="4" stroke-linecap="round"><path d="M148 86q18 -10 36 0M216 94q18 -4 38 4M200 112v36q-6 6 -12 2M158 170Q180 188 204 180Q226 176 240 200"/></g>`),
  krampf: () => svg('0 0 400 230', 'Animierte Person am Boden, daneben ein Tisch', boden(206) + `<g class="krampf">${kopf(82, 184)}${L('M116 188H214', 26)}</g><g class="krampf k2">${L('M222 188L276 160L330 194', 18)}${L('M126 176L160 140L186 158', 10, 'p2')}</g><path d="M14 96H56M20 96V206M50 96V206" class="tisch"/>`),
  hdmfalsch: () => svg('0 0 400 240', 'Animierte Zeichnung einer Maßnahme mit zwei Personen', boden(216) + kopf(60, 194, 17) + L('M94 198H214', 26) + L('M222 200H350', 18) +
    `<g transform="translate(-20 0)">${kopf(150, 60, 17, 'hf')}${L('M162 88L236 124', 26, 'h')}<path class="h" stroke-width="11" d="M158 96L196 140L150 182">${'<animate attributeName="d" dur="1.1s" repeatCount="indefinite" values="M158 96L196 140L150 182;M158 96L182 142L150 188;M158 96L196 140L150 182"/>'}</path>${L('M240 132L212 206H262', 18, 'h')}</g>`),
  oberbauch: () => svg('0 0 400 240', 'Animierte Zeichnung einer Maßnahme mit zwei Personen', boden(226) + kopf(214, 34, 17, 'hf') + L('M218 66L222 136', 26, 'h') + L('M218 146L206 216M226 146L246 216', 16, 'h') +
    kopf(160, 48) + L('M166 80L184 142', 26) + L('M184 152L172 216M190 152L196 216', 16) + L('M160 86L134 116L140 146', 9, 'p2') + `<g class="stoss">${L('M212 74L198 124L160 118', 11, 'h')}</g>`),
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
  if (art === 'ton') return `<div class="ton"><span>Tonaufnahme anhören</span><audio src="media/${arg}.mp3" controls preload="metadata"></audio></div>` + quelleHtml(TOENE[arg]);
  if (art === 'paar') { const [a, b] = arg.split(','); return `<div class="paar"><figure>${foto(a)}<figcaption>Bild A</figcaption></figure><figure>${foto(b)}<figcaption>Bild B</figcaption></figure></div>` + quelleHtml(FOTOS[a]) + (FOTOS[b].u !== FOTOS[a].u ? quelleHtml(FOTOS[b]) : ''); }
  return ZEICHNUNG[art](arg);
}
