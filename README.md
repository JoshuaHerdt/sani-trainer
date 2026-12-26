# Sani-Trainer

Lern-App für die Ausbildung zum Sanitätshelfer, aufgebaut wie eine Führerschein-Lern-App: <https://joshuaherdt.github.io/sani-trainer/>

- **Heute:** ein kurzer Tagesplan. Erst fällige Fragen wiederholen, dann ein neues Kapitel mit Kurz-Check. Mit Prüfungstermin verteilt die App die Kapitel passend auf die Tage
- **Lernen:** 29 kurze Kapitel mit 3D-Bildern, Animationen, Fotos und Videos
- **Üben:** gemischte Runden, Schwachstellen, einzelne Themen und fünf Einsätze zum Entscheiden
- **Prüfung:** 30 Fragen, 45 Minuten. Bestanden mit höchstens 10 Fehlerpunkten, aber nicht mit zwei falschen 5-Punkte-Fragen

**Wiederholung:** Jede Frage hat eine Stufe von 0 bis 5. Richtig beantwortet kommt sie erst nach 2, 5, 10, 20 und 40 Tagen wieder, falsch beantwortet noch in derselben Runde. Ab Stufe 2 gilt sie als sicher.

245 Fragen mit Auswahl, Zahleneingabe und Reihenfolge. Der Lernstand bleibt im Browser, es gibt kein Konto und keine Datenübertragung. Er lässt sich in den Einstellungen als Datei sichern. Auf dem Handy lässt sich die App installieren und offline nutzen.

## Starten

`index.html` im Browser öffnen. Es gibt keinen Build-Schritt und keine Abhängigkeiten.

## Mit GitHub Pages veröffentlichen

Im Repository unter **Settings → Pages** als Quelle „Deploy from a branch“, Branch `main`, Ordner `/ (root)` wählen. Bei Änderungen an CSS, JavaScript oder Daten die Version hinter `?v=` in `index.html` und `sw.js` sowie den Speichernamen in `sw.js` erhöhen.

## Fragen ergänzen

In `data/fragen.js` eine Zeile hinzufügen:

```js
F('eigene-id', 'schock', 5, 'Fragetext?', ['+richtig', '-falsch // Warum falsch', '-falsch', '-falsch'], 'Erklärung', 'pose:schock');
F('noch-eine-id', 'neuro', 4, 'Zahlenfrage?', { zahl: 15, einheit: 'Punkte' }, 'Erklärung');
```

Die Reihenfolge ist: feste ID, Kapitel, Fehlerpunkte (2–5), Frage, Antworten, Erklärung, Medium (freiwillig). An der ID hängt der Lernstand, sie darf sich nie ändern. Lerntexte stehen in `data/lernen.js`, Einsätze in `data/faelle.js`, Bilder und Filme in `js/media.js`. Prüfen mit `node test/test.js`.

## Hinweise und Quellen

Die Texte und Fragen sind eigene Formulierungen auf Grundlage des Kursskripts „Ausbildung zum Sanitätshelfer“ (ADAC gelbhilft GmbH, Version 2, 2022). Das Skript selbst ist nicht enthalten. Dies ist kein Angebot des Herausgebers. Die App ersetzt keine Ausbildung und keine ärztliche Hilfe. Im Notfall 112.

Medien von Wikimedia Commons, verkleinert oder umgewandelt:

| Datei | Urheber | Lizenz |
|---|---|---|
| `herzdruckmassage.mp4` | [Tagesschau (ARD)](https://commons.wikimedia.org/wiki/File:So_funktioniert_die_Herzdruckmassage_%E2%80%93_kurzerkl%C3%A4rt.webm) | CC BY-SA 4.0 |
| `atemweg-zu.jpg` | [Dr. Lorimer](https://commons.wikimedia.org/wiki/File:Airway_closed_in_an_unconscious_patient_because_the_head_inflexed_forward.jpg) | CC BY-SA 4.0 |
| `atemweg-offen.jpg` | [Dr. Lorimer](https://commons.wikimedia.org/wiki/File:Airway_open_in_an_unconscious_patient_because_the_head_is_flexed.jpg) | CC BY-SA 4.0 |
| `beatmungsbeutel.jpg` | [Pflegewiki-User Würfel](https://commons.wikimedia.org/wiki/File:Bag_valve_mask.jpg) | CC BY-SA 3.0 |
| `guedeltubus.jpg` | [Intersurgical Ltd](https://commons.wikimedia.org/wiki/File:One-piece_Guedel_Airways.jpg) | CC BY-SA 3.0 |
| `pulsoximeter.jpg` | [Teutotechnik](https://commons.wikimedia.org/wiki/File:Fingerpulsoximeter.jpg) | CC BY-SA 3.0 |
| `pupillen.jpg` | [Russavia](https://commons.wikimedia.org/wiki/File:Anisocoria.jpg) | CC BY 3.0 |
| `sauerstoffmaske.jpg` | [James Heilman](https://commons.wikimedia.org/wiki/File:NRBer.JPG) | CC BY-SA 4.0 |
| `sauerstoffbrille.jpg` | [James Heilman](https://commons.wikimedia.org/wiki/File:Nasalprongs.JPG) | CC BY-SA 4.0 |
| `halskrause.jpg` | [Alexisrael](https://commons.wikimedia.org/wiki/File:Cervical_Collar_Emergency.jpg) | CC BY-SA 3.0 |
| `quaddeln.jpg` | [James Heilman](https://commons.wikimedia.org/wiki/File:Hives2010.JPG) | CC BY-SA 3.0 |
| `brandwunde.jpg` | [Westchaser](https://commons.wikimedia.org/wiki/File:Major-2nd-degree-burn.jpg) | gemeinfrei |
| `zyanose.jpg` | [James Heilman](https://commons.wikimedia.org/wiki/File:Cynosis.JPG) | CC BY-SA 3.0 |
| `recap.jpg` | [G. R. Doyle und J. A. McCutcheon](https://commons.wikimedia.org/wiki/File:Assess_capillary_refill.jpg) | CC BY 4.0 |
| `halsvene.jpg` | [James Heilman](https://commons.wikimedia.org/wiki/File:Elevated_JVP.JPG) | CC BY-SA 3.0 |
| `absaugpumpe.jpg` | [Massimiliano Mariani](https://commons.wikimedia.org/wiki/File:Absaugpumpe_von_Laerdal_im_blau-gelben_Corporate-Design.jpg) | CC BY-SA 3.0 |
| `pneumothorax.jpg` | [BruceBlaus](https://commons.wikimedia.org/wiki/File:Blausen_0742_Pneumothorax.png) | CC BY 3.0, zugeschnitten |
| `autoinjektor.jpg` | [Tokyogirl79](https://commons.wikimedia.org/wiki/File:Epi-Pen_2016.jpg) | CC BY-SA 4.0 |
| `vernebler.jpg` | [James Heilman](https://commons.wikimedia.org/wiki/File:Nebulizer.JPG) | CC BY-SA 4.0 |
| `manschette.jpg` | [ML5](https://commons.wikimedia.org/wiki/File:Sphygmomanometer%26Cuff.JPG) | gemeinfrei |
| `stethoskop.jpg` | [Doc James](https://commons.wikimedia.org/wiki/File:StethoscopebyTarek.jpg) | CC BY-SA 4.0 |
| `aedgeraet.jpg` | [おむこさん志望](https://commons.wikimedia.org/wiki/File:Medtronic_aed_training_kit.jpg) | CC BY 3.0 |
| `beckenschlinge.mp4` | [James Heilman](https://commons.wikimedia.org/wiki/File:PelvicBinding.webm) | CC BY-SA 4.0 |
| `tourniquet.mp4` (aufgehellt) | [Dctrzl](https://commons.wikimedia.org/wiki/File:SOF_Tactical_Tourniquet_application_ukr.webm) | CC BY 2.0 |
| `giemen.mp3` | [James Heilman](https://commons.wikimedia.org/wiki/File:Wheeze2O.ogg) | CC BY-SA 3.0 |
| `stridor.mp3` | [Natural Philo / James Heilman](https://commons.wikimedia.org/wiki/File:Stridor_NP_OGG_2.ogg) | CC BY-SA 3.0 |
| `rasseln.mp3` | [James Heilman](https://commons.wikimedia.org/wiki/File:Crackles_pneumoniaO.ogg) | CC BY-SA 3.0 |

## 3D-Bilder

Alle Bilder und Animationen in `media/3d/` sind eigene Modelle, gebaut und gerendert mit three.js. Der Quelltext liegt in `werkzeug/`. Neu rendern (macOS mit Chrome, ffmpeg und cwebp): in `werkzeug/` einmal `npm install three` ausführen, dann `zsh alles.sh` und `zsh kodiere.sh`. Die App selbst braucht three.js nicht.
