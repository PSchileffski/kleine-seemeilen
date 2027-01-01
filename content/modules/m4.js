// Modul 4: Navigation
window.NUGGETS.push(

  {
    id: "n13", module: "m4", title: "Seekarte lesen: Tiefen und Seekartennull", minutes: 5,
    body: `
Die Seekarte ist das wichtigste Werkzeug der Navigation. Sie zeigt Wasser, Land, Gefahren und Zeichen. Wer sie sicher lesen kann, versteht, wo das Boot fährt, und erkennt Untiefen, bevor sie gefährlich werden.

## Bezugsfläche: das Seekartennull
Die **Tiefenangaben** beziehen sich auf das **Seekartennull**. Das ist ungefähr der niedrigste Wasserstand bei Springtide, also die tiefste Wasserlinie, die realistisch zu erwarten ist. Der tatsächliche Wasserstand liegt meist darüber, daher haben Karten bei Niedrigwasser oft mehr Wasser als angegeben.

Die tatsächliche Wassertiefe ergibt sich so:

Wassertiefe = Tiefe in der Karte + Pegel zum Zeitpunkt

Der Pegel ist die Höhe des Wassers über dem Seekartennull, wie er in der Gezeitentafel steht.

## Kartenarten und Maßstab
- **Großmaßstab** (z. B. 1:10.000): Viel Detail, kleiner Ausschnitt. Für Einfahrten und Häfen.
- **Mittelmaßstab** (z. B. 1:50.000): Küstennahe Fahrt und Passagen.
- **Kleinmaßstab** (z. B. 1:500.000): Überblick, Planung, nicht zum Navigieren nahe der Küste.

Der Maßstab steht im Kartenrand. Je größer die Zahl im Nenner, desto kleiner der Maßstab und desto weniger Detail.

## Koordinaten lesen
Die Seekarte hat einen Rahmen mit Breite (Nord-Süd) und Länge (Ost-West). Angaben erfolgen in Grad, Minuten und Dezimalminuten, zum Beispiel 53° 45,50' N. Eine Minute entspricht einer Seemeile in Nord-Süd-Richtung. Das macht Entfernungen auf der Karte direkt messbar.

## Symbole
- **Zahlen** sind Tiefen in Metern, manchmal in Metern und Dezimetern. Die Legende erklärt die Schreibweise.
- **Tiefenlinien** trennen Flachwasser von tieferem Wasser. Die Linien tragen oft Tiefenwerte, zum Beispiel 2, 5, 10 Meter.
- **Tonnen, Leuchttürme, Wracks und Untiefen** haben festgelegte Symbole. Die Legende ist das Lexikon dazu.
- **Gefährliche Stellen** sind oft mit Magenta-Linien oder Warnkreisen markiert.

## Kartenarbeit mit Parallellineal
Um einen Kurs zu messen, legt man das Lineal vom Startpunkt zum Ziel, überträgt die Richtung auf den Kompassrosen und liest den Kurs ab. Die Distanz misst man auf dem Breitenrand, weil dort eine Minute gleich einer Seemeile ist.

## Aktualität
- Die Karten werden regelmäßig korrigiert. Die **Nachrichten für Seefahrer (NfS)** informieren über Änderungen an Tonnen, Tiefen und Gefahren.
- Eine alte Karte kann eine Untiefe nicht mehr zeigen, die sich verlagert hat. Sandbänke wandern im Watt und an Einfahrten.
- Die Kartennummer und der Ausgabestand stehen am Kartenrand. Vor dem Törn prüfen, ob die Karte aktuell ist.

## Praktische Fragen beim Lesen
1. Wo bin ich? Welche Tonne, welches Leuchtfeuer sehe ich?
2. Wie tief ist es hier? Welche Pegelangabe gilt für die geplante Zeit?
3. Wo liegt die nächste Gefahr? Welche Seite muss ich frei lassen?

> Merksatz: Die Karte zeigt die Tiefe unter dem Seekartennull. Zum Pegel addieren. Nutze nur aktuelle, amtliche Karten.
`,
    quiz: {
      q: "Worauf beziehen sich die Tiefenangaben auf einer Seekarte?",
      options: ["Auf den aktuellen Pegel", "Auf das Seekartennull", "Auf die Wasseroberfläche bei Flut"],
      answer: 1,
      why: "Tiefen beziehen sich auf das Seekartennull. Der aktuelle Pegel kommt zusätzlich dazu."
    }
  },

  {
    id: "n14", module: "m4", title: "Seezeichen und Tonnenregeln (Region A)", minutes: 5,
    body: `
Seezeichen sind die Wegweiser auf dem Wasser. Tonnen, Baken, Leuchtfeuer und Festbefeuerung markieren Fahrwasser, Gefahren und Einfahrten. In Europa gelten eigene Regeln, die sich von anderen Regionen der Welt unterscheiden.

## Die Region A
Europa gehört zur IALA-Region A, die von der Internationalen Vereinigung der Leuchtturm-Behörden festgelegt wurde. Die Region B gilt zum Beispiel in den USA, Japan und Südkorea. Die Unterschiede betreffen vor allem die Farbe der Seitenmarken.

## Seitenmarken
Die Seitenmarken begrenzen das Fahrwasser. Ihre Bedeutung hängt von der Fahrtrichtung ab. Bei Einfahrt von der See in ein Fahrwasser gilt:
- **Rot** = Backbord-Seite. Rote Tonnen links lassen.
- **Grün** = Steuerbord-Seite. Grüne Tonnen rechts lassen.

Merke: **Rot links, grün rechts**, wenn du von der See kommst. Die Tonnen zeigen die Fahrwasser-Ränder. Zwischen ihnen liegt das sichere Wasser.

Die Form hilft zusätzlich: Rote Tonnen sind meist zylindrisch oder kastenförmig, grüne meist konisch. Bei Dunkelheit hilft die Farbe des Feuers und die Kennung.

## Kardinalzeichen
Gelb-schwarze Tonnen zeigen an, wo die Gefahr liegt. Das sichere Wasser liegt in der Richtung, die die Benennung angibt.
- **Nordtonne:** Gefahr nördlich. Du passierst sie auf ihrer Nordseite.
- **Südtonne:** Gefahr südlich. Du passierst sie auf ihrer Südseite.
- **Ost- und Westtonne:** Gleiche Logik, Gefahr östlich oder westlich.

Eine Merkhilfe: Die Position der Spitzen ähnelt einer Uhr. Die Nordtonne zeigt nach oben (12 Uhr), die Südtonne nach unten (6 Uhr), die Ost- und Westtonne jeweils seitlich (3 und 9 Uhr). Die genaue Form und Farbe steht in der Legende der Karte.

## Lateralzeichen zwischen Hauptfahrwassern
Zwischen Fahrwassern können Seitenmarken anders verlaufen. Immer die Karte lesen, nicht nur die Tonne ansehen.

## Isolierte Gefahr und Fahrwasser-Mitte
- **Isolierte Gefahr:** Ein Zeichen mit schwarzen und roten Bändern, das eine Gefahr direkt über der Stelle markiert. Man passiert sie auf keiner Seite.
- **Fahrwasser-Mitte:** Rot-weiß gestreifte Tonne, die die Mitte des Fahrwassers markiert. Sie lässt sich auf beiden Seiten passieren.

## Spezialzeichen
Gelbe Zeichen bezeichnen besondere Gebiete wie Ankerplätze, Militärübungsgebiete oder Verkehrstrennung. Sie haben eigene Bedeutungen, die in der Legende stehen.

## Leuchtfeuer
Jedes Leuchtfeuer hat eine **Kennung**, also Farbe und Blinkrhythmus. Die Kennung steht in der Karte und in den Leuchtfeuer-Verzeichnissen. Die **Tragweite** zeigt, wie weit das Licht bei klarer Sicht sichtbar ist. Vor der Nacht die Kennungen in der Karte nachschlagen, damit du sie zuordnen kannst.

## Warnung
Tonnen können verlegt werden, sich losreißen oder beschädigt sein. Eine Tonne ist deshalb kein Ersatz für Kartenarbeit und Peilung. Wenn die Tonne nicht zur Karte passt, gilt die Karte und die Meldung an die Behörde.

> Merksatz: Von See rein: Rot an Backbord, Grün an Steuerbord. Die Kardinaltonne zeigt die Richtung des sicheren Wassers.
`,
    quiz: {
      q: "Du kommst von der See in ein Fahrwasser. Eine rote Tonne liegt im Fahrwasser. Auf welcher Seite lässt du sie?",
      options: ["Steuerbord (rechts)", "Backbord (links)", "Ist egal"],
      answer: 1,
      why: "In Region A ist rot Backbord. Wenn du von der See hineinfährst, lässt du die rote Tonne an deiner linken Seite."
    }
  },

  {
    id: "n15", module: "m4", title: "Kompass, Missweisung und Kurs über Grund", minutes: 5,
    body: `
Der Kompass zeigt Richtung. Aber die Richtung, in die das Boot fährt, und die Richtung, die der Kompass anzeigt, sind nicht dasselbe. Zwischen beiden liegen mehrere Fehlerquellen, und die Navigation besteht darin, sie zu kennen und auszugleichen.

## Drei Begriffe, die du auseinanderhalten musst
- **Kompasskurs (KK):** Der Kurs, den der Kompass anzeigt.
- **Missweisung (Deklination):** Der Unterschied zwischen magnetischem und geografischem Nord. Er ändert sich mit Ort und Zeit, steht in der Seekarte und wird jährlich fortgeschrieben.
- **Ablenkung (Deviation):** Störungen durch Eisen, Motor, Elektrik und Elektronik an Bord. Sie ist bei jedem Boot anders und ändert sich, wenn Geräte eingeschaltet werden.

## Vom Kompass zum Kurs über Grund
Der **Kurs über Grund** (KÜG) ist der tatsächliche Weg über den Boden. Er ergibt sich so:

Kurs über Grund = Kompasskurs + Missweisung + Ablenkung + Abtrift + Versatz durch Strom

Die Abtrift ist die seitliche Verschiebung durch den Wind, der Versatz die Verschiebung durch den Strom. Beides wird von Wind und Strom bestimmt und ändert sich ständig.

## Praxis: Vorhalt setzen
Wind und Strom versetzen das Boot. Gegenmaßnahme ist der **Vorhalt**: Man setzt den Kurs bewusst etwas gegen den Versatz, damit das Boot am Ziel ankommt. Wenn du also Richtung Tonne fährst, musst du so steuern, dass der Versatz sie nicht von dir wegtreibt.

## Peilung zur Positionsbestimmung
Mit dem Peilkompass peilst du auf eine Tonne, ein Leuchtfeuer oder eine markante Stelle. Der Peilwinkel liefert eine Linie, auf der das Boot liegt. Mit zwei Peilungen auf verschiedene Objekte ergibt sich ein Schnittpunkt: die **Kreuzpeilung**. Die Position ist dann ziemlich genau bestimmt.

Eine dritte Peilung dient als Kontrolle. Wenn die drei Linien kein kleines Dreieck bilden, sondern weit auseinander liegen, stimmt etwas nicht.

## Kompasskontrolle
- Den Kompass an bekannten Richtungen prüfen, zum Beispiel an einer Fluchtlinie im Hafen.
- Auf Elektronik und Eisen achten: Wenn das Boot den Kompass beeinflusst, merkt man es an falschen Peilungen.
- Die Deviation in einer Tabelle oder Kurve führen und regelmäßig prüfen.

## Häufige Fehler
- Missweisung in die falsche Richtung addieren. Ost und West verwechseln, das ist der häufigste Fehler.
- Den Versatz vergessen und glauben, das Boot fährt schon richtig.
- Mit einer Peilung allein die Position bestimmen. Eine Linie ist nur eine Linie.

> Merksatz: Das Boot fährt selten exakt dort hin, wo der Kurs zeigt. Vorhalt setzen, Peilung kontrollieren, und die Missweisung nicht vergessen.
`,
    quiz: {
      q: "Was ist der Unterschied zwischen Kompasskurs und Kurs über Grund?",
      options: [
        "Kein Unterschied",
        "Der Kompasskurs ist die Anzeige, der Kurs über Grund ist der tatsächliche Weg über den Boden",
        "Der Kurs über Grund gilt nur bei Nacht"
      ],
      answer: 1,
      why: "Der Kompasskurs ist die Anzeige. Der Kurs über Grund berücksichtigt Missweisung, Ablenkung, Wind und Strom."
    }
  },

  {
    id: "n16", module: "m4", title: "Etappen und Navigationsplan", minutes: 5,
    body: `
Ein Törn ist eine Kette aus Etappen. Jede Etappe braucht ein Ziel, einen Zeitplan, einen Plan B und eine Dokumentation. Wer Etappen sauber plant, kommt an, auch wenn das Wetter nicht mitspielt.

## Vom Ziel rückwärts denken
1. **Gesamtstrecke:** Grevelingen bis Großenbrode, rund 450 Seemeilen in zehn Etappen, mehrtägig.
2. **Tagesetappen:** Realistisch sind 40 bis 60 Seemeilen pro Tag, je nach Wetter und Motor-Einsatz. Mit Motor fährt die Bavaria meist um 6 Knoten, unter Segeln oft 4 bis 5 Knoten.
3. **Zeit berechnen:** Distanz geteilt durch Geschwindigkeit ergibt die Fahrzeit. 50 Seemeilen bei 5 Knoten sind 10 Stunden.
4. **Hafenstopps und Tidenfenster:** Für jede Engstelle festlegen, wann sie erreicht werden soll.
5. **Ausweichhäfen:** Für jede Etappe notieren. Was tust du, wenn der Wind dreht, eine Crew-Person krank wird oder der Motor ausfällt?

## Rechenbeispiel
Etappe: 45 Seemeilen. Schnitt: 5 Knoten unter Segel. Fahrzeit: 9 Stunden. Abfahrt um 7 Uhr, Ankunft um 16 Uhr. Dazu ein Puffer von zwei Stunden für Wind, Strom und Manöver. Der Plan lautet dann: Ankunftszeit 18 Uhr, Hafen bis 19 Uhr.

Dabei zählen die Gezeiten: Wenn der Strom an der Engstelle um 14 Uhr gegen dich läuft, musst du die Engstelle entweder früher oder später passieren.

## Der Navigationsplan
Der Plan enthält für jede Etappe:
- Startpunkt, Zielpunkt und Wegpunkte
- Kurs und Distanz
- geplante Abfahrts- und Ankunftszeit
- Tidenfenster und Strom an den Engstellen
- Ausweichhäfen und Notfall-Adressen
- Telefonnummern der Häfen

## Dokumentation
Papierkarte oder Plotter plus eine einfache Tabelle an Bord: Position, Kurs, Distanz, geplante Ankunft, Notfall-Alternativen. Das Logbuch regelmäßig führen, mit Uhrzeit, Position, Kurs, Geschwindigkeit, Wind und besonderen Ereignissen.

## Realismus
Wind und Wetter halten dich auf. Plane mindestens einen Pufferstag ein. Eine Etappe, die nicht stattfindet, ist kein Fehler, sondern gute Planung. Vor jedem Ablegen den Plan mit der aktuellen Vorhersage abgleichen.

## Entscheidungen
Lege vorab fest, wann ihr umplant: Ab welcher Windstärke gehen wir nicht raus? Ab wann nehmen wir den Ausweichhafen? Diese Regeln entscheiden sich leichter, wenn man nicht unter Druck ist.

> Merksatz: Plan A ist gut. Plan B, der nächste Hafen, muss jederzeit abrufbar sein. Ein Pufferstag ist keine Verschwendung.
`,
    quiz: {
      q: "Wie viele Seemeilen sind an einem Tag realistisch für euer Boot?",
      options: ["Etwa 10 Seemeilen", "Etwa 40 bis 60 Seemeilen", "Etwa 200 Seemeilen"],
      answer: 1,
      why: "40 bis 60 Seemeilen sind eine realistische Tagesetappe. Mehr geht nur mit viel Motor und gutem Wetter."
    }
  },

  {
    id: "n33", module: "m4", title: "Elektronische Navigation: GPS, Plotter, AIS", minutes: 5,
    body: `
Elektronik hat die Navigation verändert. GPS zeigt die Position, der Plotter zeigt die Karte, AIS zeigt andere Schiffe. Die Geräte sind bequem, aber sie können ausfallen, falsch sein oder veraltet. Wer sie richtig nutzt, verlässt sich nicht blind auf sie.

## GPS
Das GPS (Global Positioning System) bestimmt die Position über Satellitensignale. Die Genauigkeit liegt meist im Bereich weniger Meter. Probleme sind:
- **Empfangsstörungen** in Häfen mit hohen Gebäuden, bei Gewitter oder bei Ausfall eines Satelliten.
- **Falsche Bezugsfläche:** Das GPS arbeitet mit dem Datum WGS84. Ältere Seekarten nutzen andere Datumsangaben. Der Unterschied kann in der Position wenige hundert Meter betragen. Die Einstellung des Plotters prüfen.
- **Falsche Zeit:** Manche Geräte zeigen die Zeit in UTC, nicht in Ortszeit. Das wirkt sich auf Tidenangaben aus.

## Plotter
Der Plotter zeigt die elektronische Seekarte. Er kann Route, Tiefe, Position und Tonnen darstellen.
- **Kartenquelle prüfen:** Elektronische Karten sind nur so aktuell wie ihre letzte Aktualisierung. Die Aktualisierung regelmäßig durchführen.
- **Zoom und Maßstab:** Bei großem Maßstab die Details sichtbar machen. Bei kleinem Maßstab fehlen Tonnen und Untiefen.
- **Tiefenanzeige:** Das Echolot misst oft bis zum Geber am Rumpf, nicht bis zum Kiel. Den Versatz im Gerät einstellen, sonst weichen die Werte um den Tiefgang ab.
- **Route:** Eine geplante Route kann der Plotter führen. Die Route ersetzt aber nicht die Sicht auf das Wasser.

## AIS
AIS (Automatic Identification System) sendet Position, Kurs, Geschwindigkeit und Name von Schiffen. Der Empfänger zeigt sie auf dem Plotter.
- **Vorteil:** Schiffe werden früh erkannt, auch wenn sie in der Nacht oder im Nebel nicht gesehen werden.
- **Grenze:** Nicht alle Schiffe senden AIS, zum Beispiel viele Fischerboote und kleinere Sportboote. Fehlende Signale bedeuten nicht, dass kein Schiff da ist.
- **Kollisionswarnung:** Die Geräte berechnen CPA (Closest Point of Approach, kleinster Abstand) und TCPA (Time to CPA, Zeit bis dahin). Ein kleiner CPA bei kurzer Zeit ist eine Warnung.

## Radar
Radar erkennt Objekte durch Reflexion. Metallische Schiffe reflektieren gut, Holzboote schwach. Ein Radarreflektor an Bord verbessert die Sichtbarkeit für Radarschiffe.

## Plausibilitätschecks
- Tiefe am Plotter mit der Karte und dem Lot vergleichen.
- Kurs am GPS mit dem Kompass prüfen.
- Position mit einer Peilung auf eine Tonne kontrollieren.
- Wenn Werte zusammenbrechen, auf Papier umschalten.

## Reserve
Papierkarte und Kompass immer an Bord, auch wenn der Plotter alles zeigt. Batterien und Stromversorgung im Blick behalten. Ein Akku-Plotter fällt aus, wenn die Batterie leer ist.

> Merksatz: Elektronik zeigt, was sie berechnet, nicht, was wirklich ist. Vergleiche jeden Wert mit einer zweiten Quelle.
`,
    quiz: {
      q: "Was ist der Vorteil von AIS gegenüber reinem Radar?",
      options: [
        "AIS zeigt alle Schiffe, auch ohne Sender",
        "AIS liefert Name, Kurs und Geschwindigkeit der Schiffe, die senden",
        "AIS ersetzt die Seekarte vollständig"
      ],
      answer: 1,
      why: "AIS liefert Identität und Bewegungsdaten der Schiffe, die senden. Nicht sendende Schiffe bleiben unsichtbar, deshalb ist Ausguck weiter nötig."
    }
  }

);
