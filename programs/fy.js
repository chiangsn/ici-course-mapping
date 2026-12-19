// 學程比較頁的 D、E 兩個區塊（第二十六段）：D 新生和學術能力課、E 職涯連結。
// 資料來自 S5 第十一段的「新生與職涯課」（Claude 起草，未經使用者確認），由 tools/build_programs.py 轉進 data/programs.js 的 fy。
(function () {
  var D = window.PROGRAM_DATA, FY = D && D.fy, Viz = window.Viz;
  if (!FY) return;
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]; }); }
  var byProg = {}; D.programs.forEach(function (p) { byProg[p.id] = p; });
  var others = FY.schools.filter(function (s) { return !s.home; });
  var nOthers = others.length;
  var CAREER = ["實習", "海外或田野", "總結專題或論文", "職涯課排進課表"];
  var CAREER_HEAD = { "職涯課排進課表": "職涯課" };

  function schoolCell(s, open) {
    var name = s.home ? "★ ICI（本院）" : (byProg[s.id] ? byProg[s.id].short : s.school);
    var dot = s.home ? "" : "<span class='rg' style='background:" + ((Viz && Viz.REGION_COLOR[s.region]) || "#555") + "' title='" + esc(s.region) + "'></span>";
    return "<td class='sch'><button type='button' class='fy-toggle' aria-expanded='" + open + "'>" + (open ? "▾ " : "▸ ") + esc(name) + "</button>" + dot + "</td>";
  }
  function mark(v) {
    return v === "有" ? "<span class='vc req lg'><span class='sym'>●</span> 有</span>" : "<span class='vc unk lg'><span class='sym'>·</span> 沒寫</span>";
  }
  function cell(v) {
    var c = (Viz && Viz.CELL[v]) || ["unk", "?", v];
    return "<span class='vc " + c[0] + " lg'><span class='sym'>" + c[1] + "</span> " + esc(c[2]) + "</span>";
  }
  function topText(t) { return t === "沒有找到" ? "<span class='fy-none'>沒有找到</span>" : esc(t); }
  function levels(l) { return l.length ? esc(l.join("、")) : "—"; }
  function sources(c) {
    var h = c.urls.map(function (u) { return "<a href='" + esc(u) + "' target='_blank' rel='noopener'>" + esc(u) + "</a>"; });
    if (c.srcLabel) h.unshift(esc(c.srcLabel));   // ICI：本機檔案不放路徑、不做連結
    return h.length ? "<div class='fy-src'><b>出處：</b>" + h.join("<br>") + "</div>" : "";
  }
  function courseHtml(c, withFuncs) {
    var metaLine = [c.req && ("修別：" + c.req), c.credit !== "" && ("學分：" + c.credit), c.term && ("年級學期：" + c.term), c.mode && ("上課方式：" + c.mode), c.level && ("層級：" + c.level)].filter(Boolean).join("　");
    var h = "<div class='fy-course'><div class='fy-cname'>" + (c.code ? "<span class='fy-code'>" + esc(c.code) + "</span> " : "") + esc(c.name) + "</div>" +
      "<div class='fy-meta'>" + esc(metaLine) + "</div>" +
      (c.summary ? "<div class='fy-sum'>依據：" + esc(c.summary) + "</div>" : "");
    if (withFuncs) {
      h += "<ul class='fy-funcs'>" + FY.funcOrder.map(function (k) {
        var f = c.funcs[k]; return "<li>" + mark(f.v) + " <b>" + esc(k) + "</b>" + (f.basis ? "：" + esc(f.basis) : "") + "</li>";
      }).join("") + "</ul>";
    }
    return h + (c.note ? "<div class='fy-note'>備註：" + esc(c.note) + "</div>" : "") + sources(c) + "</div>";
  }
  function coursesOf(id, cat) { return FY.courses.filter(function (c) { return c.id === id && c.cat === cat; }); }

  // ---- D 新生和學術能力課 ----
  var openD = {}, openE = {}, sortE = false;
  function aggFuncs(s) { var o = {}; coursesOf(s.id, "A").forEach(function (c) { FY.funcOrder.forEach(function (k) { if (c.funcs[k].v === "有") o[k] = true; }); }); return o; }
  function drawD() {
    var cols = FY.funcOrder;
    var h = "<thead><tr><th class='sch'>學校</th><th>門數</th><th>最高修別</th><th>層級</th>" + cols.map(function (k) { return "<th title='" + esc(FY.funcs[k]) + "'>" + esc(k) + "</th>"; }).join("") + "</tr></thead><tbody>";
    FY.schools.forEach(function (s) {
      var open = !!openD[s.id], f = aggFuncs(s), none = s.A.n === 0;
      h += "<tr data-fy='" + s.id + "' class='fy-row" + (s.home ? " home" : "") + "'>" + schoolCell(s, open) + "<td>" + s.A.n + "</td><td>" + topText(s.A.top) + "</td><td>" + levels(s.A.levels) + "</td>" +
        (none ? "<td colspan='" + cols.length + "' class='fy-none'>沒有找到</td>" : cols.map(function (k) { return "<td data-func='" + esc(k) + "' data-v='" + (f[k] ? "有" : "沒寫") + "'>" + mark(f[k] ? "有" : "沒寫") + "</td>"; }).join("")) + "</tr>";
      if (open) {
        var cs = coursesOf(s.id, "A");
        h += "<tr class='fy-detail' data-detail='" + s.id + "'><td colspan='" + (4 + cols.length) + "'><div class='fy-box'>" +
          (cs.length ? cs.map(function (c) { return courseHtml(c, true); }).join("") : "<p class='fy-none'>沒有找到這類課。" + esc(s.missing) + "</p>") + "</div></td></tr>";
      }
    });
    $("fyTable").innerHTML = h + "</tbody>";
  }

  // ---- E 職涯連結 ----
  function drawE() {
    var list = FY.schools.filter(function (s) { return !s.home; });
    var idx = {}; FY.schools.forEach(function (s, i) { idx[s.id] = i; });
    if (sortE) list.sort(function (a, b) { return b.careerReq - a.careerReq || idx[a.id] - idx[b.id]; });
    list = FY.schools.filter(function (s) { return s.home; }).concat(list);   // ICI 固定第一列
    var h = "<thead><tr><th class='sch'>學校</th>" + CAREER.map(function (k) { return "<th>" + esc(CAREER_HEAD[k] || k) + "</th>"; }).join("") +
      "<th><button type='button' class='sort" + (sortE ? " on" : "") + "' id='fySortReq' aria-pressed='" + sortE + "'>必修數" + (sortE ? " ▼" : "") + "</button></th><th>職涯課門數</th><th>職涯課最高修別</th><th>職涯課層級</th></tr></thead><tbody>";
    list.forEach(function (s) {
      var open = !!openE[s.id];
      h += "<tr data-fy='" + s.id + "' class='fy-row" + (s.home ? " home" : "") + "'>" + schoolCell(s, open) +
        CAREER.map(function (k) { return "<td data-career='" + esc(k) + "' data-v='" + esc(s.career[k]) + "'>" + cell(s.career[k]) + "</td>"; }).join("") +
        "<td class='fy-req' data-req='" + s.careerReq + "'><b>" + s.careerReq + "</b></td><td>" + s.B.n + "</td><td>" + topText(s.B.top) + "</td><td>" + levels(s.B.levels) + "</td></tr>";
      if (open) {
        var cs = coursesOf(s.id, "B");
        h += "<tr class='fy-detail' data-detail='" + s.id + "'><td colspan='" + (CAREER.length + 5) + "'><div class='fy-box'>" +
          (cs.length ? cs.map(function (c) { return courseHtml(c, false); }).join("") : "<p class='fy-none'>沒有找到職涯課。" + esc(s.missing) + "</p>") + "</div></td></tr>";
      }
    });
    $("careerTable").innerHTML = h + "</tbody>";
  }

  // ---- 說明文字（從 S5 的新生與學術能力課.md、職涯分析.md 摘，數字照資料算）----
  var nReqA = others.filter(function (s) { return s.A.top === "必修"; }).length;
  var nOwnA = others.filter(function (s) { return s.A.own; }).length;
  var nNoneA = others.filter(function (s) { return s.A.n === 0; }).length;
  $("fyIntro").innerHTML =
    "這區看各校有沒有幫新生建立學術能力、了解學程、規劃修課的課（新生研討課、大學適應課、學術寫作課、導師制等），不是 Introduction to Global Studies 這類內容導論課。" +
    nOthers + " 所裡有 " + nReqA + " 所有必修的這類課，但學程自己開的必修只有 " + nOwnA + " 所，其他多是全院或全校開的；" + nNoneA + " 所沒有找到。" +
    "六個功能裡最常見的是學術能力，邀講者、教師介紹很少寫進課程說明。ICI 沒有獨立的新生研討課，這些功能放在大一上必修的「全球研究導論」裡。";
  $("fyFuncs").innerHTML = "<b>六個功能：</b>" + FY.funcOrder.map(function (k) { return "<span class='fy-def'><b>" + esc(k) + "</b>：" + esc(FY.funcs[k]) + "</span>"; }).join("");
  var reqCount = function (k) { return others.filter(function (s) { return s.career[k] === "必修"; }).length; };
  var all4 = others.filter(function (s) { return s.careerReq === 4; }).map(function (s) { return byProg[s.id] ? byProg[s.id].short : s.school; });
  var nB = others.filter(function (s) { return s.B.n > 0; }).length;
  $("careerIntro").innerHTML =
    "這區看各校怎麼把學生接到職涯：實習、海外或田野、總結專題或論文、職涯課這四項，有幾項是必修（就是 A 圖的縱軸）。" +
    nOthers + " 所裡，總結專題或論文最常是必修（" + reqCount("總結專題或論文") + " 所），實習最少（" + reqCount("實習") + " 所）" +
    (all4.length ? "；四項都必修的只有 " + esc(all4.join("、")) : "") + "。" +
    nB + " 所找到職涯課或帶研討的實習課，常見的內容是自我評估、認識職涯路徑、履歷、面試、人脈、作品集；多數只有一門，集中在大一下到大二，Essex、NUS、Bond 做成跨年的序列。" +
    "ICI 四項都不是必修，職涯內容集中在大一上必修的「全球研究導論」裡，課表上看不到二年級以後接續的職涯課或實習研討。";

  function bindTable(id, open, draw) {
    $(id).addEventListener("click", function (e) {
      if (e.target.closest("a")) return;
      if (e.target.id === "fySortReq") { sortE = !sortE; draw(); return; }
      var tr = e.target.closest("tr.fy-row");
      if (!tr) return;
      var sid = tr.getAttribute("data-fy"); open[sid] = !open[sid]; draw();
      var again = document.querySelector("#" + id + " tr[data-fy='" + sid + "'] .fy-toggle");
      if (again) again.focus({ preventScroll: true });
    });
  }
  $("vizD").hidden = false; $("vizE").hidden = false;
  drawD(); drawE();
  bindTable("fyTable", openD, drawD);
  bindTable("careerTable", openE, drawE);
  window.FYView = { drawD: drawD, drawE: drawE };
})();
