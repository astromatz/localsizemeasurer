<img src="LocalSizeMeasurer.svg" alt="LocalSizeMeasurer-Icon: Galaxie mit Messlinie" width="96">

# LocalSizeMeasurer

**Wie groß ist das, was ich da fotografiert habe, wirklich?**

LocalSizeMeasurer berechnet die projizierte Ausdehnung von Objekten auf deinem Astrofoto. Ziehe Linien oder Kreise über Nebel, Galaxien, Sternhaufen, Mond oder Planeten: Du erhältst Größen in Lichtjahren bzw. Kilometern und anschauliche Vergleiche.

- **[Web-App öffnen](https://astromatz.github.io/localsizemeasurer/)** — Version **1.6.3**, direkt im Browser, ohne PixInsight.
- **PixInsight-Script 2.4.4** — Installation über das Update-Repository, siehe [unten](#pixinsight-script).

## Web-App

Die Web-App führt in drei Schritten zur Messung: **Bild laden → Messung vorbereiten → Messen.** Hinweise, Credits und Datenschutz stehen über einen eigenen Knopf im Kopfbereich bereit.

### Schnellstart

1. **Bild laden.** Wähle ein bereits gestrecktes Astrofoto und die Bildart: Sternfeld/Deep-Sky, Mond oder Sonne/Planet ohne Sterne.
2. **Messung vorbereiten.** Für Sternfelder bestimmt **„Bildkopie senden und lösen“** den Maßstab mit SkySolver. Daneben kannst du ein Objekt wie M31, NGC 7000 oder Melotte 15 bei SIMBAD suchen. Prüfe die angezeigte Literaturangabe und klicke auf **„Entfernung übernehmen“**. Ohne Internet stehen der Offline-Katalog und manuelle Angaben unter **„Ohne Internet: …“** bereit; die automatischen Wege sind mit **„Internetverbindung nötig“** gekennzeichnet.
3. **Messen.** Sobald Maßstab und erforderliche Entfernung vorliegen, meldet die App **„Bereit zum Messen“**. Mit **„Jetzt messen“** öffnest du das Bild. Ziehe eine Linie oder einen Kreis und speichere bei Bedarf das annotierte Bild als PNG oder JPEG.

Nach erfolgreicher Kalibrierung sind Kamera und Brennweite nicht erforderlich. Bestimmte Werte erscheinen als kompakte Zusammenfassung mit **„Ändern“**. Die Statuszeile sagt, was noch fehlt; manuelle Eingaben und Kontrollen lassen sich bei Bedarf aufklappen. Beim Tippen klappen Formulare nicht automatisch zu.

### Maßstab und Entfernung

| Bild / Aufgabe | Vorgehen |
|---|---|
| Sternfeld / Deep-Sky | SkySolver liefert den Winkelmaßstab in ″/Pixel. Die Entfernung kommt separat aus SIMBAD, dem Offline-Katalog oder deiner Eingabe. |
| Mondscheibe oder ausreichend großer Ausschnitt | Der separate Mond-Solver liefert projizierte km/Pixel. Ausschließlich sicher bestätigte Lösungen werden verwendet. Eine Entfernung ist nur für die ungefähre Winkelanzeige nötig. |
| Sonne oder Planet ohne Sterne | Eine bekannte Bildskala eingeben oder Kamera und Optik verwenden. Himmelskörper und Entfernung selbst wählen; dafür gibt es keinen passenden SkySolver-Endpunkt. |
| Manuell / offline | Bekannte Bildskala oder Brennweite und Pixelgröße eingeben; Entfernung selbst eintragen oder aus dem eingebauten Katalog übernehmen. |

**SkySolver:** Die App erzeugt eine PNG-Kopie des geladenen Bildes ohne Messungen und ohne die Metadaten der Originaldatei. Sie verkleinert die Kopie bei Bedarf und rechnet den ermittelten Maßstab auf die Originalpixel zurück. Der Sternfeldmaßstab gilt in der Bildmitte; in großen Bildfeldern kann der lokale Maßstab abweichen. Panorama-/Fisheye-Lösungen werden nicht als einheitliche Kalibrierung übernommen.

**SIMBAD-Suche:** Die offiziellen Server bei Harvard, IDIA und Straßburg werden bei Bedarf nacheinander versucht. Bei Ausfall, Zeitüberschreitung, ungültiger Antwort oder fehlender geeigneter Entfernung schaltet die App weiter. Der zuletzt erfolgreiche Server wird während der Sitzung bevorzugt. **„Verbindungsdetails“** zeigt die Versuche. Der lokale Katalog bleibt ohne Internet nutzbar.

Gefundene Entfernungen bleiben als einzelne Literaturangaben mit Objektname, Typ, Quelle, Methode und Bibcode auswählbar. Sie werden erst nach **„Entfernung übernehmen“** eingesetzt. Unterschiedliche Literaturwerte werden nicht ungeprüft gemittelt. Es gibt keine Entfernungsschätzung aus Nachbarsternen und keine pauschale Hubble-Näherung. Die Web-App bindet NED nicht direkt ein, da der geprüfte Endpunkt keine CORS-Freigabe für Browserzugriffe liefert.

Verfügbare Fehlerangaben werden übernommen; bei asymmetrischen Fehlern verwendet das Prozentfeld konservativ die größere Seite. Fehlen geeignete Fehlerangaben, bleibt die Unsicherheit **unbekannt** und es wird keine numerische Ergebnisspanne berechnet. Quellen erscheinen auch in der Messgrundlage und im Export. Manuelle Änderungen entfernen die bisherige Online-Quellenzuordnung.

### Manuelle Eingaben und Bedienung

- **Kamera und Optik:** Rund 60 Kameramodelle tragen Pixelgröße und Sensorbreite vor. Eigene Werte und lokal gespeicherte Optik-Profile sind möglich.
- **Bildzustand:** Nur beim Maßstab aus Kamera und Optik werden Originalauflösung, Zuschnitt, Binning, Drizzle oder Skalierung benötigt. Bei „Weiß ich nicht“ wird der Maßstab als ungeprüft gekennzeichnet. Ein aktivierter gültiger Plate-Solve ersetzt diese Angaben.
- **Plausibilitätsprüfung:** Die App prüft Maßstab, Entfernung und Bild-/Sensorabmessungen. Vorhandene Optikangaben lassen sich mit dem gelösten Maßstab vergleichen.
- **Messen:** Linie oder Kreis; Verschieben mit mittlerer Maustaste oder Leertaste + Ziehen, Zoom per Mausrad. Messungen sind einzeln löschbar und werden nach geänderten Eingaben neu berechnet.
- **Export:** PNG oder JPEG in Originalauflösung, wahlweise mit Beschriftungen, Legende, Maßstabsleiste und Info-Leiste.
- **Bildwechsel:** Automatische und manuelle Kalibrierungen sowie die bisherige Deep-Sky-Zielentfernung werden verworfen. Verspätete Antworten können nicht auf ein anderes Bild angewendet werden.
- **Design:** Helles oder dunkles Design, lokal im Browser gespeichert.

**Bildformate:** JPG, PNG, WebP, TIFF und FITS. TIFF und FITS müssen bereits gestreckt sein; die App streckt nicht selbst und reduziert die Anzeige auf 8 Bit. XISF vorher als TIFF, FITS oder PNG exportieren. Unterstützte Varianten und Prüffälle stehen in der [Testanleitung](TESTING.md).

### Datenschutz und Offline-Nutzung

Messen und Export laufen in deinem Browser. Beim Öffnen spricht die App keinen fremden Server an. Ohne die jeweiligen Online-Knöpfe (bei der Objektsuche auch die Enter-Taste) werden keine Bilder an SkySolver und keine Objektnamen an SIMBAD gesendet.

- **„Bildkopie senden und lösen“** übermittelt die erzeugte Bildkopie an SkySolver. Laut [Datenschutzhinweis](https://skysolver.app/de/privacy) werden Bilder, Sternlisten und Ergebnisse weder gespeichert noch protokolliert. Es gelten die [Nutzungsbedingungen](https://skysolver.app/de/terms) von SkySolver.
- **„Online suchen“** oder die Enter-Taste im Objektfeld übermittelt nur den Objektnamen an die offiziellen SIMBAD-Server, kein Bild und keine Messdaten.
- Die jeweiligen Dienste erhalten technisch auch deine IP-Adresse, bei SkySolver auch dessen Dienstleister Cloudflare und Hetzner. Einzelheiten stehen in der App unter **„Hinweise“**.
- LocalSizeMeasurer ist ein privates, nicht kommerzielles Hobbyprojekt ohne Werbung und ohne Tracking.

**Offline verwenden:** [index.html herunterladen](https://github.com/astromatz/localsizemeasurer/blob/main/index.html) über **„Download raw file“** und lokal per Doppelklick öffnen. Messen, manueller Maßstab, Offline-Katalog und Export funktionieren ohne Internet. Die Online-Hilfen benötigen eine Verbindung.

## PixInsight-Script

Aktuelle Version: **2.4.4**, getestet mit PixInsight 1.9.6 (Build 1713). Voraussetzung: PixInsight ab 1.9.4.

Das Script verwendet ein in PixInsight geöffnetes Bild. Vorhandene Plate-Solve-Daten oder Brennweite und Pixelgröße aus dem Header dienen als Messgrundlage. Die Entfernung kann bei **SIMBAD und NED** gesucht oder aus dem lokalen Katalog übernommen werden. Deine Bilddaten werden nicht verändert.

### Installation

**Empfohlen: Update-Repository**

1. In PixInsight **Resources → Updates → Manage Repositories** öffnen.
2. **Add** klicken und diese Adresse mit abschließendem Schrägstrich eintragen:

   ```text
   https://raw.githubusercontent.com/astromatz/localsizemeasurer/main/updates/
   ```

3. Über **Resources → Updates → Check for Updates** das Paket mit **Apply** installieren und PixInsight neu starten.
4. Das Script steht unter **Script → Utilities → LocalSizeMeasurer**. Updates werden künftig über PixInsight angeboten.

Das Repository ist nicht signiert; PixInsight zeigt deshalb vor dem Download eine Warnung. Wer das Script zuvor über **Feature Scripts** eingebunden hat, sollte diesen Ordner dort mit **Remove** entfernen, damit kein doppelter Menüeintrag entsteht.

**Einmal ausprobieren:** **Script → Execute Script File …** öffnen und `LSM_2_4.js` auswählen. Script, Dokumentation und optionales Icon im selben Ordner ablegen.

**Alternativ dauerhaft einbinden:** Über **Script → Feature Scripts … → Add** den Script-Ordner hinzufügen und mit **Done** bestätigen.

### Schnellstart im Script

1. Bild in PixInsight öffnen und aktivieren.
2. Script starten, Modus wählen und Entfernung eintragen, suchen oder aus dem Katalog übernehmen.
3. Maßstab und Warnungen prüfen. Ohne Plate-Solve fragt das Script nach der Bildauflösung.
4. Mit gedrückter linker Maustaste messen: **L** = Linie, **K** = Kreis, **Esc** bricht eine laufende Messung ab.
5. **„Eingaben ändern …“** passt die Messgrundlage an und berechnet vorhandene Messungen neu. **„Bild speichern …“** exportiert das annotierte Bild.

Schließt sich das Messfenster über Esc oder das Fenster-X, bietet das Script bei ungespeicherten Messungen das Wiederöffnen an. Die ausführliche [Script-Dokumentation](LocalSizeMeasurer_Doc.html) erklärt die Bedienung.

**Unterschiede zur Web-App:** Das Script nutzt PixInsights Bild- und Headerfunktionen einschließlich XISF. Die Web-App liest Brennweite, Pixelgröße und vorhandene WCS-Lösungen nicht aus dem Dateiheader; sie bietet dafür eigenständiges Online-Solving. Script 2.4.3 ändert gegenüber 2.4.2 nur die Dokumentation (neuer Abschnitt „Grenzen und Genauigkeit der Ergebnisse“).

## Genauigkeit

- Die Ergebnisse sind **Richtwerte für die Größenordnung**, keine wissenschaftlichen Messwerte. Die angezeigte Spanne enthält nur die Unsicherheit der Entfernung.
- Wo ein Nebel „aufhört“, hängt von Belichtung und Streckung ab. Bei kurzen Messstrecken wirkt jedes Pixel stark (20 px Länge: 1 px = 5 %); Details kleiner als ein Sternscheibchen sind nicht messbar.
- Gemessen wird die **Projektion** senkrecht zur Sichtlinie. Eine geneigte Struktur kann tatsächlich größer sein.
- Eine Größenmessung hängt unmittelbar von der angenommenen Entfernung ab. Unterschiedliche Quellen können deutlich voneinander abweichen; eine genaue Winkelkalibrierung ersetzt keine zuverlässige Entfernung.
- Mond und Planeten: Zum Rand der Scheibe hin erscheinen Strukturen durch die Kugelform verkürzt – dort parallel zum Rand messen.
- Es gilt `2 · d · tan(θ/2)`. Beim bestätigten Mond-Solving werden projizierte Kilometerwerte direkt aus km/Pixel berechnet. Das sind keine Strecken oder Flächen auf der gekrümmten Mondoberfläche, besonders am Rand.
- Die Mondkalibrierung verwendet den Referenzradius 1737,4 km des Dienstes. Ein Durchmesser über die volle Scheibe sollte entsprechend etwa **3474,8 km** ergeben. Eine numerische Messunsicherheit liefert der Dienst nicht.
- Vergleichsgrößen: Sonnensystem = Scheibe mit Ø 100 AE (etwa bis zum Rand des Kuipergürtels), Erde Ø 12.742 km (Mittelwert). Vergleichsfaktoren zeigt die Web-App bewusst mit zwei signifikanten Stellen.
- Ausführlich: „Hinweise“ in der Web-App bzw. Abschnitt 5 der Script-Dokumentation.

## Dateien und Tests

| Datei / Ordner | Inhalt |
|---|---|
| `index.html` | Eigenständig nutzbare Web-App 1.6.3 |
| `LSM_2_4.js` | PixInsight-Script 2.4.4 |
| `LocalSizeMeasurer_Doc.html` | Ausführliche Script-Dokumentation |
| `LocalSizeMeasurer.svg` | Gemeinsames Icon |
| `updates/` | PixInsight-Updatepakete und `updates.xri` |
| `TESTING.md` | Testanleitung, Grenzen und Verbindungsprüfungen |
| `tests/` | Automatisierte Web-App-Regressionen |
| `tools/check_object_servers.cjs` | Optionale Liveprüfung der SIMBAD-Server |

Mit **Node.js ab Version 18** und ohne zusätzliche Pakete:

```sh
node --test tests/*.test.cjs
```

Die 102 Regressionen prüfen Solving, Entfernungsabfragen und dynamische Nutzerführung mit nachgebildeten DOM-, Canvas- und API-Schnittstellen. Sie laden keine Bilder hoch. GitHub Actions führt sie bei Änderungen an `main` und bei Pull Requests aus. Echte Bilddateien, Browserdarstellung und Online-Dienste werden zusätzlich praktisch geprüft; siehe [TESTING.md](TESTING.md).

## Feedback

Fehler oder eine unplausible Rechnung? Bitte ein [Issue](https://github.com/astromatz/localsizemeasurer/issues) erstellen. Hilfreich sind Version, Bildformat, gewählter Maßstabsweg und ein Screenshot der Prüfungen. Beim Script zusätzlich den PixInsight-Konsolenbericht angeben. Für Fehler der Objektsuche bitte die Verbindungsdetails nennen.

## Credits und Lizenz

Die ursprüngliche Idee und die Excel-Tabelle stammen von **Daniel Nimmervoll und Rainer Raupach**. Herzlichen Dank für die Vorarbeit und die Inspiration!

▶ [Rechner! Ausdehnung pro Pixel in Kilometer bzw. Lichtjahre bei Mond, Krater oder Planeten bestimmen (YouTube)](https://www.youtube.com/watch?v=s6AZzTCcYxc)

Online-Maßstab in der Web-App: [SkySolver](https://skysolver.app/). Online-Entfernungen: SIMBAD-Datenbank, betrieben vom CDS, Straßburg.

Script und Web-App sind mit Unterstützung von KI („Vibe Coding“) entstanden.

[MIT-Lizenz](LICENSE). Nutzung, Anpassung und Weitergabe sind unter Beibehaltung des Urheberhinweises erlaubt. Es gibt keine Gewähr für die Richtigkeit der Ergebnisse.
