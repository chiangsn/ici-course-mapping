"""測試「選字、複製時卡片不會收起來」（職涯頁和主頁）。用無頭 Chrome 打開網頁，用程式模擬：
選取卡片裡的文字 → 按下、放開滑鼠（會觸發一次 click）→ 檢查卡片還是展開的。
用法（在專案根目錄）：python -I -X utf8 S2_site/tools/test_select.py
需要本機有 Google Chrome（Windows 預設路徑）。
"""
import re
import subprocess
import sys
import tempfile
from pathlib import Path

SITE = Path(__file__).resolve().parents[1]
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

HARNESS = r"""<!DOCTYPE html><html><head><title>running</title></head><body>
<iframe id="careers" src="__CAREERS__#open=J01" style="width:1000px;height:900px"></iframe>
<iframe id="main" src="__MAIN__#taken=A06" style="width:1000px;height:900px"></iframe>
<script>
var results = [], loaded = 0;
function check(label, ok) { results.push((ok ? "PASS " : "FAIL ") + label); }
// 模擬：選取 el 裡的文字，然後在 el 上按下、放開滑鼠、click（瀏覽器放開滑鼠時會送出 click）
function selectAndRelease(win, el) {
  var doc = win.document, r = doc.createRange();
  r.selectNodeContents(el);
  var sel = win.getSelection(); sel.removeAllRanges(); sel.addRange(r);
  ["mousedown", "mouseup", "click"].forEach(function (t) { el.dispatchEvent(new win.MouseEvent(t, { bubbles: true, cancelable: true, view: win })); });
}
function clear(win) { win.getSelection().removeAllRanges(); }
function run() {
  // ---- 職涯頁 ----
  var cw = document.getElementById("careers").contentWindow, cd = cw.document;
  var card = function () { return cd.querySelector("[data-case='J01']"); };
  check("職涯頁：J01 一開始是展開的", card().classList.contains("open"));
  selectAndRelease(cw, card().querySelector(".cbody .summary li"));
  check("職涯頁：選取要求摘要的字、放開滑鼠，卡片還是展開的", card().classList.contains("open"));
  check("職涯頁：選取的字還在（沒有被重畫清掉）", String(cw.getSelection()).trim().length > 0);
  selectAndRelease(cw, card().querySelector(".cbody .basis li"));
  check("職涯頁：選取能力依據的字，卡片還是展開的", card().classList.contains("open"));
  selectAndRelease(cw, card().querySelector(".name"));
  check("職涯頁：選取標題的字，卡片還是展開的", card().classList.contains("open"));
  clear(cw);
  card().querySelector(".cbody .summary li").click();
  check("職涯頁：沒選字時點展開後的內容，也不會收合", card().classList.contains("open"));
  card().querySelector("[data-toggle-case]").click();
  check("職涯頁：點「收合」按鈕會收合", !card().classList.contains("open"));
  card().querySelector(".name").click();
  check("職涯頁：沒選字時點標題會展開", card().classList.contains("open"));
  check("職涯頁：展開／收合是 <button>（鍵盤 Enter、空白鍵可以用）", card().querySelector("[data-toggle-case]").tagName === "BUTTON");
  check("職涯頁：能力標籤和原始連結還是連結", !!card().querySelector("a.ab[href*='index.html#goal=']") && !!card().querySelector(".src a[href^='http']"));
  // ---- 主頁 ----
  var mw = document.getElementById("main").contentWindow, md = mw.document;
  var mcard = function () { return md.querySelector("[data-card='K:K01']"); };
  mcard().querySelector("[data-toggle-card]").click();
  check("主頁：點「展開」按鈕會展開 K01", mcard().classList.contains("open"));
  var why = mcard().querySelector(".cbody .why") || mcard().querySelector(".cbody .desc");
  selectAndRelease(mw, why);
  check("主頁：選取展開後的字、放開滑鼠，卡片還是展開的", mcard().classList.contains("open"));
  selectAndRelease(mw, mcard().querySelector(".head .name"));
  check("主頁：選取卡片標題的字，卡片還是展開的", mcard().classList.contains("open"));
  clear(mw);
  mcard().querySelector(".head .name").click();
  check("主頁：沒選字時點標題會收合", !mcard().classList.contains("open"));
  check("主頁：展開／收合是 <button>", mcard().querySelector("[data-toggle-card]").tagName === "BUTTON");
  document.title = results.join(" | ");
}
document.getElementById("careers").onload = document.getElementById("main").onload = function () { if (++loaded === 2) setTimeout(run, 500); };
</script></body></html>"""


def main():
    with tempfile.TemporaryDirectory() as d:
        d = Path(d)
        h = d / "harness.html"
        h.write_text(HARNESS.replace("__CAREERS__", (SITE / "careers" / "index.html").as_uri())
                     .replace("__MAIN__", (SITE / "index.html").as_uri()), encoding="utf-8")
        out = subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-first-run", "--allow-file-access-from-files",
                              "--user-data-dir=" + str(d / "prof"), "--virtual-time-budget=6000", "--dump-dom", h.as_uri()],
                             capture_output=True, text=True, encoding="utf-8", timeout=120).stdout
    m = re.search(r"<title>(.*?)</title>", out, re.S)
    items = m.group(1).split(" | ") if m else []
    ok = bool(items) and items != ["running"] and all(x.startswith("PASS") for x in items)
    for x in items:
        print(("  ✔ " if x.startswith("PASS") else "  ✘ ") + x[5:])
    print(f"結果：{sum(x.startswith('PASS') for x in items)} 項通過，{sum(x.startswith('FAIL') for x in items)} 項失敗" if items != ["running"] else "結果：測試沒有跑完")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
