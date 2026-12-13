// 語言切換（中文／English）。三頁共用，要在 text.js 之前載入。
// 決定語言的順序：網址 ?lang=en 或 ?lang=zh → 學生自己瀏覽器記住的選擇 → 預設中文。
// 選擇只存在學生自己的瀏覽器（localStorage），不送到任何地方。
(function (root) {
  var KEY = "ici-lang-v1";
  function detect() {
    var lang = null;
    try {
      var m = /[?&]lang=(en|zh)\b/.exec(root.location ? root.location.search : "");
      if (m) { lang = m[1]; root.localStorage.setItem(KEY, lang); }
      else lang = root.localStorage.getItem(KEY);
    } catch (e) { }
    return lang === "en" ? "en" : "zh";
  }
  var lang = root.document ? detect() : "zh"; // node 測試裡沒有瀏覽器，一律中文

  // 有英文就用英文，沒有就退回中文（英文資料還沒接上的地方不會空白）
  function pick(zh, en) { return lang === "en" && en != null && String(en).trim() !== "" ? en : zh; }
  // 從資料物件拿欄位：英文模式先找 key + "En"（例如 nameEn），沒有就用中文的 key
  function field(obj, key) { return obj ? pick(obj[key], obj[key + "En"]) : ""; }

  function setLang(l) {
    try { root.localStorage.setItem(KEY, l); } catch (e) { }
    // 網址上的 ?lang= 換成新的語言（# 後面的東西保留），重新載入
    var url = root.location.pathname + root.location.search.replace(/([?&])lang=(en|zh)&?/, "$1").replace(/[?&]$/, "");
    url += (url.indexOf("?") >= 0 ? "&" : "?") + "lang=" + l + root.location.hash;
    root.location.href = url;
  }

  // 頁首的「中文／English」按鈕
  function mountToggle(el) {
    if (!el) return;
    el.className = "lang-toggle";
    el.setAttribute("role", "group");
    el.setAttribute("aria-label", lang === "en" ? "Language" : "語言");
    el.innerHTML = "<button type='button' data-lang='zh'" + (lang === "zh" ? " aria-pressed='true' class='on'" : "") + ">中文</button>" +
      "<button type='button' data-lang='en'" + (lang === "en" ? " aria-pressed='true' class='on'" : "") + ">English</button>";
    el.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("button[data-lang]");
      if (b && b.getAttribute("data-lang") !== lang) setLang(b.getAttribute("data-lang"));
    });
  }
  // 英文模式頁尾的小字
  function mountCredit(el) {
    if (!el) return;
    el.hidden = lang !== "en";
    el.textContent = lang === "en" ? "English version translated by Claude（Claude 翻譯）" : "";
  }

  if (root.document) root.document.documentElement.lang = lang === "en" ? "en" : "zh-Hant-TW";
  var api = { lang: lang, pick: pick, field: field, setLang: setLang, mountToggle: mountToggle, mountCredit: mountCredit, KEY: KEY };
  root.I18N = api;
  if (typeof module !== "undefined") module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
