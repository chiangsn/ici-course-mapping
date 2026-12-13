// 職涯頁的計算：篩選、能力組合排序、學生在主頁勾的課完成了哪些能力。純計算，瀏覽器和測試（node）都用這一份。
(function (root) {
  // 每項能力：學生（用主頁勾的課）完成了沒有、還差幾門；用主頁同一套算法（Logic.recipeCards）
  function abilityStatus(courseData, taken, Logic) {
    var out = {};
    Logic.recipeCards(courseData, taken).forEach(function (c) {
      out[c.code] = { id: c.code, title: c.title, titleEn: c.titleEn || null, name: c.name, done: c.done, short: c.short };
    });
    return out;
  }

  // 篩選：all／職缺／研究所
  function filterCases(cases, type) {
    return type === "職缺" || type === "研究所" ? cases.filter(function (c) { return c.type === type; }) : cases.slice();
  }

  // 從能力組合看：包含選的能力的案例，重疊越多越前面；一樣多時，重疊的能力裡信心高的多的在前，再照編號（Claude 預設）
  function byCombo(cases, selected) {
    var rank = { "高": 3, "中": 2, "低": 1 };
    return cases.map(function (c) {
      var matched = c.abilities.filter(function (a) { return selected.indexOf(a.id) >= 0; });
      var others = c.abilities.filter(function (a) { return selected.indexOf(a.id) < 0; });
      var strength = matched.reduce(function (s, a) { return s + rank[a.confidence]; }, 0);
      return { c: c, matched: matched.map(function (a) { return a.id; }), others: others.map(function (a) { return a.id; }), strength: strength };
    }).filter(function (x) { return x.matched.length > 0; })
      .sort(function (a, b) { return b.matched.length - a.matched.length || b.strength - a.strength || (a.c.id < b.c.id ? -1 : 1); });
  }

  // 每項能力出現在幾個案例
  function caseCounts(cases) {
    var n = {};
    cases.forEach(function (c) { c.abilities.forEach(function (a) { n[a.id] = (n[a.id] || 0) + 1; }); });
    return n;
  }

  // 卡片副標：機構（有寫進資料檔才有）・機構類型・地點
  function subtitle(c) {
    return [c.org, c.orgType, c.place].filter(Boolean).join("・");
  }

  var api = { abilityStatus: abilityStatus, filterCases: filterCases, byCombo: byCombo, caseCounts: caseCounts, subtitle: subtitle };
  root.CareerLogic = api;
  if (typeof module !== "undefined") module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
