"""學程比較頁（第十九段）的檢查。用無頭 Chrome 打開網頁，用程式點篩選、點學校名、選字。
用法（在專案根目錄）：python -I -X utf8 S2_site/programs/test_programs.py
需要本機有 Google Chrome（Windows 預設路徑）。情境 4 會把網站複製到暫存資料夾、用 --show-ici 另外轉一份資料，不動網站本身的檔案。
"""
import json
import openpyxl
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

SITE = Path(__file__).resolve().parents[1]
ROOT = SITE.parent
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
ok = True


def check(label, cond, detail=""):
    global ok
    print(("  ✔ " if cond else "  ✘ ") + label + ("" if cond or not detail else "：" + str(detail)))
    ok = ok and cond


def dump(url, prof, budget=6000):
    return subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-first-run", "--allow-file-access-from-files",
                           "--user-data-dir=" + str(prof), "--virtual-time-budget=" + str(budget), "--dump-dom", url],
                          capture_output=True, text=True, encoding="utf-8", timeout=180).stdout


def load_js(path):
    t = Path(path).read_text(encoding="utf-8")
    return t, json.loads(t[t.index("{"): t.rindex("}") + 1])


HARNESS = r"""<!DOCTYPE html><html><head><title>running</title></head><body>
<iframe id="f" src="__URL__" style="width:1200px;height:900px"></iframe>
<script>
var R = {};
document.getElementById("f").onload = function () { setTimeout(function () {
  var w = document.getElementById("f").contentWindow, d = w.document;
  function cards() { return [].slice.call(d.querySelectorAll("[data-prog-card]")); }
  R.cards = cards().length;
  R.cardIds = cards().map(function (c) { return c.getAttribute("data-prog-card"); });
  // 篩選：亞洲
  [].filter.call(d.querySelectorAll(".tf[data-region]"), function (b) { return b.getAttribute("data-region") === "亞洲"; })[0].click();
  R.asia = cards().length;
  R.asiaAll = cards().every(function (c) { return /亞洲/.test(c.querySelector(".ctype").textContent); });
  // 專業方向分法：不分方向
  var sel = d.getElementById("methodFilter"); sel.value = "all"; sel.dispatchEvent(new w.Event("change"));
  [].filter.call(d.querySelectorAll(".tf[data-region]"), function (b) { return b.getAttribute("data-region") === "all"; })[0].click();
  sel.value = "不分方向"; sel.dispatchEvent(new w.Event("change"));
  R.methodNone = cards().length;
  // 比較摘要的學校連結：每個都指到存在的卡（先清回全部）
  sel.value = "all"; sel.dispatchEvent(new w.Event("change"));
  var links = [].slice.call(d.querySelectorAll("#summary .prog-link"));
  R.links = links.length;
  R.linkCodes = links.map(function (a) { return a.getAttribute("data-prog"); }).filter(function (v, i, a) { return a.indexOf(v) === i; });
  R.badLinks = links.filter(function (a) { return !d.getElementById(a.getAttribute("href").slice(1)); }).map(function (a) { return a.textContent; });
  // 先篩成北美，再點摘要裡的 NUS（A12）：要清掉篩選、展開那張卡
  [].filter.call(d.querySelectorAll(".tf[data-region]"), function (b) { return b.getAttribute("data-region") === "北美"; })[0].click();
  var nus = [].filter.call(d.querySelectorAll("#summary .prog-link"), function (a) { return a.getAttribute("data-prog") === "A12"; })[0];
  nus.click();
  var c = d.getElementById("prog-A12");
  R.jumpOpen = !!(c && c.classList.contains("open"));
  R.jumpAll = cards().length;
  R.openHasLinks = c ? c.querySelectorAll(".src a[href^='http']").length : 0;
  R.openText = c ? c.querySelector(".src").textContent : "";
  // 選字：選取展開後的內容再放開滑鼠，卡片還是展開的
  var dd = c.querySelector(".cbody dd"), r = d.createRange(); r.selectNodeContents(dd);
  var s = w.getSelection(); s.removeAllRanges(); s.addRange(r);
  ["mousedown", "mouseup", "click"].forEach(function (t) { dd.dispatchEvent(new w.MouseEvent(t, { bubbles: true, cancelable: true, view: w })); });
  R.selectStaysOpen = d.getElementById("prog-A12").classList.contains("open");
  R.selected = String(w.getSelection()).length > 0;
  R.ici = !d.getElementById("iciSection").hidden;
  R.iciText = d.getElementById("iciSection").textContent.slice(0, 40);
  R.enNote = !d.getElementById("enNote").hidden;
  R.back = !!d.querySelector("a[href='../index.html']");
  document.title = "DONE " + JSON.stringify(R);
}, 800); };
</script></body></html>"""


def run_harness(url, d, name):
    h = d / (name + ".html")
    h.write_text(HARNESS.replace("__URL__", url), encoding="utf-8")
    out = dump(h.as_uri(), d / ("prof_" + name), 8000)
    m = re.search(r"<title>DONE (.*?)</title>", out, re.S)
    if not m:
        return None
    import html as _h
    return json.loads(_h.unescape(m.group(1)))


with tempfile.TemporaryDirectory() as d:
    d = Path(d)
    raw, data = load_js(SITE / "programs" / "data" / "programs.js")
    print("資料")
    NP = len(data["programs"])   # 第二十三段：學程數跟著資料（S5 第七段 30 → 32）
    xl = openpyxl.load_workbook(ROOT / "S5_programs" / "全球研究學程.xlsx", read_only=True)
    nx = sum(1 for r in list(xl["學程"].iter_rows(values_only=True))[1:] if r[0])
    check(str(nx) + " 個學程（和 S5 的 xlsx 一樣）", NP == nx, NP)
    check("每個學程都有出處網址和擷取日期", all(p["urls"] and all(u.startswith("http") for u in p["urls"]) and p["date"] for p in data["programs"]))
    check("沒有原文（只有 S5 整理的欄位和網址）", "原文/" not in raw)

    R = run_harness((SITE / "programs" / "index.html").as_uri(), d, "zh")
    check("網頁跑得完", R is not None)
    R = R or {}
    print("情境 1：" + str(NP) + " 張卡都在，每張都有出處網址和擷取日期")
    check(str(NP) + " 張卡", R.get("cards") == NP, R.get("cards"))
    check("卡片編號和資料一樣", sorted(R.get("cardIds", [])) == sorted(p["id"] for p in data["programs"]))
    check("展開的卡有出處連結、擷取日期、依據的年度、Claude 整理",
          R.get("openHasLinks", 0) >= 1 and "擷取日期" in R.get("openText", "") and "依據的年度" in R.get("openText", "") and "Claude 整理" in R.get("openText", ""))
    print("情境 2：篩選")
    check("篩選「亞洲」剩 10 張，而且都是亞洲", R.get("asia") == 10 and R.get("asiaAll"), R.get("asia"))
    nd = sum(1 for p in data["programs"] if p["method"] == "不分方向")
    check("專業方向分法篩「不分方向」剩 " + str(nd) + " 張", R.get("methodNone") == nd, R.get("methodNone"))
    print("情境 3：比較摘要裡的學校名都連得到下面的卡")
    check("摘要裡有學校連結（" + str(R.get("links")) + " 個）", (R.get("links") or 0) > 30)
    listed = [p["id"] for p in data["programs"] if p["method"] != "比較摘要還沒分類"]   # 比較.md 分法表還沒列的學校，摘要裡本來就沒有
    check(str(len(listed)) + " 個（比較.md 分法表有列的）學校都有被連到", sorted(R.get("linkCodes", [])) == sorted(listed))
    check("每個連結都指到存在的卡", R.get("badLinks") == [], R.get("badLinks"))
    check("篩成北美後點 NUS：篩選清掉、NUS 那張卡展開", R.get("jumpOpen") and R.get("jumpAll") == NP)
    print("情境 4：和 ICI 三軌的對照")
    # 使用者 2026-12-17 決定公開（build_programs.py 的 SHOW_ICI = True）；這裡檢查網站資料和頁面跟著設定走
    src = (SITE / "tools" / "build_programs.py").read_text(encoding="utf-8")
    on = bool(re.search(r"^SHOW_ICI = True", src, re.M))
    check("設定是「" + ("公開" if on else "不公開") + "」：網站資料檔" + ("有" if on else "沒有") + "「和 ICI 三軌的對照」",
          (("ici" in data) == on) and (data.get("showIci") is on))
    check("頁面" + ("有" if on else "沒有") + "顯示", R.get("ici") is on)
    site2 = d / "site"
    shutil.copytree(SITE, site2, ignore=shutil.ignore_patterns(".git", "screenshots"))
    subprocess.run([sys.executable, "-I", "-X", "utf8", str(SITE / "tools" / "build_programs.py"), "--show-ici",
                    "--out", str(site2 / "programs" / "data" / "programs.js")], check=True, capture_output=True)
    R2 = run_harness((site2 / "programs" / "index.html").as_uri(), d, "ici") or {}
    check("打開設定（--show-ici）重跑後，頁面上有「和 ICI 三軌的對照」", R2.get("ici") is True and "ICI" in R2.get("iciText", ""), R2.get("iciText"))
    print("情境 5：連結")
    check("這頁連得回主頁", R.get("back"))
    prof = d / "links"
    main = dump((SITE / "index.html").as_uri(), prof)
    car = dump((SITE / "careers" / "index.html").as_uri(), prof)
    maps = dump((SITE / "maps" / "index.html").as_uri(), prof)
    check("主頁步驟列旁邊有連到這頁的小連結", 'class="flow-ref" href="programs/index.html"' in main)
    check("職涯頁步驟列旁邊有連到這頁的小連結", 'class="flow-ref" href="../programs/index.html"' in car)
    check("參考頁頁首有連到這頁的連結", 'href="../programs/index.html"' in maps)
    print("其他")
    check("選取展開後的字、放開滑鼠，卡片還是展開的，選的字還在", R.get("selectStaysOpen") and R.get("selected"))
    R3 = run_harness((SITE / "programs" / "index.html").as_uri() + "?lang=en", d, "en") or {}
    check("英文模式：多一行英文說明，" + str(NP) + " 張卡照常顯示", R3.get("enNote") is True and R3.get("cards") == NP, R3.get("cards"))

print("結果：" + ("全部通過" if ok else "有失敗"))
sys.exit(0 if ok else 1)
