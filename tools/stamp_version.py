"""在 index.html 的 .js、.css 網址後面加上版本號（?v=時間），
讓瀏覽器在網站更新後一定抓新檔案，不會用舊的暫存。每次推上 GitHub 前執行一次。

用法（在專案根目錄）：python -I -X utf8 S2_site/tools/stamp_version.py
"""
import re
from datetime import datetime
from pathlib import Path

page = Path(__file__).resolve().parents[1] / "index.html"
v = datetime.now().strftime("%Y%m%d%H%M%S")
text = page.read_text(encoding="utf-8")
new, n = re.subn(r'((?:src|href)="(?!https?:)[^"?]+\.(?:js|css))(?:\?v=\d+)?"', r'\1?v=' + v + '"', text)
page.write_text(new, encoding="utf-8")
print(f"版本 {v}：更新了 {n} 個網址")
