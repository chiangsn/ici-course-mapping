// 職涯頁的測試。用法（在專案根目錄）：node S2_site/careers/test_careers.js
// 情境 5 會用 --show-org 另外轉一份資料到暫存資料夾（不動網站的資料檔）。
const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const here = __dirname, site = path.join(here, "..");
function loadJs(file, name) { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(file, "utf8"), ctx); return ctx.window[name]; }
const C = loadJs(path.join(site, "data", "courses.js"), "COURSE_DATA");
const D = loadJs(path.join(here, "data", "cases.js"), "CAREER_DATA");
const T = loadJs(path.join(site, "js", "text.js"), "TEXT");
const Logic = require(path.join(site, "js", "logic.js"));
const CL = require(path.join(here, "careers-logic.js"));

let pass = 0, failN = 0;
function check(label, cond, detail) {
  if (cond) { pass++; console.log("  ✔ " + label); }
  else { failN++; console.log("  ✘ " + label + (detail !== undefined ? "：" + detail : "")); }
}
const ids = (list) => list.map((x) => (x.c ? x.c.id : x.id));

console.log("資料");
check("25 個案例（職缺 18、研究所 7）", D.cases.length === 25 && D.cases.filter((c) => c.type === "職缺").length === 18);
const recipeIds = C.recipes.map((r) => r.id);
check("能力編號都在配方裡", D.cases.every((c) => c.abilities.every((a) => recipeIds.includes(a.id))));
check("每個案例至少 2 項能力", D.cases.every((c) => c.abilities.length >= 2));
check("每個案例都有原始連結、擷取日期、來源（Claude 對應）", D.cases.every((c) => /^https?:/.test(c.url) && c.date && c.source === "Claude 對應"));
check("每個案例都有要求摘要", D.cases.every((c) => c.summary.length > 0));

console.log("情境 1：什麼都沒勾");
{
  check("全部 25 張卡", CL.filterCases(D.cases, "all").length === 25);
  check("篩選「研究所」剩 7 張", CL.filterCases(D.cases, "研究所").length === 7);
  check("篩選「職缺」剩 18 張", CL.filterCases(D.cases, "職缺").length === 18);
  const st = CL.abilityStatus(C, [], Logic);
  check("沒勾課：12 項能力都沒完成，各有「還差 n 門」", Object.keys(st).length === 12 && Object.values(st).every((s) => !s.done && s.short > 0));
}

console.log("情境 2：在主頁勾到完成 K11（社會研究設計）");
{
  const k11 = C.recipes.find((r) => r.id === "K11");
  const taken = k11.classes.flatMap((cl) => cl.items.slice(0, cl.need).map((it) => it.code));
  const st = CL.abilityStatus(C, taken, Logic);
  check("K11 標「你已完成」（done）", st.K11.done, JSON.stringify(st.K11));
  const withK11 = D.cases.filter((c) => c.abilities.some((a) => a.id === "K11"));
  check("有 K11 的案例都會顯示這個狀態（" + withK11.length + " 個）", withK11.length > 0 && withK11.every((c) => st[c.abilities.find((a) => a.id === "K11").id].done));
  check("勾的課存在主頁同一個瀏覽器紀錄（鍵名一致）", fs.readFileSync(path.join(here, "careers.js"), "utf8").includes('"ici-course-map-taken-v1"')
    && fs.readFileSync(path.join(site, "js", "app.js"), "utf8").includes('"ici-course-map-taken-v1"'));
}

console.log("情境 3：選 K11＋K01");
{
  const list = CL.byCombo(D.cases, ["K11", "K01"]);
  const both = D.cases.filter((c) => ["K11", "K01"].every((k) => c.abilities.some((a) => a.id === k))).map((c) => c.id);
  check("同時包含兩項的案例（" + both.length + " 個）排在最前面", both.length > 0 && ids(list.slice(0, both.length)).sort().join() === both.sort().join(), ids(list).join(","));
  check("後面接只包含其中一項的", list.slice(both.length).every((x) => x.matched.length === 1));
  check("每張卡知道另外還需要哪些能力", list.every((x) => x.others.every((o) => !["K11", "K01"].includes(o))));
  check("篩選研究所後一樣照重疊排", CL.byCombo(CL.filterCases(D.cases, "研究所"), ["K11", "K01"]).every((x) => x.c.type === "研究所"));
}

console.log("情境 4：只選 K03");
{
  check("K03 沒有案例 → 結果是空的（畫面顯示「目前還沒有收到案例」）", CL.byCombo(D.cases, ["K03"]).length === 0);
  check("畫面文字有「目前還沒有收到案例」", fs.readFileSync(path.join(here, "careers.js"), "utf8").includes("目前還沒有收到案例"));
  check("K03＋K11：照常列出 K11 的案例", CL.byCombo(D.cases, ["K03", "K11"]).length > 0);
}

console.log("情境 5：機構名稱");
{
  const raw = fs.readFileSync(path.join(here, "data", "cases.js"), "utf8");
  check("預設：網站資料檔裡沒有機構名稱欄位", !raw.includes('"org"') && D.showOrg === false);
  check("預設：卡片副標只有機構類型和地點", D.cases.every((c) => CL.subtitle(c) === [c.orgType, c.place].filter(Boolean).join("・")));
  const tmp = path.join(os.tmpdir(), "careers_showorg_test.js");
  execFileSync("python", ["-I", "-X", "utf8", path.join(site, "tools", "build_careers.py"), "--show-org", "--out", tmp]);
  const D2 = loadJs(tmp, "CAREER_DATA");
  check("打開設定重跑：每個案例都有機構名稱", D2.showOrg === true && D2.cases.every((c) => c.org));
  const j01 = D2.cases.find((c) => c.id === "J01");
  check("卡片副標會顯示機構名稱", CL.subtitle(j01).startsWith(j01.org), CL.subtitle(j01));
  fs.unlinkSync(tmp);
}

console.log("信心");
{
  check("有信心「低」的對應（" + D.cases.flatMap((c) => c.abilities).filter((a) => a.confidence === "低").length + " 項）", D.cases.some((c) => c.abilities.some((a) => a.confidence === "低")));
  const js = fs.readFileSync(path.join(here, "careers.js"), "utf8");
  check("「低」的用淡的樣式（weak），點開寫「關聯較弱」", js.includes("weak") && js.includes("關聯較弱"));
}

console.log(`\n結果：${pass} 項通過，${failN} 項失敗`);
process.exit(failN ? 1 : 0);
