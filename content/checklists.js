// Checklisten für typische Situationen an Bord. Keine Backticks im Text verwenden.
// Sie ersetzen weder Gezeitentafel, Seekarte, Kanalvorschrift noch die Anweisungen des Schiffsführers.

window.CHECKLISTS = [

  {
    id: "cl-vor-toern",
    title: "Vor dem Törn: Papiere und Ausrüstung",
    intro: "Einmal vor der Reise durchgehen, möglichst gemeinsam mit dem Schiffsführer.",
    items: [
      "Schiffspapiere, Ausweise und Versicherungsnachweis an Bord, Kopien digital gespeichert",
      "Führerschein und Funkzeugnisse (SRC und UBI) an Bord, dazu die Zuteilungsurkunde für das Funkgerät",
      "Nationalflagge, niederländische Gastlandflagge und schwarzer Kegel an Bord",
      "Niederländische Binnenordnung (BPR) an Bord, ATIS-Umschaltung am Funkgerät geklärt",
      "Rettungswesten geprüft: Patrone fest, Auslöser im Datum, Schrittgurt eingestellt",
      "Lifebelts und Lifelines vorhanden, Befestigungspunkte bekannt",
      "Feuerlöscher mit Prüfdatum und bekanntem Standort",
      "Signalmittel (Handfackeln, Rauchsignal) mit gültigem Verfallsdatum",
      "Erste-Hilfe-Kasten vollständig, Mittel gegen Seekrankheit vorab geklärt",
      "UKW-Gerät mit Probeanruf geprüft, MMSI richtig programmiert, Notrufkarte daneben",
      "Handy in wasserdichter Tasche, Notrufnummern auf Papier notiert",
      "Seekarten und Gezeitentafeln aktuell an Bord, Papier als Reserve",
      "Motor: Ölstand, Kühlwasser, Kraftstoff und Keilriemen geprüft",
      "Bilgenpumpe automatisch und von Hand getestet",
      "Anker, Leinen und Fender klar und griffbereit",
      "Sperrungen und Betriebszeiten der Schleusen und Brücken abgerufen",
      "Mann-über-Bord-Manöver und Bergung von beiden einzeln geübt"
    ]
  },

  {
    id: "cl-tagesstart",
    title: "Tagesstart: Wetter und Tidenplan",
    intro: "Jeden Morgen vor dem Ablegen.",
    items: [
      "Wettervorhersage für den Tag und die nächsten zwei Tage gelesen (Wind, Böen, Richtungswechsel)",
      "Barometer beobachtet: Fällt der Druck schnell, Hafenoptionen neu prüfen",
      "HW- und NW-Zeiten für Ablegen, Engstellen und Ankunft notiert",
      "Strom an den Engstellen geprüft (Richtung, Kenterung)",
      "Etappenziel und Ausweichhafen festgelegt",
      "Umkehrpunkt mit Uhrzeit festgelegt, Ausweichhafen bei diesem Wind anlaufbar",
      "Wachplan und Aufgaben im Notfall abgesprochen, Person an Land kennt Ziel und Ankunftszeit",
      "Logbuch begonnen: Datum, Uhrzeit, Position, Wind"
    ]
  },

  {
    id: "cl-ablegen",
    title: "Ablegen",
    intro: "Vor jedem Ablegen, auch bei kurzen Schlägen im Hafen.",
    items: [
      "Leinen und Fender klar, Ablegeweg frei",
      "Seeventil offen, Motor läuft, Kühlwasser kommt aus dem Auspuff",
      "Gänge vorwärts und rückwärts kurz kontrolliert",
      "Umgebung beobachtet: Wind, Strom, Fahrwasser und Gegenverkehr",
      "Kommandos mit dem Schiffsführer abgesprochen",
      "Rettungswesten an, Schrittgurt geschlossen",
      "Nach dem Ablegen: Ausguck auf Tonnen und Schiffe, alle Leinen und Fender an Deck"
    ]
  },

  {
    id: "cl-wache",
    title: "Wachübergabe",
    intro: "Beim Wechsel zwischen den Wachen, damit die nächste Wache sofort weiß, wo ihr seid.",
    items: [
      "Position, Kurs, Geschwindigkeit und nächste Tonne genannt",
      "Wind, Strom und Wetterlage kurz beschrieben",
      "Schiffsverkehr und Auffälligkeiten gemeldet",
      "Motor- und Segelstatus genannt (Motor an? Reff drin?)",
      "Erwartete Änderungen genannt (Tonnenwechsel, Kanal, Wetter)",
      "Übergabe bestätigt, Logbuch ergänzt"
    ]
  },

  {
    id: "cl-mob",
    title: "Mann über Bord: Sofortmaßnahmen",
    intro: "Nicht nachlesen, sondern einüben. Jede Person an Bord sollte diese Reihenfolge kennen.",
    items: [
      "Rufen: „Mann über Bord!“, Rettungsmittel mit Licht werfen",
      "Boot sofort stoppen: in den Wind drehen, Vorsegel back",
      "MOB-Taste am Plotter drücken",
      "DISTRESS-Taste, dann MAYDAY auf Kanal 16",
      "Person im Blick behalten",
      "Keine Leine im Wasser? Motor an, Segel weg, von Lee langsam gegen den Wind anfahren",
      "Auskuppeln, Person mittschiffs mit Leine sichern",
      "Mit Bergeschlinge und Winsch möglichst waagerecht an Bord holen",
      "Liegen lassen, vor Wind schützen, langsam wärmen, ärztlichen Rat über Funk holen"
    ]
  },

  {
    id: "cl-notruf",
    title: "Notruf absetzen (UKW Kanal 16)",
    intro: "Schritt für Schritt, ruhig und vollständig.",
    items: [
      "Klappe auf, DISTRESS-Taste drücken, bis der Alarm kommt",
      "Kanal 16, hohe Leistung (25 W)",
      "Dreimal „MAYDAY“ (bei Lebensgefahr) oder „PAN-PAN“ (dringend, nicht lebensbedrohlich)",
      "„Hier ist“, dreimal Bootsname, Rufzeichen und MMSI, dann noch einmal „MAYDAY“ und Bootsname",
      "Position in Grad und Minuten, Ziffern einzeln",
      "Art der Not (z. B. Feuer, Leck, Mann über Bord)",
      "Anzahl der Personen an Bord und deren Zustand",
      "Benötigte Hilfe nennen, zum Schluss „Over“",
      "Auf Antwort warten, ohne Antwort wiederholen",
      "Zusätzlich möglich: 112, in Deutschland Seenotretter 124 124"
    ]
  },

  {
    id: "cl-kanal",
    title: "Passage Nord-Ostsee-Kanal",
    intro: "Vor und während der Kanalfahrt. Die aktuellen Vorschriften gehen immer vor.",
    items: [
      "Aktuelles Merkblatt für Sportboote gelesen, Diesel reicht für gut acht Stunden",
      "Tagfahrzeit und Sicht passen, Liegestelle für die Nacht ausgesucht",
      "Im Warteraum gewartet, auf Kanal 13 gemeldet (von Kiel kommend Kanal 12)",
      "Unterbrochenes weißes Licht abgewartet, erst dann eingefahren",
      "Fender ganz tief, Leinen vorn und hinten klar, Westen an",
      "In der Schleuse Leinen in der Hand, kein Feuer, nicht rauchen",
      "Kanal 2 bis Breiholz mitgehört, danach Kanal 3",
      "Höchstens 12 km/h, ganz rechts, von Hand gesteuert",
      "Drei rote Lichter an einer Weiche: halten"
    ]
  },

  {
    id: "cl-reffen",
    title: "Vor Starkwind: Reffen und Sichern",
    intro: "Wenn Böen über Windstärke 6 erwartet werden oder der Seegang zunimmt.",
    items: [
      "Rechtzeitig gereffte Segel gesetzt, Vorsegel verkleinert",
      "Deck aufgeräumt und gesichert, unter Deck alles verstaut, Gas zu",
      "Luken und Niedergänge geschlossen",
      "Lifebelts angelegt, Lifelines eingepickt, Rettungswesten an",
      "Motor betriebsbereit, Notfallplan mit der Crew abgesprochen",
      "Abstand zur Küste in Lee vergrößert, kein Seegatt als Ausweichhafen eingeplant"
    ]
  },

  {
    id: "cl-nacht",
    title: "Fahren im Dunkeln",
    intro: "Vor einem Start vor Sonnenaufgang oder wenn die Ankunft nach Sonnenuntergang liegt.",
    items: [
      "Lichter von außen angesehen: unter Segeln Seitenlichter und Hecklicht oder Dreifarbenlaterne, unter Motor zusätzlich Dampferlicht und keine Dreifarbenlaterne",
      "Rotlicht im Cockpit, Augen haben sich eingewöhnt",
      "Ausguck in festen Abständen, AIS und Radar aktiv, falls vorhanden",
      "Route im Plotter oder auf Papier vorbereitet, Kartenlicht rot",
      "Warme Kleidung, Mützen, Handschuhe und Getränke griffbereit",
      "Wachplan und Schlafzeiten abgestimmt, Müdigkeit wird früh gemeldet",
      "Westen an und eingepickt, niemand geht allein nach vorn"
    ]
  },

  {
    id: "cl-anlegen",
    title: "Ankunft und Festmachen",
    intro: "Vor dem Hafen und beim Anlegen.",
    items: [
      "Einfahrt, Wassertiefe, Strom und Schwell für die Ankunftszeit geprüft",
      "Hafen per Funk oder Telefon angefragt, Liegeplatz bekannt",
      "Fender an beiden Seiten, Leinen klar (Vorleine, Achterleine, Springleine)",
      "Abgesprochen: wer steuert, welche Leine zuerst, was bei Abbruch passiert",
      "Gegen Wind oder Strom langsam angelegt",
      "Vorleine, Achterleine und Springs fest, genug Länge für den Tidenhub",
      "Motor aus, Gasflasche zu, Landstrom angeschlossen",
      "Logbuch ergänzt, Person an Land informiert"
    ]
  },

  {
    id: "cl-maas",
    title: "Maasmündung queren",
    intro: "Etappe 2, vor der Tonne MV. Die Hinweise des Hafens Rotterdam gehen vor.",
    items: [
      "Sicht gut, keine Nebelgefahr für die nächste Stunde",
      "Motor läuft oder ist sofort startklar",
      "AIS und Ausguck: ein- und auslaufende Schiffe erfasst",
      "An der Tonne MV auf Kanal 3 gemeldet: Name, Position, Richtung Nord",
      "Kanal 3 bleibt bis zum Ende der Querung an",
      "Gerade und zügig zur Tonne MN1, nicht kreuzen",
      "Im Zweifel gewartet und hinter dem Schiff gequert"
    ]
  },

  {
    id: "cl-nebel",
    title: "Nebel unterwegs",
    intro: "Wenn die Sicht schlechter wird. Bei dichtem Nebel im Hafen bleiben.",
    items: [
      "Fahrt verringert, Position in der Karte eingetragen",
      "Lichter an, Westen an, Radarreflektor gesetzt",
      "Aus Fahrwasser und Schifffahrtsweg heraus, in flacheres Wasser",
      "Schallsignal alle zwei Minuten: Motor lang, Segel lang-kurz-kurz",
      "Eine Person nur für Ausguck und Gehör",
      "Revierkanal und Kanal 16 mitgehört",
      "Hafen nur anlaufen, wenn die Einfahrt sicher zu finden ist, sonst ankern oder warten"
    ]
  },

  {
    id: "cl-feuer-leck",
    title: "Feuer oder Wasser im Boot",
    intro: "Nicht nachlesen, sondern einüben. Eine Person bekämpft, die andere funkt und steuert.",
    items: [
      "Beide Personen Westen an, an Deck melden",
      "Funkspruch früh: DISTRESS-Taste und MAYDAY bei unmittelbarer Gefahr",
      "Feuer: Gasflasche zu, Motor und Hauptschalter aus, Luken zu",
      "Feuer: Fett mit Deckel oder Löschdecke ersticken, nie Wasser",
      "Wasser: alle Pumpen an, alle Seeventile zu",
      "Wasser: Leck suchen, mit Pfropfen, Kissen oder Tuch bremsen",
      "Handfunkgerät, Seenotmittel und warme Kleidung bereitgelegt"
    ]
  }

];
