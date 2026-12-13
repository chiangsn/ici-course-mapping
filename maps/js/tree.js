// 樹狀圖：由左到右 通識 → 必修 → 群A → 群B → 微學程 → 學院選修。
// 勾了課以後，已修的課之間的線變深色，從已修的課連到建議的課的線變綠色。
(function (root) {
  var NS = "http://www.w3.org/2000/svg";
  var COL_W = 205, NODE_W = 165, NODE_H = 26, ROW = 36, TOP = 54, LEFT = 16;
  var STRIP = { SS: "#2f855a", GG: "#2b6cb0", DA: "#805ad5", AI: "#dd6b20", SUS: "#0f8a8a" };
  var BAND = { "SS": 0, "SS、GG": 1, "GG": 2, "GG、DA": 3, "DA": 4, "SS、DA": 5 };

  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function create(svg, tip, data, T, Logic, onToggle, describe, emptyEl) {
    var edges = Logic.treeEdges(data);
    var showE = false;
    var nodes = {}, cols = Logic.COLUMNS.map(function () { return []; });
    data.courses.forEach(function (c) { cols[Logic.columnOf(c)].push(c); });

    function progKey(c) {
      if (c.programs.SUS) return data.programs[1].parts.map(function (p) { return p[0]; }).indexOf(c.programs.SUS);
      if (c.programs.AI) return 10 + data.programs[0].parts.map(function (p) { return p[0]; }).indexOf(c.programs.AI);
      return 20;
    }
    cols[2].sort(function (a, b) { return BAND[a.tracks.join("、")] - BAND[b.tracks.join("、")]; });
    cols[3].sort(function (a, b) { return BAND[a.tracks.join("、")] - BAND[b.tracks.join("、")]; });
    cols[4].sort(function (a, b) { return progKey(a) - progKey(b); });

    var gHead = el("g", {}, svg), gEdges = el("g", {}, svg), gNodes = el("g", {}, svg);
    var defs = el("defs", {}, svg);
    [["tarrow", "#8a8f96"], ["tarrow-g", "#1a7f5a"], ["tarrow-k", "#1f2328"]].forEach(function (m) {
      var mk = el("marker", { id: m[0], viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "6", markerHeight: "6", orient: "auto" }, defs);
      el("path", { d: "M0,0 L10,5 L0,10 z", fill: m[1] }, mk);
    });

    // ---- 位置：只排要畫出來的課，每欄從上往下排 ----
    var shown = {};
    function isShown(code) { return shown[code] && (nodes[code].col !== 5 || showE); }
    function layout() {
      var nCols = showE ? 6 : 5, maxN = 0;
      cols.forEach(function (list, ci) {
        var k = 0;
        list.forEach(function (c) {
          nodes[c.code] = nodes[c.code] || {};
          nodes[c.code].x = LEFT + ci * COL_W;
          nodes[c.code].col = ci;
          if (isShown(c.code)) { nodes[c.code].y = TOP + k * ROW + (ROW - NODE_H) / 2; k++; }
        });
        if (ci < nCols) maxN = Math.max(maxN, k);
        if (heads[ci]) heads[ci].sub.textContent = k ? (T.nCourses ? T.nCourses(k) : k + " 門") : "";
      });
      var width = LEFT * 2 + (nCols - 1) * COL_W + NODE_W;
      var height = TOP + maxN * ROW + 20;
      svg.setAttribute("viewBox", "0 0 " + width + " " + height);
      svg.style.width = width + "px";
      svg.style.height = height + "px";
    }

    // ---- 畫 ----
    var heads = [];
    Logic.COLUMNS.forEach(function (name, ci) {
      var t = el("text", { x: LEFT + ci * COL_W + NODE_W / 2, y: 22, "class": "tree-head" }, gHead);
      t.textContent = T.show ? T.show("colName", name) : name;
      var s = el("text", { x: LEFT + ci * COL_W + NODE_W / 2, y: 38, "class": "tree-sub" }, gHead);
      if (ci === 5) { t.setAttribute("data-e", "1"); s.setAttribute("data-e", "1"); }
      heads.push({ t: t, sub: s });
    });
    layout();

    edges.forEach(function (e) {
      e.el = el("path", { fill: "none" }, gEdges);
    });

    data.courses.forEach(function (c) {
      var n = nodes[c.code];
      var g = el("g", { "class": "tnode" }, gNodes);
      n.g = g;
      n.rect = el("rect", { width: NODE_W, height: NODE_H, rx: 6 }, g);
      var keys = [];
      if (c.category === "群A" || c.category === "群B") keys = keys.concat(c.tracks);
      Object.keys(c.programs).forEach(function (p) { keys.push(p); });
      keys.forEach(function (k, i) {
        el("rect", { x: 0, y: i * NODE_H / keys.length, width: 5, height: NODE_H / keys.length, fill: STRIP[k] }, g);
      });
      n.text = el("text", { x: 10, y: 17, "class": "tnode-text" }, g);
      // 英文課名比較長，方塊裡能放的字數多一點（太長的截斷，完整課名在滑鼠提示裡）
      var full = window.I18N ? window.I18N.pick(c.name, c.nameEn) : c.name, max = T.lang === "en" ? 22 : 11;
      var name = full.length > max ? full.slice(0, max - 1) + "…" : full;
      n.text.textContent = name;
      g.addEventListener("click", function () { onToggle(c.code); });
      g.addEventListener("pointerenter", function (ev) { focus(c.code); showTip(c.code, ev); });
      g.addEventListener("pointermove", function (ev) { showTip(c.code, ev); });
      g.addEventListener("pointerleave", function () { focus(null); tip.hidden = true; });
    });

    function place() {
      data.courses.forEach(function (c) {
        var n = nodes[c.code];
        n.g.style.display = isShown(c.code) ? "" : "none";
        if (isShown(c.code)) n.g.setAttribute("transform", "translate(" + n.x + "," + n.y + ")");
      });
      Array.prototype.forEach.call(gHead.querySelectorAll("[data-e]"), function (t) { t.style.display = showE ? "" : "none"; });
      edges.forEach(function (e) {
        if (!isShown(e.from) || !isShown(e.to)) return;
        var a = nodes[e.from], b = nodes[e.to];
        var y1 = a.y + NODE_H / 2, y2 = b.y + NODE_H / 2, d;
        if (a.col === b.col) {
          var x = a.x;
          d = "M" + x + "," + y1 + " C" + (x - 34) + "," + y1 + " " + (x - 34) + "," + y2 + " " + x + "," + y2;
        } else if (b.col > a.col) {
          var x1 = a.x + NODE_W, x2 = b.x, m = (x2 - x1) / 2;
          d = "M" + x1 + "," + y1 + " C" + (x1 + m) + "," + y1 + " " + (x2 - m) + "," + y2 + " " + x2 + "," + y2;
        } else {
          var sx = a.x, tx = b.x + NODE_W, mm = (sx - tx) / 2;
          d = "M" + sx + "," + y1 + " C" + (sx - mm) + "," + y1 + " " + (tx + mm) + "," + y2 + " " + tx + "," + y2;
        }
        e.el.setAttribute("d", d);
      });
    }
    place();

    // ---- 狀態 ----
    var state = null;
    var NODE_STYLE = {
      taken: { fill: "#1f2328", stroke: "#1f2328", text: "#ffffff", dash: "" },
      suggest: { fill: "#e3f4ec", stroke: "#1a7f5a", text: "#123d2c", dash: "", w: 2 },
      can: { fill: "#ffffff", stroke: "#c9ccc6", text: "#1f2328", dash: "" },
      locked: { fill: "#f6f6f4", stroke: "#b4b8bf", text: "#8a8f96", dash: "3 2" },
      other: { fill: "#f0f0ed", stroke: "#d9dbd6", text: "#6b7078", dash: "" },
      dim: { fill: "#f4f4f1", stroke: "#e2e3df", text: "#8a8f96", dash: "", op: 0.45 }
    };
    var EDGE_STYLE = {
      walked: { stroke: "#1f2328", w: 2.4, op: 0.9, marker: "tarrow-k" },
      suggest: { stroke: "#1a7f5a", w: 2.4, op: 0.95, marker: "tarrow-g" },
      locked: { stroke: "#8a8f96", w: 1.3, op: 0.8, dash: "4 3", marker: "tarrow" },
      idle: { stroke: "#8a8f96", w: 1.3, op: 0.8 }
    };
    var last = null;
    function update(taken, rec, plan) {
      last = { taken: taken, rec: rec, plan: plan };
      state = Logic.treeState(data, taken, rec, edges, plan);
      shown = state.show;
      layout(); place();
      var empty = !Object.keys(shown).some(isShown);
      svg.style.display = empty ? "none" : "";
      if (emptyEl) emptyEl.hidden = !empty;
      data.courses.forEach(function (c) {
        var st = NODE_STYLE[state.node[c.code]], n = nodes[c.code];
        n.rect.setAttribute("fill", st.fill);
        n.rect.setAttribute("stroke", st.stroke);
        n.rect.setAttribute("stroke-width", st.w || 1.2);
        n.rect.setAttribute("stroke-dasharray", st.dash);
        n.text.setAttribute("fill", st.text);
        n.g.style.opacity = st.op || 1;
      });
      edges.forEach(function (e, i) { styleEdge(e, state.edge[i], 1); });
      edges.forEach(function (e, i) { if (state.edge[i] !== "hidden") gEdges.appendChild(e.el); });
    }
    function styleEdge(e, kind, dim) {
      var vis = isShown(e.from) && isShown(e.to);
      if (kind === "hidden" || !vis) { e.el.style.display = "none"; return; }
      e.el.style.display = "";
      var s = EDGE_STYLE[kind];
      var prereq = e.kind === "prereq";
      e.el.setAttribute("stroke", s.stroke);
      e.el.setAttribute("stroke-width", s.w);
      e.el.setAttribute("stroke-opacity", s.op * dim);
      e.el.setAttribute("stroke-dasharray", prereq ? "4 3" : (s.dash || ""));
      e.el.setAttribute("marker-end", "url(#" + (s.marker || "tarrow") + ")");
    }
    // 滑鼠移到一門課上：顯示它的全部連線（平常沒畫的用灰色）
    function focus(code) {
      if (!state) return;
      edges.forEach(function (e, i) {
        var mine = code && (e.from === code || e.to === code);
        if (!code) { styleEdge(e, state.edge[i], 1); return; }
        if (mine) {
          styleEdge(e, state.edge[i] === "hidden" ? "idle" : state.edge[i], 1);
          gEdges.appendChild(e.el);
        } else styleEdge(e, state.edge[i], 0.2);
      });
    }
    function showTip(code, ev) {
      tip.innerHTML = describe(code, state ? state.node[code] : null);
      tip.hidden = false;
      var box = tip.parentNode.getBoundingClientRect();
      var x = ev.clientX - box.left + tip.parentNode.scrollLeft + 14, y = ev.clientY - box.top + tip.parentNode.scrollTop + 14;
      if (ev.clientX - box.left + 320 > box.width) x -= 330;
      tip.style.left = x + "px"; tip.style.top = y + "px";
    }

    return {
      update: update,
      setShowE: function (v) { showE = v; if (last) update(last.taken, last.rec, last.plan); }
    };
  }

  root.Tree = { create: create };
})(window);
