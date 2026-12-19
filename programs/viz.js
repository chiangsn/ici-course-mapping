// 學程比較頁的兩張圖（第二十段，D-43）：A 二軸定位圖、B 特色矩陣。資料來自 S5 的視覺化編碼（Claude 起草）。
(function (root) {
  var NS = "http://www.w3.org/2000/svg";
  var REGION_COLOR = { "北美": "#2b6cb0", "英國": "#805ad5", "歐洲": "#dd6b20", "亞洲": "#2f855a", "澳紐": "#b7791f" };
  // 橫軸刻度（第二十五段）：文字從資料來（S5 視覺化編碼 meta 的 x刻度短名），「0 沒有方向」這種樣子
  function xTick(meta, i) { return i + " " + meta.xShort[String(i)]; }
  // 格子的樣式：一定有符號＋字（不能只靠顏色）
  var CELL = {
    "必修": ["req", "●", "必修"], "選修": ["opt", "◐", "選修"], "沒有": ["no", "–", "沒有"], "原文沒寫": ["unk", "?", "原文沒寫"],
    "有": ["req", "●", "有"],
    "必選": ["dreq", "■", "必選"], "分組不要求": ["dgrp", "▤", "分組不要求"], "不分": ["dnone", "□", "不分"]
  };
  // 「資料／AI 專攻」（第二十二段）：樣式和「選方向」一樣三種
  var AI_COL = "資料／AI 專攻";
  var COL_CELL = {};
  COL_CELL[AI_COL] = { "正式方向": ["dreq", "■", "正式方向"], "有課程群組": ["dgrp", "▤", "有課程群組"], "沒有": ["dnone", "□", "沒有"] };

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
    [0, 1, 2, 3].forEach(function (i) {
      var tx = el("text", { x: L + (i + 0.5) * cw, y: Tp + ph + 18, "class": "tick xtick", "text-anchor": "middle", "data-x": i }, g); tx.textContent = xTick(data.viz, i);
      el("title", {}, tx).textContent = data.viz.xDef[String(i)];   // 滑過刻度看定義
    });
    for (var k = 0; k <= 4; k++) {
      var ty = el("text", { x: L - 10, y: Tp + (4 - k + 0.5) * ch + 4, "class": "tick", "text-anchor": "end" }, g); ty.textContent = k;
    }
    var xt = el("text", { x: L + pw / 2, y: H - 22, "class": "axis", "text-anchor": "middle" }, g); xt.textContent = data.viz.xTitle;
    var yt = el("text", { x: 16, y: Tp + ph / 2, "class": "axis", "text-anchor": "middle", transform: "rotate(-90 16 " + (Tp + ph / 2) + ")" }, g); yt.textContent = "職涯連結：弱 → 強";
    var ys = el("text", { x: 36, y: Tp + ph / 2, "class": "axis-sub", "text-anchor": "middle", transform: "rotate(-90 36 " + (Tp + ph / 2) + ")" }, g);
    ys.textContent = "實習、海外或田野、總結專題、職涯課中必修的項數";
    // 點：同一格的散開排
    var groups = {}, home = data.viz.home;
    // 本院（ICI）排在同一格的最後一個，最後才畫，所以在最上層、不會被蓋住
    data.programs.concat(home ? [home] : []).forEach(function (p) { var key = p.viz.x + "," + p.viz.y; (groups[key] = groups[key] || []).push(p); });
    var later = [];
    Object.keys(groups).forEach(function (key) {
      var list = groups[key];
      list.forEach(function (p, i) {
        var off = spread(list.length, i, cw, ch);
        var cx = L + (p.viz.x + 0.5) * cw + off[0], cy = Tp + (4 - p.viz.y + 0.5) * ch + off[1];
        if (p.home) { later.push([p, cx, cy]); return; }
        var c = el("circle", { cx: cx, cy: cy, r: 10, fill: REGION_COLOR[p.region] || "#555", "class": "pt", tabindex: "0", role: "button",
                              "data-prog": p.id, "data-x": p.viz.x, "data-y": p.viz.y, "data-cx": cx, "data-cy": cy, "aria-label": p.school + "（" + p.name + "）" }, g);
        bindPoint(c, p, cx, cy);
      });
    });
    // 本院：深色星號、比較大、白色外框，旁邊直接標「ICI（本院）」
    later.forEach(function (x) {
      var p = x[0], cx = x[1], cy = x[2], pts = [];
      for (var k = 0; k < 10; k++) { var a = Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? 7 : 16; pts.push((cx + rr * Math.cos(a)).toFixed(1) + "," + (cy - rr * Math.sin(a)).toFixed(1)); }
      var st = el("polygon", { points: pts.join(" "), "class": "pt home", tabindex: "0", role: "button",
                               "data-prog": p.id, "data-x": p.viz.x, "data-y": p.viz.y, "data-cx": cx, "data-cy": cy, "aria-label": p.school + "（" + p.name + "）" }, g);
      // 標籤放在星號右邊、同一高度（ICI 是同一格最後一個點，右邊那個位置是空的；放下面會壓到橫軸刻度）
      var lb = el("text", { x: cx + 19, y: cy + 5, "class": "home-label" }, g); lb.textContent = "ICI（本院）";
      bindPoint(st, p, cx, cy);
    });
    function bindPoint(c, p, cx, cy) {
        el("title", {}, c).textContent = p.school + "・" + p.name;
        function show(e) {
          tip.innerHTML = "<b>" + esc(p.school) + "</b><br>" + esc(p.name) + "<br><span>" + esc(p.region) + "・x " + p.viz.x + (p.viz.xNote ? "（" + esc(p.viz.xNote) + "）" : "") + "・y " + p.viz.y + "</span>";
          tip.hidden = false;
          var box = svg.getBoundingClientRect(), wrap = tip.parentNode.getBoundingClientRect();
          var px = box.left + cx / W * box.width - wrap.left, py = box.top + cy / H * box.height - wrap.top;
          tip.style.left = Math.min(px + 12, wrap.width - 230) + "px"; tip.style.top = (py + 12) + "px";
        }
        c.addEventListener("mouseenter", show);
        c.addEventListener("mouseleave", function () { tip.hidden = true; });
        c.addEventListener("click", function (e) { show(e); onSelect(p.id); });
        c.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(e); onSelect(p.id); } });
    }
  }

  function legendRegions(div, data) {
    div.innerHTML = data.regions.map(function (r) {
      return "<span><i class='rdot' style='background:" + (REGION_COLOR[r] || "#555") + "'></i>" + esc(r) + "</span>";
    }).join("") + (data.viz && data.viz.home ? "<span><b class='star'>★</b>ICI（本院）</span>" : "");
  }

  // ---- B 特色矩陣 ----
  function rank(meta, col, v) { var i = (meta.values[col] || []).indexOf(v); return i < 0 ? 99 : i; }
  function cellHtml(p, col) {
    var c = p.viz.cells[col], s = (COL_CELL[col] || {})[c.v] || CELL[c.v] || ["unk", "?", c.v];
    if (col === "選方向" && dirNames[c.v]) s = [s[0], s[1], dirNames[c.v]];   // 第二十五段：畫面上用顯示名稱，資料值不變
    return "<button type='button' class='vc " + s[0] + "' data-prog='" + p.id + "' data-col='" + esc(col) + "' data-v='" + esc(c.v) + "' title='" + esc(c.basis) + "'>" +
      "<span class='sym'>" + s[1] + "</span> " + esc(s[2]) + "</button>";
  }
  // state：{ sort: 欄名或 null, group: "none"|"region"|"x"|"y", hl: 學程編號 }
  var dirNames = {};
  function matrix(table, data, state) {
    var meta = data.viz, cols = meta.columns;
    dirNames = meta.dirNames || {};
    var order = data.programs.slice();
    var idx = {}; data.programs.forEach(function (p, i) { idx[p.id] = i; });
    if (state.sort) order.sort(function (a, b) { return rank(meta, state.sort, a.viz.cells[state.sort].v) - rank(meta, state.sort, b.viz.cells[state.sort].v) || idx[a.id] - idx[b.id]; });
    var gkey = { none: null, region: function (p) { return p.region; }, x: function (p) { return "x " + p.viz.x + "　" + meta.xShort[String(p.viz.x)]; },
                 y: function (p) { return "y " + p.viz.y + "　職涯連結必修 " + p.viz.y + " 項"; } }[state.group];
    var groups = [];
    if (gkey) {
      var byKey = {};
      order.forEach(function (p) { var k = gkey(p); if (!byKey[k]) { byKey[k] = []; groups.push([k, byKey[k]]); } byKey[k].push(p); });
      if (state.group === "x" || state.group === "y") groups.sort(function (a, b) { return a[0] < b[0] ? -1 : 1; });
      if (state.group === "region") groups.sort(function (a, b) { return data.regions.indexOf(a[0]) - data.regions.indexOf(b[0]); });
    } else groups = [[null, order]];
    var home = meta.home;
    var h = "<thead><tr><th class='sch'>學校</th>" + cols.map(function (c) {
      return "<th><button type='button' class='sort" + (state.sort === c ? " on" : "") + "' data-sort='" + esc(c) + "' aria-pressed='" + (state.sort === c) + "'>" + esc(c) + (state.sort === c ? " ▲" : "") + "</button></th>";
    }).join("") + "</tr></thead><tbody>";
    // 本院（ICI）固定在最上面一列，排序、分群都不動；沒有學程卡，學校名連到頁面上「和 ICI 三軌的對照」
    if (home) {
      h += "<tr data-row='" + home.id + "' class='home" + (state.hl === home.id ? " hl" : "") + "'><td class='sch'>" +
        (document.getElementById("iciSection") && !document.getElementById("iciSection").hidden ? "<a href='#iciSection' class='ici-link'>★ ICI（本院）</a>" : "<b>★ ICI（本院）</b>") +
        "</td>" + cols.map(function (c) { return "<td>" + cellHtml(home, c) + "</td>"; }).join("") + "</tr>";
    }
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

  function legendCells(div, data) {
    var items = [["req", "●", "必修（有）"], ["opt", "◐", "選修"], ["no", "–", "沒有"], ["unk", "?", "原文沒寫"]];
    var dn = (data && data.viz && data.viz.dirNames) || {};
    var dir = [["dreq", "■", dn["必選"] || "必選"], ["dgrp", "▤", dn["分組不要求"] || "分組不要求"], ["dnone", "□", dn["不分"] || "不分"]];
    div.innerHTML = "<span class='lg-t'>格子：</span>" + items.map(function (x) { return "<span class='vc " + x[0] + " lg'><span class='sym'>" + x[1] + "</span> " + x[2] + "</span>"; }).join("") +
      "<span class='lg-t'>選方向：</span>" + dir.map(function (x) { return "<span class='vc " + x[0] + " lg'><span class='sym'>" + x[1] + "</span> " + x[2] + "</span>"; }).join("") +
      (data && data.viz && data.viz.columns.indexOf(AI_COL) >= 0 ? "<span class='lg-t'>資料／AI 專攻：</span>" + ["正式方向", "有課程群組", "沒有"].map(function (v) {
        var x = COL_CELL[AI_COL][v]; return "<span class='vc " + x[0] + " lg'><span class='sym'>" + x[1] + "</span> " + x[2] + "</span>"; }).join("") : "");
  }

  // ---- C 議題地圖（第二十二段，D-46）：議題和學校畫在同一張圖，座標是 S5 用對應分析算的 ----
  var TOPIC_COLOR = "#9b2c2c";
  function textW(t, size) { var w = 0; for (var i = 0; i < t.length; i++) w += t.charCodeAt(i) > 255 ? size : size * 0.6; return w; }
  function scoreLines(iss, s) {
    return iss.topics.map(function (t) { return esc(t.name) + "：" + s.scores[t.id]; }).join("<br>");
  }
  function segCross(p1, p2, p3, p4) {
    function o(a, b, c) { return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); }
    return o(p1, p2, p3) * o(p1, p2, p4) < 0 && o(p3, p4, p1) * o(p3, p4, p2) < 0;
  }
  function segHitsBox(p, q, b) {
    var n = Math.max(2, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 3));
    for (var i = 0; i <= n; i++) { var x = p[0] + (q[0] - p[0]) * i / n, y = p[1] + (q[1] - p[1]) * i / n; if (x > b[0] + 1 && x < b[2] - 1 && y > b[1] + 1 && y < b[3] - 1) return true; }
    return false;
  }
  function segDist(x1, y1, x2, y2, x, y) {
    var dx = x2 - x1, dy = y2 - y1, L2 = dx * dx + dy * dy, t = L2 ? Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / L2)) : 0;
    return Math.hypot(x1 + t * dx - x, y1 + t * dy - y);
  }
  function issueMap(svg, tip, data, onPick) {
    var iss = data.issues, W = 680, pad = 34;
    var pts = iss.schools.filter(function (s) { return s.onMap; });
    var all = pts.concat(iss.topics);
    var xs = all.map(function (a) { return a.x; }), ys = all.map(function (a) { return a.y; });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var sc = (W - 2 * pad - 60) / (x1 - x0);           // 兩軸同一個比例（對應分析的距離才有意義）
    var H = Math.round((y1 - y0) * sc + 2 * pad + 30);
    function px(x) { return pad + 30 + (x - x0) * sc; }
    function py(y) { return pad + (y1 - y) * sc; }
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.innerHTML = "";
    var g = el("g", {}, svg);
    el("rect", { x: 0, y: 0, width: W, height: H, "class": "mapbg" }, g);
    var lg = el("g", {}, g);
    el("line", { x1: px(0), y1: 8, x2: px(0), y2: H - 26, "class": "zero" }, g);
    el("line", { x1: 8, y1: py(0), x2: W - 8, y2: py(0), "class": "zero" }, g);
    var ex = iss.explained || [];
    var ax = el("text", { x: W - 10, y: H - 8, "class": "tick", "text-anchor": "end" }, g);
    ax.textContent = "橫軸解釋 " + (ex[0] * 100).toFixed(1) + "%、縱軸 " + (ex[1] * 100).toFixed(1) + "%（兩軸合計 " + ((ex[0] + ex[1]) * 100).toFixed(1) + "%）";
    // 學校點：座標太近（或完全一樣）的稍微推開，才點得到
    var R = 8, MIN = 2 * R + 2;
    var nodes = pts.map(function (s) { return { s: s, ax: px(s.x), ay: py(s.y), x: px(s.x), y: py(s.y) }; });
    for (var it = 0; it < 300; it++) {
      for (var i = 0; i < nodes.length; i++) for (var j = i + 1; j < nodes.length; j++) {
        var a = nodes[i], b = nodes[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < MIN) {
          if (d < 0.01) { var ang = (j * 2.39996); dx = Math.cos(ang); dy = Math.sin(ang); d = 1; } else { dx /= d; dy /= d; }
          var push = (MIN - (d < 0.01 ? 0 : d)) / 2 + 0.05;
          a.x -= dx * push; a.y -= dy * push; b.x += dx * push; b.y += dy * push;
        }
      }
      nodes.forEach(function (n) { n.x += (n.ax - n.x) * 0.02; n.y += (n.ay - n.y) * 0.02; });
    }
    // 先畫學校的點（ICI 最後畫，在學校點的最上層），議題標籤牌和 ICI 標籤再畫在更上層
    var boxes = nodes.map(function (n) { return [n.x - R, n.y - R, n.x + R, n.y + R]; });
    function hit(bx, skip) { var o = 0; boxes.forEach(function (q) { if (skip && q === skip) return; var w = Math.min(bx[2], q[2]) - Math.max(bx[0], q[0]), h = Math.min(bx[3], q[3]) - Math.max(bx[1], q[1]); if (w > 0 && h > 0) o += w * h; });
      if (bx[0] < 2 || bx[2] > W - 2 || bx[1] < 2 || bx[3] > H - 20) o += 1e6; return o; }
    var home = null;
    nodes.forEach(function (n) {
      var s = n.s, c;
      var attrs = { "class": "pt" + (s.home ? " home" : ""), tabindex: "0", role: "button", "data-school": s.id, "data-cx": n.x.toFixed(1), "data-cy": n.y.toFixed(1),
                    "data-ax": n.ax.toFixed(1), "data-ay": n.ay.toFixed(1), "aria-label": s.school + "（" + s.name + "）" };
      if (s.home) { home = [n, attrs]; return; }
      attrs.cx = n.x.toFixed(1); attrs.cy = n.y.toFixed(1); attrs.r = R; attrs.fill = REGION_COLOR[s.region] || "#555";
      c = el("circle", attrs, g); bind(c, s, n.x, n.y);
    });
    // ICI：放大的星號＋金黃色外框（第二十三段），和議題的標籤牌是不同形式
    if (home) {
      var n = home[0], ps = [];
      for (var k = 0; k < 10; k++) { var a2 = Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? 8 : 19; ps.push((n.x + rr * Math.cos(a2)).toFixed(1) + "," + (n.y - rr * Math.sin(a2)).toFixed(1)); }
      home[1].points = ps.join(" ");
      var st = el("polygon", home[1], g); bind(st, n.s, n.x, n.y);
      boxes.push([n.x - 19, n.y - 19, n.x + 19, n.y + 19]);
    }
    // 議題（第二十四段）：座標上放小的深紅菱形（真正的位置）；標籤牌移開，用引線連回菱形。
    // 標籤牌不蓋學校的點、ICI 星號、其他標籤牌和菱形。旁邊不擠的議題放在菱形附近；擠在一起的，整齊排成一欄或一列放到空白處。
    var top = el("g", { "class": "topics" }, g);
    var leadG = el("g", {}, top), mkG = el("g", {}, top), badgeG = el("g", {}, top);   // 引線在最下面，標籤牌在最上面
    var BH = 24, BS = 15, GAP = 6, MG = 3;
    var tps = iss.topics.map(function (t) { var x = px(t.x), y = py(t.y); return { t: t, x: x, y: y, w: textW(t.name, BS) + 16, mk: [x - 6, y - 6, x + 6, y + 6] }; });
    tps.forEach(function (o) { boxes.push(o.mk); });
    function free(bx) { return hit([bx[0] - MG, bx[1] - MG, bx[2] + MG, bx[3] + MG]) === 0; }
    // ICI 的標籤：深色字、白邊（不是標籤牌）；先放，標籤牌再避開它
    if (home) {
      var hx = home[0].x, hy = home[0].y, hw = textW("ICI（本院）", 13), hb = null;
      [[24, 5, "start"], [-24, 5, "end"], [0, -25, "middle"], [0, 35, "middle"], [24, -16, "start"], [-24, -16, "end"], [24, 24, "start"], [-24, 24, "end"]].forEach(function (c, k) {
        var lx = c[2] === "start" ? hx + c[0] : c[2] === "end" ? hx + c[0] - hw : hx - hw / 2, bx = [lx - 2, hy + c[1] - 13, lx + hw + 2, hy + c[1] + 3], o = hit(bx) + k * 0.5;
        if (!hb || o < hb.o) hb = { o: o, c: c, bx: bx };
      });
      boxes.push(hb.bx);
      var hl = el("text", { x: (hx + hb.c[0]).toFixed(1), y: (hy + hb.c[1]).toFixed(1), "text-anchor": hb.c[2], "class": "home-label" }, badgeG); hl.textContent = "ICI（本院）";
    }
    // 擠不擠：80 像素內有別的議題菱形，就算擠
    var crowded = tps.filter(function (o) { return tps.some(function (q) { return q !== o && Math.hypot(q.x - o.x, q.y - o.y) < 80; }); });
    var loose = tps.filter(function (o) { return crowded.indexOf(o) < 0; });
    // 不擠的：在菱形附近找完全空的位置（離中心遠的先放）
    loose.sort(function (a, b) { return Math.hypot(b.x - px(0), b.y - py(0)) - Math.hypot(a.x - px(0), a.y - py(0)); });
    loose.forEach(function (o) {
      var w = o.w, found = null;
      for (var dist = 12; dist <= 90 && !found; dist += 8) {
        [[1, 0], [-1, 0], [0, -1], [0, 1], [1, -1], [-1, -1], [1, 1], [-1, 1]].some(function (d) {
          var cx = o.x + d[0] * (w / 2 + dist), cy = o.y + d[1] * (BH / 2 + dist);
          var bx = [cx - w / 2, cy - BH / 2, cx + w / 2, cy + BH / 2];
          if (free(bx)) { found = bx; return true; } return false;
        });
      }
      if (found) { o.bx = found; boxes.push(found); } else crowded.push(o);
    });
    // 擠的：排成一欄（照菱形的上下順序）或一列（照左右順序），挑離它們最近、完全空的地方；引線才不會交叉
    if (crowded.length) {
      var mx = crowded.reduce(function (s_, o) { return s_ + o.x; }, 0) / crowded.length, my = crowded.reduce(function (s_, o) { return s_ + o.y; }, 0) / crowded.length;
      var best = null;
      function tryLayout(list, xyFor) {
        for (var ty = 4; ty < H - 20; ty += 4) for (var tx = 4; tx < W - 4; tx += 4) {
          var bxs = xyFor(list, tx, ty); if (!bxs) continue;
          if (!bxs.every(function (b) { return b[0] >= 2 && b[2] <= W - 2 && b[1] >= 2 && b[3] <= H - 22 && free(b); })) continue;
          // 成本＝引線總長＋每穿過一個學校的點加 60（引線盡量短、不穿過點）
          // 再加：穿過 ICI 星號加 400、兩條引線交叉加 400（第二十六段）
          var cost = 0, ends = [];
          list.forEach(function (o, k) {
            var bb = bxs[k], ex_ = Math.max(bb[0], Math.min(o.x, bb[2])), ey_ = Math.max(bb[1], Math.min(o.y, bb[3]));
            ends.push([ex_, ey_]);
            cost += Math.hypot(ex_ - o.x, ey_ - o.y);
            nodes.forEach(function (n) { if (segDist(o.x, o.y, ex_, ey_, n.x, n.y) < (n.s.home ? 20 : R + 1)) cost += n.s.home ? 400 : 60; });
          });
          for (var i4 = 0; i4 < list.length; i4++) for (var j4 = i4 + 1; j4 < list.length; j4++)
            if (segCross([list[i4].x, list[i4].y], ends[i4], [list[j4].x, list[j4].y], ends[j4])) cost += 400;
          // 引線穿過別的標籤牌（或別的議題菱形旁）也加 400，不然看不出線連到哪一張
          for (var i5 = 0; i5 < list.length; i5++) for (var j5 = 0; j5 < list.length; j5++)
            if (i5 !== j5 && segHitsBox([list[i5].x, list[i5].y], ends[i5], bxs[j5])) cost += 400;
          if (best && cost >= best.cost) continue;
          if (!best || cost < best.cost) best = { cost: cost, list: list.slice(), bxs: bxs, fn: xyFor, tx: tx, ty: ty };
        }
      }
      var byY = crowded.slice().sort(function (a, b) { return a.y - b.y; }), byX = crowded.slice().sort(function (a, b) { return a.x - b.x; });
      var maxW = Math.max.apply(null, crowded.map(function (o) { return o.w; }));
      // 一欄：放在擠的那團左邊就靠右對齊，右邊就靠左對齊
      tryLayout(byY, function (list, tx, ty) {
        var right = tx > mx; return list.map(function (o, k) { var x0_ = right ? tx : tx + maxW - o.w; return [x0_, ty + k * (BH + GAP), x0_ + o.w, ty + k * (BH + GAP) + BH]; });
      });
      // 兩欄（上下照菱形的上下順序，每列左右照菱形的左右順序）
      var half = Math.ceil(crowded.length / 2);
      tryLayout((function () { var r = []; for (var q = 0; q < byY.length; q += 2) r = r.concat(byY.slice(q, q + 2).sort(function (a, b) { return a.x - b.x; })); return r; })(), function (list, tx, ty) {
        var colW = maxW + GAP; return list.map(function (o, k) { var row = Math.floor(k / 2), col = k % 2, x0_ = tx + col * colW + (col ? 0 : maxW - o.w); return [x0_, ty + row * (BH + GAP), x0_ + o.w, ty + row * (BH + GAP) + BH]; });
      });
      // 一列
      tryLayout(byX, function (list, tx, ty) {
        var x_ = tx; return list.map(function (o) { var b = [x_, ty, x_ + o.w, ty + BH]; x_ += o.w + GAP; return b; });
      });
      if (!best) {
        // 圖裡找不到空位：圖的下面加一條，排成一列
        var extra = BH + 16, rowW = byX.reduce(function (s_, o) { return s_ + o.w + GAP; }, -GAP), x_ = Math.max(4, (W - rowW) / 2);
        H += extra; svg.setAttribute("viewBox", "0 0 " + W + " " + H); g.querySelector(".mapbg").setAttribute("height", H);
        best = { list: byX, bxs: byX.map(function (o) { var b = [x_, H - extra - 4, x_ + o.w, H - extra - 4 + BH]; x_ += o.w + GAP; return b; }) };
      }
      // 引線還有交叉（菱形左右差很多時會發生）：對調那兩張標籤牌的位置，直到不交叉（第二十六段）
      if (best.fn) {
        var endOf = function (o, b) { return [Math.max(b[0], Math.min(o.x, b[2])), Math.max(b[1], Math.min(o.y, b[3]))]; };
        var crossN = function (list, bxs) {
          var n = 0;
          for (var i2 = 0; i2 < list.length; i2++) for (var j2 = i2 + 1; j2 < list.length; j2++)
            if (segCross([list[i2].x, list[i2].y], endOf(list[i2], bxs[i2]), [list[j2].x, list[j2].y], endOf(list[j2], bxs[j2]))) n++;
          return n;
        };
        var cur = crossN(best.list, best.bxs);
        for (var round = 0; round < 20 && cur > 0; round++) {
          var improved = false;
          for (var i3 = 0; i3 < best.list.length && !improved; i3++) for (var j3 = i3 + 1; j3 < best.list.length && !improved; j3++) {
            var l2 = best.list.slice(), tmp = l2[i3]; l2[i3] = l2[j3]; l2[j3] = tmp;
            var b2 = best.fn(l2, best.tx, best.ty);
            if (b2.every(function (b) { return free(b); })) { var c2 = crossN(l2, b2); if (c2 < cur) { best.list = l2; best.bxs = b2; cur = c2; improved = true; } }
          }
          if (!improved) break;
        }
      }
      best.list.forEach(function (o, k) { o.bx = best.bxs[k]; boxes.push(o.bx); });
    }
    tps.forEach(function (o) {
      var t = o.t, x = o.x, y = o.y, b = o.bx;
      var nx = Math.max(b[0], Math.min(x, b[2])), ny = Math.max(b[1], Math.min(y, b[3]));
      el("line", { x1: x.toFixed(1), y1: y.toFixed(1), x2: nx.toFixed(1), y2: ny.toFixed(1), "class": "leader", "data-topic": t.id }, leadG);
      el("polygon", { points: [x, y - 5, x + 5, y, x, y + 5, x - 5, y].map(function (v) { return v.toFixed(1); }).join(" "), "class": "topic-mk", "data-topic": t.id, "data-cx": x, "data-cy": y }, mkG);
      var tg = el("g", { "class": "topic-badge", "data-topic": t.id, tabindex: "0" }, badgeG);
      el("rect", { x: b[0].toFixed(1), y: b[1].toFixed(1), width: o.w.toFixed(1), height: BH, rx: 6, ry: 6 }, tg);
      var tt = el("text", { x: ((b[0] + b[2]) / 2).toFixed(1), y: (b[1] + BH / 2 + BS * 0.36).toFixed(1), "text-anchor": "middle", "class": "topic-label", "data-topic": t.id }, tg);
      tt.textContent = t.name;
      el("title", {}, tg).textContent = "議題：" + t.name;
      // 滑過或點標籤牌：對應的菱形和引線變粗、變深
      function on(v) { [].forEach.call(top.querySelectorAll("[data-topic='" + t.id + "']"), function (e) { e.classList.toggle("on", v); }); }
      tg.addEventListener("mouseenter", function () { on(true); });
      tg.addEventListener("mouseleave", function () { on(false); });
      tg.addEventListener("focus", function () { on(true); });
      tg.addEventListener("blur", function () { on(false); });
      tg.addEventListener("click", function () { var v = !tg.classList.contains("on"); [].forEach.call(top.querySelectorAll(".on"), function (e) { e.classList.remove("on"); }); on(v); });
    });
    function bind(c, s, cx, cy) {
      el("title", {}, c).textContent = s.school + "・" + s.name;
      function show() {
        tip.innerHTML = "<b>" + esc(s.school) + "</b><br>" + esc(s.name) + "<br><span>" + scoreLines(iss, s) + "</span>";
        tip.hidden = false;
        var box = svg.getBoundingClientRect(), wrap = tip.parentNode.getBoundingClientRect();
        var x = box.left + cx / W * box.width - wrap.left, y = box.top + cy / H * box.height - wrap.top;
        tip.style.left = Math.max(0, Math.min(x + 12, wrap.width - 230)) + "px"; tip.style.top = (y + 12) + "px";
      }
      c.addEventListener("mouseenter", show);
      c.addEventListener("mouseleave", function () { tip.hidden = true; });
      c.addEventListener("click", function () { show(); onPick(s.id); });
      c.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(); onPick(s.id); } });
    }
  }

  function legendIssues(div, data) {
    div.innerHTML = data.regions.map(function (r) {
      return "<span><i class='rdot' style='background:" + (REGION_COLOR[r] || "#555") + "'></i>" + esc(r) + "</span>";
    }).join("") +
      "<span><svg class='lg-dia' width='12' height='12' viewBox='-6 -6 12 12' aria-hidden='true'><polygon points='0,-5 5,0 0,5 -5,0'/></svg>議題位置</span>" +
      "<span><b class='lg-badge'>議題名稱</b>標籤牌（用細線連到位置）</span>" +
      "<span><svg class='lg-star' width='20' height='20' viewBox='-11 -11 22 22' aria-hidden='true'><polygon points='" +
      (function () { var p = []; for (var k = 0; k < 10; k++) { var a = Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 4 : 9.5; p.push((r * Math.cos(a)).toFixed(1) + "," + (-r * Math.sin(a)).toFixed(1)); } return p.join(" "); })() +
      "'/></svg>ICI（本院）</span>";
  }

  // ---- D 雷達圖：ICI 固定，再疊 1–2 所 ----
  var SERIES = [{ color: "#1f2328", dash: "", cls: "s0", name: "實線" }, { color: "#d0532a", dash: "7 4", cls: "s1", name: "虛線" }, { color: "#2b6cb0", dash: "2 3", cls: "s2", name: "點線" }];
  function radar(svg, legend, data, ids) {
    var iss = data.issues, W = 440, H = 360, cx = W / 2, cy = 178, Rr = 112, n = iss.topics.length;
    var bySch = {}; iss.schools.forEach(function (s) { bySch[s.id] = s; });
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.innerHTML = "";
    var g = el("g", {}, svg);
    function pt(i, v) { var a = -Math.PI / 2 + i * 2 * Math.PI / n, r = Rr * v / 2; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
    [1, 2].forEach(function (v) {
      el("polygon", { points: iss.topics.map(function (t, i) { return pt(i, v).map(function (q) { return q.toFixed(1); }).join(","); }).join(" "), "class": "ring" }, g);
    });
    iss.topics.forEach(function (t, i) {
      var e = pt(i, 2); el("line", { x1: cx, y1: cy, x2: e[0], y2: e[1], "class": "spoke" }, g);
      var lp = pt(i, 2.28), anchor = Math.abs(lp[0] - cx) < 10 ? "middle" : lp[0] > cx ? "start" : "end";
      var tx = el("text", { x: lp[0].toFixed(1), y: (lp[1] + 4).toFixed(1), "text-anchor": anchor, "class": "rlabel", "data-topic": t.id }, g);
      // 長的議題名分兩行
      var parts = t.name.length > 6 && t.name.indexOf("、") > 0 ? [t.name.slice(0, t.name.lastIndexOf("、") + 1), t.name.slice(t.name.lastIndexOf("、") + 1)] :
                  t.name.length > 6 && t.name.indexOf("與") > 0 ? [t.name.slice(0, t.name.indexOf("與")), t.name.slice(t.name.indexOf("與"))] : [t.name];
      parts.forEach(function (p, k) { var ts = el("tspan", { x: lp[0].toFixed(1), dy: k ? "1.15em" : (parts.length > 1 ? "-0.4em" : "0") }, tx); ts.textContent = p; });
    });
    [[1, "1"], [2, "2"]].forEach(function (x) { var q = pt(0, x[0]); var t = el("text", { x: q[0] + 5, y: q[1] + 12, "class": "rtick" }, g); t.textContent = x[1]; });
    var t0 = el("text", { x: cx + 5, y: cy + 12, "class": "rtick" }, g); t0.textContent = "0";
    var leg = [];
    ids.forEach(function (id, k) {
      var s = bySch[id]; if (!s) return;
      var S = SERIES[k];
      var poly = el("polygon", { points: iss.topics.map(function (t, i) { return pt(i, s.scores[t.id]).map(function (q) { return q.toFixed(1); }).join(","); }).join(" "),
                                 "class": "series " + S.cls, stroke: S.color, "stroke-dasharray": S.dash, fill: S.color, "data-school": id,
                                 "data-scores": iss.topics.map(function (t) { return s.scores[t.id]; }).join(",") }, g);
      el("title", {}, poly).textContent = (s.home ? "ICI（本院）" : s.school) + "\n" + iss.topics.map(function (t) { return t.name + "：" + s.scores[t.id]; }).join("\n");
      leg.push("<span class='rleg' data-school='" + esc(id) + "'><svg width='34' height='10' aria-hidden='true'><line x1='1' y1='5' x2='33' y2='5' stroke='" + S.color + "' stroke-width='3' stroke-dasharray='" + S.dash + "'/></svg>" +
               esc(s.home ? "ICI（本院）" : s.school) + "<span class='note'>（" + S.name + "）</span></span>");
    });
    legend.innerHTML = leg.join("");
  }


  root.Viz = { chart: chart, matrix: matrix, legendRegions: legendRegions, legendCells: legendCells, issueMap: issueMap, radar: radar, legendIssues: legendIssues,
               REGION_COLOR: REGION_COLOR, CELL: CELL, COL_CELL: COL_CELL, AI_COL: AI_COL, rank: rank };
})(window);
