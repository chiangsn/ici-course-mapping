"""把 S3 的職涯案例（S3_careers/職涯案例.json，只讀）轉成網站職涯頁讀的資料檔 careers/data/cases.js。

用法（在專案根目錄）：
    python -I -X utf8 S2_site/tools/build_careers.py
    python -I -X utf8 S2_site/tools/build_careers.py --show-org      （把機構名稱也寫進資料檔）
    python -I -X utf8 S2_site/tools/build_careers.py --json 別的.json --out 別的輸出.js   （測試用）

機構名稱：使用者還沒決定要不要公開（D-35），所以預設「不寫進」網站資料檔（公開的 repo 裡也不會有），
只寫機構類型。要顯示時，把下面 SHOW_ORG 改成 True（或加 --show-org）重跑。原始連結照放。
S3 改了資料，重跑這支就好。
"""
import argparse
import json
import sys
from collections import Counter
from pathlib import Path

SHOW_ORG = False  # 機構名稱要不要寫進網站資料檔（D-35：預設不寫，等使用者決定）
REQ_TAGS = ("修課培養", "課外培養", "畢業後累積")  # 要求分類（S3 第二段，D-36）只能是這三種

ROOT = Path(__file__).resolve().parents[2]
DEFAULT_JSON = ROOT / "S3_careers" / "職涯案例.json"
COURSES_JS = ROOT / "S2_site" / "data" / "courses.js"
DEFAULT_OUT = ROOT / "S2_site" / "careers" / "data" / "cases.js"


def fail(msg):
    print("錯誤：" + msg, file=sys.stderr)
    sys.exit(1)


def load_js_object(path, var):
    text = Path(path).read_text(encoding="utf-8")
    start = text.index("window." + var + " = ") + len("window." + var + " = ")
    return json.loads(text[start: text.rindex("}") + 1])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--json", default=str(DEFAULT_JSON))
    ap.add_argument("--out", default=str(DEFAULT_OUT))
    ap.add_argument("--show-org", action="store_true", help="把機構名稱寫進資料檔")
    args = ap.parse_args()
    show_org = SHOW_ORG or args.show_org

    src = json.loads(Path(args.json).read_text(encoding="utf-8"))
    recipes = load_js_object(COURSES_JS, "COURSE_DATA").get("recipes", [])
    recipe_ids = {r["id"] for r in recipes}
    if not recipe_ids:
        fail("data/courses.js 裡沒有能力配方，請先跑 build_data.py")

    cases, seen = [], set()
    for c in src.get("案例", []):
        cid = c.get("編號")
        if not cid or cid in seen:
            fail(f"案例編號空白或重複：{cid}")
        seen.add(cid)
        abil = c.get("能力") or []
        if len(abil) < 2:
            fail(f"{cid} 只對到 {len(abil)} 項能力，至少要 2 項")
        for a in abil:
            if a.get("編號") not in recipe_ids:
                fail(f"{cid} 的能力編號 {a.get('編號')} 不在能力配方裡")
            if a.get("信心") not in ("高", "中", "低"):
                fail(f"{cid} 的 {a.get('編號')} 信心看不懂：{a.get('信心')}")
        if not c.get("原始連結") or not c.get("擷取日期"):
            fail(f"{cid} 沒有原始連結或擷取日期")
        if c.get("類型") not in ("職缺", "研究所"):
            fail(f"{cid} 的類型看不懂：{c.get('類型')}")
        # 要求分類（S3 第二段）：職缺和要求摘要逐條對應，值只有三種；研究所是空的。沒有這個欄位就當成空的
        summary = c.get("要求摘要") or []
        tags = c.get("要求分類") or []
        if tags:
            if len(tags) != len(summary):
                fail(f"{cid} 的要求分類 {len(tags)} 條，要求摘要 {len(summary)} 條，長度不一樣")
            for t in tags:
                if t not in REQ_TAGS:
                    fail(f"{cid} 的要求分類看不懂：{t}")
            if c["類型"] == "研究所":
                fail(f"{cid} 是研究所，要求分類應該是空的")
        # 英文欄（S3 第三段，_en）：有就帶進來，檢查不能是空的、條數要和中文一樣
        en_summary = c.get("要求摘要_en")
        if en_summary is not None and len(en_summary) != len(summary):
            fail(f"{cid} 的要求摘要_en {len(en_summary)} 條，要求摘要 {len(summary)} 條，長度不一樣")
        out = {
            "id": cid, "type": c["類型"], "name": c.get("名稱"),
            "nameEn": (c.get("名稱_en") or "").strip() or None, "placeEn": (c.get("地點_en") or "").strip() or None,
            "summaryEn": en_summary if en_summary else None,
            "outsideEn": [{"category": x.get("類別"), "detail": x.get("細節")} for x in (c.get("地圖外的要求_en") or [])] or None,
            "orgType": c.get("機構類型"), "place": c.get("地點"),
            "summary": summary, "summaryTags": tags,
            "abilities": [{"id": a["編號"], "basis": a.get("依據"), "basisEn": (a.get("依據_en") or "").strip() or None, "confidence": a["信心"]} for a in abil],
            "outside": [{"category": x.get("類別"), "detail": x.get("細節")} for x in (c.get("地圖外的要求") or [])],
            "url": c["原始連結"], "date": c["擷取日期"], "source": c.get("來源"), "status": c.get("狀態"),
        }
        if show_org:
            out["org"] = c.get("機構")
        cases.append(out)

    # 有英文欄時，每個案例的英文都要有值；空的就停下來列出是哪幾筆
    if any(c.get("nameEn") for c in cases):
        miss = []
        for c in cases:
            for k in ("nameEn", "placeEn", "summaryEn"):
                if not c.get(k):
                    miss.append(c["id"] + " " + k)
            if c.get("summaryEn") and not all(str(x).strip() for x in c["summaryEn"]):
                miss.append(c["id"] + " summaryEn（有空的一條）")
            miss += [c["id"] + " " + a["id"] + " basisEn" for a in c["abilities"] if a.get("basis") and not a.get("basisEn")]
        if miss:
            fail("這些案例沒有英文：" + "、".join(miss))

    # 地圖外的要求：每一類有幾個案例提到（職缺、研究所分開）
    count, jobs = Counter(), Counter()
    for c in cases:
        cats = {x["category"] for x in c["outside"] if x["category"]}
        for k in cats:
            count[k] += 1
            if c["type"] == "職缺":
                jobs[k] += 1
    outside = [{"category": k, "cases": n, "jobs": jobs[k]} for k, n in count.most_common()]

    data = {
        "generatedFrom": Path(args.json).name, "sourceDate": src.get("產生日期"),
        "showOrg": show_org, "cases": cases, "outside": outside,
    }
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text("// 這個檔案由 tools/build_careers.py 從 S3_careers/職涯案例.json 自動產生，請不要手改。\n"
                   "window.CAREER_DATA = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    n_job = sum(1 for c in cases if c["type"] == "職缺")
    print(f"完成：{len(cases)} 個案例（職缺 {n_job}、研究所 {len(cases) - n_job}），"
          f"機構名稱{'有' if show_org else '沒有'}寫進資料檔 → {out}")


if __name__ == "__main__":
    main()
