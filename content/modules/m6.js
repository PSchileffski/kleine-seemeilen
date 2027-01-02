// Modul 6: Sicherheit und Regeln
window.NUGGETS.push(

  {
    id: "n21", module: "m6", title: "Sicherheitsausrüstung und Pflichten", minutes: 5,
    body: `
Im Notfall hast du keine Zeit zu suchen. Lass dir jedes Teil zeigen und nimm es einmal selbst in die Hand.

## Rettungsweste
- **Automatik:** Im Wasser löst eine Tablette oder ein Drucksensor die Gaspatrone aus. Zusätzlich gibt es einen Handgriff und ein Mundstück.
- **Auftrieb:** 150 Newton sind für Küstenfahrt üblich. Mit schwerem Ölzeug und auf See sind 275 Newton besser, weil die Luft in der Kleidung das Umdrehen erschwert.
- **Schrittgurt:** Immer schließen. Ohne ihn rutscht die Weste im Wasser über den Kopf.
- **Prüfen:** Patrone handfest eingeschraubt und rostfrei? Auslöser grün und im Datum? Wartungsplakette gültig?
- **Zubehör:** Licht, Pfeife, Spraycap gegen Gischt und wenn möglich ein AIS-Notsender.

## Lifebelt, Lifeline, Strecktau
- **Lifebelt:** Gurtgeschirr mit Öse, meist in der Weste eingebaut.
- **Lifeline:** Die kurze Sicherheitsleine zwischen dir und dem Boot.
- **Strecktau:** Gurtband an Deck von vorn nach hinten. Dort pickst du die Lifeline ein und kannst dich bewegen.
- **Regel:** Einpicken an Strecktau oder festem Beschlag, nie an der Reling. So kurz wie möglich, denn die Leine soll verhindern, dass du über Bord gehst. Wer außenbords geschleppt wird, ist in Lebensgefahr.

## Feuer und Gas
- **Feuerlöscher:** Pulver löscht vieles, nimmt in der Kajüte aber Sicht und Atem. Standort und Prüfdatum merken.
- **Löschdecke:** Gehört griffbereit an die Pantry. Brennendes Fett wird erstickt, nie mit Wasser gelöscht.

## Signalmittel
- **Rote Handfackel:** Brennt rund eine Minute, sichtbar bei Tag und Nacht. Nach Lee halten.
- **Rote Fallschirmrakete:** Steigt etwa 300 Meter hoch und ist weit sichtbar. Erst zünden, wenn jemand sie sehen kann.
- **Rauch, orange:** Für den Tag, zeigt dem Hubschrauber auch den Wind.
- Alle haben ein Ablaufdatum. Lies die Anleitung an Land, nicht im Dunkeln.

## EPIRB und PLB
Beide senden über Satellit einen Notruf mit Position. Die **EPIRB** gehört zum Boot, der **PLB** zur Person. Sie müssen registriert sein, sonst weiß die Leitstelle nicht, wen sie sucht.

## Für euch beide
Jede Person muss allein wissen: Wo liegt was, wie geht es an, und wie setze ich einen Notruf ab? Geht das vor dem ersten Ablegen einmal gemeinsam durch.

> Merksatz: Weste mit Schrittgurt, kurz eingepickt. Ausrüstung zählt erst, wenn du sie im Dunkeln findest.
`,
    quiz: {
      q: "Wo pickst du deine Lifeline ein, wenn du nach vorn gehst?",
      options: ["An der Reling", "Am Strecktau oder an einem festen Beschlag", "An der Schot des Vorsegels"],
      answer: 1,
      why: "Reling und Schoten sind dafür nicht gebaut. Das Strecktau hält die Last und lässt dich trotzdem nach vorn gehen."
    }
  },

  {
    id: "n22", module: "m6", title: "Mann über Bord (MOB)", minutes: 5,
    body: `
Geht zu zweit eine Person über Bord, ist die andere **allein** mit Boot, Suche und Bergung. Bei 6 °C Wassertemperatur bleiben etwa zehn Minuten, in denen die Person im Wasser mithelfen kann. Deshalb gilt zuerst: niemand geht über Bord.

## Sofort, in dieser Reihenfolge
1. **Rufen** und Rettungsring oder Rettungskragen mit Licht werfen.
2. **Boot stoppen:** In den Wind drehen und das Vorsegel back stehen lassen. Jede Sekunde mit 6 Knoten sind drei Meter Abstand.
3. **MOB-Taste** am Plotter drücken.
4. **Notruf:** DSC-Taste, dann MAYDAY auf Kanal 16. Allein an Bord nicht abwarten, ob es auch so klappt. Absagen kann man später.
5. **Blick halten**, so gut es beim Steuern geht.

## Zurück zur Person
Die sichere Grundform für eine kleine Crew ist das Aufstoppen nahe bei der Person. Das Boot dreht sofort durch den Wind, umrundet die Person und nähert sich langsam **gegen den Wind**.

[Skizze]

- Zuerst prüfen, ob Leinen im Wasser hängen. Dann Motor starten, Vorsegel einrollen, Großschot fieren.
- Die Person mittschiffs neben das Boot bekommen, nicht ans Heck. Dort schlägt das Boot im Seegang.
- **Auskuppeln**, sobald sie nah am Boot ist. Der Propeller darf nicht drehen.

Welches Manöver zu eurem Boot passt, legt der Skipper fest. Die in Büchern genannte Williamson-Kurve ist für große Maschinenschiffe gedacht und ersetzt das nicht.

## An Bord holen: der schwierigste Teil
Eine nasse Person im Ölzeug bekommst du nicht mit Muskelkraft über die Reling. Plant das vorher:
- Zuerst **festmachen**, mit Leine oder Bergeschlinge. Dann ist sie nicht mehr weg.
- Solange sie Kraft hat: Badeleiter, im Seegang mit Vorsicht.
- Sonst: Großfall oder Talje in die Bergeschlinge und mit der **Winsch** heben.
- Möglichst waagerecht bergen und danach liegen lassen.
- Nie hinterherspringen.

## Üben, bevor es losgeht
Übt im Grevelingen mit einem Fender und einem Eimer als Treibanker. Jede Person macht das Manöver einmal **allein**, die andere schaut nur zu. Probiert im Hafen auch das Hochwinschen aus.

> Merksatz: Werfen, stoppen, Taste, MAYDAY. Und vorher: einpicken, damit es nicht passiert.
`,
    quiz: {
      q: "Ihr seid zu zweit, eine Person fällt über Bord. Wann setzt die andere den Notruf ab?",
      options: ["Erst wenn zwei Anläufe gescheitert sind", "Sofort nach Rufen, Stoppen und MOB-Taste", "Gar nicht, solange die Person sichtbar ist"],
      answer: 1,
      why: "Mann über Bord ist Lebensgefahr, und allein ist die Bergung schwer. Ein MAYDAY kann man zurücknehmen, verlorene Minuten nicht."
    }
  },

  {
    id: "n23", module: "m6", title: "Funk und Notruf", minutes: 5,
    body: `
Das UKW-Funkgerät erreicht alle in der Umgebung zugleich, auch das Schiff drei Meilen weiter. Das Handy kann das nicht, und sein Netz reißt auf See ab. Jede Person an Bord muss einen Notruf absetzen können. Im Notfall darf das auch jemand ohne Funkzeugnis.

## Kanäle
- **Kanal 16:** Notruf, Dringlichkeit, Anruf. Auf See immer mithören.
- **Kanal 70:** Nur für den digitalen Ruf (DSC), dort wird nie gesprochen.
- **Revierkanäle:** Verkehrszentralen, Häfen und Schleusen. Auf eurer Route zum Beispiel Kanal 3 an der Maasmündung und 13, 2, 3 und 12 im Nord-Ostsee-Kanal.

## Die drei Stufen
- **MAYDAY:** Unmittelbare Lebensgefahr für Mensch oder Schiff. Feuer, Sinken, Mann über Bord.
- **PAN PAN:** Dringend, aber keine unmittelbare Gefahr. Motor- oder Ruderausfall ohne Legerwall, Verletzung.
- **SÉCURITÉ:** Warnung an andere, zum Beispiel vor einem treibenden Container.

## So läuft ein MAYDAY
1. Klappe über der roten **DISTRESS-Taste** öffnen und drücken, bis der Alarm bestätigt wird. Position und Kennung gehen automatisch hinaus.
2. Kurz warten, dann auf Kanal 16 mit hoher Leistung sprechen:

MAYDAY, MAYDAY, MAYDAY
Hier ist (dreimal Bootsname), Rufzeichen, MMSI

MAYDAY (Bootsname), Rufzeichen, MMSI
Position: ...
Was ist passiert: ...
Welche Hilfe wird gebraucht: ...
Personen an Bord: ...
Over

3. Zuhören. Kommt nichts, wiederholen.

[Skizze]

Auf Englisch sind die Kernsätze kurz: "This is", "Position", "Man over board", "We are sinking", "We are on fire", "Two persons on board", "I require immediate assistance".

## Position durchgeben
Ziffern einzeln sprechen, erst Breite, dann Länge: "Five four degrees, one zero decimal five minutes North". Hilfreich ist zusätzlich eine Angabe wie "fünf Meilen westlich von Helgoland".

## Wer antwortet
- **Deutschland:** Bremen Rescue (Seenotretter). Mit deutschem Handynetz auch über die Kurzwahl **124 124**.
- **Niederlande:** Netherlands Coastguard. Über das Handy **112**.
- Das Telefon ist nur der zweite Weg, zum Beispiel wenn der Funk ausgefallen ist.

## Sprechen
Taste drücken, eine Sekunde warten, ruhig sprechen, loslassen. "Over" heißt: Ich erwarte Antwort. "Out" heißt: Gespräch beendet. Nie beides zusammen. Namen mit dem internationalen Alphabet buchstabieren, also Alfa, Bravo, Charlie.

> Merksatz: Rote Taste, dann Kanal 16: Wer, wo, was, wie viele. Eine Karte mit euren Bootsdaten gehört neben das Gerät.
`,
    quiz: {
      q: "Euer Boot nimmt schnell Wasser, das Funkgerät hat DSC. Was ist die richtige Reihenfolge?",
      options: ["Erst die Werft anrufen, dann Kanal 16", "DISTRESS-Taste drücken, danach MAYDAY auf Kanal 16 sprechen", "Auf Kanal 70 um Hilfe rufen"],
      answer: 1,
      why: "Der digitale Alarm überträgt Kennung und Position und macht alle aufmerksam. Danach folgt der Sprechruf auf 16. Auf Kanal 70 wird nicht gesprochen."
    }
  },

  {
    id: "n24", module: "m6", title: "Ausweichen: Wer muss weichen?", minutes: 5,
    body: `
Auf See heißen die Regeln **Kollisionsverhütungsregeln (KVR)**. In deutschen Revieren gilt zusätzlich die Seeschifffahrtsstraßen-Ordnung, und die ändert für euch Wichtiges.

## Droht eine Kollision?
Peile das andere Schiff über eine Relingsstütze oder mit dem Kompass. Bleibt die Peilung **gleich**, während es näher kommt, besteht Kollisionsgefahr. Wandert es deutlich nach vorn oder hinten aus, geht es gut.

## Was bist du gerade?
- **Nur Segel:** Segelfahrzeug.
- **Motor eingekuppelt, auch mit Segeln:** Maschinenfahrzeug. Der Segelvorrang entfällt. Am Tag vorn einen schwarzen Kegel zeigen, Spitze unten.

## Die Grundfälle

[Skizze]

- **Zwei Maschinenfahrzeuge kreuzen:** Wer das andere an **Steuerbord** hat, weicht aus und fährt möglichst hinter ihm durch.
- **Entgegengesetzte Kurse unter Motor:** Beide ändern nach Steuerbord.
- **Zwei Segler, Wind von verschiedenen Seiten:** Wer den Wind von **Backbord** hat, weicht aus.
- **Zwei Segler, Wind von derselben Seite:** Wer in Luv ist, weicht aus.
- **Segler und Maschinenfahrzeug:** Auf freier See weicht das Maschinenfahrzeug aus. Nicht aber, wenn es manövrierbehindert ist oder fischt.
- **Überholen:** Wer überholt, weicht immer aus, auch unter Segeln.

## Ausnahmen, die für euch ständig gelten
- **Im Fahrwasser** deutscher Seeschifffahrtsstraßen, also Elbe, Ems und Kieler Förde, hat Vorfahrt, wer dem Fahrwasser folgt. Wer quert oder einfährt, wartet. Das gilt **auch für Segler**.
- **Große Schiffe** in engen Rinnen und Verkehrstrennungsgebieten dürft ihr nicht behindern.
- Auf der Elbe deshalb außerhalb der Tonnenreihe bleiben, wo die Tiefe reicht.

## Richtig ausweichen
- **Früh, deutlich, in einem Zug.** Eine große Kursänderung sieht man drüben, viele kleine nicht.
- Wer Kurs halten muss, hält Kurs und Fahrt, damit der andere planen kann.
- Weicht der andere nicht aus, musst du selbst handeln. Unter Motor dann nicht nach Backbord gegen ein Schiff an deiner Backbordseite drehen.

## Praktisch denken
Ein Frachter mit 15 Knoten legt eine Seemeile in vier Minuten zurück. Von seiner Brücke seht ihr klein aus, im Seegang vielleicht gar nicht. Bleibt so weit weg, dass die Frage nach der Vorfahrt nicht entsteht.

> Merksatz: Stehende Peilung heißt Gefahr. Früh und deutlich handeln. Im Fahrwasser hat Vorfahrt, wer ihm folgt.
`,
    quiz: {
      q: "Ihr segelt ohne Motor und wollt das Fahrwasser der Elbe queren. Ein Frachter folgt dem Fahrwasser. Wer wartet?",
      options: ["Der Frachter, weil Segler Vorrang haben", "Ihr, weil ihr das Fahrwasser quert", "Wer langsamer ist"],
      answer: 1,
      why: "Auf deutschen Seeschifffahrtsstraßen hat Vorfahrt, wer dem Fahrwasser folgt. Der Segelvorrang der freien See gilt hier nicht."
    }
  },

  {
    id: "n25", module: "m6", title: "Nachtfahrt: Lichter, Ausguck und Nebel", minutes: 5,
    body: `
Auch ohne geplante Nachtfahrt werdet ihr im Dunkeln unterwegs sein: beim Start vor Sonnenaufgang oder wenn eine Etappe länger dauert. Lichter müssen von Sonnenuntergang bis Sonnenaufgang und bei schlechter Sicht an sein.

## Welche Lichter führt ihr?
- **Unter Segeln:** Seitenlichter und Hecklicht. **Oder** stattdessen die Dreifarbenlaterne im Masttopp. Nie beides zusammen.
- **Unter Motor, auch mit Segeln:** Seitenlichter, Hecklicht und dazu das weiße **Dampferlicht** vorn am Mast. Die Dreifarbenlaterne bleibt dann aus.
- **Vor Anker:** Ein weißes Rundumlicht.

Das Dampferlicht über den Seitenlichtern sagt also: Motor läuft.

## Was siehst du da draußen?

[Skizze]

- **Rot und Grün zugleich:** Es kommt genau auf dich zu.
- **Nur Rot:** Du siehst seine Backbordseite. Von dir aus fährt es nach links.
- **Nur Grün:** Du siehst seine Steuerbordseite. Von dir aus fährt es nach rechts.
- **Nur Weiß:** Hecklicht, Ankerlieger oder ein kleines Boot.
- **Zwei weiße Lichter übereinander versetzt:** Großes Schiff. Das vordere ist niedriger. Stehen beide genau übereinander, kommt es auf dich zu.
- **Fischer und Schlepper** zeigen zusätzliche Lichter. Großen Abstand halten, sie ziehen Netze oder Leinen.

## Dunkler Start am Morgen
- Alles am Abend vorbereiten: Route, Wetter, Strom, Kleidung, Frühstück.
- Lichter vor dem Ablegen einschalten und draußen **ansehen**.
- Die Augen brauchen 20 bis 30 Minuten, bis sie sich angepasst haben. Plotter dimmen, nur Rotlicht, kein Handy.
- Im Hafen langsam fahren. Unbeleuchtete Tonnen mit der Handlampe suchen und in der Karte abhaken.
- Weste an, eingepickt ab dem Kai.

## Ankunft in der Dämmerung
Vor Hafenlichtern gehen Tonnenfeuer leicht unter. Ist die Einfahrt unbekannt, schwierig oder der Wind auflandig, ist Warten auf See oder ein anderer Hafen oft besser. Der Nord-Ostsee-Kanal ist für Sportboote außerhalb der Tagfahrzeiten gesperrt.

## Nebel
Im März ist Nebel über kaltem Wasser häufig. Bei dichtem Nebel nicht auslaufen. Erwischt es euch unterwegs:
- Fahrt verringern, Lichter an, Westen an, Motor startklar.
- Heraus aus Fahrwassern, in flacheres Wasser, wo große Schiffe nicht hinkommen.
- Schallsignal mindestens alle zwei Minuten: unter Motor **ein langer Ton**, unter Segeln **lang, kurz, kurz**.
- Im Nebel gibt es kein Wegerecht für Segler. Alle fahren vorsichtig.

> Merksatz: Rot und Grün zugleich heißt: Er kommt auf dich zu. Dampferlicht an, sobald der Motor läuft.
`,
    quiz: {
      q: "Du siehst im Dunkeln ein weißes Licht und darunter ein rotes. Was ist das?",
      options: ["Ein Maschinenfahrzeug, das von dir aus nach links fährt", "Ein Segler, der genau auf dich zukommt", "Ein Schiff vor Anker"],
      answer: 0,
      why: "Weiß über Farbe heißt Maschinenfahrzeug. Rot ist seine Backbordseite, sein Bug zeigt also von dir aus nach links."
    }
  },

  {
    id: "n35", module: "m6", title: "Notfälle an Bord: Feuer, Leck, Grundberührung", minutes: 5,
    body: `
Die meisten Notfälle beginnen klein. Wer die ersten Handgriffe kennt, stoppt sie früh. Zu zweit gilt dabei immer: Eine Person bekämpft das Problem, die andere hält das Boot sicher und setzt den Funkspruch ab. Zuerst ziehen beide die Westen an.

## Feuer an Bord
- **Feuer melden:** Laut rufen, damit die Crew sofort reagiert.
- **Gas schließen:** Gasflasche und Herd-Ventil zudrehen, wenn möglich.
- **Strom aus:** Hauptschalter der Batterie ausschalten, Motor abstellen.
- **Löschen:** Von unten in die Glut, in kurzen Stößen. Brennendes Fett mit Deckel oder Löschdecke ersticken, nie Wasser.
- **Motorraum:** Klappe nicht aufreißen, sonst bekommt das Feuer Luft. Durch die Löschöffnung löschen, wenn es eine gibt.
- **Luft wegnehmen:** Luken schließen. Nicht in den Rauch hineingehen, er macht in wenigen Atemzügen bewusstlos.
- **Notruf:** Frühzeitig absetzen, bevor das Feuer nicht mehr kontrollierbar ist.
- **Boot verlassen:** Nur, wenn es nicht mehr zu halten ist. Notruf, Handfunkgerät und Seenotmittel mitnehmen.

## Wassereinbruch (Leck)
- **Wasser probieren:** Süß heißt, es kommt aus dem Tank. Salzig heißt Leck. Im Kanal und in den Binnengewässern hilft der Test nicht.
- **Alle Seeventile schließen**, dann suchen: Schläuche und Schellen, Toilette, Logge, Ruder, Antrieb.
- **Pumpen:** Alle Pumpen an, dazu Eimer.
- **Abdichten:** Holzpfropfen in defekte Durchlässe, sonst Kissen oder Tuch fest gegen das Loch drücken. Schon das bremst den Zufluss stark.
- **Hilfe rufen:** Bei Wasser, das schneller steigt als die Pumpe fördert, sofort Notruf absetzen.

## Grundberührung
- **Zuerst die Uhr:** Steigt das Wasser, kommt ihr bald frei. Fällt es, zählen Minuten.
- **Sofort zurück**, dorthin, wo es tief war. Segel weg, wenn sie das Boot weiter auf den Grund drücken.
- **Krängen:** Gewicht nach Lee oder Segel dicht. Ein schräges Kielboot hat weniger Tiefgang.
- **Kühlwasser beobachten:** Der Motor saugt leicht Sand an.
- **Sitzt ihr fest:** Anker ins tiefe Wasser ausbringen und auf die Flut warten. Luken schließen. Bei Brandung oder auflandigem Wind sofort MAYDAY.
- **Schaden prüfen:** Nach dem Freikommen Rumpf, Ruder und Propeller kontrollieren. Wasser im Rumpf ist ein Hinweis auf Schaden.

## Ruderausfall
Oft ist nur die Radsteuerung defekt, nicht das Ruder. Dafür gibt es die **Notpinne**. Lasst euch zeigen, wo sie liegt und wie sie aufgesteckt wird. Ist das Ruder selbst verloren, bremst ein nachgeschleppter Eimer an Backbord oder Steuerbord und dreht das Boot etwas. Dazu PAN PAN, am Legerwall MAYDAY.

## Mastbruch
Der gebrochene Mast schlägt im Wasser gegen den Rumpf und kann ihn durchstoßen. Sichern, wenn es geht, sonst Bolzen ziehen oder Drähte kappen. **Motor erst starten, wenn keine Leine und kein Draht mehr im Wasser hängt.** Die UKW-Antenne ist mit dem Mast weg, deshalb braucht es Handfunkgerät oder Notantenne.

## Maschinenausfall in einer Engstelle
Restfahrt nutzen und aus dem Fahrwasser steuern, Vorsegel ausrollen. Reicht das nicht, ankern. Dann Verkehrszentrale auf dem Revierkanal informieren.

> Merksatz: Westen an, Funkspruch früh, dann handeln. Bei Feuer Gas und Luft weg, bei Wasser Ventile zu, auf Grund zuerst auf die Uhr sehen.
`,
    quiz: {
      q: "Bei einem Feuer an Bord: Was ist die erste Maßnahme, die das Risiko senkt?",
      options: ["Die Kabine mit Wasser fluten", "Gasflasche und Strom abschalten", "Den Notruf nicht absetzen, bis das Feuer gelöscht ist"],
      answer: 1,
      why: "Gas und Strom zu unterbrechen nimmt dem Feuer Nahrung und verhindert Explosion und Kurzschluss. Der Notruf gehört früh dazu."
    }
  },

  {
    id: "n36", module: "m6", title: "Verkehrstrennungsgebiete (VTG)", minutes: 5,
    body: `
Vor den großen Häfen fahren Frachter auf getrennten Spuren, wie auf einer Autobahn. Diese Gebiete heißen **Verkehrstrennungsgebiete (VTG)**, auf Englisch Traffic Separation Scheme (TSS). In der Karte sind sie magenta eingezeichnet.

## Aufbau
- **Einbahnwege:** Jede Spur hat eine feste Richtung. Gefahren wird rechts.
- **Trennzone:** Der Streifen dazwischen. Dort fährt man nicht entlang.
- **Küstenverkehrszone:** Der Bereich zwischen VTG und Küste. **Boote unter 20 Metern und Segler dürfen sie benutzen**, und dort gehört ihr hin.

[Skizze]

## Die Regeln für euch
- Große Schiffe auf ihrem Einbahnweg **nicht behindern**. Das gilt für alle Segelboote und für alle Boote unter 20 Metern.
- Queren möglichst vermeiden. Wenn es sein muss, dann mit dem **Bug im rechten Winkel** zur Verkehrsrichtung.
- Maßgeblich ist, wohin der **Bug** zeigt, nicht der Kurs über Grund. Strom wird nicht ausgeglichen. So seid ihr am schnellsten durch, und die Brücke sieht klar eure Seite.
- Nicht ankern und nicht in der Trennzone entlangfahren.

## Auf eurer Strecke
- **Maasmündung und IJmuiden:** Zufahrten mit eigenen VTG weiter draußen. Küstennah quert ihr nur die Hafenzufahrt. Für die Maas gibt es die empfohlene Route.
- **Vlieland bis Borkum:** Das große VTG liegt seewärts. Die geplante Route verläuft näher an den Inseln, in der Küstenverkehrszone.
- **Borkum bis Helgoland:** Hier kreuzt ihr den Verkehr zu Jade, Weser und Elbe. Das ist der Abschnitt mit der höchsten Aufmerksamkeit.

Die genauen Grenzen ändern sich. Zeichnet sie vorher aus der aktuellen Karte in euren Plan ein. Windparks sind zusätzlich gesperrt oder nur unter Bedingungen befahrbar.

## Eine Querung planen
1. Wie breit ist die Spur, wie lange brauchen wir? Bei 5 Knoten dauern drei Seemeilen 36 Minuten.
2. Motor an, wenn der Wind nicht für zügige Fahrt reicht.
3. Im AIS und mit Ausguck zuerst nach links schauen, nach der Trennzone nach rechts.
4. Nur bei guter Sicht. Bei Nebel nicht queren.
5. Im Zweifel vorher aufstoppen und das Schiff vorbeilassen.

> Merksatz: Küstenverkehrszone nutzen. Wenn queren, dann Bug im rechten Winkel, zügig, und niemanden behindern.
`,
    quiz: {
      q: "Ihr quert einen Einbahnweg, und der Strom versetzt euch seitlich. Was macht ihr?",
      options: ["Vorhalten, damit der Kurs über Grund genau rechtwinklig ist", "Den Bug rechtwinklig zur Verkehrsrichtung halten und den Versatz hinnehmen", "In der Trennzone auf die Kenterung warten"],
      answer: 1,
      why: "Nach den Regeln zählt die Richtung, in die der Bug zeigt. So ist die Querung am kürzesten und für andere gut erkennbar."
    }
  }

);
