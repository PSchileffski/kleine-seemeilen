// Prüft die Inhaltsdaten in content/nuggets.js. Aufruf: node scripts/check-content.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const file = path.join(__dirname, "..", "content", "nuggets.js");
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(file, "utf8"), ctx, { filename: file });

const MODULES = ctx.window.MODULES || [];
const NUGGETS = ctx.window.NUGGETS || [];
const errors = [];
const ids = new Set();

for (const n of NUGGETS) {
  if (ids.has(n.id)) errors.push(`doppelte ID: ${n.id}`);
  ids.add(n.id);
  if (!MODULES.some((m) => m.id === n.module)) errors.push(`unbekanntes Modul bei ${n.id}: ${n.module}`);
  if (!n.quiz || !(n.quiz.answer >= 0 && n.quiz.answer < n.quiz.options.length)) errors.push(`Quiz-Antwort ungültig bei ${n.id}`);
  if (n.body.includes("`")) errors.push(`Backtick im Text bei ${n.id}`);
  if (!n.minutes) errors.push(`keine Minutenangabe bei ${n.id}`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`Inhalt OK: ${NUGGETS.length} Nuggets, ${MODULES.length} Module`);
