"""學程比較頁的圖（第二十段 D-43 定位圖＋矩陣；第二十二段 D-46 議題地圖＋雷達圖＋矩陣「資料／AI 專攻」欄）的檢查：用無頭 Chrome 打開網頁，讀定位圖的點和矩陣，跟 S5 的視覺化編碼比。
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
AI_COL = "資料／AI 專攻"
COLS = list(SRC["meta"]["欄位"].keys()) + [AI_COL]   # 第二十二段：矩陣最後多一欄
NC = len(COLS)
ISS = json.loads((ROOT / "S5_programs" / "議題編碼.json").read_text(encoding="utf-8"))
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
  // 第二十五段：橫軸文字、刻度、刻度定義、圖說、選方向顯示名稱
  R.xTitle = (d.querySelector("#vizChart .axis") || {}).textContent;
  R.xTicks = [].map.call(d.querySelectorAll("#vizChart .xtick"), function (t) { return [t.firstChild.nodeValue, (t.querySelector("title") || {}).textContent]; });
  R.caption = d.getElementById("vizCaption").textContent;
  R.capBeforeNote = d.getElementById("vizCaption").nextElementSibling === d.querySelectorAll("#vizA .note")[1];
  R.cellLegend = d.getElementById("cellLegend").textContent;
  R.abText = d.getElementById("vizA").textContent + d.getElementById("vizB").textContent;
  R.note = d.querySelectorAll("#vizA .note")[1].textContent;  // 第一段是第二十五段加的圖說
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
  // 5. 議題地圖和雷達圖（第二十二段）
  R.ipts = [].map.call(d.querySelectorAll("#issueMap .pt"), function (c) {
    return { id: c.getAttribute("data-school"), ax: +c.getAttribute("data-ax"), ay: +c.getAttribute("data-ay"), cx: +c.getAttribute("data-cx"), cy: +c.getAttribute("data-cy"), tag: c.tagName, home: c.classList.contains("home") };
  });
  R.tmk = [].map.call(d.querySelectorAll("#issueMap .topic-mk"), function (c) { return { id: c.getAttribute("data-topic"), cx: +c.getAttribute("data-cx"), cy: +c.getAttribute("data-cy") }; });
  R.tlabels = [].map.call(d.querySelectorAll("#issueMap text.topic-label"), function (t) { return [t.getAttribute("data-topic"), t.textContent]; });
  R.imapHomeLabel = (d.querySelector("#issueMap text.home-label") || {}).textContent || "";
  R.imapNote = d.querySelector("#vizC .note").textContent;
  R.vizCText = d.getElementById("vizC").textContent;
  R.notes = [].map.call(d.querySelectorAll("#vizC .issues-grid > div:first-child .note"), function (p) { return p.textContent; });
  // 第二十三段：議題標籤牌、ICI 星號
  var kids = [].slice.call(d.querySelector("#issueMap > g").children), lastPt = -1, topicsAt = -1;
  kids.forEach(function (k, i) { if (k.classList && k.classList.contains("pt")) lastPt = i; if (k.classList && k.classList.contains("topics")) topicsAt = i; });
  R.badgesAbovePts = topicsAt > lastPt;
  R.badges = [].map.call(d.querySelectorAll("#issueMap .topic-badge"), function (b) { var r = b.querySelector("rect"); return { id: b.getAttribute("data-topic"), rect: !!r, fill: r && w.getComputedStyle(r).fill, text: w.getComputedStyle(b.querySelector("text")).fill, size: w.getComputedStyle(b.querySelector("text")).fontSize, rx: r && r.getAttribute("rx") }; });
  var hs = d.querySelector("#issueMap .pt.home");
  R.homeStroke = hs && w.getComputedStyle(hs).stroke;
  R.homeR = hs && hs.getBBox().width;
  R.homeLabelFill = (d.querySelector("#issueMap text.home-label") ? w.getComputedStyle(d.querySelector("#issueMap text.home-label")).fill : "");
  R.homeLabelInBadge = !!d.querySelector("#issueMap .topic-badge text.home-label");
  // 第二十四段：標籤牌的方框、學校點、ICI 星號、引線、菱形；滑過標籤牌
  R.bboxes = [].map.call(d.querySelectorAll("#issueMap .topic-badge rect"), function (r) { var b = r.getBBox(); return [r.parentNode.getAttribute("data-topic"), b.x, b.y, b.x + b.width, b.y + b.height]; });
  R.circles = [].map.call(d.querySelectorAll("#issueMap circle.pt"), function (c) { return [+c.getAttribute("cx"), +c.getAttribute("cy"), +c.getAttribute("r")]; });
  var hsb = d.querySelector("#issueMap .pt.home").getBBox(); R.starBox = [hsb.x, hsb.y, hsb.x + hsb.width, hsb.y + hsb.height];
  R.leaders = [].map.call(d.querySelectorAll("#issueMap line.leader"), function (l) { return [l.getAttribute("data-topic"), +l.getAttribute("x1"), +l.getAttribute("y1"), +l.getAttribute("x2"), +l.getAttribute("y2")]; });
  R.diamonds = [].map.call(d.querySelectorAll("#issueMap polygon.topic-mk"), function (m) { var b = m.getBBox(); return [m.getAttribute("data-topic"), b.width, w.getComputedStyle(m).fill]; });
  var bg = d.querySelector("#issueMap .topic-badge[data-topic='T2']");
  bg.dispatchEvent(new w.MouseEvent("mouseenter", { view: w }));
  R.hoverOn = [].map.call(d.querySelectorAll("#issueMap .on"), function (e) { return e.tagName.toLowerCase() + ":" + e.getAttribute("data-topic"); }).sort();
  R.hoverLeaderW = w.getComputedStyle(d.querySelector("#issueMap line.leader[data-topic='T2']")).strokeWidth;
  bg.dispatchEvent(new w.MouseEvent("mouseleave", { view: w }));
  R.hoverOff = d.querySelectorAll("#issueMap .on").length;
  R.ilegendDia = !!d.querySelector("#issueLegend .lg-dia polygon");
  R.ilegendBadge = !!d.querySelector("#issueLegend .lg-badge"); R.ilegendStar = !!d.querySelector("#issueLegend .lg-star polygon");
  R.ilegend = d.getElementById("issueLegend").textContent;
  R.spokes = d.querySelectorAll("#radarChart .spoke").length;
  R.aria = [d.getElementById("issueMap").getAttribute("aria-label"), d.getElementById("radarChart").getAttribute("aria-label"), d.getElementById("vizChart").getAttribute("aria-label")];
  var ip = d.querySelector("#vizChart .pt.home"); ip.dispatchEvent(new w.MouseEvent("mouseenter", { bubbles: true, view: w })); R.iciTipA = d.getElementById("vizTip").textContent;
  d.querySelector("#vizMatrix tr[data-row='ICI'] .vc[data-col='選方向']").click(); R.iciInfo = d.getElementById("vizInfo").textContent;
  function radar() { return [].map.call(d.querySelectorAll("#radarChart .series"), function (p) { return { id: p.getAttribute("data-school"), scores: p.getAttribute("data-scores"), dash: p.getAttribute("stroke-dasharray") || "", color: p.getAttribute("stroke") }; }); }
  R.radar0 = radar(); R.pick1 = d.getElementById("radarPick1").value; R.pick2 = d.getElementById("radarPick2").value;
  R.radarLegend0 = d.getElementById("radarLegend").textContent;
  var p1 = d.getElementById("radarPick1"), p2 = d.getElementById("radarPick2");
  p1.value = "N03"; p1.dispatchEvent(new w.Event("change")); p2.value = "E01"; p2.dispatchEvent(new w.Event("change"));
  R.radar2 = radar(); R.radarLegend2 = d.getElementById("radarLegend").textContent;
  var up = d.querySelector("#issueMap .pt[data-school='U01']");
  up.dispatchEvent(new w.MouseEvent("click", { bubbles: true, view: w }));
  R.radar3 = radar(); R.pick1After = p1.value; R.itip = d.getElementById("issueTip").textContent;
  var ih = d.querySelector("#issueMap .pt.home");
  ih.dispatchEvent(new w.MouseEvent("click", { bubbles: true, view: w }));
  R.radar4 = radar();
  // 矩陣依「資料／AI 專攻」排序
  d.querySelector("#vizMatrix [data-sort='資料／AI 專攻']").click();
  R.sortAI = rows().map(function (r) { return [r.id, r.cells.filter(function (c) { return c.col === "資料／AI 專攻"; })[0].v]; });
  d.querySelector("#vizMatrix [data-sort='資料／AI 專攻']").click();
  R.notice = d.getElementById("notice").textContent;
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
check("依每一欄（" + str(NC) + " 欄）排序後 ICI 都在第一列", R.get("firstAfterSort") == ["ICI"] * NC, R.get("firstAfterSort"))
check("依地區、x、y 分群後 ICI 都在第一列", R.get("firstAfterGroup") == ["ICI"] * 3, R.get("firstAfterGroup"))
check("點 ICI 的點 → 只有 ICI 那列標亮", R.get("hlIci") == ["ICI"], R.get("hlIci"))

print("2. 點一個點，矩陣裡那列被標亮")
check("點 A12 → 只有 A12 那列標亮", R.get("hlAfterClick") == ["A12"], R.get("hlAfterClick"))
check("顯示學校和學程名稱", "National University of Singapore" in R.get("tip", ""), R.get("tip"))

print("3. 矩陣 " + str(N) + " 列 × " + str(NC) + " 欄，每格的值和 json 一致，格子上有字或符號")
rows = R.get("rows", [])
check(str(N) + " 列", len(rows) == N and sorted(r["id"] for r in rows) == sorted(ENC))
check(str(NC) + " 欄，順序和 json 一樣、「資料／AI 專攻」在最後一欄", R.get("heads") == COLS, R.get("heads"))
bad = [(r["id"], c["col"]) for r in rows for c in r["cells"] if c["v"] != ENC[r["id"]]["分類"][c["col"]]["值"]]
check("每格的值和 json 一致（" + str(N * NC) + " 格）", sum(len(r["cells"]) for r in rows) == N * NC and not bad, bad)
check("每格都有符號和字（不只靠顏色）", all(c["sym"] and len(c["text"]) > len(c["sym"]) for r in rows for c in r["cells"]))
check("每格滑過有依據（title）", all(c["title"] == ENC[r["id"]]["分類"][c["col"]]["依據"] for r in rows for c in r["cells"]))

print("4. 依「實習」排序後，必修的排在最前面")
order = SRC["meta"]["欄位"]["實習"]
s = R.get("sortIntern", [])[1:]  # 第一列是固定的 ICI
check("排序後的值依 必修→選修→沒有→原文沒寫", s and [order.index(v) for v in s] == sorted(order.index(v) for v in s), s)
check("必修的（" + str(s.count("必修")) + " 個）都在最前面", s[:s.count("必修")] == ["必修"] * s.count("必修"))

print("5. 矩陣的「資料／AI 專攻」（第二十二段）")
SCH = {x["編號"]: x for x in ISS["學校"]}
check("每所的值和議題編碼 T7 一致（2 正式方向、1 有課程群組、0 沒有）", all({"正式方向": 2, "有課程群組": 1, "沒有": 0}[c["v"]] == SCH[r["id"]]["分數"]["T7"] for r in rows for c in r["cells"] if c["col"] == AI_COL))
syms = {c["v"]: (c["sym"], c["text"]) for r in rows for c in r["cells"] if c["col"] == AI_COL}
check("三種值的樣式和「選方向」一樣是 ■ ▤ □，格子上有字", syms.get("正式方向", ("",))[0] == "■" and syms.get("有課程群組", ("",))[0] == "▤" and syms.get("沒有", ("",))[0] == "□" and all(len(t) > 1 for _, t in syms.values()), syms)
sa = R.get("sortAI", [])
ordai = ["正式方向", "有課程群組", "沒有"]
check("依這欄排序：ICI 仍在第一列，其他依 正式方向→有課程群組→沒有", sa and sa[0][0] == "ICI" and [ordai.index(v) for _, v in sa[1:]] == sorted(ordai.index(v) for _, v in sa[1:]), sa[:5])

print("6. 議題地圖（第二十二段）")
onmap = [x for x in ISS["學校"] if any(x["分數"].values())]
ipts = R.get("ipts", [])
check(str(len(onmap)) + " 個點（全 0 的 " + str(len(ISS["學校"]) - len(onmap)) + " 所不畫），每所一個", sorted(p["id"] for p in ipts) == sorted(x["編號"] for x in onmap))
check("7 個議題，每個有記號和文字標籤", sorted(t["id"] for t in R.get("tmk", [])) == sorted(t["代號"] for t in ISS["議題"]) and
      sorted(R.get("tlabels", [])) == sorted([t["代號"], t["類別"]] for t in ISS["議題"]), R.get("tlabels"))
# 座標換算（和 viz.js 一樣）：兩軸同比例
W, pad = 680, 34
allc = [(x["地圖x"], x["地圖y"]) for x in onmap] + [(t["地圖x"], t["地圖y"]) for t in ISS["議題"]]
x0, x1 = min(a for a, _ in allc), max(a for a, _ in allc)
y1 = max(b for _, b in allc)
sc = (W - 2 * pad - 60) / (x1 - x0)
px = lambda x: pad + 30 + (x - x0) * sc
py = lambda y: pad + (y1 - y) * sc
badc = [p["id"] for p in ipts if abs(p["ax"] - px(SCH[p["id"]]["地圖x"])) > 0.2 or abs(p["ay"] - py(SCH[p["id"]]["地圖y"])) > 0.2]
TOP = {t["代號"]: t for t in ISS["議題"]}
badc += [t["id"] for t in R.get("tmk", []) if abs(t["cx"] - px(TOP[t["id"]]["地圖x"])) > 0.2 or abs(t["cy"] - py(TOP[t["id"]]["地圖y"])) > 0.2]
check("學校和議題的座標和 json 一致", not badc, badc)
mv = max((((p["cx"] - p["ax"]) ** 2 + (p["cy"] - p["ay"]) ** 2) ** 0.5 for p in ipts), default=99)
check("太近的點推開後，離原本位置最多 " + str(round(mv, 1)) + " 像素（≤ 25；第二十六段 39 所，中間更擠）", mv <= 25)
dm = min(((a["cx"] - b["cx"]) ** 2 + (a["cy"] - b["cy"]) ** 2) ** 0.5 for i, a in enumerate(ipts) for b in ipts[i + 1:]) if ipts else 0
check("點和點最近距離 " + str(round(dm, 1)) + " ≥ 16（點得到）", dm >= 16)
ih = [p for p in ipts if p["home"]]
check("ICI 用和定位圖一樣的星號，標「ICI（本院）」", len(ih) == 1 and ih[0]["id"] == "ICI" and ih[0]["tag"].lower() == "polygon" and R.get("imapHomeLabel") == "ICI（本院）")
ex = ISS["meta"]["兩軸解釋比例"]
check("說明寫出兩軸合計解釋比例（" + format((ex[0] + ex[1]) * 100, ".1f") + "%）", format((ex[0] + ex[1]) * 100, ".1f") + "%" in R.get("imapNote", ""))
check("說明有「兩條軸沒有固定意義」「請以官網為準」", "兩條軸沒有固定意義" in R.get("imapNote", "") and "請以官網為準" in R.get("imapNote", ""))
check("點學校顯示名稱和 7 類分數", SCH["U01"]["學校"] in R.get("itip", "") and all(t["類別"] + "：" + str(SCH["U01"]["分數"][t["代號"]]) in R.get("itip", "") for t in ISS["議題"]), R.get("itip"))
check("頁首說明涵蓋新的圖（「上面幾張圖…可能有誤」）", "上面幾張圖" in R.get("notice", "") and "可能有誤" in R.get("notice", ""))

print("7. 雷達圖（第二十二段）")
def sc7(i): return ",".join(str(SCH[i]["分數"][t["代號"]]) for t in ISS["議題"])
r0 = R.get("radar0", [])
best = ISS["ICI最像的3所"][0]["編號"]
check("預設：ICI＋最像的 " + best, [x["id"] for x in r0] == ["ICI", best] and R.get("pick1") == best and R.get("pick2") == "", r0)
check("每個多邊形的分數和 json 一致", all(x["scores"] == sc7(x["id"]) for k in ("radar0", "radar2", "radar3", "radar4") for x in R.get(k, [])))
r2 = R.get("radar2", [])
check("選第二、第三所會出現（ICI、N03、E01）", [x["id"] for x in r2] == ["ICI", "N03", "E01"], [x["id"] for x in r2])
check("三個多邊形顏色不同、線型不同（實線、虛線、點線）", len({x["color"] for x in r2}) == 3 and len({x["dash"] for x in r2}) == 3 and r2[0]["dash"] == "")
check("圖例寫學校名", all(SCH[i]["學校"] in R.get("radarLegend2", "") for i in ("N03", "E01")) and "ICI（本院）" in R.get("radarLegend2", ""))
check("從地圖點 U01 → 雷達圖換成 U01（ICI 還在）", [x["id"] for x in R.get("radar3", [])][:2] == ["ICI", "U01"] and R.get("pick1After") == "U01", R.get("radar3"))
check("點地圖上的 ICI → 雷達圖不變、ICI 仍在", [x["id"] for x in R.get("radar4", [])] == [x["id"] for x in R.get("radar3", [])])

print("8. 第二十三段：新資料（議題 " + str(len(ISS["議題"])) + " 類、學校 " + str(len(ISS["學校"])) + " 所）、說明、標示")
NT = len(ISS["議題"])
check("雷達圖 " + str(NT) + " 條軸", R.get("spokes") == NT, R.get("spokes"))
import re as _re
stale = [m for m in _re.findall(r"(\d+) (?:個議題|類分數|類)", R.get("vizCText", "")) if int(m) != NT]
check("C 區寫的議題數都是 " + str(NT) + "（沒有寫死的舊數字）", not stale, stale)
check("aria-label 的數字跟著資料", all(str(NT) in a for a in R.get("aria", [])[:2]) and str(N) in R.get("aria", ["", "", ""])[2], R.get("aria"))
nn = R.get("notes", [])
check("原本那段開頭是「紅色菱形是 " + str(NT) + " 個議題的位置（旁邊的紅底標籤是名稱，用細線連起來…」（第二十四段）", nn and nn[0].startswith("紅色菱形是 " + str(NT) + " 個議題的位置（旁邊的紅底標籤是名稱，用細線連起來"), nn[:1])
check("下面另外兩段：先「怎麼看中心和邊緣」，再「ICI 的分數怎麼來的」", len(nn) == 3 and nn[1].startswith("怎麼看中心和邊緣") and nn[2].startswith("ICI 的分數怎麼來的"), [x[:12] for x in nn])
names = {t["類別"] for t in ISS["議題"]}
ex_names = _re.findall(r"「([^」]+)」", nn[1]) if len(nn) > 1 else []
check("說明裡舉例的議題名稱和圖上一致", ex_names and all(x in names for x in ex_names), ex_names)
import math as _m
dist = {t["類別"]: _m.hypot(t["地圖x"], t["地圖y"]) for t in ISS["議題"]}
near4 = sorted(dist, key=dist.get)[:4]
check("舉例和資料相符：最遠的是「創新與社會創業」，「治理、安全與和平」「文化、社會與認同」在中間那團（離中心最近的 4 個裡）", max(dist, key=dist.get) == "創新與社會創業" and {"治理、安全與和平", "文化、社會與認同"} <= set(near4), sorted(dist, key=dist.get))
bd = R.get("badges", [])
check("議題是標籤牌：" + str(NT) + " 個，深紅底、白色粗字、圓角、約 15px", len(bd) == NT and all(b["rect"] and b["fill"] == "rgb(155, 44, 44)" and b["text"] == "rgb(255, 255, 255)" and b["size"] == "15px" and b["rx"] for b in bd), bd[:2])
check("標籤牌畫在學校點的上層", R.get("badgesAbovePts") is True)
check("ICI：放大的星號＋金黃色外框 #f2c94c；標籤是深色字、不是標籤牌", R.get("homeStroke") == "rgb(242, 201, 76)" and (R.get("homeR") or 0) >= 34 and R.get("homeLabelFill") == "rgb(31, 35, 40)" and not R.get("homeLabelInBadge"), (R.get("homeStroke"), R.get("homeR")))
check("圖例有「議題位置」菱形、「議題名稱」標籤牌和「ICI（本院）」星號", R.get("ilegendDia") and "議題位置" in R.get("ilegend", "") and R.get("ilegendBadge") and R.get("ilegendStar") and "議題" in R.get("ilegend", "") and "ICI（本院）" in R.get("ilegend", ""))
xn = ENC["ICI"].get("x說明")
check("ICI 的橫軸說明「" + str(xn) + "」頁面上看得到（定位圖提示、矩陣選方向依據）", xn and xn in R.get("iciTipA", "") and xn in R.get("iciInfo", ""), (R.get("iciTipA"), R.get("iciInfo")))

print("9. 第二十四段：議題標籤不重疊")
bb = R.get("bboxes", [])
def ov(a, b): return min(a[2], b[2]) - max(a[0], b[0]) > 0 and min(a[3], b[3]) - max(a[1], b[1]) > 0
pairs_ = [(a[0], b[0]) for i, a in enumerate(bb) for b in bb[i + 1:] if ov(a[1:], b[1:])]
check(str(len(bb)) + " 張標籤牌的方框彼此不重疊", len(bb) == NT and not pairs_, pairs_)
def circ_hits(b, c): nx, ny = max(b[0], min(c[0], b[2])), max(b[1], min(c[1], b[3])); return ((nx - c[0]) ** 2 + (ny - c[1]) ** 2) ** 0.5 < c[2]
hits = [(b[0], c[:2]) for b in bb for c in R.get("circles", []) if circ_hits(b[1:], c)]
check("標籤牌不蓋到學校的點（" + str(len(R.get("circles", []))) + " 個）", R.get("circles") and not hits, hits[:5])
check("標籤牌不蓋到 ICI 星號", not [b[0] for b in bb if ov(b[1:], R.get("starBox", [0, 0, 0, 0]))])
dia = R.get("diamonds", [])
check("每個議題的座標上有深紅小菱形（約 8–10px）", sorted(x[0] for x in dia) == sorted(t["代號"] for t in ISS["議題"]) and all(8 <= x[1] <= 12 and x[2] == "rgb(155, 44, 44)" for x in dia), dia[:2])
mk = {t["id"]: (t["cx"], t["cy"]) for t in R.get("tmk", [])}
ld = R.get("leaders", [])
def touches(b, x, y): return b[0] - 0.6 <= x <= b[2] + 0.6 and b[1] - 0.6 <= y <= b[3] + 0.6
bbd = {b[0]: b[1:] for b in bb}
check("每張標籤牌有一條引線，從自己的菱形連到自己的標籤牌", sorted(l[0] for l in ld) == sorted(bbd) and all(abs(l[1] - mk[l[0]][0]) < 0.2 and abs(l[2] - mk[l[0]][1]) < 0.2 and touches(bbd[l[0]], l[3], l[4]) for l in ld))
def cross(p1, p2, p3, p4):
    def o(a, b, c): return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    return o(p1, p2, p3) * o(p1, p2, p4) < 0 and o(p3, p4, p1) * o(p3, p4, p2) < 0
xs_ = [(a[0], b[0]) for i, a in enumerate(ld) for b in ld[i + 1:] if cross(a[1:3], a[3:5], b[1:3], b[3:5])]
check("引線彼此不交叉", not xs_, xs_)
check("滑過標籤牌 → 它的菱形、引線、標籤牌變粗（只有那一個議題）；移開就恢復", R.get("hoverOn") == ["g:T2", "line:T2", "polygon:T2", "text:T2"] and R.get("hoverLeaderW") == "3px" and R.get("hoverOff") == 0, (R.get("hoverOn"), R.get("hoverLeaderW")))

print("10. 第二十五段：A 圖橫軸和「選方向」用 S5 的新文字")
M = SRC["meta"]
check("橫軸標題 = meta 的 x軸標題", R.get("xTitle") == M["x軸標題"], R.get("xTitle"))
check("刻度 0–3 = meta 的 x刻度短名，滑過看得到 x刻度定義", R.get("xTicks") == [[str(i) + " " + M["x刻度短名"][str(i)], M["x刻度定義"][str(i)]] for i in range(4)], R.get("xTicks"))
check("A 圖圖說 = meta 的 A圖圖說，放在原本那段 note 前面", R.get("caption") == M["A圖圖說"] and R.get("capBeforeNote") is True)
dn = M["選方向顯示名稱"]
dcells = [(r["id"], c["v"], c["text"]) for r in rows for c in r["cells"] if c["col"] == "選方向"]
check("矩陣「選方向」格子上的字 = 顯示名稱（資料值照舊）", dcells and all(t.endswith(dn[v]) and v in dn for _, v, t in dcells), [x for x in dcells if not x[2].endswith(dn.get(x[1], "?"))][:3])
check("圖例用顯示名稱", all(dn[v] in R.get("cellLegend", "") for v in dn))
oldw = [w_ for w_ in ("自由 → 結構化", "不分方向", "分組不要求", "必選") if w_ in R.get("abText", "")]
check("A 圖和矩陣不再出現舊字（自由 → 結構化、不分方向、分組不要求、必選）", not oldw, oldw)

print("其他")
check("點格子顯示依據", "依據" in R.get("info", "") and ENC["N01"]["分類"]["實習"]["依據"] in R.get("info", ""), R.get("info"))
check("依地區分群：5 群、" + str(N) + " 列都在（含 ICI）", len(R.get("groups", [])) == 5 and R.get("rowsGrouped") == N, R.get("groups"))
check("點矩陣裡的學校名，下面的學程卡展開", R.get("cardOpen") is True)
print("結果：" + ("全部通過" if ok else "有失敗"))
sys.exit(0 if ok else 1)
