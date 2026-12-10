// 檢查「怎麼運作」步驟列：每一頁的步驟連結都指到對的地方。
// 用法（在專案根目錄）：node S2_site/tools/test_flow.js
const fs = require("fs");
const path = require("path");
const site = path.join(__dirname, "..");
const Flow = require(path.join(site, "js", "flow.js"));

let pass = 0, failN = 0;
function check(label, cond, detail) {
  if (cond) { pass++; console.log("  ✔ " + label); }
  else { failN++; console.log("  ✘ " + label + (detail !== undefined ? "：" + detail : "")); }
}
const read = (p) => fs.readFileSync(path.join(site, p), "utf8");
// 把一個連結（從某一頁出發）解析成：哪個檔案、哪個 #step
function resolve(fromDir, href) {
  const [file, hash] = href.split("#");
  const target = file ? path.normalize(path.join(site, fromDir, file)) : null;
  return { file: target, step: (/step=(\d)/.exec(hash || "") || [])[1] || null };
}
const mainHtml = read("index.html");
const hasId = (html, id) => new RegExp("id=\"" + id + "\"").test(html);

const pages = [
  { page: "main", file: "index.html", dir: "" },
  { page: "careers", file: "careers/index.html", dir: "careers" },
];
for (const p of pages) {
  console.log("頁面：" + p.file);
  const html = read(p.file);
  check("有步驟列的位置（#flow）、載入 flow.js、用 " + p.page + " 掛上去",
    hasId(html, "flow") && /js\/flow\.js/.test(html) &&
    read(p.page === "main" ? "js/app.js" : "careers/careers.js").includes('Flow.mount($("flow"), "' + p.page + '")'));
  const steps = Flow.steps(p.page);
  check("三個步驟：① 勾課 → ② 看能力 → ③ 看職涯案例", steps.map((s) => s.n + s.label).join("→") === "①勾課→②看能力→③看職涯案例");
  steps.forEach((s, i) => {
    const r = resolve(p.dir, s.href);
    if (i < 2) {
      // ①② 都在主頁：連到主頁（同頁或 ../index.html），#step=1／2 對到主頁裡存在的區塊
      const toMain = r.file === null ? p.page === "main" : r.file === path.join(site, "index.html");
      check(s.n + " 連到主頁的 " + (i === 0 ? "課程清單" : "能力卡") + "（" + s.href + "）",
        toMain && r.step === String(i + 1) && hasId(mainHtml, Flow.TARGET[i + 1]), s.href);
    } else {
      const ok = p.page === "careers" ? s.href === "#" : r.file === path.join(site, "careers", "index.html") && fs.existsSync(r.file);
      check("③ 連到職涯頁（" + s.href + "）", ok, s.href);
    }
  });
  const cur = steps.filter((s) => s.current).map((s) => s.n).join("");
  check("目前所在的步驟有標示（" + (p.page === "main" ? "①②" : "③") + "）", cur === (p.page === "main" ? "①②" : "③"), cur);
  const ref = resolve(p.dir, Flow.referenceHref(p.page));
  check("旁邊的參考版小連結指到 maps/index.html", ref.file === path.join(site, "maps", "index.html") && fs.existsSync(ref.file));
}
console.log("主頁");
check("舊的三步說明（.steps）拿掉了，不會兩排並存", !/class="steps"/.test(mainHtml) && !read("js/app.js").includes("T.steps"));
check("課程清單在 id=\"side\"、能力卡標題在 id=\"recipeSection\"", hasId(mainHtml, "side") && hasId(mainHtml, "recipeSection"));

console.log(`\n結果：${pass} 項通過，${failN} 項失敗`);
process.exit(failN ? 1 : 0);
