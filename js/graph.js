// 浮動地圖：能力是大圓（固定在畫面四周，可拖），課程是小圓，會被它算進的能力拉過去。
// 不用外部套件，自己寫一個簡單的力學模擬。
(function (root) {
  var NS = "http://www.w3.org/2000/svg";
  var W = 1000, H = 720;
  var COLOR = { SS: "#2f855a", GG: "#2b6cb0", DA: "#805ad5", AI: "#dd6b20", SUS: "#0f8a8a" };
  var STATE_FILL = { taken: "#1f2328", can: "#1a7f5a", locked: "#ffffff", other: "#e6e7e3" };
  var HUB_POS = { SS: [190, 180], GG: [500, 110], DA: [810, 180], AI: [800, 560], SUS: [200, 560] };

  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function create(svg, tip, data, T, onToggle) {
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var defs = el("defs", {}, svg);
    var marker = el("marker", { id: "arrow", viewBox: "0 0 10 10", refX: "10", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" }, defs);
    el("path", { d: "M0,0 L10,5 L0,10 z", fill: "#6b7280" }, marker);
    var gLinks = el("g", {}, svg), gNodes = el("g", {}, svg), gLabels = el("g", {}, svg), gHubs = el("g", {}, svg);

    var showE = false;
    var hubs = [], courses = [], nodeById = {}, links = [];

    data.tracks.forEach(function (t) {
      hubs.push({ id: "H-" + t, key: t, hub: true, label: T.trackName[t], x: HUB_POS[t][0], y: HUB_POS[t][1], fx: HUB_POS[t][0], fy: HUB_POS[t][1], r: 48 });
    });
    data.programs.forEach(function (p) {
      var short = p.id === "AI" ? "AI 微學程" : "永續微學程";
      hubs.push({ id: "H-" + p.id, key: p.id, hub: true, label: short, x: HUB_POS[p.id][0], y: HUB_POS[p.id][1], fx: HUB_POS[p.id][0], fy: HUB_POS[p.id][1], r: 48 });
    });
    hubs.forEach(function (h) { nodeById[h.id] = h; });

    data.courses.forEach(function (c) {
      var n = { id: c.code, course: c, r: 5 + c.credits * 1.6, vx: 0, vy: 0, hubKeys: [] };
      if (c.category === "群A" || c.category === "群B") c.tracks.forEach(function (t) { n.hubKeys.push(t); });
      Object.keys(c.programs).forEach(function (pid) { n.hubKeys.push(pid); });
      var sx = 0, sy = 0;
      n.hubKeys.forEach(function (k) { sx += HUB_POS[k][0]; sy += HUB_POS[k][1]; });
      if (n.hubKeys.length) { n.x = sx / n.hubKeys.length; n.y = sy / n.hubKeys.length; }
      else if (c.code.charAt(0) === "E") { var a = Math.random() * Math.PI * 2; n.x = W / 2 + Math.cos(a) * 420; n.y = H / 2 + Math.sin(a) * 280; }
      else { n.x = W / 2; n.y = H / 2; }
      n.x += (Math.random() - 0.5) * 60; n.y += (Math.random() - 0.5) * 60;
      courses.push(n); nodeById[n.id] = n;
      n.hubKeys.forEach(function (k) {
        var kind = (c.category === "群A" || c.category === "群B") && data.tracks.indexOf(k) >= 0 ? c.category : c.programs[k];
        links.push({ s: n, t: nodeById["H-" + k], kind: "hub", key: k, len: 95, label: kind });
      });
      // 必修是三軌共同基礎（R20）：連到三軌，但不計學分（灰色虛線）
      (c.foundation || []).forEach(function (t) {
        links.push({ s: n, t: nodeById["H-" + t], kind: "foundation", key: t, len: 170 });
      });
    });
    data.courses.forEach(function (c) {
      c.prereqs.forEach(function (p) { links.push({ s: nodeById[p], t: nodeById[c.code], kind: "prereq", len: 70 }); });
    });

    function visible(n) { return n.hub || showE || n.course.code.charAt(0) !== "E"; }

    // ---- 畫出元素 ----
    links.forEach(function (l) {
      l.el = el("line", {}, gLinks);
      if (l.kind === "prereq") { l.el.setAttribute("stroke", "#6b7280"); l.el.setAttribute("stroke-dasharray", "4 3"); l.el.setAttribute("marker-end", "url(#arrow)"); l.el.setAttribute("stroke-width", "1.3"); }
      else if (l.kind === "foundation") { l.el.setAttribute("stroke", COLOR[l.key]); l.el.setAttribute("stroke-dasharray", "2 4"); }
      else { l.el.setAttribute("stroke", COLOR[l.key]); }
    });
    hubs.forEach(function (h) {
      var g = el("g", { "class": "node" }, gHubs);
      h.bg = el("circle", { r: h.r, fill: "#ffffff", stroke: COLOR[h.key], "stroke-width": 2, "stroke-opacity": 0.35 }, g);
      var circ = 2 * Math.PI * h.r;
      h.arc = el("circle", { r: h.r, fill: "none", stroke: COLOR[h.key], "stroke-width": 6, "stroke-dasharray": "0 " + circ, transform: "rotate(-90)" }, g);
      h.circ = circ;
      h.t1 = el("text", { "class": "hub-label", y: -4, fill: COLOR[h.key] }, g);
      h.t1.textContent = h.label;
      h.t2 = el("text", { "class": "hub-sub", y: 12 }, g);
      h.t3 = el("text", { "class": "hub-sub", y: 25 }, g);
      h.el = g; bindPointer(g, h);
    });
    courses.forEach(function (n) {
      var g = el("g", { "class": "node" }, gNodes);
      n.circle = el("circle", { r: n.r, "stroke-width": 1.5 }, g);
      n.el = g;
      n.label = el("text", { "class": "label", x: n.r + 3, y: 4 }, gLabels);
      n.label.textContent = n.course.name.length > 14 ? n.course.name.slice(0, 13) + "…" : n.course.name;
      bindPointer(g, n);
    });

    // ---- 狀態 ----
    var info = {};
    function update(taken, rec) {
      info = {};
      var set = {};
      taken.forEach(function (k) { set[k] = true; });
      rec.can.forEach(function (x) { info[x.code] = { state: "can", lines: x.reasons }; });
      rec.locked.forEach(function (x) { info[x.code] = { state: "locked", lines: [T.missingPrereq(x.missingNames)] }; });
      rec.other.forEach(function (x) { info[x.code] = { state: "other", lines: [] }; });
      courses.forEach(function (n) {
        var st = set[n.id] ? "taken" : (info[n.id] ? info[n.id].state : "other");
        if (set[n.id]) info[n.id] = { state: "taken", lines: [T.legendTaken] };
        n.state = st;
        n.circle.setAttribute("fill", STATE_FILL[st]);
        var stroke = n.hubKeys.length ? COLOR[n.hubKeys[0]] : "#9aa0a6";
        n.circle.setAttribute("stroke", st === "locked" ? "#9aa0a6" : stroke);
        n.circle.setAttribute("stroke-dasharray", st === "locked" ? "3 2" : "");
      });
      links.forEach(function (l) {
        if (l.kind === "prereq") return;
        var on = l.s.state === "taken";
        if (l.kind === "foundation") { l.el.setAttribute("stroke-opacity", on ? 0.6 : 0.2); l.el.setAttribute("stroke-width", on ? 1.6 : 1); return; }
        l.el.setAttribute("stroke-opacity", on ? 0.85 : 0.22);
        l.el.setAttribute("stroke-width", on ? 2.2 : 1);
      });
      var ab = rec.abilities;
      hubs.forEach(function (h) {
        var parts, done;
        if (ab.tracks[h.key]) {
          var tr = ab.tracks[h.key];
          parts = [["群A", tr["群A"]], ["群B", tr["群B"]]]; done = tr.reached;
          h.t2.textContent = "A " + tr["群A"].got + "/" + tr["群A"].need + "　B " + tr["群B"].got + "/" + tr["群B"].need;
          h.t3.textContent = done ? "✓ 達到認定" : "";
        } else {
          var p = ab.programs[h.key];
          parts = p.order.map(function (k) { return [k, p.parts[k]]; }); done = p.done;
          h.t2.textContent = parts.map(function (x) { return x[0].charAt(0) + x[1].got + "/" + x[1].need; }).join(" ");
          h.t3.textContent = done ? "✓ 各類達標" : "";
        }
        var got = 0, need = 0;
        parts.forEach(function (x) { got += Math.min(x[1].got, x[1].need); need += x[1].need; });
        var len = h.circ * (need ? got / need : 0);
        h.arc.setAttribute("stroke-dasharray", len + " " + h.circ);
        h.bg.setAttribute("fill", done ? "#f0faf4" : "#ffffff");
      });
    }

    function applyVisibility() {
      courses.forEach(function (n) {
        var v = visible(n);
        n.el.style.display = v ? "" : "none";
        n.label.style.display = v ? "" : "none";
      });
      links.forEach(function (l) { l.el.style.display = visible(l.s) && visible(l.t) ? "" : "none"; });
    }

    // ---- 力學模擬 ----
    var alpha = 1, running = false;
    function tick() {
      var vis = courses.filter(visible);
      var all = vis.concat(hubs);
      for (var i = 0; i < all.length; i++) {
        var a = all[i];
        for (var j = i + 1; j < all.length; j++) {
          var b = all[j];
          var dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy + 0.01, d = Math.sqrt(d2);
          var minD = a.r + b.r + ((a.hub || b.hub) ? 34 : 18);
          var f = 1700 / d2;
          if (d < minD) f += (minD - d) * 0.5 / d;
          var fx = dx / d * f * alpha, fy = dy / d * f * alpha;
          if (!a.hub) { a.vx -= fx; a.vy -= fy; }
          if (!b.hub) { b.vx += fx; b.vy += fy; }
        }
      }
      links.forEach(function (l) {
        if (!visible(l.s) || !visible(l.t)) return;
        var dx = l.t.x - l.s.x, dy = l.t.y - l.s.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
        var k = (d - l.len) * 0.05 * alpha;
        var fx = dx / d * k, fy = dy / d * k;
        if (!l.s.hub) { l.s.vx += fx; l.s.vy += fy; }
        if (!l.t.hub) { l.t.vx -= fx; l.t.vy -= fy; }
      });
      vis.forEach(function (n) {
        var g = n.hubKeys.length ? 0.002 : 0.006;
        n.vx += (W / 2 - n.x) * g * alpha; n.vy += (H / 2 - n.y) * g * alpha;
        if (n.dragging) { n.vx = 0; n.vy = 0; return; }
        n.vx *= 0.82; n.vy *= 0.82;
        n.x += n.vx; n.y += n.vy;
        n.x = Math.max(n.r + 4, Math.min(W - n.r - 90, n.x));
        n.y = Math.max(n.r + 4, Math.min(H - n.r - 4, n.y));
      });
      hubs.forEach(function (h) { h.x = h.fx; h.y = h.fy; });
      draw();
      alpha *= 0.985;
      if (alpha > 0.01) requestAnimationFrame(tick); else running = false;
    }
    function heat(a) { alpha = Math.max(alpha, a); if (!running) { running = true; requestAnimationFrame(tick); } }
    function draw() {
      links.forEach(function (l) {
        var x1 = l.s.x, y1 = l.s.y, x2 = l.t.x, y2 = l.t.y;
        if (l.kind === "prereq") {
          var dx = x2 - x1, dy = y2 - y1, d = Math.sqrt(dx * dx + dy * dy) || 1;
          x1 += dx / d * l.s.r; y1 += dy / d * l.s.r; x2 -= dx / d * (l.t.r + 2); y2 -= dy / d * (l.t.r + 2);
        }
        l.el.setAttribute("x1", x1); l.el.setAttribute("y1", y1); l.el.setAttribute("x2", x2); l.el.setAttribute("y2", y2);
      });
      hubs.forEach(function (h) { h.el.setAttribute("transform", "translate(" + h.x + "," + h.y + ")"); });
      courses.forEach(function (n) {
        n.el.setAttribute("transform", "translate(" + n.x + "," + n.y + ")");
        n.label.setAttribute("transform", "translate(" + n.x + "," + n.y + ")");
      });
    }

    // ---- 拖曳、點擊、提示 ----
    function toSvg(evt) {
      var pt = svg.createSVGPoint(); pt.x = evt.clientX; pt.y = evt.clientY;
      return pt.matrixTransform(svg.getScreenCTM().inverse());
    }
    function bindPointer(g, n) {
      g.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        g.setPointerCapture(e.pointerId);
        var p = toSvg(e);
        n.drag = { sx: e.clientX, sy: e.clientY, ox: n.x - p.x, oy: n.y - p.y, moved: false };
      });
      g.addEventListener("pointermove", function (e) {
        if (!n.drag) { showTip(n, e); return; }
        if (Math.abs(e.clientX - n.drag.sx) + Math.abs(e.clientY - n.drag.sy) > 4) n.drag.moved = true;
        if (!n.drag.moved) return;
        var p = toSvg(e);
        n.x = p.x + n.drag.ox; n.y = p.y + n.drag.oy; n.dragging = true;
        if (n.hub) { n.fx = n.x; n.fy = n.y; }
        hideTip(); heat(0.3); draw();
      });
      g.addEventListener("pointerup", function () {
        var clicked = n.drag && !n.drag.moved;
        n.drag = null; n.dragging = false;
        if (clicked && !n.hub) onToggle(n.id);
      });
      g.addEventListener("pointerleave", function () { if (!n.drag) { hideTip(); highlight(null); } });
      g.addEventListener("pointerenter", function (e) { if (!n.drag) { highlight(n); showTip(n, e); } });
    }
    function highlight(n) {
      if (!n) {
        courses.forEach(function (c) { c.el.classList.remove("dim"); c.label.classList.remove("dim"); });
        links.forEach(function (l) { l.el.classList.remove("dim"); });
        return;
      }
      var keep = {}; keep[n.id] = true;
      links.forEach(function (l) { if (l.s === n || l.t === n) { keep[l.s.id] = true; keep[l.t.id] = true; } });
      courses.forEach(function (c) { var d = !keep[c.id]; c.el.classList.toggle("dim", d); c.label.classList.toggle("dim", d); });
      links.forEach(function (l) { l.el.classList.toggle("dim", !(l.s === n || l.t === n)); });
    }
    function showTip(n, e) {
      var html;
      if (n.hub) {
        html = "<div class='t-name'>" + n.label + "</div>";
      } else {
        var c = n.course, inf = info[n.id] || { lines: [] };
        var tags = [];
        if (c.category === "群A" || c.category === "群B") tags.push(c.tracks.join("、") + " " + c.category);
        else tags.push(c.category);
        Object.keys(c.programs).forEach(function (pid) { tags.push((pid === "AI" ? "AI 微學程" : "永續微學程") + " " + c.programs[pid]); });
        if ((c.foundation || []).length) tags.push("三軌共同基礎（不計學分）");
        else if (!n.hubKeys.length) tags.push(T.notCounted);
        var compTxt = Object.keys(c.comp || {}).map(function (k) { return k + " " + c.comp[k]; });
        if (compTxt.length) tags.push("第三層（Claude 起草）：" + compTxt.join("、"));
        html = "<div class='t-name'>" + c.code + " " + c.name + "（" + c.credits + " " + T.credit + "）</div>" +
          "<div>" + tags.join("｜") + "</div>" +
          inf.lines.map(function (s) { return "<div>• " + s + "</div>"; }).join("") +
          "<div class='t-src'>" + T.source + "：" + (c.source || "") + "｜" + T.status + "：" + (c.status || "") + "</div>";
      }
      tip.innerHTML = html; tip.hidden = false;
      var box = svg.parentNode.getBoundingClientRect();
      var x = e.clientX - box.left + 14, y = e.clientY - box.top + 14;
      if (x + 300 > box.width) x = Math.max(4, e.clientX - box.left - 310);
      tip.style.left = x + "px"; tip.style.top = y + "px";
    }
    function hideTip() { tip.hidden = true; }

    applyVisibility();
    heat(1);
    return {
      update: update,
      setShowE: function (v) { showE = v; applyVisibility(); heat(0.6); }
    };
  }

  root.Graph = { create: create, COLOR: COLOR, STATE_FILL: STATE_FILL };
})(window);
