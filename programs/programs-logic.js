// 學程比較頁的計算：篩選（地區、專業方向分法）。純計算，瀏覽器和測試（node）都用這一份。
(function (root) {
  // region、method 是 "all" 表示不篩
  function filterPrograms(programs, region, method) {
    return programs.filter(function (p) {
      return (region === "all" || p.region === region) && (method === "all" || p.method === method);
    });
  }
  function countBy(programs, key) {
    var n = {};
    programs.forEach(function (p) { n[p[key]] = (n[p[key]] || 0) + 1; });
    return n;
  }
  var api = { filterPrograms: filterPrograms, countBy: countBy };
  root.ProgramLogic = api;
  if (typeof module !== "undefined") module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
