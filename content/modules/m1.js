// Modul 1: An Bord ankommen
window.NUGGETS.push(

  {
    id: "n01", module: "m1", title: "Eure Route im Überblick", minutes: 5,
    body: `
Die Strecke führt von Zeeland über die Nordsee bis an die Ostsee. Sie ist mehrere hundert Seemeilen lang und wird in mehreren Etappen gefahren. Die Namen unten stammen aus den Wegpunkten eurer Navionics-Route (Kürzel wie VLIE, BORK, HELG). Die Reihenfolge ist:

## Die Stationen im Einzelnen
- **Port Zeelande, Grevelingen (Zeeland):** Ausgangspunkt im Binnen-Salzwassersee der Deltaküste. Die Grevelingen sind über Verbindungen mit der offenen See verbunden. Vor dem Auslaufen den Hafenmeister und die Zufahrt prüfen.
- **Stellendam und der Haringvliet-Bereich:** Erste Etappe entlang der niederländischen Küste. Hier gibt es Schleusen, Brücken und Strömungsstellen, die im aktuellen Revierfunk stehen.
- **IJmuiden:** Eine der größten Hafeneinfahrten Europas mit viel Berufsschifffahrt und großen Schleusen. Einfahrten sind meist ruhig, aber der Verkehr ist dicht. Kanal und Tonnen gut beobachten.
- **Den Helder und das Marsdiep:** Die Passage zwischen Den Helder und Texel ist für kräftige Strömung bekannt. Wer hier gegen den Strom fährt, kommt kaum voran.
- **Vlie (Wattfahrwasser bei Vlieland und Terschelling):** Das Wattfahrwasser ist eng, mit Sandbänken und Prielen. Die Tonnen zeigen die Fahrrinne, außerhalb davon kann es flach werden.
- **Borkum und die Ostfriesischen Inseln:** Die Außenstrecke führt an den Inseln vorbei. Die Inseln bieten Schutz vor Wind und Welle, die Abschnitte zwischen ihnen sind offen.
- **Helgoland:** Hochseeinsel in der Deutschen Bucht. Hier kann der Seegang auch bei moderatem Wind hoch sein, weil die Insel frei im Meer liegt.
- **Cuxhaven und die Elbmündung:** Starker Verkehr, Lotsenstation und ein kräftiger Ebbstrom. Die Elbe ist ein eigenes Revier mit eigenen Regeln.
- **Brunsbüttel und der Nord-Ostsee-Kanal (NOK):** Der Kanal ist ca. 98 km lang. Er ist künstlich angelegt, hat Schleusen und keine Gezeiten im eigentlichen Sinne.
- **Holtenau, Kieler Bucht, Großenbrode:** Am Kanalausgang beginnt die Ostsee. Der Wind und die Welle sind hier anders als in der Nordsee, oft kürzer und aus wechselnden Richtungen.

## Warum die Reihenfolge wichtig ist
Die Strecke besteht aus Engstellen und offenen Strecken. Die Engstellen (Zeeland, IJmuiden, Den Helder, Vlie, Elbe, Kanal) entscheiden über die Tagesplanung, weil dort Strom, Tiefe und Verkehr zusammenkommen. Die offenen Strecken (Nordsee zwischen den Inseln und Helgoland) entscheiden über das Wetter.

## Zeitbedarf
Für die gesamte Strecke braucht man mehrere Tage. In der Praxis wird daraus oft eine ganze Woche, weil man Wetterfenster abwartet. Plane daher immer einen Pufferstag ein.

## Begriffe, die dir auf der Strecke begegnen
- **Wattenmeer:** Die Gezeitenzone zwischen Festland, Inseln und offener See. Bei Niedrigwasser fällt sie großflächig trocken.
- **Seegatt:** Die Wasserstraße zwischen zwei Inseln. Dort fließt besonders viel Wasser hindurch, deshalb gibt es oft starke Strömung.
- **Priel:** Eine Wasserrinne im Watt, die bei Ebbe leerläuft.
- **Fahrwasser:** Der markierte Weg für Schiffe, meist durch Tonnen gekennzeichnet.

> Merksatz: Die Route ist eine Kette aus Engstellen und offenen Strecken. Die Engstellen entscheiden über die Tagesplanung, die offenen Strecken über das Wetter.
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
An Bord gibt es eine klare Rangfolge. Sie ist kein Zeichen von Macht, sondern eine Absicherung: Wenn es eng wird, muss eindeutig sein, wer entscheidet.

## Der Schiffsführer trägt die Verantwortung
Der **Schiffsführer** (Skipper) entscheidet über Kurs, Segel, Hafen und Wetterabbruch. Das gilt auch, wenn er nicht der Eigner ist. Rechtlich haftet er für den sicheren Betrieb des Bootes. Deshalb fragt er die Crew, aber er entscheidet allein. Die Crew darf sich jederzeit äußern, wenn sie eine Gefahr sieht.

## Was ein Crew-Mitglied tut
- **Vorschiff:** Arbeitet an Bug und Vorleinen, beim Ankern und Anlegen oft am wichtigsten.
- **Winschmann:** Bedient die Winschen, nimmt Schoten und Fallen dicht. Die Winsch-Kurbel nie unbeaufsichtigt lassen.
- **Ausguck:** Schaut nach Tonnen, Schiffen und Fischerbooten. Meldet, was er sieht, mit Richtung und Entfernung ("Frachter, Steuerbord voraus, etwa zwei Meilen").
- **Ruderwache:** Steuert nach Kurs und hält den Ausguck im Blick.

## Kommunikation an Bord
- Kommandos sind **klar, kurz und werden bestätigt**: "Schot dicht!" und die Antwort "Schot dicht, aye!". So weiß der Skipper, dass die Anweisung angekommen ist.
- Wenn du etwas nicht verstehst, frag nach. Raten ist gefährlich.
- Sicherheitsrelevantes sofort melden: "Mann über Bord", "Wasser im Boot", "Schiff von backbord!", "Motor überhitzt".
- Keine Fehler verstecken. Ein kleiner Fehler, sofort gemeldet, ist ungefährlich. Ein verschwiegener Fehler kann gefährlich werden.

## Sicherheitsbriefing vor dem Ablegen
Vor jedem Törn sollte der Skipper kurz erklären, wo die Rettungswesten liegen, wie der MOB-Alarm funktioniert, welche Leinen wo belegt sind und wer welche Aufgabe im Notfall übernimmt. Das dauert zehn Minuten und spart im Ernstfall viel Zeit.

## Verantwortung auf See
Die Verantwortung des Schiffsführers endet nicht an der Hafenmauer. Er muss ausreichend ausgeruht sein, die Wetterlage beurteilen und Wachen so planen, dass niemand übermüdet steuert.

> Merksatz: An Bord führt eine Person, alle anderen melden und handeln. Fragen und Warnungen sind immer erwünscht.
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
Wer die Begriffe kennt, versteht Anweisungen sofort und kann sich an Bord schneller orientieren. Viele Begriffe kommen aus der Zeit der Segelschiffe und sind heute noch im Gebrauch.

## Richtungen und Seiten
- **Bug** = vorn, **Heck** = hinten. Der Bug heißt auch Vorschiff, das Heck auch Achterschiff.
- **Steuerbord** = rechts (grünes Licht), **Backbord** = links (rotes Licht). Die Begriffe gelten bei Blick in Fahrtrichtung.
- **Luv** = die Seite, von der der Wind kommt. **Lee** = die abgewandte Seite. Ein Boot "luvt an", wenn es sich in den Wind dreht.
- **Längsschiffs** = in Richtung des Bootes, **querab** = rechtwinklig zur Längsachse.

## Maße, die man kennen sollte
- **LÜA** (Länge über alles) und **LWL** (Länge in der Wasserlinie): Die LWL bestimmt die Rumpfgeschwindigkeit.
- **Tiefgang:** Abstand zwischen Wasseroberfläche und tiefstem Punkt des Bootes, meist am Kiel. Für Wattfahrwasser entscheidend. Den Wert beim eigenen Boot im Datenblatt nachsehen.
- **Breite:** Maximale Breite des Rumpfes.

## Segel und Riggteile
- **Großsegel** am Mast, **Vorsegel** (Fock oder Genua) vorn. Die Genua überlappt den Mast, die Fock nicht.
- **Vorliek** (Vorderkante des Segels am Mast), **Achterliek** (hintere Kante), **Unterliek** (untere Kante am Baum).
- **Baum:** Querstange am Großsegel. Der Baum schwingt bei der Halse über.
- **Mast und Wanten:** Der Mast wird seitlich durch Wanten gehalten, nach vorne durch das Vorstag, nach hinten durch die Backstagen.
- **Traveller:** Schiene quer im Cockpit, mit der die Großschot verlagert wird. Damit lässt sich das Segel feinfühlig trimmen.

## Leinen und Beschläge
- **Schot:** Leine zum Trimmen eines Segels. **Fall:** Leine zum Hochziehen eines Segels.
- **Winsch:** Kurbeltrommel, mit der man Leinen dichtholt. **Klampe:** Belegpoller für Leinen.
- **Fender:** Puffer zwischen Boot und Steg oder anderem Boot. **Festmacher:** Leinen zum Festmachen.

## Bordbereiche
- **Cockpit:** Der Sitz- und Steuerbereich im Heck.
- **Niedergang:** Der Einstieg ins Innere, oft mit Schott.
- **Bilge:** Der tiefste Raum im Rumpf, in dem sich Wasser sammelt. Die Bilgenpumpe entleert ihn.
- **Ankerkasten:** Fach am Bug für Anker und Kette.

## Technik, die du kennen solltest
- Lage der **Seeventile**. Jeder Durchbruch unter der Wasserlinie hat ein Ventil, das bei Abfahrt offen sein muss, falls es Kühlwasser oder Toilette betrifft. Bei Unsicherheit den Skipper fragen.
- Die **Bilgenpumpe** mit Schalter und Handpumpe testen.
- Den **Motor** vor jeder Fahrt kontrollieren (Öl, Kühlwasser, Kraftstoff).
- Die **Gasflasche** nur öffnen, wenn sie gebraucht wird. Ventil am Herd und an der Flasche schließen, wenn nicht in Gebrauch.
- Wo liegen **Rettungswesten, Feuerlöscher, Erste-Hilfe-Kasten und Bootspapiere**?

> Merksatz: Ein Boot, das du kennst, ist sicherer als eines, das du nur fährst. Die Begriffe sind der Schlüssel zu schnellen Anweisungen.
`,
    quiz: {
      q: "Welche Seite ist Steuerbord?",
      options: ["Links", "Rechts", "Hinten"],
      answer: 1,
      why: "Steuerbord ist rechts, Backbord links. Merke: Steuerbord = grünes Licht, Backbord = rotes Licht."
    }
  },

  {
    id: "n04", module: "m1", title: "Bordalltag: Wache, Schlaf, Essen und Seekrankheit", minutes: 5,
    body: `
Auf einem mehrtägigen Törn ist der Alltag an Bord oft anstrengender als das Segeln selbst. Enge Räume, wenig Schlaf und Bewegung zehren. Wer den Alltag gut organisiert, bleibt leistungsfähig und sicher.

## Wachen und Schlaf
- Wachen laufen in festen Blöcken, oft zwei bis drei Stunden. Die Zeiten werden vorher festgelegt und an einer Stelle ausgehängt.
- Schlaf in der Koje sollte bewusst eingeplant werden. Ohrstöpsel und eine Augenmaske helfen, auch wenn der Motor läuft.
- **Müdigkeit ist das größte unterschätzte Risiko.** Wer übermüdet steuert, macht Fehler bei Kurs, Tonnen und Kommandos. Müdigkeit früh melden, nicht erst, wenn es nicht mehr geht.
- Die erste Nachtwache ist oft die schwerste, weil der Körper noch nicht auf Schlaf umgestellt hat.

## Seekrankheit verstehen
Die Seekrankheit entsteht, wenn der Gleichgewichtssinn im Innenohr und das Sehen nicht zusammenpassen. Die Augen sehen den ruhenden Innenraum, das Innenohr spürt die Bewegung. Das Gehirn bekommt widersprüchliche Signale.
- Die Anfälligkeit ist individuell. Manche Personen merken nie etwas, andere sind schon bei leichtem Seegang betroffen.
- Die Symptome sind Übelkeit, Blässe, Schwitzen, Müdigkeit und manchmal Erbrechen. Sie klingen ab, wenn der Körper sich angepasst hat oder das Boot ruhiger liegt.
- Die beste Vorbeugung ist, früh an Deck zu gehen, den Horizont zu fixieren und sich im Boot mittschiffs aufzuhalten, wo die Bewegung am geringsten ist.
- Ruhig schlafen und liegen hilft oft mehr als Bewegung. Wer beginnt, sich zu übergeben, sollte trotzdem Wasser trinken.
- Medikamente gegen Seekrankheit (z. B. mit Dimenhydrinat oder Scopolamin) müssen vor dem Törn mit Apotheke oder Arzt geklärt werden. Manche wirken müde, das ist bei Wachen wichtig.

## Essen und Wasser
- Einfache, energiereiche Kost, die man mit einer Hand essen kann: Brot, Nüsse, Obst, Müsliriegel.
- Den Gasherd nur mit geöffneter Gasflasche und in gesichertem Zustand benutzen. Die Flaschenventile nach jedem Kochen wieder schließen.
- Trinkwasser ist knapp. Als Faustregel rechnet man mit rund zwei bis drei Litern pro Person und Tag, bei Kälte und Arbeit eher mehr. Den Tankstand regelmäßig prüfen.
- Dehydrierung verstärkt Seekrankheit und Müdigkeit. Regelmäßig trinken, auch ohne Durst.

## Hygiene und Abfall
- Die Bordtoilette nur mit Wasser sparsam bedienen. Der Seeventil-Hebel muss dabei richtig stehen, sonst kann Wasser ins Boot laufen. Bei Unsicherheit den Skipper fragen.
- Müll sammeln und im Hafen entsorgen. Nichts über Bord werfen, auch keine Reste oder Papier.
- Abwasser aus Bordtoiletten darf auf See nur unter bestimmten Bedingungen eingeleitet werden, im Hafen gelten eigene Regeln. Die Vorschriften vor Ort nachlesen.

## Kleidung und Stauung
- Ölzeug und Schwimmweste im Cockpit griffbereit lagern. Die Crew sollte wissen, wo ihre Sachen liegen.
- Schwere Gegenstände niedrig und mittschiffs stauen. Lose Gegenstände sichern, sonst fliegen sie bei Krängung durchs Boot.

> Merksatz: Blick zum Horizont, kleine Happen, Wasser trinken. Müdigkeit und Übelkeit früh melden, das ist Teil der Sicherheit.
`,
    quiz: {
      q: "Was hilft gegen Seekrankheit am ehesten?",
      options: ["Blick zum Horizont und frische Luft an Deck", "Viel Alkohol zur Beruhigung", "Auf dem Bauch in der Koje bleiben"],
      answer: 0,
      why: "Der Horizont gleicht die widersprüchlichen Sinnesreize aus, frische Luft hilft zusätzlich. Alkohol verschlimmert die Lage."
    }
  },

  {
    id: "n29", module: "m1", title: "Knoten und Leinen", minutes: 5,
    body: `
Leinen sind das wichtigste Werkzeug an Bord. Ob Anlegen, Ankern, Reffen oder Sichern: Ohne sichere Knoten läuft nichts. Wenige Knoten reichen für fast alles, aber sie müssen sitzen und sich im Ernstfall schnell lösen lassen.

## Die wichtigsten Knoten
- **Palstek:** Eine feste Schlinge, die sich nicht zuzieht und trotz Last leicht zu öffnen ist. Er ist der Standard für Festmacher am Poller oder Ring. Der Palstek sollte immer so gelegt sein, dass die Schlinge fest bleibt, auch wenn die Leine nass ist.
- **Achtknoten:** Ein Stopperknoten am Leinenende, damit die Leine nicht durch eine Öse oder Rolle rutscht.
- **Webleine (Webstek):** Verbindet zwei Leinen, auch unterschiedlicher Stärke. Gut zum Anbinden von Fendern.
- **Mastwurf:** Befestigt eine Leine um einen Ring oder Pfosten. Geeignet für Fender, die man später verschieben möchte.
- **Belegen auf der Klampe:** Erst die Leine mehrfach in Achterform um die Hörner führen, dann mit einem halben Schlag oder einem Kreuzschlag abschließen. So hält die Leine und lässt sich trotzdem schnell lösen.

## Umgang mit Leinen
- Leinen nie um die Hand wickeln. Bei Zug können sich Finger einklemmen oder abgerissen werden.
- Beim Belegen nie den Zug mit der Hand halten. Die Winsch oder Klampe übernimmt die Last.
- Scheuerstellen früh erkennen. Eine scheuernde Leine am Steg oder an der Kante kann im Sturm reißen.
- Leinen trocken und sauber aufbewahren. Salz und Sand reiben die Fasern auf.
- Bei Leinen mit Schlingen und Enden: Enden nicht ungesichert lassen, sie können durch Schraubenwasser gefährlich in die Schraube geraten.

## Leinenarten
- **Vorleine:** Führt vom Bug zum Steg.
- **Achterleine:** Führt vom Heck zum Steg.
- **Springleine:** Diagonal vom Bug nach achtern oder vom Heck nach vorn. Sie verhindert das Vor- und Zurückrutschen.
- **Festmacher:** Allgemeiner Begriff für alle Leinen am Liegeplatz.

## Übung
Jede Person an Bord sollte den Palstek und den Belegknoten an der Klampe sicher beherrschen. Im Hafen einmal üben, bis man sie blind knüpfen kann.

> Merksatz: Der Palstek hält, der Achtknoten stoppt, die Klampe trägt. Kenne die drei und du kommst weit.
`,
    quiz: {
      q: "Welcher Knoten bildet eine feste Schlinge, die sich nicht zuzieht und sich trotzdem leicht lösen lässt?",
      options: ["Achtknoten", "Palstek", "Mastwurf"],
      answer: 1,
      why: "Der Palstek ist die klassische feste Schlinge für Festmacher. Der Achtknoten ist ein Stopperknoten, der Mastwurf dient zum Befestigen an Ringen."
    }
  }

);
