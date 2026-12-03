// 測試情境：勾了哪些課 → 應該看到什麼。
// 舊版（樹狀圖、浮動地圖）頁面的測試。用法（在專案根目錄）：node S2_site/maps/test_maps.js
// 也可以指定別的資料檔：node S2_site/tools/test_logic.js 路徑/courses.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const site = __dirname; // maps/ 資料夾（舊版的 js 在這裡，資料和新版共用 ../data）
const dataFile = process.argv[2] || path.join(site, "..", "data", "courses.js");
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
  check("學院選修課（E）只會因為第三層能力被推薦", r.can.filter((x) => x.code.startsWith("E")).every((x) => x.gaps.every((g) => g.kind === "comp")));
  check("排序：第一、二層缺口多的排在只有第三層缺口的前面", (() => {
    const core = (x) => x.gaps.filter((g) => g.kind !== "comp").length;
    for (let i = 1; i < r.can.length; i++) if (core(r.can[i]) > core(r.can[i - 1])) return false;
    return true;
  })());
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

// 情境 4：學院選修課勾了不計入第一、二層能力
console.log("情境 4：勾一門學院選修課（E01）");
{
  const ab = Logic.abilities(data, ["E01"]);
  check("E01 算進第三層「規範」主要（S1 表格：E01 規範＝主要）", ab.comps["規範"].main.includes("E01"));
  check("E01 不在「不計入任何能力」（第三層有算到）", !ab.uncounted.includes("E01"));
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

// 情境 6：樹狀圖的線
console.log("情境 6：樹狀圖");
{
  const edges = Logic.treeEdges(data);
  const has = (f, t, k) => edges.some((e) => e.from === f && e.to === t && e.kind === k);
  check("擋修線：統計學（二）→ 大數據與社會分析", has(find("統計學（二）"), find("大數據與社會分析"), "prereq"));
  check("同軌線：人類學（SS 群A）→ 台灣近代史（SS、GG 群B）", has(find("人類學"), find("台灣近代史"), "track"));
  check("不同軌不連：人類學（SS）→ 全球衛生治理（GG）沒有線", !has(find("人類學"), find("全球衛生治理"), "track"));
  check("微學程線：資料科學（AI 基礎）→ 人工智慧方法與工具（AI 進階）", has(find("資料科學"), find("人工智慧方法與工具"), "program"));
  check("學院選修課沒有任何線", edges.every((e) => !e.from.startsWith("E") && !e.to.startsWith("E")));
  check("通識欄是 S01–S03", data.courses.filter((c) => Logic.columnOf(c) === 0).map((c) => c.code).join(",") === "S01,S02,S03");

  const st0 = Logic.treeState(data, [], Logic.recommend(data, [], T), edges);
  check("什麼都沒勾：沒有綠色建議", Object.values(st0.node).every((v) => v !== "suggest"));

  const t1 = [find("人類學")];
  const st1 = Logic.treeState(data, t1, Logic.recommend(data, t1, T), edges);
  check("勾人類學：SS 群B 的永續發展與都市政治變成建議", st1.node[find("永續發展與都市政治")] === "suggest");
  check("勾人類學：GG 群B 的全球衛生治理不是建議", st1.node[find("全球衛生治理")] !== "suggest");
  const i1 = edges.findIndex((e) => e.from === find("人類學") && e.to === find("永續發展與都市政治"));
  check("勾人類學：那條線是綠色（suggest）", st1.edge[i1] === "suggest");

  const t2 = [find("永續發展與都市政治")];
  const st2 = Logic.treeState(data, t2, Logic.recommend(data, t2, T), edges);
  check("只勾 SS 群B 的課：中間的 SS 群A（人類學）變成建議", st2.node[find("人類學")] === "suggest");

  const t3 = [find("統計學（一）"), find("統計學（二）")];
  const st3 = Logic.treeState(data, t3, Logic.recommend(data, t3, T), edges);
  check("勾統計學（一）（二）：大數據與社會分析變成建議", st3.node[find("大數據與社會分析")] === "suggest");
  const i3 = edges.findIndex((e) => e.from === find("統計學（一）") && e.to === find("統計學（二）"));
  check("勾統計學（一）（二）：兩門之間的線是深色（walked）", st3.edge[i3] === "walked");
}

// 情境 7：必修是三軌共同基礎（R20）、第三層能力
console.log("情境 7：必修共同基礎＋第三層能力");
{
  const req = data.courses.filter((c) => c.category === "必修");
  check("6 門必修都連到 SS、GG、DA", req.length === 6 && req.every((c) => c.foundation.join("、") === "SS、GG、DA"));
  const picks = req.map((c) => c.code);
  const ab = Logic.abilities(data, picks);
  check("6 門必修全勾：三軌群A、群B 學分都還是 0（不計入認定）",
    data.tracks.every((t) => ab.tracks[t]["群A"].got === 0 && ab.tracks[t]["群B"].got === 0));
  check("6 門必修全勾：每軌共同基礎顯示 6／6", data.tracks.every((t) => ab.tracks[t].foundation.taken.length === 6 && ab.tracks[t].foundation.total === 6));
  const edges = Logic.treeEdges(data);
  check("樹狀圖有必修 → 群A 的線（全球研究導論 → 人類學）", edges.some((e) => e.from === find("全球研究導論") && e.to === find("人類學") && e.kind === "foundation"));
  check("必修 → 群A 共 60 條（6 門 × 10 門，每門群A 只有一軌）", edges.filter((e) => e.kind === "foundation").length === 60);
  const t = [find("全球研究導論")];
  const st = Logic.treeState(data, t, Logic.recommend(data, t, T), edges);
  check("勾全球研究導論：群A 的課變成建議", data.courses.filter((c) => c.category === "群A").every((c) => st.node[c.code] === "suggest"));

  check("第三層有 5 種能力", data.competencies.length === 5, data.competencies.map((c) => c.name).join(","));
  check("每門課都有第三層資料、來源標 Claude 起草", data.courses.every((c) => c.compSource === "Claude 起草"));
  const r0 = Logic.recommend(data, [], T);
  const ant = r0.can.find((x) => x.code === "S02");
  check("沒勾：S02（預測＝主要）理由有「預測能力還沒有修過主要的課」", ant && ant.reasons.some((s) => s.startsWith("預測能力還沒有")), ant && ant.reasons.join(" / "));
  const r1 = Logic.recommend(data, ["S02"], T);
  const e11 = r1.can.find((x) => x.code === "E11");
  check("勾 S02 後：E11 不再因為「預測」被推薦", !e11 || e11.gaps.every((g) => g.comp !== "預測"));
}

// 情境 8：樹狀圖只畫有關的線、Skillset
console.log("情境 8：只畫有關的線＋Skillset");
{
  const edges = Logic.treeEdges(data);
  const st0 = Logic.treeState(data, [], Logic.recommend(data, [], T), edges, Logic.goalPlan(data, [], [], T));
  check("什麼都沒勾、沒選 Skillset：樹狀圖一條線都不畫", st0.edge.every((x) => x === "hidden"));
  check("什麼都沒勾、沒選 Skillset：樹狀圖一個課程方塊都不畫", Object.keys(st0.show).length === 0);
  const t1 = [find("人類學")];
  const st1 = Logic.treeState(data, t1, Logic.recommend(data, t1, T), edges, Logic.goalPlan(data, t1, [], T));
  const shown = edges.filter((e, i) => st1.edge[i] !== "hidden");
  check("勾人類學：畫出來的線每條都碰到人類學", shown.length > 0 && shown.every((e) => e.from === find("人類學") || e.to === find("人類學")),
    shown.length + " 條");
  check("勾人類學：畫出人類學和 SS 群B 的永續發展與都市政治，不畫 GG 的全球衛生治理",
    st1.show[find("人類學")] && st1.show[find("永續發展與都市政治")] && !st1.show[find("全球衛生治理")]);

  const p1 = Logic.goalPlan(data, [], ["T:SS"], T);
  const ssCourses = data.courses.filter((c) => ((c.category === "群A" || c.category === "群B") && c.tracks.includes("SS"))
    || (c.foundation || []).includes("SS")).map((c) => c.code);
  check("選 SS、什麼都沒勾：建議 = 全部 SS 群A＋群B＋6 門必修（" + ssCourses.length + " 門）", p1.can.length + p1.locked.length === ssCourses.length
    && [...p1.can, ...p1.locked].every((x) => ssCourses.includes(x.code)));
  check("選 SS：每門都有理由", p1.can.every((x) => x.reasons.length > 0));
  const picksA = [find("人類學"), find("社會學")];
  const p2 = Logic.goalPlan(data, picksA, ["T:SS"], T);
  check("選 SS、SS 群A 已 6 學分：只剩 SS 群B 和必修的課", p2.can.every((x) => ["群B", "必修"].includes(byCode[x.code].category))
    && !p2.can.some((x) => byCode[x.code].category === "群A"));
  const p3 = Logic.goalPlan(data, [], ["C:預測"], T);
  check("選「預測」：建議 = 預測是「主要」的課（S1 表格 2 門）", p3.can.length + p3.locked.length === 2
    && [...p3.can, ...p3.locked].every((x) => byCode[x.code].comp["預測"] === "主要"));
  const p4 = Logic.goalPlan(data, [], ["T:DA", "P:AI"], T);
  check("選 DA＋AI 微學程：同時補兩個目標的 AI導論、資料科學排最前面",
    p4.can.slice(0, 2).map((x) => x.code).sort().join() === [find("AI導論"), find("資料科學")].sort().join() && p4.can[0].goals.length === 2,
    p4.can.slice(0, 3).map((x) => x.code).join());
  const p5 = Logic.goalPlan(data, [], ["T:DA"], T);
  check("選 DA：大數據與社會分析在「還不能修」，寫缺統計學", p5.locked.some((x) => x.code === find("大數據與社會分析") && x.missingNames.includes("統計學（一）")));
  const st5 = Logic.treeState(data, [], Logic.recommend(data, [], T), edges, p5);
  check("選 DA：樹狀圖 DA 的課變綠、SS 的課變淡", st5.node[find("資料科學")] === "suggest" && st5.node[find("人類學")] === "dim");
  check("選 DA：畫出大數據與社會分析（還不能修）和它缺的統計學（一）", st5.show[find("大數據與社會分析")] && st5.show[find("統計學（一）")]);
  check("選 DA：不畫 SS 的人類學", !st5.show[find("人類學")]);
  check("選 DA：畫出 DA 群A → DA 群B 的線", edges.some((e, i) => e.from === find("資料科學") && e.to === find("國際創新管理") && st5.edge[i] === "suggest"));
}

// 情境 9：選三軌 Skillset 時，必修（三軌共同基礎）也標成朝目標
console.log("情境 9：選三軌 Skillset 時必修也亮起來");
{
  const edges = Logic.treeEdges(data);
  const req = data.courses.filter((c) => c.category === "必修").map((c) => c.code);
  ["T:SS", "T:GG", "T:DA"].forEach((g) => {
    const plan = Logic.goalPlan(data, [], [g], T);
    const items = [...plan.can, ...plan.locked];
    check(g + "：6 門必修都在建議裡", req.every((k) => items.some((x) => x.code === k)));
    check(g + "：必修的理由是「三軌共同基礎（R20）」", req.every((k) => items.find((x) => x.code === k).reasons.includes("三軌共同基礎（R20）")));
    const st = Logic.treeState(data, [], Logic.recommend(data, [], T), edges, plan);
    check(g + "：樹狀圖 6 門必修都畫出來、標成朝目標（綠色或虛線框）",
      req.every((k) => st.show[k] && ["suggest", "locked"].includes(st.node[k])),
      req.map((k) => k + "=" + st.node[k]).join(","));
  });
  const plan2 = Logic.goalPlan(data, [], ["T:SS", "T:GG"], T);
  const b02 = plan2.can.find((x) => x.code === find("全球研究導論"));
  check("選 SS＋GG：必修理由只寫一次", b02 && b02.reasons.filter((r) => r === "三軌共同基礎（R20）").length === 1, b02 && b02.reasons.join(" / "));
  const ab = Logic.abilities(data, []);
  check("加了必修建議後，學分計算不變（三軌群A、群B 都是 0）", data.tracks.every((t) => ab.tracks[t]["群A"].got === 0 && ab.tracks[t]["群B"].got === 0));
  const st3 = Logic.treeState(data, [find("統計學（一）")], Logic.recommend(data, [find("統計學（一）")], T), edges,
    Logic.goalPlan(data, [find("統計學（一）")], ["T:DA"], T));
  check("選 DA、勾統計學（一）：統計學（二）從虛線框變綠色", st3.node[find("統計學（二）")] === "suggest");
}

console.log(`\n結果：${pass} 項通過，${failN} 項失敗`);
process.exit(failN ? 1 : 0);
