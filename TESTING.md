# Web-App 1.6.3 – Tests und Grenzen

Die Web-App 1.6.3 ist auf `main` veröffentlicht (06.12.2026). Gegenüber 1.6.2: Die Messbeschriftung verdeckt keine Endpunkte mehr (siehe „Messbeschriftung“), Credits mit vollen Namen. Rechnung, Solving und Objektsuche sind unverändert. Das PixInsight-Script 2.4.4 übernimmt dieselbe Beschriftungsregel im Messfenster und im Export; das Update-Paket ist neu gebaut. Die aktuelle Anwendung steht unter https://astromatz.github.io/localsizemeasurer/.

Vorher (1.6.2): Gegenüber 1.6.1: „Hinweise“ neu gegliedert (Grenzen der Ergebnisse, Rechenannahmen, Credits, Datenschutz – Datenschutz inhaltlich unverändert), Schritt 2 mit „Automatisch (Internetverbindung nötig)“ und „Ohne Internet: …“, Objektname oben und „Katalogwert laden“ im Offline-Teil, Vergleichsfaktoren mit zwei signifikanten Stellen, Hinweiszeile unter den Ergebnissen, Kugelform-Hinweis bei Mond/Planeten auch im manuellen Weg, Statusleiste erst ab Schritt 2. Rechnung, Solving und Objektsuche sind unverändert. Die aktuelle Anwendung steht unter https://astromatz.github.io/localsizemeasurer/. Das PixInsight-Script 2.4.3 ändert gegenüber 2.4.2 nur die Dokumentation; das Update-Paket ist neu gebaut.

## Web-App öffnen und prüfen

1. [index.html auf main](https://github.com/astromatz/localsizemeasurer/blob/main/index.html) öffnen.
2. Oben rechts im Dateibereich **Download raw file** verwenden (Download-Symbol). Die Datei als `index.html` speichern.
3. Die heruntergeladene Datei per Doppelklick in einem aktuellen Edge, Chrome, Firefox oder Safari öffnen. Unter „Hinweise“ muss **Version 1.6.3** stehen.
4. Ein eigenes, bereits gestrecktes Astrofoto laden und die Bildart wählen: Sternfeld/Deep-Sky, Mond oder Sonne/Planet ohne Sterne. Mit **Messung vorbereiten** fortfahren. Fragen zu Originalbild und Bearbeitung sind erst beim manuellen Optikweg nötig.
5. In Schritt 2 **Bildkopie senden und lösen** drücken. Daneben lässt sich die Entfernung online suchen und ausdrücklich übernehmen. Bei vollständigen Angaben erscheint **Bereit zum Messen**; **Jetzt messen** führt zu Schritt 3. Die Verbindung zu SkySolver wird erst bei diesem Klick aufgebaut. Die separate SIMBAD-Verbindung startet nur über „Online suchen“ in Schritt 2. Die generierte Demo hat keine echte Himmelsposition und lässt sich absichtlich nicht lösen.

Alternativ kann die veröffentlichte App direkt auf GitHub Pages geprüft werden. Für neue Änderungen einen eigenen Branch verwenden; `main` ist die veröffentlichte Version.

## Dynamische Vorbereitung (v1.6)

- **Drei Schritte:** Bild laden → Messung vorbereiten → Messen. Hinweise/Datenschutz sind ein separater Knopf im Kopfbereich; Zurück führt zur zuvor verwendeten Seite.
- In der gemeinsamen Vorbereitung stehen Maßstab und Entfernung nebeneinander (Desktop) bzw. untereinander (kleine Bildschirme). Beide Online-Hilfen können zuerst genutzt werden. Es gibt keinen automatischen Upload oder automatischen Start einer Suche.
- Erfolgreiches Solving zeigt den aktiven Maßstab und ausdrücklich **Keine Kamera- oder Optikangaben erforderlich**. Die manuellen Angaben sind eingeklappt und jederzeit über **Ändern** oder **Optikangaben zur Kontrolle ergänzen** erreichbar. Kamera/Brennweite werden nicht aus dem Maßstab erfunden.
- Eine gefundene Entfernung ist vor **Entfernung übernehmen** noch nicht bestätigt. Die Statuszeile nennt **Entfernung noch auswählen und übernehmen**. Nach Übernahme erscheinen Objekt, Entfernung, Quelle und Unsicherheit in einer kompakten Anzeige mit **Ändern**; das bisherige Formular klappt zu.
- Manuelle Eingaben klappen beim Tippen nicht unerwartet zu. **Angaben verwenden** bestätigt die Darstellung. Die Rechenwerte werden wie bisher direkt aktualisiert.
- **Jetzt messen** und der Reiter **Messen** sind gesperrt, solange Angaben fehlen, das Bild lädt oder eine Online-Bestimmung läuft. Der direkte Sprung zum Messen und der Export verwenden dieselbe Bereitschaftsprüfung. Nach Abschluss wird nicht automatisch die Seite gewechselt.
- Der Optikweg verlangt weiterhin die Original-/Bearbeitungsangaben, einschließlich Faktor bei zusätzlichem Zuschnitt. Ein gültiger aktivierter Plate-Solve oder eine Mondkalibrierung benötigt diese Angaben nicht.
- Beim Mond reichen verifizierte km/Pixel für die projizierte Größe. Ohne Entfernung ist die Winkelanzeige nicht verfügbar; Kilometerwerte, Maßstabsleiste und Export funktionieren weiterhin. Eine Referenzentfernung oder eigene Entfernung kann über **Entfernung für Winkelanzeige ergänzen** geöffnet werden.
- Sonne/Planeten ohne Sterne öffnen sofort die manuellen Wege. Der Himmelskörper muss gewählt werden; kein versehentlicher Mondabstand wird als Planetenentfernung angeboten.
- Neues Bild verwirft auch die alte Deep-Sky-Entfernung und ihre Quellenzuordnung. Optik-Profile bleiben nutzbar.

## Messbeschriftung (v1.6.3 / Script 2.4.4)

- **Beim Ziehen** steht der Live-Wert fest oben links im Bildfenster (ca. 8 px Rand). Liegt die laufende Linie, der Kreis oder der Mauszeiger dort, weicht er nach oben rechts aus (notfalls unten rechts; unten links liegt die Legende). Die Live-Werte in der Seitenleiste bzw. die Statuszeile des Scripts bleiben unverändert.
- **Fertige Linien** sind neben der Linie beschriftet, auf der Seite, die nach oben zeigt (senkrechte Linie: rechts). Die Beschriftung berührt weder Linie noch Endpunkte, auch bei kurzen, flach ansteigenden Linien. Würde sie über den Bildrand hinausragen, steht sie auf der Gegenseite.
- **Fertige Kreise:** Beschriftung oberhalb des Kreises; liegt der gezogene Randpunkt in der oberen Hälfte, unterhalb.
- **Export** (Web und Script): gleiche Regel wie für fertige Messungen; Abstände wachsen mit der Schrift.
- Prüfen: Beispielbild, kurze ansteigende Linie (ca. 35 px) ziehen – beim Ziehen ist der Endpunkt unter dem Mauszeiger frei, danach steht „#1 …“ über der Linie. Eine Linie oben links ziehen – der Live-Wert springt nach oben rechts. Linie direkt am oberen Bildrand – Beschriftung darunter. Bild speichern und die Beschriftungen im Export prüfen.

## Deep-Sky und Sternfelder

- „Sternfeld / Deep-Sky“ wählen.
- Nach Erfolg erscheint der auf die Originalauflösung bezogene Maßstab in Bogensekunden/Pixel. Die Kalibrierung ist automatisch aktiviert; Kamera und Brennweite sind dann optional.
- Die Entfernung des Zielobjekts in Schritt 2 bleibt erforderlich. Sie wird durch Solving nicht ermittelt.
- Die App nutzt zunächst einen konstanten Maßstab aus der Bildmitte. Bei Weitwinkelbildern kann der örtliche Maßstab abweichen. Panorama-/Fisheye-Projektionslösungen werden deshalb nicht als konstante Kalibrierung übernommen.
- Falls Optikangaben vorliegen, bleibt ihr Vergleich mit der gelösten Skala sichtbar.
- Manuelle Bildskala und automatische Kalibrierung können sich gegenseitig ablösen; der jeweils aktivierte Weg wird als Quelle angezeigt.

## Objektsuche in Schritt 2

1. Objektname eingeben, z. B. **M31**, **NGC 7000** oder **Melotte 15**. Bekannte deutsche Namen und vollständige Einträge aus der Vorschlagsliste werden auf die Katalognummer abgebildet.
2. **Online suchen** klicken oder im Objektfeld die Enter-Taste drücken. Es wird nur der Name übermittelt, kein Bild und keine Messdaten. Vorher keine SIMBAD-Anfragen.
3. Gefundene Entfernungen werden einzeln mit Hauptname, SIMBAD-Objekttyp, Quelle, Methode, Bibcode und verfügbaren Fehlern angezeigt. Der erste Literaturwert ist nach Bibcode absteigend sortiert; das ist keine automatische Bewertung seiner Qualität. Für Sterne selbst kann eine inverse Parallaxe mit S/N ≥ 5 angeboten werden.
4. Wert prüfen und **Entfernung übernehmen** klicken. Erst das ersetzt Entfernung, Einheit, Objektart und Fehlerangabe. Herkunft und Bibcode erscheinen in der Messgrundlage und im Export.
5. Alternativ **Katalogwert laden (offline)** klicken: übernimmt einen bekannten lokalen Richtwert ohne Internet. Alle Werte bleiben editierbar. Eine manuelle Änderung an Entfernung, Einheit, Fehler oder Objektart entfernt die bisherige Quellenzuordnung.

**Fehlerangaben:** SIMBAD liefert den unteren Fehler teilweise negativ. Beide Seiten werden nach Betrag berücksichtigt; für das vorhandene symmetrische Prozentfeld wird konservativ die größere Seite verwendet und aufgerundet. Fehlt eine Seite, ist sie ungültig oder sind beide null, bleibt das Fehlerfeld leer: „Unsicherheit nicht beziffert“, keine Ergebnisspanne. Die Streuung verschiedener Literaturwerte ist keine Messunsicherheit und wird nicht als solche übernommen. Bei starken Unterschieden erscheint eine Warnung.

**Bewusste Grenzen:** Keine Zuordnung von Nachbarsternen zum Nebel, keine pauschale Hubble-Näherung, keine Grenzwerte und keine als `redshift`/Hubble ausgewiesenen Distanzwerte. Keine automatische Objekterkennung aus dem Solver-Ergebnis. Sonnensystem-Entfernungen bleiben wie bisher über Körperauswahl oder manuelle Eingabe verfügbar. Der SIMBAD-Hauptname kann vom Suchnamen abweichen: Melotte 15 wird beispielsweise als IC 1805 geführt.

### Redundanz und Verbindungsprüfung

- Reihenfolge beim ersten Aufruf: **Harvard → IDIA → Straßburg**. Nur offizielle SIMBAD-Endpunkte, keine fremden CORS-Proxys.
- Je Server maximal **12 Sekunden**, einschließlich Laden und Auswerten der Antwort. Abbrechen, Suchtext ändern, anderes Bild laden oder Objektart ändern beendet die laufende Suche. Verspätete Antworten können kein neues Ergebnis überschreiben.
- HTTP-/Netzwerk-/CORS-Fehler, HTML statt JSON, ungültige Tabellen und fehlende geeignete Entfernungen führen zum nächsten Server. Der Browser kann Netzwerk- und CORS-Fehler nicht zuverlässig auseinanderhalten; die Meldung benennt beide Möglichkeiten.
- Der zuletzt erfolgreiche Server wird in der laufenden Sitzung bevorzugt; ausgefallene Server werden 5 Minuten nach hinten sortiert. Es werden keine Suchergebnisse oder Serverpräferenzen dauerhaft gespeichert.
- **Verbindungsdetails** zeigt alle tatsächlich versuchten Server und ihre Ergebnisse. Bisherige Entfernungswerte werden durch Suchen, Fehler oder Abbruch nicht ersetzt.
- NED lieferte am geprüften Overview-Endpunkt keinen `Access-Control-Allow-Origin`-Header und eine Fehlerantwort. Es wird deshalb nicht direkt integriert.

Live-Prüfung bei der Integration am 28.11.2026 mit der tatsächlichen Abfrage und dem Parser aus `index.html`:

| Server | Ergebnis | Browserfreigabe |
|---|---|---|
| Harvard | HTTP 200, M31: 12 geeignete Entfernungsangaben | `Access-Control-Allow-Origin: *` |
| IDIA | HTTP 200, M31: 12 geeignete Entfernungsangaben | `Access-Control-Allow-Origin: *` |
| Straßburg | HTTP 404, Wartungs-/Ausfallseite | kein CORS-Header |

Zusätzlich erfolgreich: Melotte 15 → IC 1805 (9 Angaben), Vega (Sternparallaxe), NGC 7000 (2 Angaben) sowie eine erfundene Katalognummer als sauberer Nichttreffer. Die HTTP-Liveprüfung verwendete `Origin: null`, entsprechend einer lokal geöffneten HTML-Datei. Das ist eine Prüfung der Serverantwort und CORS-Header, kein visueller Browsernachweis.

Die offiziellen Spiegel sind auf der [CDS-Statusseite](https://simbad.unistra.fr/) dokumentiert. Der Harvard-Spiegel enthält laut CDS Daten bis 14.10.2026; Aktualität der Literatur immer prüfen.

Wiederholbare Liveprüfung (mit Internet, öffentliche Objektnamen):

```sh
node tools/check_object_servers.cjs
```

Die Prüfung meldet den bekannten Straßburger HTTP-Fehler separat. Harvard und IDIA müssen HTTP 200, eine gültige Tabelle und CORS-Freigabe liefern. Verfügbarkeit ist eine Momentaufnahme.

### Zusätzliche manuelle Prüffälle

| Prüfung | Erwartung |
|---|---|
| M31 eintippen, noch nicht suchen | Keine Netzwerkanfrage, keine automatische Änderung der Entfernung |
| M31 suchen, verschiedene Literaturwerte auswählen | Quelle und Fehler passen zur Auswahl; Übernahme erst per Klick |
| Harvard im Browser blockieren, dann suchen | IDIA wird automatisch verwendet; Details zeigen den Harvard-Fehler |
| Alle SIMBAD-Server blockieren | Verständliche Meldung; Offline-Katalog und freie Entfernung bleiben nutzbar |
| Ergebnis ohne Fehlerangaben übernehmen | Leeres Fehlerfeld; keine numerische Ergebnisspanne |
| Während einer Suche Namen ändern, Bild wechseln oder abbrechen | Kein verspätetes altes Ergebnis |
| Online-Wert übernehmen, anschließend Entfernung ändern | Online-Herkunft entfernt, manuelle Eingabe gilt |
| Mit bekanntem Maßstab messen und PNG/JPEG mit Info-Leiste exportieren | Gewählte Objektentfernung und Quelle im Ergebnis und Export |

## Mondbilder

- „Mond (Scheibe oder Ausschnitt)“ wählen. Die Objektart wird auf Sonnensystem und der Himmelskörper auf Mond gestellt.
- Der separate Mond-Solver funktioniert laut Anbieter auch ohne Sterne und mit ausreichend großen Ausschnitten. Sehr kleine Krater-Nahaufnahmen können scheitern.
- Ausschließlich `verdict: verified` wird übernommen. `plausible`, `unsure` oder `solved: false` aktivieren keine neue Kalibrierung.
- Die Lösung liefert **Kilometer/Pixel**, keine Himmelskoordinaten und keine Bildskala in Bogensekunden/Pixel. Die App rechnet projizierte Größen direkt aus diesem Wert.
- Ein eingezeichneter Durchmesser über die ganze Mondscheibe sollte ungefähr **3474,8 km** ergeben (Referenzradius des Dienstes: 1737,4 km).
- Eine geänderte Entfernung darf die Kilometerwerte bei aktiver Mondkalibrierung nicht ändern. Sie dient nur zur ungefähren Winkelanzeige.
- Projizierte Längen und Kreisflächen sind **keine Oberflächenstrecken oder Oberflächenflächen** auf der gekrümmten Mondkugel. Das ist insbesondere nahe dem Mondrand relevant.
- Die App erfindet keine numerische Messunsicherheit. Das wird in Ergebnissen und Exportgrundlage angegeben.
- Nach einem Wechsel zu einem anderen Himmelskörper oder einem Deep-Sky-Katalogobjekt wird die Mondkalibrierung deaktiviert.

## Sonne und Planeten

SkySolver dokumentiert keinen eigenen Solving-Endpunkt für Sonne oder Planeten ohne Sterne. Dafür „Sonne / Planet ohne Sternfeld – manuell“ wählen und Brennweite/Kamera oder eine bekannte Bildskala verwenden. Das Online-Solving ist in dieser Auswahl gesperrt.

Bei einer Sonnensystemaufnahme mit genügend sichtbaren Sternen kann „Sternfeld / Deep-Sky“ verwendet werden. Ob ein konkretes Bild lösbar ist, muss praktisch geprüft werden.

## Übertragung und Fehlerfälle

- Vor dem Klick auf den Solving-Knopf wird keine Verbindung zu SkySolver aufgebaut.
- Übertragen wird eine im Browser erzeugte PNG-Kopie ohne Messungen und ohne die Metadaten der Originaldatei. Die Ausrichtung entspricht der Anzeige, auch bei FITS.
- Lange Seite höchstens 3000 Pixel für Sternfelder, 2048 Pixel für den Mond. Zu große PNG-Dateien werden vor der Übertragung weiter verkleinert. Maßstäbe werden mit dem exakten Kopierfaktor auf Originalpixel zurückgerechnet.
- Die Originalauflösung, die Bilddatei und die Messkoordinaten bleiben unverändert.
- Mit **Abbrechen** lässt sich die Anfrage abbrechen. Das garantiert nicht, dass die serverseitige Rechnung sofort endet.
- Nach 65 Sekunden ohne abgeschlossenes Ergebnis bricht der Browser die Anfrage ab. Der serverseitige Suchzeitraum für Sternfelder ist separat auf 12 Sekunden gesetzt.
- Bei HTTP 429 berücksichtigt die App `Retry-After` beziehungsweise `retry_after` und zeigt eine Wartezeit. Es gibt keine automatischen Wiederholungs-Uploads.
- Bei Fehlern bleiben Optik und manuelle Kalibrierung verfügbar. Eine zuvor für dasselbe Bild aktivierte Kalibrierung bleibt erhalten, solange sie nicht abgewählt oder durch Bild-/Moduswechsel verworfen wurde.
- Neues Bild: automatische **und manuelle** Kalibrierungen werden verworfen. Verspätete Antworten und ältere Ladevorgänge können das neue Bild nicht überschreiben.

## Empfohlene Prüfung mit echten Aufnahmen

| Prüfung | Erwartung |
|---|---|
| Ein in PixInsight gelöstes Sternfeld als PNG, TIFF und FITS | Gleiche Originalauflösung; Maßstab nahe dem Wert aus PixInsight |
| Dasselbe Bild auf halbe Breite/Höhe skaliert | Ungefähr doppelter Maßstab in ″/Pixel |
| Dasselbe Bild nur zugeschnitten | Maßstab ungefähr gleich; örtliche Verzeichnung kann einen Unterschied erklären |
| FITS und PNG desselben Bildes | Gleiche projizierte Größen; keine unerwartete Drehung/Spiegelung der Anzeige |
| Vollmond, Halbmond, größerer Mond-Ausschnitt | Nur verifizierte Lösung wird verwendet; keine vorgetäuschte Oberflächenmessung |
| Mondentfernung zwischen Minimum und Maximum wechseln | Kilometerwerte konstant, Winkelanzeige verändert |
| Sonnen- oder Planetennahaufnahme ohne Sterne | Manueller Weg, keine ungeeignete Online-Anfrage |
| Bild B laden, während Bild A gelöst wird | Ergebnis von A wird nicht auf B angewendet |
| Online-Kalibrierung abwählen / manuellen Wert aktivieren | Angezeigte Quelle und sämtliche Messwerte folgen der Auswahl |
| Netzwerk unterbrechen, abbrechen, später erneut starten | Verständliche Meldung, keine dauerhaft gesperrten Bedienelemente |
| PNG-/JPEG-Export mit Info-Leiste | Originalauflösung, richtige Quelle und passende Messgrundlage |
| Lokale Datei in Edge/Chrome, Firefox und Safari | Upload-CORS, Dateiimport und Export praktisch prüfen |

## Zusätzliche Prüfungen der neuen Nutzerführung

| Prüfung | Erwartung |
|---|---|
| Bild laden, ohne Original-/Binning-Fragen zu beantworten | Vorbereitung erreichbar; keine Netzwerkanfrage |
| Solving erfolgreich, Kamera/Brennweite leer | Maßstab bestätigt, Optik eingeklappt, keine weiteren Optikangaben gefordert |
| Suchtreffer vorhanden, noch nicht übernommen | Konkreter Hinweis zum Übernehmen; ohne bisherige Entfernung bleibt Messen gesperrt |
| Entfernung übernehmen | Kompakte Anzeige mit Quelle; „Jetzt messen“ freigegeben, falls Maßstab vorhanden |
| „Ändern“ und manuelle Korrektur | Werte erhalten, Herkunft angepasst, Formular bleibt beim Tippen offen |
| Solving scheitert oder Server offline | Fehlermeldung und manueller Maßstabsweg erreichbar/geöffnet |
| Mondkalibrierung, Distanzfeld leer | Kilometerwerte und Export möglich; Winkel unbekannt |
| Sonne/Planet ohne Sterne wählen | Manuelle Wege direkt offen; Himmelskörper explizit wählen |
| Neues Bild oder andere Bildart | Keine alte bestätigte Zielentfernung oder unpassende Kalibrierung weiterverwendet |
| Objektname eintragen, „Ohne Internet: …“ öffnen, „Katalogwert laden“ (z. B. M42) | Katalogentfernung übernommen, keine Netzwerkanfrage |
| Objektart „Mond / Planet / Sonne“ | Objektname und „Katalogwert laden“ ausgeblendet |
| Messung ziehen | Vergleich mit zwei signifikanten Stellen und Bezug (Ø 100 AE bzw. Erde Ø 12.742 km); unter der Tabelle Hinweiszeile, Link „Grenzen der Ergebnisse“ öffnet die Hinweise |
| Hinweise öffnen und Zurück | Vorheriger Schritt mit Werten und Messungen erhalten |

## Automatische Regressionen

```sh
node --test tests/*.test.cjs
```

Die Tests benötigen Node.js ab Version 18 und keine Zusatzpakete. Sie führen das vollständige App-Script mit nachgebildeten DOM-, Canvas- und API-Schnittstellen aus. Es werden keine echten Bilder übertragen.

Prüfumfang: Rückrechnung auf Originalpixel, getrennte Mond-Einheiten, Ablehnung unsicherer oder widersprüchlicher Antworten, gegenseitige Auswahl der Kalibrierungswege, projizierte Mondgrößen, Exportgrundlage, Bild-/Objektwechsel, Lade-Rennen, Abbruch, späte Antworten, Zeitüberschreitung, Rate-Limits, Server-/Netzwerkfehler und Größenbegrenzung.

**Stand zur Veröffentlichung 1.6.0:** 100 automatisierte Regressionen erfolgreich (45 Solver-, 31 Objektsuche- und 24 Tests der dynamischen Vorbereitung). Die Tests führen das vollständige App-Script mit nachgebildetem DOM/Canvas/Netzwerk aus. Beide Inline-Scripts wurden zusätzlich auf Syntax geprüft. Echte SIMBAD-Abfragen und deren Auswertung sind wie oben dokumentiert getestet. Die HTML-Struktur wurde zusätzlich auf korrekte Verschachtelung und Zuordnung der Eingaben zum Vorbereitungsschritt geprüft. Eine visuelle Browserprüfung war in dieser Sitzung nicht möglich: Die Browser konnten den lokalen Testserver nicht erreichen; eine eingebettete Testseite wurde durch die Browserrichtlinie abgelehnt. Insbesondere Darstellung, Dateiaufruf in Edge/Firefox/Safari und Export mit echten Bildern praktisch prüfen. Der Nutzer hat Solving, Objektsuche und die dynamische Nutzerführung vor der Veröffentlichung erfolgreich praktisch getestet. Die automatisierten Regressionen ergänzen diese Prüfung.

**Stand 1.6.1:** Nur Hinweistexte geändert. 100 automatisierte Regressionen erfolgreich, beide Inline-Scripts syntaktisch geprüft. In Chrome hell und dunkel ohne Konsolenfehler geöffnet; beim Laden und Öffnen der Hinweise keine Anfrage an externe Server.

**Stand 1.6.2:** 102 automatisierte Regressionen erfolgreich (2 neue: Sichtbarkeit von Statusleiste, Objektname und Offline-Katalog; Rundung der Vergleiche und Ergebnis-Hinweis). In Chrome (1440 px und 390 px, hell und dunkel) mit Beispielbild durchgespielt: Deep-Sky mit Offline-Katalog und manuellem Plate-Solve-Wert, Mond über manuelle Bildskala, Hinweise und Zurück. Keine Konsolenfehler, keine Anfrage an externe Server, keine Überbreite auf schmalem Bildschirm.

**Stand 1.6.3 mit Datenschutz-Nachtrag (16.12.2026):** 112 automatisierte Regressionen erfolgreich (4 neue in `tests/privacy.test.cjs`: kein fremder Server beim Öffnen. 6 neue in `tests/labels.test.cjs`: fertige Linie in allen Richtungen und Längen 12–150 px ohne Berührung von Strecke und Endpunkt-Marken, Mond-Beispiel 35 px, Bildrand mit Gegenseite, Kreis oben/unten, Live-Beschriftung oben links mit Ausweichen nach oben rechts, Export mit identischer Platzierung). In Chrome (1440 px und 390 px, hell und dunkel) mit Beispielbild: kurze ansteigende Linie, Linie in der Ecke oben links, Export mit Linien am oberen und rechten Rand und Kreis. Keine Konsolenfehler. Script 2.4.4: Syntax geprüft, Platzierungsgeometrie mit denselben Fällen in Node geprüft; Test in PixInsight durch Mathias offen.

API-Referenz: https://skysolver.app/de/api-docs
