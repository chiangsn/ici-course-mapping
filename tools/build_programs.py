"""把 S5 的 Global Studies 學程比較（S5_programs/，只讀）轉成網站「同事參考」頁讀的資料檔 programs/data/programs.js。

用法（在專案根目錄）：
    python -I -X utf8 S2_site/tools/build_programs.py
    python -I -X utf8 S2_site/tools/build_programs.py --show-ici      （把「和 ICI 三軌的對照」也寫進資料檔）
    python -I -X utf8 S2_site/tools/build_programs.py --out 別的輸出.js   （測試用）

- 學程資料：`全球研究學程.xlsx`「學程」分頁（正本）。
- 比較文字：`比較.md` 第一、二節（第三節「和 ICI 三軌的對照」預設不寫進資料檔，D-42：放公開網站前要使用者決定；
  要顯示時把下面 SHOW_ICI 改成 True，或加 --show-ici 重跑）。
- 原文（`S5_programs/原文/`）不上網站，只放 S5 用自己的話整理的內容和出處網址。
S5 改了資料，重跑這支就好。
"""
import argparse
import html
import json
import re
import sys
from collections import Counter
from pathlib import Path

import openpyxl

SHOW_ICI = True  # 「和 ICI 三軌的對照」要不要寫進網站資料檔（D-42 預設不寫；使用者 2026-12-17 決定公開）

ROOT = Path(__file__).resolve().parents[2]
SRC_DIR = ROOT / "S5_programs"
DEFAULT_OUT = ROOT / "S2_site" / "programs" / "data" / "programs.js"
FIELDS = ["學位", "修業年限", "總學分", "共同核心", "研究方法要求", "語言要求", "專業方向分法", "方向清單", "每個方向要修多少",
          "實習", "海外或田野", "總結專題或論文", "職涯課程或輔導", "其他特色", "備註"]


def fail(msg):
    print("錯誤：" + msg, file=sys.stderr)
    sys.exit(1)


def read_programs(xlsx):
    wb = openpyxl.load_workbook(xlsx, read_only=True, data_only=True)
    if "學程" not in wb.sheetnames:
        fail("xlsx 裡找不到「學程」分頁")
    rows = list(wb["學程"].iter_rows(values_only=True))
    head = list(rows[0])
    out, seen = [], set()
    for r in rows[1:]:
        d = dict(zip(head, r))
        code = d.get("編號")
        if not code:
            continue
        if code in seen:
            fail(f"編號重複：{code}")
        seen.add(code)
        urls = [u.strip() for u in str(d.get("出處網址") or "").split("\n") if u.strip()]
        if not urls or not all(re.match(r"https?://", u) for u in urls):
            fail(f"{code} 的出處網址不是網址：{d.get('出處網址')!r}")
        if not d.get("擷取日期"):
            fail(f"{code} 沒有擷取日期")
        out.append({
            "id": code, "region": d.get("地區"), "school": d.get("學校"), "country": d.get("國家"),
            "name": d.get("學程名稱"), "year": d.get("依據的年度"), "date": str(d.get("擷取日期")),
            "source": d.get("來源"), "urls": urls,
            "fields": [[k, str(d.get(k)).strip()] for k in FIELDS if d.get(k) not in (None, "")],
        })
    return out


def split_sections(md):
    """比較.md 用「## 一、」「## 二、」「## 三、」分節。回傳 {編號: (標題, 內文)}。"""
    parts = re.split(r"^## ", md, flags=re.M)
    sec = {}
    for p in parts[1:]:
        title, _, body = p.partition("\n")
        key = title.strip()[:1]
        sec[key] = (title.strip(), body)
    return sec


def method_table(body1):
    """第一節的「分法」表：每列的分法名稱、學校數、學校（代號＋簡稱）。回傳 (分法清單, {代號: 簡稱}, {代號: 分法})。"""
    methods, alias, of = [], {}, {}
    for line in body1.splitlines():
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) < 4 or not line.strip().startswith("|") or cells[0] in ("分法",) or set(cells[0]) <= set("-: "):
            continue
        name = re.sub(r"\*\*(.+?)\*\*", r"\1", cells[0])
        codes = re.findall(r"\b([NUEAP]\d{2})\s+([^、（(]+?)(?=（|\(|、|$)", cells[2])
        if not codes:
            continue
        methods.append({"name": name, "count": int(re.sub(r"\D", "", cells[1]) or 0), "how": cells[3]})
        for c, short in codes:
            alias[c] = short.strip()
            of[c] = name
        if int(re.sub(r"\D", "", cells[1]) or 0) != len(codes):
            fail(f"比較.md 分法「{name}」寫 {cells[1]} 校，但列了 {len(codes)} 個代號")
    return methods, alias, of


def md_to_html(md, link):
    """很簡單的 Markdown → HTML（表格、清單、### 標題、粗體）；文字裡的學校名換成連到下面卡片的連結。"""
    out, para, lst, tbl = [], [], [], []

    def inline(t):
        t = html.escape(t, quote=False)
        t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
        return link(t)

    def flush():
        nonlocal para, lst, tbl
        if para:
            out.append("<p>" + inline(" ".join(para)) + "</p>")
        if lst:
            out.append("<ul>" + "".join("<li>" + inline(x) + "</li>" for x in lst) + "</ul>")
        if tbl:
            rows = [[c.strip() for c in r.strip().strip("|").split("|")] for r in tbl if not re.match(r"^\|?[\s:|-]+\|?$", r.strip())]
            h = "<div class='tbl-wrap'><table><thead><tr>" + "".join("<th>" + inline(c) + "</th>" for c in rows[0]) + "</tr></thead><tbody>"
            h += "".join("<tr>" + "".join("<td>" + inline(c) + "</td>" for c in r) + "</tr>" for r in rows[1:])
            out.append(h + "</tbody></table></div>")
        para, lst, tbl = [], [], []

    for line in md.splitlines():
        s = line.rstrip()
        if not s.strip() or s.strip() == "---":
            flush()
        elif s.startswith("### "):
            flush()
            out.append("<h3>" + inline(s[4:]) + "</h3>")
        elif s.lstrip().startswith("|"):
            if para or lst:
                flush()
            tbl.append(s)
        elif re.match(r"^\s*[-*] ", s):
            if para or tbl:
                flush()
            lst.append(re.sub(r"^\s*[-*] ", "", s))
        else:
            if lst or tbl:
                flush()
            para.append(s.strip())
    flush()
    return "\n".join(out)


def make_linker(alias):
    """學校簡稱（或「代號 簡稱」）→ 連到卡片 #prog-代號。英文簡稱前後不能接英文字母（避免 Essex 對到 Sussex 之類）。"""
    keys = sorted(set(list(alias.items())), key=lambda kv: -len(kv[1]))
    pats = []
    for code, short in keys:
        esc = re.escape(html.escape(short, quote=False))
        guard_l = r"(?<![A-Za-z])" if re.match(r"[A-Za-z]", short) else ""
        guard_r = r"(?![A-Za-z])" if re.search(r"[A-Za-z]$", short) else ""
        pats.append((code, re.compile(r"(?:" + code + r"\s+)?" + guard_l + esc + guard_r)))
    big = re.compile("|".join("(?P<c" + code + ">" + p.pattern + ")" for code, p in pats))

    def link(text):
        # 只換標籤外面的文字
        parts = re.split(r"(<[^>]+>)", text)
        for i, part in enumerate(parts):
            if part.startswith("<"):
                continue
            parts[i] = big.sub(lambda m: "<a class='prog-link' href='#prog-" + m.lastgroup[1:] + "' data-prog='" + m.lastgroup[1:] + "'>" + m.group(0) + "</a>", part)
        return "".join(parts)
    return link


PENDING_METHOD = "比較摘要還沒分類"
EXTRA_COL = "資料／AI 專攻"
EXTRA_VALUES = {"正式方向": 2, "有課程群組": 1, "沒有": 0}


def read_issues(path, programs, viz):
    """S5 的議題編碼（第二十二段，D-46）：31 所在 7 個議題的分數（0／1／2）、對應分析座標、跟 ICI 最像的 3 所。"""
    if not path.exists():
        return None
    src = json.loads(path.read_text(encoding="utf-8"))
    meta = src.get("meta", {})
    topics = []
    for t in src.get("議題", []):
        if not all(isinstance(t.get(k), (int, float)) for k in ("地圖x", "地圖y")):
            fail(f"議題 {t.get('代號')} 的座標沒有值")
        topics.append({"id": t["代號"], "name": t["類別"], "x": t["地圖x"], "y": t["地圖y"]})
    if len(topics) < 3 or len({t["id"] for t in topics}) != len(topics):
        fail(f"議題的數量或代號不對：{[t['id'] for t in topics]}")   # 第二十三段：議題數跟著資料（S5 第七段變 8 類）
    tids = [t["id"] for t in topics]
    excluded = set(meta.get("不在地圖上的學校（分數全 0）") or [])
    schools, seen = [], set()
    for it in src.get("學校", []):
        code = it.get("編號")
        if code in seen:
            fail(f"議題編碼的編號重複：{code}")
        seen.add(code)
        sc = it.get("分數") or {}
        if sorted(sc) != sorted(tids) or any(sc[k] not in (0, 1, 2) for k in tids):
            fail(f"{code} 的議題分數不對（要 {len(tids)} 類、只能 0／1／2）：{sc}")
        allzero = not any(sc.values())
        if allzero != (code in excluded):
            fail(f"{code} 分數{'全 0 卻沒有' if allzero else '不是全 0 卻'}列在「不在地圖上的學校」")
        x, y = it.get("地圖x"), it.get("地圖y")
        if not allzero and not (isinstance(x, (int, float)) and isinstance(y, (int, float))):
            fail(f"{code} 的地圖座標沒有值")
        schools.append({"id": code, "home": bool(it.get("是本院")), "region": it.get("地區"), "school": it.get("學校"),
                        "name": it.get("學程名稱"), "scores": sc, "basis": it.get("依據") or {}, "x": x, "y": y,
                        "onMap": not allzero, "source": it.get("來源"), "sim": it.get("和ICI相似度")})
    codes = {p["id"] for p in programs} | ({viz["home"]["id"]} if viz and viz.get("home") else set())
    if seen != codes:
        fail("議題編碼的學校和學程資料對不上：少了 " + "、".join(sorted(codes - seen)) + "；多了 " + "、".join(sorted(seen - codes)))
    if sum(1 for s_ in schools if s_["home"]) != 1:
        fail("議題編碼裡「是本院」的應該剛好一筆")
    similar = [x["編號"] for x in src.get("ICI最像的3所", [])]
    if not similar or any(c not in seen for c in similar):
        fail(f"「ICI最像的3所」看不懂：{similar}")
    # 矩陣的「資料／AI 專攻」要和議題 T7 一致
    if viz and EXTRA_COL in viz["columns"]:
        vcell = {p["id"]: p["viz"]["cells"][EXTRA_COL]["v"] for p in programs}
        if viz.get("home"):
            vcell[viz["home"]["id"]] = viz["home"]["viz"]["cells"][EXTRA_COL]["v"]
        for s_ in schools:
            if EXTRA_VALUES[vcell[s_["id"]]] != s_["scores"]["T7"]:
                fail(f"{s_['id']} 的「{EXTRA_COL}」和議題 T7 分數對不上")
    return {"topics": topics, "schools": schools, "explained": meta.get("兩軸解釋比例"), "excluded": sorted(excluded),
            "similar": similar, "note": meta.get("說明"), "date": meta.get("建立日期")}


def read_viz(path, programs):
    """S5 的視覺化編碼（第二十段，D-43）：每個學程 7 格分類＋x（方向結構化 0–3）、y（職涯連結 0–4）。"""
    if not path.exists():
        return None
    src = json.loads(path.read_text(encoding="utf-8"))
    meta, items = src.get("meta", {}), src.get("學程", [])
    cols = list(meta.get("欄位", {}).keys())
    if len(cols) != 7:
        fail(f"視覺化編碼的欄位應該是 7 個，現在是 {len(cols)} 個")
    values = dict(meta["欄位"])
    # 第二十二段（D-46）：矩陣最後加一欄「資料／AI 專攻」（S5 直接用議題編碼 T7：2 正式方向、1 有課程群組、0 沒有）
    if any(EXTRA_COL in ((it.get("分類") or {})) for it in items):
        cols.append(EXTRA_COL)
        values[EXTRA_COL] = list(EXTRA_VALUES)
    ycols = meta.get("y計算欄", [])
    # 第二十五段：A 圖橫軸和「選方向」顯示用的文字（S5 第八段之二）；只換畫面上的字，資料值照舊
    for k in ("x軸標題", "x刻度短名", "x刻度定義", "選方向顯示名稱", "A圖圖說"):
        if not meta.get(k):
            fail(f"視覺化編碼的 meta 少了「{k}」")
    for k in ("x刻度短名", "x刻度定義"):
        if sorted(meta[k]) != ["0", "1", "2", "3"] or not all(meta[k][i] for i in "0123"):
            fail(f"視覺化編碼 meta 的「{k}」要剛好有 0–3：{list(meta[k])}")
    used_dir = {(it.get("分類") or {}).get("選方向", {}).get("值") for it in items}
    if used_dir - set(meta["選方向顯示名稱"]):
        fail("「選方向顯示名稱」少了：" + "、".join(sorted(str(v) for v in used_dir - set(meta["選方向顯示名稱"]))))
    by, home = {}, []
    for it in items:
        code = it.get("編號")
        if code in by:
            fail(f"視覺化編碼的編號重複：{code}")
        x, y = it.get("x"), it.get("y")
        if not isinstance(x, int) or not 0 <= x <= 3:
            fail(f"{code} 的 x 不在 0–3：{x!r}")
        if not isinstance(y, int) or not 0 <= y <= 4:
            fail(f"{code} 的 y 不在 0–4：{y!r}")
        cells = {}
        for c in cols:
            cell = (it.get("分類") or {}).get(c)
            if not cell or cell.get("值") not in values[c]:
                fail(f"{code} 的「{c}」值看不懂：{cell and cell.get('值')!r}")
            if c == EXTRA_COL and EXTRA_VALUES.get(cell["值"]) != cell.get("分數"):
                fail(f"{code} 的「{c}」值和分數對不上：{cell['值']} / {cell.get('分數')!r}")
            cells[c] = {"v": cell["值"], "basis": cell.get("依據") or ""}
        if ycols and y != sum(1 for c in ycols if cells[c]["v"] == "必修"):
            fail(f"{code} 的 y={y}，但 {'、'.join(ycols)} 裡必修的有 {sum(1 for c in ycols if cells[c]['v'] == '必修')} 格")
        v = {"x": x, "y": y, "xNote": it.get("x說明"), "hard": it.get("難分類說明"), "cells": cells, "source": it.get("來源")}
        if it.get("是本院"):
            # 本院（ICI，第二十一段，D-44）：沒有學程卡，畫在兩張圖裡
            home.append({"id": code, "school": it.get("學校"), "name": it.get("學程名稱"), "region": it.get("地區"), "short": "ICI", "home": True, "viz": v})
            continue
        by[code] = v
    if len(home) > 1:
        fail(f"視覺化編碼裡「是本院」的有 {len(home)} 筆，應該剛好一筆")
    codes = {p["id"] for p in programs}
    if set(by) != codes:
        fail("視覺化編碼的學程和 xlsx 對不上：少了 " + "、".join(sorted(codes - set(by))) + "；多了 " + "、".join(sorted(set(by) - codes)))
    for p in programs:
        p["viz"] = by[p["id"]]
    return {"columns": cols, "values": values, "xTicks": meta.get("x刻度", {}),
            "xTitle": meta["x軸標題"], "xShort": meta["x刻度短名"], "xDef": meta["x刻度定義"], "dirNames": meta["選方向顯示名稱"], "caption": meta["A圖圖說"], "yColumns": ycols,
            "note": meta.get("說明"), "date": meta.get("建立日期"), "home": home[0] if home else None}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=str(DEFAULT_OUT))
    ap.add_argument("--show-ici", action="store_true", help="把「和 ICI 三軌的對照」寫進資料檔")
    args = ap.parse_args()
    show_ici = SHOW_ICI or args.show_ici

    programs = read_programs(SRC_DIR / "全球研究學程.xlsx")
    md = (SRC_DIR / "比較.md").read_text(encoding="utf-8")
    sec = split_sections(md)
    for k in ("一", "二"):
        if k not in sec:
            fail(f"比較.md 找不到第{k}節")
    methods, alias, method_of = method_table(sec["一"][1])
    codes = {p["id"] for p in programs}
    if set(alias) - codes:
        fail("比較.md 分法表有 xlsx 沒有的學校：" + "、".join(sorted(set(alias) - codes)))
    # 第二十三段：xlsx 有、但比較.md 分法表還沒列的學程（例如 S5 第七段新加的 ASU 兩個）先不擋：
    # 簡稱用「學校縮寫＋學程名」，分法歸「比較摘要還沒分類」；S5 補上分法表後重跑就會換成正式的。
    missing = sorted(codes - set(alias))
    if missing:
        print("注意：比較.md 分法表還沒列 " + "、".join(missing) + "，先用暫時的簡稱、歸「" + PENDING_METHOD + "」")
        for p in programs:
            if p["id"] in missing:
                abbr = "".join(ch for ch in p["school"] if ch.isupper()) or p["school"]
                alias[p["id"]] = abbr + " " + re.split(r"[（(]", p["name"])[0].strip()
                method_of[p["id"]] = PENDING_METHOD
        methods.append({"name": PENDING_METHOD, "count": len(missing), "how": "S5 的比較.md 還沒把這些學程放進分法表"})
    link = make_linker({k: v for k, v in alias.items() if k not in missing})
    for p in programs:
        p["short"] = alias[p["id"]]
        p["method"] = method_of[p["id"]]
    summary = [{"title": sec[k][0], "html": md_to_html(sec[k][1], link)} for k in ("一", "二")]
    viz = read_viz(SRC_DIR / "視覺化編碼.json", programs)
    issues = read_issues(SRC_DIR / "議題編碼.json", programs, viz)
    data = {
        "sourceDate": max(p["date"] for p in programs),
        "regions": [r for r, _ in Counter(p["region"] for p in programs).most_common()],
        "methods": methods, "programs": programs, "summary": summary, "showIci": show_ici, "viz": viz, "issues": issues,
    }
    if show_ici:
        if "三" not in sec:
            fail("比較.md 找不到第三節（和 ICI 三軌的對照）")
        data["ici"] = {"title": sec["三"][0], "html": md_to_html(sec["三"][1], link)}

    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text("// 這個檔案由 tools/build_programs.py 從 S5_programs/ 自動產生，請不要手改。\n"
                   "window.PROGRAM_DATA = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    print(f"完成：{len(programs)} 個學程、{len(methods)} 種分法、視覺化編碼{'有' if viz else '沒有'}（矩陣 {len(viz['columns']) if viz else 0} 欄）、議題編碼{'有 ' + str(len(issues['schools'])) + ' 所' if issues else '沒有'}，「和 ICI 三軌的對照」{'有' if show_ici else '沒有'}寫進資料檔 → {out}")


if __name__ == "__main__":
    main()
