/* Lernkapitel. Eigene Formulierungen auf Grundlage des Kursskripts "Ausbildung zum Sanitätshelfer".
   Felder: id, g(ruppe), t(itel), kurz, text (HTML), sym, basis, erw, ablauf, merke, achtung, extra (HTML), m(edien), quelle (Skriptseite) */
const GRUPPEN = [
  { id: 'grund', t: 'Grundlagen', d: 'Untersuchen, fragen, messen' },
  { id: 'leben', t: 'Lebensrettung', d: 'Bewusstlosigkeit und Reanimation' },
  { id: 'innere', t: 'Innere Notfälle', d: 'Herz, Lunge, Gehirn, Stoffwechsel' },
  { id: 'trauma', t: 'Verletzungen', d: 'Vom Knochenbruch bis zum Polytrauma' },
  { id: 'umwelt', t: 'Strom, Hitze, Kälte, Gift', d: 'Gefahren von außen' },
  { id: 'wort', t: 'Fachsprache', d: 'Die wichtigsten Begriffe' }
];

const KAPITEL = [
{ id:'abcde', g:'grund', t:'Das ABCDE-Schema', kurz:'In fester Reihenfolge zuerst das behandeln, was am schnellsten tötet.', quelle:'5–6',
  text:`<p>Im Notfall ist wenig Zeit und viel Stress. Das ABCDE-Schema nimmt dir die Entscheidung ab, womit du anfängst: Du arbeitest <b>jeden</b> Patienten in derselben Reihenfolge ab. Der Grundsatz heißt <b>„Treat first what kills first“</b>. Ein verlegter Atemweg tötet schneller als ein Unterzucker, also kommt A vor D.</p>
  <p>Findest du ein Problem, behandelst du es <b>sofort</b>. Erst danach gehst du zum nächsten Buchstaben.</p>`,
  tabelle:{ kopf:['','Bedeutung','Das prüfst du','Das kannst du tun'], zeilen:[
   ['A','Airway<br>Atemweg','Atemwege frei? Droht Schwellung oder Verlegung? HWS verletzt?','Freimachen, absaugen, HWS immobilisieren'],
   ['B','Breathing<br>Belüftung','Atmung, Brustkorb, Halsvenen, Zyanose, SpO₂','Atemerleichternd lagern, Sauerstoff, Beatmung'],
   ['C','Circulation<br>Kreislauf','Puls, Recap-Zeit, Blutdruck, Blutungen, Becken und Oberschenkel','Druckverband, Tourniquet, Beckenschlinge, Volumen'],
   ['D','Disability<br>Neurologie','Pupillen, Blutzucker, Bewusstsein (GCS), Vergiftung','Ursache behandeln, z. B. Glukose'],
   ['E','Exposure<br>Ganzer Körper','Entkleiden, Bodycheck von Kopf bis Fuß','Vor Auskühlung schützen']]},
  extra:`<h3>Wann gilt xABCDE?</h3><p>Das kleine <b>x</b> steht für <i>exsanguination</i>, also Verbluten. Siehst du eine starke, unkontrollierte Blutung, stoppst du sie <b>vor A</b>: Ein freier Atemweg nützt nichts, wenn der Patient dabei verblutet. Mittel sind Druck mit der Hand, Druckverband, Tourniquet und Beckenschlinge.</p>
  <h3>Und danach?</h3><p>Es folgt eine kurze Befragung nach SAMPLER und OPQRST. Bei kritischen Patienten wiederholst du ABCDE regelmäßig (<b>Reevaluation</b>). So merkst du früh, wenn der Druckverband nicht hält oder der GCS sinkt. Auch die Übergabe gliederst du nach ABCDE.</p><h3>Tourniquet anlegen</h3>{{video:tourniquet}}`,
  merke:'Ein EKG ist sinnvoll, darf aber den Transport eines kritischen Patienten nie verzögern.', m:'tourniquet' },

{ id:'anamnese', g:'grund', t:'Patienten befragen: SAMPLER und OPQRST', kurz:'Zwei Merkwörter, damit du keine wichtige Frage vergisst.', quelle:'4, 7–8',
  text:`<p>Mit <b>SAMPLER</b> erfasst du die Vorgeschichte. Kann der Patient nicht antworten, fragst du Angehörige oder Zeugen (<b>Fremdanamnese</b>). SAMPLER <b>ergänzt</b> das ABCDE-Schema, es ersetzt es nicht.</p>`,
  tabelle:{ kopf:['','Steht für','Typische Frage'], zeilen:[
   ['S','Symptome','Was haben Sie für Beschwerden?'],['A','Allergien','Sind Allergien bekannt?'],['M','Medikation','Nehmen Sie regelmäßig etwas, z. B. Gerinnungshemmer? Vergessen? Drogen?'],
   ['P','Patientengeschichte','Vorerkrankungen? Kürzlich operiert?'],['L','Letzte Mahlzeit','Wann haben Sie zuletzt gegessen oder getrunken?'],['E','Ereignis','Was ist unmittelbar davor passiert?'],
   ['R','Risikofaktoren','Rauchen, Diabetes, Schwangerschaft, Alkohol?'],['(S)','Schwangerschaft','Bei Patientinnen im gebärfähigen Alter']]},
  extra:`<h3>OPQRST: den Schmerz genau beschreiben</h3>
  <div class="tab"><table><tbody>
  <tr><th>O</th><td><b>Onset</b></td><td>Wann und wie hat es begonnen, plötzlich oder langsam?</td></tr>
  <tr><th>P</th><td><b>Provocation / Palliation</b></td><td>Was macht es schlimmer, was lindert es?</td></tr>
  <tr><th>Q</th><td><b>Quality</b></td><td>Stechend, dumpf, drückend, brennend?</td></tr>
  <tr><th>R</th><td><b>Radiation</b></td><td>Wo genau? Strahlt es aus?</td></tr>
  <tr><th>S</th><td><b>Severity</b></td><td>Wie stark auf einer Skala bis 10?</td></tr>
  <tr><th>T</th><td><b>Time</b></td><td>Wie hat es sich über die Zeit verändert?</td></tr></tbody></table></div>
  <p>Der Verlauf verrät viel: eine Schmerzspitze am Anfang spricht für einen <b>Zerreißungsschmerz</b>, ein An- und Abschwellen für einen <b>Kolikschmerz</b>, eine langsame Zunahme für einen <b>Entzündungsschmerz</b>.</p>
  <h3>Schmerzskalen</h3><p>Die <b>NRS</b> (Numerische Rating-Skala) arbeitet mit Zahlen bis 10. Die <b>Smiley-Skala</b> hilft, wenn Zahlen schwerfallen, etwa bei Kindern.</p>`, m:'schmerz' },

{ id:'team', g:'grund', t:'Sofortmaßnahmen und Teamarbeit', kurz:'Was sofort zählt und wie ein Team unter Druck keine Fehler macht.', quelle:'7–8',
  text:`<p><b>Lebensrettende Sofortmaßnahmen</b> kann jeder ergreifen, und sie kommen vor allem anderen:</p><ul><li>starke Blutungen stillen</li><li>aus dem Gefahrenbereich retten</li><li>Seitenlage</li><li>Atemwege freimachen und freihalten</li></ul>`,
  extra:`<h3>Crew Resource Management (CRM)</h3><p>CRM heißt: kritische Situationen vermeiden und im Team bewältigen. Die meisten Fehler entstehen nicht durch fehlendes Wissen, sondern durch schlechte Absprache.</p>
  <h4>Vor dem Einsatz</h4><ul><li>fortbilden, Ausstattung kennen, seltene Lagen üben</li><li>klare Rollen: Führung, Koordination, Unterstützung</li><li>Aufgaben aussprechen, nicht voraussetzen</li></ul>
  <h4>Im Einsatz</h4><ol><li>Gesamtlage erfassen</li><li>Maßnahmen festlegen und priorisieren</li><li>früh weitere Hilfe anfordern</li><li>ständig miteinander reden und niemanden überlasten</li><li>Entwicklung beobachten und das eigene Vorgehen hinterfragen</li></ol>`,
  merke:'Eigenschutz zuerst. Ein verletzter Helfer hilft niemandem und braucht selbst Hilfe.' },

{ id:'normwerte', g:'grund', t:'Normwerte', kurz:'Nur wer das Normale kennt, erkennt das Gefährliche.', quelle:'9',
  text:`<p>Diese Werte kommen in fast jeder Prüfung vor. Lerne zuerst die Erwachsenen.</p>`,
  tabelle:{ kopf:['Erwachsene','Normwert'], zeilen:[['Herzfrequenz (HF)','60–80 pro Minute'],['Blutdruck (RR)','120/80 mmHg'],['&nbsp;&nbsp;systolisch','100–140 mmHg'],['&nbsp;&nbsp;diastolisch','60–100 mmHg'],['Atemfrequenz (AF)','8–15 pro Minute'],['Sauerstoffsättigung (SpO₂)','95–100 %'],['Blutzucker (BZ)','70–110 mg/dl'],['Recap-Zeit','unter 1 Sekunde'],['Beatmungsvolumen','500–800 ml'],['Blutvolumen','70–80 ml pro kg Körpergewicht']]},
  extra:`<h3>Blutdruck mit den Fingern schätzen</h3><p>Je weiter ein Puls vom Herzen entfernt ist, desto mehr Druck braucht er. Tastest du ihn am Handgelenk (<b>A. radialis</b>), liegt der systolische Wert über etwa <b>90</b>, in der Leiste (<b>A. femoralis</b>) über <b>70</b>, am Hals (<b>A. carotis</b>, liegend) über <b>50</b> mmHg. Das ist eine grobe Faustregel und ersetzt keine Messung.</p>
  <h3>Kinder</h3><p>Je kleiner das Kind, desto <b>schneller</b> Atmung und Puls und desto <b>niedriger</b> der Blutdruck.</p>
  <div class="tab"><table><thead><tr><th>Alter</th><th>AF/min</th><th>Volumen (ml)</th><th>HF/min</th><th>RR (mmHg)</th></tr></thead><tbody>
  <tr><td>Neugeborenes (&lt; 28 Tage)</td><td>40–60</td><td>20–40</td><td>125–160</td><td>60–70 / 40–50</td></tr>
  <tr><td>Säugling (1. Lebensjahr)</td><td>30</td><td>50–100</td><td>115–140</td><td>80–90 / 60–70</td></tr>
  <tr><td>Kleinkind (1–5 J.)</td><td>25</td><td>100–200</td><td>75–120</td><td>90–105 / 60–70</td></tr>
  <tr><td>Schulkind (6–13 J.)</td><td>20</td><td>200–400</td><td>85–110</td><td>95–120 / 60–75</td></tr>
  <tr><td>Jugendliche</td><td>15</td><td>400–700</td><td>60–100</td><td>100–120 / 60–80</td></tr></tbody></table></div>`,
  hinweis:'Andere Lehrbücher nennen teils andere Grenzen, zum Beispiel eine Recap-Zeit bis 2 Sekunden oder eine Atemfrequenz von 12 bis 20. Fragen in dieser App folgen den Werten aus deinem Skript.', m:'puls' },

{ id:'seitenlage', g:'leben', t:'Bewusstlos mit normaler Atmung: Seitenlage', kurz:'Wer bewusstlos ist und normal atmet, kommt auf die Seite.', quelle:'10',
  text:`<p>Bei Bewusstlosen erschlafft die Muskulatur. In Rückenlage kann die Zunge den Rachen verlegen, und Erbrochenes läuft in die Lunge. In der Seitenlage bleibt der Atemweg frei und Flüssigkeit fließt ab.</p>`,
  ablauf:['Eigenschutz, Überblick','Ansprechen und anfassen: keine Reaktion','Rückenlage, Atemwege freimachen, Mundraum ansehen','10 Sekunden Atemkontrolle, parallel Notruf','Normale Atmung: Seitenlage','Atmung ständig weiter prüfen'],
  basis:['Bei Verdacht auf Wirbelsäulenverletzung achsgerecht drehen','Wärmeerhalt','Bodycheck und Vitalparameter'], erw:['Absaugbereitschaft herstellen','O₂ über Brille 4 l','i.v.-Zugang vorbereiten'],
  merke:'Nach der Drehung kontrollierst du die Atmung sofort noch einmal und danach fortlaufend.', m:'pose:seite' },

{ id:'rea', g:'leben', t:'Reanimation', kurz:'Keine normale Atmung bedeutet: sofort drücken.', quelle:'11–12',
  text:`<p>Reagiert jemand nicht und atmet nicht normal, steht der Kreislauf still. Ohne Sauerstoff nimmt das Gehirn nach wenigen Minuten Schaden. Die Herzdruckmassage hält einen Notkreislauf aufrecht, bis der Defibrillator oder der Rettungsdienst übernimmt.</p>`,
  ablauf:['Eigenschutz, Überblick','Ansprechen, anfassen: keine Reaktion, „Hilfe!“ rufen','Rückenlage, Atemwege frei, 10 Sekunden Atemkontrolle','Keine normale Atmung: Notruf','Platz schaffen, harter Untergrund, Oberkörper frei','30 Herzdruckmassagen, dann 2 Beatmungsversuche','30:2 fortführen, AED holen und benutzen'],
  extra:`<h3>Helferwechsel</h3><p>Drücken ist anstrengend, und wer müde wird, drückt zu flach. Deshalb wechselt ihr <b>alle 2 Minuten</b>. Das entspricht 5 Zyklen oder jeder Analysephase des AED.</p>
  <h3>Reanimation im Team</h3><p>Ein Helfer drückt, der andere legt den AED an. Bis zur nächsten Analyse bereitet er am Kopf alles für die Beatmung vor: Absaugung, Maske und Beutel, Guedeltubus, Sauerstoff mit Reservoir. Danach werden zwei i.v.-Zugänge vorbereitet. Die Druckmassage läuft dabei möglichst ohne Pause.</p>
  <div class="bilder"><figure>{{foto:beatmungsbeutel}}<figcaption>1 Maske, 2 Filter, 3 Beatmungsbeutel</figcaption></figure><figure>{{foto:guedeltubus}}<figcaption>Guedeltuben in verschiedenen Größen</figcaption></figure></div>`,
  hinweis:'Ergänzung, steht nicht im Skript: Drucktiefe 5 bis 6 cm, Frequenz 100 bis 120 pro Minute, Druckpunkt in der Mitte der Brust. Den Brustkorb nach jedem Druck ganz entlasten.',
  merke:'Schnappatmung ist keine normale Atmung. Im Zweifel drücken.', m:'video:herzdruckmassage', m2:'hdm' },

{ id:'neuro', g:'leben', t:'Neurologische Diagnostik', kurz:'Bewusstsein in Zahlen fassen: GCS und Pupillen.', quelle:'13',
  text:`<p>Mit der <b>Glasgow-Coma-Skala</b> beschreibst du das Bewusstsein so, dass jeder dasselbe versteht. Du bewertest drei Bereiche und zählst jeweils die <b>beste</b> Reaktion. Das Maximum ist <b>15</b>, das Minimum <b>3</b>, denn auch „keine Antwort“ zählt einen Punkt.</p>`,
  tabelle:{ kopf:['Punkte','Augen öffnen','Sprache','Bewegung'], zeilen:[['6','','','befolgt Aufforderung'],['5','','orientiert','gezielte Schmerzabwehr'],['4','spontan','verwirrt','normale Beugeabwehr'],['3','auf Ansprache','„Wortsalat“','Beugesynergismen'],['2','auf Schmerzreiz','unspezifische Laute','Strecksynergismen'],['1','keine Antwort','keine Antwort','keine Antwort']]},
  extra:`<h3>Pupillen</h3><p>Leuchtest du in ein Auge, müssen sich <b>beide</b> Pupillen zügig verengen. <b>Miosis</b> ist die enge, <b>Mydriasis</b> die weite Pupille. Sind sie unterschiedlich groß, kann das auf einen Schaden im Gehirn hinweisen.</p>
  <h3>Bewusstseinsgrade</h3><ul><li><b>somnolent:</b> schläfrig</li><li><b>soporös:</b> nur durch Schmerzreiz erweckbar</li><li><b>komatös:</b> tief bewusstlos</li></ul>`,
  merke:'Eselsbrücke: Miosis ist das kürzere Wort und die kleinere Pupille. Augen 4, Sprache 5, Motorik 6.', m:'pupillen:licht' },

{ id:'krampf', g:'innere', t:'Generalisierter Krampfanfall', kurz:'Nicht festhalten, sondern schützen und die Zeit stoppen.', quelle:'14',
  text:`<p>Beim generalisierten Anfall entladen sich Nervenzellen im ganzen Gehirn gleichzeitig. Oft beginnt es mit einem Schrei und dem Sturz. Dann wird der Körper steif (<b>tonisch</b>), danach zuckt er häufig rhythmisch (<b>klonisch</b>). Meist endet der Anfall von selbst.</p>`,
  sym:['Initialschrei, Tonusverlust','tonische, ggf. klonische Krämpfe','beeinträchtigte Atmung, Zyanose','Speichelfluss, „Schaum“','Einnässen, Einkoten'],
  basis:['Krampfen lassen, nicht festhalten','Kopf und Körper vor Verletzungen schützen','Reize minimieren','Beginn, Ende und Dauer notieren','ABCDE, SAMPLER, Blutzucker messen'],
  erw:['O₂ über Brille 4 l oder Maske 6–12 l','Vitalparameter engmaschig','Infusion vorbereiten, langsam infundieren'],
  extra:`<h3>Nach dem Anfall</h3><p><b>Bewusstlos und normale Atmung:</b> Seitenlage, Bodycheck, O₂ (Brille 4 l oder Maske als „Dusche“ 6–15 l).</p><p><b>Ansprechbar:</b> Lagerung nach Blutdruck. Systolisch über 130 mmHg Oberkörper 30° hoch, unter 130 mmHg flach. Bodycheck, O₂ über Maske 6–12 l.</p>`,
  achtung:'Nie etwas zwischen die Zähne schieben.' , merke:'Auch ein Unterzucker kann einen Krampfanfall auslösen. Darum gehört die BZ-Messung immer dazu.' },

{ id:'apoplex', g:'innere', t:'Apoplex (Schlaganfall)', kurz:'Plötzliche neurologische Ausfälle: Jede Minute kostet Hirngewebe.', quelle:'15',
  text:`<p>Beim Schlaganfall wird ein Teil des Gehirns nicht mehr durchblutet, meist durch ein verstopftes Gefäß, seltener durch eine Blutung. Vor Ort kannst du beides nicht unterscheiden. Entscheidend sind Erkennen, Notruf und der genaue Beginn der Symptome.</p>`,
  sym:['Neurologische Störungen','(Halbseiten-)Lähmung','Sehstörungen','Kopfschmerzen','Pupillendifferenz','Bewusstseinseintrübung','Angst, Einnässen'],
  basis:['RR syst. über 130 mmHg: Oberkörper 30° hoch','RR syst. unter 130 mmHg: flach lagern','gelähmte Körperseite polstern','ABCDE, SAMPLER, Blutzucker messen'], erw:['O₂ über Maske 6–12 l','Vitalparameter engmaschig','Infusion vorbereiten, Tempo nach RR'],
  extra:`<h3>Warum nach Blutdruck lagern?</h3><p>Bei hohem Druck entlastet der erhöhte Oberkörper das Gehirn. Bei niedrigem Druck käme so zu wenig Blut oben an, deshalb flach.</p>`,
  merke:'Unterzucker kann einen Schlaganfall täuschend echt nachahmen. Immer BZ messen.', m:'pose:ok30' },

{ id:'atemweg', g:'innere', t:'Verlegung der Atemwege (Bolus)', kurz:'Husten, schlagen, drücken, in genau dieser Reihenfolge.', quelle:'16',
  text:`<p>Ein Fremdkörper steckt im Atemweg. Solange der Patient kräftig hustet, ist das Husten wirksamer als alles, was du tun kannst. Erst wenn es nicht hilft, greifst du ein.</p>`,
  sym:['Atemnot','inspiratorischer Stridor (Pfeifen beim Einatmen)','Erregung, Angst, Panik','Zyanose'],
  ablauf:['Fragen: „Sind Sie am Ersticken?“','Zum Husten auffordern','Bis zu 5 Schläge zwischen die Schulterblätter','Im Wechsel mit 5 Oberbauchkompressionen'],
  extra:`<h3>Es hat geklappt</h3><p>Trotzdem Notruf. Atemerleichternd sitzen lassen, Frischluft, enge Kleidung öffnen, ABCDE und SAMPLER, O₂ über Maske 6–12 l.</p>
  <h3>Der Patient wird bewusstlos</h3><p>Rückenlage, <b>Mundraum inspizieren</b>, Atemwege freimachen, 10 Sekunden Atemkontrolle. Keine normale Atmung: Notruf und Herz-Lungen-Wiederbelebung. Im Team schaut der Helfer am Kopf <b>nach jeweils 30 Druckmassagen</b> erneut in den Mund.</p><h3>Oberbauchkompression</h3>{{oberbauch}}`,
  hinweis:'Ergänzung: Nach Oberbauchkompressionen gehört der Patient immer in ärztliche Kontrolle, weil innere Organe verletzt sein können. Bei Säuglingen werden sie nicht angewendet.', m:'bolus' },

{ id:'herz', g:'innere', t:'Herzinfarkt', kurz:'Druck auf der Brust, Todesangst, kalter Schweiß.', quelle:'17',
  text:`<p>Ein Herzkranzgefäß ist verschlossen, der Herzmuskel dahinter stirbt ab. Typisch ist ein drückender Schmerz <b>hinter dem Brustbein</b> (retrosternal), der ausstrahlt, etwa in Arm, Kiefer oder Rücken.</p>`,
  sym:['Todesangst, Panik','retrosternaler, ausstrahlender Druckschmerz','Engegefühl, Atemnot','Übelkeit, Erbrechen','Schocksymptomatik, Zyanose'],
  basis:['Atemerleichternde Sitzposition','Frischluft, enge Kleidung öffnen','Atemanweisungen geben, beruhigen','bei eigenen Medikamenten helfen','ABCDE, SAMPLER'],
  erw:['SpO₂ über 94 %: kein Sauerstoff','sonst Maske 6–12 l, Ziel 94–96 %','Infusion vorbereiten, langsam infundieren'],
  extra:`<h3>Angina pectoris</h3><p>„Brustenge“: anfallsartiger Schmerz durch <b>verengte</b> Herzkranzgefäße. Sie kann einen Infarkt ankündigen. Die Grunderkrankung heißt <b>koronare Herzkrankheit (KHK)</b>.</p>`,
  achtung:'Keine Schocklage, auch nicht bei Schockzeichen. Das zurückströmende Blut überlastet das geschwächte Herz.', m:'pose:sitz' },

{ id:'hypertonie', g:'innere', t:'Hypertonie', kurz:'Zu hoher Blutdruck: Krise oder Notfall?', quelle:'18',
  text:`<p>Bluthochdruck selbst spürt man oft nicht. Gefährlich wird es, wenn der Druck sehr hoch ist und <b>Organe</b> leiden. Genau das trennt Krise und Notfall.</p>`,
  sym:['Kopfschmerzen','Nasenbluten','Sehstörungen','Atemnot','neurologische Störungen'],
  tabelle:{kopf:['RR systolisch','Weitere Symptome','Bezeichnung'],zeilen:[['140–220 mmHg','','Hypertonie'],['über 220 mmHg','nein','Hypertensive Krise'],['über 220 mmHg','ja','Hypertensiver Notfall']]},
  basis:['Oberkörper 30° hoch lagern','ABCDE, SAMPLER'], erw:['O₂ über Maske 6 l','Vitalparameter engmaschig','Infusion vorbereiten, langsam infundieren'],
  achtung:'Es droht ein Lungenödem. Deshalb Infusionen nur langsam.', m:'monitor:hf=96,rr=235/125,spo2=95,af=18', hinweis:'Andere Quellen setzen die Grenze niedriger an, meist bei 180 mmHg. Fragen in dieser App folgen dem Skript.' },

{ id:'asthma', g:'innere', t:'Asthma bronchiale', kurz:'Die Luft geht rein, aber nicht mehr richtig raus.', quelle:'19',
  text:`<p>Die Bronchien verkrampfen, schwellen an und bilden zähen Schleim. Das <b>Ausatmen</b> wird schwer, man hört ein Pfeifen (<b>exspiratorischer Stridor</b>). Auslöser sind oft Allergene, Kälte, Anstrengung oder Stress.</p>`,
  sym:['Atemnot','exspiratorischer Stridor','Einsatz der Atemhilfsmuskulatur','Angst, Panik','Zyanose'],
  basis:['Atemerleichternde Sitzposition','Lippenbremse anleiten','Frischluft, dabei auf Allergene achten','Auslöser entfernen','beim eigenen Spray helfen','ABCDE, SAMPLER'], erw:['O₂ über Maske 6 l','Verneblermaske vorbereiten','Infusion vorbereiten, langsam infundieren'],
  extra:`<h3>Was macht die Lippenbremse?</h3><p>Der Patient atmet langsam gegen locker geschlossene Lippen aus. Der Druck hält die Bronchien offen, und verbrauchte Luft kann entweichen.</p>
  <h3>Zwei Geräusche unterscheiden</h3><p><b>In</b>spiratorisch, beim Einatmen: Engstelle <b>oben</b>, z. B. Fremdkörper oder allergische Schwellung. <b>Ex</b>spiratorisch, beim Ausatmen: Engstelle <b>unten</b> in den Bronchien, z. B. Asthma.</p>{{ton:giemen}}<p class="klein">So klingt Giemen, das Pfeifen bei verengten Bronchien.</p>{{ton:stridor}}<p class="klein">Zum Vergleich: Stridor bei einer Engstelle in den oberen Atemwegen.</p>`, m:'lunge' },

{ id:'oedem', g:'innere', t:'Lungenödem', kurz:'Flüssigkeit in der Lunge, oft durch ein schwaches Herz.', quelle:'20',
  text:`<p>Pumpt das linke Herz zu schwach, staut sich Blut in die Lunge zurück. Flüssigkeit tritt in die Lungenbläschen, der Patient „ertrinkt innerlich“. Du hörst es oft schon ohne Stethoskop <b>rasseln</b>.</p>`,
  sym:['Atemnot','rasselndes Atemgeräusch','blutiger, schaumiger Auswurf','blass, Zyanose','Angst, Panik','Schocksymptomatik'],
  basis:['Aufrechte, atemerleichternde Sitzposition','Beruhigen','ABCDE, SAMPLER'], erw:['O₂ über Maske 12–15 l','Absaugbereitschaft','Infusion vorbereiten, nur langsam infundieren'],
  extra:`<h3>So klingen Rasselgeräusche</h3>{{ton:rasseln}}<p class="klein">Aufnahme bei einer Lungenentzündung. Feuchtes Rasseln entsteht durch Flüssigkeit in der Lunge.</p>`,
  achtung:'Nie flach oder mit erhöhten Beinen lagern. Mehr Blut in der Lunge verschlimmert das Ödem.', m:'pose:sitz' },

{ id:'allergie', g:'innere', t:'Allergischer Schock', kurz:'Das Immunsystem überreagiert, Gefäße werden weit, Atemwege schwellen zu.', quelle:'21',
  text:`<p>Zwei Dinge sind gleichzeitig gefährlich: Die Gefäße erweitern sich, der <b>Blutdruck fällt</b>. Und die Schleimhäute schwellen, die <b>Atemwege werden eng</b>. Die Lagerung muss beides berücksichtigen.</p>`,
  sym:['Hauterscheinungen (Rötung, Quaddeln)','Atemnot, inspiratorischer Stridor','Schocksymptomatik','Todesangst, Panik','Zyanose'],
  basis:['Allergen entfernen, z. B. Stachel','Klappmesserlage: Oberkörper 45°, Beine erhöht','Frischluft, enge Kleidung öffnen','Hals kühlen, ggf. auch die Kontaktstelle','bei eigenen Medikamenten helfen (Notfallset)','ABCDE, SAMPLER'], erw:['O₂ über Maske 15 l','2 Infusionen vorbereiten, zügig infundieren'],
  merke:'Klappmesser: Oberkörper hoch für die Atmung, Beine hoch für den Kreislauf.', m:'pose:klapp' },

{ id:'schock', g:'innere', t:'Schock', kurz:'Schneller Puls, niedriger Blutdruck: Die Organe bekommen zu wenig Blut.', quelle:'22, 37',
  text:`<p>Im Schock reicht das Blut nicht mehr für alle Organe. Der Körper steuert gegen: Das Herz schlägt schneller, und die Gefäße in Haut, Armen und Beinen ziehen sich zusammen. Deshalb ist der Patient <b>blass, kalt und schweißig</b>.</p>`,
  sym:['HF über 100/min','RR systolisch unter 100 mmHg','Blässe, Zyanose','kaltschweißig, Zittern','unruhig, verwirrt','Bewusstseinseintrübung'],
  basis:['Schocklage: Beine hoch, wenn nichts dagegen spricht','Wärmeerhalt','ABCDE, SAMPLER'], erw:['O₂ über Maske 6–12 l','2 Infusionen vorbereiten, zügig infundieren'],
  extra:`<h3>Keine Schocklage bei</h3><ul><li>kardiogenem Schock (Herz)</li><li>allergischem Schock (dort Klappmesserlage)</li><li>bestimmten Verletzungen oder Erkrankungen</li></ul>
  <h3>So viel Blut kann verloren gehen</h3><p>Ein Erwachsener mit 70 kg hat rund 5 bis 6 Liter Blut. Innere Blutungen siehst du nicht, deshalb musst du die Mengen kennen: Unterarm 0,4 l, Oberarm 0,8 l, Unterschenkel 1 l, Oberschenkel 2 l, Becken bis 5 l, Brust 4–5 l, Bauch 4–7 l.</p>{{blut}}`,
  merke:'Puls höher als der systolische Blutdruck? Dann ist der Patient hochgradig schockverdächtig.', m:'pose:schock' },

{ id:'gi', g:'innere', t:'Gastrointestinale Blutung', kurz:'Blut aus Magen oder Darm: Die Farbe verrät die Quelle.', quelle:'31',
  text:`<p>Blut, das mit Magensäure in Kontakt war, wird dunkel und krümelig wie <b>Kaffeesatz</b>. Auf dem Weg durch den Darm wird daraus schwarzer <b>Teerstuhl</b>. Helles Blut spricht für eine frische Blutung.</p>`,
  sym:['Bluterbrechen, hell oder wie Kaffeesatz','Teerstuhl, Blut aus dem Rektum','Bluthusten','harte Bauchdecke, Schmerzen','Schocksymptomatik, Zyanose'],
  basis:['ohne Schock: Oberkörper 30° hoch, Knierolle','mit Schockzeichen: flach, seitlich lagern','ABCDE, SAMPLER'], erw:['O₂ über Maske 8–12 l','1–2 Infusionen vorbereiten, Tempo nach RR'],
  merke:'Seitlich lagern, damit erbrochenes Blut abfließen kann.' },

{ id:'hypogly', g:'innere', t:'Hypoglykämie (Unterzucker)', kurz:'Das Gehirn hat keinen Treibstoff mehr. Messen und Zucker geben.', quelle:'34',
  text:`<p>Das Gehirn lebt fast nur von Zucker. Fällt der Blutzucker unter den Normbereich von 70–110 mg/dl, wird der Patient unruhig, verwirrt und schließlich bewusstlos. Gefährdet sind vor allem Diabetiker, oft nach Anstrengung oder ausgelassener Mahlzeit.</p>`,
  sym:['Heißhunger','Unruhe, Verwirrtheit','Kopfschmerzen','Bewusstseinseintrübung','Schocksymptomatik','oft nach Anstrengung'],
  basis:['Oberkörper 30° hoch lagern','bewusstseinsklar: Zucker zu essen oder trinken geben','ABCDE, SAMPLER, Blutzucker messen'], erw:['O₂ über Maske 6–8 l','BZ alle 5 Minuten kontrollieren','Infusion vorbereiten'],
  achtung:'Hier weicht die App vom Skript ab. Das Skript nennt auch bei Bewusstseinstrübung und Bewusstlosigkeit Traubenzucker oder Gel in die Wangentasche. Nach gängigen Erste-Hilfe-Empfehlungen gibst du Bewusstlosen nichts in den Mund, weil sie es einatmen können. Frag deine Ausbilder, was in eurer Prüfung gilt. Die App stellt dazu keine Prüfungsfrage.', m:'bz:42' },

{ id:'extrem', g:'trauma', t:'Extremitätentrauma', kurz:'Arme und Beine: ruhigstellen und DMS prüfen.', quelle:'23',
  text:`<p>Ein Bruch ist <b>sicher</b>, wenn der Arm oder das Bein falsch steht, sich an falscher Stelle bewegt oder knirscht (<b>Krepitation</b>). Schmerz, Schwellung und Bluterguss sind unsichere Zeichen. Knirschen suchst du nie absichtlich.</p>`,
  sym:['Schmerzen, Schwellung, Hämatom','Bewegungseinschränkung','Fehlstellung, abnorme Beweglichkeit','Krepitation','Wunden, Schocksymptomatik'],
  basis:['Blutung stillen, Wunden versorgen','Extremität immobilisieren und hochlagern','geschlossene Verletzungen kühlen','Bodycheck, DMS prüfen','Schocklage, wenn nichts dagegen spricht','ABCDE, SAMPLER'], erw:['O₂ über Maske 6–12 l','1–2 Infusionen vorbereiten, Tempo nach RR'],
  merke:'DMS heißt Durchblutung, Motorik, Sensibilität. Immer vor und nach dem Schienen prüfen.', m:'tourniquet' },

{ id:'sht', g:'trauma', t:'Schädel-Hirn-Trauma', kurz:'Auch wer wieder klar wirkt, kann in Lebensgefahr sein.', quelle:'24',
  text:`<p>Eine Blutung im Schädel braucht Platz, den es nicht gibt. Der Druck steigt und quetscht das Gehirn. Tückisch ist das <b>freie Intervall</b>: Der Patient ist kurz bewusstlos, wirkt dann wieder normal und trübt später plötzlich ein.</p>`,
  sym:['Wunde, Blut- oder Liquoraustritt','Bewusstseinseintrübung, freies Intervall','Pupillendifferenz','Übelkeit, Erbrechen','Atemstörung, verändertes Atemmuster','Unruhe, Blässe, Zyanose'],
  basis:['HWS immobilisieren','RR syst. über 130 mmHg: Oberkörper 30° hoch','RR syst. unter 130 mmHg: flach','offenes SHT oder Polytrauma: flach','Bodycheck, Wunden versorgen','ABCDE, SAMPLER'], erw:['O₂ über Maske 6–12 l','1–2 Infusionen vorbereiten, Tempo nach RR'],
  merke:'Bei jedem Schädel-Hirn-Trauma an die Halswirbelsäule denken.', extra:`<h3>Seitenunterschied der Pupillen</h3><div class="bilder"><figure>{{foto:pupillen}}<figcaption>Anisokorie: Die Pupillen sind unterschiedlich groß.</figcaption></figure></div>`, m:'pupillen:aniso' },

{ id:'thorax', g:'trauma', t:'Thoraxtrauma', kurz:'Verletzter Brustkorb: Die Atmung steht im Mittelpunkt.', quelle:'25',
  text:`<p>Gebrochene Rippen können die Lunge anstechen. Gelangt Luft in den Raum zwischen Lunge und Brustwand, fällt die Lunge zusammen (Pneumothorax). Dann hörst du auf dieser Seite <b>kein oder ein schwaches Atemgeräusch</b>.</p>`,
  sym:['Schmerzen beim Atmen, Atemstörung','fehlendes oder schwaches Atemgeräusch','abnorme, atemabhängige Bewegungen','Wunden, Auswurf','Zyanose, Schocksymptomatik','Bewusstseinseintrübung'],
  basis:['Atemerleichternde Sitzposition','bei Polytrauma: immobilisieren, flach lagern','Oberkörper entkleiden, Bodycheck','Frischluft, Wunden versorgen','ABCDE, SAMPLER'], erw:['O₂ über Maske 12–15 l','1–2 Infusionen vorbereiten, Tempo nach RR'],
  extra:`{{foto:pneumothorax}}<p class="klein">Links im Bild die gesunde, rechts die zusammengefallene Lunge.</p>`,
  merke:'Ohne freien Oberkörper übersiehst du die Verletzung.' },

{ id:'abdomen', g:'trauma', t:'Abdominaltrauma', kurz:'Der Bauch kann mehrere Liter Blut verstecken.', quelle:'26',
  text:`<p>Reißen Milz oder Leber, blutet es unsichtbar in den Bauchraum, möglich sind <b>4 bis 7 Liter</b>. Eine harte Bauchdecke mit <b>Abwehrspannung</b> ist ein Alarmzeichen.</p>`,
  sym:['harte Bauchdecke, Abwehrspannung','Schmerzen, Hämatome, Wunden','beeinträchtigte Atmung','Schocksymptomatik, Zyanose'],
  basis:['Flach lagern mit Knierolle','bei Polytrauma: immobilisieren, flach lagern','Bodycheck, Wunden versorgen','ABCDE, SAMPLER'], erw:['O₂ über Maske 8–12 l','1–2 Infusionen vorbereiten, Tempo nach RR'],
  merke:'Die Knierolle entspannt die Bauchdecke und lindert den Schmerz.', m:'pose:knie' },

{ id:'poly', g:'trauma', t:'Polytrauma', kurz:'Mehrere Verletzungen, mindestens eine oder alle zusammen lebensbedrohlich.', quelle:'29',
  text:`<p>Nach Tscherne ist ein Polytrauma die <b>gleichzeitige</b> Verletzung mehrerer Körperregionen, wobei mindestens eine Verletzung <b>oder die Kombination</b> lebensbedrohlich ist. Zwei gebrochene Finger sind also kein Polytrauma.</p>`,
  ablauf:['Lebensbedrohliche Blutung: zuerst stillen','A: Atemwege, HWS-Immobilisation, Absaugbereitschaft','B: Atmung beurteilen, abhören, SpO₂, O₂-Gabe','C: Radialispuls, Blutungen, HF/RR, venöser Zugang','D: Neurologischer Status, BZ, Pupillen','E: Entkleiden, Bodycheck, Wärmeerhalt, Frakturen ruhigstellen'],
  extra:`<p>Am Ende entscheidest du: <b>kritisch oder nicht kritisch?</b> Danach läuft das Monitoring weiter, und erst wenn Zeit ist, folgt eine gründliche SAMPLER-Anamnese.</p><h3>Beckenschlinge</h3><p>Ein gebrochenes Becken kann bis zu 5 Liter Blut verlieren. Die Schlinge drückt es zusammen und bremst die Blutung.</p>{{video:beckenschlinge}}`,
  merke:'Jedes Problem wird sofort behandelt. Erst dann kommt der nächste Buchstabe.', m:'monitor:hf=128,rr=82/50,spo2=90,af=26' },

{ id:'klemm', g:'trauma', t:'Eingeklemmte Person im Fahrzeug', kurz:'Zwei Fragen entscheiden: Reagiert die Person? Ist der Radialispuls gut tastbar?', quelle:'30',
  text:`<p>Du musst schnell entscheiden, ob Zeit für eine schonende Rettung bleibt.</p>`,
  ablauf:['Zugang schaffen','Ansprechen, anfassen','Keine Reaktion: Crash-Rettung','Reaktion: Radialispuls prüfen','Puls nicht gut tastbar, also instabil: Crash-Rettung','Puls gut tastbar, also stabil: Basisversorgung unter 3 Minuten, dann Rettung mit innerem Retter'],
  extra:`<h3>Basisversorgung in unter 3 Minuten</h3><ul><li>HWS immobilisieren</li><li>O₂ über Maske 12–15 l</li><li>Blutung stillen</li><li>Bodycheck und neurologischer Status</li></ul><p>Der <b>Notarzt</b> wägt ab: schnelle Rettung (Zeitfenster bis 20 Minuten) oder schonende Rettung mit mehr Zeit.</p>`,
  merke:'Crash-Rettung heißt: Leben geht vor Schonung.' },

{ id:'strom', g:'umwelt', t:'Stromunfall', kurz:'Erst Strom weg, dann helfen.', quelle:'27–28',
  text:`<p>Strom kann das Herz aus dem Takt bringen, auch noch Stunden später. Deshalb muss jeder Patient zum Arzt, selbst wenn es ihm gut geht. Die Grenze zwischen Nieder- und Hochspannung liegt bei <b>1000 Volt</b>.</p>`,
  tabelle:{kopf:['','Niederspannung (Haushalt)','Hochspannung (über 1000 V)'],zeilen:[['Hauptgefahr','Herzrhythmusstörungen','schwere Verbrennungen, Verkohlung'],['Rettung','nach Abschalten des Stroms','nur Feuerwehr oder VDE-Fachleute'],['Patient','verkrampft am Leiter','„klebt“ am Leiter, Strommarken'],['O₂','Maske 8–12 l','ja'],['Infusion','1–2, Tempo nach RR','Volumenersatz 500–1000 ml']]},
  basis:['Eigenschutz','Oberkörper hochlagern, Wärmeerhalt','Bodycheck (Sturzverletzungen!), Wunden versorgen','ABCDE, SAMPLER','Vorstellung beim Arzt'], erw:['Vitalparameter engmaschig','körperliche und neurologische Untersuchung'],
  achtung:'Hochspannung: 1 cm Abstand je 1000 Volt, mindestens aber 5 Meter. Strom kann überspringen, ohne dass du etwas berührst.', m:'strom' },

{ id:'brand', g:'umwelt', t:'Verbrennungen und Verbrühungen', kurz:'Löschen, abkühlen, Fläche schätzen.', quelle:'32',
  text:`<p>Zuerst muss die Hitze weg, sonst schädigt sie das Gewebe weiter. Über große Wundflächen verliert der Körper viel Flüssigkeit, deshalb droht ein Schock.</p>`,
  tabelle:{kopf:['Grad','Aussehen'],zeilen:[['I','Rötung, Schwellung'],['II','Blasenbildung'],['III','Verkohlung']]},
  basis:['Eigenschutz','Patient löschen: Decke nur im Liegen, Feuerlöscher nie ins Gesicht','Verbrühung: heiße Kleidung entfernen, abkühlen','Schocklage, wenn nichts dagegen spricht','Wunden versorgen','ABCDE, SAMPLER'], erw:['O₂ über Maske 8–12 l','2 Infusionen vorbereiten, zügig infundieren'],
  extra:`<h3>Die 9er-Regel (Erwachsene)</h3><p>So schätzt du die verbrannte Körperoberfläche (KOF): Kopf 9 %, je Arm 9 %, Rumpf vorn 18 %, Rumpf hinten 18 %, je Bein 18 %, Genitalbereich 1 %. Zusammen 100 %.</p>{{neuner}}`,
  hinweis:'Ergänzung: Gekühlt werden nur kleine Flächen mit handwarmem bis kühlem Wasser, kein Eis. Großflächiges Kühlen führt zur Unterkühlung. Eingebrannte Kleidung bleibt auf der Haut.', m:'brand' },

{ id:'kaelte', g:'umwelt', t:'Hypothermie (Unterkühlung)', kurz:'Orientiert: aktiv aufwärmen. Eingetrübt: möglichst nicht bewegen.', quelle:'33',
  text:`<p>Zuerst zittert der Körper, um Wärme zu erzeugen. Kühlt er weiter aus, hört das Zittern auf und das Schmerzempfinden verschwindet. Dann wird es lebensgefährlich. Entscheidend ist die Frage: <b>Ist der Patient orientiert und kann sich normal bewegen?</b></p>`,
  sym:['Zittern','kalte, blasse Haut','Schmerzen an Händen und Füßen, später kein Schmerzempfinden','träge Pupillenreflexe','Bewusstseinseintrübung'],
  tabelle:{kopf:['','Ja, orientiert','Nein, eingetrübt'],zeilen:[['Lage','Bewegung erlaubt','Horizontallage!'],['Wärme','Wärmeerhalt','Wärmeerhalt'],['Trinken','handwarm und gezuckert','nichts'],['Messen','Vitalparameter','Vitalparameter und BZ'],['Erweitert','','O₂ über Maske 6–15 l, warme Infusion']]},
  achtung:'Schwer Unterkühlte nicht aufsetzen oder herumlaufen lassen: Kaltes Blut aus Armen und Beinen strömt sonst zum Herzen und kann es zum Stillstand bringen.' },

{ id:'gift', g:'umwelt', t:'Vergiftungen', kurz:'Kein Erbrechen auslösen, Giftreste aufheben, Giftnotruf anrufen.', quelle:'35',
  text:`<p>Gifte gelangen über Mund, Lunge oder Haut in den Körper. Die Symptome sind sehr verschieden, darum zählt vor allem das Drumherum: Was wurde wann in welcher Menge aufgenommen?</p>`,
  sym:['Übelkeit, Erbrechen, Durchfall','Atemnot','Bewusstseinseintrübung','Schocksymptomatik'],
  basis:['Eigenschutz','Ursache beseitigen','Lagerung nach Wunsch und Symptomen','Giftreste und Erbrochenes sicherstellen','Giftinformation Bayern: 089 / 19 240','ABCDE, SAMPLER'], erw:['O₂ über Maske 6–15 l','Infusion vorbereiten, Tempo nach RR'],
  achtung:'Bei verschlucktem Gift kein Erbrechen auslösen und nicht verdünnen. Ätzendes würde die Speiseröhre ein zweites Mal verletzen.' },

{ id:'vokabeln', g:'wort', t:'Vokabular', kurz:'Begriffe, die du in Übergabe und Prüfung brauchst.', quelle:'36–37',
  text:`<p>Viele Begriffe sind Baukästen. <b>Hyper-</b> heißt zu viel, <b>Hypo-</b> zu wenig, <b>Tachy-</b> schnell, <b>Brady-</b> langsam, <b>A-</b> ohne, <b>Anti-</b> gegen. So wird aus „-pnoe“ (Atmung) und „tachy“ die schnelle Atmung.</p>`,
  vokabeln:[['Atmung und Kreislauf',[['Apnoe','Atemstillstand'],['Bradypnoe','langsame Atmung'],['Tachypnoe','schnelle Atmung'],['Hyperventilation','übermäßige Atmung'],['Bradykardie','langsamer Herzschlag'],['Tachykardie','schneller Herzschlag'],['arrhythmisch','unregelmäßig'],['Hypertonie','Bluthochdruck'],['Hypotonie','niedriger Blutdruck'],['vasokonstriktiv','gefäßverengend']]],
  ['Körper und Lage',[['Abdomen','Bauch'],['Thorax','Brustkorb'],['Larynx','Kehlkopf'],['Pharynx','Rachen'],['Trachea','Luftröhre'],['Ösophagus','Speiseröhre'],['anterior / posterior','vorn / hinten'],['lateral','seitlich'],['axillär','die Achsel betreffend'],['lumbal','die Lenden betreffend'],['kardial','das Herz betreffend'],['dermal','die Haut betreffend']]],
  ['Untersuchung und Gabe',[['Auskultation','Abhören'],['Palpation','Abtasten'],['Indikation','Heilanzeige, Grund für eine Maßnahme'],['Kontraindikation','Gegenanzeige'],['Applikation','Verabreichung eines Arzneimittels'],['Antidot','Gegengift'],['oral','über den Mund'],['nasal','über die Nase'],['perkutan','durch die Haut'],['subkutan','unter die Haut']]],
  ['Wirkung von Mitteln',[['analgetisch','schmerzstillend'],['antiemetisch','gegen Erbrechen'],['antikoagulativ','gerinnungshemmend'],['antikonvulsiv','gegen Krampfanfälle'],['antipyretisch','fiebersenkend'],['antiseptisch','keimreduzierend'],['sedierend','beruhigend'],['spasmolytisch','krampflösend'],['anästhesierend','betäubend']]],
  ['Zustand',[['Amnesie','Gedächtnisverlust'],['Hyperglykämie','Überzucker'],['Hypoglykämie','Unterzucker'],['akut','plötzlich auftretend'],['adipös','stark übergewichtig'],['adynamisch','kraftlos'],['anaphylaktisch','schwer allergisch reagierend'],['letal','tödlich'],['ambulant','nicht stationär']]]] }
];
