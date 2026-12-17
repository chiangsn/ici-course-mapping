"""在 index.html（主頁）、maps/index.html（參考版：樹狀圖、浮動地圖）、careers/index.html（職涯頁）的 .js、.css 網址後面加上版本號（?v=時間），
讓瀏覽器在網站更新後一定抓新檔案，不會用舊的暫存。每次推上 GitHub 前執行一次。

用法（在專案根目錄）：python -I -X utf8 S2_site/tools/stamp_version.py
"""
import re
from datetime import datetime
from pathlib import Path

site = Path(__file__).resolve().parents[1]
v = datetime.now().strftime("%Y%m%d%H%M%S")
total = 0
for page in [site / "index.html", site / "maps" / "index.html", site / "careers" / "index.html", site / "programs" / "index.html"]:
    if not page.exists():
        continue
    text = page.read_text(encoding="utf-8")
    new, n = re.subn(r'((?:src|href)="(?!https?:)[^"?]+\.(?:js|css))(?:\?v=\d+)?"', r'\1?v=' + v + '"', text)
    page.write_text(new, encoding="utf-8")
    total += n
print(f"版本 {v}：更新了 {total} 個網址")
