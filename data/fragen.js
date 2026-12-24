/* Fragenkatalog.
   F(Kapitel, Fehlerpunkte 2–5, Frage, Antworten, Erklärung, Medium)
   Antworten: '+' = richtig, '-' = falsch. Es können mehrere richtig sein.
   Zahlenfrage: { zahl: 30, einheit: '...' } statt der Antwortliste. */
const FRAGEN = [];
function F(k, p, f, a, e, m) { FRAGEN.push({ k, p, f, a, e, m: m || null }); }

// ABCDE
F('abcde',4,'Wofür steht das „A“ im ABCDE-Schema?',['+Airway (Atemweg)','-Allergien','-Anamnese','-Auskultation'],'A steht für Airway. Allergien fragst du bei SAMPLER ab.');
F('abcde',5,'Welcher Grundsatz liegt dem ABCDE-Schema zugrunde?',['+Treat first what kills first','-Load and go','-Zuerst die auffälligste Verletzung versorgen','-Zuerst die stärksten Schmerzen lindern'],'Behandelt wird zuerst, was am schnellsten tötet.');
F('abcde',5,'Ein Patient hat eine stark spritzende Blutung am Oberschenkel. Was hat Vorrang?',['+Die Blutung sofort stillen','-Die Atemwege kontrollieren','-Den Blutzucker messen','-Die SAMPLER-Anamnese erheben'],'Bei unkontrollierter Blutung gilt xABCDE. Das x (Verbluten) kommt vor A.','tourniquet');
F('abcde',4,'Wofür steht das „x“ in xABCDE?',['+Verbluten (exsanguination)','-Extremität','-Untersuchung (examination)','-Unbekannter Notfall'],'Das x steht für exsanguination. Starke Blutungen werden vor dem Atemweg versorgt.');
F('abcde',4,'Was untersuchst du unter „D“ (Disability)?',['+Pupillenreaktion','+Blutzucker','+Bewusstseinslage (GCS)','-Rekapillarisierungszeit'],'D ist die Neurologie. Die Recap-Zeit gehört zu C.');
F('abcde',4,'Was gehört zu „B“ (Breathing)?',['+Sauerstoffsättigung messen','+Brustkorb ansehen, abhören, abtasten','-Blutzucker messen','-Pupillen prüfen'],'B prüft die Belüftung. Blutzucker und Pupillen gehören zu D.');
F('abcde',4,'Welche Maßnahmen gehören zu „C“ (Circulation)?',['+Druckverband anlegen','+Beckenschlinge anlegen','-Atemwege absaugen','-Glukose geben'],'C ist der Kreislauf: Blutung stoppen und Volumen erhalten.');
F('abcde',4,'Worauf musst du bei „E“ (Exposure) besonders achten?',['+Den Patienten vor Auskühlung schützen','-Den Patienten möglichst bekleidet lassen','-Die Untersuchung nur auf Schmerzstellen beschränken'],'Der Patient wird für den Bodycheck entkleidet und kühlt dabei schnell aus.');
F('abcde',4,'Warum wiederholst du das ABCDE-Schema bei kritischen Patienten regelmäßig?',['+Um Veränderungen des Zustands schnell zu erkennen','+Um die Wirkung der Maßnahmen zu prüfen','-Weil die erste Untersuchung nicht zählt'],'Das nennt sich Reevaluation. So fällt etwa ein undichter Druckverband auf.');
F('abcde',4,'Ein kritischer Patient soll transportiert werden. Das EKG ist noch nicht angeschlossen. Was gilt?',['+Das EKG darf den Transport nicht verzögern','-Ohne EKG darf nicht transportiert werden','-Ein EKG ist bei kritischen Patienten nicht sinnvoll'],'Ein EKG ist hilfreich, aber der Transport hat Vorrang.');
F('abcde',5,'In welchem Bild ist der Atemweg des Bewusstlosen frei?',['+Bild B','-Bild A','-In beiden Bildern','-In keinem der Bilder'],'In Bild B ist der Kopf überstreckt, die Zunge (rot) gibt den hellblauen Luftweg frei. In Bild A ist der Kopf nach vorn gebeugt, und der Weg ist eng.','paar:atemweg-zu,atemweg-offen');

// Anamnese
F('anamnese',3,'Wofür steht das „L“ in SAMPLER?',['+Letzte Mahlzeit','-Lagerung','-Lokalisation des Schmerzes','-Lebensgefahr'],'Gefragt wird nach der letzten Nahrungsaufnahme, Getränke eingeschlossen.');
F('anamnese',3,'Wofür steht das „M“ in SAMPLER?',['+Medikation','-Motorik','-Messwerte','-Mydriasis'],'Wichtig sind Dauermedikation, vergessene Tabletten und Drogen.');
F('anamnese',4,'Ein Patient ist bewusstlos. Kannst du SAMPLER trotzdem nutzen?',['+Ja, als Fremdanamnese bei Angehörigen oder Zeugen','-Nein, SAMPLER geht nur mit wachen Patienten','-Ja, aber erst in der Klinik'],'Zur Not befragst du andere. Das heißt Fremdanamnese.');
F('anamnese',3,'Du fragst: „Strahlt der Schmerz irgendwohin aus?“ Zu welchem Buchstaben von OPQRST gehört das?',['+R','-Q','-O','-S'],'R steht für Radiation, also Ort und Ausstrahlung.');
F('anamnese',3,'Du fragst: „Ist der Schmerz stechend oder dumpf?“ Zu welchem Buchstaben von OPQRST gehört das?',['+Q','-P','-T','-R'],'Q steht für Quality, die Art des Schmerzes.');
F('anamnese',3,'Was erfragst du mit dem „P“ in OPQRST?',['+Was die Beschwerden lindert oder verstärkt','-Welche Vorerkrankungen bestehen','-Wie hoch der Puls ist','-Wann die Schmerzen begonnen haben'],'P steht für Provocation und Palliation. Vorerkrankungen gehören zu SAMPLER.');
F('anamnese',3,'Schmerzen nehmen im Wechsel zu und wieder ab. Wofür ist das typisch?',['+Kolikschmerz','-Entzündungsschmerz','-Zerreißungsschmerz'],'An- und abschwellend heißt Kolik. Zerreißung beginnt mit einer Spitze, Entzündung nimmt langsam zu.');
F('anamnese',2,'Wofür wird die abgebildete Skala verwendet?',['+Um die Schmerzstärke einzuschätzen','-Um das Bewusstsein zu bewerten','-Um die Atemnot zu messen'],'NRS und Smiley-Skala messen die Schmerzstärke, das „S“ in OPQRST.','schmerz');

// Team
F('team',4,'Was zählt zu den lebensrettenden Sofortmaßnahmen?',['+Starke Blutungen stillen','+Rettung aus dem Gefahrenbereich','+Seitenlage','-Blutdruck messen'],'Hinzu kommt das Freimachen und Freihalten der Atemwege. Messen kommt später.');
F('team',2,'Wer darf lebensrettende Sofortmaßnahmen durchführen?',['+Jeder','-Nur Sanitäter und Rettungsdienst','-Nur Ärzte'],'Sofortmaßnahmen sind ausdrücklich für jedermann gedacht.');
F('team',3,'Was tust du laut Crew Resource Management in der Einsatzsituation zuerst?',['+Gesamtsituation und Aufgaben erfassen','-Sofort mit der ersten sichtbaren Verletzung beginnen','-Auf weitere Anweisungen warten'],'Erst der Überblick, dann Maßnahmen festlegen und priorisieren.');
F('team',3,'Was gehört zu guter Teamarbeit im Einsatz?',['+Aufgaben klar aussprechen','+Frühzeitig weitere Hilfe anfordern','+Das eigene Vorgehen kritisch prüfen','-Unsicherheiten für sich behalten'],'Offene Kommunikation verhindert Fehler. Unsicherheiten gehören ausgesprochen.');
F('team',5,'Du triffst als Erster an einer Unfallstelle ein. Worauf achtest du zuerst?',['+Auf den Eigenschutz','-Auf die Personalien des Patienten','-Auf den Blutdruck des Patienten'],'Jeder Ablauf beginnt mit Eigenschutz und Überblick.');

// Normwerte
F('normwerte',4,'Wie hoch ist die normale Herzfrequenz eines Erwachsenen in Ruhe?',['+60–80 pro Minute','-40–60 pro Minute','-90–110 pro Minute','-100–140 pro Minute'],'Normal sind 60 bis 80 Schläge pro Minute.');
F('normwerte',4,'Welche Atemfrequenz ist laut Skript bei Erwachsenen normal?',['+8–15 pro Minute','-20–30 pro Minute','-4–6 pro Minute','-25–40 pro Minute'],'Das Skript nennt 8 bis 15 Atemzüge pro Minute.');
F('normwerte',4,'Welcher Blutzuckerwert ist normal?',['+90 mg/dl','-40 mg/dl','-180 mg/dl','-250 mg/dl'],'Normal sind 70 bis 110 mg/dl.');
F('normwerte',4,'Welcher Messwert auf dem Monitor liegt außerhalb der Norm?',['+Die Sauerstoffsättigung','-Die Herzfrequenz','-Der Blutdruck','-Die Atemfrequenz'],'Normal sind 95 bis 100 %. Alle anderen Werte liegen im Normbereich.','monitor:hf=72,rr=122/80,spo2=88,af=14');
F('normwerte',4,'Wie beurteilst du diesen Monitor bei einem Erwachsenen?',['+Alle Werte sind normal','-Der Patient ist tachykard','-Der Patient ist hyperton','-Die Sättigung ist zu niedrig'],'HF 60–80, RR um 120/80, SpO₂ 95–100 %, AF 8–15: alles in der Norm.','monitor:hf=68,rr=118/78,spo2=98,af=13');
F('normwerte',3,'Du tastest den Puls an der A. radialis. Welcher systolische Blutdruck liegt nach der Faustregel mindestens vor?',['+Etwa 90 mmHg','-Etwa 50 mmHg','-Etwa 70 mmHg','-Etwa 140 mmHg'],'Radialis über 90, Femoralis über 70, Carotis über 50 mmHg.','puls');
F('normwerte',3,'Bei einem liegenden Patienten ist nur der Puls am Hals tastbar, an Handgelenk und Leiste nicht. Was schließt du daraus?',['+Der systolische Blutdruck liegt grob zwischen 50 und 70 mmHg','-Der Blutdruck ist normal','-Der systolische Blutdruck liegt über 90 mmHg'],'Fehlt der Femoralispuls (70), ist aber der Carotispuls (50) da, liegt der Wert dazwischen.','puls');
F('normwerte',3,'Wie ändern sich die Normwerte, je jünger ein Kind ist?',['+Die Atemfrequenz ist höher','+Die Herzfrequenz ist höher','+Der Blutdruck ist niedriger','-Das Beatmungsvolumen ist größer'],'Kleine Kinder atmen schneller und flacher, das Herz schlägt schneller.');
F('normwerte',3,'Welche Atemfrequenz ist bei einem Neugeborenen normal?',['+40–60 pro Minute','-15–20 pro Minute','-8–15 pro Minute','-80–100 pro Minute'],'Neugeborene atmen 40- bis 60-mal pro Minute.');
F('normwerte',3,'Wie viel Blut hat ein 70 kg schwerer Erwachsener ungefähr?',['+5 bis 6 Liter','-2 bis 3 Liter','-8 bis 9 Liter','-10 bis 12 Liter'],'70–80 ml mal 70 kg ergibt 4,9 bis 5,6 Liter.');
F('normwerte',2,'Was misst das abgebildete Gerät?',['+Sauerstoffsättigung und Puls','-Blutzucker und Puls','-Blutdruck und Puls','-Körpertemperatur'],'Ein Pulsoximeter misst SpO₂ und Pulsfrequenz am Finger.','foto:pulsoximeter');

// Seitenlage
F('seitenlage',5,'Ein Patient reagiert nicht, atmet aber normal. Was tust du?',['+In die Seitenlage bringen','-Mit der Herzdruckmassage beginnen','-Auf dem Rücken liegen lassen und warten','-Aufsetzen und Wasser geben'],'Bewusstlos und normale Atmung bedeutet Seitenlage. So bleibt der Atemweg frei.');
F('seitenlage',4,'Warum wird ein Bewusstloser in die Seitenlage gebracht?',['+Damit Erbrochenes abfließen kann','+Damit die Zunge den Atemweg nicht verlegt','-Damit der Blutdruck steigt'],'Die Seitenlage schützt den Atemweg.','pose:seite');
F('seitenlage',5,'Wie lange kontrollierst du die Atmung, bevor du entscheidest?',{zahl:10,einheit:'Sekunden'},'Die Atemkontrolle dauert 10 Sekunden: sehen, hören, fühlen.');
F('seitenlage',4,'Der Patient liegt in Seitenlage. Was ist weiterhin nötig?',['+Die Atmung kontinuierlich prüfen','+Für Wärmeerhalt sorgen','-Den Patienten alle 2 Minuten auf den Rücken drehen','-Nichts mehr, die Lagerung reicht'],'Die Atmung kann jederzeit aussetzen. Deshalb nie allein lassen.');
F('seitenlage',3,'Wann drehst du einen bewusstlosen Patienten achsgerecht?',['+Bei Verdacht auf eine Wirbelsäulenverletzung','-Nur bei Kindern','-Nur bei Übergewicht'],'Kopf, Hals und Rumpf bleiben dabei in einer Linie.');
F('seitenlage',2,'Wie viel Sauerstoff gibst du einem Bewusstlosen in Seitenlage laut Skript über die Brille?',{zahl:4,einheit:'Liter pro Minute'},'Über die Sauerstoffbrille gibst du 4 Liter.');

// Reanimation
F('rea',5,'In welchem Verhältnis führst du Herzdruckmassage und Beatmung beim Erwachsenen durch?',['+30:2','-15:2','-30:5','-5:1'],'30 Druckmassagen, dann 2 Beatmungsversuche.');
F('rea',5,'Woran erkennst du, dass du mit der Reanimation beginnen musst?',['+Keine Reaktion und keine normale Atmung','-Keine Reaktion, aber normale Atmung','-Schwacher Puls bei wachem Patienten'],'Entscheidend sind Bewusstlosigkeit und fehlende normale Atmung.');
F('rea',5,'Nach wie vielen Minuten wechseln sich die Helfer bei der Herzdruckmassage ab?',{zahl:2,einheit:'Minuten'},'Alle 2 Minuten, also nach 5 Zyklen oder bei jeder Analyse des AED.');
F('rea',4,'Welche Angaben zum Helferwechsel sind richtig?',['+Alle 2 Minuten','+Alle 5 Zyklen','+Bei jeder Analysephase des AED','-Erst, wenn der Helfer nicht mehr kann'],'Alle drei Angaben meinen denselben Zeitpunkt. Müde Helfer drücken zu flach.');
F('rea',4,'Was zeigt die Animation?',['+Herzdruckmassage','-Oberbauchkompression','-Stabile Seitenlage','-Atemkontrolle'],'Die Arme sind gestreckt, gedrückt wird senkrecht auf die Mitte der Brust.','hdm');
F('rea',4,'Wie bereitest du den Patienten auf die Herzdruckmassage vor?',['+Auf harten Untergrund legen','+Platz schaffen','+Oberkörper entkleiden','-Kopf mit einem Kissen erhöhen'],'Auf weichem Untergrund geht der Druck verloren.');
F('rea',5,'Der AED ist da, ein zweiter Helfer auch. Wie geht ihr vor?',['+Einer drückt weiter, der andere legt den AED an','-Beide unterbrechen, um den AED anzulegen','-Der AED wird erst nach 10 Minuten benutzt'],'Pausen beim Drücken kosten Überlebenschancen.');
F('rea',3,'Was ist auf dem Foto mit der Nummer 3 markiert?',['+Beatmungsbeutel','-Beatmungsmaske','-Absaugpumpe','-Verneblermaske'],'1 ist die Maske, 2 der Filter, 3 der Beutel.','foto:beatmungsbeutel');
F('rea',3,'Wozu dient der abgebildete Gegenstand?',['+Er hält beim tief Bewusstlosen den Atemweg offen','-Er saugt Flüssigkeit aus dem Mund ab','-Er misst die Atemfrequenz'],'Der Guedeltubus verhindert, dass die Zunge zurückfällt. Die Größe muss passen.','foto:guedeltubus');
F('rea',3,'Was bereitet der Helfer am Kopf bei der Team-Reanimation vor?',['+Absaugung','+Beatmungsmaske und Beutel','+Sauerstoff mit Reservoir','-Schiene und Dreiecktuch'],'Dazu kommt noch der Guedeltubus.');
F('rea',4,'Was zeigt das Rettungszeichen?',['+Standort eines AED','-Standort eines Arztes','-Sammelstelle','-Notausgang'],'Das weiße Herz mit Blitz auf Grün markiert einen automatisierten externen Defibrillator.','aed');
F('rea',4,'Sieh dir das Video an. Wo liegt der Druckpunkt bei der Herzdruckmassage?',['+In der Mitte der Brust auf dem Brustbein','-Auf dem linken Rippenbogen','-Auf dem Oberbauch','-Oberhalb des Schlüsselbeins'],'Der Handballen liegt auf dem Brustbein in der Mitte der Brust.','video:herzdruckmassage');

// Neurologie
F('neuro',4,'Welchen Höchstwert hat die Glasgow-Coma-Skala?',{zahl:15,einheit:'Punkte'},'Augen 4 + Sprache 5 + Motorik 6 = 15.');
F('neuro',4,'Welchen niedrigsten Wert kann die Glasgow-Coma-Skala haben?',{zahl:3,einheit:'Punkte'},'Jeder der drei Bereiche zählt mindestens 1 Punkt.');
F('neuro',5,'Ein Patient öffnet die Augen auf Ansprache, ist verwirrt und befolgt Aufforderungen. Welcher GCS ergibt sich?',{zahl:13,einheit:'Punkte'},'Augen 3 + Sprache 4 + Motorik 6 = 13.');
F('neuro',5,'Ein Patient öffnet die Augen nur auf Schmerzreiz, gibt unspezifische Laute von sich und wehrt Schmerz gezielt ab. Welcher GCS ergibt sich?',{zahl:9,einheit:'Punkte'},'Augen 2 + Sprache 2 + Motorik 5 = 9.');
F('neuro',4,'Welche Bereiche bewertet die Glasgow-Coma-Skala?',['+Öffnen der Augen','+Verbale Antwort','+Motorische Antwort','-Pupillengröße'],'Pupillen prüfst du zusätzlich, sie zählen nicht zum GCS.');
F('neuro',3,'Wie heißt der abgebildete Zustand der Pupillen?',['+Mydriasis','-Miosis','-Anisokorie'],'Mydriasis bedeutet weite Pupillen.','pupillen:weit');
F('neuro',3,'Wie heißt der abgebildete Zustand der Pupillen?',['+Miosis','-Mydriasis','-Anisokorie'],'Miosis bedeutet enge Pupillen.','pupillen:eng');
F('neuro',4,'Du leuchtest in ein Auge. Was ist die normale Reaktion?',['+Beide Pupillen verengen sich zügig','-Nur die beleuchtete Pupille verengt sich','-Beide Pupillen erweitern sich','-Keine Pupille reagiert'],'Auch das andere Auge reagiert gleichzeitig mit.');
F('neuro',3,'Was bedeutet „soporös“?',['+Nur durch Schmerzreiz erweckbar','-Schläfrig','-Tief bewusstlos','-Verwirrt, aber wach'],'Steigerung: somnolent, soporös, komatös.');

// Krampf
F('krampf',5,'Ein Patient hat einen generalisierten Krampfanfall. Was tust du?',['+Den Kopf schützen und Gegenstände wegräumen','+Beginn und Dauer notieren','-Arme und Beine festhalten','-Einen Beißkeil zwischen die Zähne schieben'],'Krampfen lassen und schützen. Festhalten und Beißkeile verursachen Verletzungen.');
F('krampf',4,'Welche Zeichen passen zu einem generalisierten Krampfanfall?',['+Initialschrei','+Einnässen','+Speichelfluss und „Schaum“','-Rasselndes Atmen mit blutigem Auswurf'],'Blutig-schaumiger Auswurf mit Rasseln spricht für ein Lungenödem.');
F('krampf',5,'Der Anfall ist vorbei. Der Patient ist bewusstlos und atmet normal. Was tust du?',['+Seitenlage','-Schocklage','-Herzdruckmassage','-Aufsetzen'],'Bewusstlos und normale Atmung heißt immer Seitenlage.');
F('krampf',4,'Nach dem Anfall ist der Patient ansprechbar, RR 150/90. Wie lagerst du ihn?',['+Oberkörper 30° erhöht','-Flach','-Beine hoch'],'Über 130 mmHg systolisch wird der Oberkörper um 30° erhöht.');
F('krampf',3,'Warum misst du beim Krampfanfall den Blutzucker?',['+Weil Unterzucker einen Anfall auslösen kann','-Weil Krampfen immer den Zucker erhöht','-Um die Dauer des Anfalls zu bestimmen'],'Unterzucker ist eine schnell behandelbare Ursache.');

// Apoplex
F('apoplex',5,'Welche Symptome deuten auf einen Schlaganfall hin?',['+Halbseitige Lähmung','+Plötzliche Sehstörung','+Pupillendifferenz','-Quaddeln auf der Haut'],'Plötzliche neurologische Ausfälle sind verdächtig. Quaddeln sprechen für eine Allergie.');
F('apoplex',4,'Ein Patient mit Schlaganfallverdacht hat RR 175/95. Welche Lagerung ist richtig?',['+Oberkörper leicht erhöht (30°)','-Schocklage','-Flachlagerung','-Bauchlage'],'Über 130 mmHg systolisch: 30° erhöht. Darunter: flach.');
F('apoplex',4,'Welche Lagerung passt zu einem Schlaganfallpatienten mit RR 105/65?',['+Flachlagerung','-Oberkörper 30° erhöht','-Sitzend mit hängenden Beinen'],'Unter 130 mmHg wird flach gelagert, damit genug Blut ins Gehirn kommt.');
F('apoplex',3,'Was tust du mit der gelähmten Körperseite?',['+Polstern','-Kühlen','-Kräftig massieren','-Hochbinden'],'Der Patient spürt dort Druck nicht und kann sich nicht selbst schützen.');
F('apoplex',4,'Warum gehört die Blutzuckermessung zum Schlaganfallverdacht?',['+Unterzucker kann ähnliche Symptome machen','-Schlaganfälle kommen nur bei Diabetikern vor','-Der Wert zeigt, welche Hirnhälfte betroffen ist'],'Eine Unterzuckerung kann einen Schlaganfall nachahmen und ist behandelbar.');

// Atemweg
F('atemweg',5,'Jemand hat sich verschluckt und hustet kräftig. Was tust du zuerst?',['+Zum Weiterhusten auffordern','-Sofort Oberbauchkompressionen','-Mit dem Finger tief in den Rachen greifen','-Wasser zu trinken geben'],'Wirksames Husten ist die beste Hilfe.');
F('atemweg',5,'Husten hilft nicht. Wie geht es weiter?',['+Bis zu 5 Schläge zwischen die Schulterblätter, im Wechsel mit 5 Oberbauchkompressionen','-30 Druckmassagen beim wachen Patienten','-Seitenlage und abwarten','-Bis zu 20 Schläge auf den Brustkorb'],'5 Schläge und 5 Kompressionen im Wechsel.');
F('atemweg',4,'Welche Maßnahme zeigt die Animation?',['+Schläge zwischen die Schulterblätter','-Oberbauchkompression','-Herzdruckmassage','-Atemerleichternde Lagerung'],'Der Oberkörper ist nach vorn gebeugt, damit der Fremdkörper herausfallen kann.','bolus');
F('atemweg',5,'Ein Patient mit Fremdkörper im Atemweg wird bewusstlos. Was tust du nach der Rückenlage?',['+Mundraum inspizieren und Atemwege freimachen','-Weiter auf den Rücken schlagen','-Sofort in die Seitenlage drehen'],'Dann folgen 10 Sekunden Atemkontrolle und ohne normale Atmung die Reanimation.');
F('atemweg',4,'Wann inspiziert der Kopfhelfer bei der Reanimation nach Verschlucken erneut den Mundraum?',['+Nach jeweils 30 Herzdruckmassagen','-Nur einmal zu Beginn','-Erst nach 10 Minuten'],'Das Drücken kann den Fremdkörper nach oben befördern.');
F('atemweg',3,'Welches Atemgeräusch ist typisch für einen Fremdkörper im oberen Atemweg?',['+Inspiratorischer Stridor','-Exspiratorischer Stridor','-Rasseln'],'Eine Engstelle oben pfeift beim Einatmen.');

// Herz
F('herz',5,'Welche Symptome sind typisch für einen Herzinfarkt?',['+Druckschmerz hinter dem Brustbein mit Ausstrahlung','+Todesangst','+Atemnot','-Exspiratorischer Stridor'],'Exspiratorischer Stridor gehört zum Asthma.');
F('herz',5,'Welche Lagerung ist bei Verdacht auf Herzinfarkt richtig?',['+Atemerleichternde Sitzposition','-Schocklage','-Seitenlage beim wachen Patienten','-Flach mit erhöhten Beinen'],'Sitzen entlastet Herz und Lunge.');
F('herz',5,'Ein Infarktpatient hat SpO₂ 97 %. Was gilt für die Sauerstoffgabe?',['+Kein Sauerstoff nötig','-Maske 15 l','-Maske 6–12 l','-Brille 4 l'],'Über 94 % gibst du laut Skript keinen Sauerstoff.','monitor:hf=104,rr=138/88,spo2=97,af=18');
F('herz',4,'Welche Sauerstoffsättigung ist beim Herzinfarkt das Ziel?',['+94–96 %','-85–90 %','-99–100 %'],'Zu viel Sauerstoff kann beim Infarkt schaden.');
F('herz',5,'Warum ist die Schocklage beim kardiogenen Schock verboten?',['+Das zusätzliche Blut überlastet das schwache Herz','-Der Patient kühlt dadurch aus','-Der Blutzucker fällt dadurch'],'Der Rückstrom aus den Beinen verschlechtert die Lage.');
F('herz',3,'Was ist eine Angina pectoris?',['+Anfallsartige Brustenge durch verengte Herzkranzgefäße','-Ein vollständiger Riss der Herzwand','-Eine Entzündung der Mandeln'],'Sie kann einen Herzinfarkt ankündigen. Die Grunderkrankung ist die KHK.');

// Hypertonie
F('hypertonie',4,'RR 230/120, sonst keine Symptome. Wie heißt dieser Zustand laut Skript?',['+Hypertensive Krise','-Hypertensiver Notfall','-Normaler Blutdruck','-Hypotonie'],'Über 220 mmHg ohne weitere Symptome ist es eine Krise.');
F('hypertonie',5,'Der Patient klagt über Sehstörungen und Kopfschmerzen. Wie heißt dieser Zustand laut Skript?',['+Hypertensiver Notfall','-Hypertensive Krise','-Hypotonie','-Kardiogener Schock'],'Über 220 mmHg mit weiteren Symptomen ist es ein Notfall.','monitor:hf=92,rr=240/130,spo2=96,af=15');
F('hypertonie',4,'Welche Lagerung ist bei Hypertonie richtig?',['+Oberkörper leicht erhöht (30°)','-Schocklage','-Flachlagerung'],'Der erhöhte Oberkörper entlastet Kopf und Kreislauf.');
F('hypertonie',4,'Welche Gefahr droht bei stark erhöhtem Blutdruck?',['+Lungenödem','-Unterkühlung','-Unterzucker'],'Das Herz kommt gegen den Druck nicht an, das Blut staut sich in die Lunge.');

// Asthma
F('asthma',4,'Welches Atemgeräusch ist typisch für Asthma bronchiale?',['+Exspiratorischer Stridor','-Inspiratorischer Stridor','-Rasseln mit schaumigem Auswurf'],'Bei Asthma ist das Ausatmen erschwert.');
F('asthma',4,'Welche Atemanweisung hilft bei einem Asthmaanfall?',['+Lippenbremse','-Luft so lange wie möglich anhalten','-Möglichst schnell atmen'],'Das Ausatmen gegen Widerstand hält die Bronchien offen.');
F('asthma',4,'Was gehört zu den Basismaßnahmen beim Asthmaanfall?',['+Atemerleichternde Sitzposition','+Auslöser entfernen','+Beim eigenen Spray helfen','-Flach hinlegen'],'Im Liegen fällt das Atmen schwerer.');
F('asthma',3,'Worauf musst du achten, wenn du bei Asthma für Frischluft sorgst?',['+Dass die Luft keine Allergene mitbringt','-Dass die Luft über 25 °C warm ist','-Dass der Patient dabei liegt'],'Pollen können den Anfall verstärken.');
F('asthma',4,'Welche Lagerung zeigt das Bild?',['+Atemerleichternde Sitzposition','-Klappmesserlage','-Schocklage','-Flachlagerung mit Knierolle'],'Aufgestützte Arme unterstützen die Atemhilfsmuskulatur.','pose:sitz');

// Lungenödem
F('oedem',5,'Welche Symptome sprechen für ein Lungenödem?',['+Rasselndes Atemgeräusch','+Blutiger, schaumiger Auswurf','+Atemnot','-Teerstuhl'],'Flüssigkeit in den Lungenbläschen rasselt und schäumt.');
F('oedem',5,'Wie lagerst du einen Patienten mit Lungenödem?',['+Aufrecht sitzend','-Mit erhöhten Beinen','-Flach auf dem Rücken'],'Aufrecht fließt weniger Blut in die überlastete Lunge zurück.');
F('oedem',4,'Wie wird beim Lungenödem infundiert?',['+Langsam','-Zügig über zwei Zugänge','-So schnell wie möglich'],'Zusätzliche Flüssigkeit belastet Herz und Lunge.');
F('oedem',3,'Welche Sauerstoffmenge nennt das Skript beim Lungenödem?',['+12–15 l über Maske','-4 l über Brille','-6 l über Maske','-Keinen Sauerstoff'],'Beim Lungenödem wird hoch dosiert. Dazu gehört Absaugbereitschaft.');

// Allergie
F('allergie',5,'Nach einem Wespenstich bekommt ein Patient Quaddeln, Atemnot und einen schnellen Puls. Woran denkst du?',['+Allergischer Schock','-Herzinfarkt','-Hypoglykämie','-Schlaganfall'],'Hautzeichen, Atemnot und Schockzeichen nach Allergenkontakt sind typisch.','monitor:hf=134,rr=80/45,spo2=90,af=28');
F('allergie',4,'Wie heißt die abgebildete Lagerung?',['+Klappmesserlage','-Schocklage','-Atemerleichternde Sitzposition','-Flachlagerung mit Knierolle'],'Oberkörper 45° und Beine erhöht.','pose:klapp');
F('allergie',5,'Warum ist beim allergischen Schock nicht die normale Schocklage vorgesehen?',['+Weil auch die Atmung bedroht ist und der Oberkörper hoch muss','-Weil der Blutdruck immer zu hoch ist','-Weil die Beine gelähmt sind'],'Die Klappmesserlage hilft Atmung und Kreislauf zugleich.');
F('allergie',4,'Was gehört zu den Basismaßnahmen beim allergischen Schock?',['+Allergen entfernen, z. B. den Stachel','+Den Hals kühlen','+Bei eigenen Notfallmedikamenten helfen','-Wärmflasche auf den Hals legen'],'Kälte bremst die Schwellung am Hals.');
F('allergie',4,'Wie wird beim allergischen Schock infundiert?',['+Zwei Infusionen vorbereiten, zügig infundieren','-Eine Infusion, sehr langsam','-Infusionen sind verboten'],'Die weiten Gefäße brauchen schnell Volumen.');

// Schock
F('schock',5,'Welche Werte sprechen laut Skript für einen Schock?',['+HF über 100/min und RR systolisch unter 100 mmHg','-HF unter 60/min und RR systolisch über 140 mmHg','-HF 70/min und RR 120/80 mmHg'],'Schneller Puls und niedriger Druck sind die Leitzeichen.');
F('schock',5,'Der Patient ist blass und kaltschweißig. Woran denkst du bei diesen Werten zuerst?',['+An einen Schock','-An eine hypertensive Krise','-An einen Normalbefund'],'Die Herzfrequenz ist höher als der systolische Blutdruck, dazu kommt kaltschweißige Haut.','monitor:hf=126,rr=84/50,spo2=93,af=24');
F('schock',4,'Wie heißt die abgebildete Lagerung?',['+Schocklage','-Klappmesserlage','-Flachlagerung mit Knierolle','-Oberkörperhochlagerung'],'Der Patient liegt flach, die Beine sind erhöht.','pose:schock');
F('schock',5,'Wann darfst du die Schocklage nicht anwenden?',['+Beim kardiogenen Schock','+Beim allergischen Schock','-Bei Volumenmangel ohne Gegenanzeigen'],'Dazu kommen je nach Verletzungsmuster oder Erkrankung weitere Gegenanzeigen.');
F('schock',4,'Was gehört neben der Lagerung zu den Basismaßnahmen beim Schock?',['+Wärmeerhalt','-Kühlung des ganzen Körpers','-Den Patienten herumlaufen lassen'],'Auskühlung verschlechtert unter anderem die Blutgerinnung.');
F('schock',4,'Wie viel Blut kann bei einem Oberschenkelbruch ungefähr verloren gehen?',['+2 Liter','-0,4 Liter','-0,8 Liter','-1 Liter'],'Oberschenkel 2 l, Unterschenkel 1 l, Oberarm 0,8 l, Unterarm 0,4 l.');
F('schock',4,'In welche Körperregionen kann ein Mensch 4 Liter Blut und mehr verlieren?',['+Bauch','+Brust','+Becken','-Unterarm'],'Bauch 4–7 l, Brust 4–5 l, Becken bis 5 l. Von außen sieht man davon oft nichts.');

// GI
F('gi',4,'Ein Patient erbricht dunkle, krümelige Flüssigkeit wie Kaffeesatz. Worauf deutet das hin?',['+Auf eine Blutung im Magen-Darm-Trakt','-Auf eine Nierenkolik','-Auf Asthma'],'Magensäure färbt Blut dunkel.');
F('gi',4,'Was ist Teerstuhl?',['+Schwarzer Stuhl durch verdautes Blut','-Heller, fettiger Stuhl','-Durchfall bei Infekten'],'Teerstuhl spricht für eine Blutung weiter oben im Verdauungstrakt.');
F('gi',4,'Ein Patient mit Magenblutung zeigt keine Schockzeichen. Wie lagerst du ihn?',['+Oberkörper 30° erhöht mit Knierolle','-Schocklage','-Aufrecht stehend'],'Die Knierolle entspannt die Bauchdecke.');
F('gi',5,'Ein Patient mit Bluterbrechen entwickelt Schockzeichen. Wie lagerst du ihn laut Skript?',['+Flach und seitlich','-Sitzend','-Oberkörper 45° erhöht'],'Flach wegen des Kreislaufs, seitlich wegen des Erbrechens.');

// Hypoglykämie
F('hypogly',5,'Ein Diabetiker ist zittrig und verwirrt, aber wach und kann schlucken. Was tust du?',['+Zucker zu essen oder zu trinken geben','-Insulin spritzen','-Nichts geben und abwarten'],'42 mg/dl ist deutlich zu niedrig. Insulin würde den Zucker weiter senken.','bz:42');
F('hypogly',4,'Welche Symptome passen zur Hypoglykämie?',['+Heißhunger','+Unruhe und Verwirrtheit','+Bewusstseinseintrübung','-Quaddeln'],'Das Gehirn reagiert zuerst auf fehlenden Zucker.');
F('hypogly',3,'In welchem Abstand kontrollierst du bei Hypoglykämie den Blutzucker?',{zahl:5,einheit:'Minuten'},'Der Blutzucker wird alle 5 Minuten kontrolliert.');
F('hypogly',4,'Wie beurteilst du diesen Messwert?',['+Zu hoch (Hyperglykämie)','-Normal','-Zu niedrig (Hypoglykämie)'],'Normal sind 70 bis 110 mg/dl.','bz:320');
F('hypogly',4,'Wie beurteilst du diesen Messwert?',['+Normal','-Zu niedrig','-Zu hoch'],'94 mg/dl liegt zwischen 70 und 110 mg/dl.','bz:94');

// Extremitäten
F('extrem',4,'Was sind Zeichen für einen Knochenbruch?',['+Fehlstellung','+Abnorme Beweglichkeit','+Krepitation','-Exspiratorischer Stridor'],'Diese drei gelten als sichere Bruchzeichen.');
F('extrem',4,'Wofür steht DMS?',['+Durchblutung, Motorik, Sensibilität','-Druck, Messung, Schiene','-Diagnose, Medikament, Seitenlage'],'DMS prüfst du vor und nach dem Ruhigstellen.');
F('extrem',4,'Was tust du bei einem geschlossenen Unterarmbruch?',['+Ruhigstellen','+Kühlen','+DMS kontrollieren','-Den Knochen selbst einrichten'],'Einrichten ist nicht Aufgabe des Sanitätshelfers.');
F('extrem',3,'Was bedeutet „Krepitation“ bei einem Bruch?',['+Knirschen der Knochenenden','-Kribbeln in den Fingern','-Bluterguss'],'Du prüfst es nie absichtlich, das schmerzt und schadet.');
F('extrem',4,'Welches Hilfsmittel zeigt das Bild?',['+Tourniquet','-Beckenschlinge','-Druckverband','-Vakuumschiene'],'Ein Tourniquet wird oberhalb der Wunde angelegt und bindet die Blutzufuhr ab.','tourniquet');

// SHT
F('sht',5,'Ein Patient war nach einem Sturz kurz bewusstlos, ist jetzt wach und trübt nach 30 Minuten wieder ein. Woran denkst du?',['+An eine Blutung im Schädel','-An einen harmlosen Müdigkeitsanfall','-An Asthma'],'Das ist das freie Intervall.');
F('sht',4,'Welche Zeichen passen zu einem Schädel-Hirn-Trauma?',['+Pupillendifferenz','+Austritt von Liquor','+Erbrechen','-Teerstuhl'],'Auch ein verändertes Atemmuster ist ein Warnzeichen.');
F('sht',5,'Welche Maßnahme gehört bei einem Schädel-Hirn-Trauma immer dazu?',['+Immobilisation der Halswirbelsäule','-Schocklage','-Kräftiges Überstrecken des Kopfes beim Wachen'],'Kräfte auf den Kopf treffen auch die Halswirbelsäule.');
F('sht',4,'Wie lagerst du ein offenes Schädel-Hirn-Trauma laut Skript?',['+Flach','-Oberkörper 30° erhöht','-Sitzend'],'Offenes SHT und Polytrauma werden flach gelagert.');
F('sht',4,'Ein Patient mit geschlossenem Schädel-Hirn-Trauma hat RR 145/85, keine weiteren Verletzungen. Wie lagerst du ihn?',['+Oberkörper 30° erhöht','-Schocklage','-Bauchlage'],'Über 130 mmHg systolisch wird der Oberkörper erhöht.');
F('sht',4,'Was fällt an diesen Augen auf?',['+Die Pupillen sind unterschiedlich groß','-Beide Pupillen sind stark verengt','-Beide Pupillen sind gleich und normal groß'],'Eine Pupillendifferenz (Anisokorie) kann auf steigenden Hirndruck hinweisen.','pupillen:aniso');

// Thorax
F('thorax',5,'Nach einem Unfall hörst du auf einer Seite kein Atemgeräusch. Worauf deutet das hin?',['+Auf eine Lungenverletzung, z. B. Pneumothorax','-Auf eine normale Schonatmung','-Auf Unterzucker'],'Die Lunge ist vermutlich zusammengefallen.');
F('thorax',4,'Wie lagerst du einen Patienten mit isoliertem Thoraxtrauma?',['+Atemerleichternd sitzend','-Schocklage','-Bauchlage'],'Liegt zusätzlich ein Polytrauma vor, wird immobilisiert und flach gelagert.');
F('thorax',4,'Warum entkleidest du beim Thoraxtrauma den Oberkörper?',['+Um Wunden und abnorme Bewegungen zu erkennen','-Um den Patienten zu kühlen','-Um den Blutzucker zu messen'],'Verletzungen unter der Kleidung werden sonst übersehen.');
F('thorax',3,'Welche Sauerstoffmenge nennt das Skript beim Thoraxtrauma?',['+12–15 l über Maske','-4 l über Brille','-Keinen Sauerstoff'],'Die Atmung ist direkt betroffen, darum hoch dosiert.');

// Abdomen
F('abdomen',5,'Nach einem Fahrradsturz ist der Bauch bretthart und schmerzt. Woran denkst du?',['+An eine innere Blutung im Bauchraum','-An Muskelkater','-An eine Lebensmittelvergiftung'],'Abwehrspannung nach Trauma ist ein Alarmzeichen.');
F('abdomen',4,'Welche Lagerung zeigt das Bild und wofür ist sie geeignet?',['+Flachlagerung mit Knierolle, z. B. beim Bauchtrauma','-Schocklage, z. B. beim Herzinfarkt','-Klappmesserlage, z. B. bei Allergie'],'Angewinkelte Beine entspannen die Bauchdecke.','pose:knie');
F('abdomen',4,'Welche Symptome sind typisch für ein Abdominaltrauma?',['+Abwehrspannung','+Hämatome am Bauch','+Schockzeichen','-Lippenbremse'],'Die Lippenbremse ist eine Atemtechnik, kein Symptom.');

// Polytrauma
F('poly',4,'Was ist ein Polytrauma?',['+Gleichzeitige Verletzungen mehrerer Körperregionen, von denen mindestens eine oder die Kombination lebensbedrohlich ist','-Jede Verletzung mit mehr als einer Wunde','-Ein Bruch mit starker Schwellung'],'Entscheidend ist die Lebensgefahr. So definiert es Tscherne.');
F('poly',5,'Du findest bei einem Polytrauma ein Problem bei „B“. Wie gehst du vor?',['+Problem sofort behandeln, dann weiter mit C','-Erst A bis E vollständig prüfen, dann behandeln','-Mit E weitermachen'],'Probleme werden direkt behandelt, erst danach folgt der nächste Punkt.');
F('poly',5,'Welche Maßnahme steht beim Polytrauma mit lebensbedrohlicher Blutung ganz am Anfang?',['+Blutstillung','-Pupillenkontrolle','-SAMPLER-Anamnese','-Schienen des Unterarms'],'Bei lebensbedrohlicher Blutung immer zuerst Blutstillung.');
F('poly',3,'Wann erhebst du beim Polytrauma eine gründliche SAMPLER-Anamnese?',['+Nach dem ABCDE-Schema, wenn Zeit ist','-Vor dem ABCDE-Schema','-Anstelle des ABCDE-Schemas'],'Erst Leben sichern, dann ausführlich fragen.');

// Eingeklemmt
F('klemm',5,'Eine eingeklemmte Person im Auto zeigt keine Reaktion. Was ist angezeigt?',['+Crash-Rettung','-Schonende Rettung ohne Zeitdruck','-Zuerst ausführlicher Bodycheck'],'Keine Reaktion heißt Lebensgefahr. Schnelligkeit geht vor Schonung.');
F('klemm',5,'Eine eingeklemmte Person spricht, aber der Radialispuls ist kaum tastbar. Was folgt daraus?',['+Sie ist instabil: Crash-Rettung','-Sie ist stabil: schonende Rettung','-Es besteht keine Gefahr'],'Ein schlecht tastbarer Radialispuls spricht für einen niedrigen Blutdruck.');
F('klemm',4,'Wie viele Minuten darf die Basisversorgung einer stabilen eingeklemmten Person höchstens dauern?',{zahl:3,einheit:'Minuten'},'Die Basisversorgung bleibt unter 3 Minuten.');
F('klemm',3,'Was gehört zur Basisversorgung einer stabilen eingeklemmten Person?',['+HWS-Immobilisation','+Sauerstoff über Maske 12–15 l','+Blutstillung','-Schocklage'],'Dazu kommen Bodycheck und neurologischer Status.');
F('klemm',3,'Wer entscheidet, ob schnell oder schonend gerettet wird?',['+Der Notarzt','-Der Abschleppdienst','-Der Patient allein'],'Schnelle Rettung hat ein Zeitfenster bis 20 Minuten.');

// Strom
F('strom',5,'Ein Mensch hängt in der Wohnung an einer defekten Leitung. Was tust du zuerst?',['+Den Strom abschalten','-Die Person sofort wegziehen','-Wasser auf die Leitung gießen'],'Eigenschutz: Wer den Patienten berührt, bekommt selbst einen Schlag.');
F('strom',5,'Wie viele Meter Abstand hältst du bei Hochspannung mindestens ein?',{zahl:5,einheit:'Meter'},'1 cm je 1000 Volt, mindestens aber 5 Meter.','strom');
F('strom',5,'Wer darf einen Verunglückten aus einer Hochspannungsanlage retten?',['+Feuerwehr oder VDE-Fachleute','-Jeder Ersthelfer mit Gummihandschuhen','-Der Sanitätshelfer nach Rücksprache'],'Strom kann überspringen, ohne dass man etwas berührt.');
F('strom',4,'Ab welcher Spannung spricht man von Hochspannung?',['+Über 1000 Volt','-Über 50 Volt','-Über 230 Volt','-Über 400 Volt'],'Darunter handelt es sich um Niederspannung.');
F('strom',4,'Nach einem Stromschlag im Haushalt fühlt sich der Patient gut. Was rätst du?',['+Er muss sich beim Arzt vorstellen','-Er kann ohne Untersuchung nach Hause','-Er soll Sport treiben'],'Herzrhythmusstörungen können verzögert auftreten.');

// Verbrennung
F('brand',4,'Welchen Verbrennungsgrad erkennst du an Blasen?',['+Grad II','-Grad I','-Grad III'],'I Rötung, II Blasen, III Verkohlung.');
F('brand',5,'Ein Erwachsener hat Verbrennungen am gesamten linken Arm und an der Rumpfvorderseite. Wie viel Prozent der Körperoberfläche sind das?',{zahl:27,einheit:'%'},'Arm 9 % + Rumpfvorderseite 18 % = 27 %.');
F('brand',5,'Beide Beine eines Erwachsenen sind vollständig verbrannt. Wie viel Prozent der Körperoberfläche sind das?',{zahl:36,einheit:'%'},'Je Bein 18 %, zusammen 36 %.');
F('brand',5,'Eine Person brennt. Was ist beim Löschen richtig?',['+Löschdecke nur im Liegen verwenden','+Feuerlöscher nicht ins Gesicht richten','-Die Person weiterlaufen lassen'],'Im Stehen steigen Flammen und heiße Gase zum Gesicht.');
F('brand',4,'Jemand übergießt sich mit kochendem Wasser. Was tust du zuerst?',['+Die heiße, nasse Kleidung entfernen','-Die Kleidung anlassen und verbinden','-Mehl auf die Haut geben'],'Nasse Kleidung speichert Hitze und schädigt weiter.');
F('brand',3,'Wie viel Prozent der Körperoberfläche entspricht der Kopf eines Erwachsenen nach der 9er-Regel?',{zahl:9,einheit:'%'},'Kopf 9 %, wie auch jeder Arm.');

// Hypothermie
F('kaelte',5,'Ein stark unterkühlter Patient ist verwirrt. Wie gehst du vor?',['+Horizontal lagern und möglichst wenig bewegen','-Aufstehen und Kniebeugen machen lassen','-Heißen Alkohol geben'],'Bewegung bringt kaltes Blut zum Herzen.');
F('kaelte',4,'Ein unterkühlter Patient ist orientiert und bewegt sich normal. Was hilft?',['+Wärmeerhalt','+Bewegung','+Handwarme, gezuckerte Getränke','-Alkohol'],'Alkohol erweitert die Hautgefäße, der Körper verliert noch mehr Wärme.');
F('kaelte',4,'Was spricht für eine schwere Unterkühlung?',['+Bewusstseinseintrübung','+Kein Schmerzempfinden','+Träge Pupillenreflexe','-Heißhunger'],'Solange der Patient kräftig zittert und klar ist, ist die Unterkühlung eher leicht.');
F('kaelte',3,'Welche Infusion bereitest du bei einem eingetrübten, unterkühlten Patienten vor?',['+Eine warme Infusion','-Eine gekühlte Infusion','-Keine, Infusionen sind verboten'],'Kalte Flüssigkeit würde weiter auskühlen.');

// Gift
F('gift',5,'Ein Kind hat Abflussreiniger getrunken. Was darfst du auf keinen Fall tun?',['+Erbrechen auslösen','-Den Giftnotruf anrufen','-Die Verpackung sichern'],'Beim Erbrechen verätzt die Speiseröhre ein zweites Mal.');
F('gift',4,'Was tust du bei Verdacht auf eine Vergiftung?',['+Giftreste sicherstellen','+Erbrochenes aufbewahren','+Auf Eigenschutz achten','-Das Gift mit viel Milch verdünnen'],'Reste helfen der Klinik, das Gift zu bestimmen. Verdünnt wird laut Skript nicht.');
F('gift',3,'Welche Nummer hat die Giftinformation in Bayern?',['+089 / 19 240','-116 117','-110','-089 / 11 880'],'Bei Lebensgefahr wählst du immer zuerst die 112.');
F('gift',3,'Wie lagerst du einen wachen Patienten mit Vergiftung?',['+Nach Wunsch und Symptomen','-Immer in Schocklage','-Immer in Bauchlage'],'Eine feste Lagerung gibt es hier nicht.');

// Vokabular
F('vokabeln',2,'Was bedeutet „Tachykardie“?',['+Schneller Herzschlag','-Langsamer Herzschlag','-Schnelle Atmung','-Unregelmäßiger Herzschlag'],'Tachy heißt schnell, kardie bezieht sich auf das Herz.');
F('vokabeln',2,'Was bedeutet „Bradypnoe“?',['+Langsame Atmung','-Langsamer Herzschlag','-Atemstillstand','-Schnelle Atmung'],'Brady heißt langsam, pnoe bezieht sich auf die Atmung.');
F('vokabeln',3,'Was bedeutet „Apnoe“?',['+Atemstillstand','-Herzstillstand','-Atemnot','-Schnelle Atmung'],'Das A steht für „ohne“.');
F('vokabeln',3,'Wie nennt man den auffälligen Wert auf diesem Monitor?',['+Bradykardie','-Tachykardie','-Bradypnoe','-Hypotonie'],'42 Schläge pro Minute sind zu langsam. Die übrigen Werte sind normal.','monitor:hf=42,rr=112/70,spo2=97,af=12');
F('vokabeln',2,'Was bedeutet „Kontraindikation“?',['+Gegenanzeige','-Nebenwirkung','-Heilanzeige','-Überdosierung'],'Also ein Grund, eine Maßnahme nicht durchzuführen.');
F('vokabeln',2,'Was bedeutet „Auskultation“?',['+Abhören','-Abtasten','-Abklopfen','-Ansehen'],'Abtasten heißt Palpation.');
F('vokabeln',2,'Was ist die Trachea?',['+Luftröhre','-Speiseröhre','-Kehlkopf','-Rachen'],'Speiseröhre heißt Ösophagus, Kehlkopf heißt Larynx.');
F('vokabeln',2,'Wie wirkt ein antipyretisches Mittel?',['+Fiebersenkend','-Schmerzstillend','-Krampflösend','-Gerinnungshemmend'],'Schmerzstillend heißt analgetisch.');
F('vokabeln',3,'Wie wirkt ein antikoagulatives Mittel?',['+Gerinnungshemmend','-Blutdrucksenkend','-Beruhigend','-Keimreduzierend'],'Solche Patienten bluten stärker. Darum fragst du bei SAMPLER danach.');
F('vokabeln',2,'Was ist ein Antidot?',['+Ein Gegengift','-Ein Schmerzmittel','-Ein Antibiotikum','-Eine Allergie'],'Antidote werden bei Vergiftungen eingesetzt.');
F('vokabeln',2,'Was bedeutet „subkutan“?',['+Unter die Haut','-In die Vene','-Über den Mund','-Durch die Nase'],'Sub heißt unter, kutan bezieht sich auf die Haut.');
F('vokabeln',2,'Was bedeutet „lateral“?',['+Seitlich','-Vorn','-Hinten','-Oben'],'Anterior heißt vorn, posterior hinten.');

// Bild, Video und Ton
F('abcde',5,'Welche Maßnahme zeigt das Video?',['+Anlegen eines Tourniquets','-Anlegen einer Beckenschlinge','-Blutdruckmessung am Bein','-Schienen des Oberschenkels'],'Das Band wird angezogen und mit dem Knebel gespannt, bis die Blutung steht.','video:tourniquet');
F('poly',4,'Welche Maßnahme zeigt das Video?',['+Anlegen einer Beckenschlinge','-Anlegen eines Druckverbands am Bauch','-Achsgerechtes Drehen','-Anlegen eines Tourniquets'],'Hier wird ein Tuch auf Hüfthöhe zusammengezogen und verknotet. Das stabilisiert das Becken.','video:beckenschlinge');
F('poly',4,'Wozu dient die Maßnahme im Video?',['+Sie stabilisiert das Becken und bremst innere Blutungen','-Sie hält den Patienten warm','-Sie erleichtert die Atmung'],'Bei einem Beckenbruch sind bis zu 5 Liter Blutverlust möglich.','video:beckenschlinge');
F('asthma',5,'Höre dir das Atemgeräusch an. Wozu passt dieses Pfeifen (Giemen) am besten?',['+Zu Asthma bronchiale','-Zu einem Unterzucker','-Zu einem normalen Atemgeräusch','-Zu einem Schädel-Hirn-Trauma'],'Giemen entsteht, wenn Luft durch verengte Bronchien strömt.','ton:giemen');
F('atemweg',4,'Höre dir das Atemgeräusch an. Es handelt sich um einen Stridor. Wo liegt die Engstelle?',['+In den oberen Atemwegen, etwa am Kehlkopf','-In den Lungenbläschen','-In der Speiseröhre'],'Ein Stridor entsteht durch eine Enge weit oben, z. B. durch einen Fremdkörper oder eine Schwellung.','ton:stridor');
F('oedem',5,'Höre dir das Atemgeräusch an. Worauf weist dieses Rasseln hin?',['+Auf Flüssigkeit in der Lunge','-Auf einen verengten Kehlkopf','-Auf eine gesunde Lunge'],'Rasselgeräusche entstehen durch Flüssigkeit in den Atemwegen, z. B. beim Lungenödem oder bei einer Lungenentzündung.','ton:rasseln');
F('schock',5,'Welches Bild zeigt die Schocklage?',['+Bild C','-Bild A','-Bild B','-Bild D'],'A Knierolle, B Klappmesserlage, C Schocklage, D Oberkörper 30° erhöht.','posen:knie,klapp,schock,ok30');
F('allergie',5,'Wacher Patient mit allergischem Schock: Welche Lagerung sieht das Skript vor?',['+Bild A','-Bild B','-Bild C','-Bild D'],'Die Klappmesserlage (A): Oberkörper 45° und Beine erhöht.','posen:klapp,schock,knie,flach');
F('herz',5,'Wacher Patient mit Brustschmerz und Atemnot: Welche Lagerung ist richtig?',['+Bild D','-Bild A','-Bild B','-Bild C'],'Atemerleichternd sitzen (D) entlastet Herz und Lunge. Die Schocklage (A) ist hier verboten.','posen:schock,flach,klapp,sitz');
F('abdomen',5,'Wacher Patient mit stumpfem Bauchtrauma: Welche Lagerung ist richtig?',['+Bild B','-Bild A','-Bild C','-Bild D'],'Flach mit Knierolle (B). Das entspannt die Bauchdecke.','posen:sitz,knie,klapp,ok30');
F('seitenlage',5,'Der Patient ist bewusstlos und atmet normal. Welche Lagerung ist richtig?',['+Bild C','-Bild A','-Bild B','-Bild D'],'Seitenlage (C), damit der Atemweg frei bleibt.','posen:flach,schock,seite,ok30');
F('apoplex',5,'Verdacht auf Schlaganfall, RR 190/100, Patient ist wach. Welche Lagerung ist richtig?',['+Bild A','-Bild B','-Bild C','-Bild D'],'Über 130 mmHg systolisch wird der Oberkörper um 30° erhöht (A).','posen:ok30,flach,schock,knie');
F('brand',5,'Die roten Flächen sind verbrannt, beim Rumpf nur die Vorderseite. Wie viel Prozent der Körperoberfläche sind das?',{zahl:27,einheit:'%'},'Kopf 9 % + Rumpfvorderseite 18 % = 27 %.','flaeche:kopf,rumpf');
F('brand',5,'Die roten Körperteile sind rundum verbrannt. Wie viel Prozent der Körperoberfläche sind das?',{zahl:27,einheit:'%'},'Ein Arm 9 % + ein Bein 18 % = 27 %.','flaeche:arml,beinl');
F('brand',5,'Die roten Körperteile sind rundum verbrannt. Wie viel Prozent der Körperoberfläche sind das?',{zahl:18,einheit:'%'},'Zwei Arme mit je 9 % ergeben 18 %.','flaeche:armr,arml');
F('brand',4,'Welche Zeichen einer Verbrennung zweiten Grades erkennst du?',['+Blasenbildung','+Rötung','-Verkohlung der ganzen Hand'],'Die Blase ist teils aufgegangen, darunter liegt gerötete, nasse Haut.','foto:brandwunde');
F('vokabeln',4,'Beobachte die Atmung und zähle mit der Uhr. Wie nennst du diese Atemfrequenz beim Erwachsenen?',['+Tachypnoe','-Bradypnoe','-Apnoe','-Normale Atmung'],'Das sind 32 Atemzüge pro Minute. Normal sind laut Skript 8 bis 15.','atmung:32');
F('normwerte',4,'Beobachte die Atmung und zähle mit der Uhr. Wie beurteilst du sie beim Erwachsenen?',['+Normale Atemfrequenz','-Zu schnell','-Zu langsam','-Atemstillstand'],'Das sind 12 Atemzüge pro Minute, der Normbereich liegt bei 8 bis 15.','atmung:12');
F('rea',5,'Die Person reagiert nicht. Du beobachtest die Atmung 10 Sekunden lang. Was tust du?',['+Notruf und Reanimation beginnen','-Seitenlage','-Weitere 5 Minuten beobachten','-Schocklage'],'Der Brustkorb hebt sich nicht: keine normale Atmung.','atmung:0');
F('rea',5,'Welcher Fehler ist bei dieser Herzdruckmassage zu sehen?',['+Die Arme sind gebeugt','-Der Helfer drückt mit gestreckten Armen','-Der Patient liegt auf dem Rücken'],'Mit gestreckten Armen drückst du senkrecht mit dem Körpergewicht. Gebeugte Arme kosten Kraft und Tiefe.','hdmfalsch');
F('rea',4,'Welches Gerät siehst du?',['+AED mit Klebeelektroden','-Absaugpumpe','-Blutdruckmessgerät','-Beatmungsgerät'],'Ein automatisierter externer Defibrillator, hier ein Trainingsgerät. Er gibt Anweisungen und analysiert den Rhythmus.','foto:aedgeraet');
F('rea',4,'Wofür brauchst du dieses Gerät?',['+Um Blut, Schleim oder Erbrochenes aus dem Mund abzusaugen','-Um Sauerstoff zu geben','-Um den Blutdruck zu messen'],'Das ist eine Absaugpumpe. „Absaugbereitschaft“ heißt, dass sie einsatzbereit am Kopf steht.','foto:absaugpumpe');
F('atemweg',5,'Welche Maßnahme zeigt die Animation?',['+Oberbauchkompression','-Schläge zwischen die Schulterblätter','-Herzdruckmassage','-Rautek-Rettungsgriff'],'Der Helfer steht hinter dem Patienten und zieht ruckartig nach innen und oben. Das geschieht im Wechsel mit Rückenschlägen.','oberbauch');
F('krampf',5,'Der Patient krampft neben einem Tisch. Was ist richtig?',['+Den Tisch wegrücken','+Etwas Weiches unter den Kopf legen','+Auf die Uhr schauen','-Die Beine festhalten'],'Vor Verletzungen schützen und die Dauer notieren. Nicht festhalten.','krampf');
F('apoplex',5,'Der Patient versucht zu lächeln. Woran denkst du?',['+An einen Schlaganfall','-An einen Asthmaanfall','-An eine Unterkühlung'],'Eine Gesichtshälfte hängt herab. Prüfe auch Arme und Sprache und rufe sofort den Notruf.','gesicht');
F('herz',5,'Der Patient beschreibt starken Druck an den rot markierten Stellen. Woran denkst du zuerst?',['+An einen Herzinfarkt','-An eine Gallenkolik','-An einen Armbruch'],'Druck hinter dem Brustbein mit Ausstrahlung in Arm und Kiefer ist typisch.','schmerzort');
F('vokabeln',4,'Wie nennst du den Herzrhythmus auf diesem Monitor?',['+Arrhythmisch','-Regelmäßig','-Bradykard'],'Die Abstände zwischen den Ausschlägen sind ungleich. Die Frequenz ist mit 82 kaum erhöht.','monitor:hf=82,rr=124/80,spo2=97,af=14,rh=arr');
F('allergie',4,'Wie heißen diese Hautveränderungen, und wozu passen sie?',['+Quaddeln, passend zu einer allergischen Reaktion','-Brandblasen, passend zu einer Verbrennung','-Strommarken, passend zu einem Stromunfall'],'Quaddeln sind juckende Erhebungen der Haut. Kommen Atemnot oder Schockzeichen dazu, droht ein allergischer Schock.','foto:quaddeln');
F('allergie',4,'Ein Patient mit bekannter Wespenallergie hat dieses Mittel dabei. Was ist es?',['+Ein Notfall-Autoinjektor mit Adrenalin','-Ein Insulin-Pen','-Ein Asthmaspray','-Ein Fieberthermometer'],'Bei patienteneigenen Medikamenten leistest du Hilfestellung.','foto:autoinjektor');
F('schock',4,'Was fällt an dieser Hand auf?',['+Zyanose: bläuliche Verfärbung','-Rötung wie bei Sonnenbrand','-Quaddeln'],'Blaue Haut weist auf zu wenig Sauerstoff im Blut oder schlechte Durchblutung hin.','foto:zyanose');
F('normwerte',4,'Was wird hier geprüft?',['+Die Rekapillarisierungszeit','-Der Blutzucker','-Der Muskelreflex','-Die Körpertemperatur'],'Man drückt kurz und misst, wie schnell die Farbe zurückkehrt. Laut Skript normal: unter 1 Sekunde.','foto:recap');
F('normwerte',3,'Wofür brauchst du dieses Gerät?',['+Zum Messen des Blutdrucks','-Zum Abbinden einer Blutung','-Zum Messen der Sauerstoffsättigung'],'Manschette und Manometer. Für den diastolischen Wert brauchst du zusätzlich ein Stethoskop.','foto:manschette');
F('vokabeln',3,'Für welche Untersuchung brauchst du dieses Instrument?',['+Auskultation','-Palpation','-Inspektion'],'Auskultation heißt Abhören, hier mit dem Stethoskop.','foto:stethoskop');
F('abcde',4,'Der Pfeil zeigt auf eine gestaute Halsvene. Bei welchem Buchstaben prüfst du die Halsvenen laut Skript?',['+B','-A','-D','-E'],'Die Halsvenen gehören im Skript zu Breathing.','foto:halsvene');
F('schock',4,'Was trägt die Patientin im Gesicht?',['+Eine Sauerstoffmaske mit Reservoir','-Eine Sauerstoffbrille','-Eine Verneblermaske','-Eine Beatmungsmaske'],'Der Beutel ist das Reservoir. Damit sind hohe Sauerstoffmengen möglich.','foto:sauerstoffmaske');
F('seitenlage',3,'Womit bekommt die Patientin hier Sauerstoff?',['+Mit einer Sauerstoffbrille','-Mit einer Maske mit Reservoir','-Mit einem Guedeltubus'],'Über die Brille gibst du laut Skript 4 Liter pro Minute.','foto:sauerstoffbrille');
F('asthma',4,'Welches Hilfsmittel siehst du?',['+Eine Verneblermaske','-Eine Sauerstoffmaske mit Reservoir','-Eine Sauerstoffbrille'],'Im kleinen Behälter wird das Medikament vernebelt. Beim Asthmaanfall bereitest du sie vor.','foto:vernebler');
F('sht',4,'Welchen Zweck hat das Hilfsmittel am Hals der Patientin?',['+Es schränkt die Bewegung der Halswirbelsäule ein','-Es stillt eine Blutung am Hals','-Es kühlt bei einer Allergie'],'Eine HWS-Orthese („Halskrause“) dient der Immobilisation.','foto:halskrause');
F('thorax',5,'Eine Lunge ist zusammengefallen, wie rechts im Bild. Was hörst du dort beim Abhören?',['+Ein abgeschwächtes oder fehlendes Atemgeräusch','-Ein besonders lautes Atemgeräusch','-Darmgeräusche'],'Wo sich die Lunge nicht entfaltet, strömt kaum Luft. Das ist ein Pneumothorax.','foto:pneumothorax');
F('hypogly',5,'Der Patient ist aggressiv und verwirrt. Was ist die wahrscheinlichste Ursache?',['+Unterzucker','-Überzucker','-Der Wert ist normal'],'35 mg/dl ist stark erniedrigt. Verhalten wie bei Betrunkenen ist typisch, deshalb immer messen.','bz:35');
F('oedem',5,'Der Patient sitzt, ringt nach Luft und hustet Schaum. Du siehst diese Werte. Was tust du?',['+O₂ über Maske 12–15 l','+Aufrecht sitzen lassen','+Absaugung bereitstellen','-Schocklage'],'Das Bild passt zum Lungenödem. Erhöhte Beine würden es verschlimmern.','monitor:hf=118,rr=210/115,spo2=82,af=30');

/* Feste ID aus Kapitel + Fragetext + Medium, damit der Lernstand Änderungen am Katalog übersteht */
FRAGEN.forEach(q => { let h = 5381; const s = q.k + q.f + (q.m || ''); for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; q.id = h.toString(36); });
