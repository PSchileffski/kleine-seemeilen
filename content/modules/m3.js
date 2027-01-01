// Modul 3: Gezeiten und Strom
window.NUGGETS.push(

  {
    id: "n09", module: "m3", title: "Ebbe, Flut und Springtide", minutes: 5,
    body: `
Die Gezeiten sind auf eurer Strecke der wichtigste Faktor für Planung und Sicherheit. Im Wattenmeer, in der Elbmündung und in den Engstellen rund um die Niederlande bestimmen sie, ob du hindurchkommst, wie stark der Strom ist und wie tief das Wasser steht.

## Ursache
Mond und Sonne ziehen die Wassermassen der Erde an. Die wichtigste Kraft kommt vom Mond, weil er näher ist. Dazu kommt die Fliehkraft der Erde-Mond-Bewegung. Das Ergebnis ist, dass sich der Wasserstand an jedem Ort zweimal täglich hebt und senkt.

Die Gezeiten sind eine Schwingung. In der Nordsee wechseln die Hochwasser (HW) und Niedrigwasser (NW) im Mittel etwa alle sechs Stunden und zwölf Minuten. Genauer gesagt, dauert ein Gezeitenzyklus rund 12 Stunden und 25 Minuten.

## Begriffe
- **Hochwasser (HW)** und **Niedrigwasser (NW)**: Die Extrempunkte des Wasserstands.
- **Tidenhub:** Der Höhenunterschied zwischen HW und NW. Er ist an verschiedenen Orten sehr unterschiedlich. In der Elbmündung sind es mehrere Meter, an manchen Stellen der Ostsee nur wenige Dezimeter.
- **Springtide:** Bei Neu- und Vollmond. Sonne und Mond ziehen in die gleiche Richtung, der Tidenhub ist am größten, der Strom am stärksten.
- **Nipptide:** Bei Halbmond. Sonne und Mond stehen im rechten Winkel, der Tidenhub ist kleiner, der Strom schwächer.
- **Mittelwasser:** Der mittlere Wasserstand zwischen HW und NW.

## Zeitlicher Ablauf
- Das Hochwasser verschiebt sich täglich um rund 50 Minuten nach hinten. Heute um 10 Uhr HW bedeutet morgen ungefähr um 11 Uhr.
- Springtiden treten meist ein bis zwei Tage nach Neu- und Vollmond auf. Zwischen zwei Springtiden liegen etwa 14 bis 15 Tage.
- Die Gezeitenwelle läuft von der offenen Nordsee ins Wattenmeer und in die Flussmündungen. Dort kommt das Hochwasser später an als an der Küste.

## Der Einfluss von Wetter
Gezeiten sind eine Vorhersage. Luftdruck und Wind verändern den Wasserstand:
- **Hoher Luftdruck** senkt den Wasserstand, **niedriger Luftdruck** hebt ihn. Als Faustregel gilt rund ein Zentimeter je Hektopascal.
- **Starker Wind** kann Wasser in die Nordsee drücken oder aus ihr heraus. Dieses Phänomen heißt Windstau. Bei auflandigem Wind steigt das Wasser an der Küste, bei ablandigem fällt es.
- Der Einfluss kann einen Meter oder mehr betragen, in Extremfällen mehr. Deshalb die Gezeitentafel nie allein glauben, sondern die aktuelle Wetterlage einbeziehen.

## Was du praktisch brauchst
- HW- und NW-Zeiten für jeden Hafen und jede Engstelle aus der Gezeitentafel. Apps sind eine Ergänzung, keine alleinige Quelle.
- Die **verfügbare Wassertiefe** ändert sich mit der Gezeit. In Watt- und Hafeneinfahrten zählt jeder Dezimeter.
- Die Frage an jede Engstelle: Wie hoch steht das Wasser, wie stark ist der Strom, und wie lange bleibt die Tiefe ausreichend?

## Begriffe für die Praxis
- **Pegel:** Der Wasserstand über einem festgelegten Bezugspunkt, meist dem Seekartennull. Der Pegel wird in Metern angegeben.
- **Seekartennull:** Die Bezugsfläche für Tiefen in der Seekarte, ungefähr der niedrigste Wasserstand.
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
- Bei Entscheidungen über Engstellen zählt die Tafel und der Pegel vor Ort, nicht die Faustregel.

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
Die Gezeit verursacht nicht nur Wasserstandsänderungen, sondern auch Strömung. Dieser Tidenstrom ist auf eurer Strecke oft stärker als der Wind und entscheidet, wie schnell das Boot über Grund fährt.

## Flut- und Ebbstrom
- **Flutstrom** läuft auflaufend, also ins Watt oder zur Küste hin.
- **Ebbstrom** läuft ablaufend, also zurück in die See.

Die Strömung ist nicht nur ein Gefühl. Sie verschiebt das Boot seitlich und in Längsrichtung. Ein Boot, das 6 Knoten Eigengeschwindigkeit fährt, kann bei 2 Knoten Gegenstrom nur noch 4 Knoten über Grund machen. Bei 2 Knoten Mitstrom sind es 8 Knoten.

## Stromkenterung
Die Stromrichtung wechselt bei der **Stromkenterung**. In offener See kentert der Strom meist nahe Hoch- und Niedrigwasser. In Flussmündungen und Wattrinnen ist der Zeitpunkt oft verschoben. Die Kenterung selbst ist ruhig: Der Strom wird schwächer, steht kurz still und läuft in die andere Richtung.

Zwischen Kenterung und maximaler Geschwindigkeit liegen ungefähr zwei bis drei Stunden. Deshalb ist die Stromstärke an jeder Engstelle eine Funktion der Zeit.

## Strom gegen Wind
Läuft der Strom gegen den Wind, entstehen steile, kurze Wellen, die auch bei moderatem Wind unangenehm werden. Die Welle ist steiler, weil der Strom die Wellenlänge verkürzt, und das Boot wird gebremst und gestoßen. Die Kombination Strom gegen Wind kann auf der Elbe und im Marsdiep bei Starkwind gefährlich werden.

## Stromatlas
Ein **Stromatlas** zeigt Richtung und Geschwindigkeit des Stroms, meist in Pfeilen mit Knotenangaben, getrennt für Springtide und Nipptide und für verschiedene Stunden vor und nach HW. Die Werte sind Richtwerte und gelten für bestimmte Stunden.

## Praktische Planung
1. Den Tidenstrom an jeder Engstelle für die geplante Stunde prüfen.
2. Die Eigengeschwindigkeit und den Strom zusammenrechnen, um die Fahrt über Grund zu ermitteln.
3. Wenn der Strom gegen dich läuft: warten, bis er kentert, oder einen Hafen wählen.
4. Im Zweifel mehr Zeit einplanen als gedacht. Strom und Wind verschieben Pläne schnell.

## Route
Die Elbmündung (Ebbstrom stromab), die Hafeneinfahrt Den Helder am Marsdiep (kräftige Strömung), das Umfeld von Helgoland und die Kanaleinfahrten sind die wichtigsten Stellen. Plane diese Abschnitte mit Strom in deine Richtung oder warte auf die Kenterung.

> Merksatz: Gegenstrom und Gegenwind zusammen sind gefährlich. Plane die Engstelle so, dass der Strom mit dir läuft oder im Stillstand ist.
`,
    quiz: {
      q: "Du näherst dich der Elbe, starker Strom und Wind kommen dir entgegen. Was ist die bessere Planung?",
      options: [
        "Trotzdem zügig durchfahren",
        "Die Engstelle zur Stromkenterung oder mit dem Strom anfahren",
        "Nachts durchfahren, da ist der Strom schwächer"
      ],
      answer: 1,
      why: "Zu Kenterung oder mit dem Strom fahren, dann kommen Welle und Gegenstrom nicht zusammen. Nachts gibt es keine Stromberuhigung."
    }
  },

  {
    id: "n12", module: "m3", title: "Tidenfenster: wann du wo durch musst", minutes: 5,
    body: `
Manche Stellen sind nur bei bestimmtem Wasserstand und Strom gut befahrbar. Den passenden Zeitraum nennt man **Tidenfenster**. Ein sauber geplantes Tidenfenster ist der wichtigste Unterschied zwischen einer ruhigen und einer gefährlichen Passage.

## Die Mindesttiefe berechnen
Die einfachste Rechnung lautet:

Benötigtes Wasser = Tiefgang des Bootes + Unterkielsicherheit

Die Unterkielsicherheit ist der Sicherheitsabstand zwischen Kiel und Grund. In Wattfahrwasser und Einfahrten sollte sie großzügig sein, etwa 0,5 bis 1 Meter. Dann rechnet man, zu welcher Zeit der Wasserstand über der Engstelle mindestens so hoch ist.

Beispiel: Tiefgang 1,8 m, Sicherheit 0,5 m, also werden 2,3 m Wasser gebraucht. An der Engstelle liegt die Karte bei 1,5 m unter Seekartennull. Der Pegel muss dann mindestens 0,8 m betragen.

## Vorgehen
1. Die Tagesetappe in Abschnitte zerlegen.
2. Für jede Engstelle HW- und NW-Zeiten nachschlagen und die Zwölftelregel oder die Gezeitentafel nutzen.
3. Die Mindesttiefe in Pegelhöhe umrechnen.
4. Die Abfahrt so legen, dass die Engstelle mit dem Strom oder bei Stromruhe erreicht wird.
5. Puffer einplanen. Wetter und Wind verschieben Pläne oft um Stunden.

## Typische Tidenfenster
- **Einfahrten in Häfen:** Oft nur bei Hochwasser oder um Hochwasser herum möglich. Die Karte zeigt die Tiefe, die Tafel den Pegel.
- **Wattfahrwasser:** Bei Niedrigwasser fällt das Fahrwasser stellenweise trocken. Die Route folgt den Tonnen, aber die Tiefen wechseln.
- **Flussmündungen wie die Elbe:** Hier zählt der Strom mehr als die Tiefe. Die Kenterung bietet das Fenster.

## Route-Bezug
Engstellen eurer Strecke sind das Deltagebiet in den Niederlanden, die Hafen-Etappen IJmuiden und Den Helder, das Seegatt der Vlie, die Elbe sowie die Kanaleinfahrten bei Brunsbüttel und Holtenau. Dort lohnt sich die sorgfältigste Zeitplanung.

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
- **Ort:** Jede Tafel gilt für einen Referenzpegel (Hauptort). Für andere Orte gibt es Korrekturen, sogenannte Differenzen zum Hauptort.
- **Datum und Wochentag:** Jeder Tag hat eigene Werte.
- **Zeiten:** HW und NW mit Uhrzeit, meist in mitteleuropäischer Zeit (MEZ) oder mitteleuropäischer Sommerzeit (MESZ). Prüfe die Zeitzone, bevor du die Zeit in deinen Plan übernimmst.
- **Höhen:** Der Wasserstand in Zentimetern oder Metern über Seekartennull.
- **Mondphase:** Viele Tafeln zeigen die Mondphase. Sie hilft, Springtiden zu erkennen.

## Die häufigsten Fehler
- **Zeitzone vergessen:** Sommerzeit oder Winterzeit wird nicht gleich berücksichtigt. Eine Stunde Verschiebung kann eine Engstelle zu einer ganz anderen Zeit machen.
- **Falscher Ort:** Die Werte gelten für den Referenzpegel, nicht für den Hafen. Die Differenz muss berücksichtigt werden.
- **Vorhersage als Messung:** Die Tafel gibt eine Vorhersage. Der tatsächliche Pegel kann abweichen, besonders bei Wind und Luftdruck.

## Umrechnung für einen Ort
1. Referenz-HW und Referenz-NW aus der Tafel holen.
2. Die Differenzen für den Ort anwenden: Zeit und Höhe werden jeweils korrigiert.
3. Mit diesen Werten den Tidenhub und die Zeiten für den Ort bestimmen.
4. Mit der Zwölftelregel die Zwischenwerte berechnen.

## Der Abgleich mit dem Pegel
Vor Ort gibt es oft einen Pegelanzeiger oder eine Anzeige im Hafen. Vergleiche die gemessene Höhe mit der Vorhersage, besonders bei Wind. Weicht sie stark ab, plane konservativ.

## Ein Praxisbeispiel
Die Tafel sagt für den Referenzpegel HW um 14:20 Uhr bei 2,6 m über Seekartennull. Für euren Hafen gilt laut Differenz ein Zeitverzug von 20 Minuten und 0,3 m weniger Höhe. Damit ist HW im Hafen um 14:40 Uhr bei 2,3 m. Das ist die Zahl, mit der du rechnest.

## Vergleich mit Apps
Gezeitenapps sind bequem, aber sie zeigen nicht immer die gleiche Genauigkeit wie die amtlichen Tafeln. Nutze sie als Ergänzung und vergleiche die Werte mit der Tafel.

> Merksatz: Erst die Zeitzone, dann der Ort, dann der Wasserstand. Die Tafel sagt, was erwartet wird, der Pegel sagt, was tatsächlich ist.
`,
    quiz: {
      q: "Die Gezeitentafel gibt eine Hochwasserzeit an. Was musst du vor der Übernahme in den Plan prüfen?",
      options: ["Nichts, die Zeit stimmt immer", "Zeitzone und Bezugsort, für den die Angabe gilt", "Nur die Farbe der Tafel"],
      answer: 1,
      why: "Zeitzone (MEZ oder MESZ) und Bezugsort sind die häufigsten Fehlerquellen. Die Tafel gilt meist für einen Referenzpegel."
    }
  }

);
