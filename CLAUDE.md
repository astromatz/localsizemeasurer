# CLAUDE.md – LocalSizeMeasurer (LSM)

## Nachtrag 16.12.2026: Datenschutztext und Schutztest

- Prüfung auf fremde Server: Beim Öffnen spricht die Web-App keinen an. Die Enter-Taste im Objektfeld startet die SIMBAD-Suche ebenso wie „Online suchen“; die Hinweise (Schritt 2, Datenschutz, README, TESTING.md) nennen das jetzt.
- `tests/privacy.test.cjs` schlägt an, wenn beim Öffnen wieder ein fremder Server angesprochen wird oder ein neuer Server im Code steht. Neuer Online-Dienst: Liste `ALLOWED` dort und die Hinweistexte gemeinsam nachziehen.
- Nur Texte und Test, keine Funktionsänderung; die Versionsnummer bleibt 1.6.3.

## Aktueller Stand: Web-App 1.6.3 / Script 2.4.4 (auf `main`, PR #11)

Grundlage: HANDOVER_BESCHRIFTUNG.md aus dem claude.ai-Projekt (06.12.2026), Entscheidungen von Mathias. Auf Mathias' ausdrücklichen Auftrag nach `main` gemergt (06.12.2026); Web per Browser getestet, Script 2.4.4 in PixInsight noch **ungetestet**. Gemergte Testbranches (`claude/beschriftung-1.6.3`, `claude/grenzen-hinweise-1.6.2`, `web-1.6.1-hinweise`) sind vollständig in `main` enthalten und können gelöscht werden; Löschen aus der Cloud-Sitzung ist gesperrt, daher über die GitHub-Weboberfläche (Branches → Papierkorb).
- Credits mit vollen Namen „Daniel Nimmervoll und Rainer Raupach“ (Reihenfolge so gewünscht) in `index.html` (Hinweise), Doku Abschnitt 9, README, Script-Kopfkommentar.
- Messbeschriftung verdeckte den Endpunkt (fester Versatz Mitte + 8 px rechts/hoch). Neu, gleiche Regeln in Web und Script:
  - Laufende Messung: Box fest oben links im Bildfenster (8 px). Schneidet sie Linie/Kreis inkl. Endpunkt-Marken (+ Rand) oder den Mauszeiger, nach oben rechts; notfalls unten rechts (nicht unten links: Legende).
  - Fertige Linie: Box zentriert bei M + d·n, n = Normale nach oben (senkrechte Linie: rechts), d = (w/2)|n.x| + (h/2)|n.y| + Abstand. Passt sie nicht ins Bild, Gegenseite; erst dann an den Rand schieben.
  - Fertiger Kreis: oberhalb, bei Randpunkt in der oberen Hälfte unterhalb (sonst die andere Seite, dann schieben).
  - Export nutzt dieselbe Platzierung (Web über `R.k`, Script: Abstand = Endpunkt-Marke + Strichstärke + 2).
- Web: `shp()` liefert die Geometrie `{t,ax,ay,bx,by,r}`, `tagBox(R,an,w,h,live)` die Box, `tag(R,an,txt,col,live)` zeichnet. Tests: `tests/labels.test.cjs`, Harness gibt `rects`, `shp`, `tag`, `tagBox`, `drawAll` zurück.
- Script: globale Funktionen `labelBox`/`lblHits` u. a. vor `drawExportTag`; `drawShape` liefert `{circle,ax,ay,bx,by,r}`, `drawTag(g,an,txt,color,live)` (Mauszeiger = Kreuz ±10 px), `drawExportTag(g,font,an,txt,color,W,H,gap)`.
- Update-Paket `20261206-LocalSizeMeasurer-2.4.4.zip` gebaut.

## Vorheriger Stand: Web-App 1.6.2 / Script 2.4.3 (PR #10)

Revision „Grenzen der Ergebnisse“ (Sitzung 06.12.2026), von Mathias freigegeben: Antworten (a) Katalogknopf in den Offline-Teil, Rundung **nicht** ins Script, Hinweiszeile bei den Ergebnissen ja, Auslieferung über Testbranch. Von Mathias getestet und nach `main` gemergt.
- Web „Hinweise“ gegliedert: **Grenzen der Ergebnisse** (Entfernung 1:1 und 5–30 %, Spanne nur aus Entfernung · Objektrand/Streckung · Pixel und Seeing mit Beispiel 480 mm/3,76 µm/3.000 Lj ≈ 0,023 Lj ≈ 1.500 AE · Projektion und Tiefe · Mond/Planeten Randverkürzung, parallel zum Rand messen · Maßstab konstant/Plate-Solve) → **Rechenannahmen** (Tabelle: Formel, Optikmaßstab, Mondkalibrierung, Sonnensystem Ø 100 AE ≈ Kuipergürtel-Rand, Erde Ø 12.742 km, Einheiten) → Credits → Datenschutz (Inhalt unverändert, drei Absätze).
- Fachlicher Grundsatz: Der relative Pixelfehler hängt von der Linienlänge ab, nicht von der Entfernung. Hauptfehlerquellen in dieser Reihenfolge nennen: Entfernung, Objektrand, Pixel/Seeing, Projektion.
- Schritt 2: Unterüberschrift „Automatisch (Internetverbindung nötig)“ in beiden Feldern; manuelle Teile „Ohne Internet: Bildskala oder Kamera und Optik“ bzw. „Ohne Internet: Offline-Katalog oder eigene Werte“. Objektname (`#objName`, mit `#catInfo`) steht oben im Entfernungsfeld; „Katalogwert laden“ (`#catOffline`) im Offline-Teil. Beide bei Objektart Sonnensystem ausgeblendet (Wrapper ohne `.tb`, weil `.tb` sonst `.hide` überschreibt).
- Schritt 3: Hinweiszeile unter der Ergebnistabelle mit Link „Grenzen der Ergebnisse“ (`data-g="3"`). Vergleichskachel mit Bezug (Ø 100 AE bzw. Erde Ø 12.742 km). Messgrundlage „Bildzustand …“; bei Plate-Solve/Mond „ohne Einfluss – Maßstab direkt an diesem Bild bestimmt“ (auch Export-Info-Leiste). Kugelform-Hinweis bei allen Mond-/Planeten-Messungen (nicht bei Komet/Asteroid frei).
- `fMul`: Vergleichsfaktoren mit 2 signifikanten Stellen (nur Web; Script bleibt bei `formatMultiplier`, Entscheidung Mathias).
- Statusleiste `#prepBar` erst ab Schritt 2.
- Script 2.4.3: Code unverändert, nur VERSION/Kopfkommentar. Doku: neuer Abschnitt **5. Grenzen und Genauigkeit der Ergebnisse** (aus Abschnitt 4 herausgelöst, ergänzt, mit Rechenannahmen), Abschnitte 6–10 umnummeriert, Datenübermittlungssatz in Abschnitt 4. Update-Paket `20261206-LocalSizeMeasurer-2.4.3.zip` gebaut (liegt erst nach Merge auf `main` für Nutzer bereit).
- Bei neuen Grenzen oder Annahmen alle Stellen nachziehen: „Hinweise“ in `index.html`, Doku Abschnitt 5, README „Genauigkeit“.

## Vorheriger Stand: Web-App 1.6.1

Web-App **v1.6.1** (Funktionen wie 1.6.0, nur Hinweistexte ergänzt) wird nach dem vom Nutzer bestätigten Test über `main` und GitHub Pages veröffentlicht. Enthalten sind optionales SkySolver-Solving, SIMBAD-Entfernungssuche und die dynamische Messvorbereitung. Daten verlassen die App nur nach ausdrücklichem Klick auf eine der beiden Online-Hilfen; alles andere läuft im Browser.

- Die Veröffentlichung und der Merge nach `main` wurden vom Nutzer ausdrücklich beauftragt. Der abgeschlossene Testbranch kann danach entfernt werden. PixInsight-Script und Update-Pakete bleiben bei dieser Web-Veröffentlichung unverändert.
- Alles bleibt in der eigenständig lokal nutzbaren `index.html`.
- Sternfelder: `POST /api/v1/solve/image`, PNG-Kopie mit maximal 3000 Pixeln auf der langen Seite; Maßstab mit dem exakten isotropen Kopierfaktor auf Originalpixel umrechnen.
- Mond: `POST /api/v1/solve/moon`, maximal 2048 Pixel. Nur `verified` akzeptieren. `scale_km_px` niemals mit Bogensekunden/Pixel verwechseln. Direkte projizierte Kilometergrößen, keine selenografischen Oberflächenstrecken. Entfernung nur für ungefähre Winkelanzeige; keine erfundene numerische Unsicherheit.
- Sonne/Planeten ohne Sternfeld: manuelle Optik/Bildskala. Keine automatische Unterstützung vortäuschen.
- Keine Anfrage vor explizitem Klick; keine Originalmetadaten hochladen. Bilder/Kalibrierungen nicht im lokalen Speicher ablegen.
- Hinweistexte: Jede neue oder geänderte Online-Funktion an allen Stellen nachziehen – Hinweis im jeweiligen Schritt, Abschnitt „Hinweise“ in `index.html` (Credits, Datenschutz), README (Datenschutz, Credits), TESTING.md. Stand 1.6.1: SkySolver-Nutzungsbedingungen und -Datenschutzhinweis verlinkt, Cloudflare/Hetzner als Dienstleister von SkySolver genannt, Credits für SkySolver und SIMBAD/CDS, Satz „privates, nicht kommerzielles Hobbyprojekt“ mit Kontakt über GitHub-Issues. Bewusst schlank gehalten (Hobbyprojekt): kein Name, keine formelle Datenschutzerklärung.
- Bildwechsel verwirft jede Kalibrierung und bricht laufende Anfragen ab. Generationsnummern schützen vor verspäteten Antworten und Datei-Ladevorgängen.
- Objektsuche: expliziter Suchklick, direkte JSON-TAP-Abfragen mit CORS und ohne Cookies/Referrer. Offizielle Server Harvard → IDIA → Straßburg, je 12 s Timeout, bei Fehler oder fehlender geeigneter Entfernung weiter. Letzten Erfolg in der Sitzung bevorzugen, ausgefallene Server 5 Minuten hinten anstellen; kein dauerhaftes Speichern.
- Literaturwerte separat anzeigen und erst nach ausdrücklichem Übernehmen einsetzen; Herkunft in Messgrundlage und Export erhalten. Unbekannte Fehler niemals durch 0 % oder Standardwerte ersetzen. Keine Schätzung aus Nachbarsternen, keine Rotverschiebungs-Näherung. NED ist am getesteten Endpunkt nicht CORS-fähig und wird nicht über fremde Proxys abgefragt.
- Nutzerführung v1.6: drei Schritte (intern 0=Bild, 1=Vorbereitung, 2=Messen), Hinweise separat (3). Beide Online-Hilfen gemeinsam im Vorbereitungsschritt. Erfolgreiches Solving und explizit übernommene Distanzen klappen ihre Eingaben zu; „Ändern“ erhält alle Werte und öffnet sie wieder. Keine fiktiven Kamera-/Brennweitenwerte aus einem Maßstab erzeugen.
- `scaleReady()`/`measurementReady()` steuern Status, Navigation, Messdarstellung und Export einheitlich. Die Original-/Binning-Fragen gelten nur für den Optikweg; ein aktivierter gültiger Plate-Solve benötigt sie nicht. Verifizierte Mond-km/Pixel reichen auch ohne Distanz; dann keine Winkelanzeige. Sonne/Planeten ohne Sterne: manuelle Wege offen, Himmelskörper ohne Mondvorbelegung wählen. Neues Bild verwirft auch die alte Zielentfernung und Quellenzuordnung.
- `UI.scaleEdit`/`UI.distEdit` steuern nur die Darstellung; Eingaben werden beim Tippen nicht automatisch zugeklappt. „Angaben verwenden“ beendet die manuelle Eingabe. Online-Distanzen weiterhin ausschließlich per „Entfernung übernehmen“. Quellen und unbekannte Fehler auch in den kompakten Anzeigen erhalten.
- `node --test tests/*.test.cjs`: Regressionen mit simulierten DOM-/Canvas-/API-Schnittstellen. Echte Browser-/API-Tests siehe `TESTING.md`.

---

Diese Datei übergibt den Projektstand aus dem claude.ai-Projekt „LSM“ an Claude Code.
Stand: 06.12.2026 (Script v2.4.4, Web v1.6.3, beide auf `main`)

## Über den Nutzer (Mathias)
- Kann nicht programmieren. Bei Code-Änderungen immer **komplette, fertige Dateien** liefern, keine Schnipsel zum Einfügen.
- Ablauf bei Änderungen: erst vorschlagen und abstimmen, dann umsetzen, dann Test- und GitHub-Schritte erklären.
- Kommunikation auf Deutsch, knapp, kritisch beraten statt bestätigen. Schlussfolgerungen mit [Wahrscheinlich] markieren, geschlossene Lücken mit [Vermutung].
- Begriff: „debayern“/„debayert“ verwenden, nicht „entbayern“.

## Repo-Inhalt (astromatz/localsizemeasurer, Branch main)
- `index.html` – **LocalSizeMeasurer Web**, Standalone-Web-App (eine HTML-Datei, läuft lokal per Doppelklick und auf GitHub Pages)
- `LSM_2_4.js` – aktuelles PixInsight-Script (PJSR), v2.4.4
- `LocalSizeMeasurer.svg` – Icon (Quelle für Script, Update-Paket, Doku und Web-App)
- `updates/` + `tools/build_update.py` – PixInsight-Update-Repository
- Dokumentation (`LocalSizeMeasurer_Doc.html`), `README`, MIT-Lizenz

## Teil 1: PixInsight-Script (LSM_2_4.js)
- Interaktives Mess-Lineal: zeigt die projizierte physische Größe einer gezogenen Linie am angenommenen Zielort.
- Ziel: PixInsight 1.9.6 (Build 1713), V8-Engine.
- Referenz-Setup zum Testen: Brennweite 480 mm (Apo), Pixel 3,76 µm (ASI2600MC Pro), Entfernung 3000 Lichtjahre.
- Wichtig: Maus-Events am ImageWindow funktionieren nicht. Interaktion läuft ausschließlich **dialog-intern** (Bitmap in ScrollBox mit eigenen Maus-Handlern).
- Skalenberechnung in `getPixelscale()` gekapselt; Maßstab kann aus Plate-Solve kommen.
- Versionsgeschichte: v1.0 → Merge mit v0.93 (gecachte Bitmap, Mausrad-Zoom, AutoSTF per PixelMath) → v2.1 → v2.2 (Plate-Solve-Maßstab, robustere Online-Suche, Eingabe-Parser, Rückfrage vor Beenden) → v2.3 (AE-Ausgabe im Sonnensystem-Modus entfernt, Plausibilitätsprüfung Binning/Debayern/Resample; in PixInsight an einem gelösten Bild getestet) → **v2.4** (Angleichung an die Web-App, siehe unten) → **v2.4.1** (Wiederöffnen nach Esc/Fenster-X). Beide von Mathias in PixInsight erfolgreich getestet. → **v2.4.2** (Script-Icon, siehe Abschnitt „Icon“; Test in PixInsight offen) → **v2.4.3** (nur Doku: Grenzen und Rechenannahmen, Datenübermittlungssatz) → **v2.4.4** (Messbeschriftung neben der Linie, Live-Wert oben links; Credits mit vollen Namen; Test in PixInsight offen).
- 10–100 Lj mit einer Nachkommastelle: im Script schon seit v2.3, in der Web-App seit v1.4.
- Später geplant: Bild mit Maßstab speichern/exportieren.

## Teil 2: LocalSizeMeasurer Web (index.html)
Ziel: niederschwellige, teilbare Browser-Version ohne PixInsight. Rechnet im Browser. Seit v1.6 optional Online-Solving (SkySolver) und Entfernungssuche (SIMBAD), jeweils nur nach ausdrücklichem Klick (siehe „Aktueller Stand“). Ohne diese Hilfen gibt der Nutzer Optik und Entfernung selbst ein. Oberfläche komplett auf Deutsch. Vorlage für die Parität: LSM_2_2.js / LSM_2_4.js. Die Berechnung am Nebel stimmt mit dem Script überein.

### Umgesetzte Entscheidungen
- Exakte Formel `2·d·tan(θ/2)`.
- Schritt 1: Antworten „Ja, unverändert“, „Nur zugeschnitten“, „Nein, anders verändert“ plus Haken „Zusätzlich zugeschnitten (Stacking-Rand)“. Zuschneiden ändert den Maßstab nicht; Zuschnitt kombiniert mit Binning/Skalierung muss sauber behandelt werden.
- Zahlen-Parser aus dem Script: Komma und Punkt, deutsche und englische Tausendertrennung (bei Optikwerten keine Tausender-Erkennung). **Komma vs. Punkt ist besonders wichtig.**
- Entfernung ist Pflichtfeld ohne Vorbelegung; Sperre vor Schritt 4.
- Grenzen für Brennweite und Pixelgröße wie im Script; Maßstabsgrenzen je Objektart.
- Pixelgröße wahlweise direkt in µm oder aus Sensorbreite und Pixelzahl.
- Sonnensystem: Entfernungsstufen Minimal/Mittelwert/Maximal/Frei je Körper (Script-Werte), Lichtlaufzeit, Hinweis auf JPL Horizons, Ergebnisspanne aus Erdnähe/Erdferne, Vergleich mit Erddurchmesser. **Keine AE-Angaben** für gemessene Größen.
- Deepsky-Objektkatalog integriert.
- Optionales Kontrollfeld „Maßstab aus Plate-Solve“ in Schritt 2: Wert muss manuell aus ImageSolver/ASTAP/astrometry.net übernommen werden und gilt nur bei unveränderter Export-Auflösung. Haken „verwenden“ erst aktiv, wenn ein Wert drinsteht. Link zu nova.astrometry.net (nur zum Vorher-Lösen, außerhalb der App).
- Teleskopöffnung wird nicht abgefragt (ggf. v2 mit Abtastfaktor/Seeing).
- **v1.1:** Keine Teleskopliste mehr – Brennweite ist Pflichtfeld ohne Vorbelegung (Sperre vor Schritt 3, wie bei der Entfernung). Reducer/Barlow bleiben.
- Kameraliste (63 Modelle, 4 Gruppen: Deep-Sky, Planeten/Guiding, DSLR, DSLM) aus Mathias' Liste, 11/2026 per Websuche gegen Hersteller-/Händlerangaben geprüft. Gespeichert nur: Pixelzahl horizontal, Pixelgröße (Astro: Herstellerangabe) bzw. Sensorbreite (Foto-Kameras: Pixelgröße berechnet), Farbe/Mono, ggf. Hinweis. Infobox zeigt Herkunft des Werts. Keine Vorauswahl. Eigene Änderung an den Sensordaten setzt die Auswahl auf „eigene Werte“.
- Korrekturen ggü. Alt-CSV: GPM174M = IMX249 (1920 px), ATR2600 23,5 mm, EOS 7D II 4,1 µm. ATR533M-Pixelzahl in Händlerquellen widersprüchlich (Hinweis in der App).
- **v1.2:** Debayer-Auswahl und Sensortyp aus Schritt 2 gestrichen (wirkten nicht auf die Rechnung). Super-Pixel nur noch in Schritt 1: Hinweis „auch beim Stacken, z. B. WBPP“, Faktor 2 wird bei Auswahl vorbelegt (wie im Script). Restrisiko: Kamera ohne Sensor-Pixelbreite + Super-Pixel + „unverändert“ fängt nur der Plate-Solve-Abgleich.
- Schritt 2 aufgeräumt: Abschnitte Teleskop / Kamera / Kontrolle mit Plate-Solve, Profile oben rechts, Pixelgröße standardmäßig direkt (Umschalter „aus Sensorbreite berechnen“), Seitenleiste ohne doppelte Werte. Optik-Profile speichern jetzt auch das Kameramodell.
- Generiertes Beispielbild nur über einen „Ausprobieren“-Knopf.
- Redesign: hell/dunkel umschaltbar, präzises Werkzeug, am Look von PixInsight orientiert, eher grau, Desktop-Fokus. Features dabei unverändert.
- Versionsinfo, Credits und Datenschutzhinweis unter „Hinweise“ (früher eigener Tab neben „Messen“, heute Knopf im Kopfbereich).

- **v1.3:** TIFF und FITS laden (eigener Leser in index.html, keine Bibliothek): TIFF 8/16/32 Bit Ganzzahl + 32/64 Bit Gleitkomma, RGB/Graustufen, chunky/planar, Strips/Tiles, unkomprimiert/LZW/ZIP/PackBits, Predictor 2 und 3; FITS BITPIX 8/16/32/-32/-64 mit BZERO/BSCALE, RGB über NAXIS3, IMAGE-Extension, Zeilenfolge nach ROWORDER (Standard: unten zuerst). Entscheidung Mathias: **nur bereits gestreckte Bilder**, keine Streckung, lineare Abbildung auf 8 Bit (Ganzzahl: Typbereich; Gleitkomma: 0–1, sonst 0–Max). Hinweis im Ladefeld. Warnung in Schritt 1, wenn das Bild linear wirkt (Median < 8 und 99-%-Wert < 40 von 255) bzw. bei BAYERPAT. Nicht unterstützt (mit Fehlermeldung): JPEG-TIFF, Palette/CMYK/YCbCr, BigTIFF, 16-Bit-Float, .fz, XISF.
- **v1.3:** Speichern-Dialog („Bild speichern …“ in der Werkzeugleiste und am Ende von Schritt 4): volle Auflösung, PNG/JPEG, wählbar Beschriftung, Legende, Maßstabsleiste (runde Länge in Lj/AE/km plus Winkel), Info-Leiste unter dem Bild. Chrome/Edge: echter Speichern-Dialog (showSaveFilePicker), sonst Download. Zeichenfunktionen nehmen dafür ein Render-Objekt (Strichstärke/Schrift skaliert mit der Bildgröße).
- Getestet (automatisch, Chromium): 16 Testdateien pixelgenau gegen Sollwerte, 26-MP-Dateien laden in 3–7 s, Export als Download und über den Speichern-Dialog.

### Bewusst nicht übernommen
AutoSTF bzw. eigene Streckung, FITS-Header (Brennweite/Pixelgröße werden nicht ausgelesen).

### Bekannte Eigenheit
Bild laden (Datei wählen oder ablegen) funktioniert nur, wenn die Seite lokal gespeichert oder über GitHub Pages geöffnet wird (nicht in einer eingebetteten Vorschau).

### Offen
- Browser-Test von v1.3/v1.4 durch Mathias mit echten Exporten aus PixInsight (TIFF 16/32 Bit, FITS) – vor allem: Ist ein FITS aus PixInsight richtig herum oder gespiegelt? (Messung ist davon unabhängig.)
- Export in Firefox/Safari prüfen (dort Download statt Speichern-Dialog).

## Angleichung Script v2.4 / Web v1.4 (Sitzung 15.11.2026, Branch claude/webapp-script-alignment-yh9r54)
Grundlage: HANDOVER.md aus dem Code-Review (ist hier eingearbeitet, Datei wird nicht mehr gebraucht).
Entscheidungen Mathias: „Weiß ich nicht“ in der Web-App ja · Einheit **Lj** · Begriff **Einpassen** · Script-Ergebnisliste **rechts vom Bild** · Versionen v1.4 / v2.4.

**Web v1.4 (umgesetzt, automatisch getestet und von Mathias im Browser erfolgreich getestet)**
- W1: Linie ist Standardwerkzeug; Verschieben mit mittlerer Maustaste oder Leertaste + Ziehen; Knopf „Verschieben“ und Taste V bleiben.
- W2: Schritt 4 mit Seitenleiste (ab 1280 px): Live-Werte, Messliste (einzeln löschbar), Messgrundlage. Grundlagen-Zeile über dem Bild (″/px, Lj/px bzw. km/px, Entfernung, Quelle, Links zu Schritt 2/3). Details in der Ergebnistabelle aufklappbar.
- W4: „Weiter“ aus Schritt 1 und Sprung über die Schrittleiste gesperrt, bis die Bildfrage beantwortet ist (bei „Nein“ auch die Art). Neue Antwort „Weiß ich nicht“: Pixelgröße 1:1, ohne verwendeten Plate-Solve „Maßstab ungeprüft“ in Prüfungen, Messgrundlage, Grundlagen-Zeile und Export-Info-Leiste.
- `fLy`: 10–100 Lj mit einer Nachkommastelle.

**Script v2.4.0 (umgesetzt, von Mathias in PixInsight erfolgreich getestet; Esc siehe 2.4.1)**
- Datei umbenannt: `LSM_2_3.js` → `LSM_2_4.js`.
- S1: Ergebnisliste (TreeBox) rechts vom Bild: Nr., Art, Winkel, Größe, Spanne (Spanne nur Sonnensystem mit Katalog-Körper, sonst „–“; Deepsky hat im Script keine numerische Entfernungsunsicherheit). „Markierte löschen“.
- S2: „Eingaben ändern …“ öffnet den ParameterDialog mit einer Kopie der aktuellen Werte (inkl. Antwort zur Originalauflösung über `params.origAnswer`). Nach OK: Messungen aus `x0,y0,x1,y1` neu berechnet, Titel/Kopfzeile/Legende/Liste aktualisiert, `saveParams`, `dirty = true`, Konsolenbericht (neue Funktion `printParamSummary`) und alle Messungen erneut ausgegeben. Moduswechsel möglich.
- Esc bricht nur die laufende Messung ab; Beenden nur über „Messmodus beenden“. Werkzeug als zwei ToolButtons (Text, umschaltbar) statt Auswahlliste. „Fit“ → „Einpassen“. „lj“ → „Lj“ überall.
- Doku (`LocalSizeMeasurer_Doc.html`) und README nachgezogen.
- Test Mathias: Esc ohne laufende Messung schließt das Messfenster sofort (PixInsight/Qt, vom Script nicht abfangbar; war vermutlich schon in v2.3 so, die Rückfrage griff nur beim Knopf).
- **v2.4.1:** `main()` führt den Messdialog in einer Schleife aus. Endete er nicht über „Messmodus beenden“ (`md.endedByButton`) und gibt es ungespeicherte Messungen (`md.unsavedCount()`), Rückfrage und erneutes `md.execute()` mit allen Messungen. Von Mathias getestet: Wiederöffnen mit allen Messungen funktioniert (Esc und Fenster-X), nach dem Speichern keine Rückfrage.

**Bedienunterschiede, die bleiben:** Taste V/Verschieben-Werkzeug nur Web. Live-Beschriftung beim Ziehen: Web und Script gleiche Ecken-Regel; Mauszeiger im Web als Pfeil (14×22 px ab Spitze), im Script als Kreuz (±10 px). Vergleichsfaktoren: Web 2 signifikante Stellen, Script wie bisher. Script nummeriert Messungen nach dem Löschen nicht um (passt zum Konsolenbericht), Web schon.

**Gefunden, bewusst zurückgestellt (nur auf ausdrücklichen Wunsch)**
- Web W3: „Hinweise“ aus der Schrittleiste als Info-Knopf in den Kopf.
- Web W5: Ablagefeld nach dem Laden einklappen, größere Vorschau.
- Web W6: `prompt`/`alert`/`confirm` durch eigene `<dialog>` ersetzen.
- Web W7: Tastaturhilfe als Einblendung über „?“; „Ist das unverändertes Originalbild?“ → „Ist das Bild unverändert?“; Zurück/Weiter unter langen Karten.
- Web Touch: kein Zwei-Finger-Zoom.
- Script S3: Parameter-Dialog entschlacken (Ampel-Statuszeile, Tooltips, Fehler bei Eingabe statt Meldungsfenster, `fitInfoHeight` ersetzen).
- Script S5: Winkeleinheit wählbar; Export beachtet Haken Beschriftung/Legende nicht; kein Optionsdialog beim Export.

## Übergabe (Sitzung 15.11.2026 früher, Claude Code Cloud)
- Web-App v1.2 fertig: Kameraliste, aufgeräumter Schritt 2, Debayer-Auswahl gestrichen. Automatisch im Browser getestet (hell/dunkel, keine Konsolenfehler). Die Messung selbst blieb unverändert. v1.1 hat Mathias erfolgreich getestet.
- Pull Request #1 gemerged, v1.2 ist auf GitHub Pages online. README um einen Web-App-Abschnitt ergänzt.
- Kameradaten: Herstellerseiten waren aus der Cloud gesperrt, Prüfung lief über die Websuche (Handbücher, Händler, Datenbanken). Mathias' Prüfdateien (camera_catalogue.json/.csv) liegen nicht im Repo.
- Mods „Model selector“ und „cache clock“ laufen nur lokal bei Mathias, nicht in Cloud-Sitzungen. Option: als Plugin in ein GitHub-Repo legen. Offen, ob Mathias das will.
- Nächster sinnvoller Schritt: v1.2 online prüfen → an Karsten und Dietmar zum Testen geben.

## PixInsight-Update-Repository (21.11.2026)
- Ordner `updates/` mit `updates.xri` und `<Datum>-LocalSizeMeasurer-<Version>.zip`. URL für Nutzer: `https://raw.githubusercontent.com/astromatz/localsizemeasurer/main/updates/`
- Entscheidung Mathias: unsigniert (Warnung beim Download ist ok), kein CPD-Antrag.
- Paket installiert nach `src/scripts/LocalSizeMeasurer/` als `LocalSizeMeasurer.js` + `LocalSizeMeasurer_Doc.html` (fester Dateiname, damit keine Duplikate entstehen).
- **Neue Version veröffentlichen:** neues `LSM_x_y.js` (VERSION erhöhen) bzw. Doku ändern → `python3 tools/build_update.py` → `updates/` committen. Das Script nimmt automatisch die höchste `LSM_*.js`. Pro Tag nur ein Release (Datum im Zip-Namen; bei zweitem Release am selben Tag vorher VERSION erhöhen reicht, Name enthält Version).
- Versionsbereich im XRI: 1.9.4–2.9.9 (in `tools/build_update.py`, `PI_VERSIONS`).
- Seit v2.4.2 enthält das Paket zusätzlich `rsc/icons/script/LocalSizeMeasurer/LocalSizeMeasurer.svg`.
- Es gibt keinen Push an die Nutzer: PixInsight prüft beim Start und bei *Check for Updates*. Neu ist ein Paket, wenn sich die SHA-1 im XRI ändert. Ein zweites Release am selben Tag ist deshalb unproblematisch.

## Icon (21.11.2026)
- Entscheidung Mathias: Variante A „Galaxie mit Messlinie“ (dunkelblaue Kachel, Galaxie mit hellem Kern, amberfarbene Messlinie). Entwürfe B (Messkreis) und C (Monogramm) verworfen.
- Quelle: `LocalSizeMeasurer.svg` (256×256, nur einfache SVG-Elemente ohne CSS/Filter, damit Qt SVG sie darstellt; mit Qt 6 `QSvgRenderer` geprüft).
- Script: `#feature-icon @script_icons_dir/LocalSizeMeasurer.svg` (= `rsc/icons/script/LocalSizeMeasurer/` der PixInsight-Installation). Emblem (40 px) im Kopf des Parameter-Dialogs über `makeIconControl()`: sucht die SVG neben dem Script und im rsc-Ordner; fehlt sie, kein Emblem, kein Fehler.
- Kopien des Icons (bei Änderung alle nachziehen): `index.html` (Logo im Kopf als Inline-SVG + Favicon als Data-URI) und `LocalSizeMeasurer_Doc.html` (Inline-SVG im Kopf).
- Offen: Test in PixInsight (Emblem im Dialog, Icon nach Update-Installation). Ob und wo PixInsight das `#feature-icon` außerhalb des Dialogs anzeigt, ist nicht geprüft.

## Nächste Schritte
- v2.4.2 über das Update-Repository in PixInsight installieren und prüfen (Emblem im Parameter-Dialog).
- Script und Web-App an Karsten und Dietmar zum Testen geben, Feedback einarbeiten.
- Vorstellung im nächsten Astro-Workshop.
- Script 2.4.4 über das Update-Repository in PixInsight 1.9.6 installieren und prüfen: kurze ansteigende Linie (Live-Wert oben links, danach Beschriftung neben der Linie), Kreis mit Randpunkt oben (Beschriftung unterhalb), Export eines großen Bildes.
- SkySolver-Meldung „nicht erreichbar … Internetverbindung“ ist irreführend, wenn der Dienst kurz gestört ist (am 06.12.2026 einmal aufgetreten, danach weg). Entscheidung Mathias: so lassen.
- Grundsatz: Die Web-App soll alle Faktoren berücksichtigen, die PixInsight ab Werk mitbringt, oder sie als Fehlerquelle ausschließen. Dabei komfortable Nutzerführung ohne überfrachtete Oberfläche.
