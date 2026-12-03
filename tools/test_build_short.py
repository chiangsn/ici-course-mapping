"""測試資料轉換：xlsx「沒有」短名稱／類別短名／短理由欄時照常轉換、退回原本欄位；「有」時讀進來。
不動正本 xlsx：複製一份到暫存資料夾改。用法（在專案根目錄）：
    python -I -X utf8 S2_site/tools/test_build_short.py
"""
import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parents[2]
XLSX = ROOT / "S1_data" / "課程資料表.xlsx"
BUILD = ROOT / "S2_site" / "tools" / "build_data.py"
ok = True


def run(xlsx, out):
    subprocess.run([sys.executable, "-I", "-X", "utf8", str(BUILD), "--xlsx", str(xlsx), "--out", str(out)], check=True, capture_output=True)
    text = out.read_text(encoding="utf-8")
    return json.loads(text[text.index("{"): text.rindex("}") + 1])


def check(label, cond):
    global ok
    print(("  ✔ " if cond else "  ✘ ") + label)
    ok = ok and cond


def drop_cols(ws, names):
    head = [c.value for c in ws[1]]
    for name in names:
        if name in head:
            ws.delete_cols(head.index(name) + 1)
            head = [c.value for c in ws[1]]


def add_col(ws, name, fn):
    col = ws.max_column + 1
    ws.cell(row=1, column=col, value=name)
    head = [c.value for c in ws[1]]
    for r in range(2, ws.max_row + 1):
        row = {head[i]: ws.cell(row=r, column=i + 1).value for i in range(len(head))}
        if row.get(head[0]):
            ws.cell(row=r, column=col, value=fn(row))


with tempfile.TemporaryDirectory() as d:
    d = Path(d)
    # 1. 沒有短欄位
    a = d / "no_short.xlsx"
    shutil.copy(XLSX, a)
    wb = openpyxl.load_workbook(a)
    drop_cols(wb["能力配方"], ["短名稱"])
    drop_cols(wb["配方材料"], ["類別短名", "短理由"])
    wb.save(a)
    data = run(a, d / "a.js")
    print("沒有短欄位")
    check("轉換成功，12 項配方", len(data["recipes"]) == 12)
    check("短名稱、類別短名、短理由都是空的", all(r["shortName"] is None and all(c["shortName"] is None and all(it["shortReason"] is None for it in c["items"]) for c in r["classes"]) for r in data["recipes"]))
    # 2. 有短欄位
    b = d / "short.xlsx"
    shutil.copy(a, b)
    wb = openpyxl.load_workbook(b)
    add_col(wb["能力配方"], "短名稱", lambda r: "短" + r["編號"])
    add_col(wb["配方材料"], "類別短名", lambda r: str(r["材料類"])[:4])
    add_col(wb["配方材料"], "短理由", lambda r: "做" + r["課程編號"])
    wb.save(b)
    data = run(b, d / "b.js")
    print("有短欄位")
    check("短名稱讀進來", all(r["shortName"] == "短" + r["id"] for r in data["recipes"]))
    check("類別短名讀進來（前後空白會去掉）", all(c["shortName"] == c["name"][:4].strip() for r in data["recipes"] for c in r["classes"]))
    check("短理由讀進來，長理由還在", all(it["shortReason"] == "做" + it["code"] and it["reason"] for r in data["recipes"] for c in r["classes"] for it in c["items"]))

print("結果：" + ("全部通過" if ok else "有失敗"))
sys.exit(0 if ok else 1)
