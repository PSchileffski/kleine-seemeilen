// Modul 5: Wetter und Seegang
window.NUGGETS.push(

  {
    id: "n17", module: "m5", title: "Beaufort-Skala und Wetterquellen", minutes: 5,
    body: `
Wind ist die wichtigste Größe für Segler. Die Beaufort-Skala ordnet Windstärken in zwölf Stufen ein und beschreibt, was man an Bord erlebt. Dazu kommen Böen, Richtung und Vorhersagen. Wer die Begriffe kennt, versteht jede Wetterangabe.

## Beaufort-Skala (Richtwerte)
- **Bft 3** (7 bis 10 kn): Schwache Brise. Erste vereinzelte Schaumköpfe, Wellen um einen halben Meter. Angenehm zum Segeln.
- **Bft 4** (11 bis 16 kn): Mäßige Brise. Schaumköpfe werden häufig, Wellen um einen Meter. Gute Segelbedingungen.
- **Bft 5** (17 bis 21 kn): Frische Brise. Überall Schaumköpfe, Wellen um zwei Meter. Erstes Reff.
- **Bft 6** (22 bis 27 kn): Starker Wind. Große Wellen, Kämme brechen, Gischt. Wellen um drei Meter. Für ein Boot dieser Größe zu zweit gegenan kaum sinnvoll.
- **Bft 7** (28 bis 33 kn): Steifer Wind. Die See türmt sich, Schaumstreifen. Wellen um vier Meter. Im Hafen bleiben.
- **Bft 8** (34 bis 40 kn): Stürmischer Wind. Wellen über fünf Meter. Gefährlich.

Die Wellenhöhen gelten für offene See nach längerer Windwirkung. Im flachen Wasser und in den Seegatten sind sie oft niedriger, aber viel steiler und gefährlicher.

## Böen und Mittelwind
Die Vorhersage nennt meist einen Mittelwert und dazu Böen. Böen sind kurze Spitzen über dem Mittel, oft 30 bis 50 Prozent höher. Ein Mittelwind von 18 Knoten mit Böen bis 28 Knoten ist für das Boot ein Bft-6-Erlebnis. Entscheidend für das Reffen sind die Böen, nicht der Mittelwert.

## Richtung und Drehung
Die Windrichtung wird als Herkunftsrichtung angegeben. Nord-Wind kommt von Norden. Ändert sich die Richtung während des Tages, bedeutet das oft einen Wetterwechsel. Dreht er im Uhrzeigersinn, zum Beispiel von Südwest auf West, heißt das im Seewetterbericht **rechtdrehend**. Dreht er gegen den Uhrzeigersinn, heißt es **rückdrehend**. Die Richtung der Drehung hilft beim Einordnen von Fronten.

## Vorhersagebegriffe
- **Zeitweise:** Die Bedingung tritt immer wieder auf, aber nicht ständig.
- **Vorübergehend:** Die Bedingung tritt für eine kürzere Phase auf.
- **Böen bis:** Der angegebene Wert ist die erwartete maximale Böe.
- **Schauer:** Kurze Niederschläge mit oft starkem Wind.
- **Gewitter:** Kann plötzlichen Wind mit Böen und Regen bringen. Bei Gewitter sofort Vorbereitungen treffen.

## Wetterquellen
- **Deutscher Wetterdienst (DWD):** Seewetterbericht und Seewetterkarten für die Deutsche Bucht und die Ostsee. Für euch wichtig sind die Gebiete Deutsche Bucht, Südwestliche Nordsee und Westliche Ostsee.
- **Niederländischer Wetterdienst (KNMI):** Für die Strecke in den Niederlanden und die Nordsee vor der Küste.
- **UKW:** Küstenwachen und Verkehrszentralen senden Wetter und Warnungen zu festen Zeiten. Auf See oft die einzige Quelle, wenn das Handynetz fehlt. Zeiten und Kanäle vorher notieren.
- **NAVTEX:** Warnungen und Wetter als Text, wenn ein Empfänger an Bord ist.
- **Wetter-Apps:** Sie zeigen Modelle und Prognosen. Eine Ergänzung, keine alleinige Quelle.

## Routine vor dem Ablegen
Prüfe die Vorhersage für den Tag und die beiden folgenden Tage. Notiere Wind, Richtung, Böen, Wellenhöhe und Sicht. Achte auf Warnungen. Vergleiche die Quellen, wenn sie stark abweichen. Die Entscheidung über den Törn sollte erst nach diesem Check fallen.

> Merksatz: Achte auf Richtung, Stärke und Böen. Die Böen entscheiden über Reffen oder Hafen, nicht der Mittelwert.
`,
    quiz: {
      q: "Beaufort 6 entspricht ungefähr welchem Windbereich?",
      options: ["7 bis 10 Knoten", "22 bis 27 Knoten", "34 bis 40 Knoten"],
      answer: 1,
      why: "Bft 6 liegt bei 22 bis 27 Knoten. Bft 8 wäre 34 bis 40 Knoten."
    }
  },

  {
    id: "n18", module: "m5", title: "Druck, Fronten und Winddrehung", minutes: 5,
    body: `
Wetter entsteht aus Druckunterschieden. Luft strömt vom Hoch- zum Tiefdruckgebiet, und die Erdrotation lenkt sie ab. Dadurch entstehen Wind, Wolken und Niederschlag. Wer Druckgebiete und Fronten versteht, erkennt Wetterwechsel früh.

## Druckgebiete
- **Tief** (Zyklone): Auf der Nordhalbkugel dreht der Wind um ein Tief gegen den Uhrzeigersinn. Die Luft steigt im Zentrum auf, es entstehen Wolken und Regen. Tiefs bringen oft Wind und Niederschlag.
- **Hoch** (Antizyklone): Auf der Nordhalbkugel dreht der Wind um ein Hoch im Uhrzeigersinn. Die Luft sinkt, es herrscht oft stabiles Wetter mit wenig Wolken.

Die Stärke des Windes hängt vom Druckunterschied ab: Je dichter die Isobaren (Linien gleichen Drucks) beieinander liegen, desto stärker der Wind. Dieser Zusammenhang wird im Nugget zur Wetterkarte vertieft.

## Fronten
Fronten sind Grenzen zwischen unterschiedlichen Luftmassen. Sie bewegen sich mit dem Wetter.

- **Warmfront:** Warme Luft schiebt sich über kalte. Erst hohe Schleierwolken, dann Schichtwolken und Dauerregen. Vorher fällt der Druck, und der Wind dreht oft auf Süd bis Südost zurück. Beim Durchzug dreht er recht auf Südwest.
- **Kaltfront:** Kalte Luft schiebt sich unter die warme und hebt sie an. Es gibt meist einen kräftigen Regenschauer mit Böen. Danach wird es schnell kühler und die Sicht ist oft besser. Der Wind springt recht, oft von Südwest auf Nordwest, mit starken Böen. An der holländischen Küste und vor den Inseln wird er dann auflandig.
- **Okklusion:** Kalt- und Warmfront vereinigen sich. Das Wetter ist oft unruhig und kann lange andauern.

Diese Abläufe sind eine Vereinfachung. Reale Fronten verhalten sich oft anders, besonders über Küsten und Inseln.

## Das Barometer
Ein **schnell fallender Luftdruck** ist ein frühes Warnsignal. Als Faustregel gilt: Fällt der Druck um etwa 3 hPa in 3 Stunden, sollte man Wetter und Hafenoptionen neu prüfen. Ein Sturmtief kann den Druck noch viel stärker senken.

Das Barometer zeigt die Tendenz: Steigt der Druck, wird das Wetter in der Regel besser. Fällt er, wird es in der Regel schlechter. Die absolute Höhe ist weniger wichtig als die Änderung.

## Gewitter
Gewitter entstehen bei starker Erwärmung und feuchter Luft. Auf See können sie plötzlich auftreten. Anzeichen sind Türme aus Cumulonimbus-Wolken mit flachem Amboss. Vor dem Gewitter kann der Wind stark drehen oder plötzlich einbrechen, dann folgen Böen. Dann früh Segel bergen, Abstand zu Land halten und während des Gewitters Mast, Wanten und Reling nicht berühren.

## Praxis
- Beobachte den Himmel. Sich aufbauende Wolken zeigen Veränderung.
- Achte auf den Druck und seine Tendenz.
- Vergleiche die Winddrehung mit der Vorhersage.
- Bei Warnsignalen früh umplanen.

> Merksatz: Barometer fällt schnell, Wind dreht: Hafen suchen, nicht auf das Beste hoffen. Die Tendenz zählt mehr als der Stand.
`,
    quiz: {
      q: "Das Barometer fällt schnell. Was ist das Signal?",
      options: ["Schönwetter kommt", "Schlechtes Wetter oder Wind kann kommen", "Nichts Besonderes"],
      answer: 1,
      why: "Schnell fallender Druck ist ein Warnsignal für Wind und Wetterumschwung."
    }
  },

  {
    id: "n19", module: "m5", title: "Flachwasser, Welle und Watt", minutes: 5,
    body: `
Welle ist eine der unterschätzten Gefahren. Auf offener See ist sie oft lang und sanft, aber in flachem Wasser wird sie steil und unberechenbar. Im Wattenmeer verbinden sich Flachwasser, Strom und Sandbänke zu Situationen, die gefährlich werden können.

## Wie Welle entsteht
Welle wächst mit drei Größen:
- **Windstärke**, also wie fest der Wind weht,
- **Windzeit**, also wie lange er weht,
- **Strecke**, auch Fetch genannt, über die der Wind auf die Wasseroberfläche wirkt.

Eine kurze Strecke ergibt kurze, steile Wellen. Eine lange Strecke ergibt hohe, langgezogene Wellen. Im Wattenmeer ist der Fetch oft begrenzt, daher sind die Wellen dort kürzer und steiler als auf der offenen Nordsee.

## Dünung und Seegang
- **Windsee** ist die Welle, die der Wind vor Ort erzeugt.
- **Dünung** ist die Welle, die aus einem entfernten Sturm kommt und ohne Wind weiterläuft. Sie kann auch bei ruhigem Wetter hoch sein.
- **Kreuzsee** entsteht, wenn zwei Wellensysteme aus verschiedenen Richtungen aufeinandertreffen. Das Boot wird unregelmäßig geschüttelt.

## Gefahren im Flachwasser
- **Grundseen:** Wird es flach, bremst der Boden die Welle. Sie wird kürzer, steiler und bricht. Über Sandbänken kann so eine Welle ein Boot umwerfen.
- **Aufsetzen im Wellental:** Bei zwei Meter Welle fehlt im Tal rund ein Meter Wasser.
- **Wandernde Sände:** Rinnen verlagern sich über Wochen und nach Stürmen. Eine Karte vom Vorjahr kann falsch sein.

## Legerwall: die Gefahr an dieser Küste
Weht der Wind auf die Küste zu, liegt sie in Lee. Das heißt **Legerwall**. Fällt dann der Motor aus oder reißt ein Segel, treibt das Boot auf den Strand. Bei Westwind ist die ganze holländische Küste Legerwall, bei Nordwest auch die Küste der Watteninseln.

[Skizze]

- Mehr Abstand halten, je stärker der Wind auflandig weht. Mehrere Seemeilen sind dann angemessen.
- **Seegatten sind bei auflandigem Starkwind tabu**, auch wenn dahinter der Hafen liegt. Auf See abzuwarten ist sicherer als eine brechende Einfahrt.
- Vorher festlegen, welcher Hafen bei Westwind anlaufbar bleibt. Seehäfen mit tiefer Einfahrt wie IJmuiden sind besser als Seegatten.

## Strom gegen Welle
Ist der Strom gegen den Wind, wird die Welle deutlich steiler. Das passiert besonders an Engstellen, Einfahrten und Seegatten. Die Crew spürt es als harte Schläge. Vermeide diese Stellen bei Starkwind oder warte, bis Strom und Wind in dieselbe Richtung laufen.

## Wattenmeer praktisch
- Immer im markierten Fahrwasser bleiben, dem Tonnenstrich folgen.
- Bei Niedrigwasser fallen Flächen trocken. Ein Kielboot liegt dann schräg und muss auf die nächste Flut warten.
- Auf den Wasserstand achten: Ein Dezimeter weniger kann eine Passage unmöglich machen.
- Bei Grundberührung ruhig bleiben, den Motor vorsichtig einsetzen und Gewicht verlagern (siehe Nugget Notfälle).

## Welle im Hafen
Auch im Hafen kann Welle durch Schiffe oder Wind entstehen. Schwell kommt schräg in die Einfahrt, das Boot wird gegen den Steg gedrückt. Fender und Leinen müssen darauf vorbereitet sein.

> Merksatz: Bei auflandigem Wind ist das tiefe Wasser dein Freund, nicht die nahe Küste. Kein Seegatt bei auflandigem Starkwind.
`,
    quiz: {
      q: "Warum ist dieselbe Welle auf Flachwasser gefährlicher?",
      options: [
        "Sie ist langsamer",
        "Sie wird steiler und kürzer, weil der Boden sie bremst",
        "Sie entsteht nur bei Nacht"
      ],
      answer: 1,
      why: "Der Meeresboden bremst den unteren Teil der Welle. Die Welle wird steiler und kann brechen."
    }
  },

  {
    id: "n20", module: "m5", title: "Frühjahr auf der Nordsee: Kälte und Kleidung", minutes: 5,
    body: `
Im Frühjahr ist die Nordsee kalt, nass und windig. Die Wassertemperatur liegt meist zwischen 5 und 9 °C. Kälte ist mehr als unangenehm: Sie macht langsam, ungeschickt und unaufmerksam. Und wer ins Wasser fällt, hat wenig Zeit.

## Die Realität im März und April
Die Luft ist oft nur wenige Grad warm, dazu kommen Wind, Regen und Gischt. Das Empfinden von Kälte wird stark durch den Wind bestimmt. Die Kühlwirkung durch Wind wird als Windchill bezeichnet. Bei 5 °C und 20 Knoten Wind fühlt sich die Luft deutlich kälter an.

## Was im kalten Wasser passiert
Als Faustregel gilt **1 - 10 - 1**:
- **1 Minute Kälteschock:** Du schnappst unkontrolliert nach Luft. Ohne Weste ertrinkt man oft in dieser Phase. Festhalten, Kopf oben, nur atmen.
- **10 Minuten Bewegung:** Danach gehorchen Hände und Arme nicht mehr. Eine Leiter hochzuklettern wird unmöglich.
- **1 Stunde bis zur Bewusstlosigkeit:** Je nach Kleidung, Körperbau und Temperatur auch früher.

[Skizze]

Deshalb ist die Weste im März keine Frage des Wetters. Sie rettet genau in der ersten Minute.

## Wärmeverlust
Der Körper verliert Wärme auf vier Wegen:
- **Leitung:** Kontakt mit Wasser oder kalten Flächen. Wasser leitet Wärme deutlich schneller als Luft gleicher Temperatur.
- **Konvektion:** Wind entzieht die warme Luftschicht am Körper.
- **Verdunstung:** Nasse Haut und Kleidung verdunsten Wärme.
- **Strahlung:** Der Körper gibt Wärme an die Umgebung ab.

Nasse Kleidung kühlt stark aus. Schwitzen unter wasserdichter Kleidung macht sie innen nass und verstärkt das Problem. Deshalb lieber schichten und ablüften, bevor man schwitzt.

## Stufen der Unterkühlung
- **Leichte Unterkühlung:** Kältezittern, Blässe, Gefühl der Kälte in Händen und Füßen. Der Körper reagiert noch gut.
- **Mäßige Unterkühlung:** Zittern lässt nach, Bewegungen werden ungeschickt, Konzentration und Sprache leiden.
- **Schwere Unterkühlung:** Verwirrung, Müdigkeit, Bewusstseinsstörung. Hier ist Hilfe von außen nötig.

Die Stufen gehen fließend ineinander. Wer Zittern bemerkt, sollte Maßnahmen ergreifen, bevor es schlechter wird.

## Erste Hilfe bei Unterkühlung
- Möglichst waagerecht bergen und liegen lassen. Nicht herumlaufen lassen.
- Aus Wind und Nässe holen, vorsichtig trocken anziehen.
- Langsam wärmen, zuerst den Rumpf. Warme, süße Getränke nur, wenn die Person klar ist und schlucken kann.
- Keine Alkohol- und Kaffee-Gaben. Alkohol erweitert die Gefäße und verstärkt den Wärmeverlust.
- Nicht massieren, nicht direkt an heiße Heizungen legen.
- Nach jedem Sturz ins kalte Wasser ärztlichen Rat per Funk holen. Bei Verwirrung oder schwacher Atmung sofort MAYDAY.

## Kleidung: das Zwiebelprinzip
1. **Innen:** Merino oder Funktionsunterwäsche. Keine Baumwolle, weil sie Wasser aufnimmt und kaum trocknet.
2. **Mitte:** Fleece oder Isolationsschicht. Auch nass wärmt Fleece noch.
3. **Außen:** Wind- und wasserdichte Segeljacke und Segelhose, möglichst mit Atmungsaktivität.

Dazu: Mütze, Handschuhe, Gesichtsschutz bei starkem Wind, wasserdichte und rutschfeste Schuhe. Bei langen Wachen Ersatzkleidung in einer wasserdichten Tasche bereit halten.

## Trockenanzug und Overall
Ein Overall (Ölzeug mit Latz) schützt vor Nässe und Wind. Ein Trockenanzug ist die sicherste Lösung für kalte Gewässer, ist aber teuer und muss gut passen. Für den Törn genügt meist ein dichtes Ölzeug mit wärmender Innenschicht.

## An Deck
Zu zweit und bei diesen Wassertemperaturen ist eine einfache Regel sinnvoll: Weste immer, eingepickt bei Dunkelheit, allein im Cockpit, auf dem Vorschiff und ab dem ersten Reff.

> Merksatz: 1 Minute atmen, 10 Minuten bewegen, 1 Stunde bei Bewusstsein. Die Weste trägst du für die erste Minute.
`,
    quiz: {
      q: "Welches Material ist für Bordkleidung im Frühjahr am ungünstigsten?",
      options: ["Merino", "Baumwolle", "Fleece"],
      answer: 1,
      why: "Baumwolle nimmt Wasser auf und trocknet kaum, sie kühlt dann stark aus. Merino und Fleece wärmen auch nass."
    }
  },

  {
    id: "n34", module: "m5", title: "Wetterkarte lesen: Isobaren und Wind", minutes: 5,
    body: `
Die Wetterkarte zeigt die Lage der Druckgebiete, der Fronten und des Windes. Wer sie lesen kann, versteht die Vorhersage und erkennt, woher der Wind in den nächsten Stunden kommt. Das Lesen ist eine Fähigkeit, die man mit wenigen Regeln schnell erlernt.

## Isobaren
Isobaren sind Linien gleichen Luftdrucks, meist in Hektopascal (hPa) angegeben. Sie verbinden Punkte mit demselben Druck. Auf der Karte erkennt man Hochs (eingeschlossene Linien mit höherem Druck) und Tiefs (mit niedrigerem Druck).

## Die wichtigste Regel: Abstand bestimmt Wind
Je enger die Isobaren beieinander liegen, desto stärker der Wind. Der Druckgradient ist die Änderung des Drucks pro Strecke. Ein enges Isobarenbild bedeutet also Starkwind, ein weites Bild Schwachwind. Diese Beziehung gilt besonders auf offener See.

## Windrichtung
Auf der Nordhalbkugel weht der Wind nicht direkt von Hoch zu Tief, sondern weitgehend parallel zu den Isobaren. Die Merkhilfe: Stehst du mit dem **Rücken zum Wind**, liegt das Tief links, meist etwas vor dir.

[Skizze]

Die Reibung am Boden und an der Küste lenkt den Wind leicht ab, in Richtung Tief. Über dem Meer ist das weniger stark.

## Fronten auf der Karte
Fronten sind mit Symbolen gekennzeichnet. Warmfronten tragen Halbkreise, oft rot. Kaltfronten tragen Dreiecke, oft blau. Die Symbole zeigen in Zugrichtung. Wer die Bewegungsrichtung kennt, sieht, welches Gebiet in den nächsten Stunden betroffen ist.

## Wolken und Niederschlag
Die Karte zeigt Bewölkung und Niederschlag mit Symbolen. Eine dichte Bewölkung im Bereich einer Front bedeutet Regen oder Schauer. Wolkenlose Gebiete liegen oft im Hochdruckbereich.

## Praxis: Die Karte in fünf Schritten lesen
1. Hochs und Tiefs finden. Wo liegen die Zentren, wie stark ist der Druck?
2. Isobaren-Abstand prüfen. Wo ist der Wind stark, wo schwach?
3. Windrichtung aus der Parallele zu den Isobaren ableiten.
4. Fronten suchen und ihre Bewegung feststellen.
5. Mit der Vorhersage abgleichen. Stimmen Richtung und Stärke?

## Typische Fehler
- Den Wind direkt in Richtung Tief erwarten. Er weht parallel zu den Isobaren.
- Die Stärke nur am Zentrum messen. Das Gebiet am Rand des Tiefs kann schon stark wehen.
- Ältere Karten verwenden. Wetter ändert sich schnell, die Karte muss aktuell sein.

> Merksatz: Enge Isobaren, starker Wind. Der Wind weht entlang der Isobaren, das Tief liegt links, wenn du mit dem Rücken zum Wind stehst.
`,
    quiz: {
      q: "Auf der Wetterkarte liegen die Isobaren sehr eng beieinander. Was bedeutet das?",
      options: ["Der Wind ist schwach", "Der Wind ist stark, weil der Druckunterschied groß ist", "Es regnet sicher"],
      answer: 1,
      why: "Enge Isobaren bedeuten starken Druckgradienten und damit starken Wind. Regen hängt zusätzlich von Fronten und Feuchtigkeit ab."
    }
  }

);
