// Modul 3: Gezeiten und Strom
window.NUGGETS.push(

  {
    id: "n09", module: "m3", title: "Ebbe, Flut und Springtide", minutes: 5,
    body: `
Von Stellendam bis Brunsbüttel bestimmen die Gezeiten, wann ihr losfahrt. Sie entscheiden, wie tief das Wasser ist und wohin der Strom euch schiebt. Im Grevelingen, im Kanal und in der Ostsee spielen sie dagegen kaum eine Rolle.

[Skizze]

## Ursache
Mond und Sonne ziehen die Wassermassen der Erde an. Die wichtigste Kraft kommt vom Mond, weil er näher ist. Dazu kommt die Fliehkraft der Erde-Mond-Bewegung. Das Ergebnis ist, dass sich der Wasserstand an jedem Ort zweimal täglich hebt und senkt.

Die Gezeiten sind eine Schwingung. In der Nordsee wechseln die Hochwasser (HW) und Niedrigwasser (NW) im Mittel etwa alle sechs Stunden und zwölf Minuten. Genauer gesagt, dauert ein Gezeitenzyklus rund 12 Stunden und 25 Minuten.

## Begriffe
- **Hochwasser (HW)** und **Niedrigwasser (NW)**: Die Extrempunkte des Wasserstands.
- **Tidenhub:** Der Höhenunterschied zwischen HW und NW. Er ist an verschiedenen Orten sehr unterschiedlich. In Cuxhaven sind es rund 3 Meter, in Den Helder etwa 1,4 Meter, in der westlichen Ostsee nur wenige Zentimeter.
- **Springtide:** Bei Neu- und Vollmond. Sonne und Mond ziehen in die gleiche Richtung, der Tidenhub ist am größten, der Strom am stärksten.
- **Nipptide:** Bei Halbmond. Sonne und Mond stehen im rechten Winkel, der Tidenhub ist kleiner, der Strom schwächer.
- **Mittelwasser:** Der mittlere Wasserstand zwischen HW und NW.

## Zeitlicher Ablauf
- Das Hochwasser verschiebt sich täglich um rund 50 Minuten nach hinten. Heute HW um 10:00 Uhr heißt morgen etwa 10:50 Uhr.
- Springtiden treten meist ein bis zwei Tage nach Neu- und Vollmond auf. Zwischen zwei Springtiden liegen etwa 14 bis 15 Tage.
- **Für euren Zeitraum:** Vollmond ist am 22. März 2027, Halbmond am 30. März. Um den 24. März ist also Springzeit mit viel Strom, um den 1. April Nippzeit mit weniger.
- Die Gezeitenwelle läuft von der offenen Nordsee ins Wattenmeer und in die Flussmündungen. Dort kommt das Hochwasser später an als an der Küste.

## Der Einfluss von Wetter
Gezeiten sind eine Vorhersage. Luftdruck und Wind verändern den Wasserstand:
- **Hoher Luftdruck** senkt den Wasserstand, **niedriger Luftdruck** hebt ihn. Als Faustregel gilt rund ein Zentimeter je Hektopascal.
- **Starker Wind** kann Wasser in die Nordsee drücken oder aus ihr heraus. Dieses Phänomen heißt Windstau. Bei auflandigem Wind steigt das Wasser an der Küste, bei ablandigem fällt es.
- Der Einfluss kann einen Meter oder mehr betragen, in Extremfällen mehr. Deshalb die Gezeitentafel nie allein glauben, sondern die aktuelle Wetterlage einbeziehen.

## Was du praktisch brauchst
- Die **verfügbare Wassertiefe** ändert sich mit der Gezeit. In Watt- und Hafeneinfahrten zählt jeder Dezimeter.
- Die Frage an jede Engstelle: Wie hoch steht das Wasser, wie stark ist der Strom, und wie lange bleibt die Tiefe ausreichend?
- Die Zeitumstellung: In der Nacht zum 28. März 2027 beginnt die Sommerzeit. Steht eine Tafel in MEZ, musst du ab dann eine Stunde addieren.

## Begriffe für die Praxis
- **Seekartennull (SKN):** Die Bezugsfläche für Tiefen in der Seekarte, ungefähr der niedrigste Wasserstand, den die Gezeiten allein erzeugen.
- **Höhe der Gezeit:** Wie hoch das Wasser gerade über dem Seekartennull steht. Diese Zahl addierst du zur Kartentiefe.
- **Achtung Pegel:** Ein deutscher Pegel zählt ab Pegelnull, und das liegt meist **rund 5 Meter unter Normalhöhennull**. Ein Pegelstand von 650 cm heißt also nicht 6,50 m über Seekartennull. Pegelstände nie direkt zur Kartentiefe addieren.
- **Stromtafel:** Tabelle, die Strömungsrichtung und -geschwindigkeit zu bestimmten Stunden angibt.

> Merksatz: Die Gezeit entscheidet, wie viel Wasser du hast und in welche Richtung der Strom läuft. Das Hochwasser kommt jeden Tag ungefähr 50 Minuten später.
`,
    quiz: {
      q: "Was ist eine Springtide?",
      options: ["Niedriger Tidenhub bei Halbmond", "Großer Tidenhub bei Neu- oder Vollmond", "Eine Sturmflut"],
      answer: 1,
      why: "Springtiden treten bei Neu- und Vollmond auf. Sie haben den größten Tidenhub und die stärkste Strömung."
    }
  },

  {
    id: "n10", module: "m3", title: "Die Zwölftelregel", minutes: 5,
    body: `
Die Zwölftelregel ist eine Faustregel, mit der man grob berechnen kann, wie hoch das Wasser zu einer bestimmten Zeit nach Niedrigwasser steht. Sie ersetzt keine Gezeitentafel, hilft aber, Werte zwischen den Tabellenzeilen einzuordnen.

## Idee
Zwischen Niedrig- und Hochwasser steigt das Wasser nicht gleichmäßig. Es steigt zu Beginn langsam, dann in der Mitte am schnellsten, und am Ende wieder langsam. Die Gezeit folgt grob einer Sinuskurve. Die Zwölftelregel bildet diesen Verlauf mit einfachen Brüchen nach.

[Skizze]

## Die Aufteilung
Der Tidenhub wird auf sechs Stunden verteilt:
- 1. Stunde nach NW: 1/12 des Tidenhubs
- 2. Stunde: 2/12
- 3. Stunde: 3/12
- 4. Stunde: 3/12
- 5. Stunde: 2/12
- 6. Stunde: 1/12

Zusammen ergibt das 12/12, also den ganzen Tidenhub. Die Regel gilt genauso rückwärts vom Hochwasser zum Niedrigwasser.

## Beispiel
Ein Tidenhub von 3,0 m. Ein Zwölftel sind also 0,25 m.
- Zwei Stunden nach NW: Die ersten zwei Stunden zusammen sind 1/12 + 2/12 = 3/12, das sind 0,75 m über NW.
- Vier Stunden nach NW: 1/12 + 2/12 + 3/12 + 3/12 = 9/12, das sind 2,25 m über NW.

Die Stunden 3 und 4 bringen also mit je 0,75 m die meiste Steigerung.

## Wie du sie anwendest
1. HW und NW für den Ort aus der Gezeitentafel holen.
2. Tidenhub berechnen: HW-Höhe minus NW-Höhe.
3. Die Stunden seit NW zählen, nicht die Uhrzeit.
4. Den passenden Bruchteil anwenden, zum NW-Wert addieren.

## Grenzen der Regel
- Die Zwölftelregel ist eine Näherung für gleichmäßige Gezeiten. In Watt- und Flussmündungsgebieten weicht der Verlauf davon ab, besonders wenn der Wind den Wasserstand verändert.
- Die Gezeitentafel gibt exakte Werte für den konkreten Ort. Die Regel ist nur für Überschläge, zum Beispiel unterwegs oder für eine erste Einschätzung.
- Bei Entscheidungen über Engstellen zählen Tafel, Wetterlage und Echolot, nicht die Faustregel.

## Merkhilfe
Die Mitte ist die steilste Stelle. Die ersten und letzten Zwölftel sind klein. Das prägt den Eindruck, wie schnell das Wasser steigt.

> Merksatz: Nicht linear rechnen. Am Anfang und am Ende steigt oder fällt das Wasser langsamer, in der Mitte am schnellsten.
`,
    quiz: {
      q: "Tidenhub 4 m. Wie hoch steht das Wasser ungefähr eine Stunde nach Niedrigwasser?",
      options: ["Ca. 1 m", "Ca. 0,33 m", "Ca. 0,5 m"],
      answer: 1,
      why: "Die erste Stunde nach NW bringt 1/12 des Tidenhubs: 4 m / 12 ≈ 0,33 m."
    }
  },

  {
    id: "n11", module: "m3", title: "Tidenstrom und Stromkenterung", minutes: 5,
    body: `
Die Gezeit verursacht nicht nur Wasserstandsänderungen, sondern auch Strömung. Ein Boot, das 5 Knoten läuft, kommt gegen 3 Knoten Strom kaum voran. Mit dem Strom ist es viermal so schnell.

## Flut- und Ebbstrom
- **Flutstrom** läuft auflaufend, also ins Watt oder zur Küste hin.
- **Ebbstrom** läuft ablaufend, also zurück in die See.

Vor der Küste heißt das: Der Flutstrom setzt an Holland entlang nach **Norden**, vor den Watteninseln nach **Osten** und in der Elbe **stromauf**. Auf eurer Reise läuft also fast überall die Flut mit und die Ebbe gegenan. Das hilft, wenn ihr passend startet. **Ausnahme:** Aus den Seegatten und der Ems hinaus nach See hilft der Ebbstrom.

## Die Rechnung
Fahrt durchs Wasser (FdW) plus oder minus Strom ergibt Fahrt über Grund (FüG). Bei 5 Knoten Fahrt und 2 Knoten Strom sind es entweder 7 oder 3 Knoten. Für 14 sm brauchst du dann 2 Stunden oder fast 5.

## Stromkenterung
Die Stromrichtung wechselt bei der **Stromkenterung**. **Sie fällt nicht automatisch mit Hoch- oder Niedrigwasser zusammen.** Vor der holländischen Küste kann der Strom Stunden versetzt kentern. Auch in der Elbe läuft er nach Niedrigwasser noch eine Weile ab. Die richtige Zeit steht im Stromatlas. Die Kenterung selbst ist ruhig: Der Strom wird schwächer, steht kurz still und läuft in die andere Richtung.

Etwa drei Stunden nach der Kenterung läuft der Strom am stärksten.

## Strom gegen Wind
Läuft der Strom gegen den Wind, entstehen steile, kurze Wellen, die auch bei moderatem Wind unangenehm werden. Die Welle ist steiler, weil der Strom die Wellenlänge verkürzt, und das Boot wird gebremst und gestoßen. Gemeint ist die Richtung: Der Wind weht dorthin, wo der Strom herkommt. Kommen dagegen Wind und Strom beide von vorn, ist es langsam, aber die Welle bleibt flacher.

Strom gegen Wind ist in der Elbmündung, vor den Seegatten und im Marsdiep gefährlich. Der klassische Fall ist kräftiger Westwind gegen den Ebbstrom der Elbe. Dann nicht einlaufen.

## Stromatlas
Ein **Stromatlas** zeigt Richtung und Geschwindigkeit des Stroms, meist in Pfeilen mit Knotenangaben, getrennt für Springtide und Nipptide und für jede Stunde vor und nach HW eines **Bezugsorts**. Dieser Ort steht auf jeder Seite, zum Beispiel Helgoland. Die Werte sind Richtwerte und gelten für bestimmte Stunden.

## Praktische Planung
1. Den Tidenstrom an jeder Engstelle für die geplante Stunde prüfen.
2. Die Eigengeschwindigkeit und den Strom zusammenrechnen, um die Fahrt über Grund zu ermitteln.
3. Wenn der Strom gegen dich läuft: warten, bis er kentert, oder einen Hafen wählen.
4. Im Zweifel mehr Zeit einplanen als gedacht. Strom und Wind verschieben Pläne schnell.

## Auf eurer Strecke
Besonders zählt der Strom im Schulpengat und Marsdiep, in der Zufahrt nach Vlieland, in der Ems und von der Elbmündung bis Brunsbüttel. Für die Elbe gilt: bei Niedrigwasser an der Mündung sein und mit der Flut hinauf.

> Merksatz: Strom gegen Wind macht steile Wellen. Plane die Engstelle so, dass der Strom mit dir läuft oder im Stillstand ist.
`,
    quiz: {
      q: "Kräftiger Westwind, und aus der Elbe läuft der Ebbstrom nach Westen hinaus. Was erwartet euch in der Mündung?",
      options: ["Ruhiges Wasser, weil sich Wind und Strom aufheben", "Steile, kurze Wellen, denn Strom und Wind laufen gegeneinander", "Nur etwas mehr Fahrt"],
      answer: 1,
      why: "Der Wind weht nach Osten, der Strom läuft nach Westen. Das türmt die Wellen auf. Besser mit der Flut einlaufen oder abwarten."
    }
  },

  {
    id: "n12", module: "m3", title: "Tidenfenster: wann du wo durch musst", minutes: 5,
    body: `
Manche Stellen sind nur bei bestimmtem Wasserstand und Strom gut befahrbar. Den passenden Zeitraum nennt man **Tidenfenster**. Wer es trifft, hat eine ruhige Passage. Wer es verpasst, wartet besser.

## Die Mindesttiefe berechnen
Die einfachste Rechnung lautet:

Nötige Höhe der Gezeit = Tiefgang + Sicherheit - Kartentiefe

Die Sicherheit ist das Wasser, das unter dem Kiel bleiben soll. In ruhigem Wasser sind 0,5 Meter ein guter Mindestwert. Bei Seegang kommt mindestens die **halbe Wellenhöhe** dazu, weil das Boot im Wellental absackt.

Beispiel: Tiefgang 1,8 m plus Sicherheit 0,5 m sind 2,3 m. Die Karte zeigt 1,5 m. Die Höhe der Gezeit muss also mindestens 0,8 m betragen.

[Skizze]

## Vorgehen
1. Die Tagesetappe in Abschnitte zerlegen.
2. Für jede Engstelle HW- und NW-Zeiten nachschlagen und die Zwölftelregel oder die Gezeitentafel nutzen.
3. Ausrechnen, ab wann und bis wann die nötige Höhe der Gezeit erreicht ist.
4. Die Abfahrt so legen, dass die Engstelle mit dem Strom oder bei Stromruhe erreicht wird.
5. Puffer einplanen. Wetter und Wind verschieben Pläne oft um Stunden.

## Typische Tidenfenster
- **Einfahrten in Häfen:** Manche kleinen Häfen sind nur um Hochwasser herum erreichbar. Die Karte zeigt die Kartentiefe, die Tafel die Höhe der Gezeit.
- **Wattfahrwasser:** Bei Niedrigwasser fällt das Fahrwasser stellenweise trocken. Gefahren wird kurz vor Hochwasser. Wer dann aufsetzt, schwimmt mit dem Rest der Flut wieder auf.
- **Flussmündungen wie die Elbe:** Hier zählt der Strom mehr als die Tiefe.
- **Steigendes Wasser bevorzugen:** Flachstellen nie bei fallendem Wasser versuchen.

## Auf eurer Strecke
Zeitkritisch sind das Slijkgat vor Stellendam, das Molengat oder Schulpengat bei Den Helder, die Zufahrt nach Vlieland, die Ems und die Elbe. An den Schleusen kommen Betriebszeiten dazu, im Kanal die Tagfahrzeiten.

## Puffer und Ausweichen
Plane für jede Engstelle einen Zeitpuffer ein, zum Beispiel eine Stunde vor oder nach dem Fenster. Wenn das Fenster knapp wird, muss es eine Alternative geben: einen Hafen, einen Ankerplatz oder das nächste Fenster am Folgetag.

> Merksatz: Engstellen fährt man mit dem Strom, nicht gegen ihn. Und mit ausreichend Wasser unter dem Kiel.
`,
    quiz: {
      q: "Was beschreibt ein Tidenfenster?",
      options: [
        "Die Verkehrsregeln im Kanal",
        "Zeiten, in denen eine Stelle wegen Wasserstand und Strom gut passierbar ist",
        "Ein Zeitsignal auf dem Funk"
      ],
      answer: 1,
      why: "Ein Tidenfenster ist der Zeitraum, in dem Wasserstand und Strom die Passage erlauben."
    }
  },

  {
    id: "n32", module: "m3", title: "Die Gezeitentafel richtig lesen", minutes: 5,
    body: `
Die Gezeitentafel ist das wichtigste Dokument für Tidenplanung. Sie enthält für jeden Tag die Hoch- und Niedrigwasserzeiten sowie die Wasserstände. Wer sie richtig liest, vermeidet die häufigsten Fehler.

## Aufbau einer Tafel
- **Ort:** Jede Tafel gilt für einen Bezugsort. Für andere Orte gibt es Korrekturen, sogenannte Gezeitenunterschiede.
- **Datum und Wochentag:** Jeder Tag hat eigene Werte.
- **Zeiten:** HW und NW mit Uhrzeit, oft durchgehend in MEZ, also ohne Sommerzeit. Die Zeitzone steht auf jeder Seite. Beim Wechsel zwischen niederländischen, britischen und deutschen Unterlagen jedes Mal neu prüfen.
- **Höhen:** Meist Meter über Seekartennull. Niederländische Quellen nennen oft Zentimeter über NAP, das ist eine andere Bezugsfläche.
- **Mondphase:** Viele Tafeln zeigen die Mondphase. Sie hilft, Springtiden zu erkennen.

## Die häufigsten Fehler
- **Zeitzone vergessen:** Ab dem 28. März 2027 gilt Sommerzeit. Eine Stunde Fehler kann bedeuten, dass der Strom schon gegenan läuft.
- **Falscher Ort:** Die Werte gelten für den Bezugsort, nicht automatisch für euren Hafen.
- **Vorhersage als Messung:** Die Tafel gibt eine Vorhersage. Wind und Luftdruck verändern den echten Wasserstand.

## Umrechnung für einen Ort
1. Referenz-HW und Referenz-NW aus der Tafel holen.
2. Die Differenzen für den Ort anwenden: Zeit und Höhe werden jeweils korrigiert.
3. Mit diesen Werten den Tidenhub und die Zeiten für den Ort bestimmen.
4. Mit der Zwölftelregel die Zwischenwerte berechnen.

## Abgleich mit der Wirklichkeit
BSH und Rijkswaterstaat veröffentlichen laufend, wie weit das Wasser vom vorausberechneten Wert abweicht. Diese **Abweichung** kannst du direkt verrechnen: 30 cm weniger als vorhergesagt heißt 30 cm weniger unter dem Kiel. Östliche Winde drücken das Wasser in der Deutschen Bucht oft unter die Vorhersage.

## Ein Praxisbeispiel
Die Tafel sagt für den Bezugsort HW um 14:20 Uhr MEZ bei 2,6 m über Seekartennull. Für euren Hafen gilt laut Differenz ein Zeitverzug von 20 Minuten und 0,3 m weniger Höhe. Damit ist HW im Hafen um 14:40 Uhr MEZ bei 2,3 m. Gilt schon Sommerzeit, zeigt deine Uhr dann 15:40 Uhr.

## Vergleich mit Apps
Gezeitenapps sind bequem, aber sie zeigen nicht immer die gleiche Genauigkeit wie die amtlichen Tafeln. Nutze sie als Ergänzung und vergleiche die Werte mit der Tafel.

> Merksatz: Erst die Zeitzone, dann der Ort, dann der Wasserstand. Die Tafel sagt, was erwartet wird. Das Echolot zeigt, was da ist.
`,
    quiz: {
      q: "Die Gezeitentafel gibt eine Hochwasserzeit an. Was musst du vor der Übernahme in den Plan prüfen?",
      options: ["Nichts, die Zeit stimmt immer", "Zeitzone und Bezugsort, für den die Angabe gilt", "Nur die Farbe der Tafel"],
      answer: 1,
      why: "Zeitzone (MEZ oder MESZ) und Bezugsort sind die häufigsten Fehlerquellen. Die Tafel gilt für ihren Bezugsort."
    }
  }

);
