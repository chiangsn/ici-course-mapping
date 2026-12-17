// 「怎麼運作」小圖＋步驟列（同一個元件）：① 勾課 → ② 看能力 → ③ 看職涯案例。
// 主頁和職涯頁共用；收起來的狀態只存在學生自己的瀏覽器。
(function (root) {
  var TEXT_EN = {
    label: "How this site works",
    steps: [
      { n: "①", label: "Check courses", line: "Check the courses you took" },
      { n: "②", label: "See abilities", line: "Courses build abilities", desc: "An ability is made of a few categories; take enough courses in each category to complete it" },
      { n: "③", label: "See career cases", line: "Abilities combine into careers", desc: "A job or a graduate program needs several abilities together" }
    ],
    here: "You are here",
    collapse: "Got it, hide this",
    expand: "How does it work?",
    reference: "Reference: tree view and floating map",
    programs: "For faculty: Global Studies programs worldwide"
  };
  var TEXT = {
    label: "網站怎麼運作",
    steps: [
      { n: "①", label: "勾課", line: "勾你修過的課" },
      { n: "②", label: "看能力", line: "課累積成能力", desc: "一項能力由幾類課組成，每類修夠就完成" },
      { n: "③", label: "看職涯案例", line: "能力組合成職涯", desc: "一份工作或一個研究所，需要好幾項能力組合在一起" }
    ],
    here: "你在這裡",
    collapse: "我看懂了，收起來",
    expand: "怎麼運作？",
    reference: "參考版：樹狀圖與浮動地圖",
    programs: "同事參考：各國 Global Studies 學程"
  };
  if (root.I18N && root.I18N.lang === "en") TEXT = TEXT_EN; // 英文模式（js/i18n.js）
  var KEY = "ici-flow-collapsed-v1";

  // 每一頁的步驟連結。page：main（主頁，①② 都在這頁）／careers（職涯頁）
  //   ① 跳到主頁左邊的課程清單（#step=1 → id="side"）
  //   ② 跳到主頁右邊的能力卡（#step=2 → id="recipeSection"）
  //   ③ 職涯頁
  function steps(page) {
    var base = page === "careers" ? "../" : "";
    var hrefs = page === "careers"
      ? [base + "index.html#step=1", base + "index.html#step=2", "#"]
      : ["#step=1", "#step=2", "careers/index.html"];
    var current = page === "careers" ? [false, false, true] : [true, true, false];
    return TEXT.steps.map(function (s, i) {
      return { n: s.n, label: s.label, line: s.line, desc: s.desc, href: hrefs[i], current: current[i] };
    });
  }
  function referenceHref(page) { return (page === "careers" ? "../" : "") + "maps/index.html"; }
  // 給同事看的學程比較頁（第十九段；不算學生的步驟）
  function programsHref(page) { return (page === "careers" ? "../" : "") + "programs/index.html"; }
  var TARGET = { 1: "side", 2: "recipeSection" }; // 主頁裡 ①② 對到的區塊

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]; }); }
  function isCollapsed() { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
  function setCollapsed(v) { try { localStorage.setItem(KEY, v ? "1" : "0"); } catch (e) { } }

  function mount(el, page) {
    function draw() {
      var col = isCollapsed();
      var list = steps(page);
      el.className = "flow" + (col ? " collapsed" : "");
      el.setAttribute("aria-label", TEXT.label);
      el.innerHTML = "<ol class='flow-steps'>" + list.map(function (s, i) {
        return (i ? "<li class='flow-arrow' aria-hidden='true'>→</li>" : "") +
          "<li class='flow-step" + (s.current ? " current" : "") + "'>" +
          "<a href='" + esc(s.href) + "' data-step='" + (i + 1) + "'" + (s.current ? " aria-current='step'" : "") + ">" +
          "<span class='fs-n'>" + s.n + "</span> <span class='fs-label'>" + esc(s.label) + "</span>" +
          (s.current ? " <span class='fs-here'>" + TEXT.here + "</span>" : "") + "</a>" +
          (col ? "" : "<div class='fs-line'>" + esc(s.line) + "</div>" + (s.desc ? "<div class='fs-desc'>" + esc(s.desc) + "</div>" : "")) +
          "</li>";
      }).join("") + "</ol>" +
        "<div class='flow-side'><button type='button' class='flow-toggle'>" + (col ? TEXT.expand : TEXT.collapse) + "</button>" +
        "<a class='flow-ref' href='" + esc(referenceHref(page)) + "'>" + TEXT.reference + "</a>" +
        "<a class='flow-ref' href='" + esc(programsHref(page)) + "'>" + TEXT.programs + "</a></div>";
      el.querySelector(".flow-toggle").addEventListener("click", function () { setCollapsed(!isCollapsed()); draw(); });
    }
    draw();
    if (page === "main") {
      // ①② 在主頁：點了捲到對應的區塊（手機上下排時特別需要）
      function go() {
        var m = /step=([12])/.exec(location.hash);
        if (!m) return;
        if (m[1] === "1" && document.getElementById("sideTakenBtn")) document.getElementById("sideTakenBtn").click();
        var t = document.getElementById(TARGET[m[1]]);
        if (!t) return;
        var y0 = window.scrollY;
        t.scrollIntoView({ behavior: "smooth", block: "start" });
        // 有些瀏覽器不做平滑捲動：0.6 秒後還沒動，就直接跳過去
        setTimeout(function () { if (window.scrollY === y0) t.scrollIntoView({ block: "start" }); }, 600);
      }
      el.addEventListener("click", function (e) {
        var a = e.target.closest && e.target.closest("a[data-step]");
        if (!a || a.getAttribute("data-step") === "3") return;
        e.preventDefault();
        if (location.hash !== "#step=" + a.getAttribute("data-step")) history.replaceState(null, "", "#step=" + a.getAttribute("data-step"));
        go();
      });
      setTimeout(go, 0);
    } else if (page === "careers") {
      el.addEventListener("click", function (e) {
        var a = e.target.closest && e.target.closest("a[data-step='3']");
        if (a) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }
      });
    }
  }

  var api = { steps: steps, referenceHref: referenceHref, programsHref: programsHref, TARGET: TARGET, TEXT: TEXT, mount: mount };
  root.Flow = api;
  if (typeof module !== "undefined") module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
