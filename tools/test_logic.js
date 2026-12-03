// 測試情境：勾了哪些課（或選了哪些目標）→ 應該看到什麼。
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
  else { failN++; console.log("  ✘ " + label + (detail !== undefined ? "：" + detail : "")); }
}
const byCode = Logic.byCode(data);
const find = (name) => {
  const c = data.courses.find((x) => x.name === name);
  if (!c) throw new Error("資料裡找不到課：" + name);
  return c.code;
};
const card = (cards, id) => cards.find((c) => c.code === id);
const cls = (cd, name) => cd.classes.find((c) => c.name === name);

console.log("資料");
check("12 項配方", data.recipes.length === 12, data.recipes.length);
check("每項配方至少 2 類、每類要修門數是正整數",
  data.recipes.every((r) => r.classes.length >= 2 && r.classes.every((c) => Number.isInteger(c.need) && c.need > 0)));
check("配方材料的課都找得到", data.recipes.every((r) => r.classes.every((c) => c.items.every((it) => byCode[it.code]))));
check("配方來源都標 Claude 起草", data.recipes.every((r) => r.source === "Claude 起草"));

console.log("情境 1：什麼都沒勾");
{
  const cards = Logic.recipeCards(data, []);
  check("12 張卡都沒完成", cards.length === 12 && cards.every((c) => !c.done));
  const cands = cards.flatMap((c) => c.classes.flatMap((cl) => cl.candidates));
  check("沒有擋修的候選課都是綠色建議（can）", cands.filter((x) => !byCode[x.code].prereqs.length).every((x) => x.state === "can"));
  check("有擋修的候選課都是 locked，寫缺哪門", cands.filter((x) => byCode[x.code].prereqs.length).every((x) => x.state === "locked" && x.missingNames.length));
  check("每個候選都有理由", cands.every((x) => x.reason && x.reason.length > 5));
  check("還差幾門＝每類要修的門數加總", cards.every((c) => c.short === c.classes.reduce((a, cl) => a + cl.need, 0)));
}

console.log("情境 2：勾 A06 資料科學＋S01 國際永續發展專題");
{
  const cards = Logic.recipeCards(data, ["A06", "S01"]);
  const k01 = card(cards, "K01");
  check("K01 排在最前面", cards[0].code === "K01", cards.slice(0, 3).map((c) => c.code + "=" + c.short).join(","));
  check("K01 只差 1 門", k01.short === 1, k01.short);
  const gap = k01.classes.filter((cl) => !cl.done);
  check("K01 只剩「指標與數據應用」沒完成", gap.length === 1 && gap[0].name === "指標與數據應用", gap.map((g) => g.name).join(","));
  check("空格列出 S06、S10", gap[0].candidates.map((x) => x.code).sort().join(",") === "S06,S10");
  check("資料分析工具一類已修 A06", cls(k01, "資料分析工具").taken.includes("A06"));
}

console.log("情境 3：選目標 K01，沒勾 B03、B05");
{
  const g03 = (taken) => cls(card(Logic.recipeCards(data, taken), "K01"), "資料分析工具").candidates.find((x) => x.code === "G03");
  const before = g03([]);
  check("G03 大數據與社會分析是 locked", before.state === "locked");
  check("寫「先修：統計學（一）、統計學（二）」", T.prereqNeed(before.missingNames) === "先修：統計學（一）、統計學（二）", T.prereqNeed(before.missingNames));
  const after = g03(["B03", "B05"]);
  check("勾了 B03、B05 後變成綠色（can）", after.state === "can");
}

console.log("情境 4：一門課在同一個配方出現在兩類（實際例子：G14 移民與全球化在 K03）");
{
  const k03r = data.recipes.find((r) => r.id === "K03");
  const where = k03r.classes.filter((c) => c.items.some((it) => it.code === "G14")).map((c) => c.name);
  check("G14 在 K03 的兩類", where.length === 2, where.join("、"));
  const k03 = card(Logic.recipeCards(data, ["G14"]), "K03");
  check("勾 G14：這兩類都算完成（D-28）", where.every((n) => cls(k03, n).done));
  check("K03 只剩 1 類、差 1 門", k03.short === 1, k03.short);
  // 假資料：確認同一門課出現在同類兩次不會被算成 2 門
  const fake = JSON.parse(JSON.stringify(data));
  fake.recipes = [{ id: "KX", name: "假", classes: [
    { name: "甲", need: 1, items: [{ code: "A01" }] }, { name: "乙", need: 1, items: [{ code: "A01" }] }, { name: "丙", need: 2, items: [{ code: "A01" }, { code: "A03" }] }] }];
  const kx = Logic.recipeCards(fake, ["A01"])[0];
  check("假資料：A01 在甲、乙、丙三類，勾它甲乙完成、丙還差 1 門", kx.classes[0].done && kx.classes[1].done && kx.classes[2].short === 1 && kx.short === 1);
}

console.log("情境 5：點 A06 資料科學");
{
  const d = Logic.courseDetail(data, "A06");
  const expected = data.recipes.filter((r) => r.classes.some((c) => c.items.some((it) => it.code === "A06"))).map((r) => r.id);
  check("列出它出現的所有配方（" + expected.join("、") + "）", d.recipes.map((r) => r.id).join() === expected.join());
  check("每個配方寫出類別和理由", d.recipes.every((r) => r.hits.length && r.hits.every((h) => h.className && h.reason)));
  check("同配方的其他課：包含 K01 的 S06", d.peers.some((p) => p.code === "S06" && p.recipes.includes("K01")));
  check("同配方的其他課不包含 A06 自己", !d.peers.some((p) => p.code === "A06"));
  check("有第三層能力等級和大綱網址", Object.keys(d.comp).length > 0 && /https?:/.test(d.syllabus || ""));
}

console.log("情境 6：學院正式規定卡＝改版前的能力地圖（舊情境 3、5）");
{
  const picks = [find("人類學"), find("社會學"), find("永續發展與都市政治"), find("環境人文：理論與議題"), find("台灣近代史")];
  const oc = Logic.officialCards(data, picks, T);
  const ss = oc.find((c) => c.id === "T:SS"), gg = oc.find((c) => c.id === "T:GG");
  check("SS 群A 6、群B 9，達到專業認定", cls(ss, "群A").got === 6 && cls(ss, "群B").got === 9 && ss.done);
  check("台灣近代史（SS、GG）同時算進 GG 群B 3 學分", cls(gg, "群B").got === 3 && cls(gg, "群A").got === 0 && !gg.done);
  const sus = oc.find((c) => c.id === "P:SUS");
  check("永續微學程：核心 3、進階 3", cls(sus, "核心").got === 3 && cls(sus, "進階").got === 3);
  const oc2 = Logic.officialCards(data, [find("資料科學")], T);
  check("勾資料科學：DA 群A 3、AI 基礎 3（達到）", cls(oc2.find((c) => c.id === "T:DA"), "群A").got === 3 && cls(oc2.find((c) => c.id === "P:AI"), "基礎").done);
  const oc3 = Logic.officialCards(data, data.courses.filter((c) => c.category === "必修").map((c) => c.code), T);
  check("6 門必修全勾：三軌學分都是 0、共同基礎 6／6（R20）",
    oc3.filter((c) => c.kind === "track").every((c) => c.classes.every((cl) => cl.got === 0) && c.foundation.taken.length === 6));
}

console.log("情境 7：選兩個以上目標");
{
  const cards = Logic.recipeCards(data, []).concat(Logic.officialCards(data, [], T));
  const ov = Logic.goalOverlap(cards, ["K:K01", "K:K02"]);
  check("K01＋K02：A06 資料科學同時補兩個目標", ov.some((x) => x.code === "A06" && x.goals.length === 2));
  check("只列補 2 個以上目標的課", ov.every((x) => x.goals.length >= 2));
  const ov3 = Logic.goalOverlap(cards, ["K:K01", "K:K02", "T:DA"]);
  check("K01＋K02＋DA：A06 補 3 個目標、排第一", ov3[0] && ov3[0].code === "A06" && ov3[0].goals.length === 3, ov3[0] && ov3[0].code);
  const ov1 = Logic.goalOverlap(cards, ["K:K01"]);
  check("只選一個目標：沒有「同時補」清單", ov1.length === 0);
}

console.log(`\n結果：${pass} 項通過，${failN} 項失敗`);
process.exit(failN ? 1 : 0);
