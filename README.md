# Kleine Seemeilen

Ein Nugget-Lernformat für den Segeltörn **Port Zeelande (Grevelingen) → Großenbrode** über Nordsee, Wattenmeer, Helgoland, Elbe und Nord-Ostsee-Kanal.

**Live ansehen:**

- GitHub Pages: https://pschileffski.github.io/kleine-seemeilen/
- Gitserver (nur im Heimnetz): http://git.schileffski.de:8083/

38 Nuggets à ca. 5 Minuten in 7 Modulen, jedes mit einem Kurz-Check, viele mit Skizze. Dazu 13 Checklisten für typische Situationen an Bord. Gesamt ca. 3 Stunden Lesestoff.

## Öffnen

Einfach `index.html` im Browser öffnen. Es braucht keinen Server und keinen Build-Schritt.

Der Lernfortschritt wird im Browser (localStorage) gespeichert, nicht auf einem Server.

## Aufbau

```
index.html               Oberfläche (Übersicht, Nugget-Ansicht, Checklisten, Timer, Quiz)
style.css                Design, Handy-Ansicht und Druckansicht
app.js                   Logik: Rendering, Fortschritt, Timer, Quiz, Checklisten
content/nuggets.js       Gerüst: Module und Liste der Nuggets
content/modules/m1.js    Nuggets Modul 1 bis m7.js Nuggets Modul 7
content/figures.js       Skizzen (SVG) zu einzelnen Nuggets
content/checklists.js    Checklisten für Bord
scripts/                 Build, Veröffentlichung und Inhaltsprüfung
.nojekyll                Für GitHub Pages (verhindert Jekyll-Verarbeitung)
```

## Inhalt ändern

Die Nuggets stehen je Modul in `content/modules/mX.js`. Jede Datei hängt ihre Nuggets an `window.NUGGETS` an. Die Reihenfolge der Dateien steht in `index.html` und in `scripts/check-content.js`.

Ein Nugget hat diese Felder: `id`, `module`, `title`, `minutes`, `body`, `quiz` und optional `links` (Quellen mit `t` = Titel, `u` = Adresse). Die IDs bleiben stabil, weil der Lernfortschritt im Browser daran hängt. Neue Nuggets bekommen eine neue ID.

Im `body` gelten nur diese Auszeichnungen:

- `## Überschrift`
- `- Listenpunkt` (Aufzählung)
- `1. Schritt` (nummerierte Liste)
- `> Merksatz:` (gelbe Box)
- `**fett**`
- `[Skizze]` oder `[Skizze 2]` in eigener Zeile: setzt die Skizze aus `content/figures.js` an dieser Stelle ein
- Leerzeile = neuer Absatz

Im Quiz ist `answer` der Index der richtigen Antwort (0-basiert). Die Reihenfolge wird bei der Anzeige gemischt. Keine Backticks im Text verwenden, außer als Template-String-Begrenzung.

Vor dem Commit prüfen: `node scripts/check-content.js`

## Veröffentlichen auf dem Gitserver

Gitea hat kein eingebautes Pages. Deshalb baut ein Gitea-Actions-Workflow die Seite und legt sie in ein Verzeichnis, das nginx ausliefert.

**Ablauf bei jedem Push auf `main`** (`.gitea/workflows/pages.yml`):

1. `scripts/build.sh`: prüft JavaScript und Inhaltsdaten, baut nach `public/`.
2. `scripts/publish.sh`: kopiert `public/` nach `$PAGES_DIR` (Standard: `$HOME/pages/kleine-seemeilen` des Runner-Nutzers).

Der Runner läuft im Host-Modus ohne root, daher kein sudo und kein apt im Workflow.

**Einmalig auf dem Gitserver (mit sudo, bereits eingerichtet):**

Der Gitserver liefert statische Seiten über eigene nginx-Ports aus, wie die bestehenden Seiten auf 8081 und 8082. Die Seite liegt in `/etc/nginx/sites-available/kleine-seemeilen` (Port 8083, Root `/home/gitserver/pages/kleine-seemeilen`) und ist nach `sites-enabled` verlinkt. Der Home-Ordner ist bereits so berechtigt (`711`), dass nginx hineinkommt.

Danach ist die Seite unter `http://gitserver.fritz.box:8083/` erreichbar.

**Lokal testen:** `scripts/build.sh` erzeugt `public/`, mit `PAGES_DIR=/pfad scripts/publish.sh` lässt sich in ein beliebiges Verzeichnis veröffentlichen.

## Lernplan (Vorschlag)

- Ein Nugget pro Tag, 5 Minuten, Timer nutzen.
- Quiz beantworten, bevor du die Antwort liest.
- Alle 7 Tage: ein Wiederholungstag, in dem du die Kurz-Checks noch einmal machst.
- Modul 3 (Gezeiten und Strom) und Modul 6 (Sicherheit und Regeln) besonders oft wiederholen.
- Praxis schlägt Theorie: Bei jedem Hafenmanöver und jeder Wache die Begriffe benennen.

## Wichtiger Hinweis

Dies ist eine Lernhilfe, keine Navigationsunterlage. Für den Törn gelten:

- aktuelle amtliche Seekarten und Nachrichten für Seefahrer,
- aktuelle Gezeitentafeln und Stromatlanten,
- aktuelle Kanal- und Revierhinweise (Nord-Ostsee-Kanal, niederländische Gewässer),
- aktuelle Notrufnummern und Funkkanäle,
- die Anweisungen des Schiffsführers.

Angaben zu Rechtsfragen (Führerschein, Funkzeugnis, Ausweichregeln) bitte mit aktueller Fachliteratur oder einer Sportbootschule gegenprüfen.
