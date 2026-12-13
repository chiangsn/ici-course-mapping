// 職涯頁畫面：從案例看／從能力組合看；職缺、研究所篩選。勾的能力只存在學生自己的瀏覽器。
// 中英文：介面文字在下面 CT（中文）／CT_EN（英文，Claude 翻譯）；案例資料的英文欄（S3 的 _en）用 I18N.pick，還沒有就退回中文。
(function () {
  var D = window.CAREER_DATA, C = window.COURSE_DATA, T = window.TEXT, Logic = window.Logic, CL = window.CareerLogic, I18N = window.I18N;
  var pick = I18N.pick;
  var CT = {
    title: "能力組合 × 職涯與研究所案例",
    notice: "這些是 2026 年 12 月看到的真實職缺和研究所案例，用來說明能力怎麼組合；不代表修完這些課就能得到這份工作。職場要求會變，請自己持續累積、關注。",
    viewCases: "從案例看",
    expand: "展開 ▾",
    collapse: "收合 ▴",
    viewCombo: "從能力組合看",
    types: [["all", "全部"], ["職缺", "職缺"], ["研究所", "研究所"]],
    typeName: { "職缺": "職缺", "研究所": "研究所" },
    orgType: {},
    statusText: {},
    comboIntro: "勾幾項能力（你已經有的或想培養的），下面列出結合這些能力的案例，重疊越多越前面。",
    pickDone: "勾我已完成的能力",
    pickClear: "全部清除",
    caseCount: function (n) { return n + " 個案例"; },
    noCase: "目前還沒有收到案例",
    noCaseFor: function (names) { return names.join("、") + "：目前還沒有收到案例。"; },
    pickFirst: "先在上面勾幾項能力。",
    resultCases: function (n) { return "共 " + n + " 個案例。點卡片看要求和每項能力的依據；點能力回到主頁那張能力卡。"; },
    resultCombo: function (n) { return "有 " + n + " 個案例結合了你選的能力。"; },
    combine: function (n, others) { return "結合了你選的 " + n + " 項能力" + (others.length ? "，另外還需要 " + others.join("、") : ""); },
    youDone: "你已完成",
    short: function (n) { return "還差 " + n + " 門"; },
    weak: "關聯較弱",
    conf: function (x) { return "信心：" + x; },
    confWord: { "高": "高", "中": "中", "低": "低" },
    summary: "重點整理（用我們自己的話寫，完整內容請看原始連結）",
    tagText: { "修課培養": "修課培養", "課外培養": "課外培養", "畢業後累積": "畢業後累積" },
    tagCourseTitle: "回到主頁的能力卡（② 看能力）",
    abilities: "結合的能力（Claude 對應）",
    link: "原始連結（可能已下架）",
    date: function (d) { return "擷取日期：" + d; },
    status: function (s) { return "擷取當時：" + s; },
    claude: "能力對應：Claude 對應",
    outsideTitle: "課程地圖以外，職缺常要的",
    outsideNote: "這些不在 12 項能力裡，要在課外累積（實習、工作經驗、語言、專案）。數字是 18 個職缺裡有幾個提到。",
    outsideItem: function (cat, jobs) { return cat + "：" + jobs + " 個職缺"; },
    outsideCat: {},
    outsideExamples: { "年資": "多數要 1–8 年工作經驗", "外語": "英文寫作與口語；有的要法語、德語或其他亞洲語言", "學歷": "不少要碩士或以上", "專案管理": "專案與預算管理、跨團隊交付", "溝通與對外": "面對媒體和決策者、主持會議、辦工作坊", "程式與工具": "git、SQL、Office 等", "領域知識": "例如電力管制、通訊政策、農業" },
    builtAt: function (d) { return "案例資料：S3 整理（" + d + "）"; },
    sep: "、", gap: "　", lp: "（", rp: "）", colon: "：", comma: "，"
  };
  var CT_EN = {
    title: "Abilities × Career and Graduate School Cases",
    notice: "These are real job openings and graduate programs we saw in December 2026. They show how abilities combine. Taking these courses does not mean you will get the job. Job requirements change, so keep building your skills and keep an eye on them.",
    viewCases: "By case",
    expand: "Open ▾",
    collapse: "Close ▴",
    viewCombo: "By ability mix",
    types: [["all", "All"], ["職缺", "Jobs"], ["研究所", "Graduate programs"]],
    typeName: { "職缺": "Job", "研究所": "Graduate program" },
    orgType: { "NGO": "NGO", "企業": "Company", "國際組織": "International organization", "大學": "University", "新創": "Startup", "智庫": "Think tank", "政府": "Government" },
    // 擷取當時的狀態（S3 沒有英文欄；固定的幾句，S2 自己的對照表，Claude 翻譯）
    statusText: { "擷取當日刊登中": "Open on the capture date", "擷取當日內容": "Content on the capture date",
      "擷取當日刊登中（優先申請期限 2026-11-09 已過）": "Open on the capture date (priority deadline 2026-11-09 had passed)",
      "擷取當日內容（七個專長只能選一個，對應的能力依所選專長而定）": "Content on the capture date (students pick one of seven tracks; the matching abilities depend on the track)",
      "課程頁擷取當日內容；招生條件頁沒有抓到內容": "Course page content on the capture date; the admission page had no content" },
    comboIntro: "Check a few abilities (ones you have or want to build). Cases that combine them are listed below; more overlap comes first.",
    pickDone: "Check abilities I finished",
    pickClear: "Clear all",
    caseCount: function (n) { return n + (n === 1 ? " case" : " cases"); },
    noCase: "No cases yet",
    noCaseFor: function (names) { return names.join(", ") + ": no cases yet."; },
    pickFirst: "Check a few abilities above first.",
    resultCases: function (n) { return n + " cases. Click a card to see the requirements and why each ability fits; click an ability to go back to its card on the main page."; },
    resultCombo: function (n) { return n + (n === 1 ? " case combines" : " cases combine") + " the abilities you picked."; },
    combine: function (n, others) { return "Combines " + n + " of your abilities" + (others.length ? "; also needs " + others.join(", ") : ""); },
    youDone: "You finished this",
    short: function (n) { return n + " more " + (n === 1 ? "course" : "courses"); },
    weak: "weak link",
    conf: function (x) { return "confidence: " + x; },
    confWord: { "高": "high", "中": "medium", "低": "low" },
    summary: "Key points (in our own words; see the original link for full details)",
    tagText: { "修課培養": "Built through courses", "課外培養": "Built outside class", "畢業後累積": "Gained after graduation" },
    tagCourseTitle: "Back to the ability cards on the main page (② See abilities)",
    abilities: "Abilities it combines (matched by Claude)",
    link: "Original link (may be removed)",
    date: function (d) { return "Captured: " + d; },
    status: function (s) { return "At capture: " + s; },
    claude: "Ability matching: by Claude",
    outsideTitle: "Often asked by jobs, but outside the course map",
    outsideNote: "These are not among the 12 abilities. Build them outside class (internships, work, languages, projects). The number shows how many of the 18 jobs mention it.",
    outsideItem: function (cat, jobs) { return cat + ": " + jobs + " jobs"; },
    // 和 S3 的英文用詞一致（S3 REPORT 第三段）
    outsideCat: { "年資": "Years of experience", "外語": "Languages", "學歷": "Education", "專案管理": "Project management", "溝通與對外": "Communication and outreach", "程式與工具": "Software and tools", "領域知識": "Domain knowledge", "其他": "Other" },
    outsideExamples: { "年資": "most ask for 1–8 years of work experience", "外語": "English writing and speaking; some ask for French, German or another Asian language", "學歷": "many ask for a master's degree or higher", "專案管理": "managing projects and budgets, delivering across teams", "溝通與對外": "dealing with media and decision-makers, running meetings and workshops", "程式與工具": "git, SQL, Office, etc.", "領域知識": "for example power regulation, telecom policy, agriculture" },
    builtAt: function (d) { return "Case data: compiled by S3 (" + d + ")"; },
    sep: ", ", gap: " · ", lp: " (", rp: ")", colon: ": ", comma: ", "
  };
  if (I18N.lang === "en") CT = CT_EN;
  function show(table, v) { return (CT[table] && CT[table][v]) || v; }

  var TAKEN_KEY = "ici-course-map-taken-v1", PICK_KEY = "ici-careers-abilities-v1";
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]; }); }
  function $(id) { return document.getElementById(id); }
  function load(k) { try { return JSON.parse(localStorage.getItem(k) || "[]"); } catch (e) { return []; } }
  function save() { try { localStorage.setItem(PICK_KEY, JSON.stringify(picked)); } catch (e) { } }

  var byCode = Logic.byCode(C);
  var recipeIds = (C.recipes || []).map(function (r) { return r.id; });
  var taken = load(TAKEN_KEY).filter(function (k) { return byCode[k]; });   // 在主頁勾的課（同一個瀏覽器）
  var picked = load(PICK_KEY).filter(function (k) { return recipeIds.indexOf(k) >= 0; });
  var view = "cases", type = "all", open = {};
  // 示範用網址：#view=combo&ab=K11,K01&type=研究所&open=J01（# 後面的內容不會送到伺服器）
  var hash = decodeURIComponent(location.hash);
  (function () {
    var m;
    if ((m = /view=(\w+)/.exec(hash)) && (m[1] === "combo" || m[1] === "cases")) view = m[1];
    if ((m = /ab=([^&]*)/.exec(hash))) picked = m[1].split(",").filter(function (k) { return recipeIds.indexOf(k) >= 0; });
    if ((m = /type=([^&]*)/.exec(hash)) && (m[1] === "職缺" || m[1] === "研究所")) type = m[1];
    if ((m = /open=([^&]*)/.exec(hash))) m[1].split(",").forEach(function (k) { open[k] = true; });
    if ((m = /taken=([^&]*)/.exec(hash))) taken = m[1].split(",").filter(function (k) { return byCode[k]; });
  })();
  var status = CL.abilityStatus(C, taken, Logic);
  var counts = CL.caseCounts(D.cases);
  // 能力短名稱：用 S1 的（同一個 K 編號），英文模式用 S1 的英文短名稱
  function abTitle(id) { return status[id] ? pick(status[id].title, status[id].titleEn) : id; }
  // 卡片副標：機構（有寫進資料檔才有）・機構類型・地點
  function subtitle(c) { return [pick(c.org, c.orgEn), show("orgType", c.orgType), pick(c.place, c.placeEn)].filter(Boolean).join(T.dot); }

  // ---- 固定文字 ----
  document.title = CT.title;
  $("title").textContent = CT.title;
  $("disclaimer").textContent = T.disclaimer;
  $("footDisclaimer").textContent = T.disclaimer;
  $("notice").textContent = CT.notice;
  $("privacy").textContent = T.privacy;
  $("builtAt").textContent = CT.builtAt(D.sourceDate);
  $("viewCases").textContent = CT.viewCases;
  $("viewCombo").textContent = CT.viewCombo;
  $("comboIntro").textContent = CT.comboIntro;
  $("pickDone").textContent = CT.pickDone;
  $("pickClear").textContent = CT.pickClear;
  $("outsideTitle").textContent = CT.outsideTitle;
  $("outsideNote").textContent = CT.outsideNote;
  I18N.mountToggle($("langToggle"));
  I18N.mountCredit($("langCredit"));
  // 依「幾個職缺提到」排，取前 5 類（「其他」不列）
  $("outsideList").innerHTML = D.outside.filter(function (o) { return o.category !== "其他" && o.jobs > 0; })
    .sort(function (a, b) { return b.jobs - a.jobs; }).slice(0, 5).map(function (o) {
    var ex = CT.outsideExamples[o.category];
    return "<li><b>" + esc(CT.outsideItem(show("outsideCat", o.category), o.jobs)) + "</b>" + (ex ? CT.gap + esc(ex) : "") + "</li>";
  }).join("");

  // ---- 能力小標籤：完成了沒有；點了回主頁那張能力卡 ----
  function abChip(a, picked) {
    var st = status[a.id];
    var state = st && st.done ? "<span class='st'>" + CT.youDone + "</span>" : (st ? "<span class='st'>" + CT.short(st.short) + "</span>" : "");
    return "<a class='ab" + (st && st.done ? " done" : "") + (a.confidence === "低" ? " weak" : "") + (picked ? " picked" : "") +
      "' href='../index.html#goal=K:" + a.id + "&side=goal' title='" + esc(CT.conf(show("confWord", a.confidence))) + "'>" + esc(abTitle(a.id)) + state + "</a>";
  }

  function card(c, comboInfo) {
    var isOpen = open[c.id];
    // 只有右上角的按鈕和標題區負責展開／收合；展開後的內容可以自由選字、複製（第十二段）
    var h = "<div class='rcard case" + (isOpen ? " open" : "") + "' data-case='" + c.id + "'>" +
      "<button type='button' class='card-toggle' data-toggle-case='" + c.id + "' aria-expanded='" + (isOpen ? "true" : "false") + "'>" + (isOpen ? CT.collapse : CT.expand) + "</button>" +
      "<div class='ctype'>" + esc(show("typeName", c.type)) + "</div>" +
      "<div class='name'>" + esc(pick(c.name, c.nameEn)) + "</div>" +
      "<div class='sub'>" + esc(subtitle(c)) + "</div>";
    if (comboInfo) h += "<div class='combine'>" + esc(CT.combine(comboInfo.matched.length, comboInfo.others.map(abTitle))) + "</div>";
    h += "<div class='abs'>" + c.abilities.map(function (a) { return abChip(a, comboInfo && comboInfo.matched.indexOf(a.id) >= 0); }).join("") + "</div>";
    if (isOpen) {
      // 要求分類（S3 第二段）：職缺每條摘要前面一個標籤；研究所沒有分類，照原樣顯示
      var summary = c.summaryEn && c.summaryEn.length === c.summary.length ? pick(c.summary, c.summaryEn) : c.summary;
      var tags = c.summaryTags && c.summaryTags.length === c.summary.length ? c.summaryTags : null;
      h += "<div class='cbody'><h4>" + CT.summary + "</h4>" +
        "<ul class='summary" + (tags ? " tagged" : "") + "'>" + summary.map(function (s, i) {
          return "<li>" + (tags ? tagHtml(tags[i]) : "") + esc(s) + "</li>";
        }).join("") + "</ul>" +
        "<h4>" + CT.abilities + "</h4><ul class='basis'>" + c.abilities.map(function (a) {
          return "<li class='" + (a.confidence === "低" ? "weak" : "") + "'><b>" + esc(abTitle(a.id)) + "</b>" + CT.lp + esc(CT.conf(show("confWord", a.confidence))) +
            (a.confidence === "低" ? CT.comma + CT.weak : "") + CT.rp + CT.colon + esc(pick(a.basis, a.basisEn)) + "</li>";
        }).join("") + "</ul>" +
        "<div class='src'><a href='" + esc(c.url) + "' target='_blank' rel='noopener'>" + CT.link + "</a>" + CT.gap + esc(CT.date(c.date)) +
        (c.status ? CT.gap + esc(CT.status(show("statusText", c.status))) : "") + CT.gap + CT.claude + "</div></div>";
    }
    return h + "</div>";
  }

  // 要求分類標籤（D-36）：上方不放圖例說明（使用者 2026-12-10 要求移除）。標籤上一定有字（色盲也分得出來）。修課培養、課外培養是同一個綠色系的深淺兩色
  // （大學期間能準備），畢業後累積是橘色。「修課培養」可以點，回到主頁的能力卡（② 看能力）。
  var TAG = { "修課培養": "course", "課外培養": "extra", "畢業後累積": "after" };
  function tagHtml(t) {
    var label = esc(CT.tagText[t] || t);
    if (t === "修課培養")
      return "<a class='rtag course' data-tag='" + esc(t) + "' href='../index.html#step=2' title='" + esc(CT.tagCourseTitle) + "'>" + label + " →</a>";
    return "<span class='rtag " + (TAG[t] || "") + "' data-tag='" + esc(t) + "'>" + label + "</span>";
  }

  function renderPick() {
    $("abPick").innerHTML = (C.recipes || []).map(function (r) {
      var st = status[r.id];
      return "<label class='row'><input type='checkbox' value='" + r.id + "'" + (picked.indexOf(r.id) >= 0 ? " checked" : "") + ">" +
        "<span>" + esc(abTitle(r.id)) + (st && st.done ? " <span class='mine'>✓ " + CT.youDone + "</span>" : "") +
        "<br><span class='meta'>" + (counts[r.id] ? CT.caseCount(counts[r.id]) : CT.noCase) + "</span></span></label>";
    }).join("");
    Array.prototype.forEach.call($("abPick").querySelectorAll("input"), function (i) {
      i.addEventListener("change", function () {
        if (i.checked) picked.push(i.value); else picked = picked.filter(function (x) { return x !== i.value; });
        save(); render();
      });
    });
  }

  function render() {
    // 分頁、篩選
    Array.prototype.forEach.call(document.querySelectorAll(".view-tabs .side-tab"), function (b) { b.classList.toggle("active", b.getAttribute("data-view") === view); });
    var pool = CL.filterCases(D.cases, type);
    $("typeFilter").innerHTML = CT.types.map(function (t) {
      var n = CL.filterCases(D.cases, t[0]).length;
      return "<button type='button' class='tf" + (type === t[0] ? " active" : "") + "' data-type='" + t[0] + "'>" + t[1] + " " + n + "</button>";
    }).join("");
    $("comboPick").hidden = view !== "combo";
    var html = "", note = "";
    if (view === "cases") {
      note = CT.resultCases(pool.length);
      html = pool.map(function (c) { return card(c); }).join("");
    } else {
      renderPick();
      var empty = picked.filter(function (id) { return !counts[id]; });
      if (!picked.length) note = CT.pickFirst;
      else {
        var list = CL.byCombo(pool, picked);
        // 選的能力裡有沒有案例的（例如 K03），直接說「目前還沒有收到案例」，不會空白
        if (!list.length) note = empty.length === picked.length ? CT.noCaseFor(empty.map(abTitle)) : CT.noCase + (I18N.lang === "en" ? "." : "。");
        else note = (empty.length ? CT.noCaseFor(empty.map(abTitle)) + " " : "") + CT.resultCombo(list.length);
        html = list.map(function (x) { return card(x.c, x); }).join("");
      }
    }
    $("resultNote").textContent = note;
    $("caseCards").innerHTML = html;
  }

  // ---- 互動 ----
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t.closest("a")) return; // 連結（能力回主頁、原始連結）照常打開
    var v = t.closest(".view-tabs .side-tab");
    if (v) { view = v.getAttribute("data-view"); render(); return; }
    var f = t.closest(".tf");
    if (f) { type = f.getAttribute("data-type"); render(); return; }
    var b = t.closest("[data-toggle-case]");
    if (b) { toggleCase(b.getAttribute("data-toggle-case")); return; }
    var c = t.closest("[data-case]");
    // 點卡片的標題區也可以展開／收合；但點在展開後的內容裡、或正在選字時不動（才能複製文字）
    if (c && !t.closest(".cbody") && !hasSelection()) toggleCase(c.getAttribute("data-case"));
  });
  function hasSelection() {
    var sel = window.getSelection && window.getSelection();
    return !!(sel && !sel.isCollapsed && String(sel).trim());
  }
  function toggleCase(id) {
    open[id] = !open[id]; render();
    var again = document.querySelector("[data-toggle-case='" + id + "']");
    if (again) again.focus({ preventScroll: true });
  }
  $("pickDone").addEventListener("click", function () {
    picked = recipeIds.filter(function (id) { return status[id] && status[id].done; });
    save(); render();
  });
  $("pickClear").addEventListener("click", function () { picked = []; save(); render(); });

  render();
  Flow.mount($("flow"), "careers"); // 「怎麼運作」小圖＋步驟列（../js/flow.js）
})();
