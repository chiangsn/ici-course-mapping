// 畫面：左邊側欄（我修過的課／Skillset），右邊四個分頁（樹狀圖、浮動地圖、能力地圖、接下來可以修什麼）。
(function () {
  var data = window.COURSE_DATA, T = window.TEXT, Logic = window.Logic, I18N = window.I18N;
  var byCode = Logic.byCode(data);
  var KEY = "ici-course-map-taken-v1", GOAL_KEY = "ici-course-map-goals-v1";
  var progShort = T.progShort;
  // 英文模式：課名有英文就用英文（還沒有就退回中文）；類別、等級查表；標點用 T 裡的
  function cname(code) { var c = byCode[code]; return I18N.pick(c.name, c.nameEn); }
  function paren(s) { return T.lp + s + T.rp; }
  function prereqLine(c) { return c.prereqs.length ? (T.lang === "en" ? T.missingPrereq(c.prereqs.map(cname)).replace(/^Still need/, "Take first") : c.prereqText) : ""; }
  var GOALS = Logic.goalList(data);

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]; }); }
  function $(id) { return document.getElementById(id); }
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }
  function goalName(id) {
    var key = id.slice(2);
    if (id.charAt(0) === "T") return T.trackName[key];
    if (id.charAt(0) === "P") return progShort[key];
    return T.compName(key);
  }

  // ---- 勾選和 Skillset 只存在這台瀏覽器 ----
  function load(k, valid) {
    try { return JSON.parse(localStorage.getItem(k) || "[]").filter(valid); } catch (e) { return []; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(taken)); localStorage.setItem(GOAL_KEY, JSON.stringify(goals)); } catch (e) { }
  }
  function validGoal(g) { return GOALS.some(function (x) { return x.id === g; }); }
  var taken = load(KEY, function (k) { return byCode[k]; });
  var goals = load(GOAL_KEY, validGoal);
  // 示範用網址：#taken=A01,A03&goal=T:SS,C:預測&tab=tree（# 後面的內容不會送到伺服器）
  (function () {
    var h = decodeURIComponent(location.hash);
    var m = /taken=([^&]*)/.exec(h);
    if (m) taken = m[1].split(",").filter(function (k) { return byCode[k]; });
    var g = /goal=([^&]*)/.exec(h);
    if (g) goals = g[1].split(",").filter(validGoal);
  })();
  function isTaken(k) { return taken.indexOf(k) >= 0; }
  function toggle(k) {
    if (isTaken(k)) taken = taken.filter(function (x) { return x !== k; }); else taken.push(k);
    save(); render();
  }
  function toggleGoal(g) {
    if (goals.indexOf(g) >= 0) goals = goals.filter(function (x) { return x !== g; }); else goals.push(g);
    save(); render();
    // 選了第三層的能力，浮動地圖自動切到第三層；選第一、二層就切回來
    if (goals.indexOf(g) >= 0) setMapMode(g.charAt(0) === "C" ? "L3" : "L12");
  }

  // ---- 固定文字 ----
  document.title = T.title;
  I18N.mountToggle($("langToggle"));
  I18N.mountCredit($("langCredit"));
  each(document.querySelectorAll("[data-t]"), function (el) { el.textContent = T[el.getAttribute("data-t")]; });
  $("tree").setAttribute("aria-label", T.treeAria);
  $("graph").setAttribute("aria-label", T.graphAria);
  $("title").textContent = T.title;
  $("disclaimer").textContent = T.disclaimer;
  $("footDisclaimer").textContent = T.disclaimer;
  $("privacy").textContent = T.privacy;
  $("builtAt").textContent = T.builtAt(data.builtAt, data.sourceFile);
  if (data.unconfirmedCount > 0) { $("draft").hidden = false; $("draft").textContent = T.draftBanner(data.unconfirmedCount); }
  $("sideTakenBtn").textContent = T.sideTaken;
  $("sideGoalBtn").textContent = T.sideGoal;
  $("clearAll").textContent = T.clearAll;
  $("goalClear").textContent = T.goalClear;
  $("goalIntro").textContent = T.goalIntro;
  $("search").placeholder = T.search;
  $("tabTree").textContent = T.tabTree;
  $("tabMap").textContent = T.tabMap;
  $("treeHelp").textContent = T.treeHelp;
  $("tabAbility").textContent = T.tabAbility;
  $("tabNext").textContent = T.tabNext;
  $("graphHelp").textContent = T.graphHelp;
  $("modeL12").textContent = T.mapLayer12;
  $("modeL3").textContent = T.mapLayer3;
  $("legend").innerHTML = [["taken", T.legendTaken], ["can", T.legendCan], ["locked", T.legendLocked], ["other", T.legendOther]].map(function (x) {
    var st = x[0] === "locked" ? "background:#fff;border:1.5px dashed #9aa0a6" : "background:" + Graph.STATE_FILL[x[0]] + ";border-color:#9aa0a6";
    return "<span><i class='dot' style='" + st + "'></i>" + x[1] + "</span>";
  }).join("") + "<span>" + T.legendPrereq + "</span>";
  $("treeLegend").innerHTML = [
    ["background:#1f2328;border-color:#1f2328", T.legendTaken],
    ["background:#e3f4ec;border:2px solid #1a7f5a", T.treeLegendSuggest],
    ["background:#fff;border-color:#c9ccc6", T.treeLegendCan],
    ["background:#f6f6f4;border:1.5px dashed #b4b8bf", T.legendLocked],
    ["background:#f0f0ed;border-color:#d9dbd6", T.legendOther]
  ].map(function (x) { return "<span><i class='box' style='" + x[0] + "'></i>" + x[1] + "</span>"; }).join("") +
    "<span>" + T.treeLegendLines + "</span>";

  // ---- 右邊分頁 ----
  each(document.querySelectorAll(".tab"), function (b) {
    b.addEventListener("click", function () {
      each(document.querySelectorAll(".tab"), function (x) { x.classList.toggle("active", x === b); });
      each(document.querySelectorAll(".tab-body"), function (x) { x.hidden = x.getAttribute("data-body") !== b.getAttribute("data-tab"); });
    });
  });

  // ---- 左邊側欄切換 ----
  function setSide(which) {
    $("sideTakenBtn").classList.toggle("active", which === "taken");
    $("sideGoalBtn").classList.toggle("active", which === "goal");
    $("sideTaken").hidden = which !== "taken";
    $("sideGoal").hidden = which !== "goal";
  }
  $("sideTakenBtn").addEventListener("click", function () { setSide("taken"); });
  $("sideGoalBtn").addEventListener("click", function () { setSide("goal"); });

  // ---- 勾選清單 ----
  function groupOf(c) {
    if (c.category === "必修" || c.category === "群A" || c.category === "群B") return c.category;
    if (c.programs.AI) return "AI";
    if (c.programs.SUS) return "SUS";
    return "E";
  }
  function tagsFor(c, group) {
    var t = "";
    if (c.category === "群A" || c.category === "群B") c.tracks.forEach(function (k) { t += "<span class='tag " + k + "'>" + k + "</span>"; });
    Object.keys(c.programs).forEach(function (pid) {
      var label = (group === pid ? "" : progShort[pid] + " ") + T.show("part", c.programs[pid]);
      t += "<span class='tag " + pid + "' title='" + T.alsoIn + esc(progShort[pid]) + "'>" + esc(label) + "</span>";
    });
    return t;
  }
  function buildChecklist() {
    var order = ["必修", "群A", "群B", "AI", "SUS", "E"];
    var buckets = {};
    order.forEach(function (g) { buckets[g] = []; });
    data.courses.forEach(function (c) { buckets[groupOf(c)].push(c); });
    $("groups").innerHTML = order.map(function (g) {
      return "<div class='group' data-group='" + g + "'><h4>" + esc(T.groups[g]) + esc(paren(buckets[g].length)) + "</h4>" +
        buckets[g].map(function (c) {
          return "<label class='course-row' data-code='" + c.code + "' data-search='" + esc((c.code + " " + c.name + " " + (c.nameEn || "")).toLowerCase()) + "'>" +
            "<input type='checkbox' value='" + c.code + "'>" +
            "<span>" + esc(cname(c.code)) + tagsFor(c, g) +
            "<br><span class='meta'>" + c.code + T.dot + c.credits + " " + T.credit + (prereqLine(c) ? T.dot + esc(prereqLine(c)) : "") + "</span></span></label>";
        }).join("") + "</div>";
    }).join("");
    each($("groups").querySelectorAll("input"), function (i) {
      i.addEventListener("change", function () { toggle(i.value); });
    });
  }
  $("search").addEventListener("input", function () {
    var q = this.value.trim().toLowerCase();
    each($("groups").querySelectorAll(".course-row"), function (r) {
      r.style.display = !q || r.getAttribute("data-search").indexOf(q) >= 0 ? "" : "none";
    });
  });
  $("clearAll").addEventListener("click", function () { taken = []; save(); render(); });
  $("goalClear").addEventListener("click", function () { goals = []; save(); render(); });

  // ---- Skillset 清單 ----
  function buildGoals() {
    var html = "";
    [[1, T.goalLayer1], [2, T.goalLayer2], [3, T.goalLayer3]].forEach(function (L) {
      var list = GOALS.filter(function (g) { return g.layer === L[0]; });
      if (!list.length) return;
      html += "<div class='group'><h4>" + esc(L[1]) + "</h4>" + list.map(function (g) {
        var color = Graph.COLOR[g.key] || "#555";
        var label = g.layer === 1 ? T.trackName[g.key] : g.layer === 2 ? (T.progName[g.key] || g.name) : (T.lang === "en" ? T.compName(g.key) : (g.name || g.key));
        return "<label class='course-row goal-row'><input type='checkbox' value='" + esc(g.id) + "'>" +
          "<span><span class='goal-dot' style='background:" + color + "'></span>" + esc(label) +
          "<br><span class='meta' data-goal-status='" + esc(g.id) + "'></span></span></label>";
      }).join("") + "</div>";
    });
    $("goalList").innerHTML = html;
    each($("goalList").querySelectorAll("input"), function (i) {
      i.addEventListener("change", function () { toggleGoal(i.value); });
    });
  }
  function goalStatusText(ab, g) {
    var kind = g.id.charAt(0), key = g.key;
    if (kind === "T") {
      var tr = ab.tracks[key];
      if (tr.reached) return T.goalDone;
      var parts = [];
      ["群A", "群B"].forEach(function (k) { if (tr[k].got < tr[k].need) parts.push(T.show("cat", k) + " " + (tr[k].need - tr[k].got) + " " + T.credit); });
      return T.goalShort(parts);
    }
    if (kind === "P") {
      var p = ab.programs[key];
      if (p.done) return T.goalDone;
      return T.goalShort(p.order.filter(function (k) { return p.parts[k].got < p.parts[k].need; })
        .map(function (k) { return T.show("part", k) + " " + (p.parts[k].need - p.parts[k].got) + " " + T.credit; }));
    }
    return T.goalMain(ab.comps[key].main.length);
  }

  // ---- 能力地圖 ----
  function bar(label, g, color) {
    var pct = Math.min(100, g.need ? g.got / g.need * 100 : 0);
    var status = g.got >= g.need ? T.partDone : T.shortBy(g.need - g.got);
    var names = g.courses.map(cname).join(T.sep);
    return "<div class='bar-row'><div class='lbl'><span>" + esc(label) + T.colon + T.credits(g.got, g.need) + "</span><span>" + status + "</span></div>" +
      "<div class='bar'><i style='width:" + pct + "%;background:" + color + "'></i></div>" +
      (names ? "<div class='list'>" + esc(names) + "</div>" : "") + "</div>";
  }
  function cardClass(id) { return "card" + (goals.indexOf(id) >= 0 ? " goal" : ""); }
  function renderAbility(ab) {
    var html = "<h3>" + T.layer1 + "</h3><p class='note'>" + T.layer1Note + "</p><div class='cards'>";
    data.tracks.forEach(function (t) {
      var tr = ab.tracks[t];
      html += "<div class='" + cardClass("T:" + t) + "'><div class='head'><span class='name' style='color:" + Graph.COLOR[t] + "'>" + T.trackName[t] + "</span>" +
        "<span class='badge" + (tr.reached ? " ok" : "") + "'>" + (tr.reached ? T.reached : T.notReached) + "</span></div>" +
        bar(T.show("cat", "群A"), tr["群A"], Graph.COLOR[t]) + bar(T.show("cat", "群B"), tr["群B"], Graph.COLOR[t]) +
        (tr.foundation.total ? "<div class='bar-row note'>" + esc(T.foundationLine(tr.foundation.taken.length, tr.foundation.total)) + "</div>" : "") +
        "</div>";
    });
    html += "</div><h3>" + T.layer2 + "</h3><div class='cards'>";
    data.programs.forEach(function (p) {
      var pr = ab.programs[p.id];
      html += "<div class='" + cardClass("P:" + p.id) + "'><div class='head'><span class='name' style='color:" + Graph.COLOR[p.id] + "'>" + esc(T.progName[p.id] || p.name) + "</span>" +
        "<span class='badge" + (pr.done ? " ok" : "") + "'>" + (pr.done ? T.programDone : T.notReached) + "</span></div>" +
        pr.order.map(function (k) { return bar(T.show("part", k), pr.parts[k], Graph.COLOR[p.id]); }).join("") + "</div>";
    });
    html += "</div>";
    if (data.competencies && data.competencies.length) {
      html += "<h3>" + T.layer3 + " <span class='badge'>" + T.draftLabel + "</span></h3><p class='note'>" + T.layer3Note + "</p><div class='cards'>";
      data.competencies.forEach(function (cp) {
        var g = ab.comps[cp.name];
        var has = g.main.length > 0;
        var names = function (list) { return list.map(function (k) { return esc(cname(k)); }).join(T.sep); };
        html += "<div class='" + cardClass("C:" + cp.name) + "'><div class='head'><span class='name' style='color:" + Graph.COLOR[cp.name] + "'>" + esc(T.lang === "en" ? T.compName(cp.name) : cp.full) + "</span>" +
          "<span class='badge" + (has ? " ok" : "") + "'>" + (has ? T.compHas : T.compNone) + "</span></div>" +
          "<div class='bar-row'>" + T.compMain + T.colon + T.nCourses(g.main.length) + (g.main.length ? "<div class='list'>" + names(g.main) + "</div>" : "") + "</div>" +
          "<div class='bar-row'>" + T.compPart + T.colon + T.nCourses(g.part.length) + (g.part.length ? "<div class='list'>" + names(g.part) + "</div>" : "") + "</div>" +
          "</div>";
      });
      html += "</div>";
    }
    if (ab.uncounted.length) {
      html += "<h3>" + T.uncountedTitle + "</h3><p class='plain-list'>" +
        ab.uncounted.map(function (k) { return esc(cname(k)); }).join(T.sep) + "</p>";
    }
    $("ability").innerHTML = html;
  }

  // ---- 接下來可以修什麼 ----
  function recCard(code, reasons, locked) {
    var c = byCode[code];
    return "<div class='rec" + (locked ? " locked" : "") + "'><div class='name'>" + esc(cname(code)) + " <span class='meta note'>" + c.code + T.dot + c.credits + " " + T.credit + "</span></div>" +
      "<ul>" + reasons.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" +
      (locked ? "" : "<div class='src'>" + T.source + T.colon + esc(T.srcText(c.source)) + "</div>") + "</div>";
  }
  function renderNext(rec, plan) {
    var html = "";
    if (plan.goals.length) {
      html += "<div class='goal-box'><h3>" + esc(T.goalTitle(plan.goals.map(goalName))) + "</h3>";
      if (!plan.can.length && !plan.locked.length) html += "<p class='note'>" + T.goalAllDone + "</p>";
      else {
        html += "<h4>" + T.goalCan + esc(paren(plan.can.length)) + "</h4>" +
          (plan.can.length ? plan.can.map(function (x) { return recCard(x.code, x.reasons); }).join("") : "<p class='note'>" + T.none + "</p>");
        if (plan.locked.length) html += "<h4>" + T.goalLocked + esc(paren(plan.locked.length)) + "</h4>" +
          plan.locked.map(function (x) { return recCard(x.code, [T.missingPrereq(x.missingNames)].concat(x.reasons), true); }).join("");
      }
      html += "</div><details><summary>" + T.generalTitle + "</summary>";
    } else {
      html += "<p class='note goal-hint'>" + T.goalNone + "</p>";
    }
    html += "<h3>" + T.canTake + esc(paren(rec.can.length)) + "</h3>";
    html += rec.can.length ? rec.can.map(function (x) { return recCard(x.code, x.reasons); }).join("") : "<p class='note'>" + T.none + "</p>";
    html += "<h3>" + T.cannotTake + esc(paren(rec.locked.length)) + "</h3>";
    html += rec.locked.length ? rec.locked.map(function (x) { return recCard(x.code, [T.missingPrereq(x.missingNames)], true); }).join("") : "<p class='note'>" + T.none + "</p>";
    html += "<details><summary>" + T.otherCourses + esc(paren(rec.other.length)) + "</summary><p class='plain-list'>" +
      rec.other.map(function (x) { return esc(cname(x.code)); }).join(T.sep) + "</p></details>";
    if (plan.goals.length) html += "</details>";
    $("next").innerHTML = html;
  }

  // ---- 提醒 ----
  $("reminders").innerHTML = "<strong>" + T.reminders + "</strong><ul>" + data.reminders.map(function (r) {
    return "<li>" + esc(I18N.pick(r.text, r.textEn)) + "<span class='note'>" + esc(paren(T.srcText(r.source))) + "</span></li>";
  }).join("") + "</ul>";

  // ---- 提示框內容（兩種圖共用）----
  var lastRec = null, lastPlan = null;
  function describe(code, st) {
    var c = byCode[code], tags = [];
    if (c.category === "群A" || c.category === "群B") tags.push(c.tracks.join(T.sep) + " " + T.show("cat", c.category));
    else tags.push(T.show("cat", c.category));
    Object.keys(c.programs).forEach(function (pid) { tags.push(progShort[pid] + " " + T.show("part", c.programs[pid])); });
    var counted = c.category === "群A" || c.category === "群B" || Object.keys(c.programs).length;
    if ((c.foundation || []).length) tags.push(T.foundationTag);
    else if (!counted) tags.push(T.notCounted);
    var compTxt = Object.keys(c.comp || {}).map(function (k) { return T.compName(k) + " " + T.show("compLevel", c.comp[k]); });
    var lines = [];
    if (isTaken(code)) lines.push(T.legendTaken);
    else if (lastPlan && lastPlan.goals.length) {
      lastPlan.can.forEach(function (x) { if (x.code === code) lines = lines.concat(x.reasons); });
      lastPlan.locked.forEach(function (x) { if (x.code === code) lines = [T.missingPrereq(x.missingNames)].concat(x.reasons); });
    } else if (lastRec) {
      lastRec.can.forEach(function (x) { if (x.code === code) lines = lines.concat(x.reasons); });
      lastRec.locked.forEach(function (x) { if (x.code === code) lines.push(T.missingPrereq(x.missingNames)); });
      if (st === "suggest") lines.unshift(T.suggestReason);
    }
    return "<div class='t-name'>" + esc(c.code + " " + cname(code)) + esc(paren(c.credits + " " + T.credit)) + "</div>" +
      "<div>" + esc(tags.join(T.bar)) + "</div>" +
      (compTxt.length ? "<div>" + T.layer3Tag + esc(paren(T.draftLabel)) + T.colon + esc(compTxt.join(T.sep)) + "</div>" : "") +
      lines.map(function (s) { return "<div>• " + esc(s) + "</div>"; }).join("") +
      "<div class='t-src'>" + T.source + T.colon + esc(T.srcText(c.source)) + T.bar + T.status + T.colon + esc(T.recStatus(c.status)) + "</div>";
  }

  $("treeEmpty").textContent = T.treeEmpty;
  var tree = Tree.create($("tree"), $("treeTip"), data, T, Logic, toggle, describe, $("treeEmpty"));
  $("treeShowE").addEventListener("change", function () { tree.setShowE(this.checked); });
  var graph = Graph.create($("graph"), $("tip"), data, T, toggle, describe);
  $("showE").addEventListener("change", function () { graph.setShowE(this.checked); });
  function setMapMode(m) {
    graph.setMode(m);
    $("modeL12").classList.toggle("active", m === "L12");
    $("modeL3").classList.toggle("active", m === "L3");
  }
  $("modeL12").addEventListener("click", function () { setMapMode("L12"); });
  $("modeL3").addEventListener("click", function () { setMapMode("L3"); });

  function render() {
    each($("groups").querySelectorAll("input"), function (i) { i.checked = isTaken(i.value); });
    each($("goalList").querySelectorAll("input"), function (i) { i.checked = goals.indexOf(i.value) >= 0; });
    var rec = Logic.recommend(data, taken, T);
    var plan = Logic.goalPlan(data, taken, goals, T);
    lastRec = rec; lastPlan = plan;
    each($("goalList").querySelectorAll("[data-goal-status]"), function (s) {
      var g = GOALS.filter(function (x) { return x.id === s.getAttribute("data-goal-status"); })[0];
      s.textContent = goalStatusText(rec.abilities, g);
    });
    $("sideGoalBtn").textContent = T.sideGoal + (goals.length ? paren(goals.length) : "");
    $("sideTakenBtn").textContent = T.sideTaken + (taken.length ? paren(taken.length) : "");
    renderAbility(rec.abilities);
    renderNext(rec, plan);
    graph.update(taken, rec, plan);
    tree.update(taken, rec, plan);
  }
  buildChecklist();
  buildGoals();
  render();
  // 網址加 &tab=ability（或 tree、map、next）直接打開那個分頁；&side=goal 打開 Skillset 側欄；&layer=3 浮動地圖看第三層
  (function () {
    var h = decodeURIComponent(location.hash);
    var m = /tab=(\w+)/.exec(h);
    var b = m && document.querySelector(".tab[data-tab='" + m[1] + "']");
    if (b) b.click();
    if (/side=goal/.test(h)) setSide("goal");
    if (/layer=3/.test(h)) setMapMode("L3");
  })();
})();
