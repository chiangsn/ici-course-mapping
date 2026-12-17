// 學程比較頁的兩張圖（第二十段，D-43）：A 二軸定位圖、B 特色矩陣。資料來自 S5 的視覺化編碼（Claude 起草）。
(function (root) {
  var NS = "http://www.w3.org/2000/svg";
  var REGION_COLOR = { "北美": "#2b6cb0", "英國": "#805ad5", "歐洲": "#dd6b20", "亞洲": "#2f855a", "澳紐": "#b7791f" };
  var X_TICKS = ["0 不分方向", "1 分組不要求", "2 選一個方向", "3 要選兩種"];
  // 格子的樣式：一定有符號＋字（不能只靠顏色）
  var CELL = {
    "必修": ["req", "●", "必修"], "選修": ["opt", "◐", "選修"], "沒有": ["no", "–", "沒有"], "原文沒寫": ["unk", "?", "原文沒寫"],
    "有": ["req", "●", "有"],
    "必選": ["dreq", "■", "必選"], "分組不要求": ["dgrp", "▤", "分組不要求"], "不分": ["dnone", "□", "不分"]
  };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]; }); }
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  // 同一格裡的點散開排：最多 3 欄，置中
  function spread(n, i, cw, ch) {
    var cols = n <= 1 ? 1 : n <= 4 ? 2 : 3, rows = Math.ceil(n / cols);
    var c = i % cols, r = Math.floor(i / cols), gx = Math.min(30, (cw - 20) / cols), gy = Math.min(26, (ch - 16) / rows);
    return [(c - (cols - 1) / 2) * gx, (r - (rows - 1) / 2) * gy];
  }

  // ---- A 二軸定位圖 ----
  function chart(svg, tip, data, onSelect) {
    var W = 680, H = 430, L = 96, R = 16, Tp = 16, B = 70;
    var pw = W - L - R, ph = H - Tp - B, cw = pw / 4, ch = ph / 5;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.innerHTML = "";
    var g = el("g", {}, svg);
    for (var xi = 0; xi < 4; xi++) for (var yi = 0; yi < 5; yi++)
      el("rect", { x: L + xi * cw, y: Tp + (4 - yi) * ch, width: cw, height: ch, "class": "cellbg" + ((xi + yi) % 2 ? " alt" : "") }, g);
    X_TICKS.forEach(function (t, i) {
      var tx = el("text", { x: L + (i + 0.5) * cw, y: Tp + ph + 18, "class": "tick", "text-anchor": "middle" }, g); tx.textContent = t;
    });
    for (var k = 0; k <= 4; k++) {
      var ty = el("text", { x: L - 10, y: Tp + (4 - k + 0.5) * ch + 4, "class": "tick", "text-anchor": "end" }, g); ty.textContent = k;
    }
    var xt = el("text", { x: L + pw / 2, y: H - 22, "class": "axis", "text-anchor": "middle" }, g); xt.textContent = "方向：自由 → 結構化";
    var yt = el("text", { x: 16, y: Tp + ph / 2, "class": "axis", "text-anchor": "middle", transform: "rotate(-90 16 " + (Tp + ph / 2) + ")" }, g); yt.textContent = "職涯連結：弱 → 強";
    var ys = el("text", { x: 36, y: Tp + ph / 2, "class": "axis-sub", "text-anchor": "middle", transform: "rotate(-90 36 " + (Tp + ph / 2) + ")" }, g);
    ys.textContent = "實習、海外或田野、總結專題、職涯課中必修的項數";
    // 點：同一格的散開排
    var groups = {};
    data.programs.forEach(function (p) { var key = p.viz.x + "," + p.viz.y; (groups[key] = groups[key] || []).push(p); });
    Object.keys(groups).forEach(function (key) {
      var list = groups[key];
      list.forEach(function (p, i) {
        var off = spread(list.length, i, cw, ch);
        var cx = L + (p.viz.x + 0.5) * cw + off[0], cy = Tp + (4 - p.viz.y + 0.5) * ch + off[1];
        var c = el("circle", { cx: cx, cy: cy, r: 10, fill: REGION_COLOR[p.region] || "#555", "class": "pt", tabindex: "0", role: "button",
                              "data-prog": p.id, "data-x": p.viz.x, "data-y": p.viz.y, "aria-label": p.school + "（" + p.name + "）" }, g);
        el("title", {}, c).textContent = p.school + "・" + p.name;
        function show(e) {
          tip.innerHTML = "<b>" + esc(p.school) + "</b><br>" + esc(p.name) + "<br><span>" + esc(p.region) + "・x " + p.viz.x + "・y " + p.viz.y + "</span>";
          tip.hidden = false;
          var box = svg.getBoundingClientRect(), wrap = tip.parentNode.getBoundingClientRect();
          var px = box.left + cx / W * box.width - wrap.left, py = box.top + cy / H * box.height - wrap.top;
          tip.style.left = Math.min(px + 12, wrap.width - 230) + "px"; tip.style.top = (py + 12) + "px";
        }
        c.addEventListener("mouseenter", show);
        c.addEventListener("mouseleave", function () { tip.hidden = true; });
        c.addEventListener("click", function (e) { show(e); onSelect(p.id); });
        c.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(e); onSelect(p.id); } });
      });
    });
  }

  function legendRegions(div, data) {
    div.innerHTML = data.regions.map(function (r) {
      return "<span><i class='rdot' style='background:" + (REGION_COLOR[r] || "#555") + "'></i>" + esc(r) + "</span>";
    }).join("");
  }

  // ---- B 特色矩陣 ----
  function rank(meta, col, v) { var i = (meta.values[col] || []).indexOf(v); return i < 0 ? 99 : i; }
  function cellHtml(p, col) {
    var c = p.viz.cells[col], s = CELL[c.v] || ["unk", "?", c.v];
    return "<button type='button' class='vc " + s[0] + "' data-prog='" + p.id + "' data-col='" + esc(col) + "' data-v='" + esc(c.v) + "' title='" + esc(c.basis) + "'>" +
      "<span class='sym'>" + s[1] + "</span> " + esc(s[2]) + "</button>";
  }
  // state：{ sort: 欄名或 null, group: "none"|"region"|"x"|"y", hl: 學程編號 }
  function matrix(table, data, state) {
    var meta = data.viz, cols = meta.columns;
    var order = data.programs.slice();
    var idx = {}; data.programs.forEach(function (p, i) { idx[p.id] = i; });
    if (state.sort) order.sort(function (a, b) { return rank(meta, state.sort, a.viz.cells[state.sort].v) - rank(meta, state.sort, b.viz.cells[state.sort].v) || idx[a.id] - idx[b.id]; });
    var gkey = { none: null, region: function (p) { return p.region; }, x: function (p) { return "x " + p.viz.x + "　" + X_TICKS[p.viz.x].slice(2); },
                 y: function (p) { return "y " + p.viz.y + "　職涯連結必修 " + p.viz.y + " 項"; } }[state.group];
    var groups = [];
    if (gkey) {
      var byKey = {};
      order.forEach(function (p) { var k = gkey(p); if (!byKey[k]) { byKey[k] = []; groups.push([k, byKey[k]]); } byKey[k].push(p); });
      if (state.group === "x" || state.group === "y") groups.sort(function (a, b) { return a[0] < b[0] ? -1 : 1; });
      if (state.group === "region") groups.sort(function (a, b) { return data.regions.indexOf(a[0]) - data.regions.indexOf(b[0]); });
    } else groups = [[null, order]];
    var h = "<thead><tr><th class='sch'>學校</th>" + cols.map(function (c) {
      return "<th><button type='button' class='sort" + (state.sort === c ? " on" : "") + "' data-sort='" + esc(c) + "' aria-pressed='" + (state.sort === c) + "'>" + esc(c) + (state.sort === c ? " ▲" : "") + "</button></th>";
    }).join("") + "</tr></thead><tbody>";
    groups.forEach(function (g) {
      if (g[0] !== null) h += "<tr class='grp'><td class='sch' colspan='1'>" + esc(g[0]) + "（" + g[1].length + "）</td><td colspan='" + cols.length + "'></td></tr>";
      g[1].forEach(function (p) {
        h += "<tr data-row='" + p.id + "'" + (state.hl === p.id ? " class='hl'" : "") + "><td class='sch'><a class='prog-link' href='#prog-" + p.id + "' data-prog='" + p.id + "'>" + esc(p.short) + "</a>" +
          "<span class='rg' style='background:" + (REGION_COLOR[p.region] || "#555") + "' title='" + esc(p.region) + "'></span></td>" +
          cols.map(function (c) { return "<td>" + cellHtml(p, c) + "</td>"; }).join("") + "</tr>";
      });
    });
    table.innerHTML = h + "</tbody>";
  }

  function legendCells(div) {
    var items = [["req", "●", "必修（有）"], ["opt", "◐", "選修"], ["no", "–", "沒有"], ["unk", "?", "原文沒寫"]];
    var dir = [["dreq", "■", "必選"], ["dgrp", "▤", "分組不要求"], ["dnone", "□", "不分"]];
    div.innerHTML = "<span class='lg-t'>格子：</span>" + items.map(function (x) { return "<span class='vc " + x[0] + " lg'><span class='sym'>" + x[1] + "</span> " + x[2] + "</span>"; }).join("") +
      "<span class='lg-t'>選方向：</span>" + dir.map(function (x) { return "<span class='vc " + x[0] + " lg'><span class='sym'>" + x[1] + "</span> " + x[2] + "</span>"; }).join("");
  }

  root.Viz = { chart: chart, matrix: matrix, legendRegions: legendRegions, legendCells: legendCells, REGION_COLOR: REGION_COLOR, CELL: CELL, rank: rank };
})(window);
