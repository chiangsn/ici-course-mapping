"""檢查英文版（第十七段）：
1. 三頁用 ?lang=en 打開，頁面上（含隱藏的分頁、側欄、提示）的中文只能來自「還沒有英文的資料」——
   介面文字一個中文字都不能有。例外清單：語言按鈕的「中文」、頁尾的「Claude 翻譯」。
2. 資料退回中文的地方分來源統計（第 2 部分接上 S1、S3 的英文資料後應該變 0）。
3. 換頁維持同一種語言（記在瀏覽器）；?lang=zh 切回中文一切照舊（頁面是中文、沒有英文介面字）。
用法（在專案根目錄）：python -I -X utf8 S2_site/tools/test_english.py
需要本機有 Google Chrome（Windows 預設路徑）。
"""
import html
import json
import re
import subprocess
import sys
import tempfile
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / "S2_site"
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
CJK = re.compile(r"[\u3400-\u9fff\uf900-\ufaff]+")
ALLOW = ["中文", "Claude 翻譯"]  # 例外：語言按鈕、英文模式頁尾的翻譯說明


def load_js(path, var):
    t = path.read_text(encoding="utf-8")
    i = t.index("window." + var + " = ") + len("window." + var + " = ")
    return json.loads(t[i: t.rindex("}") + 1])


C = load_js(SITE / "data" / "courses.js", "COURSE_DATA")
D = load_js(SITE / "careers" / "data" / "cases.js", "CAREER_DATA")


def en_missing(obj, key):
    v = obj.get(key + "En")
    return not (v and str(v).strip())


# 還沒有英文、英文模式會退回中文的資料字串（依來源分組）
fallback = {"課名（S1）": [], "能力配方（S1）": [], "課程出處／狀態／擋修（S1）": [], "提醒（S1 規則分頁）": [],
            "第三層能力（S1）": [], "職涯案例（S3）": [], "檔名": [C.get("sourceFile", "")]}
for c in C["courses"]:
    if en_missing(c, "name"):
        fallback["課名（S1）"].append(c["name"])
    for k in ("source", "status", "prereqText"):
        if c.get(k) and en_missing(c, k):
            fallback["課程出處／狀態／擋修（S1）"].append(c[k])
for r in C.get("recipes", []):
    for k in ("name", "shortName", "desc"):
        if r.get(k) and en_missing(r, k):
            fallback["能力配方（S1）"].append(r[k])
    for cl in r["classes"]:
        for k in ("name", "shortName"):
            if cl.get(k) and en_missing(cl, k):
                fallback["能力配方（S1）"].append(cl[k])
        for it in cl["items"]:
            for k in ("reason", "shortReason"):
                if it.get(k) and en_missing(it, k):
                    fallback["能力配方（S1）"].append(it[k])
for r in C.get("reminders", []):
    for k in ("text", "source"):
        if r.get(k) and en_missing(r, k):
            fallback["提醒（S1 規則分頁）"].append(r[k])
for cp in C.get("competencies", []):
    fallback["第三層能力（S1）"].append(cp["full"])
for c in D["cases"]:
    for k in ("name", "place", "status", "org"):
        if c.get(k) and en_missing(c, k):
            fallback["職涯案例（S3）"].append(c[k])
    if not c.get("summaryEn"):
        fallback["職涯案例（S3）"] += c["summary"]
    for a in c["abilities"]:
        if a.get("basis") and en_missing(a, "basis"):
            fallback["職涯案例（S3）"].append(a["basis"])
blobs = {k: "\n".join(v) for k, v in fallback.items()}


def dump(url, prof, budget=4000):
    return subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-first-run", "--allow-file-access-from-files",
                           "--user-data-dir=" + str(prof), "--virtual-time-budget=" + str(budget), "--dump-dom", url],
                          capture_output=True, text=True, encoding="utf-8", timeout=180).stdout


def visible_text(dom):
    body = dom[dom.find("<body"):] if "<body" in dom else dom
    body = re.sub(r"<script.*?</script>|<style.*?</style>", " ", body, flags=re.S)
    attrs = re.findall(r'(?:placeholder|aria-label|title)="([^"]*)"', body)   # 也檢查提示文字、輔助說明
    text = re.sub(r"<[^>]+>", "\n", body)
    return [html.unescape(t).strip() for t in text.split("\n") + attrs if t.strip()]


ok = True


def check(label, cond, detail=""):
    global ok
    print(("  ✔ " if cond else "  ✘ ") + label + ("" if cond or not detail else "：" + detail))
    ok = ok and cond


pages = [
    ("主頁", "index.html", "#taken=A06,S01,B03&goal=K:K01,K:K02,T:DA&side=goal&course=A06"),
    ("主頁（勾課側欄）", "index.html", "#taken=A06,G05"),
    ("職涯頁（從案例看）", "careers/index.html", "#open=J01,J07,G01&taken=A06"),
    ("職涯頁（從能力組合看）", "careers/index.html", "#view=combo&ab=K11,K01,K03"),
    ("參考頁", "maps/index.html", "#taken=A01,B02,A06&goal=T:SS,C:預測&tab=tree"),
]
leftovers_all, fb_count, fb_examples = [], Counter(), {}
with tempfile.TemporaryDirectory() as d:
    d = Path(d)
    print("1. 英文模式：介面沒有中文")
    for i, (label, path, frag) in enumerate(pages):
        dom = dump((SITE / path).as_uri() + "?lang=en" + frag, d / ("p" + str(i)))
        texts = visible_text(dom)
        leftovers = []
        for t in texts:
            s = t
            for a in ALLOW:
                s = s.replace(a, " ")
            for run in CJK.findall(s):
                src = next((k for k, b in blobs.items() if run in b), None)
                if src:
                    fb_count[src] += 1
                    ex = fb_examples.setdefault(src, [])
                    if t[:30] not in ex and len(ex) < 3:
                        ex.append(t[:30])
                else:
                    leftovers.append(run + "　←「" + t[:40] + "」")
        check(label + "：介面文字沒有中文（不是來自資料的中文 0 處）", not leftovers, "；".join(leftovers[:8]))
        check(label + "：頁面語言是 en、有 English 按鈕、頁尾有 Claude 翻譯", 'lang="en"' in dom and ">English<" in dom and "English version translated by Claude" in dom)
        leftovers_all += leftovers

    print("2. 換頁維持同一種語言；切回中文照舊")
    prof = d / "persist"
    dump((SITE / "index.html").as_uri() + "?lang=en", prof)
    dom2 = dump((SITE / "careers" / "index.html").as_uri(), prof)
    check("主頁用 ?lang=en 打開後，直接打開職涯頁（網址沒有 lang）也是英文", 'lang="en"' in dom2 and "Abilities × Career" in dom2)
    dom3 = dump((SITE / "maps" / "index.html").as_uri(), prof)
    check("參考頁也維持英文", 'lang="en"' in dom3 and "Tree view" in dom3)
    dom4 = dump((SITE / "index.html").as_uri() + "?lang=zh", prof)
    check("?lang=zh 切回中文：頁面語言是中文、標題是中文、沒有英文介面字",
          'lang="zh-Hant-TW"' in dom4 and "以教務系統為準" in dom4 and "Always check the official" not in dom4 and "English version translated" not in dom4)
    dom5 = dump((SITE / "careers" / "index.html").as_uri(), prof)
    check("切回中文後換頁也維持中文", 'lang="zh-Hant-TW"' in dom5 and "能力組合 × 職涯與研究所案例" in dom5)

print("3. 資料還沒有英文、暫時顯示中文的地方（第 2 部分接上英文資料後應該變 0）：")
for k, n in fb_count.most_common():
    print("   " + k + "：" + str(n) + " 處（例：" + "／".join(fb_examples.get(k, [])) + "）")
print("結果：" + ("全部通過" if ok else "有失敗"))
sys.exit(0 if ok else 1)
