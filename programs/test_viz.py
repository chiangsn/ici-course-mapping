"""學程比較頁兩張圖（第二十段，D-43）的檢查：用無頭 Chrome 打開網頁，讀定位圖的點和矩陣，跟 S5 的視覺化編碼比。
用法（在專案根目錄）：python -I -X utf8 S2_site/programs/test_viz.py
需要本機有 Google Chrome（Windows 預設路徑）。
"""
import html
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

SITE = Path(__file__).resolve().parents[1]
ROOT = SITE.parent
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
SRC = json.loads((ROOT / "S5_programs" / "視覺化編碼.json").read_text(encoding="utf-8"))
ENC = {p["編號"]: p for p in SRC["學程"]}
COLS = list(SRC["meta"]["欄位"].keys())
ok = True


def check(label, cond, detail=""):
    global ok
    print(("  ✔ " if cond else "  ✘ ") + label + ("" if cond or not detail else "：" + str(detail)[:300]))
    ok = ok and cond


HARNESS = r"""<!DOCTYPE html><html><head><title>running</title></head><body>
<iframe id="f" src="__URL__" style="width:1200px;height:900px"></iframe>
<script>
document.getElementById("f").onload = function () { setTimeout(function () {
  var w = document.getElementById("f").contentWindow, d = w.document, R = {};
  // 1. 定位圖的點
  R.points = [].map.call(d.querySelectorAll("#vizChart .pt"), function (c) {
    return { id: c.getAttribute("data-prog"), x: +c.getAttribute("data-x"), y: +c.getAttribute("data-y"), cx: +c.getAttribute("data-cx"), cy: +c.getAttribute("data-cy"), tag: c.tagName, home: c.classList.contains("home") };
  });
  var all = d.querySelectorAll("#vizChart .pt");
  R.lastIsHome = all.length && all[all.length - 1].classList.contains("home");
  R.homeLabel = (d.querySelector("#vizChart .home-label") || {}).textContent || "";
  R.legend = d.getElementById("regionLegend").textContent;
  R.note = d.querySelector("#vizA .note").textContent;
  // 3. 矩陣
  function rows() { return [].map.call(d.querySelectorAll("#vizMatrix tr[data-row]"), function (tr) {
    return { id: tr.getAttribute("data-row"), hl: tr.classList.contains("hl"),
             cells: [].map.call(tr.querySelectorAll(".vc"), function (b) { return { col: b.getAttribute("data-col"), v: b.getAttribute("data-v"), text: b.textContent.trim(), sym: b.querySelector(".sym").textContent.trim(), title: b.getAttribute("title") }; }) };
  }); }
  R.rows = rows();
  // 每一欄排序、每種分群後，第一列都還是 ICI
  R.firstAfterSort = [].map.call(d.querySelectorAll("#vizMatrix [data-sort]"), function (b, i) {
    d.querySelectorAll("#vizMatrix [data-sort]")[i].click();
    var f = rows()[0].id; d.querySelectorAll("#vizMatrix [data-sort]")[i].click(); return f;
  });
  R.firstAfterGroup = ["region", "x", "y"].map(function (gv) { var gs = d.getElementById("vizGroup"); gs.value = gv; gs.dispatchEvent(new w.Event("change")); var f = rows()[0].id; gs.value = "none"; gs.dispatchEvent(new w.Event("change")); return f; });
  // 點 ICI 的點 → 矩陣 ICI 那列標亮
  var hp = d.querySelector("#vizChart .pt.home");
  if (hp) { hp.dispatchEvent(new w.MouseEvent("click", { bubbles: true, view: w })); R.hlIci = rows().filter(function (r) { return r.hl; }).map(function (r) { return r.id; }); }
  R.iciRowClass = (d.querySelector("#vizMatrix tr[data-row='ICI']") || { className: "" }).className;
  R.heads = [].map.call(d.querySelectorAll("#vizMatrix [data-sort]"), function (b) { return b.getAttribute("data-sort"); });
  // 2. 點一個點（A12）→ 矩陣那列標亮
  var pt = d.querySelector("#vizChart .pt[data-prog='A12']");
  pt.dispatchEvent(new w.MouseEvent("click", { bubbles: true, view: w }));
  R.hlAfterClick = rows().filter(function (r) { return r.hl; }).map(function (r) { return r.id; });
  R.tip = d.getElementById("vizTip").textContent;
  // 4. 依「實習」排序
  d.querySelector("#vizMatrix [data-sort='實習']").click();
  R.sortIntern = rows().map(function (r) { return r.cells.filter(function (c) { return c.col === "實習"; })[0].v; });
  // 點格子顯示依據
  d.querySelector("#vizMatrix tr[data-row='N01'] .vc[data-col='實習']").click();
  R.info = d.getElementById("vizInfo").textContent;
  // 依地區分群
  var g = d.getElementById("vizGroup"); g.value = "region"; g.dispatchEvent(new w.Event("change"));
  R.groups = [].map.call(d.querySelectorAll("#vizMatrix tr.grp"), function (t) { return t.textContent.trim(); });
  R.rowsGrouped = rows().length;
  // 點矩陣裡的學校名 → 下面的卡展開
  d.querySelector("#vizMatrix tr[data-row='E01'] .prog-link").click();
  R.cardOpen = d.getElementById("prog-E01").classList.contains("open");
  document.title = "DONE " + JSON.stringify(R);
}, 900); };
</script></body></html>"""

with tempfile.TemporaryDirectory() as d:
    d = Path(d)
    h = d / "h.html"
    h.write_text(HARNESS.replace("__URL__", (SITE / "programs" / "index.html").as_uri()), encoding="utf-8")
    out = subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-first-run", "--allow-file-access-from-files",
                          "--user-data-dir=" + str(d / "prof"), "--virtual-time-budget=8000", "--dump-dom", h.as_uri()],
                         capture_output=True, text=True, encoding="utf-8", timeout=180).stdout
m = re.search(r"<title>DONE (.*?)</title>", out, re.S)
check("網頁跑得完", bool(m))
R = json.loads(html.unescape(m.group(1))) if m else {}

N = len(ENC)
HOME = [k for k, v in ENC.items() if v.get("是本院")]
print("1. 定位圖：" + str(N) + " 個點，位置和 json 的 x、y 一致")
pts = R.get("points", [])
check(str(N) + " 個點、每個學程（含 ICI）各一個", len(pts) == N and sorted(p["id"] for p in pts) == sorted(ENC))
check("每個點的 x、y 和 json 一致", all(p["x"] == ENC[p["id"]]["x"] and p["y"] == ENC[p["id"]]["y"] for p in pts))
# 圖的格子：左邊界 96、上邊界 16、每格寬 (680-96-16)/4、高 (430-16-70)/5（和 viz.js 一樣）
L, Tp, cw, ch = 96, 16, (680 - 96 - 16) / 4, (430 - 16 - 70) / 5
inside = [p["id"] for p in pts if not (L + p["x"] * cw < p["cx"] < L + (p["x"] + 1) * cw and Tp + (4 - p["y"]) * ch < p["cy"] < Tp + (5 - p["y"]) * ch)]
check("每個點畫在它的 x、y 那一格裡面", not inside, inside)
dmin = min(((a["cx"] - b["cx"]) ** 2 + (a["cy"] - b["cy"]) ** 2) ** 0.5 for i, a in enumerate(pts) for b in pts[i + 1:]) if pts else 0
check("分數相同的點散開，不會蓋住彼此（點和點最近距離 " + str(round(dmin, 1)) + " ≥ 直徑 20）", dmin >= 20)
print("ICI（本院，第二十一段）")
check("json 裡剛好一筆是本院（ICI）", HOME == ["ICI"], HOME)
hp = [p for p in pts if p["home"]]
check("ICI 用專屬記號（星號 polygon），位置和 json 一致", len(hp) == 1 and hp[0]["tag"].lower() == "polygon" and hp[0]["x"] == ENC["ICI"]["x"] and hp[0]["y"] == ENC["ICI"]["y"])
check("ICI 最後畫（在最上層，不會被蓋住）", R.get("lastIsHome") is True)
check("旁邊標「ICI（本院）」、圖例有 ICI", R.get("homeLabel") == "ICI（本院）" and "ICI（本院）" in R.get("legend", ""))
check("圖下說明有「ICI 的分類依 115 學年學士班科目表，由 Claude 整理。」", "ICI 的分類依 115 學年學士班科目表，由 Claude 整理。" in R.get("note", ""))
check("矩陣第一列是 ICI，樣式和其他列不同", R.get("rows") and R.get("rows")[0]["id"] == "ICI" and "home" in R.get("iciRowClass", ""))
check("依每一欄排序後 ICI 都在第一列", R.get("firstAfterSort") == ["ICI"] * 7, R.get("firstAfterSort"))
check("依地區、x、y 分群後 ICI 都在第一列", R.get("firstAfterGroup") == ["ICI"] * 3, R.get("firstAfterGroup"))
check("點 ICI 的點 → 只有 ICI 那列標亮", R.get("hlIci") == ["ICI"], R.get("hlIci"))

print("2. 點一個點，矩陣裡那列被標亮")
check("點 A12 → 只有 A12 那列標亮", R.get("hlAfterClick") == ["A12"], R.get("hlAfterClick"))
check("顯示學校和學程名稱", "National University of Singapore" in R.get("tip", ""), R.get("tip"))

print("3. 矩陣 " + str(N) + " 列 × 7 欄，每格的值和 json 一致，格子上有字或符號")
rows = R.get("rows", [])
check(str(N) + " 列", len(rows) == N and sorted(r["id"] for r in rows) == sorted(ENC))
check("7 欄，順序和 json 一樣", R.get("heads") == COLS, R.get("heads"))
bad = [(r["id"], c["col"]) for r in rows for c in r["cells"] if c["v"] != ENC[r["id"]]["分類"][c["col"]]["值"]]
check("每格的值和 json 一致（" + str(N * 7) + " 格）", sum(len(r["cells"]) for r in rows) == N * 7 and not bad, bad)
check("每格都有符號和字（不只靠顏色）", all(c["sym"] and len(c["text"]) > len(c["sym"]) for r in rows for c in r["cells"]))
check("每格滑過有依據（title）", all(c["title"] == ENC[r["id"]]["分類"][c["col"]]["依據"] for r in rows for c in r["cells"]))

print("4. 依「實習」排序後，必修的排在最前面")
order = SRC["meta"]["欄位"]["實習"]
s = R.get("sortIntern", [])[1:]  # 第一列是固定的 ICI
check("排序後的值依 必修→選修→沒有→原文沒寫", s and [order.index(v) for v in s] == sorted(order.index(v) for v in s), s)
check("必修的（" + str(s.count("必修")) + " 個）都在最前面", s[:s.count("必修")] == ["必修"] * s.count("必修"))

print("其他")
check("點格子顯示依據", "依據" in R.get("info", "") and ENC["N01"]["分類"]["實習"]["依據"] in R.get("info", ""), R.get("info"))
check("依地區分群：5 群、" + str(N) + " 列都在（含 ICI）", len(R.get("groups", [])) == 5 and R.get("rowsGrouped") == N, R.get("groups"))
check("點矩陣裡的學校名，下面的學程卡展開", R.get("cardOpen") is True)
print("結果：" + ("全部通過" if ok else "有失敗"))
sys.exit(0 if ok else 1)
