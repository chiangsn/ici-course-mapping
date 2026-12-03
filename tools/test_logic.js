// 測試情境：勾了哪些課 → 應該看到什麼。
// 用法（在專案根目錄）：node S2_site/tools/test_logic.js
// 也可以指定別的資料檔：node S2_site/tools/test_logic.js 路徑/courses.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const site = path.join(__dirname, "..");
const dataFile = process.argv[2] || path.join(site, "data", "courses.js");
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(dataFile, "utf8"), ctx);
vm.runInNewContext(fs.readFileSync(path.join(site, "js", "text.js"), "utf8"), ctx);
const data = ctx.window.COURSE_DATA;
const T = ctx.window.TEXT;
const Logic = require(path.join(site, "js", "logic.js"));

let pass = 0, failN = 0;
function check(label, cond, detail) {
  if (cond) { pass++; console.log("  ✔ " + label); }
  else { failN++; console.log("  ✘ " + label + (detail ? "：" + detail : "")); }
}
const codes = (list) => list.map((x) => x.code);
const byCode = Logic.byCode(data);
const find = (name) => {
  const c = data.courses.find((x) => x.name === name);
  if (!c) throw new Error("資料裡找不到課：" + name);
  return c.code;
};

// 情境 1：什麼都沒勾
console.log("情境 1：什麼都沒勾");
{
  const r = Logic.recommend(data, [], T);
  const ab = r.abilities;
  const allZero = data.tracks.every((t) => ab.tracks[t]["群A"].got === 0 && ab.tracks[t]["群B"].got === 0)
    && Object.values(ab.programs).every((p) => Object.values(p.parts).every((x) => x.got === 0));
  check("所有能力都是 0", allZero);
  const withPrereq = r.can.filter((x) => byCode[x.code].prereqs.length);
  check("推薦裡沒有有擋修條件的課", withPrereq.length === 0, codes(withPrereq).join(","));
  check("有擋修條件的 4 門都在「還不能修」", ["統計學（二）", "大數據與社會分析", "假訊息治理與民主政治", "國際人權法"]
    .every((n) => codes(r.locked).includes(find(n))), codes(r.locked).join(","));
  check("每個推薦都有理由", r.can.every((x) => x.reasons.length > 0));
  check("學院選修課（E）不出現在推薦裡", r.can.every((x) => !x.code.startsWith("E")));
}

// 情境 2：勾統計學（一）（二）
console.log("情境 2：勾統計學（一）（二）");
{
  const big = find("大數據與社會分析");
  const before = Logic.recommend(data, [], T);
  const after = Logic.recommend(data, [find("統計學（一）"), find("統計學（二）")], T);
  check("沒勾前：大數據與社會分析在「還不能修」", codes(before.locked).includes(big));
  check("勾了後：大數據與社會分析在「可以修」", codes(after.can).includes(big));
  check("勾了後：不在「還不能修」", !codes(after.locked).includes(big));
  const item = after.can.find((x) => x.code === big);
  check("理由寫已修統計學（一）（二）", item && item.reasons.some((s) => s.includes("統計學（一）") && s.includes("統計學（二）")),
    item && item.reasons.join(" / "));
  check("理由寫 DA 群B 還差 9 學分", item && item.reasons.some((s) => s.includes("DA 群B 還差 9")), item && item.reasons.join(" / "));
}

// 情境 3：SS 的群A 兩門、SS 的群B 三門（其中一門標 SS/GG）
console.log("情境 3：SS 群A 兩門＋SS 群B 三門（含一門 SS、GG）");
{
  const picks = [find("人類學"), find("社會學"), find("永續發展與都市政治"), find("環境人文：理論與議題"), find("台灣近代史")];
  const ab = Logic.abilities(data, picks);
  check("SS 群A = 6", ab.tracks.SS["群A"].got === 6, ab.tracks.SS["群A"].got);
  check("SS 群B = 9", ab.tracks.SS["群B"].got === 9, ab.tracks.SS["群B"].got);
  check("SS 達到專業認定標準", ab.tracks.SS.reached === true);
  check("台灣近代史（SS、GG）同時算進 GG 群B（3 學分）", ab.tracks.GG["群B"].got === 3, ab.tracks.GG["群B"].got);
  check("GG 群A 不受 SS 的群A 影響（=0）", ab.tracks.GG["群A"].got === 0);
  check("GG、DA 都還沒達到", !ab.tracks.GG.reached && !ab.tracks.DA.reached);
  check("永續微學程：環境人文算進「核心」3 學分", ab.programs.SUS.parts["核心"].got === 3, ab.programs.SUS.parts["核心"].got);
  check("永續微學程：永續發展與都市政治算進階 3 學分", ab.programs.SUS.parts["進階"].got === 3);
  const r = Logic.recommend(data, picks, T);
  const ssA = r.can.filter((x) => x.gaps.some((g) => g.kind === "track" && g.track === "SS"));
  check("SS 已達標，推薦理由不再出現 SS 缺口", ssA.length === 0, codes(ssA).join(","));
}

// 情境 4：學院選修課勾了不計入能力
console.log("情境 4：勾一門學院選修課（E01）");
{
  const ab = Logic.abilities(data, ["E01"]);
  check("E01 列在「不計入任何能力」", ab.uncounted.includes("E01"));
  const anyCredit = data.tracks.some((t) => ab.tracks[t]["群A"].got + ab.tracks[t]["群B"].got > 0);
  check("三軌學分都沒有增加", !anyCredit);
}

// 情境 5：重疊的課（資料科學＝群A DA＋AI 基礎）兩邊都算
console.log("情境 5：勾資料科學");
{
  const ab = Logic.abilities(data, [find("資料科學")]);
  check("DA 群A = 3", ab.tracks.DA["群A"].got === 3);
  check("AI 微學程基礎 = 3（達到）", ab.programs.AI.parts["基礎"].got === 3);
  const r = Logic.recommend(data, [find("資料科學")], T);
  check("AI 導論不再因為 AI 基礎被推薦（只剩 DA 群A 理由）", (() => {
    const it = r.can.find((x) => x.code === find("AI導論"));
    return it && it.gaps.length === 1 && it.gaps[0].kind === "track";
  })());
  check("假訊息治理與民主政治變成可以修", codes(r.can).includes(find("假訊息治理與民主政治")));
}

console.log(`\n結果：${pass} 項通過，${failN} 項失敗`);
process.exit(failN ? 1 : 0);
