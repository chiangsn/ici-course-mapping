// 畫面：勾選清單、三個分頁（浮動地圖、能力地圖、接下來可以修什麼）。
(function () {
  var data = window.COURSE_DATA, T = window.TEXT, Logic = window.Logic;
  var byCode = Logic.byCode(data);
  var KEY = "ici-course-map-taken-v1";
  var progShort = { AI: "AI 微學程", SUS: "永續微學程" };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]; }); }
  function $(id) { return document.getElementById(id); }

  // ---- 勾選紀錄只存在這台瀏覽器 ----
  function load() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || "[]"); return v.filter(function (k) { return byCode[k]; }); }
    catch (e) { return []; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(taken)); } catch (e) { } }
  var taken = load();
  // 示範用：網址後面加 #taken=A01,A03 會直接勾好這些課（# 後面的內容不會送到伺服器）
  (function () {
    var m = /taken=([^&]*)/.exec(location.hash);
    if (m) taken = decodeURIComponent(m[1]).split(",").filter(function (k) { return byCode[k]; });
  })();
  function isTaken(k) { return taken.indexOf(k) >= 0; }
  function toggle(k) {
    if (isTaken(k)) taken = taken.filter(function (x) { return x !== k; }); else taken.push(k);
    save(); render();
  }

  // ---- 固定文字 ----
  $("title").textContent = T.title;
  $("disclaimer").textContent = T.disclaimer;
  $("footDisclaimer").textContent = T.disclaimer;
  $("privacy").textContent = T.privacy;
  $("builtAt").textContent = T.builtAt(data.builtAt, data.sourceFile);
  if (data.unconfirmedCount > 0) { $("draft").hidden = false; $("draft").textContent = T.draftBanner(data.unconfirmedCount); }
  $("checklistTitle").textContent = T.checklistTitle;
  $("clearAll").textContent = T.clearAll;
  $("search").placeholder = T.search;
  $("tabTree").textContent = T.tabTree;
  $("tabMap").textContent = T.tabMap;
  $("treeHelp").textContent = T.treeHelp;
  $("tabAbility").textContent = T.tabAbility;
  $("tabNext").textContent = T.tabNext;
  $("graphHelp").textContent = T.graphHelp;
  $("legend").innerHTML = [["taken", T.legendTaken], ["can", T.legendCan], ["locked", T.legendLocked], ["other", T.legendOther]].map(function (x) {
    var st = x[0] === "locked" ? "background:#fff;border:1.5px dashed #9aa0a6" : "background:" + Graph.STATE_FILL[x[0]] + ";border-color:#9aa0a6";
    return "<span><i class='dot' style='" + st + "'></i>" + x[1] + "</span>";
  }).join("") + "<span>- - → " + "擋修" + "</span>";

  // ---- 分頁 ----
  Array.prototype.forEach.call(document.querySelectorAll(".tab"), function (b) {
    b.addEventListener("click", function () {
      Array.prototype.forEach.call(document.querySelectorAll(".tab"), function (x) { x.classList.toggle("active", x === b); });
      Array.prototype.forEach.call(document.querySelectorAll(".tab-body"), function (x) { x.hidden = x.getAttribute("data-body") !== b.getAttribute("data-tab"); });
    });
  });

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
      var label = (group === pid ? "" : progShort[pid] + " ") + c.programs[pid];
      t += "<span class='tag " + pid + "' title='" + T.alsoIn + esc(progShort[pid]) + "'>" + esc(label) + "</span>";
    });
    if (group === "必修" || group === "E") t += "";
    return t;
  }
  function buildChecklist() {
    var order = ["必修", "群A", "群B", "AI", "SUS", "E"];
    var buckets = {};
    order.forEach(function (g) { buckets[g] = []; });
    data.courses.forEach(function (c) { buckets[groupOf(c)].push(c); });
    $("groups").innerHTML = order.map(function (g) {
      return "<div class='group' data-group='" + g + "'><h4>" + esc(T.groups[g]) + "（" + buckets[g].length + "）</h4>" +
        buckets[g].map(function (c) {
          return "<label class='course-row' data-code='" + c.code + "' data-search='" + esc((c.code + " " + c.name + " " + (c.nameEn || "")).toLowerCase()) + "'>" +
            "<input type='checkbox' value='" + c.code + "'>" +
            "<span>" + esc(c.name) + tagsFor(c, g) +
            "<br><span class='meta'>" + c.code + "・" + c.credits + " " + T.credit + (c.prereqText ? "・" + esc(c.prereqText) : "") + "</span></span></label>";
        }).join("") + "</div>";
    }).join("");
    Array.prototype.forEach.call($("groups").querySelectorAll("input"), function (i) {
      i.addEventListener("change", function () { toggle(i.value); });
    });
  }
  $("search").addEventListener("input", function () {
    var q = this.value.trim().toLowerCase();
    Array.prototype.forEach.call($("groups").querySelectorAll(".course-row"), function (r) {
      r.style.display = !q || r.getAttribute("data-search").indexOf(q) >= 0 ? "" : "none";
    });
  });
  $("clearAll").addEventListener("click", function () { taken = []; save(); render(); });

  // ---- 能力地圖 ----
  function bar(label, g, color) {
    var pct = Math.min(100, g.need ? g.got / g.need * 100 : 0);
    var status = g.got >= g.need ? T.partDone : T.shortBy(g.need - g.got);
    var names = g.courses.map(function (k) { return byCode[k].name; }).join("、");
    return "<div class='bar-row'><div class='lbl'><span>" + esc(label) + "：" + T.credits(g.got, g.need) + "</span><span>" + status + "</span></div>" +
      "<div class='bar'><i style='width:" + pct + "%;background:" + color + "'></i></div>" +
      (names ? "<div class='list'>" + esc(names) + "</div>" : "") + "</div>";
  }
  function renderAbility(ab) {
    var html = "<h3>" + T.layer1 + "</h3><p class='note'>" + T.layer1Note + "</p><div class='cards'>";
    data.tracks.forEach(function (t) {
      var tr = ab.tracks[t];
      html += "<div class='card'><div class='head'><span class='name' style='color:" + Graph.COLOR[t] + "'>" + T.trackName[t] + "</span>" +
        "<span class='badge" + (tr.reached ? " ok" : "") + "'>" + (tr.reached ? T.reached : T.notReached) + "</span></div>" +
        bar("群A", tr["群A"], Graph.COLOR[t]) + bar("群B", tr["群B"], Graph.COLOR[t]) +
        (tr.foundation.total ? "<div class='bar-row note'>" + esc(T.foundationLine(tr.foundation.taken.length, tr.foundation.total)) + "</div>" : "") +
        "</div>";
    });
    html += "</div><h3>" + T.layer2 + "</h3><div class='cards'>";
    data.programs.forEach(function (p) {
      var pr = ab.programs[p.id];
      html += "<div class='card'><div class='head'><span class='name' style='color:" + Graph.COLOR[p.id] + "'>" + esc(p.name) + "</span>" +
        "<span class='badge" + (pr.done ? " ok" : "") + "'>" + (pr.done ? T.programDone : T.notReached) + "</span></div>" +
        pr.order.map(function (k) { return bar(k, pr.parts[k], Graph.COLOR[p.id]); }).join("") + "</div>";
    });
    html += "</div>";
    if (data.competencies && data.competencies.length) {
      html += "<h3>" + T.layer3 + " <span class='badge'>" + T.draftLabel + "</span></h3><p class='note'>" + T.layer3Note + "</p><div class='cards'>";
      data.competencies.forEach(function (cp) {
        var g = ab.comps[cp.name];
        var has = g.main.length > 0;
        var names = function (list) { return list.map(function (k) { return esc(byCode[k].name); }).join("、"); };
        html += "<div class='card'><div class='head'><span class='name'>" + esc(cp.full) + "</span>" +
          "<span class='badge" + (has ? " ok" : "") + "'>" + (has ? T.compHas : T.compNone) + "</span></div>" +
          "<div class='bar-row'>" + T.compMain + "：" + g.main.length + " 門" + (g.main.length ? "<div class='list'>" + names(g.main) + "</div>" : "") + "</div>" +
          "<div class='bar-row'>" + T.compPart + "：" + g.part.length + " 門" + (g.part.length ? "<div class='list'>" + names(g.part) + "</div>" : "") + "</div>" +
          "</div>";
      });
      html += "</div>";
    }
    if (ab.uncounted.length) {
      html += "<h3>" + T.uncountedTitle + "</h3><p class='plain-list'>" +
        ab.uncounted.map(function (k) { return esc(byCode[k].name); }).join("、") + "</p>";
    }
    $("ability").innerHTML = html;
  }

  // ---- 接下來可以修什麼 ----
  function renderNext(rec) {
    var html = "<h3>" + T.canTake + "（" + rec.can.length + "）</h3>";
    html += rec.can.length ? rec.can.map(function (x) {
      var c = byCode[x.code];
      return "<div class='rec'><div class='name'>" + esc(c.name) + " <span class='meta note'>" + c.code + "・" + c.credits + " " + T.credit + "</span></div>" +
        "<ul>" + x.reasons.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" +
        "<div class='src'>" + T.source + "：" + esc(c.source) + "</div></div>";
    }).join("") : "<p class='note'>" + T.none + "</p>";
    html += "<h3>" + T.cannotTake + "（" + rec.locked.length + "）</h3>";
    html += rec.locked.length ? rec.locked.map(function (x) {
      var c = byCode[x.code];
      return "<div class='rec locked'><div class='name'>" + esc(c.name) + " <span class='note'>" + c.code + "</span></div>" +
        "<ul><li>" + esc(T.missingPrereq(x.missingNames)) + "</li></ul></div>";
    }).join("") : "<p class='note'>" + T.none + "</p>";
    html += "<details><summary>" + T.otherCourses + "（" + rec.other.length + "）</summary><p class='plain-list'>" +
      rec.other.map(function (x) { return esc(byCode[x.code].name); }).join("、") +
      "</p></details>";
    $("next").innerHTML = html;
  }

  // ---- 提醒 ----
  $("reminders").innerHTML = "<strong>" + T.reminders + "</strong><ul>" + data.reminders.map(function (r) {
    return "<li>" + esc(r.text) + "<span class='note'>（" + esc(r.source) + "）</span></li>";
  }).join("") + "</ul>";

  $("treeLegend").innerHTML = [
    ["background:#1f2328;border-color:#1f2328", T.legendTaken],
    ["background:#e3f4ec;border:2px solid #1a7f5a", T.treeLegendSuggest],
    ["background:#fff;border-color:#c9ccc6", T.treeLegendCan],
    ["background:#f6f6f4;border:1.5px dashed #b4b8bf", T.legendLocked],
    ["background:#f0f0ed;border-color:#d9dbd6", T.legendOther]
  ].map(function (x) { return "<span><i class='box' style='" + x[0] + "'></i>" + x[1] + "</span>"; }).join("") +
    "<span>" + T.treeLegendLines + "</span>";

  // 提示框內容（樹狀圖用）
  var lastRec = null;
  function describe(code, st) {
    var c = byCode[code], tags = [];
    if (c.category === "群A" || c.category === "群B") tags.push(c.tracks.join("、") + " " + c.category);
    else tags.push(c.category);
    Object.keys(c.programs).forEach(function (pid) { tags.push(progShort[pid] + " " + c.programs[pid]); });
    var counted = c.category === "群A" || c.category === "群B" || Object.keys(c.programs).length;
    if ((c.foundation || []).length) tags.push("三軌共同基礎（不計學分）");
    else if (!counted) tags.push(T.notCounted);
    var compTxt = Object.keys(c.comp || {}).map(function (k) { return k + " " + c.comp[k]; });
    var lines = [];
    if (st === "taken") lines.push(T.legendTaken);
    if (lastRec) {
      lastRec.can.forEach(function (x) { if (x.code === code) lines = lines.concat(x.reasons); });
      lastRec.locked.forEach(function (x) { if (x.code === code) lines.push(T.missingPrereq(x.missingNames)); });
    }
    if (st === "suggest") lines.unshift(T.suggestReason);
    return "<div class='t-name'>" + esc(c.code + " " + c.name) + "（" + c.credits + " " + T.credit + "）</div>" +
      "<div>" + esc(tags.join("｜")) + "</div>" +
      (compTxt.length ? "<div>第三層（" + T.draftLabel + "）：" + esc(compTxt.join("、")) + "</div>" : "") +
      lines.map(function (s) { return "<div>• " + esc(s) + "</div>"; }).join("") +
      "<div class='t-src'>" + T.source + "：" + esc(c.source) + "｜" + T.status + "：" + esc(c.status) + "</div>";
  }
  var tree = Tree.create($("tree"), $("treeTip"), data, T, Logic, toggle, describe);
  $("treeShowE").addEventListener("change", function () { tree.setShowE(this.checked, taken, lastRec); });

  var graph = Graph.create($("graph"), $("tip"), data, T, toggle);
  $("showE").addEventListener("change", function () { graph.setShowE(this.checked); });

  function render() {
    Array.prototype.forEach.call($("groups").querySelectorAll("input"), function (i) { i.checked = isTaken(i.value); });
    var rec = Logic.recommend(data, taken, T);
    renderAbility(rec.abilities);
    renderNext(rec);
    lastRec = rec;
    graph.update(taken, rec);
    tree.update(taken, rec);
  }
  buildChecklist();
  render();
  // 網址加 #tab=ability（或 tree、map、next）直接打開那個分頁
  (function () {
    var m = /tab=(\w+)/.exec(location.hash);
    var b = m && document.querySelector(".tab[data-tab='" + m[1] + "']");
    if (b) b.click();
  })();
})();
