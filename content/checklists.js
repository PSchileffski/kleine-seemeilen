// Checklisten für typische Situationen an Bord. Keine Backticks im Text verwenden.
// Sie ersetzen weder Gezeitentafel, Seekarte, Kanalvorschrift noch die Anweisungen des Schiffsführers.

window.CHECKLISTS = [

  {
    id: "cl-vor-toern",
    title: "Vor dem Törn: Papiere und Ausrüstung",
    intro: "Einmal vor der Reise durchgehen, möglichst gemeinsam mit dem Schiffsführer.",
    items: [
      "Schiffspapiere, Versicherungsnachweis und Flagge an Bord, Kopien digital gespeichert",
      "Führerschein des Schiffsführers geprüft, Gültigkeit für die Strecke bekannt",
      "Rettungswesten für alle Personen, Auslösung und Gurte funktionsgeprüft",
      "Lifebelts und Lifelines vorhanden, Befestigungspunkte bekannt",
      "Feuerlöscher mit Prüfdatum und bekanntem Standort",
      "Signalmittel (Handfackeln, Rauchsignal) mit gültigem Verfallsdatum",
      "Erste-Hilfe-Kasten vollständig, Mittel gegen Seekrankheit vorab geklärt",
      "UKW-Gerät geprüft, Kanal 16 eingestellt, ggf. DSC mit MMSI",
      "Handy in wasserdichter Tasche, Notrufnummern auf Papier notiert",
      "Seekarten und Gezeitentafeln aktuell an Bord, Papier als Backup",
      "Motor: Ölstand, Kühlwasser, Kraftstoff und Keilriemen geprüft",
      "Bilgenpumpe automatisch und von Hand getestet",
      "Anker, Leinen und Fender klar und griffbereit"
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
      "Crew-Briefing: Wachplan, Aufgaben bei Notfällen und Ansprechpartner abgesprochen",
      "Logbuch begonnen: Datum, Uhrzeit, Position, Wind"
    ]
  },

  {
    id: "cl-ablegen",
    title: "Ablegen",
    intro: "Vor jedem Ablegen, auch bei kurzen Schlägen im Hafen.",
    items: [
      "Leinen und Fender klar, Ablegeweg frei",
      "Motor warm gelaufen, Kühlwasser fließt, keine Warnungen",
      "Gänge vorwärts und rückwärts kurz kontrolliert",
      "Umgebung beobachtet: Wind, Strom, Fahrwasser und Gegenverkehr",
      "Kommandos mit dem Schiffsführer abgesprochen",
      "Bei Seegang: Schwimmwesten an Deck angelegt",
      "Nach dem Ablegen: Ausguck auf Tonnen und Schiffe, Leinen eingeholt"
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
      "Rufen: „Mann über Bord, Backbord!“ (bzw. Steuerbord)",
      "Die Person nicht aus den Augen lassen, mit dem Arm zeigen",
      "Rettungsring mit Licht oder Rauchsignal werfen",
      "GPS-Position mit der MOB-Taste speichern, falls vorhanden",
      "Manöver einleiten, Fahrt drosseln, Motor bevorzugen",
      "Bergung vorbereiten: Leiter oder Bergeleine, Lifebelt für die Crew",
      "Person bergen, Unterkühlung prüfen, warm einpacken",
      "Lage per Funk melden und bei Bedarf Notruf absetzen (PAN-PAN oder MAYDAY)"
    ]
  },

  {
    id: "cl-notruf",
    title: "Notruf absetzen (UKW Kanal 16)",
    intro: "Schritt für Schritt, ruhig und vollständig.",
    items: [
      "Gerät auf Kanal 16 umgeschaltet, Lautstärke hoch",
      "Dreimal „MAYDAY“ (bei Lebensgefahr) oder „PAN-PAN“ (dringend, nicht lebensbedrohlich)",
      "Dreimal Name des Bootes, dann Rufzeichen oder MMSI",
      "Position in Grad und Minuten, Kurs und Geschwindigkeit",
      "Art der Not (z. B. Feuer, Leck, Mann über Bord)",
      "Anzahl der Personen an Bord und deren Zustand",
      "Benötigte Hilfe nennen, Farbe und Länge des Bootes",
      "Auf Antwort warten, bei Bedarf wiederholen",
      "Falls vorhanden: zusätzlich den DSC-Notruf auslösen"
    ]
  },

  {
    id: "cl-kanal",
    title: "Passage Nord-Ostsee-Kanal",
    intro: "Vor und während der Kanalfahrt. Die aktuellen Vorschriften gehen immer vor.",
    items: [
      "Aktuelle Kanalvorschriften und Revierfunk-Hinweise gelesen",
      "Funkkontakt zur Verkehrszentrale vor der Einfahrt hergestellt",
      "Wartebereich und Schleusenreihenfolge beachtet",
      "Fender und lange Leinen bereit, Festmachen am angewiesenen Platz",
      "Geschwindigkeit im Kanal nach Vorschrift, Wellenschlag vermeiden",
      "Abstand zur Berufsschifffahrt gehalten, Überholen nur wenn erlaubt",
      "Nach der Schleusung: Leinen eingeholt, Ausfahrt koordiniert"
    ]
  },

  {
    id: "cl-reffen",
    title: "Vor Starkwind: Reffen und Sichern",
    intro: "Wenn Böen über Windstärke 6 erwartet werden oder der Seegang zunimmt.",
    items: [
      "Rechtzeitig gereffte Segel gesetzt, Vorsegel verkleinert",
      "Deck aufgeräumt und gesichert: Bootshaken, Fender, Leinen, Gasflasche",
      "Luken und Niedergänge geschlossen",
      "Lifebelts angelegt, Lifelines eingepinnt, Schwimmwesten an",
      "Motor betriebsbereit, Notfallplan mit der Crew abgesprochen",
      "Hafen oder geschützten Ankerplatz als Alternative geprüft"
    ]
  },

  {
    id: "cl-nacht",
    title: "Nachtfahrt",
    intro: "Vor Sonnenuntergang oder vor der ersten Nachtwache.",
    items: [
      "Lichter kontrolliert: Seitenlichter, Hecklicht, Topplicht oder Dreifarbenlaterne",
      "Rotlicht im Cockpit, Augen haben sich eingewöhnt",
      "Ausguck in festen Abständen, AIS und Radar aktiv, falls vorhanden",
      "Route im Plotter oder auf Papier vorbereitet, Kartenlicht rot",
      "Warme Kleidung, Mützen, Handschuhe und Getränke griffbereit",
      "Wachplan und Schlafzeiten abgestimmt, Müdigkeit wird früh gemeldet",
      "Ankerlicht gesetzt, falls vor Anker"
    ]
  },

  {
    id: "cl-anlegen",
    title: "Ankunft und Festmachen",
    intro: "Vor dem Hafen und beim Anlegen.",
    items: [
      "Hafen per Funk oder Telefon angekündigt, Liegeplatz bestätigt",
      "Fender an beiden Seiten, Leinen klar (Vorleine, Achterleine, Springleine)",
      "Gegen Wind und Strom angelegt, Fahrt niedrig gehalten",
      "Mit mehreren Leinen festgemacht, Spannung nachgeprüft",
      "Motor aus, Gas zu, Strom und Wasser angeschlossen",
      "Logbuch ergänzt: Ankunft, Position, Zeit",
      "Zielhafen: Einfahrt, Wassertiefe und Strom bei der Ankunft geprüft"
    ]
  }

];
