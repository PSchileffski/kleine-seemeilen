// Inhalt der Lernseite „Kleine Seemeilen“. Jede Nugget ist ca. 5 Minuten Lesestoff plus Kurz-Check.
// Format: body als Mini-Markdown (## Zwischenüberschrift, - Liste, > Merksatz, **fett**).
// Keine Backticks im Text verwenden.

window.MODULES = [
  { id: "m1", title: "1 · An Bord ankommen", intro: "Route, Rollen, Boot und Bordalltag." },
  { id: "m2", title: "2 · Segeln und Manövrieren", intro: "Wind, Kurse, Wende, Halse, Reffen und Motor." },
  { id: "m3", title: "3 · Gezeiten und Strom", intro: "Der Teil, der auf eurer Strecke am meisten zählt." },
  { id: "m4", title: "4 · Navigation", intro: "Karte, Seezeichen, Kompass und Etappenplanung." },
  { id: "m5", title: "5 · Wetter und Seegang", intro: "Frühjahr auf der Nordsee ist kein Sommertörn." },
  { id: "m6", title: "6 · Sicherheit und Regeln", intro: "Was im Ernstfall funktionieren muss." },
  { id: "m7", title: "7 · Kanal, Ostsee und Ankunft", intro: "Die letzten Etappen, Anlegen und Papiere." }
];

window.NUGGETS = [

  // ---------- Modul 1 ----------
  {
    id: "n01", module: "m1", title: "Eure Route im Überblick", minutes: 5,
    body: `
## Die Stationen eurer Route
Die Namen stammen aus den Wegpunkten eurer Navionics-Route (Kürzel wie VLIE, BORK, HELG). Die Reihenfolge ist:
- **Start Port Zeelande** (Zeeland, Grevelingen): Hafen im Binnen-Salzwassersee, danach über die Verbindung zur offenen See.
- **Stellendam / Haringvliet-Bereich**: erste Etappe entlang der niederländischen Küste.
- **IJmuiden**: große Hafeneinfahrt mit viel Berufsschifffahrt.
- **Den Helder**: Marsdiep, eine Stelle mit kräftigem Strom.
- **Vlie** (Wattfahrwasser bei Vlieland und Terschelling): Tonnenstrich, Sandbänke, Strom.
- **Borkum**: Ostfriesische Inseln, Passage außen herum.
- **Helgoland**: Hochseeinsel in der Deutschen Bucht, oft mit Wind und Seegang.
- **Cuxhaven und Elbmündung**: starker Verkehr, Ebbstrom.
- **Brunsbüttel**: Eingang in den Nord-Ostsee-Kanal (NOK), ca. 98 km.
- **Holtenau, Kieler Bucht, Großenbrode**: Ausgang des Kanals und Ankunft an der Ostsee bei Fehmarn.

## Was das für dich bedeutet
Die Strecke ist mehrere hundert Seemeilen lang und wird mehrtägig gefahren. Die Etappen hängen an Gezeiten, Wind und Engstellen. Du lernst die Teile in dieser Reihenfolge, weil du sie an Bord auch so erlebst.

> Merksatz: Eine Route ist eine Kette aus Engstellen und offenen Strecken. Lerne die Engstellen zuerst.
`,
    quiz: {
      q: "Welcher Abschnitt liegt im Kanal und nicht auf offener See?",
      options: ["Helgoland", "Nord-Ostsee-Kanal", "Borkum"],
      answer: 1,
      why: "Der NOK ist ein künstlicher Wasserweg mit Schleusen. Helgoland und Borkum liegen an der offenen Nordsee."
    }
  },
  {
    id: "n02", module: "m1", title: "Rollen an Bord", minutes: 5,
    body: `
## Der Skipper trägt die Verantwortung
An Bord gibt es eine klare Rangfolge. Der **Schiffsführer** (Skipper) entscheidet über Kurs, Segel, Hafen und Wetterabbruch, auch wenn er nicht der Eigner ist. Der Skipper ist hier die Instanz.

## Deine Rolle als Crew
- Du arbeitest als **Vorschiff** oder **Winschmann** (Leinen, Winschen, Fender), je nach Situation.
- Du bist **Ausguck**: Schau aktiv nach Tonnen, Schiffen und Fischerbooten und melde, was du siehst.
- Du übernimmst **Wachen** am Ruder, in festen Zeitblöcken.

## So spricht man an Bord
- Kommandos sind **klar, kurz und werden bestätigt**: "Schot dicht!" - "Schot dicht, aye!"
- Wenn du etwas nicht verstehst, frag nach. Rate nie.
- Sicherheitsrelevantes sofort melden: "Mann über Bord", "Wasser im Boot", "Schiff von backbord!"

> Merksatz: An Bord führt eine Person, alle anderen melden und handeln.
`,
    quiz: {
      q: "Wer entscheidet an Bord, ob bei Starkwind weitergefahren oder ein Hafen angelaufen wird?",
      options: ["Das erfahrenste Crew-Mitglied", "Der Schiffsführer (Skipper)", "Die Mehrheit der Crew"],
      answer: 1,
      why: "Die Verantwortung liegt beim Schiffsführer. Beratung ist willkommen, die Entscheidung trifft er."
    }
  },
  {
    id: "n03", module: "m1", title: "Das Boot und seine Begriffe", minutes: 5,
    body: `
## Richtungen und Seiten
- **Bug** = vorn, **Heck** = hinten.
- **Steuerbord** = rechts (grünes Licht), **Backbord** = links (rotes Licht).
- **Luv** = die Seite, von der der Wind kommt. **Lee** = die abgewandte Seite.

## Leinen und Beschläge
- **Schot**: Leine zum Trimmen eines Segels. **Fall**: Leine zum Hochziehen eines Segels.
- **Winsch**: Kurbeltrommel zum Dichtholen von Leinen. **Klampe**: Belegpoller für Leinen.
- **Fender**: Puffer zwischen Boot und Steg oder anderem Boot. **Festmacher**: Leinen zum Festmachen.

## Technik, die du kennen solltest
- Wo sind die **Seeventile**, die **Bilgenpumpe** (Schalter und Handpumpe), der **Motor** und die **Batterien**?
- Vor jeder Fahrt: Motor-Ölstand, Kühlwasserkontrolle, Kraftstoff, Gasflasche zu, wenn nicht in Gebrauch.
- Wo liegen Rettungswesten, Feuerlöscher, Erste-Hilfe-Kasten und Bootspapiere?

> Merksatz: Ein Boot, das du kennst, ist sicherer als eines, das du nur fährst.
`,
    quiz: {
      q: "Welche Seite ist Steuerbord?",
      options: ["Links", "Rechts", "Hinten"],
      answer: 1,
      why: "Steuerbord ist rechts, Backbord links. Merk dir: Steuerbord = grünes Licht, Backbord = rotes Licht."
    }
  },
  {
    id: "n04", module: "m1", title: "Bordalltag: Wache, Schlaf, Seekrankheit", minutes: 5,
    body: `
## Wachen und Schlaf
- Wachen laufen in festen Blöcken, oft zwei bis drei Stunden. Plane Schlaf in der Koje bewusst ein.
- **Müdigkeit ist das größte unterschätzte Risiko.** Wer übermüdet steuert, macht Fehler bei Kurs, Tonnen und Kommandos.

## Seekrankheit
- Ursache: Der Gleichgewichtssinn bekommt widersprüchliche Signale (Augen sehen Ruhe im Innenraum, Körper spürt Bewegung).
- Hilfe: Blick zum Horizont, frische Luft an Deck, kleine Mahlzeiten, Wasser trinken, wenig Alkohol.
- Medikamente gegen Seekrankheit vorab mit Apotheke oder Arzt klären, nicht erst auf See ausprobieren.

## Essen und Wasser
- Einfache, energiereiche Kost, die man mit einer Hand essen kann.
- Trinkwasser-Vorrat im Blick behalten. Dehydrierung verstärkt Seekrankheit und Müdigkeit.

> Merksatz: Blick zum Horizont, kleine Happen, Wasser trinken. Und sag Bescheid, wenn es dir schlecht geht.
`,
    quiz: {
      q: "Was hilft gegen Seekrankheit am ehesten?",
      options: ["Blick zum Horizont und frische Luft an Deck", "Viel Alkohol zur Beruhigung", "Auf dem Bauch in der Koje bleiben"],
      answer: 0,
      why: "Der Horizont gleicht die widersprüchlichen Sinnesreize aus, frische Luft hilft zusätzlich. Alkohol verschlimmert die Lage."
    }
  },

  // ---------- Modul 2 ----------
  {
    id: "n05", module: "m2", title: "Wind im Kopf: Kurse zum Wind", minutes: 5,
    body: `
## Der scheinbare Wind
Auf einem fahrenden Boot spürst du den **scheinbaren Wind**. Er ist die Summe aus echtem Wind und deinem Fahrtwind. Deshalb kommt er immer etwas mehr von vorn als der echte Wind.

## Die Kurse zum Wind
- **Am Wind** (ca. 40 bis 45 Grad zum Wind): Segel dicht, Boot krängt, aber kommt gegen den Wind voran.
- **Halber Wind** (Wind seitlich): Segel mittel offen, meist am schnellsten.
- **Raumschots** (Wind von seitlich hinten): Segel weit offen, angenehm, aber auf Halsen achten.
- **Vor dem Wind** (Wind von hinten): Segel stehen seitlich, Gefahr einer ungewollten Halse.

## Warum das für euch zählt
Die Strecke führt überwiegend nach Osten bis Nordosten. Bei **Westwind** segelt ihr meist halber Wind bis raumschots. Bei **Ostwind** müsst ihr oft am Wind kreuzen oder motoren. Die Wetterlage entscheidet also über die Tagesetappen.

## Trimm-Signal
Flattert das Vorliek des Vorsegels, ist die Schot zu offen. Dichter holen, bis es ruhig steht.

## Vertiefung
- Am Wind krängt das Boot am stärksten. Die Geschwindigkeit über Grund ist dort oft niedriger als bei halbem Wind.
- Halber Wind ist meist der schnellste Kurs. Bei raumschots und vor dem Wind droht die ungewollte Halse, daher Großbaum sichern.

> Merksatz: Die Richtung zum Wind bestimmt Geschwindigkeit, Krängung und Bequemlichkeit.
`,
    quiz: {
      q: "Ihr fahrt bei Westwind über die Nordsee nach Osten. Welcher Kurs ist das wahrscheinlich?",
      options: ["Hart am Wind", "Halber Wind bis raumschots", "Direkt gegen den Wind"],
      answer: 1,
      why: "Der Wind kommt von hinten-seitlich. Das ist ein angenehmer Kurs zum Wind, bei dem das Boot schnell läuft."
    }
  },
  {
    id: "n06", module: "m2", title: "Wenden und Halsen", minutes: 5,
    body: `
## Wenden: Der Bug geht durch den Wind
Beim Wenden dreht der Bug durch den Wind, das Vorsegel wechselt die Seite. Das ist sanft, kostet aber Fahrt.
- Ablauf: Ansage "Klar zur Wende!", Ruder langsam geben, Vorschot lösen, Vorsegel auf die neue Seite holen, Schot neu belegen.
- Typischer Fehler: zu wenig Fahrt, das Boot bleibt im Wind stehen ("in den Eisen").

## Halsen: Das Heck geht durch den Wind
Beim Halsen läuft der Wind über das Heck. Das ist der gefährlichere Wechsel, weil der **Großbaum** schnell und hart überschwingt.
- Ablauf: Ansage "Klar zur Halse!", Großschot kontrolliert mitnehmen, bevor der Baum wandert, Kopf einziehen.
- Nie die Großschot fliegen lassen. Ein Baum, der ungebremst schwingt, kann Menschen über Bord werfen oder verletzen.

## Route-Bezug
Halsen entstehen bei Kursänderungen in Kanälen, an Tonnen und bei Richtungswechseln um Helgoland. Plane sie bei Starkwind möglichst vermeiden und fahre bei unsicherem Wind lieber eine Wende oder motore.

> Merksatz: Bei der Halse kommt der Baum schneller, als du denkst. Schot kontrollieren, Kopf einziehen.
`,
    quiz: {
      q: "Was passiert bei einer Halse?",
      options: [
        "Der Bug dreht durch den Wind, das Vorsegel wechselt",
        "Das Heck dreht durch den Wind, der Großbaum schwingt über",
        "Das Boot bleibt stehen"
      ],
      answer: 1,
      why: "Bei der Halse läuft der Wind über das Heck. Deshalb schwingt der Großbaum über und die Schot muss kontrolliert werden."
    }
  },
  {
    id: "n07", module: "m2", title: "Reffen: rechtzeitig, nicht zu spät", minutes: 5,
    body: `
## Warum reffen?
Reffen verkleinert die Segelfläche. Das senkt Krängung, Belastung und Risiko. Die Faustregel lautet: **Lieber einmal zu früh reffen als Material, Crew oder Boot riskieren.**

## Anhaltspunkte
- Ab etwa Windstärke 5 (17 bis 21 Knoten) prüfen, ob ein Reff sinnvoll ist.
- Ab Windstärke 6 (22 bis 27 Knoten) meist reffen, besonders bei Wellen.
- Böen, die das Boot stark krängen lassen: sofort reffen.
- Dunkelheit und Seegang sind Gründe, früher zu reffen.

## Ablauf (vereinfacht)
1. Boot in einen ruhigen Kurs bringen, Großschot lösen, Segel entlasten.
2. Großsegel am Fall lösen, Reffleine oder Rollreff bedienen.
3. Vorliek wieder straff holen und Schot neu trimmen.

## Motorsegeln
Bei Gegenwind und Seegang ist Motorsegeln (Motor plus Teilsegel) oft die sichere Lösung. Achtung: Dann gilt das Boot rechtlich als Motorfahrzeug (siehe Nugget zu den Ausweichregeln).

> Merksatz: Das Segel, das du heute nicht gesetzt hast, kann dir morgen nicht zerreißen.
`,
    quiz: {
      q: "Ab welcher Windstärke (Beaufort) solltest du mit Reffen rechnen?",
      options: ["Bft 2, leichter Wind", "Bft 5 bis 6, je nach Boot und Seegang", "Erst ab Bft 9"],
      answer: 1,
      why: "Ab etwa Bft 5 prüfen, ab Bft 6 meist reffen. Seegang und Böen können den Zeitpunkt nach vorn verschieben."
    }
  },
  {
    id: "n08", module: "m2", title: "Motor-Manöver: Ablegen und Anlegen", minutes: 5,
    body: `
## Schub und Seitenwind
Im Hafen ist der Motor ein Werkzeug, kein Automatismus. Drei Dinge wirken gleichzeitig:
- **Propellerwalk**: Bei Rückwärtsfahrt zieht das Heck bei den meisten Booten mit Rechtsdrehschraube nach **Backbord**. Beobachte, wie sich euer Boot verhält.
- **Wind**: Die Aufbauten wirken wie ein Segel. Starker Seitenwind dominiert das Manöver.
- **Strom**: In Häfen und Einfahrten kann der Strom stärker sein als der Wind.

## Ablegen
1. Leinen klar machen, Fender umhängen, Motor warm laufen lassen.
2. Vorsichtig rückwärts, Heck nach Abstand prüfen.
3. Erst Kurs setzen, wenn genug Platz ist.

## Anlegen
- Möglichst gegen Wind und Strom anlegen. Dann ist die Fahrt über Grund gering.
- Fahrt so niedrig halten, dass du jederzeit stoppen kannst.
- Leinen und Fender früh bereitlegen, nicht erst im letzten Moment.

> Merksatz: Gegen Wind und Strom anlegen, Fahrt so niedrig halten, dass du jederzeit stoppen kannst.
`,
    quiz: {
      q: "Du willst rückwärts aus der Box. Wohin zieht das Heck bei einem Boot mit Rechtsdrehschraube typischerweise?",
      options: ["Nach Steuerbord", "Nach Backbord", "Gar nicht"],
      answer: 1,
      why: "Bei Rückwärtsfahrt wirkt die Schraube so, dass das Heck meist nach Backbord schiebt. Das ist aber bei jedem Boot anders, also beobachten."
    }
  },

  // ---------- Modul 3 ----------
  {
    id: "n09", module: "m3", title: "Ebbe, Flut und Springtide", minutes: 5,
    body: `
## Das Grundprinzip
Mond und Sonne ziehen das Meer an. Zweimal täglich steigt und fällt der Wasserstand. Das nennt man **Tide** oder **Gezeit**. Im Wattenmeer, an der Elbe und rund um Helgoland ist das sehr deutlich spürbar.

## Begriffe
- **Hochwasser (HW)** und **Niedrigwasser (NW)**.
- **Tidenhub**: Der Höhenunterschied zwischen HW und NW.
- **Springtide**: bei Neu- und Vollmond. Größter Tidenhub, stärkste Strömung.
- **Nipptide**: bei Halbmond. Kleinerer Tidenhub, schwächere Strömung.

## Was du praktisch brauchst
- HW- und NW-Zeiten für jeden Hafen und jede Engstelle aus Gezeitentafeln. Apps sind eine Ergänzung, keine alleinige Quelle.
- Die **verfügbare Wassertiefe ändert sich mit der Gezeit**. In Watt- und Hafeneinfahrten zählt jeder Dezimeter.

## Vertiefung
- Die Gezeit verschiebt sich täglich: Hochwasser kommt ungefähr 50 Minuten später als am Vortag.
- Springtiden treten meist ein bis zwei Tage nach Neu- und Vollmond auf.
- Luftdruck und Wind verändern den Wasserstand. Hoher Luftdruck senkt ihn, niedriger hebt ihn. Starker Wind kann Wasser in die Nordsee drücken oder aus ihr heraus (Windstau). Die Gezeitentafel ist deshalb eine Vorhersage.

> Merksatz: Die Gezeit entscheidet, wie viel Wasser du hast und in welche Richtung der Strom läuft.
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
## Idee
Zwischen Niedrig- und Hochwasser steigt das Wasser nicht gleichmäßig. Es steigt langsam, dann schneller, dann wieder langsamer. Die **Zwölftelregel** teilt den Tidenhub grob auf die sechs Stunden auf:
- 1. Stunde nach NW: 1/12 des Tidenhubs
- 2. Stunde: 2/12
- 3. Stunde: 3/12
- 4. Stunde: 3/12
- 5. Stunde: 2/12
- 6. Stunde: 1/12

Zusammen ergibt das 12/12, also den ganzen Tidenhub.

## Beispiel
Tidenhub 3,0 m. Zwei Stunden nach NW steht das Wasser ungefähr bei 1/12 + 2/12 = 3/12 der Differenz, also rund 0,75 m über NW.

## Warum wichtig
Du kannst grob abschätzen, wie hoch das Wasser in einer Einfahrt oder über einer Untiefe steht. Das ist eine Schätzung. Vor einer Untiefe immer Seekarte und Pegelangaben prüfen.

## Vertiefung
- Die Zwölftelregel ist eine Näherung für gleichmäßige Gezeiten. In Watt- und Flussmündungsgebieten weicht der Verlauf davon ab.
- Für Entscheidungen an Engstellen zählt die Gezeitentafel für den konkreten Ort, nicht die Faustregel.

> Merksatz: Nicht linear rechnen. Am Anfang und am Ende steigt oder fällt das Wasser langsamer.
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
## Flut- und Ebbstrom
Der Strom läuft zwei Richtungen. Der **Flutstrom** läuft auflaufend, also ins Watt oder zur Küste. Der **Ebbstrom** läuft ablaufend, also zurück in die See.

## Stromkenterung
Die Stromrichtung wechselt bei der **Stromkenterung**. In offener See kentert der Strom meist nahe Hoch- und Niedrigwasser. In Flussmündungen und Wattrinnen ist der Zeitpunkt oft verschoben und die Stärke anders. Deshalb immer die lokalen Angaben nutzen.

## Strom gegen Wind
Läuft der Strom gegen den Wind, entstehen steile, kurze Wellen, die auch bei moderatem Wind unangenehm werden. Das Boot wird gebremst, Kurs und Geschwindigkeit ändern sich.

## Stromatlas
Ein **Stromatlas** zeigt Richtung und Geschwindigkeit des Stroms, meist getrennt für Springtide und Nipptide. Die Werte sind Richtwerte und gelten für bestimmte Stunden.

## Route
Elbmündung (Ebbstrom stromab), Marsdiep bei Den Helder (kräftige Strömung), Helgoland-Umfeld und die Kanaleinfahrten. Plane diese Stellen mit Strom in deine Richtung, oder warte auf die Kenterung.

> Merksatz: Gegenstrom und Gegenwind zusammen sind gefährlich. Plane die Engstelle so, dass der Strom mit dir läuft.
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
## Die Idee
Manche Stellen sind nur bei bestimmtem Wasserstand und Strom gut befahrbar: flache Einfahrten, Wattrinnen, Hafeneinfahrten und Flussmündungen. Den passenden Zeitraum nennt man **Tidenfenster**.

## Vorgehen
1. Die Tagesetappe in Abschnitte zerlegen.
2. Für jede Engstelle HW- und NW-Zeiten nachschlagen.
3. Die Abfahrt so legen, dass die Engstelle mit dem Strom oder bei Stromruhe erreicht wird.
4. Puffer einplanen. Wetter und Wind verschieben Pläne oft um Stunden.

## Route-Bezug
Engstellen eurer Strecke sind die Einfahrten in den Niederlanden (IJmuiden, Den Helder), das Wattfahrwasser beim Vlie, die Elbe sowie die Kanaleinfahrten bei Brunsbüttel und Holtenau. Dort lohnt sich die sorgfältigste Zeitplanung.

> Merksatz: Engstellen fährt man mit dem Strom, nicht gegen ihn.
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

  // ---------- Modul 4 ----------
  {
    id: "n13", module: "m4", title: "Seekarte lesen: Tiefen und Seekartennull", minutes: 5,
    body: `
## Bezugsfläche
Die **Tiefenangaben** auf der Seekarte beziehen sich auf das **Seekartennull**. Das ist ungefähr der niedrigste Wasserstand bei Springtide. Der Pegel (Wasserstand über Seekartennull) kommt dazu.

Die tatsächliche Wassertiefe = Tiefe in der Karte + Pegel zum Zeitpunkt.

## Symbole und Zahlen
- Zahlen sind Tiefen in Metern (manchmal Dezimeter), siehe Kartenlegende.
- Tiefenlinien trennen Flachwasser und tieferes Wasser.
- Tonnen, Leuchttürme und Wracks haben festgelegte Symbole.

## Vorgehen
1. Kartenlegende lesen, sie gehört zur jeweiligen Karte.
2. Maßstab prüfen. Große Maßstäbe zeigen mehr Detail und sind für Einfahrten besser.
3. Aktuelle Karten verwenden und Berichtigungen (Nachrichten für Seefahrer) beachten.

## Vertiefung
- Pegelangaben aus der Gezeitentafel sind Vorhersagen. Wind und Luftdruck können sie um Dezimeter verändern.
- Sandbänke und Priele verlagern sich. Deshalb vor jedem Törn aktuelle Karten und Warnungen prüfen.

> Merksatz: Eine alte Karte ist eine Gefahr. Nutze nur aktuelle, amtliche Seekarten.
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
## Seitenmarken
In Europa gilt die Regelung der IALA-Region A. Kommst du von der See in ein Fahrwasser, gilt:
- **Rot** = Backbord-Seite. Rote Tonne links lassen.
- **Grün** = Steuerbord-Seite. Grüne Tonne rechts lassen.

Merke: **Rot links, grün rechts**, wenn du von der See kommst.

## Kardinalzeichen
Gelb-schwarze Tonnen zeigen an, wo die Gefahr liegt. Das sichere Wasser liegt in der Richtung, die die Benennung angibt.
- **Nordtonne**: Gefahr nördlich. Du passierst sie auf ihrer Nordseite.
- **Südtonne**: Gefahr südlich. Du passierst sie auf ihrer Südseite.
- Ost und West folgen derselben Logik.

## Leuchtfeuer
Jedes Leuchtfeuer hat eine **Kennung** (Farbe und Blinkrhythmus). Die Kennung steht in der Karte und in den Leuchtfeuer-Verzeichnissen. Verwechsle nie Leuchtfeuer untereinander.

## Vertiefung
- In Region B (z. B. USA, Japan) ist die Seitenregel umgekehrt: Rot bleibt rechts, wenn man einläuft. Auf dieser Strecke gilt Region A.
- Tonnen können verlegt werden oder sich losreißen. Eine Tonne ist deshalb kein Ersatz für Kartenarbeit und Peilung.
- Leuchtfeuer erkennt man an Farbe und Kennung (Blinkrhythmus). Die Kennung im Leuchtfeuer-Verzeichnis nachschlagen, bevor man sich darauf verlässt.

> Merksatz: Von See rein: Rot an Backbord, Grün an Steuerbord.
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
## Drei Begriffe, die du auseinanderhalten musst
- **Kompasskurs**: Der Kurs, den der Kompass anzeigt.
- **Missweisung** (Deklination): Der Unterschied zwischen magnetisch Nord und geografisch Nord. Er ändert sich mit Ort und Zeit und steht in der Seekarte.
- **Ablenkung** (Deviation): Störungen durch Eisen, Motor und Elektronik an Bord.

## Kurs über Grund
Der **Kurs über Grund** (KÜG) ist der tatsächliche Weg über den Boden. Er ergibt sich aus Kompasskurs, Missweisung, Ablenkung, Wind und Strom.

## Praxis
- Wind und Strom versetzen das Boot. Das nennt man **Abdrift** oder **Versatz**. Gegenmaßnahme: einen **Vorhalt** setzen, also den Kurs etwas gegen den Versatz legen.
- Auf Tonnen oder Leuchtfeuer peilen, um die Position zu bestimmen. Zwei Peilungen ergeben einen Standort (Kreuzpeilung).

> Merksatz: Das Boot fährt selten exakt dort hin, wo der Kurs zeigt. Korrigiere ständig.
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
## Vom Ziel rückwärts denken
1. **Gesamtstrecke**: Grevelingen bis Großenbrode, mehrere hundert Seemeilen, mehrtägig.
2. **Tagesetappen**: Realistisch sind 40 bis 60 Seemeilen pro Tag, je nach Wetter und Motor-Einsatz. Mit Motor fährt die Bavaria meist um 6 Knoten.
3. **Hafenstopps und Tidenfenster** für jede Engstelle festlegen.
4. **Ausweichhäfen** für jede Etappe notieren. Was tust du, wenn der Wind dreht?

## Dokumentation
Papierkarte oder Plotter plus eine einfache Tabelle an Bord: Position, Kurs, Distanz, geplante Ankunft, Notfall-Alternativen. Das Logbuch regelmäßig führen.

## Realismus
Wind und Wetter halten dich auf. Plane mindestens einen Pufferstag ein. Eine Etappe, die nicht stattfindet, ist kein Fehler, sondern gute Planung.

> Merksatz: Plan A ist gut. Plan B (der nächste Hafen) muss jederzeit abrufbar sein.
`,
    quiz: {
      q: "Wie viele Seemeilen sind an einem Tag realistisch für euer Boot?",
      options: ["Etwa 10 Seemeilen", "Etwa 40 bis 60 Seemeilen", "Etwa 200 Seemeilen"],
      answer: 1,
      why: "40 bis 60 Seemeilen sind eine realistische Tagesetappe. Mehr geht nur mit viel Motor und gutem Wetter."
    }
  },

  // ---------- Modul 5 ----------
  {
    id: "n17", module: "m5", title: "Beaufort-Skala und Wetterquellen", minutes: 5,
    body: `
## Beaufort-Skala (Richtwerte)
- **Bft 3** (7 bis 10 kn): leichte Brise, angenehm zum Segeln.
- **Bft 4** (11 bis 16 kn): gute Segelbedingungen.
- **Bft 5** (17 bis 21 kn): Reff-Check.
- **Bft 6** (22 bis 27 kn): reffen, Seegang wird spürbar.
- **Bft 7** (28 bis 33 kn): hartes Segeln, Hafen ernsthaft erwägen.
- **Bft 8** (34 bis 40 kn): Sturm-Vorbereitung, Segeln wird gefährlich.

## Wetterquellen
- Deutscher Wetterdienst (DWD) mit Seewetterbericht und Seewetterkarten.
- Niederländischer Wetterdienst (KNMI) für die Strecke in den Niederlanden.
- **NAVTEX**: Telexnachrichten für Küstenbereiche auf See.
- Wetter-Apps sind eine Ergänzung. Prüfe vor jedem Törn die Vorhersage für den Tag und die beiden folgenden Tage.

> Merksatz: Achte auf Richtung, Stärke und Böen. Die Böen entscheiden über Reffen oder Hafen.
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
## Druckgebiete
- **Tief** (Zyklone): Auf der Nordhalbkugel dreht der Wind um ein Tief gegen den Uhrzeigersinn. Tiefs bringen oft Wind und Regen.
- **Hoch** (Antizyklone): Auf der Nordhalbkugel dreht der Wind um ein Hoch im Uhrzeigersinn. Hochs sind meist stabil und ruhig.

## Fronten
Fronten sind Grenzen zwischen Luftmassen. Beim Durchzug einer Front ändern sich Windrichtung und Windstärke oft deutlich. Typisch sind Böen, Schauer und Sichtverschlechterung. Nach einer Kaltfront wird es meist schnell kühler und windiger.

## Das Barometer
Ein **schnell fallender Luftdruck** ist ein frühes Warnsignal. Als Faustregel gilt: Fällt der Druck um etwa 3 hPa in 3 Stunden, sollte man Wetter und Hafenoptionen neu prüfen.

> Merksatz: Barometer fällt schnell, Wind dreht: Hafen suchen, nicht auf das Beste hoffen.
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
## Wie Welle entsteht
Welle wächst mit der **Windstärke**, der **Windzeit** und der **Strecke**, über die der Wind wirkt (Fetch). Auf Flachwasser wird die Welle steiler und kürzer, weil der Boden sie bremst.

## Gefahren im Flachwasser
- Brechende Wellen über Sandbänken und an Wattkanten.
- Die Tiefe nimmt schnell ab. Der Kiel kann aufsetzen.
- Im Watt wechseln Priele und Sandbänke. Die Fahrwassertonnen sind wichtiger als jede Erinnerung.

## Wattenmeer praktisch
- Immer im markierten Fahrwasser bleiben, dem Tonnenstrich folgen.
- Bei Niedrigwasser fallen Flächen trocken. Ein Boot sitzt dann auf Schlick oder Sand.
- Strom gegen Wind im Watt macht die Welle schnell gefährlich. Siehe Nugget zu Strom.

> Merksatz: Auf Flachwasser macht die Welle die Stelle gefährlicher als die Karte zeigt. Abstand halten.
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
## Die Realität im März und April
Die Wassertemperatur liegt oft zwischen 5 und 9 °C. Dazu kommen Wind, Nässe und kalte Luft. Das Empfinden von Kälte wird stark durch den Wind bestimmt (Windchill).

## Wärmeverlust
- Wasser entzieht dem Körper Wärme deutlich schneller als Luft gleicher Temperatur.
- Nasse Kleidung kühlt stark aus. Schwitzen unter wasserdichter Kleidung macht sie nass von innen.
- Das größte Risiko ist nicht die Kälte allein, sondern Kälte kombiniert mit Nässe und Erschöpfung.

## Kleidung: das Zwiebelprinzip
1. **Innen**: Merino oder Funktionsunterwäsche. Keine Baumwolle.
2. **Mitte**: Fleece oder Isolationsschicht.
3. **Außen**: wind- und wasserdichte Segeljacke und Hose.
Dazu: Mütze, Handschuhe, rutschfeste, wasserdichte Schuhe.

## An Deck
Bei Deck-Arbeit grundsätzlich eine Rettungsweste tragen, zusätzlich bei Schlechtwetter eine Lifeline einpinnen.

> Merksatz: Kälte allein ist nicht das Hauptproblem. Nass und unbeweglich wird es gefährlich.
`,
    quiz: {
      q: "Welches Material ist für Bordkleidung im Frühjahr am ungünstigsten?",
      options: ["Merino", "Baumwolle", "Fleece"],
      answer: 1,
      why: "Baumwolle nimmt Wasser auf und trocknet kaum, sie kühlt dann stark aus. Merino und Fleece wärmen auch nass."
    }
  },

  // ---------- Modul 6 ----------
  {
    id: "n21", module: "m6", title: "Sicherheitsausrüstung und Pflichten", minutes: 5,
    body: `
## Was an Bord sein muss
- **Rettungswesten** für jede Person an Bord, in der richtigen Größe und gut erreichbar.
- **Lifeline und Lifebelt** für Deck-Arbeit, besonders bei Dunkelheit und Schlechtwetter.
- **Feuerlöscher**, Erste-Hilfe-Kasten, Taschenlampe, Signalmittel.
- **Bilgenpumpe** mit funktionierendem Schalter und Handpumpe.
- **Funk**: UKW-Gerät mit Kanal 16 und, wenn vorhanden, DSC-Notruf.
- **Handy** in einer wasserdichten Tasche.

## Vor dem Törn
Gemeinsam mit dem Skipper eine Checkliste durchgehen: Funktionstests, Verfallsdaten der Pyrotechnik, Batterien, Notfallnummern.

> Merksatz: Ausrüstung, die du nicht kennst, nützt im Ernstfall nichts. Einmal üben.
`,
    quiz: {
      q: "Welche Sicherung ist bei Deck-Arbeit bei Dunkelheit und Schlechtwetter sinnvoll?",
      options: ["Lifebelt und Lifeline", "Nur Kopfhörer", "Keine, das Deck ist eben"],
      answer: 0,
      why: "Mit Lifebelt und Lifeline bleibst du bei Überbordgehen mit dem Boot verbunden."
    }
  },
  {
    id: "n22", module: "m6", title: "Mann über Bord (MOB)", minutes: 5,
    body: `
## Die ersten Sekunden
- **Rufen**: "Mann über Bord, Backbord!" (bzw. Steuerbord).
- **Zeigen**: Hand auf die Person richten und sie nicht aus den Augen lassen.
- **Markieren**: Rettungsring mit Licht oder Rauchsignal werfen. GPS-Position mit der MOB-Taste speichern, falls vorhanden.
- **Manövrieren**: Boot kontrolliert zur Person zurückführen.

## Manöver
- Die **Williamson-Wende** bringt das Boot kontrolliert zurück zur Person. Sie ist ein bewusster Kurswechsel, den du vorher kennen solltest.
- Fahrt drosseln, bevor du die Person erreichst. Motor ist bei kleinen Bewegungen meist präziser als Segel.
- Bergung mit Leiter, Lifesling oder Lifebelt. Achte auf Unterkühlung nach der Bergung.

## Üben
Mit einem Fender oder Schwimmkörper im Hafen üben. Jede Person an Bord sollte wissen, wo Ring, Leine und MOB-Taste sind.

## Vertiefung
- Die Wende muss man geübt haben. Ein unsauberes Manöver kostet im Ernstfall mehr Zeit als eine saubere Wende mit etwas Umweg.
- Bei Auskühlung ist die Bergung über Leiter oder Bergeleine oft sicherer als das Heraufziehen an Bord über die Reling. Dafür den Schiffsführer früh informieren.

> Merksatz: Rufen, zeigen, markieren, dann manövrieren. Wer die Person aus den Augen verliert, verliert sie.
`,
    quiz: {
      q: "Was ist beim MOB-Alarm als Erstes zu tun?",
      options: ["Das Boot sofort abbremsen und Notruf absetzen", "Rufen, zeigen und die Person im Blick behalten", "Den Motor abstellen"],
      answer: 1,
      why: "Zuerst Alarm geben und die Person im Blick behalten. Erst danach Manöver und Funk."
    }
  },
  {
    id: "n23", module: "m6", title: "Funk und Notruf", minutes: 5,
    body: `
## Kanäle
- **UKW Kanal 16**: Notruf, Anrufkanal und Wache. Zum Gespräch nicht verwenden, sondern auf einen Arbeitskanal wechseln. Kanal 16 solange wie möglich hören.
- **DSC** (digitaler Selektivruf): Notruf auf Tastendruck mit automatischer Position, falls das Gerät es unterstützt.

## Dringlichkeit
- **PAN-PAN**: dringend, aber nicht unmittelbar lebensbedrohlich (z. B. Maschinenausfall, Schlepp-Bedarf).
- **MAYDAY**: unmittelbare Lebensgefahr (z. B. Feuer, Leck, Mann über Bord).

## Aufbau eines Notrufs
1. "MAYDAY, MAYDAY, MAYDAY" dreimal.
2. "Hier ist" plus Bootsname, Rufzeichen oder MMSI.
3. Position (möglichst in Grad und Minuten).
4. Art der Not, Anzahl Personen an Bord, benötigte Hilfe.
5. Zurückkommen auf Empfang und Antwort abwarten.

## Rufnummern
In Deutschland ist die Seenotrettung über die DGzRS erreichbar. Die Notrufnummer solltest du vor dem Törn aus einer aktuellen Quelle prüfen und an Bord notieren, ebenso die Nummern der niederländischen und dänischen Stellen (z. B. Küstenwache).

> Merksatz: Kanal 16 hören, Notruf kurz, vollständig und klar. Position ist das Wichtigste.
`,
    quiz: {
      q: "Auf welchem UKW-Kanal setzt man den Seenotruf ab?",
      options: ["Kanal 9", "Kanal 16", "Kanal 13"],
      answer: 1,
      why: "Kanal 16 ist der internationale Notruf- und Anrufkanal."
    }
  },
  {
    id: "n24", module: "m6", title: "Ausweichen: Wer muss weichen?", minutes: 5,
    body: `
## Grundregel
Die **Kollisionsverhütungsregeln (KVR)** legen fest, wer ausweichen muss. Grundsatz: früh, deutlich und mit Blick auf die gesamte Lage ausweichen.

## Die wichtigste Regel für euch
- **Motorfahrzeug, auch Motorsegeln**: Ein Segelboot mit laufendem Motor gilt als Maschinenfahrzeug. Es muss im Zweifel ausweichen, auch wenn Segel stehen.
- **Ein Segelboot ohne Motor** hat gegenüber Motorfahrzeugen grundsätzlich Vorrang, mit Ausnahmen (z. B. bei Überholen oder eingeschränkter Manövrierfähigkeit des anderen).

## Weitere Grundsätze
- **Kreuzende Situation**: Wer das andere Fahrzeug an seiner **Steuerbordseite** hat, muss ausweichen.
- **Gegenkurs**: Beide Boote weichen nach Steuerbord aus.
- **Überholen**: Der Überholende muss ausweichen.
- **Zwei Segler**: Das Boot mit dem Wind auf der Backbordseite weicht aus. Haben beide den Wind auf derselben Seite, weicht das luvseitige Boot aus.

## Im engen Fahrwasser
Halte dich möglichst an der **rechten Seite** (Steuerbord) des Fahrwassers.

## Vertiefung
- Ein Segelboot, das den Motor laufen lässt, gilt als Maschinenfahrzeug. Das gilt auch, wenn der Motor nur zur Unterstützung läuft.
- Zwei Segelboote: Haben beide den Wind auf verschiedenen Seiten, weicht das Boot mit dem Wind auf Backbord aus. Haben sie den Wind auf derselben Seite, weicht das luvseitige Boot aus.
- Enges Fahrwasser: Ein Segelboot darf ein Fahrzeug nicht behindern, das nur innerhalb des Fahrwassers fahren kann.

> Merksatz: Motor an heißt Maschine heißt Ausweichen. Ausweichen ist keine Schwäche, sondern Regel.
`,
    quiz: {
      q: "Ihr motort mit gesetztem Segel. Ein Frachter kommt auf euch zu. Wie gilt das?",
      options: [
        "Ihr habt Vorfahrt, weil Segel gesetzt sind",
        "Ihr gilt als Maschinenfahrzeug und müsst ausweichen",
        "Das hängt nur von der Uhrzeit ab"
      ],
      answer: 1,
      why: "Mit laufendem Motor gilt das Boot als Maschinenfahrzeug, egal ob Segel stehen."
    }
  },
  {
    id: "n25", module: "m6", title: "Nachtfahrt: Lichter und Ausguck", minutes: 5,
    body: `
## Die wichtigsten Lichter
- **Seitenlichter**: rot an Backbord, grün an Steuerbord.
- **Hecklicht**: weiß, nach hinten.
- **Topplicht**: weiß, oben am Mast. Zeigt ein Maschinenfahrzeug unter Motor an.
- **Segelboot unter Segel**: Seitenlichter und Hecklicht. Dazu die Dreifarbenlaterne ganz oben am Mast.
- **Ankerlicht**: weißes Rundumlicht, wenn vor Anker.

## Ausguck bei Nacht
- Die Augen brauchen 20 bis 30 Minuten zum Dunkeladaptieren. Rotes Licht im Cockpit erhält die Nachtsicht.
- Schau auf Lichterkonstellationen. Das Winkel-Gefühl (Peilung konstant = Kollisionskurs) hilft.
- Bei Verdacht: früh Kurs ändern, nicht erst im letzten Moment.

> Merksatz: Lichter zeigen, was ein Boot ist und wohin es fährt. Rot links, grün rechts.
`,
    quiz: {
      q: "Welche Farbe hat das Seitenlicht an Steuerbord?",
      options: ["Rot", "Grün", "Weiß"],
      answer: 1,
      why: "Steuerbord grün, Backbord rot. Merksatz: rot links, grün rechts."
    }
  },

  // ---------- Modul 7 ----------
  {
    id: "n26", module: "m7", title: "Nord-Ostsee-Kanal: Regeln und Ablauf", minutes: 5,
    body: `
## Fakten
- Der NOK ist ca. **98 km** lang und verbindet Brunsbüttel an der Elbe mit Kiel-Holtenau an der Ostsee.
- Der Kanal hat keine Gezeiten. Die Schleusen in Brunsbüttel und Holtenau regeln den Wasserstand.

## Ablauf für Segler (grob)
1. Vor der Einfahrt auf dem Revierfunk melden, Kanalfunkkanal und Hinweise aus dem aktuellen Revierfunk prüfen.
2. Warten im vorgegebenen Bereich, bis Schleusung angezeigt wird.
3. In der Schleuse Leinen und Fender nach Anweisung bereitlegen und festmachen.
4. Im Kanal Geschwindigkeit und Wellenschlag beachten, Abstand zu Berufsschiffen halten.

## Wichtig
Kanalvorschriften, Funkkanäle und Schleusenzeiten ändern sich. Vor der Fahrt die aktuellen Hinweise der zuständigen Wasserstraßen- und Schifffahrtsverwaltung lesen.

> Merksatz: Im Kanal bist du Gast auf einer Hauptverkehrsstraße. Geschwindigkeit und Abstand sind Pflicht.
`,
    quiz: {
      q: "Wie lang ist der Nord-Ostsee-Kanal ungefähr?",
      options: ["Ca. 20 km", "Ca. 98 km", "Ca. 300 km"],
      answer: 1,
      why: "Der NOK ist rund 98 km lang. Die genauen Vorschriften vor der Fahrt aktuell prüfen."
    }
  },
  {
    id: "n27", module: "m7", title: "Anlegen und Festmachen am Ziel", minutes: 5,
    body: `
## Vorbereitung
- Fender an beiden Seiten bereitlegen, Leinen klar und lang genug.
- Hafen-Informationen vorab: Liegeplatz, Hafenmeister, Anlegeseite und Ankunftszeit.
- Ostsee vor Großenbrode: Wind und Wellen wechseln oft die Richtung, Schwell kommt schräg in den Hafen.

## Festmachen
- **Vorleine** (Bugleine) und **Achterleine** (Heckleine) zuerst.
- **Springleinen** verhindern das Vor- und Zurückdriften am Steg.
- Knoten, die du beherrschen solltest: Palstek, Achtknoten, Webeleine oder Mastwurf.

## Ankunft
- Am besten tagsüber ankommen und den Hafenmeister vorher über Funk oder Telefon informieren.
- Fender dort anbringen, wo Boot und Steg oder Nachbarboot sich berühren werden.

> Merksatz: Festmacher gehören an Klampen oder Poller, nie an Reling, Gasflasche oder Bugkorb.
`,
    quiz: {
      q: "Welche Leine verhindert, dass das Boot am Steg nach vorn oder hinten wegrutscht?",
      options: ["Springleine", "Fender", "Winde"],
      answer: 0,
      why: "Die Springleine hält das Boot in Längsrichtung am Steg. Fender schützen nur vor Kontakt, Winden sind keine Leinen."
    }
  },
  {
    id: "n28", module: "m7", title: "Papiere, Versicherung und Funkzeugnis", minutes: 5,
    body: `
## Führerschein
- **Sportbootführerschein See (SBF See)**: In deutschen Gewässern brauchen Motorboote mit mehr als 15 kW (ca. 20 PS) einen SBF See. Gilt das auch für euer Segelboot mit Motor, prüft ihr gemeinsam.
- Klärt, wer als Schiffsführer auf der Strecke verantwortlich ist, und ob dessen Schein für alle Abschnitte gilt.

## Schiffspapiere und Versicherung
- **Schiffsbrief** oder Eigentumsnachweis, Versicherungsnachweis, Flagge.
- **Haftpflicht** und Kasko prüfen: Gilt die Versicherung im Ausland und auf der Ostsee?
- Kopien an Bord und digital auf dem Handy speichern.

## Funk
- Für den Funkbetrieb auf UKW gibt es in Deutschland Funkzeugnisse. Prüft für Skipper und Crew, welches Zeugnis erforderlich ist.
- Bei DSC-Geräten ist eine eigene MMSI-Nummer nötig. Sie steht im Schiffsfunkvertrag.

> Merksatz: Papiere sind die unsichtbare Ausrüstung. Ohne sie kann ein Törn scheitern, auch wenn das Wetter passt.
`,
    quiz: {
      q: "Ab welcher Motorleistung braucht man in deutschen Gewässern den SBF See?",
      options: ["Ab 5 kW", "Über 15 kW", "Ab 100 kW"],
      answer: 1,
      why: "Die Schwelle liegt bei mehr als 15 kW (ca. 20 PS). Ob und für wen das gilt, mit dem Skipper abklären."
    }
  }

];
