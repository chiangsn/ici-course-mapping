"""學程比較頁 D「新生和學術能力課」、E「職涯連結」兩個區塊（第二十六段）的檢查，另外檢查議題地圖 N16、N17 兩個點都點得到。
用無頭 Chrome 打開網頁，跟 S5 的 新生與職涯課.json 比。
用法（在專案根目錄）：python -I -X utf8 S2_site/programs/test_fy.py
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
SRC = json.loads((ROOT / "S5_programs" / "新生與職涯課.json").read_text(encoding="utf-8"))
SCH = {s["編號"]: s for s in SRC["學校"]}
FUNCS = list(SRC["meta"]["六個功能"].keys())
CAREER = ["實習", "海外或田野", "總結專題或論文", "職涯課排進課表"]
ok = True


def check(label, cond, detail=""):
    global ok
    print(("  ✔ " if cond else "  ✘ ") + label + ("" if cond or not detail else "：" + str(detail)[:300]))
    ok = ok and cond


HARNESS = r"""<!DOCTYPE html><html><head><title>running</title></head><body>
<iframe id="f" src="__URL__" style="width:1300px;height:900px"></iframe>
<script>
document.getElementById("f").onload = function () { setTimeout(function () {
  var w = document.getElementById("f").contentWindow, d = w.document, R = {};
  function rowsD() { return [].map.call(d.querySelectorAll("#fyTable tr.fy-row"), function (tr) {
    return { id: tr.getAttribute("data-fy"), cls: tr.className, n: tr.children[1].textContent, top: tr.children[2].textContent,
             funcs: [].map.call(tr.querySelectorAll("td[data-func]"), function (t) { return [t.getAttribute("data-func"), t.getAttribute("data-v")]; }),
             none: !!tr.querySelector("td[colspan].fy-none") }; }); }
  function rowsE() { return [].map.call(d.querySelectorAll("#careerTable tr.fy-row"), function (tr) {
    return { id: tr.getAttribute("data-fy"), cls: tr.className, req: +tr.querySelector("td[data-req]").getAttribute("data-req"),
             cells: [].map.call(tr.querySelectorAll("td[data-career]"), function (t) { return [t.getAttribute("data-career"), t.getAttribute("data-v"), t.textContent.trim()]; }),
             n: tr.children[6].textContent, top: tr.children[7].textContent }; }); }
  R.d = rowsD(); R.e = rowsE();
  // 區塊順序：C 之後、學程卡之前
  var secs = [].map.call(d.querySelectorAll("main > section"), function (s) { return s.id || s.className; });
  R.order = secs;
  R.hidden = [d.getElementById("vizD").hidden, d.getElementById("vizE").hidden];
  R.defs = d.getElementById("fyFuncs").textContent;
  R.dText = d.getElementById("vizD").textContent; R.eText = d.getElementById("vizE").textContent;
  // 展開 ICI（D）、看出處
  d.querySelector("#fyTable tr[data-fy='ICI']").click();
  var det = d.querySelector("#fyTable tr[data-detail='ICI']");
  R.iciDetail = det ? det.textContent : "";
  R.iciLinks = det ? [].map.call(det.querySelectorAll("a"), function (a) { return a.getAttribute("href"); }) : null;
  R.iciCourses = det ? det.querySelectorAll(".fy-course").length : 0;
  // 展開一所沒有找到的學校
  var noneRow = R.d.filter(function (r) { return r.none; })[0];
  if (noneRow) { d.querySelector("#fyTable tr[data-fy='" + noneRow.id + "']").click(); R.noneDetail = (d.querySelector("#fyTable tr[data-detail='" + noneRow.id + "']") || {}).textContent; }
  // 展開 NUS（E）
  d.querySelector("#careerTable tr[data-fy='A12']").click();
  var de = d.querySelector("#careerTable tr[data-detail='A12']");
  R.nusCourses = de ? de.querySelectorAll(".fy-course").length : 0;
  R.nusLinks = de ? de.querySelectorAll("a[href^='http']").length : 0;
  // 依必修數排序
  d.getElementById("fySortReq").click();
  R.eSorted = rowsE().map(function (r) { return [r.id, r.req]; });
  // 再按一次回原順序
  d.getElementById("fySortReq").click();
  R.eBack = rowsE().map(function (r) { return r.id; });
  // 全頁：沒有「學生報告」、沒有 ICI 本機路徑
  R.pageHtml = d.documentElement.outerHTML.length;
  R.hasStudentReport = d.documentElement.outerHTML.indexOf("學生報告") >= 0;
  R.hasLocalPath = /教學大綱_原始|S1_data/.test(d.documentElement.outerHTML);
  // 議題地圖：N16、N17 兩個點
  R.n1617 = ["N16", "N17"].map(function (id) { var c = d.querySelector("#issueMap .pt[data-school='" + id + "']"); return c ? [id, +c.getAttribute("cx"), +c.getAttribute("cy"), +c.getAttribute("r"), c.getAttribute("data-ax"), c.getAttribute("data-ay")] : null; });
  R.pick1After = ["N16", "N17"].map(function (id) {
    var c = d.querySelector("#issueMap .pt[data-school='" + id + "']"); if (!c) return null;
    c.dispatchEvent(new w.MouseEvent("click", { bubbles: true, view: w }));
    return [d.getElementById("radarPick1").value, d.getElementById("issueTip").textContent.indexOf(c.getAttribute("aria-label").split("（")[0]) >= 0];
  });
  // 這兩個點附近，各點中心那一點被誰蓋住（最上層的元素）
  R.topAt = ["N16", "N17"].map(function (id) {
    var c = d.querySelector("#issueMap .pt[data-school='" + id + "']"); c.scrollIntoView({ block: "center" }); var b = c.getBoundingClientRect();
    var e = d.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return e && e.getAttribute("data-school");
  });
  document.title = "DONE " + JSON.stringify(R);
}, 1200); };
</script></body></html>"""

with tempfile.TemporaryDirectory() as tmp:
    tmp = Path(tmp)
    h = tmp / "h.html"
    h.write_text(HARNESS.replace("__URL__", (SITE / "programs" / "index.html").as_uri()), encoding="utf-8")
    out = subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-first-run", "--allow-file-access-from-files",
                          "--user-data-dir=" + str(tmp / "prof"), "--window-size=1400,1000", "--virtual-time-budget=15000", "--dump-dom", h.as_uri()],
                         capture_output=True, text=True, encoding="utf-8", timeout=240).stdout
m = re.search(r"<title>DONE (.*?)</title>", out, re.S)
check("網頁跑得完", bool(m))
R = json.loads(html.unescape(m.group(1))) if m else {}
N = len(SRC["學校"])

print("資料檔")
raw = (SITE / "programs" / "data" / "programs.js").read_text(encoding="utf-8")
check("資料檔沒有「學生報告」字樣", "學生報告" not in raw)
check("資料檔沒有 ICI 教學大綱的本機路徑", "教學大綱_原始" not in raw and "S1_data/" not in raw)

print("位置")
order = R.get("order", [])
check("D、E 兩個區塊有顯示", R.get("hidden") == [False, False])
check("放在 C 議題地圖後面、學程卡前面", "vizC" in order and order.index("vizC") < order.index("vizD") < order.index("vizE") and order.index("vizE") < len(order) - 1 and "plist" in order[-1], order)

print("D 新生和學術能力課")
rd = R.get("d", [])
check(str(N) + " 列（39 所＋ICI），ICI 在第一列、樣式不同", len(rd) == N and rd[0]["id"] == "ICI" and "home" in rd[0]["cls"], [r["id"] for r in rd[:3]])
check("每所都列出來（和 json 的學校一樣）", sorted(r["id"] for r in rd) == sorted(SCH))
COURSES = SRC["課程"]
def agg(sid):
    o = {k: "沒寫" for k in FUNCS}
    for c in COURSES:
        if c["編號"] == sid and c["類別"] == "A":
            for k in FUNCS:
                if c["功能"][k]["值"] == "有":
                    o[k] = "有"
    return o
bad = [r["id"] for r in rd if r["funcs"] and dict(r["funcs"]) != agg(r["id"])]
check("六個功能（任何一門 A 類課「有」就標有）和 json 一致", not bad, bad)
check("門數、最高修別和 json 一致", all(int(r["n"]) == SCH[r["id"]]["A類"]["門數"] and r["top"] == SCH[r["id"]]["A類"]["最高修別"] for r in rd))
nf = [s for s in SCH if SCH[s]["A類"]["門數"] == 0]
check("沒有找到 A 類課的 " + str(len(nf)) + " 所也有列，寫「沒有找到」（不是「沒有」）", sorted(r["id"] for r in rd if r["none"]) == sorted(nf) and all(r["top"] == "沒有找到" for r in rd if r["none"]))
check("點沒有找到的學校，展開寫「沒有找到這類課」", "沒有找到這類課" in (R.get("noneDetail") or ""), R.get("noneDetail"))
check("表上方有六個功能的定義", all(k + "：" + v in R.get("defs", "") for k, v in SRC["meta"]["六個功能"].items()))
check("一定要放的兩句都有", "「沒寫」只代表課程說明或公開課綱沒寫，不代表課上沒有。" in R.get("dText", "") and
      "其他學校的內容導論課照範圍沒有查；ICI 的「全球研究導論」課綱明寫有新生課的功能，所以例外收進來，比較時要注意這點。" in R.get("dText", ""))
check("表下面註明分類是 Claude 起草", "Claude" in R.get("dText", "") and "起草" in R.get("dText", ""))
print("ICI 的出處")
check("展開 ICI 有 " + str(SCH["ICI"]["A類"]["門數"]) + " 門課，出處顯示「ICI 115-1 教學大綱」", R.get("iciCourses") == SCH["ICI"]["A類"]["門數"] and "ICI 115-1 教學大綱" in R.get("iciDetail", ""))
check("ICI 的出處不是連結、也沒有本機路徑", R.get("iciLinks") == [] and "教學大綱_原始" not in R.get("iciDetail", "") and "S1_data" not in R.get("iciDetail", ""), R.get("iciLinks"))

print("E 職涯連結")
re_ = R.get("e", [])
check(str(N) + " 列，ICI 在第一列、樣式不同", len(re_) == N and re_[0]["id"] == "ICI" and "home" in re_[0]["cls"])
badc = [r["id"] for r in re_ if [c[:2] for c in r["cells"]] != [[k, SCH[r["id"]]["職涯連結"][k]] for k in CAREER]]
check("四格和 json 一致", not badc, badc)
check("四格有符號和字（和 B 矩陣一樣）", all(len(c[2]) >= 3 for r in re_ for c in r["cells"]))
check("必修數和 json 一致", all(r["req"] == SCH[r["id"]]["職涯連結必修數"] for r in re_))
check("職涯課門數、最高修別和 json 一致", all(int(r["n"]) == SCH[r["id"]]["B類"]["門數"] and r["top"] == SCH[r["id"]]["B類"]["最高修別"] for r in re_))
es = R.get("eSorted", [])
check("依必修數排序：ICI 仍在第一列，其他由多到少", es and es[0][0] == "ICI" and [x[1] for x in es[1:]] == sorted([x[1] for x in es[1:]], reverse=True), es[:4])
check("再按一次回到原本順序", R.get("eBack") == [r["id"] for r in re_])
check("展開 NUS 看到 " + str(SCH["A12"]["B類"]["門數"]) + " 門職涯課和出處連結", R.get("nusCourses") == SCH["A12"]["B類"]["門數"] and R.get("nusLinks", 0) >= 1)
check("表下面註明分類是 Claude 起草", "Claude" in R.get("eText", "") and "起草" in R.get("eText", ""))

print("全頁")
check("網頁沒有出現「學生報告」", R.get("hasStudentReport") is False)
check("網頁沒有 ICI 教學大綱的本機路徑", R.get("hasLocalPath") is False)

print("議題地圖 N16、N17（座標完全一樣）")
pp = R.get("n1617", [])
check("兩所都有點，原始座標一樣", all(pp) and pp[0][4:] == pp[1][4:], pp)
dd = ((pp[0][1] - pp[1][1]) ** 2 + (pp[0][2] - pp[1][2]) ** 2) ** 0.5 if all(pp) else 0
check("兩個點錯開（中心距離 " + str(round(dd, 1)) + " ≥ 16），看得出是兩所", dd >= 16)
check("兩個點的中心都沒被蓋住（點得到）", R.get("topAt") == ["N16", "N17"], R.get("topAt"))
check("點 N16、N17 各自會把雷達圖換成那所、提示顯示那所", [x[0] for x in R.get("pick1After", [])] == ["N16", "N17"] and all(x[1] for x in R.get("pick1After", [])), R.get("pick1After"))
print("結果：" + ("全部通過" if ok else "有失敗"))
sys.exit(0 if ok else 1)
