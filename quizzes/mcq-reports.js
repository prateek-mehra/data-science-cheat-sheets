/* Builds the reports page for a multiple-choice quiz. The page sets <body data-quiz="key"> and loads
   <key>-rounds.js (written by tools/quiz_server.py), mcq-quizzes.js and this file. One
   <section id="<prefix>-NNN"> card per round, following the quiz report rules in AGENTS.md: metrics,
   duration, limits, Strengths, Weaknesses and collapsible Learnings from weaknesses. Rounds still waiting
   in this browser's storage are shown too, marked as not yet in the repo. */
(function () {
  var CFG = window.MCQ_QUIZZES[document.body.dataset.quiz];
  var STAGES = CFG.stages;
  var LETTERS = "ABCD";
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pct(a, b) { return b ? (100 * a / b).toFixed(1) + "%" : "—"; }
  function fmt(s) { return s == null ? "unknown" : Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
  function short(t) { return t.length > 80 ? t.slice(0, 77) + "…" : t; }

  document.title = CFG.name + " Reports";
  var main = document.querySelector("main");
  main.innerHTML =
    "<header><p><a href=\"../index.html\">← Back to cheat sheets</a></p><h1>" + esc(CFG.name) + " Reports</h1>" +
    "<div class=\"subtitle\">A running record of timed " + esc(CFG.name) + " rounds. Open a round to see its full report. " +
    "<a href=\"" + CFG.page + "\">Play a round →</a></div></header>" +
    "<section class=\"empty\" id=\"no-reports-yet\"><p style=\"margin:0\">No rounds recorded yet. Start the save server with " +
    "<code>python3 tools/quiz_server.py</code>, play a round, and its full report appears here automatically.</p></section>";

  function byStage(items) {
    var g = {};
    items.forEach(function (it) { (g[it.stage] = g[it.stage] || []).push(it); });
    return Object.keys(STAGES).filter(function (k) { return g[k]; }).map(function (k) { return { stage: STAGES[k], items: g[k] }; });
  }
  function stageList(groups) {
    return "<ul>" + groups.map(function (g) {
      return "<li><strong>" + esc(g.stage) + ":</strong> " + g.items.map(function (it) { return esc(short(it.question)); }).join(" · ") + "</li>";
    }).join("") + "</ul>";
  }
  function card(r, id, name) {
    var items = r.items || [];
    var ok = items.filter(function (i) { return i.status === "correct"; });
    var bad = items.filter(function (i) { return i.status === "wrong"; });
    var skip = items.filter(function (i) { return i.status === "skip"; });
    var total = items.length, att = ok.length + bad.length;
    var score = (r.score > 0 ? "+" : "") + r.score;
    var date = new Date(r.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    var lim = r.limits || { easy: 20, medium: 35, hard: 60 };
    var metrics = [[pct(ok.length, att), "Accuracy of attempted questions (" + ok.length + "/" + att + ")"], [pct(ok.length, total), "Accuracy across all questions"],
      [total, "Total questions"], [att, "Attempted"], [ok.length, "Correct"], [bad.length, "Wrong"], [skip.length, "Skipped or unanswered"],
      [score, "Net score (+1 correct, −1 wrong, 0 skip)"]];
    var learn = bad.concat(skip).map(function (it) {
      var n = items.indexOf(it) + 1;
      var tag = it.status === "wrong" ? "wrong" : (it.endedBy === "timeout" ? "unanswered — time ran out" : "skipped");
      var opts = (it.choices || []).map(function (c, k) {
        var mark = c === it.answer ? " ✓" : (c === it.picked ? " ✗ (your pick)" : "");
        return "<li>" + LETTERS[k] + ". " + esc(c) + mark + "</li>";
      }).join("");
      return "<li><strong>Q" + n + " — " + esc(STAGES[it.stage] || it.stage) + " (" + tag + ")</strong>" +
        "<p><strong>Exact question:</strong> " + esc(it.question) + "</p>" +
        (it.code ? "<pre>" + esc(it.code) + "</pre>" : "") +
        "<p><strong>Choices as shown:</strong></p><ol type=\"A\" class=\"opts\">" + opts + "</ol>" +
        "<p><strong>Your answer:</strong> " + (it.picked ? esc(it.picked) : "<em>none</em>") +
        " · <strong>Correct result:</strong> " + esc(it.answer) + "</p>" +
        "<p><strong>Concept learned:</strong> " + esc(it.learn) + "</p>" +
        "<p class=\"muted\">Time: " + it.secs + "s of " + it.limit + "s</p></li>";
    }).join("");
    var html =
      "<details class=\"card\"><summary><h2 id=\"" + id + "-heading\">" + esc(name) + " — " + esc(r.round || "round") + "</h2><div class=\"meta\">" + date + " · " + total +
      " questions · " + att + " attempted · " + pct(ok.length, att) + " accuracy · score " + score + "</div></summary>" +
      "<p class=\"muted\">Quiz: " + esc(CFG.name) + " · recorded duration " + fmt(r.duration) + " · per-question limits: easy " + lim.easy + "s, medium " + lim.medium + "s, hard " + lim.hard + "s</p>" +
      "<div class=\"summary\">" + metrics.map(function (m) { return "<div class=\"metric\"><strong>" + m[0] + "</strong><span>" + m[1] + "</span></div>"; }).join("") + "</div>" +
      "<p>Topics covered: " + byStage(items).map(function (g) { return esc(g.stage); }).join(", ") + ".</p>" +
      "<section><h3>Strengths</h3>" + (ok.length ? stageList(byStage(ok)) : "<p>No correct answers this round.</p>") + "</section>" +
      "<section><h3>Weaknesses</h3>" + (bad.length ? stageList(byStage(bad)) : "<p>No wrong answers this round.</p>") +
      (skip.length ? "<p class=\"muted\">Not attempted, so not counted as a strength or weakness: " + skip.map(function (it) { return esc(short(it.question)); }).join(" · ") + "</p>" : "") + "</section>" +
      "<section><h3>Learnings from weaknesses</h3>" + (learn ?
        "<details><summary>Show question-by-question learnings (" + bad.length + " wrong, " + skip.length + " unanswered)</summary><ol>" + learn + "</ol></details>" :
        "<p>Nothing to review: every question was answered correctly.</p>") + "</section>" +
      "</details>";
    var s = document.createElement("section");
    s.id = id;
    s.innerHTML = html;
    return s;
  }

  var saved = window[CFG.rounds] || [];
  var local = [];
  try { local = JSON.parse(localStorage.getItem(CFG.pendingKey) || "[]"); } catch (e) { local = []; }
  var inRepo = {};
  saved.forEach(function (r) { inRepo[r.uid || r.date] = true; });
  local = local.filter(function (r) { return !inRepo[r.uid || r.date]; });
  if (saved.length || local.length) {
    document.getElementById("no-reports-yet").remove();
    saved.forEach(function (r, i) { var n = String(i + 1).padStart(3, "0"); main.appendChild(card(r, CFG.prefix + "-" + n, CFG.name + " " + n)); });
    local.forEach(function (r, i) { main.appendChild(card(r, CFG.prefix + "-local-" + (i + 1), "Unsaved round " + (i + 1) + " (only in this browser — open the quiz via tools/quiz_server.py to save it)")); });
  }

  function openFromHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    var target = id && document.getElementById(id);
    if (!target) return;
    var section = target.closest("main > section");
    var c = section && section.querySelector("details.card");
    if (c && !c.open) c.open = true;
    target.scrollIntoView();
  }
  window.addEventListener("hashchange", openFromHash);
  openFromHash();
  var opened = [];
  window.addEventListener("beforeprint", function () { document.querySelectorAll("details:not([open])").forEach(function (d) { d.open = true; opened.push(d); }); });
  window.addEventListener("afterprint", function () { opened.forEach(function (d) { d.open = false; }); opened = []; });
})();
