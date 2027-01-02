(function () {
  "use strict";

  const KEY = "tidenhub.done.v1";
  const CHECK_KEY = "kleine-seemeilen.checks.v2";
  const app = document.getElementById("app");
  const done = new Set(JSON.parse(localStorage.getItem(KEY) || "[]"));
  let checks = JSON.parse(localStorage.getItem(CHECK_KEY) || "{}");
  let timer = null;

  const save = () => localStorage.setItem(KEY, JSON.stringify([...done]));
  const saveChecks = () => localStorage.setItem(CHECK_KEY, JSON.stringify(checks));

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

  const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

  const figHtml = (f) => '<figure class="fig">' + f.svg + "<figcaption>" + esc(f.caption) + "</figcaption></figure>";

  // Mini-Markdown: ## Überschrift, - Liste, 1. nummerierte Liste, > Merksatz, Absätze
  // [Skizze] setzt die erste Skizze des Nuggets ein, [Skizze 2] die zweite. Der Rest folgt am Ende.
  function md(src, figs) {
    const open = new Set(figs.keys());
    const out = [];
    let list = null;
    let listTag = null;
    let para = [];
    const flushPara = () => {
      if (para.length) { out.push("<p>" + inline(para.join(" ")) + "</p>"); para = []; }
    };
    const flushList = () => {
      if (list) {
        out.push("<" + listTag + ">" + list.map((li) => "<li>" + inline(li) + "</li>").join("") + "</" + listTag + ">");
        list = null;
        listTag = null;
      }
    };
    const addItem = (tag, text) => {
      flushPara();
      if (listTag !== tag) flushList();
      if (!list) { list = []; listTag = tag; }
      list.push(text);
    };
    for (const raw of src.trim().split("\n")) {
      const line = raw.trim();
      if (!line) { flushPara(); flushList(); continue; }
      const sk = line.match(/^\[Skizze(?: (\d+))?\]$/);
      if (sk) {
        const k = Number(sk[1] || 1) - 1;
        flushPara(); flushList();
        if (figs[k]) { out.push(figHtml(figs[k])); open.delete(k); }
        continue;
      }
      if (line.startsWith("## ")) {
        flushPara(); flushList();
        out.push("<h3>" + inline(line.slice(3)) + "</h3>");
      } else if (line.startsWith("> ")) {
        flushPara(); flushList();
        out.push('<div class="merk">' + inline(line.slice(2)) + "</div>");
      } else if (line.startsWith("- ")) {
        addItem("ul", line.slice(2));
      } else if (/^\d+\.\s/.test(line)) {
        addItem("ol", line.replace(/^\d+\.\s/, ""));
      } else {
        flushList();
        para.push(line);
      }
    }
    flushPara(); flushList();
    open.forEach((k) => out.push(figHtml(figs[k])));
    return out.join("\n");
  }

  // Antworten mischen, damit die Position nichts verrät
  const shuffled = (list) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const byId = (id) => NUGGETS.find((n) => n.id === id);
  const idxOf = (id) => NUGGETS.findIndex((n) => n.id === id);
  const nextOpen = () => NUGGETS.find((n) => !done.has(n.id));
  const fmt = (s) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  const listById = (id) => (window.CHECKLISTS || []).find((c) => c.id === id);
  const checkedIn = (listId) => new Set(checks[listId] || []);

  function dashboard() {
    const total = NUGGETS.length;
    const count = NUGGETS.filter((n) => done.has(n.id)).length;
    const minsLeft = NUGGETS.filter((n) => !done.has(n.id)).reduce((a, n) => a + n.minutes, 0);
    const pct = Math.round((count / total) * 100);
    const next = nextOpen();

    let html = '<section class="hero">' +
      '<div class="progress"><div style="width:' + pct + '%"></div></div>' +
      "<p><strong>" + count + " von " + total + "</strong> Nuggets erledigt · noch ca. " + minsLeft + " Min. Lesestoff</p>" +
      (next
        ? '<a class="btn" href="#' + next.id + '">Heute dran: ' + esc(next.title) + " →</a>"
        : '<p class="ok">Alle Nuggets durch. Jetzt wiederholen: Kurz-Checks nochmal machen, Modul 3 und 6 besonders.</p>') +
      '<p><a class="btn btn-alt" href="#checklisten">Checklisten für Bord →</a></p>' +
      "</section>";

    for (const m of MODULES) {
      const items = NUGGETS.filter((n) => n.module === m.id);
      const d = items.filter((n) => done.has(n.id)).length;
      html += '<section class="module"><h2>' + esc(m.title) + " <small>" + d + "/" + items.length + "</small></h2>" +
        '<p class="intro">' + esc(m.intro) + "</p>" +
        '<ol class="list">' + items.map((n) =>
          '<li class="' + (done.has(n.id) ? "is-done" : "") + '">' +
          '<a href="#' + n.id + '">' + (done.has(n.id) ? "✓ " : "○ ") + esc(n.title) + "</a>" +
          '<span class="min">' + n.minutes + " Min</span></li>"
        ).join("") + "</ol></section>";
    }
    html += '<p class="reset"><button id="reset">Fortschritt zurücksetzen</button></p>';
    return html;
  }

  function nuggetView(n) {
    const i = idxOf(n.id);
    const prev = NUGGETS[i - 1];
    const next = NUGGETS[i + 1];
    const m = MODULES.find((x) => x.id === n.module);
    const isDone = done.has(n.id);
    return '<article class="nugget">' +
      '<p class="crumb"><a href="#">← Übersicht</a> · ' + esc(m.title) + " · Nugget " + (i + 1) + "/" + NUGGETS.length + "</p>" +
      "<h1>" + esc(n.title) + "</h1>" +
      '<div class="timer"><span id="clock">' + n.minutes + ':00</span> <button id="start">▶ 5-Min-Timer</button></div>' +
      '<div class="body">' + md(n.body, (window.FIGURES || {})[n.id] || []) +
      (n.links
        ? '<h3>Quellen und aktuelle Infos</h3><ul>' + n.links.map((l) =>
          '<li><a href="' + esc(l.u) + '" target="_blank" rel="noopener">' + esc(l.t) + "</a></li>").join("") + "</ul>"
        : "") + "</div>" +
      '<section class="quiz"><h3>Kurz-Check</h3>' +
      "<p>" + esc(n.quiz.q) + "</p>" +
      '<form id="quiz">' +
      shuffled(n.quiz.options.map((o, k) => [o, k])).map(([o, k]) => '<label><input type="radio" name="q" value="' + k + '"> ' + esc(o) + "</label>").join("") +
      '<button type="submit">Prüfen</button></form>' +
      '<p id="feedback" aria-live="polite"></p></section>' +
      '<p class="actions"><button id="mark" class="' + (isDone ? "on" : "") + '">' +
      (isDone ? "✓ Erledigt (nochmal tippen zum Zurücknehmen)" : "Als erledigt markieren") + "</button></p>" +
      '<nav class="pn">' +
      (prev ? '<a href="#' + prev.id + '">← ' + esc(prev.title) + "</a>" : "<span></span>") +
      (next ? '<a href="#' + next.id + '">' + esc(next.title) + " →</a>" : "<span></span>") +
      "</nav></article>";
  }

  function checklistIndex() {
    const lists = window.CHECKLISTS || [];
    return '<p class="crumb"><a href="#">← Übersicht</a> · Checklisten</p>' +
      "<h1>Checklisten für Bord</h1>" +
      '<p class="intro">Für typische Situationen. Der Fortschritt wird im Browser gespeichert. Zum Ausdrucken gibt es in jeder Liste einen Drucken-Button.</p>' +
      '<ol class="list cl-index">' + lists.map((l) => {
        const d = checkedIn(l.id).size;
        return '<li class="' + (d === l.items.length ? "is-done" : "") + '">' +
          '<a href="#' + l.id + '">' + (d === l.items.length ? "✓ " : "") + esc(l.title) + "</a>" +
          '<span class="min">' + d + "/" + l.items.length + "</span></li>";
      }).join("") + "</ol>" +
      '<p class="sicherheit">Die Listen ersetzen weder Seekarte, Gezeitentafel, Kanalvorschrift noch die Anweisungen des Schiffsführers.</p>';
  }

  function checklistView(l) {
    const set = checkedIn(l.id);
    return '<p class="crumb no-print"><a href="#checklisten">← Checklisten</a></p>' +
      "<h1>" + esc(l.title) + "</h1>" +
      '<p class="intro">' + esc(l.intro) + "</p>" +
      '<p class="cl-progress"><strong id="cl-count">' + set.size + "</strong> von " + l.items.length + " erledigt</p>" +
      '<ul class="checklist">' + l.items.map((t, i) =>
        '<li><label><input type="checkbox" data-i="' + i + '"' + (set.has(i) ? " checked" : "") + "> " + esc(t) + "</label></li>"
      ).join("") + "</ul>" +
      '<p class="actions no-print"><button id="cl-print">Drucken</button> ' +
      '<button id="cl-reset" class="secondary">Liste zurücksetzen</button></p>';
  }

  function bindChecklist(l) {
    const count = document.getElementById("cl-count");
    app.querySelectorAll('input[type="checkbox"][data-i]').forEach((box) => {
      box.addEventListener("change", () => {
        const i = Number(box.dataset.i);
        const set = checkedIn(l.id);
        if (box.checked) set.add(i); else set.delete(i);
        checks[l.id] = [...set].sort((a, b) => a - b);
        saveChecks();
        count.textContent = set.size;
      });
    });
    document.getElementById("cl-print").addEventListener("click", () => window.print());
    document.getElementById("cl-reset").addEventListener("click", () => {
      if (confirm("Diese Liste zurücksetzen?")) {
        delete checks[l.id];
        saveChecks();
        render();
      }
    });
  }

  function bindNugget(n) {
    document.getElementById("quiz").addEventListener("submit", (e) => {
      e.preventDefault();
      const picked = document.querySelector('input[name="q"]:checked');
      const fb = document.getElementById("feedback");
      if (!picked) { fb.className = ""; fb.textContent = "Bitte zuerst eine Antwort wählen."; return; }
      const ok = Number(picked.value) === n.quiz.answer;
      fb.className = ok ? "ok" : "bad";
      fb.textContent = (ok ? "Richtig! " : "Noch nicht ganz. ") + n.quiz.why;
    });

    document.getElementById("mark").addEventListener("click", () => {
      if (done.has(n.id)) done.delete(n.id); else done.add(n.id);
      save();
      render();
    });

    const clock = document.getElementById("clock");
    document.getElementById("start").addEventListener("click", () => {
      clearInterval(timer);
      let left = n.minutes * 60;
      clock.textContent = fmt(left);
      timer = setInterval(() => {
        left -= 1;
        if (left <= 0) {
          clearInterval(timer);
          clock.textContent = "Zeit! Markiere das Nugget, wenn du fertig bist.";
        } else {
          clock.textContent = fmt(left);
        }
      }, 1000);
    });
  }

  function bindDashboard() {
    const reset = document.getElementById("reset");
    if (reset) {
      reset.addEventListener("click", () => {
        if (confirm("Fortschritt wirklich zurücksetzen?")) {
          done.clear();
          save();
          render();
        }
      });
    }
  }

  function render() {
    clearInterval(timer);
    const hash = location.hash.slice(1);
    const n = byId(hash);
    const cl = listById(hash);
    if (n) {
      app.innerHTML = nuggetView(n);
      bindNugget(n);
    } else if (hash === "checklisten") {
      app.innerHTML = checklistIndex();
    } else if (cl) {
      app.innerHTML = checklistView(cl);
      bindChecklist(cl);
    } else {
      app.innerHTML = dashboard();
      bindDashboard();
    }
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", render);
  render();
})();
