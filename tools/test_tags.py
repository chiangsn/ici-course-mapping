"""檢查職涯頁的「要求分類」標籤（修課培養／課外培養／畢業後累積，D-36）：隨便挑 2 個職缺，網頁上每條摘要的標籤和 S3 的 json 一致；研究所卡沒有標籤。
用無頭 Chrome 打開職涯頁（把要檢查的卡展開），讀出網頁上的標籤來比。
用法（在專案根目錄）：python -I -X utf8 S2_site/tools/test_tags.py
需要本機有 Google Chrome（Windows 預設路徑）。
"""
import html
import json
import random
import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / "S2_site"
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
SRC = json.loads((ROOT / "S3_careers" / "職涯案例.json").read_text(encoding="utf-8"))["案例"]

jobs = [c for c in SRC if c["類型"] == "職缺"]
grads = [c for c in SRC if c["類型"] == "研究所"]
pick = random.sample(jobs, 2) + random.sample(grads, 2)
ids = [c["編號"] for c in pick]
print("這次挑的：職缺 " + "、".join(ids[:2]) + "；研究所 " + "、".join(ids[2:]))

with tempfile.TemporaryDirectory() as d:
    url = (SITE / "careers" / "index.html").as_uri() + "#open=" + ",".join(ids)
    dom = subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-first-run", "--user-data-dir=" + str(Path(d) / "prof"),
                          "--virtual-time-budget=3000", "--dump-dom", url], capture_output=True, text=True, encoding="utf-8", timeout=120).stdout

ok = True


def check(label, cond, detail=""):
    global ok
    print(("  ✔ " if cond else "  ✘ ") + label + ("" if cond or not detail else "：" + detail))
    ok = ok and cond


def card_html(cid):
    m = re.search(r'data-case="' + cid + r'".*?(?=data-case="|<section class="outside")', dom, re.S)
    return m.group(0) if m else ""


for c in pick:
    block = card_html(c["編號"])
    check(c["編號"] + "：卡片有展開", 'class="cbody"' in block)
    ul = re.search(r'<ul class="summary[^"]*">(.*?)</ul>', block, re.S)
    items = re.findall(r"<li>(.*?)</li>", ul.group(1), re.S) if ul else []
    tags = [html.unescape(t) for li in items for t in re.findall(r'data-tag="([^"]*)"', li)]
    texts = [html.unescape(re.sub(r"<[^>]+>", "", re.sub(r'<(span|a) class="rtag[^>]*>.*?</\1>', "", li))).strip() for li in items]
    check(c["編號"] + "：摘要條數和 json 一樣（" + str(len(c["要求摘要"])) + " 條）", texts == c["要求摘要"], str(texts))
    if c["類型"] == "職缺":
        check(c["編號"] + "：每條的標籤和 json 一致（" + "、".join(c["要求分類"]) + "）", tags == c["要求分類"], str(tags))
        labels = [html.unescape(x) for x in re.findall(r'<(?:span|a) class="rtag[^"]*" data-tag="[^"]*"[^>]*>([^<]+)</(?:span|a)>', ul.group(1))] if ul else []
        check(c["編號"] + "：標籤上有字（不是只靠顏色）", len(labels) == len(items) and all(labels))
        links = re.findall(r'<a class="rtag course" data-tag="修課培養" href="([^"]+)"', ul.group(1)) if ul else []
        check(c["編號"] + "：每個「修課培養」標籤都可以點，回主頁能力卡（../index.html#step=2）",
              len(links) == c["要求分類"].count("修課培養") and all(h == "../index.html#step=2" for h in links), str(links))
        check(c["編號"] + "：其他兩類不是連結", not re.search(r'<a class="rtag (extra|after)', ul.group(1) if ul else ""))
        check(c["編號"] + "：上方沒有圖例說明（使用者 2026-12-10 要求移除）", "tag-legend" not in block and "分類由 Claude 起草" not in block)
    else:
        check(c["編號"] + "（研究所）：沒有標籤、沒有圖例", not tags and "rtag" not in block and "tag-legend" not in block)

# D-36：標籤只用三個詞，不用「硬實力」「軟實力」，也不用「練」字（案例內容本身是 S3 的資料，不在這項檢查裡）
ui = " ".join(re.findall(r'<(?:span|a) class="rtag[^>]*>[^<]*<', dom))
check("標籤只用「修課培養」「課外培養」「畢業後累積」，沒有「硬實力」「軟實力」「練」（D-36）",
      bool(ui) and not re.search("硬實力|軟實力|練", ui) and set(re.findall(r'data-tag="([^"]+)"', ui)) <= {"修課培養", "課外培養", "畢業後累積"})
check("重點整理的標題換成新版（第五段第 2 件）", "重點整理（用我們自己的話寫，完整內容請看原始連結）" in dom and "要求摘要（改寫，不是原文）" not in dom)
print("結果：" + ("全部通過" if ok else "有失敗"))
sys.exit(0 if ok else 1)
