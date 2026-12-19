// 學程比較頁畫面（給同事參考；D-42）。這頁先只做中文：英文模式只多一行英文說明，內容照中文顯示。
(function () {
  var D = window.PROGRAM_DATA, T = window.TEXT, I18N = window.I18N, PL = window.ProgramLogic;
  var PT = {
    title: "各國 Global Studies 學程比較（同事參考）",
    notice: function (ym) { return "這頁給老師和院辦參考：整理世界各地 " + D.programs.length + " 個 Global Studies 學士班，看它們怎麼分專業方向、怎麼接到職涯。資料由 Claude 從各校官網整理（" + ym + "），可能有遺漏或把部分情況寫成全部，請以各校官網為準。上面幾張圖的分類和分數也是 Claude 做的，可能有誤。"; },
    enNote: "This page is for faculty and staff and is available in Chinese only for now.",
    backMain: "← 回到能力卡（主頁）",
    toCareers: "能力組合 × 職涯案例 →",
    summaryTitle: "比較摘要",
    listTitle: "學程清單",
    all: "全部",
    methodLabel: "專業方向分法：",
    result: function (n) { return "共 " + n + " 個學程。點卡片看修業規定、職涯連結和出處。"; },
    none: "沒有符合的學程。",
    expand: "展開 ▾",
    collapse: "收合 ▴",
    links: "出處（可能已改版）",
    date: function (d) { return "擷取日期：" + d; },
    year: function (y) { return "依據的年度：" + y; },
    claude: "Claude 整理",
    builtAt: function (d) { return "學程資料：S5 整理（" + d + "）"; }
  };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]; }); }
  function $(id) { return document.getElementById(id); }
  var region = "all", method = "all", open = {};
  var byId = {};
  D.programs.forEach(function (p) { byId[p.id] = p; });

  // ---- 固定文字 ----
  var ym = String(D.sourceDate || "").replace(/^(\d{4})-(\d{2}).*/, function (m, y, mo) { return y + " 年 " + Number(mo) + " 月"; });
  document.title = PT.title;
  $("title").textContent = PT.title;
  $("disclaimer").textContent = T.disclaimer;
  $("footDisclaimer").textContent = T.disclaimer;
  $("notice").textContent = PT.notice(ym);
  $("backMain").textContent = PT.backMain;
  $("toCareers").textContent = PT.toCareers;
  $("summaryTitle").textContent = PT.summaryTitle;
  $("listTitle").textContent = PT.listTitle;
  $("methodLabel").textContent = PT.methodLabel;
  $("builtAt").textContent = PT.builtAt(D.sourceDate);
  I18N.mountToggle($("langToggle"));
  I18N.mountCredit($("langCredit"));
  if (I18N.lang === "en") { $("enNote").hidden = false; $("enNote").textContent = PT.enNote; }

  // ---- 比較摘要（S5 比較.md 第一、二節；學校名可以點，跳到下面那張卡）----
  $("summary").innerHTML = D.summary.map(function (s) { return "<h3 class='sec'>" + esc(s.title) + "</h3>" + s.html; }).join("");
  // 和 ICI 三軌的對照：只有轉換時打開設定（--show-ici）才會在資料檔裡
  if (D.ici) { $("iciSection").hidden = false; $("iciSection").innerHTML = "<h2>" + esc(D.ici.title) + "</h2>" + D.ici.html; }

  // ---- 篩選 ----
  var mcount = PL.countBy(D.programs, "method");
  $("methodFilter").innerHTML = "<option value='all'>" + PT.all + " " + D.programs.length + "</option>" +
    D.methods.map(function (m) { return "<option value='" + esc(m.name) + "'>" + esc(m.name) + " " + (mcount[m.name] || 0) + "</option>"; }).join("");
  $("methodFilter").addEventListener("change", function () { method = this.value; render(); });

  function card(p) {
    var isOpen = open[p.id];
    var h = "<div class='rcard prog" + (isOpen ? " open" : "") + "' id='prog-" + p.id + "' data-prog-card='" + p.id + "'>" +
      "<button type='button' class='card-toggle' data-toggle-prog='" + p.id + "' aria-expanded='" + (isOpen ? "true" : "false") + "'>" + (isOpen ? PT.collapse : PT.expand) + "</button>" +
      "<div class='ctype'>" + esc(p.region) + T.dot + esc(p.id) + "</div>" +
      "<div class='name'>" + esc(p.school) + "</div>" +
      "<div class='sub'>" + esc(p.country) + T.dot + esc(p.name) + "</div>" +
      "<div class='method'>" + esc(p.method) + "</div>";
    if (isOpen) {
      h += "<div class='cbody'><dl>" + p.fields.map(function (f) {
        return "<dt>" + esc(f[0]) + "</dt><dd>" + esc(f[1]).replace(/\n/g, "<br>") + "</dd>";
      }).join("") + "</dl>" +
        "<div class='src'><b>" + PT.links + "</b><ul>" + p.urls.map(function (u) {
          return "<li><a href='" + esc(u) + "' target='_blank' rel='noopener'>" + esc(u) + "</a></li>";
        }).join("") + "</ul>" + esc(PT.date(p.date)) + T.dot + esc(PT.year(p.year)) + T.dot + esc(p.source || PT.claude) + "</div></div>";
    }
    return h + "</div>";
  }

  function render() {
    var n = PL.countBy(D.programs, "region");
    $("regionFilter").innerHTML = [["all", PT.all + " " + D.programs.length]].concat(D.regions.map(function (r) { return [r, r + " " + (n[r] || 0)]; }))
      .map(function (x) { return "<button type='button' class='tf" + (region === x[0] ? " active" : "") + "' data-region='" + esc(x[0]) + "'>" + esc(x[1]) + "</button>"; }).join("");
    $("methodFilter").value = method;
    var list = PL.filterPrograms(D.programs, region, method);
    $("resultNote").textContent = list.length ? PT.result(list.length) : PT.none;
    $("progCards").innerHTML = list.map(card).join("");
  }

  // 跳到某個學程：清掉篩選、展開那張卡、捲過去
  function goTo(id) {
    if (!byId[id]) return;
    region = "all"; method = "all"; open[id] = true; render();
    var el = $("prog-" + id), y0 = window.scrollY;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(function () { if (window.scrollY === y0) el.scrollIntoView({ block: "start" }); }, 600);
  }
  function hasSelection() {
    var sel = window.getSelection && window.getSelection();
    return !!(sel && !sel.isCollapsed && String(sel).trim());
  }
  function toggle(id) {
    open[id] = !open[id]; render();
    var again = document.querySelector("[data-toggle-prog='" + id + "']");
    if (again) again.focus({ preventScroll: true });
  }
  document.addEventListener("click", function (e) {
    var t = e.target;
    var pl = t.closest(".prog-link[data-prog]");
    if (pl) { e.preventDefault(); history.replaceState(null, "", "#prog-" + pl.getAttribute("data-prog")); goTo(pl.getAttribute("data-prog")); return; }
    if (t.closest("a")) return; // 出處連結照常打開
    var f = t.closest(".tf[data-region]");
    if (f) { region = f.getAttribute("data-region"); render(); return; }
    var b = t.closest("[data-toggle-prog]");
    if (b) { toggle(b.getAttribute("data-toggle-prog")); return; }
    var c = t.closest("[data-prog-card]");
    // 點卡片標題區也可以展開／收合；點在展開後的內容裡、或正在選字時不動（才能複製文字，同第十二段）
    if (c && !t.closest(".cbody") && !hasSelection()) toggle(c.getAttribute("data-prog-card"));
  });

  render();

  // ---- 兩張圖（第二十段，D-43）：S5 的視覺化編碼有進資料檔才畫 ----
  var vstate = { sort: null, group: "none", hl: null };
  function drawMatrix() { Viz.matrix($("vizMatrix"), D, vstate); }
  function selectProg(id) {
    vstate.hl = id; drawMatrix();
    var row = document.querySelector("#vizMatrix tr[data-row='" + id + "']");
    if (row) {
      var y0 = window.scrollY;
      row.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(function () { if (window.scrollY === y0) row.scrollIntoView({ block: "center" }); }, 600);
    }
  }
  if (D.viz) {
    $("vizA").hidden = false; $("vizB").hidden = false;
    $("vizChart").setAttribute("aria-label", D.programs.length + (D.viz.home ? 1 : 0) + " 個學程的二軸定位圖");
    Viz.legendRegions($("regionLegend"), D);
    $("vizCaption").textContent = D.viz.caption;
    Viz.legendCells($("cellLegend"), D);
    Viz.chart($("vizChart"), $("vizTip"), D, selectProg);
    drawMatrix();
    $("vizGroup").addEventListener("change", function () { vstate.group = this.value; drawMatrix(); });
    $("vizMatrix").addEventListener("click", function (e) {
      var s = e.target.closest("[data-sort]");
      if (s) { var c = s.getAttribute("data-sort"); vstate.sort = vstate.sort === c ? null : c; drawMatrix(); return; }
      var v = e.target.closest(".vc[data-prog]");
      if (v) {
        var p = byId[v.getAttribute("data-prog")] || (D.viz.home && D.viz.home.id === v.getAttribute("data-prog") ? D.viz.home : null), col = v.getAttribute("data-col");
        $("vizInfo").hidden = false;
        var shown = col === "選方向" && D.viz.dirNames && D.viz.dirNames[v.getAttribute("data-v")] || v.getAttribute("data-v");
        $("vizInfo").innerHTML = "<b>" + esc(p.short + "・" + col + "：" + shown) + "</b>　依據：" + esc(p.viz.cells[col].basis || "（沒有寫）") +
          (col === "選方向" && p.viz.xNote ? "<br><span class='note'>A 圖橫軸：" + p.viz.x + "（" + esc(p.viz.xNote) + "）</span>" : "") +
          (col === "選方向" && p.viz.hard ? "<br><span class='note'>難分類說明：" + esc(p.viz.hard) + "</span>" : "");
        vstate.hl = p.id; [].forEach.call(document.querySelectorAll("#vizMatrix tr[data-row]"), function (r) { r.classList.toggle("hl", r.getAttribute("data-row") === p.id); });
      }
    });
  }
  // ---- 議題地圖＋雷達圖（第二十二段，D-46）：S5 的議題編碼有進資料檔才畫 ----
  if (D.issues) {
    var iss = D.issues, picks = [iss.similar[0], ""], nT = iss.topics.length;
    // 議題數、學校數跟著資料（第二十三段：S5 第七段變 8 類、32 所）
    [].forEach.call(document.querySelectorAll("#vizC .n-topics"), function (e) { e.textContent = nT; });
    [].forEach.call(document.querySelectorAll("#vizC .n-schools-other"), function (e) { e.textContent = iss.schools.filter(function (s) { return s.onMap && !s.home; }).length; });
    [].forEach.call(document.querySelectorAll("#vizC .n-schools"), function (e) { e.textContent = iss.schools.filter(function (s) { return s.onMap; }).length; });
    $("issueMap").setAttribute("aria-label", iss.schools.filter(function (s) { return s.onMap; }).length + " 所學校和 " + nT + " 個議題的議題地圖");
    $("radarChart").setAttribute("aria-label", "ICI 和比較學校在 " + nT + " 個議題的分數雷達圖");
    var homeId = iss.schools.filter(function (s) { return s.home; })[0].id;
    var shortOf = function (s) { return byId[s.id] ? byId[s.id].short : s.school; };
    var others = iss.schools.filter(function (s) { return !s.home; }).slice()
      .sort(function (a, b) { return (b.sim || 0) - (a.sim || 0) || (a.id < b.id ? -1 : 1); });
    function opts(withNone) {
      return (withNone ? "<option value=''>（不選）</option>" : "") + others.map(function (s) {
        return "<option value='" + s.id + "'>" + esc(shortOf(s)) + "（" + esc(s.region) + "，相似度 " + (s.sim == null ? "–" : s.sim.toFixed(2)) + "）</option>";
      }).join("");
    }
    $("radarPick1").innerHTML = opts(false);
    $("radarPick2").innerHTML = opts(true);
    function drawRadar() {
      $("radarPick1").value = picks[0]; $("radarPick2").value = picks[1];
      Viz.radar($("radarChart"), $("radarLegend"), D, [homeId].concat(picks.filter(Boolean)));
    }
    $("radarPick1").addEventListener("change", function () { picks[0] = this.value; if (picks[1] === picks[0]) picks[1] = ""; drawRadar(); });
    $("radarPick2").addEventListener("change", function () { picks[1] = this.value === picks[0] ? "" : this.value; drawRadar(); });
    $("vizC").hidden = false;
    Viz.legendIssues($("issueLegend"), D);
    Viz.issueMap($("issueMap"), $("issueTip"), D, function (id) {
      if (id === homeId) return;   // ICI 本來就固定在雷達圖上
      picks[0] = id; if (picks[1] === id) picks[1] = ""; drawRadar();
    });
    var ex = iss.explained || [0, 0];
    $("issueExplained").textContent = "這張圖的兩條軸合計解釋了分數差異的 " + ((ex[0] + ex[1]) * 100).toFixed(1) + "%（橫軸 " + (ex[0] * 100).toFixed(1) + "%、縱軸 " + (ex[1] * 100).toFixed(1) + "%），所以是近似的位置。" +
      (iss.excluded.length ? nT + " 類分數全是 0、沒畫進圖的學校：" + iss.excluded.map(function (id) { return byId[id] ? byId[id].short : id; }).join("、") + "。" : "");
    $("radarDefault").textContent = "預設疊的是 " + nT + " 類分數跟 ICI 最像的 " + shortOf(iss.schools.filter(function (s) { return s.id === iss.similar[0]; })[0]) + "。";
    drawRadar();
  }
  // 示範用網址：#prog-A12（直接展開那個學程）、#region=亞洲、#method=不分方向
  var h = decodeURIComponent(location.hash), m;
  if ((m = /region=([^&]+)/.exec(h)) && D.regions.indexOf(m[1]) >= 0) { region = m[1]; render(); }
  if ((m = /method=([^&]+)/.exec(h)) && D.methods.some(function (x) { return x.name === m[1]; })) { method = m[1]; render(); }
  if ((m = /prog-([NUEAP]\d{2})/.exec(h))) goTo(m[1]);
})();
