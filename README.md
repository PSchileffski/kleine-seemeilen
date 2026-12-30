# Kleine Seemeilen

Ein Nugget-Lernformat für den Segeltörn **Port Zeelande (Grevelingen) → Großenbrode** über Nordsee, Wattenmeer, Helgoland, Elbe und Nord-Ostsee-Kanal.

28 Nuggets à ca. 5 Minuten, jede mit einem Kurz-Check. Gesamt ca. 2,5 Stunden Lesestoff.

## Öffnen

Einfach `index.html` im Browser öffnen. Es braucht keinen Server und keinen Build-Schritt.

Der Lernfortschritt wird im Browser (localStorage) gespeichert, nicht auf einem Server.

## Aufbau

```
index.html        Oberfläche (Übersicht, Nugget-Ansicht, Timer, Quiz)
style.css        Design
app.js           Logik: Rendering, Fortschritt, Timer, Quiz
content/nuggets.js   Inhalt: Module und Nuggets
.nojekyll        Für GitHub Pages (verhindert Jekyll-Verarbeitung)
```

## Inhalt ändern

In `content/nuggets.js` gibt es zwei Listen:

- `MODULES`: id, title, intro
- `NUGGETS`: id, module, title, minutes, body, quiz

Im `body` gelten nur diese Auszeichnungen:

- `## Überschrift`
- `- Listenpunkt`
- `> Merksatz:` (gelbe Box)
- `**fett**`
- Leerzeile = neuer Absatz

Im Quiz ist `answer` der Index der richtigen Antwort (0-basiert). Keine Backticks im Text verwenden, da der Inhalt als Template-String steht.

## Veröffentlichen auf dem Gitserver

Gitea hat kein eingebautes Pages. Deshalb baut ein Gitea-Actions-Workflow die Seite und legt sie in ein Verzeichnis, das nginx ausliefert.

**Ablauf bei jedem Push auf `main`** (`.gitea/workflows/pages.yml`):

1. `scripts/build.sh`: prüft JavaScript und Inhaltsdaten, baut nach `public/`.
2. `scripts/publish.sh`: kopiert `public/` nach `$PAGES_DIR` (Standard: `$HOME/pages/kleine-seemeilen` des Runner-Nutzers).

Der Runner läuft im Host-Modus ohne root, daher kein sudo und kein apt im Workflow.

**Einmalig auf dem Gitserver (mit sudo, manuell):**

1. nginx-Block für den Pfad `/kleine-seemeilen/` in den Server-Block von `gitserver.fritz.box` (HTTPS) eintragen:

   ```nginx
   location /kleine-seemeilen/ {
       alias /home/gitserver/pages/kleine-seemeilen/;
       index index.html;
   }
   ```

2. Damit nginx ins Verzeichnis gelangt, die Traverse-Berechtigung für den Home-Ordner setzen (ohne Auflisten): `sudo chmod 711 /home/gitserver`. Den Pfad an den tatsächlichen Home-Ordner des Runner-Nutzers anpassen.
3. nginx neu laden: `sudo nginx -t && sudo systemctl reload nginx`.
4. In Gitea prüfen, dass Actions für das Repo aktiviert sind (Einstellungen → Actions).

Danach ist die Seite unter `https://gitserver.fritz.box/kleine-seemeilen/` erreichbar.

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
