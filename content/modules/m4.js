// Modul 4: Navigation
window.NUGGETS.push(

  {
    id: "n13", module: "m4", title: "Seekarte lesen: Tiefen und Seekartennull", minutes: 5,
    body: `
Die Seekarte ist das wichtigste Werkzeug der Navigation. Sie zeigt Wasser, Land, Gefahren und Zeichen. Wer sie sicher lesen kann, versteht, wo das Boot fährt, und erkennt Untiefen, bevor sie gefährlich werden.

## Bezugsfläche: das Seekartennull
Die **Tiefenangaben** beziehen sich auf das **Seekartennull**. In der Nordsee ist das der niedrigste Wasserstand, den die Gezeiten allein erzeugen. Meist ist also mehr Wasser da, als die Karte zeigt. Starker ablandiger Wind kann den Wasserstand aber auch darunter drücken. In der Ostsee bezieht sich die Karte auf den mittleren Wasserstand.

Die tatsächliche Wassertiefe ergibt sich so:

Wassertiefe = Kartentiefe + Höhe der Gezeit

Die Höhe der Gezeit ist der Wasserstand über Seekartennull zu diesem Zeitpunkt. Bei Hoch- und Niedrigwasser steht sie in der Gezeitentafel, dazwischen hilft die Zwölftelregel. Unterstrichene Zahlen in der Karte sind Flächen, die **trockenfallen**. Sie werden abgezogen.

[Skizze]

## Kartenarten und Maßstab
- **Großmaßstab** (z. B. 1:10.000): Viel Detail, kleiner Ausschnitt. Für Einfahrten und Häfen.
- **Mittelmaßstab** (z. B. 1:50.000): Küstennahe Fahrt und Passagen.
- **Kleinmaßstab** (z. B. 1:500.000): Überblick, Planung, nicht zum Navigieren nahe der Küste.

Der Maßstab steht im Kartenrand. Je größer die Zahl im Nenner, desto kleiner der Maßstab und desto weniger Detail.

## Koordinaten lesen
Die Seekarte hat einen Rahmen mit Breite (Nord-Süd) und Länge (Ost-West). Angaben erfolgen in Grad, Minuten und Dezimalminuten, zum Beispiel 53° 45,50' N. Eine Minute entspricht einer Seemeile in Nord-Süd-Richtung. Am **seitlichen** Kartenrand lässt sich die Entfernung deshalb direkt abgreifen, nie am oberen oder unteren.

## Symbole
- **Zahlen** sind Tiefen in Metern, kleine tiefgestellte Ziffern sind Dezimeter.
- **Tiefenlinien** trennen Flachwasser von tieferem Wasser. Die Linien tragen oft Tiefenwerte, zum Beispiel 2, 5, 10 Meter.
- **Tonnen, Leuchttürme, Wracks und Untiefen** haben festgelegte Symbole. Erklärt sind sie in der Karte 1 (INT 1) des BSH.
- **Magentafarbene Linien** begrenzen Gebiete mit besonderen Regeln, zum Beispiel Verkehrstrennung, Schießgebiete oder Windparks.

## Kartenarbeit mit Parallellineal
Um einen Kurs zu messen, legt man das Lineal vom Startpunkt zum Ziel, verschiebt es parallel bis zur Kompassrose und liest den Kurs ab. Die Distanz misst man auf dem Breitenrand, weil dort eine Minute gleich einer Seemeile ist.

## Aktualität
- Die Karten werden regelmäßig korrigiert. Die **Nachrichten für Seefahrer (NfS)** informieren über Änderungen an Tonnen, Tiefen und Gefahren.
- Eine alte Karte kann eine Untiefe nicht mehr zeigen, die sich verlagert hat. Sandbänke wandern im Watt und an Einfahrten.
- Die Kartennummer und der Ausgabestand stehen am Kartenrand. Vor dem Törn prüfen, ob die Karte aktuell ist.

## Praktische Fragen beim Lesen
1. Wo bin ich? Welche Tonne, welches Leuchtfeuer sehe ich?
2. Wie tief ist es hier? Welche Höhe der Gezeit gilt zur geplanten Zeit?
3. Wo liegt die nächste Gefahr? Welche Seite muss ich frei lassen?

> Merksatz: Kartentiefe plus Höhe der Gezeit ergibt die Wassertiefe. Trockenfallende Höhen werden abgezogen.
`,
    quiz: {
      q: "Worauf beziehen sich die Tiefenangaben auf einer Seekarte?",
      options: ["Auf den aktuellen Wasserstand", "Auf das Seekartennull", "Auf die Wasseroberfläche bei Flut"],
      answer: 1,
      why: "Tiefen beziehen sich auf das Seekartennull. Die Höhe der Gezeit kommt dazu."
    }
  },

  {
    id: "n14", module: "m4", title: "Seezeichen und Tonnenregeln (Region A)", minutes: 5,
    body: `
Tonnen sagen dir zwei Dinge: Wo verläuft das Fahrwasser, und wo liegt eine Gefahr? Europa gehört zur **IALA-Region A**. In Amerika, Japan, Korea und auf den Philippinen gilt Region B, dort sind Rot und Grün vertauscht.

## Lateralzeichen: die Ränder des Fahrwassers
Die Farben gelten für die Fahrt **von See kommend**:
- **Rot, stumpf, gerade Nummern:** an Backbord lassen, also links.
- **Grün, spitz, ungerade Nummern:** an Steuerbord lassen, also rechts.

**Auslaufend ist es umgekehrt.** Fahrt ihr aus Stellendam oder Borkum hinaus, liegt Grün links und Rot rechts. In Durchfahrten ohne klare Seeseite, etwa im Fehmarnsund, legt die Karte mit einem Pfeil fest, was als einlaufend gilt.

[Skizze]

## Kardinalzeichen: wo die Gefahr liegt
Gelb-schwarze Tonnen stehen neben einer Gefahr. Der Name sagt, auf welcher Seite der **Tonne** das sichere Wasser liegt. An der **Nordtonne** fährst du also nördlich vorbei, die Gefahr liegt südlich von ihr.
- **Nord:** beide Kegel nach oben. Licht: funkelt dauernd.
- **Ost:** Kegel zeigen auseinander. Licht: 3 Blitze.
- **Süd:** beide Kegel nach unten. Licht: 6 Blitze und ein langer.
- **West:** Kegel zeigen zueinander. Licht: 9 Blitze.

Die Blitze folgen der Uhr: 3, 6 und 9 Uhr für Ost, Süd und West.

[Skizze 2]

Ein Beispiel von eurer Route: Die Tonne MV vor der Maasmündung ist eine Westtonne mit 9 Blitzen. Dort beginnt die Querungsroute.

## Weitere Zeichen
- **Einzelgefahr:** Schwarz-rot-schwarz mit zwei schwarzen Bällen. Sie liegt direkt auf einer kleinen Gefahr. Ringsum ist Wasser, aber Abstand halten.
- **Mitte des Fahrwassers:** Rot-weiß senkrecht gestreift mit rotem Ball. Oft die erste Tonne der Ansteuerung.
- **Sonderzeichen:** Gelb. Sie begrenzen Gebiete wie Reeden, Kabel oder Schießgebiete. Auch Rinnen für Sportboote können gelb betonnt sein.

## Leuchtfeuer
Jedes Feuer hat eine **Kennung** aus Farbe, Rhythmus und Wiederkehr. Bei Dämmerung nie nach Gefühl zuordnen, sondern die Sekunden zählen und mit der Karte vergleichen.

## Wenn Tonne und Karte nicht zusammenpassen
Vor Seegatten und im Watt werden Tonnen verlegt, wenn der Sand wandert. Dann ist oft die Karte veraltet. Nach Stürmen kann dagegen die Tonne vertrieben sein. In beiden Fällen gilt: Fahrt verringern, Echolot beobachten und aktuelle Bekanntmachungen prüfen.

> Merksatz: Von See kommend Rot links, Grün rechts. Die Nordtonne wird nördlich passiert, die Südtonne südlich.
`,
    quiz: {
      q: "Vor euch liegt eine Nordtonne. Was gilt?",
      options: ["Die Gefahr liegt nördlich, ihr fahrt südlich vorbei", "Das sichere Wasser liegt nördlich, ihr fahrt nördlich vorbei", "Die Seite ist egal, solange ihr Abstand haltet"],
      answer: 1,
      why: "Der Name nennt die sichere Seite. An der Nordtonne fährt man nördlich vorbei, die Gefahr liegt südlich von ihr."
    }
  },

  {
    id: "n15", module: "m4", title: "Kompass, Missweisung und Kurs über Grund", minutes: 5,
    body: `
Der Kompass zeigt Richtung. Aber die Richtung, in die das Boot fährt, und die Richtung, die der Kompass anzeigt, sind nicht dasselbe. Dazwischen liegen mehrere Korrekturen, die du kennen solltest.

## Drei Begriffe, die du auseinanderhalten musst
- **Kompasskurs (KK):** Der Kurs, den der Kompass anzeigt.
- **Missweisung (Deklination):** Der Unterschied zwischen magnetischem und geografischem Nord. Er steht mit Jahr und jährlicher Änderung in der Kompassrose der Karte. Auf eurer Strecke sind es wenige Grad Ost, nach Osten hin zunehmend.
- **Ablenkung (Deviation):** Störungen durch Eisen, Motor, Elektrik und Elektronik an Bord. Sie hängt vom Boot und vom gesteuerten Kurs ab. Ein Handy oder Lautsprecher neben dem Kompass reicht für einen groben Fehler.

## Vom Kompass zum Kurs über Grund
Der **Kurs über Grund** (KüG) ist der tatsächliche Weg. Du kommst in Schritten dorthin:
1. Kompasskurs plus Ablenkung plus Missweisung ergibt den rechtweisenden Kurs. Ost zählt plus, West minus.
2. Dazu kommt die **Abdrift** durch den Wind. Das ergibt den Kurs durchs Wasser.
3. Dazu kommt der **Strom**. Das ergibt den Kurs über Grund.

Beispiel: Kompass 040 Grad, Ablenkung 2 Grad West, Missweisung 3 Grad Ost. Rechtweisend sind das 040 - 2 + 3 = 041 Grad.

## Praxis: Vorhalt setzen
Wind und Strom versetzen das Boot. Gegenmaßnahme ist der **Vorhalt**: Man setzt den Kurs bewusst etwas gegen den Versatz, damit das Boot am Ziel ankommt. Ob der Vorhalt stimmt, siehst du ohne Rechnung: Die Tonne muss vor dem Hintergrund **stehen bleiben**. Wandert sie aus, wirst du versetzt. Am Plotter vergleichst du Kurs über Grund (COG) mit der Peilung zum Ziel.

[Skizze]

## Peilung zur Positionsbestimmung
Mit dem Peilkompass peilst du einen Leuchtturm oder eine andere feste Landmarke. Tonnen sind weniger geeignet, weil sie schwojen oder vertrieben sein können. Der Peilwinkel liefert eine Linie, auf der das Boot liegt. Mit zwei Peilungen auf verschiedene Objekte ergibt sich ein Schnittpunkt: die **Kreuzpeilung**. Die Position ist dann ziemlich genau bestimmt.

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
2. **Tagesetappen:** Angenehm sind 30 bis 50 Seemeilen. Die zwei Etappen mit rund 75 Seemeilen sind Ausnahmetage. Als Planwert sind 5 Knoten für ein Boot dieser Größe vernünftig.
3. **Zeit berechnen:** Distanz geteilt durch Geschwindigkeit ergibt die Fahrzeit. 50 Seemeilen bei 5 Knoten sind 10 Stunden.
4. **Hafenstopps und Tidenfenster:** Für jede Engstelle festlegen, wann sie erreicht werden soll.
5. **Ausweichhäfen:** Für jede Etappe notieren, und zwar mit der Frage, ob sie bei diesem Wind und Wasserstand **überhaupt anlaufbar** sind. Seegatten sind bei auflandigem Starkwind keine Ausweichhäfen. Was tust du, wenn der Wind dreht, eine Crew-Person krank wird oder der Motor ausfällt?

## Eure langen Tage
Borkum bis Helgoland sind 76 sm. Bei 5 Knoten dauert das gut 15 Stunden. Ende März habt ihr rund 12,5 Stunden zwischen Sonnenauf- und -untergang. Am 28. März geht die Sonne bei Borkum etwa um 7:20 Uhr auf und um 20:00 Uhr unter (Sommerzeit).

Daraus folgt: vor Sonnenaufgang los oder nach Sonnenuntergang ankommen. Besser ist meist der **dunkle Start**, denn den Hafen, den ihr verlasst, kennt ihr schon. Schafft ihr 6 Knoten, etwa mit Motor und Strom, sind es noch knapp 13 Stunden.

[Skizze]

Legt deshalb einen **Umkehrpunkt** fest: Wenn wir um diese Uhrzeit nicht dort sind, drehen wir um oder laufen den Ausweichhafen an.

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
Wind und Wetter halten dich auf. Plane mindestens einen Puffertag ein. Eine Etappe, die nicht stattfindet, ist kein Fehler, sondern gute Planung. Vor jedem Ablegen den Plan mit der aktuellen Vorhersage abgleichen.

## Entscheidungen
Lege vorab fest, wann ihr umplant: Ab welcher Windstärke und Welle laufen wir nicht aus? Ab wann nehmen wir den Ausweichhafen? Diese Regeln entscheiden sich leichter, wenn man nicht unter Druck ist.

> Merksatz: Plan A ist gut. Plan B, der nächste Hafen, muss jederzeit abrufbar sein. Ein Puffertag ist keine Verschwendung.
`,
    quiz: {
      q: "Borkum bis Helgoland sind 76 sm. Ihr rechnet mit 5 Knoten. Was folgt daraus Ende März?",
      options: ["Das passt bequem zwischen Frühstück und Kaffee", "Gut 15 Stunden, also länger als der helle Tag", "Etwa 7 Stunden, ein halber Tag"],
      answer: 1,
      why: "76 geteilt durch 5 sind gut 15 Stunden. Hell ist es Ende März nur rund 12,5 Stunden, dazu kommt die Dämmerung."
    }
  },

  {
    id: "n33", module: "m4", title: "Elektronische Navigation: GPS, Plotter, AIS", minutes: 5,
    body: `
Elektronik hat die Navigation verändert. GPS zeigt die Position, der Plotter zeigt die Karte, AIS zeigt andere Schiffe. Die Geräte sind bequem, aber sie können ausfallen, falsch sein oder veraltet. Wer sie richtig nutzt, verlässt sich nicht blind auf sie.

## GPS
Das GPS (Global Positioning System) bestimmt die Position über Satellitensignale. Die Genauigkeit liegt meist im Bereich weniger Meter. Probleme sind:
- **Störungen:** In der Ostsee wird GPS immer wieder gestört. Springt die Position oder passt die Geschwindigkeit nicht, sofort mit Echolot, Kompass und Peilung prüfen.
- **Falsche Bezugsfläche:** Das GPS arbeitet mit dem Datum WGS84. Ältere Seekarten nutzen andere Datumsangaben. Der Unterschied kann über hundert Meter betragen. Die Einstellung des Plotters prüfen.
- **Falsche Zeit:** Manche Geräte zeigen die Zeit in UTC, nicht in Ortszeit. Das wirkt sich auf Tidenangaben aus.

## Plotter
Der Plotter zeigt die elektronische Seekarte. Er kann Route, Tiefe, Position und Tonnen darstellen.
- **Kartenquelle prüfen:** Elektronische Karten sind nur so aktuell wie ihre letzte Aktualisierung. Die Aktualisierung regelmäßig durchführen.
- **Zoom:** Herausgezoomt blendet der Plotter Untiefen und Tonnen aus. Deshalb jede geplante Route einmal **komplett stark vergrößert** abfahren. So fallen auch Stellen wie das Molengat auf.
- **Tiefenanzeige:** Kläre mit dem Skipper, was das Echolot anzeigt: Wasser unter dem Geber, unter dem Kiel oder ab der Oberfläche. Der Unterschied kann bis zu zwei Meter ausmachen.
- **Route:** Eine geplante Route kann der Plotter führen. Die Route ersetzt aber nicht die Sicht auf das Wasser.

## AIS
AIS (Automatic Identification System) sendet Position, Kurs, Geschwindigkeit und Name von Schiffen. Der Empfänger zeigt sie auf dem Plotter.
- **Vorteil:** Schiffe werden früh erkannt, auch wenn sie in der Nacht oder im Nebel nicht gesehen werden.
- **Grenze:** Nicht alle Schiffe senden AIS, zum Beispiel viele Fischerboote und kleinere Sportboote. Fehlende Signale bedeuten nicht, dass kein Schiff da ist.
- **Kollisionswarnung:** Die Geräte berechnen CPA (Closest Point of Approach, kleinster Abstand) und TCPA (Time to CPA, Zeit bis dahin). Ein kleiner CPA bei kurzer Zeit ist eine Warnung.

## Radar
Radar erkennt Objekte durch Reflexion. Große Stahlschiffe reflektieren gut, Kunststoffyachten schlecht. Ein Radarreflektor hilft, garantiert aber nicht, dass ihr gesehen werdet.

## Plausibilitätschecks
- Tiefe am Plotter mit der Karte und dem Lot vergleichen.
- Kurs am GPS mit dem Kompass prüfen.
- Position mit einer Landmarke oder passierten Tonne kontrollieren.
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
  },

  {
    id: "n37", module: "m4", title: "Vom Grevelingen auf die Nordsee: Schleusen und Maasmündung", minutes: 5,
    body: `
Die ersten beiden Etappen sehen auf der Karte einfach aus und verlangen trotzdem viel: vier Schleusen, eine Brücke, einen flachen Ausgang und die Zufahrt zum größten Hafen Europas.

## Etappe 1: der Weg durch das Delta
1. **Grevelingensluis bei Bruinisse:** Ausgang aus dem Grevelingen. Dahinter liegt kurz Tidengewässer mit Strom.
2. **Krammersluizen:** In das Volkerak. Hier gibt es eigene Kammern für Sportboote.
3. **Volkeraksluizen bei Willemstad:** Viel Berufsschifffahrt, eigene Jachtschleuse.
4. **Haringvlietbrug:** Mit stehendem Mast muss die Klappe öffnen. Sie öffnet nur zu festen Zeiten. Ob sie bei viel Wind bedient wird, vorher erfragen.
5. **Goereese Sluis in Stellendam:** Das Tor zur Nordsee. Der Wegpunkt eurer Route liegt noch auf der Binnenseite.

[Skizze]

Jede Station hat Betriebszeiten, und im März gelten oft kürzere als im Sommer. Rechnet je Schleuse mit 30 bis 60 Minuten. Der erste Tag wird dadurch länger, als 40 sm vermuten lassen. Mehrere Schleusen werden in diesen Jahren saniert, deshalb Sperrungen kurz vorher prüfen.

## So läuft eine Schleusung zu zweit
- Fender auf beide Seiten, je eine Leine vorn und hinten, beide lang genug.
- Hinter der Berufsschifffahrt einlaufen. Deren Schraubenwasser ist kräftig, also zügig festmachen.
- Leine um den Poller legen und **in der Hand behalten**, nie festbelegen. Das Wasser steigt oder fällt.
- Motor in der Kammer nach Anweisung, Weste anziehen.

## Etappe 2: Ausgang Slijkgat
Vor Stellendam führt das betonnte **Slijkgat** durch flaches, wanderndes Gebiet. Bei kräftigem auflandigem Wind und ablaufendem Wasser steht dort grobe, brechende See. Dann bleibt ihr drinnen.

## Die Maasmündung queren
Hier laufen sehr große Schiffe in den Hafen Rotterdam. Sie können in der tiefen Rinne nicht ausweichen. Für kleine Boote gibt es eine empfohlene Querungsroute, und eure Wegpunkte liegen genau darauf:
- Von Süden kommend an der **Tonne MV** auf **UKW-Kanal 3** melden: Bootsname, Position zur Tonne, Fahrtrichtung.
- Kanal 3 während der ganzen Querung mithören.
- Den kurzen, geraden Weg bis zur **Tonne MN1** im Norden fahren.
- Motor läuft oder ist sofort startklar. In der Rinne nicht kreuzen.
- Deutlich Abstand halten und im Zweifel **hinter** einem Schiff durchfahren.

Ein Satz auf Englisch genügt: "Sector Maasmond, this is sailing yacht NAME, at buoy MV, crossing northbound."

> Merksatz: Im Delta bestimmen Betriebszeiten den Tag. An der Maas gilt: melden auf Kanal 3, gerade queren, Motor bereit.
`,
    links: [
      { t: "Hafen Rotterdam: empfohlene Querungsroute (PDF, deutsch)", u: "https://www.portofrotterdam.com/sites/default/files/2021-06/empfohlene-querungsroute-fur-kleine-wasserfahrzeuge.pdf.pdf" },
      { t: "Rijkswaterstaat: aktuelle Sperrungen und Betriebszeiten", u: "https://vaarweginformatie.nl/" }
    ],
    quiz: {
      q: "Ihr kommt von Süden an die Maasmündung. Was tut ihr an der Tonne MV?",
      options: ["Auf Kanal 3 melden und dann auf geradem Weg queren", "Auf Kanal 16 einen Notruf absetzen", "Vor der Rinne aufkreuzen, bis alle Schiffe vorbei sind"],
      answer: 0,
      why: "Der Hafen Rotterdam bittet kleine Boote um Meldung auf Kanal 3. Danach wird zügig und geradlinig gequert."
    }
  }

);
