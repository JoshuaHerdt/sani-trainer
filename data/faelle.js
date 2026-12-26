/* Fallbeispiele. Jeder Schritt: lage (was du siehst), m (Monitor oder Bild), f (Frage),
   a: [richtig 1/0, Entscheidung, Folge, optional neue Monitorwerte nach dieser Entscheidung].
   Nach einer falschen Wahl geht es auf dem richtigen Weg weiter (dann gilt "e"). */
const FAELLE = [
{ id:'wespe', t:'Atemnot im Biergarten', k:'allergie', meldung:'Frau, 34 Jahre, nach Insektenstich. Bekommt schlecht Luft.', schritte:[
  { lage:'Die Frau sitzt am Tisch, kratzt sich am Hals und ringt nach Luft. Um den Tisch schwirren viele Wespen.', f:'Was tust du zuerst?', e:'Eigenschutz zuerst, dann der Patient. Der Notruf erfolgt parallel.', a:[
    [1,'Mit ihr weg von den Wespen, sie ansprechen und den Notruf veranlassen','Ihr seid in Sicherheit. Der Rettungsdienst ist unterwegs.'],
    [0,'Am Tisch sofort den Blutdruck messen','Eine Wespe sticht dich in die Hand. Jetzt bist du selbst abgelenkt.'],
    [0,'Ihr ein Glas Wasser zu trinken geben','Sie verschluckt sich, die Atemnot wird schlimmer.'] ]},
  { lage:'An Hals und Armen siehst du Quaddeln. Beim Einatmen hörst du ein Pfeifen. Sie sagt: „Ich habe Angst zu sterben.“', m:'monitor:hf=124,rr=92/54,spo2=91,af=26', f:'Woran denkst du?', e:'Hautzeichen, inspiratorischer Stridor, schneller Puls und niedriger Blutdruck nach einem Stich: allergischer Schock.', a:[
    [1,'Allergischer Schock','Richtig erkannt. Atmung und Kreislauf sind gleichzeitig bedroht.'],
    [0,'Asthmaanfall','Du suchst nach einem Asthmaspray. Währenddessen fällt der Blutdruck weiter.','monitor:hf=132,rr=84/48,spo2=89,af=28'],
    [0,'Panikattacke','Du redest nur beruhigend auf sie ein. Der Blutdruck fällt weiter.','monitor:hf=132,rr=84/48,spo2=89,af=28'] ]},
  { lage:'Sie ist wach, aber blass und schwach.', m:'monitor:hf=126,rr=88/50,spo2=90,af=27', f:'Wie lagerst du sie?', e:'Klappmesserlage: Oberkörper 45° für die Atmung, Beine hoch für den Kreislauf.', a:[
    [1,'Oberkörper 45° hoch und Beine erhöht','Das Atmen fällt ihr etwas leichter, der Blutdruck hält sich.','monitor:hf=122,rr=92/54,spo2=91,af=25'],
    [0,'Flach mit erhöhten Beinen','Im Liegen bekommt sie deutlich schlechter Luft.','monitor:hf=134,rr=92/54,spo2=85,af=32'],
    [0,'Aufstehen und an die frische Luft gehen','Ihr wird schwarz vor Augen, sie sackt zusammen.','monitor:hf=138,rr=70/40,spo2=87,af=30'] ]},
  { lage:'In ihrer Handtasche liegt ein Notfallset mit diesem Stift. Er ist ihr ärztlich verordnet.', m:'foto:autoinjektor', f:'Was machst du damit?', e:'Bei patienteneigenen Medikamenten leistest du Hilfestellung. Adrenalin ist beim allergischen Schock das wichtigste Mittel.', a:[
    [1,'Ihr helfen, ihn sofort anzuwenden','Sie setzt den Stift am äußeren Oberschenkel an. Nach wenigen Minuten atmet sie ruhiger.','monitor:hf=116,rr=102/60,spo2=93,af=22'],
    [0,'Einpacken und in der Klinik abgeben','Wertvolle Zeit vergeht, die Schwellung nimmt zu.','monitor:hf=136,rr=78/44,spo2=86,af=31'],
    [0,'Den Inhalt trinken lassen','Das Mittel wirkt so nicht. Es muss in den Muskel.','monitor:hf=134,rr=80/46,spo2=87,af=30'] ]},
  { lage:'Dein Kollege holt Sauerstoff und Infusionen.', m:'monitor:hf=114,rr=102/60,spo2=93,af=22', f:'Was bereitet ihr vor?', e:'Laut Skript: O₂ über Maske 15 l und zwei Infusionen, die zügig laufen.', a:[
    [1,'O₂ über Maske 15 l, zwei Infusionen für zügige Gabe','Die Werte erholen sich weiter.','monitor:hf=104,rr=112/68,spo2=97,af=18'],
    [0,'O₂ über Brille 4 l, eine Infusion sehr langsam','Das reicht nicht. Die weiten Gefäße brauchen schnell Volumen.','monitor:hf=122,rr=92/52,spo2=91,af=25'],
    [0,'Nichts, der Stift wirkt ja schon','Die Wirkung kann nachlassen, der Blutdruck sinkt wieder.','monitor:hf=126,rr=88/50,spo2=90,af=26'] ]},
  { lage:'Der Rettungsdienst ist fast da. Sie sagt: „Mir geht es gut, ich möchte nach Hause.“', m:'monitor:hf=96,rr=116/72,spo2=98,af=16', f:'Wie reagierst du?', e:'Die Reaktion kann nach Stunden erneut auftreten. Sie muss überwacht und ärztlich versorgt werden.', a:[
    [1,'Ihr erklären, dass sie in die Klinik muss, und weiter überwachen','Sie versteht das. Du übergibst sie stabil an den Rettungsdienst.'],
    [0,'Sie nach Hause gehen lassen','Auf dem Parkplatz bekommt sie erneut Atemnot.','monitor:hf=128,rr=86/50,spo2=89,af=28'],
    [0,'Monitor abbauen, sie soll sitzen bleiben','Einen Rückfall würdest du so zu spät bemerken.'] ]} ]},

{ id:'buero', t:'Brustschmerz im Büro', k:'herz', meldung:'Mann, 58 Jahre, starke Schmerzen in der Brust.', schritte:[
  { lage:'Der Mann sitzt vornübergebeugt, ist blass und schweißnass. Er drückt die Faust auf die Brust. Der Schmerz zieht in den linken Arm.', m:'schmerzort', f:'Woran denkst du zuerst?', e:'Druckschmerz hinter dem Brustbein mit Ausstrahlung und Schweiß: Verdacht auf Herzinfarkt. Notruf mit Notarzt.', a:[
    [1,'Herzinfarkt, sofort Notruf','Der Notarzt ist alarmiert. Du bleibst beim Patienten.'],
    [0,'Muskelverspannung, Rücken massieren','Die Schmerzen werden stärker und du verlierst Zeit.'],
    [0,'Magenverstimmung, erst einmal abwarten','Nach zehn Minuten ist er noch blasser. Ein Infarkt duldet kein Warten.'] ]},
  { lage:'Er atmet schnell und hat Todesangst.', m:'monitor:hf=104,rr=142/88,spo2=97,af=20', f:'Wie lagerst du ihn?', e:'Atemerleichternd sitzend, enge Kleidung öffnen, beruhigen. Das entlastet das Herz.', a:[
    [1,'Sitzend mit aufgerichtetem Oberkörper, Kragen öffnen','Er atmet etwas ruhiger.','monitor:hf=98,rr=138/86,spo2=97,af=18'],
    [0,'Schocklage','Das Blut aus den Beinen belastet das Herz. Er bekommt schlechter Luft.','monitor:hf=118,rr=128/80,spo2=92,af=26'],
    [0,'Umhergehen lassen, damit er sich beruhigt','Jede Anstrengung kostet das Herz Sauerstoff. Der Schmerz nimmt zu.','monitor:hf=126,rr=150/92,spo2=94,af=26'] ]},
  { lage:'Dein Kollege hält die Sauerstoffmaske bereit.', m:'monitor:hf=98,rr=138/86,spo2=97,af=18', f:'Gibst du Sauerstoff?', e:'Über 94 % gibst du beim Herzinfarkt laut Skript keinen Sauerstoff. Ziel sind 94 bis 96 %.', a:[
    [1,'Nein, aber die Sättigung weiter überwachen','Richtig. Fällt der Wert ab, seid ihr vorbereitet.'],
    [0,'Ja, über Maske 15 l','Unnötig: Zu viel Sauerstoff kann beim Infarkt schaden.'],
    [0,'Ja, und dafür den Monitor abbauen','Ohne Monitor würdest du eine Verschlechterung verpassen.'] ]},
  { lage:'Plötzlich verdreht er die Augen und sackt zusammen. Er reagiert nicht mehr auf Ansprache und Anfassen.', f:'Was tust du jetzt?', e:'Rückenlage, Atemwege freimachen und höchstens 10 Sekunden die Atmung kontrollieren.', a:[
    [1,'Auf den Rücken legen, Atemwege freimachen, 10 Sekunden Atmung prüfen','Du beugst dich über ihn: sehen, hören, fühlen.'],
    [0,'Sofort in die Seitenlage bringen','Ohne Atemkontrolle merkst du nicht, dass er nicht mehr atmet.'],
    [0,'Blutdruck messen','Die Manschette zeigt nichts an. Du hast wertvolle Sekunden verloren.'] ]},
  { lage:'Der Brustkorb hebt sich nicht. Du hörst nur ein einzelnes Schnappen.', m:'atmung:0', f:'Wie geht es weiter?', e:'Schnappatmung ist keine normale Atmung. Drücken, bis der AED da ist, im Verhältnis 30:2.', a:[
    [1,'Herzdruckmassage beginnen, Kollege meldet die Reanimation und holt den AED','Du drückst fest in der Mitte der Brust.'],
    [0,'Seitenlage, er schnappt ja noch nach Luft','Schnappatmung ist ein Zeichen des Kreislaufstillstands. Ohne Druckmassage fehlt dem Gehirn Sauerstoff.'],
    [0,'Noch einmal eine Minute lang die Atmung beobachten','Jede Minute ohne Druckmassage senkt die Überlebenschance.'] ]},
  { lage:'Der Kollege kommt mit dem AED zurück.', m:'film:hdm', f:'Wie arbeitet ihr zusammen?', e:'Die Druckmassage läuft weiter, während der andere die Elektroden klebt. Pause nur für Analyse und Schock.', a:[
    [1,'Du drückst weiter, er klebt die Elektroden','Der AED startet die Analyse. Niemand berührt den Patienten.'],
    [0,'Ihr macht beide Pause und lest die Anleitung','In der Pause fließt kein Blut zum Gehirn.'],
    [0,'Erst nach zehn Minuten Druckmassage den AED einschalten','Der AED soll so früh wie möglich eingesetzt werden.'] ]},
  { lage:'Der AED hat einen Schock abgegeben.', m:'foto:aedgeraet', f:'Was machst du direkt danach?', e:'Sofort weiterdrücken, 30:2. Alle 2 Minuten analysiert der AED neu, dann wechselt ihr euch ab.', a:[
    [1,'Sofort weiter mit der Herzdruckmassage','Nach zwei Minuten bewegt er sich und atmet wieder normal. Der Notarzt übernimmt.'],
    [0,'Warten, ob er aufwacht','Direkt nach dem Schock pumpt das Herz oft noch nicht ausreichend.'],
    [0,'Den AED abkleben','Die Elektroden bleiben dran. Das Herz kann erneut flimmern.'] ]} ]},

{ id:'motorrad', t:'Motorradunfall auf der Landstraße', k:'poly', meldung:'Motorradfahrer, 41 Jahre, mit Leitplanke kollidiert.', schritte:[
  { lage:'Ihr trefft als Erste ein. Der Mann liegt ohne Helm am Fahrbahnrand und schreit. Autos fahren dicht vorbei.', f:'Was hat Vorrang?', e:'Eigenschutz und Absichern zuerst. Ein weiterer Unfall gefährdet alle.', a:[
    [1,'Unfallstelle absichern, Überblick verschaffen, Kräfte nachfordern','Die Fahrbahn ist gesichert, ihr könnt gefahrlos arbeiten.'],
    [0,'Sofort zum Patienten rennen','Ein Auto bremst knapp vor dir. Fast hätte es einen zweiten Verletzten gegeben.'],
    [0,'Zuerst Personalien aufnehmen','Das hat Zeit. Die Stelle ist noch immer ungesichert.'] ]},
  { lage:'Aus dem rechten Oberschenkel spritzt hellrotes Blut. Er ist ansprechbar.', m:'monitor:hf=128,rr=98/60,spo2=93,af=26', f:'Womit beginnst du?', e:'xABCDE: Die lebensbedrohliche Blutung kommt vor A.', a:[
    [1,'Die Blutung sofort mit starkem Druck stillen','Die Blutung wird schwächer, steht aber noch nicht.'],
    [0,'Mit A beginnen und den Mundraum ansehen','Er spricht, der Atemweg ist also frei. Währenddessen verliert er viel Blut.','monitor:hf=140,rr=78/46,spo2=91,af=30'],
    [0,'SAMPLER-Anamnese erheben','Während du fragst, wird die Blutlache größer.','monitor:hf=140,rr=78/46,spo2=91,af=30'] ]},
  { lage:'Trotz Druck und Druckverband blutet es stark weiter.', m:'monitor:hf=132,rr=90/54,spo2=92,af=27', f:'Was nun?', e:'Reicht der Druckverband nicht, legst du oberhalb der Wunde ein Tourniquet an und notierst die Uhrzeit.', a:[
    [1,'Tourniquet oberhalb der Wunde anlegen und Uhrzeit notieren','Die Blutung steht.','monitor:hf=126,rr=92/56,spo2=92,af=26'],
    [0,'Tourniquet unterhalb der Wunde anlegen','Das Blut kommt vom Herzen. Unterhalb der Wunde wirkt das Abbinden nicht.','monitor:hf=142,rr=74/42,spo2=90,af=31'],
    [0,'Das Bein kühlen und abwarten','Kühlen stoppt keine spritzende Blutung.','monitor:hf=142,rr=74/42,spo2=90,af=31'] ]},
  { lage:'A: Atemweg frei, HWS wird gehalten. B: Links hörst du kaum ein Atemgeräusch, jeder Atemzug schmerzt.', m:'monitor:hf=126,rr=92/56,spo2=90,af=28', f:'Was tust du bei B?', e:'Verdacht auf Pneumothorax. Probleme werden sofort behandelt, bevor es mit C weitergeht. O₂ über Maske 12–15 l.', a:[
    [1,'O₂ über Maske 12–15 l geben, Brustkorb freimachen, Befund an den Notarzt melden','Die Sättigung steigt.','monitor:hf=122,rr=92/56,spo2=95,af=24'],
    [0,'Merken und erst nach E behandeln','Die Sättigung fällt weiter. Probleme behandelst du immer sofort.','monitor:hf=134,rr=88/52,spo2=84,af=33'],
    [0,'Aufsetzen und umhergehen lassen','Bei Polytrauma wird immobilisiert. Bewegung kann Wirbelsäule und Becken schaden.','monitor:hf=138,rr=76/44,spo2=87,af=32'] ]},
  { lage:'C: Er klagt über starke Schmerzen im Becken, der Blutdruck sinkt.', m:'monitor:hf=134,rr=84/48,spo2=95,af=25', f:'Was machst du?', e:'In das Becken können bis zu 5 Liter Blut verloren gehen. Bei Verdacht: Beckenschlinge, flach lagern, Volumen.', a:[
    [1,'Beckenschlinge anlegen, flach lagern, Infusionen vorbereiten','Das Becken ist stabilisiert, der Blutdruck fängt sich.','monitor:hf=120,rr=96/58,spo2=96,af=22'],
    [0,'Das Becken mehrfach kräftig hin und her bewegen','Du löst Blutgerinnsel, die innere Blutung nimmt zu.','monitor:hf=146,rr=68/38,spo2=93,af=30'],
    [0,'Nur ein Schmerzmittel anfordern','Die Ursache bleibt, er verliert weiter Blut.','monitor:hf=142,rr=74/42,spo2=93,af=28'] ]},
  { lage:'D ist unauffällig. Zur Untersuchung habt ihr ihn entkleidet. Er zittert.', m:'monitor:hf=118,rr=98/60,spo2=96,af=21', f:'Was ist bei E jetzt wichtig?', e:'Auskühlung verschlechtert die Blutgerinnung. Nach dem Bodycheck sofort zudecken.', a:[
    [1,'Bodycheck abschließen und ihn warm einpacken','Er zittert weniger und bleibt stabil.','monitor:hf=112,rr=102/62,spo2=97,af=19'],
    [0,'Offen liegen lassen, damit alle die Wunden sehen','Er kühlt aus, das Blut gerinnt schlechter.','monitor:hf=128,rr=88/52,spo2=95,af=24'],
    [0,'Das Tourniquet zum Nachsehen kurz öffnen','Es spritzt sofort wieder. Das Tourniquet bleibt zu, bis ein Arzt übernimmt.','monitor:hf=140,rr=76/44,spo2=94,af=28'] ]},
  { lage:'Der Notarzt trifft ein.', m:'monitor:hf=112,rr=102/62,spo2=97,af=19', f:'Wie übergibst du?', e:'Nach ABCDE gegliedert, mit Uhrzeit des Tourniquets. So geht nichts Wichtiges verloren.', a:[
    [1,'Gegliedert nach ABCDE, mit Maßnahmen und Tourniquet-Zeit','Der Notarzt hat nach 30 Sekunden alle wichtigen Informationen.'],
    [0,'Alles in der Reihenfolge erzählen, wie es dir einfällt','Der Notarzt muss mehrfach nachfragen.'],
    [0,'Nur auf den Monitor zeigen','Blutverlust, Pneumothorax-Verdacht und Tourniquet-Zeit stehen dort nicht.'] ]} ]},

{ id:'fest', t:'Verwirrt auf dem Stadtfest', k:'hypogly', meldung:'Mann, 27 Jahre, torkelt und ist aggressiv. Angeblich betrunken.', schritte:[
  { lage:'Der Mann sitzt auf einer Bank, zittert und schwitzt. Er lallt. Ein Passant sagt: „Der ist einfach besoffen.“', f:'Wie gehst du vor?', e:'„Betrunken“ ist keine Diagnose. Hinter Verwirrtheit können Unterzucker, Schlaganfall oder Kopfverletzung stecken.', a:[
    [1,'Auf Eigenschutz achten, ruhig ansprechen und nach ABCDE untersuchen','Er lässt dich an sich heran. Du riechst keinen Alkohol.'],
    [0,'Ihn ausschlafen lassen','Eine halbe Stunde später wäre er bewusstlos.'],
    [0,'Ihn festhalten, bis die Polizei kommt','Er wehrt sich heftig. Du erfährst nichts über die Ursache.'] ]},
  { lage:'A, B und C sind weitgehend unauffällig. Er weiß nicht, wo er ist.', m:'monitor:hf=108,rr=134/80,spo2=98,af=15', f:'Welche Messung ist jetzt am wichtigsten?', e:'Bei jeder Bewusstseinsstörung gehört unter D die Blutzuckermessung dazu.', a:[
    [1,'Blutzucker','Das Gerät piept.'],
    [0,'Körpertemperatur','37,1 °C. Das erklärt die Verwirrtheit nicht.'],
    [0,'Keine, die Werte sind ja gut','Unter D fehlt noch etwas. Er wird zunehmend schläfrig.'] ]},
  { lage:'Er ist wach, kann schlucken und einfache Aufforderungen befolgen.', m:'bz:38', f:'Was tust du?', e:'38 mg/dl ist ein deutlicher Unterzucker. Solange er wach ist und sicher schluckt, bekommt er Zucker zu essen oder zu trinken.', a:[
    [1,'Traubenzucker oder ein zuckerhaltiges Getränk geben','Er trinkt einen Becher Limonade.'],
    [0,'Insulin aus seiner Tasche spritzen','Lebensgefährlich: Insulin senkt den Zucker noch weiter.','bz:24'],
    [0,'Ein Light-Getränk geben','Light-Getränke enthalten keinen Zucker. Der Wert bleibt niedrig.','bz:35'] ]},
  { lage:'Er wirkt schon etwas klarer.', m:'monitor:hf=100,rr=130/80,spo2=98,af=14', f:'Wie überwachst du ihn?', e:'Laut Skript wird der Blutzucker alle 5 Minuten kontrolliert.', a:[
    [1,'Blutzucker alle 5 Minuten messen, Vitalwerte engmaschig','Nach fünf Minuten misst du erneut.'],
    [0,'Einmal in einer Stunde nachmessen','In dieser Zeit könnte der Wert unbemerkt wieder fallen.'],
    [0,'Gar nicht, er spricht ja wieder','Die Besserung kann trügen.'] ]},
  { lage:'Er ist wach und fast orientiert.', m:'bz:62', f:'Was machst du bei diesem Wert?', e:'Unter 70 mg/dl ist er noch zu niedrig. Weiter Zucker geben und kontrollieren.', a:[
    [1,'Noch einmal Zucker geben und weiter kontrollieren','Zehn Minuten später liegt der Wert bei 96 mg/dl.','bz:96'],
    [0,'Aufhören, der Wert ist normal','Normal sind 70 bis 110 mg/dl. Der Wert sinkt erneut.','bz:48'],
    [0,'Jetzt Insulin geben, damit der Zucker nicht zu hoch wird','Der Wert stürzt wieder ab.','bz:31'] ]},
  { lage:'Er ist klar und erzählt: Er ist Diabetiker, hat Insulin gespritzt und danach nichts gegessen. Er möchte allein nach Hause.', m:'bz:96', f:'Was ist richtig?', e:'Insulin kann länger wirken als der gegebene Zucker. Er braucht ärztliche Abklärung und darf nicht allein bleiben.', a:[
    [1,'SAMPLER vervollständigen, weiter überwachen und ärztlich abklären lassen','Du übergibst ihn dem Rettungsdienst, mit allen Messwerten und Uhrzeiten.'],
    [0,'Allein gehen lassen, der Wert ist ja normal','Auf dem Heimweg sinkt der Zucker wieder.','bz:44'],
    [0,'Ihn mit dem Auto selbst nach Hause fahren lassen','Bei erneutem Unterzucker am Steuer wäre das lebensgefährlich, auch für andere.','bz:44'] ]} ]},

{ id:'fahrrad', t:'Sturz mit dem Fahrrad', k:'sht', meldung:'Frau, 19 Jahre, Sturz ohne Helm. War kurz bewusstlos.', schritte:[
  { lage:'Die Unfallstelle ist gesichert. Die Frau liegt auf dem Rücken, ist wach und hat eine Platzwunde an der Schläfe. Sie will aufstehen.', f:'Was tust du zuerst?', e:'Bei jedem Schädel-Hirn-Trauma an die Halswirbelsäule denken und den Kopf ruhig halten.', a:[
    [1,'Sie bitten, liegen zu bleiben, und den Kopf stabilisieren','Sie bleibt ruhig liegen. Dein Kollege holt die Halskrause.'],
    [0,'Ihr beim Aufstehen helfen','Ihr wird schwindlig. Bei einer verletzten Halswirbelsäule wäre das gefährlich gewesen.'],
    [0,'Den Kopf zum Test nach allen Seiten drehen','Das kann bei einer Wirbelsäulenverletzung das Rückenmark schädigen.'] ]},
  { lage:'Das Schädel-Hirn-Trauma ist geschlossen. Beim Bodycheck findest du keine weiteren Verletzungen. Die HWS ist immobilisiert.', m:'monitor:hf=84,rr=138/82,spo2=98,af=14', f:'Wie lagerst du sie?', e:'Laut Skript: RR systolisch über 130 mmHg, also Oberkörper 30° erhöht. Unter 130 mmHg oder bei offenem SHT flach.', a:[
    [1,'Oberkörper 30° erhöht','Sie liegt gut und ist ansprechbar.'],
    [0,'Schocklage','Dadurch steigt der Druck im Kopf. Sie klagt über stärkere Kopfschmerzen.','monitor:hf=78,rr=152/88,spo2=98,af=13'],
    [0,'Bauchlage','So kannst du Atmung und Pupillen nicht kontrollieren.'] ]},
  { lage:'Sie ist völlig klar, scherzt und möchte nach Hause.', m:'monitor:hf=78,rr=134/80,spo2=98,af=13', f:'Wie entscheidest du?', e:'Das kann ein freies Intervall sein. Nach Bewusstlosigkeit gehört sie in die Klinik.', a:[
    [1,'Weiter überwachen, der Rettungsdienst nimmt sie mit','Du prüfst alle paar Minuten Bewusstsein und Pupillen.'],
    [0,'Sie gehen lassen, es geht ihr ja gut','Eine Blutung im Schädel macht oft erst nach einer beschwerdefreien Zeit Symptome.'],
    [0,'Ihr eine Schmerztablette geben und die Überwachung beenden','Du würdest eine Eintrübung nicht bemerken.'] ]},
  { lage:'Zwanzig Minuten später öffnet sie die Augen nur noch auf Schmerzreiz. Sie gibt unverständliche Laute von sich und wehrt den Schmerz gezielt ab.', m:'monitor:hf=62,rr=158/88,spo2=97,af=11', f:'Welcher GCS ergibt sich?', e:'Augen 2 + Sprache 2 + Motorik 5 = 9. Gestartet ist sie mit 15.', a:[
    [1,'9','Ein Abfall um 6 Punkte ist alarmierend.'],
    [0,'12','Rechne nach: Augen 2, Sprache 2, Motorik 5.'],
    [0,'6','Rechne nach: Augen 2, Sprache 2, Motorik 5.'] ]},
  { lage:'Du leuchtest in die Augen.', m:'pupillen:aniso', f:'Was schließt du daraus?', e:'Pupillendifferenz und Eintrübung nach freiem Intervall sprechen für steigenden Hirndruck. Das muss der Notarzt sofort wissen.', a:[
    [1,'Verdacht auf Hirndruck: Notarzt sofort informieren','Die Leitstelle schickt den Notarzt mit höchster Dringlichkeit.'],
    [0,'Das ist normal bei hellem Licht','Bei Licht verengen sich immer beide Pupillen.'],
    [0,'Sie ist müde, schlafen lassen','Sie trübt weiter ein.'] ]},
  { lage:'Sie reagiert gar nicht mehr und beginnt zu erbrechen. Die Atmung ist vorhanden und normal.', m:'monitor:hf=58,rr=164/90,spo2=95,af=10', f:'Was tust du?', e:'Bewusstlos, normale Atmung, Erbrechen: Seitenlage, hier achsgerecht wegen der Halswirbelsäule. Ein freier Atemweg geht vor.', a:[
    [1,'Achsgerecht in die Seitenlage drehen, Mund absaugen, Atmung weiter prüfen','Der Atemweg bleibt frei. Der Notarzt trifft ein und übernimmt.','monitor:hf=60,rr=160/90,spo2=97,af=10'],
    [0,'Auf dem Rücken lassen, um die HWS zu schonen','Erbrochenes gelangt in die Atemwege.','monitor:hf=64,rr=162/90,spo2=82,af=8'],
    [0,'Mit der Herzdruckmassage beginnen','Sie atmet normal. Dann wird nicht gedrückt.'] ]} ]}
];
