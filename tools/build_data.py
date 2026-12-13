"""把 S1 的課程資料表（xlsx，正本）轉成網站讀的資料檔 data/courses.js。

用法（在專案根目錄執行）：
    python -I -X utf8 S2_site/tools/build_data.py
    python -I -X utf8 S2_site/tools/build_data.py --xlsx 別的檔.xlsx --out 別的輸出.js   （測試用）

xlsx 只讀，不會被改。輸出是 .js 而不是 .json，是為了讓使用者直接雙擊 index.html
（不用開伺服器）也讀得到資料。
"""
import argparse
import json
import sys
from datetime import datetime
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parents[2]
DEFAULT_XLSX = ROOT / "S1_data" / "課程資料表.xlsx"
DEFAULT_OUT = ROOT / "S2_site" / "data" / "courses.js"

TRACKS = ["SS", "GG", "DA"]
CONFIRMED = "使用者確認"

# 門檻數字。對照「規則」分頁 R06、R14、R17；下面 check_rules() 會比對規則分頁的「數字」欄，
# 規則分頁的數字改了而這裡沒跟著改，轉換會停下來提醒。
TRACK_RULE = {"群A": 6, "群B": 9}  # R06
PROGRAMS = [
    {
        "id": "AI",
        "name": "AI 創新應用全英語微學程",
        "column": "AI微學程分類",
        "rule": "R14",
        "parts": [["基礎", 3], ["進階", 6], ["應用", 3]],
        "rule_number": "3＋6＋3＝12",
    },
    {
        "id": "SUS",
        "name": "全球治理下的永續轉型全英語微學程",
        "column": "永續微學程分類",
        "rule": "R17",
        "parts": [["基礎", 3], ["核心", 3], ["進階", 6]],
        "rule_number": "3＋3＋6＝12",
    },
]
# 要在網站上顯示成提醒文字的規則：規則分頁「網站怎麼用」欄寫「提醒文字」的，加上 R18（交接檔要求）
EXTRA_REMINDERS = {"R18"}


def fail(msg):
    print("錯誤：" + msg, file=sys.stderr)
    sys.exit(1)


def split_list(value):
    if value is None:
        return []
    return [p.strip() for p in str(value).replace(",", "、").replace("，", "、").split("、") if p.strip()]


def read_sheet(wb, name):
    if name not in wb.sheetnames:
        fail(f"xlsx 裡找不到「{name}」分頁")
    rows = list(wb[name].iter_rows(values_only=True))
    header = [h for h in rows[0]]
    return [dict(zip(header, r)) for r in rows[1:] if any(v is not None for v in r)]


def build_courses(rows):
    courses = []
    seen = set()
    for r in rows:
        code = r.get("編號")
        if not code:
            fail(f"有一列沒有編號：{r.get('中文課名')}")
        if code in seen:
            fail(f"編號重複：{code}")
        seen.add(code)
        credits = r.get("學分")
        if not isinstance(credits, (int, float)):
            fail(f"{code} 的學分不是數字：{credits!r}")
        tracks = split_list(r.get("軌別"))
        foundation = split_list(r.get("第一層連結（共同基礎）"))  # R20：只顯示連結，不算學分
        for t in tracks + foundation:
            if t not in TRACKS:
                fail(f"{code} 的軌別看不懂：{t}")
        cat = r.get("學士班類別") or ""
        programs = {}
        for p in PROGRAMS:
            v = r.get(p["column"])
            if v and v != "不屬於":
                valid = [part for part, _ in p["parts"]]
                if v not in valid:
                    fail(f"{code} 的{p['column']}看不懂：{v}")
                programs[p["id"]] = v
        courses.append({
            "code": code,
            "name": r.get("中文課名"),
            "nameEn": r.get("英文課名"),
            "credits": credits,
            "category": cat,
            "tracks": tracks,
            "foundation": foundation,
            "prereqs": split_list(r.get("先修課編號")),
            "prereqText": r.get("擋修（先修）條件"),
            "programs": programs,
            "unit": r.get("開課單位"),
            "level": r.get("學制／年級限制"),
            "suggestedTerm": r.get("建議修課學期（學士班表）"),
            "source": r.get("出處"),
            "status": r.get("狀態"),
        })
    codes = {c["code"] for c in courses}
    for c in courses:
        for p in c["prereqs"]:
            if p not in codes:
                fail(f"{c['code']} 的先修課編號 {p} 在課程分頁找不到")
        if c["category"] in ("群A", "群B") and not c["tracks"]:
            fail(f"{c['code']} 是{c['category']}但沒有軌別")
    return courses


def read_competencies(wb, courses):
    """第三層能力：每門課五種永續能力的等級（主要／部分／空白），來源欄照抄（目前是「Claude 起草」）。"""
    name = "第三層能力"
    if name not in wb.sheetnames:
        return []
    rows = read_sheet(wb, name)
    header = list(rows[0].keys()) if rows else []
    comps = []
    for h in header:
        short = str(h).split(" ")[0]
        if short + "理由" in header:
            comps.append({"column": h, "name": short, "full": h})
    by_code = {c["code"]: c for c in courses}
    seen = set()
    for r in rows:
        code = r.get("編號")
        if code not in by_code:
            fail(f"第三層能力分頁的編號 {code} 在課程分頁找不到")
        seen.add(code)
        levels, reasons = {}, {}
        for cp in comps:
            v = r.get(cp["column"])
            if v in (None, ""):
                continue
            if v not in ("主要", "部分"):
                fail(f"{code} 的{cp['name']}等級看不懂：{v}")
            levels[cp["name"]] = v
            reasons[cp["name"]] = r.get(cp["name"] + "理由")
        by_code[code]["comp"] = levels
        by_code[code]["compReason"] = reasons
        by_code[code]["compSource"] = r.get("來源")
        by_code[code]["compConfidence"] = r.get("信心")
        by_code[code]["syllabus"] = r.get("依據（教學大綱）")
    missing = [c["code"] for c in courses if c["code"] not in seen]
    if missing:
        fail("這些課在第三層能力分頁沒有資料：" + "、".join(missing))
    return [{"name": c["name"], "full": c["full"]} for c in comps]


def en_val(r, col):
    v = r.get(col)
    return str(v).strip() if v is not None and str(v).strip() else None


def need_english(missing, what):
    """英文欄有空的：停下來列出是哪幾筆（第十七段，交接檔第八段 3）。"""
    if missing:
        fail(what + "沒有英文，共 " + str(len(missing)) + " 筆：" + "、".join(missing[:30]) + ("…" if len(missing) > 30 else ""))


def read_recipes(wb, courses):
    """能力配方（Claude 起草）：「能力配方」一列一項，「配方材料」一列一門候選課。"""
    if "能力配方" not in wb.sheetnames:
        return []
    codes = {c["code"] for c in courses}
    recipes, by_id = [], {}
    for r in read_sheet(wb, "能力配方"):
        rid = r.get("編號")
        if not rid:
            continue
        # 短名稱（S1 第三段加的欄，≤8 字）：有就當卡片標題，沒有就用原本的能力名稱
        rec = {"id": rid, "name": r.get("能力名稱"), "shortName": (r.get("短名稱") or "").strip() or None,
               "desc": r.get("一句話說明（修完能做什麼）"),
               # 英文欄（S1 第 9 段）：欄名是「原欄名（英文）」
               "nameEn": en_val(r, "能力名稱（英文）"), "shortNameEn": en_val(r, "短名稱（英文）"),
               "descEn": en_val(r, "一句話說明（修完能做什麼）（英文）"),
               "tracks": r.get("跨哪幾軌"), "rule": r.get("怎麼算修完"),
               "source": r.get("來源"), "status": r.get("狀態"), "classes": []}
        recipes.append(rec); by_id[rid] = rec
    for r in read_sheet(wb, "配方材料"):
        rid = r.get("配方編號")
        if not rid:
            continue
        if rid not in by_id:
            fail(f"配方材料的配方編號 {rid} 在能力配方分頁找不到")
        code = r.get("課程編號")
        if code not in codes:
            fail(f"配方材料 {rid} 的課程編號 {code} 在課程分頁找不到")
        need = r.get("這類要修幾門")
        if not isinstance(need, int) or isinstance(need, bool) or need < 1:
            fail(f"配方材料 {rid}「{r.get('材料類')}」的要修幾門不是正整數：{need!r}")
        rec = by_id[rid]
        cls = next((c for c in rec["classes"] if c["name"] == r.get("材料類")), None)
        if cls is None:
            cls = {"name": r.get("材料類"), "shortName": (r.get("類別短名") or "").strip() or None,
                   "desc": r.get("這類提供什麼"), "need": need, "items": [],
                   "nameEn": en_val(r, "材料類（英文）"), "shortNameEn": en_val(r, "類別短名（英文）"), "descEn": en_val(r, "這類提供什麼（英文）")}
            rec["classes"].append(cls)
        elif cls["need"] != need:
            fail(f"配方 {rid}「{cls['name']}」每列寫的要修幾門不一樣：{cls['need']} 和 {need}")
        cls["items"].append({"code": code, "reason": r.get("理由"), "shortReason": (r.get("短理由") or "").strip() or None,
                             "reasonEn": en_val(r, "理由（英文）"), "shortReasonEn": en_val(r, "短理由（英文）"),
                             "confidence": r.get("信心"),
                             "syllabus": r.get("依據（教學大綱）"), "source": r.get("來源")})
    # 英文欄都要有值（表格有英文欄時才檢查；舊版表格沒有英文欄照常轉換）
    if any(rec["nameEn"] for rec in recipes):
        need_english([rec["id"] + " " + k for rec in recipes for k in ("nameEn", "shortNameEn", "descEn") if not rec[k]], "能力配方")
        need_english([rec["id"] + "「" + c["name"] + "」" + k for rec in recipes for c in rec["classes"] for k in ("nameEn", "shortNameEn") if not c[k]], "配方類別")
        need_english([rec["id"] + " " + it["code"] + " " + k for rec in recipes for c in rec["classes"] for it in c["items"]
                      for k in ("reasonEn", "shortReasonEn") if it.get(k.replace("En", "")) and not it[k]], "候選課理由")
    for rec in recipes:
        if len(rec["classes"]) < 2:
            fail(f"配方 {rec['id']} 只有 {len(rec['classes'])} 類，至少要 2 類")
        for cls in rec["classes"]:
            if len(cls["items"]) < cls["need"]:
                fail(f"配方 {rec['id']}「{cls['name']}」候選課 {len(cls['items'])} 門，比要修的 {cls['need']} 門少")
    return recipes


def check_rules(rules):
    by_id = {r.get("編號"): r for r in rules}
    r06 = str((by_id.get("R06") or {}).get("數字") or "")
    expected = f"群A {TRACK_RULE['群A']}；群B {TRACK_RULE['群B']}"
    if r06 != expected:
        fail(f"規則 R06 的數字是「{r06}」，程式裡是「{expected}」。請更新 build_data.py 的 TRACK_RULE")
    for p in PROGRAMS:
        got = str((by_id.get(p["rule"]) or {}).get("數字") or "")
        if got != p["rule_number"]:
            fail(f"規則 {p['rule']} 的數字是「{got}」，程式裡是「{p['rule_number']}」。請更新 build_data.py 的 PROGRAMS")


def build_reminders(rules):
    out = []
    for r in rules:
        use = r.get("網站怎麼用") or ""
        if "提醒文字" in use or r.get("編號") in EXTRA_REMINDERS:
            out.append({"id": r.get("編號"), "level": r.get("層級"), "text": r.get("規則"),
                        "textEn": en_val(r, "規則（英文）"),  # S1 加的英文欄（2026-12-13）
                        "source": r.get("出處"), "status": r.get("狀態")})
    # 規則分頁有英文欄時，網站顯示的每條提醒都要有英文
    if rules and "規則（英文）" in rules[0]:
        need_english([x["id"] for x in out if not x["textEn"]], "提醒")
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--xlsx", default=str(DEFAULT_XLSX))
    ap.add_argument("--out", default=str(DEFAULT_OUT))
    args = ap.parse_args()

    xlsx = Path(args.xlsx)
    wb = openpyxl.load_workbook(xlsx, read_only=True, data_only=True)
    courses = build_courses(read_sheet(wb, "課程"))
    if any(c.get("nameEn") for c in courses):
        need_english([c["code"] + " " + str(c["name"]) for c in courses if not c.get("nameEn")], "課名")
    competencies = read_competencies(wb, courses)
    recipes = read_recipes(wb, courses)
    rules = read_sheet(wb, "規則")
    check_rules(rules)

    unconfirmed = sum(1 for c in courses if c["status"] != CONFIRMED)
    data = {
        "builtAt": datetime.now().strftime("%Y-%m-%d %H:%M"),
        "sourceFile": xlsx.name,
        "trackRule": TRACK_RULE,
        "tracks": TRACKS,
        "programs": [{"id": p["id"], "name": p["name"], "parts": p["parts"], "rule": p["rule"]} for p in PROGRAMS],
        "unconfirmedCount": unconfirmed,
        "competencies": competencies,
        "recipes": recipes,
        "courses": courses,
        "reminders": build_reminders(rules),
    }
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    text = ("// 這個檔案由 tools/build_data.py 從課程資料表.xlsx 自動產生，請不要手改。\n"
            "window.COURSE_DATA = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n")
    out.write_text(text, encoding="utf-8")
    print(f"完成：{len(courses)} 門課、{len(recipes)} 項配方、{len(data['reminders'])} 條提醒，"
          f"尚未確認 {unconfirmed} 門 → {out}")


if __name__ == "__main__":
    main()
