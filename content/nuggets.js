// Gerüst der Lernseite: Module und die Liste der Nuggets.
// Die eigentlichen Inhalte liegen in content/modules/m1.js bis m7.js. Sie werden in dieser Reihenfolge geladen
// und hängen ihre Nuggets an window.NUGGETS an. Die IDs bleiben stabil, weil der Lernfortschritt daran hängt.
// Keine Backticks im Text verwenden.

window.MODULES = [
  { id: "m1", title: "1 · An Bord ankommen", intro: "Route, Rollen, Boot, Bordalltag und Knoten." },
  { id: "m2", title: "2 · Segeln und Manövrieren", intro: "Wind, Kurse, Trimm, Wende, Halse, Reffen und Motor." },
  { id: "m3", title: "3 · Gezeiten und Strom", intro: "Der Teil, der auf eurer Strecke am meisten zählt." },
  { id: "m4", title: "4 · Navigation", intro: "Karte, Seezeichen, Kompass, Etappenplanung, Schleusen und Maasmündung." },
  { id: "m5", title: "5 · Wetter und Seegang", intro: "Frühjahr auf der Nordsee ist kein Sommertörn." },
  { id: "m6", title: "6 · Sicherheit und Regeln", intro: "Was im Ernstfall funktionieren muss und wer ausweichen muss." },
  { id: "m7", title: "7 · Kanal, Ostsee und Ankunft", intro: "Nord-Ostsee-Kanal, Kieler Bucht, Anlegen und Papiere." }
];

window.NUGGETS = [];
