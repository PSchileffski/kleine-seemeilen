// Prüft die Inhaltsdaten: content/nuggets.js (Gerüst) und content/modules/m1.js bis m7.js.
// Aufruf: node scripts/check-content.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const content = path.join(__dirname, "..", "content");
const files = ["nuggets.js", ...["m1", "m2", "m3", "m4", "m5", "m6", "m7"].map((m) => path.join("modules", m + ".js"))];
files.push("figures.js", "checklists.js");
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of files) {
  const file = path.join(content, f);
  vm.runInContext(fs.readFileSync(file, "utf8"), ctx, { filename: file });
}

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
  if (n.body.length < 1500) errors.push(`Text kurz (${n.body.length} Zeichen) bei ${n.id}`);
}

const FIGURES = ctx.window.FIGURES || {};
const CHECKLISTS = ctx.window.CHECKLISTS || [];
for (const id of Object.keys(FIGURES)) if (!ids.has(id)) errors.push(`Skizze ohne Nugget: ${id}`);
for (const n of NUGGETS) {
  for (const m of n.body.matchAll(/^.*\[Skizze(?: (\d+))?\].*$/gm)) {
    if (m[0].trim() !== m[0] || !m[0].startsWith("[")) errors.push(`[Skizze] steht nicht allein in der Zeile bei ${n.id}`);
    if (!(FIGURES[n.id] || [])[Number(m[1] || 1) - 1]) errors.push(`Skizze fehlt bei ${n.id}`);
  }
}
for (const c of CHECKLISTS) {
  if (ids.has(c.id)) errors.push(`doppelte ID: ${c.id}`);
  ids.add(c.id);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`Inhalt OK: ${NUGGETS.length} Nuggets, ${MODULES.length} Module, ${Object.values(FIGURES).flat().length} Skizzen, ${CHECKLISTS.length} Checklisten`);
