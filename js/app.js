// 畫面：左邊側欄（我修了這些課／我想培養…），右邊是能力配方卡和學院正式規定卡；點課開詳細面板。
(function () {
  var data = window.COURSE_DATA, T = window.TEXT, Logic = window.Logic;
  var byCode = Logic.byCode(data);
  var KEY = "ici-course-map-taken-v1", GOAL_KEY = "ici-course-map-goals-v2";
  var COLOR = { SS: "#2f855a", GG: "#2b6cb0", DA: "#805ad5", AI: "#dd6b20", SUS: "#0f8a8a" };
  var SHOW = 3; // 收合的卡片上最多列幾門可以修的課（交接檔第三段）

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]; }); }
  function $(id) { return document.getElementById(id); }
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }

  // 目標代號：K:K01（配方）、T:SS（三軌）、P:AI（微學程）
  var GOALS = (data.recipes || []).map(function (r) { return { id: "K:" + r.id, group: "recipe", label: r.shortName || r.name }; })
    .concat(data.tracks.map(function (t) { return { id: "T:" + t, group: "official", label: T.trackName[t] }; }))
    .concat(data.programs.map(function (p) { return { id: "P:" + p.id, group: "official", label: p.name }; }));
  function validGoal(g) { return GOALS.some(function (x) { return x.id === g; }); }

  // ---- 勾選和目標只存在這台瀏覽器 ----
  function load(k, valid) { try { return JSON.parse(localStorage.getItem(k) || "[]").filter(valid); } catch (e) { return []; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(taken)); localStorage.setItem(GOAL_KEY, JSON.stringify(goals)); } catch (e) { } }
  var taken = load(KEY, function (k) { return byCode[k]; });
  var goals = load(GOAL_KEY, validGoal);
  var hash = decodeURIComponent(location.hash);
  // 示範用網址：#taken=A06,S01&goal=K:K01,K:K02&side=goal&course=A06（# 後面的內容不會送到伺服器）
  (function () {
    var m = /taken=([^&]*)/.exec(hash); if (m) taken = m[1].split(",").filter(function (k) { return byCode[k]; });
    var g = /goal=([^&]*)/.exec(hash); if (g) goals = g[1].split(",").filter(validGoal);
  })();
  function isTaken(k) { return taken.indexOf(k) >= 0; }
  function toggle(k) {
    if (isTaken(k)) taken = taken.filter(function (x) { return x !== k; }); else taken.push(k);
    save(); render();
  }
  function toggleGoal(g) {
    var adding = goals.indexOf(g) < 0;
    if (adding) goals.push(g); else goals = goals.filter(function (x) { return x !== g; });
    save(); render();
    // 手機（上下排）：選了目標就自動捲到展開的卡片（使用者決定，2026-12-03）
    if (adding && window.matchMedia && window.matchMedia("(max-width: 860px)").matches) {
      var card = $("goalBox").querySelector("[data-card='" + g + "']") || $("goalBox");
      var y0 = window.scrollY;
      card.scrollIntoView({ behavior: "smooth", block: "start" });
      // 有些瀏覽器不做平滑捲動：0.6 秒後還沒動，就直接跳過去
      setTimeout(function () { if (window.scrollY === y0) card.scrollIntoView({ block: "start" }); }, 600);
    }
  }

  // ---- 固定文字 ----
  [["title", "title"], ["disclaimer", "disclaimer"], ["footDisclaimer", "disclaimer"], ["privacy", "privacy"],
   ["sideTakenBtn", "sideTaken"], ["sideGoalBtn", "sideGoal"], ["clearAll", "clearAll"], ["goalClear", "goalClear"],
   ["goalIntro", "goalIntro"], ["recipeTitle", "recipeTitle"], ["recipeBadge", "recipeBadge"], ["trialText", "recipeBadgeFull"],
   ["officialTitle", "officialTitle"], ["officialNote", "officialNote"]
  ].forEach(function (x) { $(x[0]).textContent = T[x[1]]; });
  $("builtAt").textContent = T.builtAt(data.builtAt, data.sourceFile);
  $("search").placeholder = T.search;
  if (data.unconfirmedCount > 0) { $("draft").hidden = false; $("draft").textContent = T.draftBanner(data.unconfirmedCount); }
  $("reminders").innerHTML = "<strong>" + T.reminders + "</strong><ul>" + data.reminders.map(function (r) {
    return "<li>" + esc(r.text) + "（" + esc(r.source) + "）</li>";
  }).join("") + "</ul>";

  // ---- 左邊側欄 ----
  function setSide(which) {
    $("sideTakenBtn").classList.toggle("active", which === "taken");
    $("sideGoalBtn").classList.toggle("active", which === "goal");
    $("sideTaken").hidden = which !== "taken";
    $("sideGoal").hidden = which !== "goal";
  }
  $("sideTakenBtn").addEventListener("click", function () { setSide("taken"); });
  $("sideGoalBtn").addEventListener("click", function () { setSide("goal"); });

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
      t += "<span class='tag " + pid + "'>" + esc((group === pid ? "" : T.progShort[pid] + " ") + c.programs[pid]) + "</span>";
    });
    return t;
  }
  function buildChecklist() {
    var order = ["必修", "群A", "群B", "AI", "SUS", "E"], buckets = {};
    order.forEach(function (g) { buckets[g] = []; });
    data.courses.forEach(function (c) { buckets[groupOf(c)].push(c); });
    $("groups").innerHTML = order.map(function (g) {
      return "<div class='group'><h4>" + esc(T.groups[g]) + "（" + buckets[g].length + "）</h4>" +
        buckets[g].map(function (c) {
          return "<label class='row' data-search='" + esc((c.code + " " + c.name + " " + (c.nameEn || "")).toLowerCase()) + "'>" +
            "<input type='checkbox' value='" + c.code + "'>" +
            "<span>" + esc(c.name) + tagsFor(c, g) + "<br><span class='meta'>" + c.code + "・" + c.credits + " " + T.credit +
            (c.prereqText ? "・" + esc(c.prereqText) : "") + "</span></span>" +
            "<button type='button' class='info-btn' data-code='" + c.code + "' aria-label='看這門課'>i</button></label>";
        }).join("") + "</div>";
    }).join("");
    each($("groups").querySelectorAll("input"), function (i) { i.addEventListener("change", function () { toggle(i.value); }); });
  }
  $("search").addEventListener("input", function () {
    var q = this.value.trim().toLowerCase();
    each($("groups").querySelectorAll(".row"), function (r) { r.style.display = !q || r.getAttribute("data-search").indexOf(q) >= 0 ? "" : "none"; });
  });
  $("clearAll").addEventListener("click", function () { taken = []; save(); render(); });
  $("goalClear").addEventListener("click", function () { goals = []; save(); render(); });

  function buildGoals() {
    $("goalList").innerHTML = [["recipe", T.goalGroupRecipe], ["official", T.goalGroupOfficial]].map(function (grp) {
      return "<div class='group'><h4>" + esc(grp[1]) + "</h4>" + GOALS.filter(function (g) { return g.group === grp[0]; }).map(function (g) {
        return "<label class='row'><input type='checkbox' value='" + esc(g.id) + "'><span>" + esc(g.label) +
          "<br><span class='meta' data-goal='" + esc(g.id) + "'></span></span></label>";
      }).join("") + "</div>";
    }).join("");
    each($("goalList").querySelectorAll("input"), function (i) { i.addEventListener("change", function () { toggleGoal(i.value); }); });
  }

  // ---- 卡片 ----
  function chip(code, state, extra) {
    return "<button type='button' class='chip " + state + "' data-code='" + code + "'>" + esc(byCode[code].name) + (extra || "") + "</button>";
  }
  // 卡片上只放短理由（S1 第三段的「短理由」欄）；沒有短理由就不放，完整理由在詳細面板（不截斷句子）
  function candRow(x) {
    return "<div class='cand'>" + chip(x.code, x.state) +
      (x.state === "locked" ? "<span class='need'>" + esc(T.prereqNeed(x.missingNames)) + "</span>" : "") +
      (x.shortReason ? "<span class='why'>" + esc(x.shortReason) + "</span>" : "") + "</div>";
  }
  function statusText(card) {
    if (card.done) return T.done;
    return card.kind === "recipe" ? T.shortCourses(card.short) : T.shortCredits(card.short);
  }
  function dot(done) { return "<i class='dot" + (done ? " on" : "") + "' aria-label='" + (done ? T.dotDone : T.dotTodo) + "'></i>"; }
  var openCards = {}; // 學生點開的卡片（不存起來，重新整理就收回去）
  function renderCard(card, goalCard) {
    var expanded = goalCard || openCards[card.id];
    var recipe = card.kind === "recipe";
    var color = COLOR[card.code];
    var h = "<div class='rcard" + (card.done ? " done" : "") + (goalCard ? " goal" : "") + (expanded ? " open" : "") +
      "' data-card='" + card.id + "'" + (goalCard ? "" : " data-toggle='1'") + ">" +
      // 只有右上角的按鈕和卡片標題區負責展開／收合；展開後的內容可以選字、複製（第十二段）
      (goalCard ? "" : "<button type='button' class='card-toggle' data-toggle-card='" + card.id + "' aria-expanded='" + (expanded ? "true" : "false") + "'>" + (expanded ? T.collapse : T.expand) + "</button>") +
      "<div class='head'><div class='name'" + (color ? " style='color:" + color + "'" : "") + ">" + esc(card.title) + "</div>" +
      "<div class='dots'>" + card.classes.map(function (cl) { return dot(cl.done); }).join("") + "</div></div>";
    if (!expanded) {
      // 收合：一行「再修 n 門就完成：」＋最多 3 門可以修的課
      if (card.done) h += "<div class='next done'>" + T.done + " ✓</div>";
      else {
        var first = card.next.slice(0, SHOW), rest = card.next.length - first.length;
        h += "<div class='next'>" + (recipe ? T.nextCourses(card.short) : T.nextCredits(card.short)) +
          first.map(function (x) { return chip(x.code, x.state); }).join("") + (rest > 0 ? "<span class='more-n'>" + T.more(rest) + "</span>" : "") + "</div>";
      }
      return h + "</div>";
    }
    // 展開：一句話說明、原本的長名稱、每一類（包在 .cbody 裡，點這裡不會收合）
    h += "<div class='cbody'>";
    if (recipe && card.title !== card.name) h += "<div class='fullname'>" + esc(card.code + " " + card.name) + "</div>";
    if (card.desc) h += "<div class='desc'>" + esc(card.desc) + "</div>";
    h += "<div class='next'>" + statusText(card) + "</div>";
    card.classes.forEach(function (cl) {
      var extra = recipe ? (cl.need >= 2 ? "<span class='st'>" + T.needCourses(cl.need) + "</span>" : "")
                         : "<span class='st'>" + T.progress(cl.got, cl.need, "學分") + "</span>";
      h += "<div class='rclass" + (cl.done ? " done" : "") + "'><div class='ctitle'>" + dot(cl.done) + "<span>" + esc(cl.title) + "</span>" + extra + "</div>";
      if (cl.taken.length) h += "<div class='chips'>" + cl.taken.map(function (k) { return chip(k, "taken", " ✓"); }).join("") + "</div>";
      if (!cl.done || goalCard) h += cl.candidates.map(candRow).join("");
      h += "</div>";
    });
    if (card.foundation && card.foundation.total) h += "<div class='foundation'>" + esc(T.foundationLine(card.foundation.taken.length, card.foundation.total)) + "</div>";
    return h + "</div></div>";
  }
  function goalLabel(id) { var g = GOALS.filter(function (x) { return x.id === id; })[0]; return g ? g.label : id; }

  // ---- 點課：詳細面板 ----
  var openCode = null;
  function openDetail(code) {
    openCode = code;
    var d = Logic.courseDetail(data, code), c = d.course;
    var tags = [];
    if (c.category === "群A" || c.category === "群B") tags.push(c.tracks.join("、") + " " + c.category); else tags.push(c.category);
    Object.keys(c.programs).forEach(function (pid) { tags.push(T.progShort[pid] + " " + c.programs[pid]); });
    if ((c.foundation || []).length) tags.push(T.reasonFoundation);
    var url = (String(d.syllabus || "").match(/https?:\/\/\S+/) || [])[0];
    var h = "<button type='button' class='close' id='detailClose'>" + T.detailClose + "</button>" +
      "<h3>" + esc(c.name) + "</h3><div class='meta'>" + c.code + "・" + c.credits + " " + T.credit + "・" + esc(tags.join("｜")) +
      (c.prereqText ? "<br>" + esc(c.prereqText) : "") + "</div>" +
      "<label class='toggle'><input type='checkbox' id='detailTaken'" + (isTaken(code) ? " checked" : "") + "> " + T.detailTaken + "</label>" +
      "<h4>" + T.detailInRecipes + "</h4>" +
      (d.recipes.length ? d.recipes.map(function (r) {
        return "<div class='rec'><div class='rn'>" + esc(r.title) + (r.title !== r.name ? "<span class='meta'>（" + r.id + " " + esc(r.name) + "）</span>" : "<span class='meta'>（" + r.id + "）</span>") + "</div>" + r.hits.map(function (hh) {
          return "<div class='rc'>【" + esc(hh.className) + "】" + esc(hh.reason) + "<span class='meta'>（" + T.confidence + "：" + esc(hh.confidence) + "）</span></div>";
        }).join("") + "</div>";
      }).join("") : "<p class='meta'>" + T.detailNoRecipe + "</p>");
    if (d.peers.length) {
      h += "<h4>" + T.detailPeers + "</h4><p class='meta'>" + T.detailPeersNote + "</p><div class='chips'>" +
        d.peers.map(function (p) { return chip(p.code, isTaken(p.code) ? "taken" : "", "<span class='n'>" + p.recipes.length + "</span>"); }).join("") + "</div>";
    }
    var comps = Object.keys(d.comp);
    h += "<h4>" + T.detailComp + "</h4><p class='meta'>" +
      (comps.length ? comps.map(function (k) { return esc(k) + "：" + esc(d.comp[k]); }).join("、") : T.detailCompNone) + "</p>";
    if (url) h += "<h4>" + T.detailSyllabus + "</h4><p class='meta'><a href='" + esc(url) + "' target='_blank' rel='noopener'>" + esc(url) + "</a></p>";
    h += "<p class='meta'>" + T.source + "：" + esc(c.source) + "｜" + T.status + "：" + esc(c.status) + "</p>";
    $("detail").innerHTML = h;
    $("detail").hidden = false; $("detailBack").hidden = false;
    $("detail").scrollTop = 0;
    $("detailClose").addEventListener("click", closeDetail);
    $("detailTaken").addEventListener("change", function () { toggle(code); });
  }
  function closeDetail() { openCode = null; $("detail").hidden = true; $("detailBack").hidden = true; }
  $("detailBack").addEventListener("click", closeDetail);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeDetail(); });
  // 任何地方點課（卡片上的課、側欄的 i、面板裡同配方的課）都打開詳細面板；點卡片其他地方＝展開／收合
  function toggleCard(id) {
    openCards[id] = !openCards[id];
    render();
    var again = document.querySelector("[data-toggle-card='" + id + "']");
    if (again) again.focus({ preventScroll: true });
  }
  function hasSelection() {
    var sel = window.getSelection && window.getSelection();
    return !!(sel && !sel.isCollapsed && String(sel).trim());
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".chip[data-code], .info-btn[data-code]");
    if (b) { e.preventDefault(); openDetail(b.getAttribute("data-code")); return; }
    var tb = e.target.closest && e.target.closest("[data-toggle-card]");
    if (tb) { toggleCard(tb.getAttribute("data-toggle-card")); return; }
    var c = e.target.closest && e.target.closest("[data-toggle]");
    // 點卡片標題區也可以展開／收合；點在展開後的內容裡、或正在選字時不動（才能複製文字）
    if (c && !e.target.closest(".cbody") && !hasSelection()) toggleCard(c.getAttribute("data-card"));
  });
  $("trialBtn").addEventListener("click", function () {
    var t = $("trialText"); t.hidden = !t.hidden; this.setAttribute("aria-expanded", t.hidden ? "false" : "true");
  });
  $("steps").innerHTML = T.steps.map(function (x, i) { return "<li><b>" + "①②③"[i] + "</b> " + esc(x) + "</li>"; }).join("");

  // ---- 重畫 ----
  function render() {
    each($("groups").querySelectorAll("input"), function (i) { i.checked = isTaken(i.value); });
    each($("goalList").querySelectorAll("input"), function (i) { i.checked = goals.indexOf(i.value) >= 0; });
    $("sideTakenBtn").textContent = T.sideTaken + (taken.length ? "（" + taken.length + "）" : "");
    $("sideGoalBtn").textContent = T.sideGoal + (goals.length ? "（" + goals.length + "）" : "");
    var recipes = Logic.recipeCards(data, taken);
    var official = Logic.officialCards(data, taken, T);
    var all = recipes.concat(official);
    each($("goalList").querySelectorAll("[data-goal]"), function (s) {
      var cd = all.filter(function (x) { return x.id === s.getAttribute("data-goal"); })[0];
      s.textContent = cd ? statusText(cd) : "";
    });
    // 選的目標：放在最上面展開；其他照常
    var chosen = goals.map(function (g) { return all.filter(function (x) { return x.id === g; })[0]; }).filter(Boolean);
    var gb = "";
    if (chosen.length) {
      gb = "<div class='goal-box'><h2>" + T.goalBoxTitle + "</h2>";
      if (chosen.length >= 2) {
        var ov = Logic.goalOverlap(all, goals);
        gb += "<div class='overlap'><strong>" + T.overlapTitle + "（" + ov.length + "）</strong><p class='note'>" + T.overlapNote + "</p>" +
          (ov.length ? ov.map(function (x) {
            return "<div class='item'>" + chip(x.code, x.state) + "<span class='goals'>" + T.overlapGoals(x.goals.length) + "：" +
              esc(x.goals.map(goalLabel).join("、")) + "</span>" +
              (x.state === "locked" ? "<span class='need'>" + esc(T.prereqNeed(x.missingNames)) + "</span>" : "") + "</div>";
          }).join("") : "<p class='note'>（沒有）</p>") + "</div>";
      }
      gb += "<div class='cards'>" + chosen.map(function (cd) { return renderCard(cd, true); }).join("") + "</div></div>";
    }
    $("goalBox").innerHTML = gb;
    function notChosen(cd) { return goals.indexOf(cd.id) < 0; }
    $("recipeCards").innerHTML = recipes.filter(notChosen).map(function (cd) { return renderCard(cd, false); }).join("");
    $("officialCards").innerHTML = official.filter(notChosen).map(function (cd) { return renderCard(cd, false); }).join("");
    if (openCode) openDetail(openCode);
  }

  buildChecklist();
  buildGoals();
  render();
  if (/side=goal/.test(hash)) setSide("goal");
  var oc = /course=(\w+)/.exec(hash);
  if (oc && byCode[oc[1]]) openDetail(oc[1]);
})();
