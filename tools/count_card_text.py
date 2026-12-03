"""算主頁每張能力卡（收合時）的字數，不含課名。用法（在專案根目錄）：
    python -I -X utf8 S2_site/tools/count_card_text.py 存好的DOM.html
DOM 用無頭 Chrome 的 --dump-dom 存下來（看 REPORT 第九段）。
只算「能力」那一區的卡（#recipeCards）裡看得到的字：去掉課程按鈕（.chip）、hidden 的元素、
收合的 <details> 裡面（只算它的 <summary>），以及空白。
"""
import re
import sys
from html.parser import HTMLParser


class Cards(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_recipes = 0
        self.depth = 0
        self.card_depth = None
        self.skip_depth = None
        self.closed = []  # 收合的 <details> 的深度
        self.summary_depth = None
        self.cards = []
        self.buf = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        cls = (a.get("class") or "").split()
        if tag in ("br", "input", "img", "meta", "link"):
            return
        self.depth += 1
        if a.get("id") == "recipeCards":
            self.in_recipes = self.depth
        if self.in_recipes and self.card_depth is None and "rcard" in cls:
            self.card_depth = self.depth
            self.buf = []
        if self.card_depth is not None and self.skip_depth is None and ("chip" in cls or a.get("hidden") is not None):
            self.skip_depth = self.depth
        if tag == "details" and "open" not in a:
            self.closed.append(self.depth)
        if tag == "summary" and self.closed and self.summary_depth is None:
            self.summary_depth = self.depth

    def handle_endtag(self, tag):
        if tag in ("br", "input", "img", "meta", "link"):
            return
        if self.summary_depth == self.depth:
            self.summary_depth = None
        if self.closed and self.closed[-1] == self.depth:
            self.closed.pop()
        if self.skip_depth == self.depth:
            self.skip_depth = None
        if self.card_depth == self.depth:
            self.cards.append("".join(self.buf))
            self.card_depth = None
        if self.in_recipes == self.depth:
            self.in_recipes = 0
        self.depth -= 1

    def handle_data(self, data):
        hidden_in_details = self.closed and self.summary_depth is None
        if self.card_depth is not None and self.skip_depth is None and not hidden_in_details:
            self.buf.append(data)


p = Cards()
p.feed(open(sys.argv[1], encoding="utf-8").read())
counts = [len(re.sub(r"\s+", "", t)) for t in p.cards]
print(f"{len(counts)} 張卡；每張字數（不含課名）：{counts}")
if counts:
    print(f"平均 {sum(counts) / len(counts):.0f} 字，最多 {max(counts)} 字，合計 {sum(counts)} 字")
