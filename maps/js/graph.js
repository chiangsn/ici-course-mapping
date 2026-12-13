// 浮動地圖：能力是大圓（固定在畫面四周，可拖），課程是小圓，會被它算進的能力拉過去。
// 上方可以切換「第一、二層」（三軌＋兩個微學程）和「第三層」（五種永續能力）。
// 不用外部套件，自己寫一個簡單的力學模擬。
(function (root) {
  var NS = "http://www.w3.org/2000/svg";
  var W = 1000, H = 720;
  var COLOR = { SS: "#2f855a", GG: "#2b6cb0", DA: "#805ad5", AI: "#dd6b20", SUS: "#0f8a8a",
                "系統思考": "#2c7a7b", "預測": "#c53030", "規範": "#6b46c1", "策略": "#b7791f", "人際協作": "#2b6cb0" };
  var STATE_FILL = { taken: "#1f2328", can: "#1a7f5a", locked: "#ffffff", other: "#e6e7e3" };
  var SLOTS = [[190, 180], [500, 110], [810, 180], [800, 560], [200, 560]];
  var SLOT12 = { SS: 0, GG: 1, DA: 2, AI: 3, SUS: 4 };

  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function create(svg, tip, data, T, onToggle, describe) {
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var defs = el("defs", {}, svg);
    var marker = el("marker", { id: "arrow", viewBox: "0 0 10 10", refX: "10", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" }, defs);
    el("path", { d: "M0,0 L10,5 L0,10 z", fill: "#6b7280" }, marker);
    var gLinks = el("g", {}, svg), gNodes = el("g", {}, svg), gLabels = el("g", {}, svg), gHubs = el("g", {}, svg);

    var showE = false, mode = "L12";
    var hubs = [], courses = [], nodeById = {}, links = [];

    function addHub(key, label, layer, slot) {
      var p = SLOTS[slot];
      var h = { id: "H-" + key, key: key, hub: true, layer: layer, label: label, x: p[0], y: p[1], fx: p[0], fy: p[1], r: 48 };
      hubs.push(h); nodeById[h.id] = h;
    }
    data.tracks.forEach(function (t) { addHub(t, T.trackName[t], "L12", SLOT12[t]); });
    data.programs.forEach(function (p) { addHub(p.id, (T.hubProg && T.hubProg[p.id]) || p.id, "L12", SLOT12[p.id]); });
    (data.competencies || []).forEach(function (c, i) { addHub(c.name, T.compName ? T.compName(c.name) : c.name, "L3", i % SLOTS.length); });

    data.courses.forEach(function (c) {
      var n = { id: c.code, course: c, r: 5 + c.credits * 1.6, vx: 0, vy: 0, keys: { L12: [], L3: [] } };
      if (c.category === "群A" || c.category === "群B") c.tracks.forEach(function (t) { n.keys.L12.push(t); });
      Object.keys(c.programs).forEach(function (pid) { n.keys.L12.push(pid); });
      Object.keys(c.comp || {}).forEach(function (k) { if (nodeById["H-" + k]) n.keys.L3.push(k); });
      var ks = n.keys.L12.length ? n.keys.L12 : (c.foundation || []);
      if (ks.length) {
        var sx = 0, sy = 0;
        ks.forEach(function (k) { var h = nodeById["H-" + k]; sx += h.x; sy += h.y; });
        n.x = sx / ks.length; n.y = sy / ks.length;
      } else if (c.code.charAt(0) === "E") { var a = Math.random() * Math.PI * 2; n.x = W / 2 + Math.cos(a) * 420; n.y = H / 2 + Math.sin(a) * 280; }
      else { n.x = W / 2; n.y = H / 2; }
      n.x += (Math.random() - 0.5) * 60; n.y += (Math.random() - 0.5) * 60;
      courses.push(n); nodeById[n.id] = n;
      n.keys.L12.forEach(function (k) {
        links.push({ s: n, t: nodeById["H-" + k], kind: "hub", layer: "L12", key: k, len: 95, k: 0.05 });
      });
      // 必修是三軌共同基礎（R20）：連到三軌，但不計學分（虛線）
      (c.foundation || []).forEach(function (t) {
        links.push({ s: n, t: nodeById["H-" + t], kind: "foundation", layer: "L12", key: t, len: 150, k: 0.03 });
      });
      // 第三層：主要＝實線、部分＝細虛線（拉力也比較弱）
      n.keys.L3.forEach(function (k) {
        var main = c.comp[k] === "主要";
        links.push({ s: n, t: nodeById["H-" + k], kind: main ? "main" : "part", layer: "L3", key: k, len: main ? 90 : 170, k: main ? 0.05 : 0.012 });
      });
    });
    data.courses.forEach(function (c) {
      c.prereqs.forEach(function (p) { links.push({ s: nodeById[p], t: nodeById[c.code], kind: "prereq", len: 70, k: 0.05 }); });
    });

    function visible(n) {
      if (n.hub) return n.layer === mode;
      return showE || n.course.code.charAt(0) !== "E";
    }
    function linkVisible(l) { return (!l.layer || l.layer === mode) && visible(l.s) && visible(l.t); }

    // ---- 畫出元素 ----
    links.forEach(function (l) {
      l.el = el("line", {}, gLinks);
      if (l.kind === "prereq") { l.el.setAttribute("stroke", "#6b7280"); l.el.setAttribute("stroke-dasharray", "4 3"); l.el.setAttribute("marker-end", "url(#arrow)"); l.el.setAttribute("stroke-width", "1.3"); }
      else l.el.setAttribute("stroke", COLOR[l.key] || "#9aa0a6");
      if (l.kind === "foundation") l.el.setAttribute("stroke-dasharray", "6 4");
      if (l.kind === "part") l.el.setAttribute("stroke-dasharray", "3 3");
    });
    hubs.forEach(function (h) {
      var g = el("g", { "class": "node" }, gHubs);
      var col = COLOR[h.key] || "#555";
      h.bg = el("circle", { r: h.r, fill: "#ffffff", stroke: col, "stroke-width": 2, "stroke-opacity": 0.35 }, g);
      var circ = 2 * Math.PI * h.r;
      h.arc = el("circle", { r: h.r, fill: "none", stroke: col, "stroke-width": 6, "stroke-dasharray": "0 " + circ, transform: "rotate(-90)" }, g);
      h.circ = circ;
      h.t1 = el("text", { "class": "hub-label", y: -4, fill: col }, g);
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
      // 英文課名比較長，能放的字數多一點（太長的截斷，完整課名在滑鼠提示裡）
      var nm = window.I18N ? window.I18N.pick(n.course.name, n.course.nameEn) : n.course.name, max = T.lang === "en" ? 24 : 14;
      n.label.textContent = nm.length > max ? nm.slice(0, max - 1) + "…" : nm;
      bindPointer(g, n);
    });

    // ---- 狀態 ----
    var last = null, goalSet = {}, goalCodes = null;
    function update(taken, rec, plan) {
      last = { taken: taken, rec: rec, plan: plan };
      var set = {}, state = {};
      taken.forEach(function (k) { set[k] = true; });
      goalSet = {}; goalCodes = null;
      if (plan && plan.goals.length) {
        plan.goals.forEach(function (g) { goalSet[g.slice(2)] = true; });
        goalCodes = {};
        plan.can.forEach(function (x) { state[x.code] = "can"; goalCodes[x.code] = true; });
        plan.locked.forEach(function (x) { state[x.code] = "locked"; goalCodes[x.code] = true; });
      } else {
        rec.can.forEach(function (x) { state[x.code] = "can"; });
        rec.locked.forEach(function (x) { state[x.code] = "locked"; });
      }
      courses.forEach(function (n) {
        var st = set[n.id] ? "taken" : (state[n.id] || "other");
        n.state = st;
        n.faded = goalCodes && !set[n.id] && !goalCodes[n.id];
        n.circle.setAttribute("fill", STATE_FILL[st]);
        var ks = n.keys[mode];
        var stroke = ks.length ? COLOR[ks[0]] : "#9aa0a6";
        n.circle.setAttribute("stroke", st === "locked" ? "#9aa0a6" : stroke);
        n.circle.setAttribute("stroke-dasharray", st === "locked" ? "3 2" : "");
        n.el.style.opacity = n.faded ? 0.18 : 1;
        n.label.style.opacity = n.faded ? 0.15 : 1;
      });
      links.forEach(function (l) {
        if (l.kind === "prereq") { l.el.style.opacity = (l.s.faded || l.t.faded) ? 0.15 : 1; return; }
        var on = l.s.state === "taken";
        var op, w;
        if (l.kind === "foundation") { op = on ? 0.75 : 0.45; w = on ? 1.8 : 1.3; }
        else if (l.kind === "part") { op = on ? 0.6 : 0.15; w = on ? 1.4 : 1; }
        else { op = on ? 0.85 : 0.25; w = on ? 2.2 : 1; }
        if (l.s.faded) op *= 0.25;
        l.el.setAttribute("stroke-opacity", op);
        l.el.setAttribute("stroke-width", w);
      });
      var ab = rec.abilities;
      hubs.forEach(function (h) {
        var frac = 0, done = false;
        if (ab.tracks[h.key]) {
          var tr = ab.tracks[h.key];
          frac = (Math.min(tr["群A"].got, 6) + Math.min(tr["群B"].got, 9)) / (tr["群A"].need + tr["群B"].need);
          done = tr.reached;
          h.t2.textContent = "A " + tr["群A"].got + "/" + tr["群A"].need + "　B " + tr["群B"].got + "/" + tr["群B"].need;
          h.t3.textContent = done ? T.hubReached : "";
        } else if (ab.programs[h.key]) {
          var p = ab.programs[h.key], got = 0, need = 0;
          p.order.forEach(function (k) { got += Math.min(p.parts[k].got, p.parts[k].need); need += p.parts[k].need; });
          frac = need ? got / need : 0; done = p.done;
          h.t2.textContent = p.order.map(function (k) { return (T.lang === "en" ? T.show("part", k).slice(0, 3) + " " : k.charAt(0)) + p.parts[k].got + "/" + p.parts[k].need; }).join(" ");
          h.t3.textContent = done ? T.hubProgramDone : "";
        } else if (ab.comps[h.key]) {
          var cp = ab.comps[h.key];
          frac = cp.main.length ? 1 : (cp.part.length ? 0.25 : 0);
          done = cp.main.length > 0;
          h.t2.textContent = T.hubComp(cp.main.length, cp.part.length);
          h.t3.textContent = done ? T.hubHasMain : "";
        }
        h.arc.setAttribute("stroke-dasharray", (h.circ * Math.min(1, frac)) + " " + h.circ);
        h.bg.setAttribute("fill", done ? "#f0faf4" : "#ffffff");
        var isGoal = goalSet[h.key];
        h.bg.setAttribute("stroke-width", isGoal ? 5 : 2);
        h.bg.setAttribute("stroke-opacity", isGoal ? 0.9 : 0.35);
        h.el.style.opacity = goalCodes && !isGoal ? 0.45 : 1;
      });
    }

    function applyVisibility() {
      hubs.forEach(function (h) { h.el.style.display = visible(h) ? "" : "none"; });
      courses.forEach(function (n) {
        var v = visible(n);
        n.el.style.display = v ? "" : "none";
        n.label.style.display = v ? "" : "none";
      });
      links.forEach(function (l) { l.el.style.display = linkVisible(l) ? "" : "none"; });
    }

    // ---- 力學模擬 ----
    var alpha = 1, running = false;
    function tick() {
      var vis = courses.filter(visible);
      var vh = hubs.filter(visible);
      var all = vis.concat(vh);
      for (var i = 0; i < all.length; i++) {
        var a = all[i];
        for (var j = i + 1; j < all.length; j++) {
          var b = all[j];
          var dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy + 0.01, d = Math.sqrt(d2);
          var minD = a.r + b.r + ((a.hub || b.hub) ? 34 : 18);
          var f = Math.min(1700 / d2, 4);
          if (d < minD) f += (minD - d) * 0.5 / d;
          var fx = dx / d * f * alpha, fy = dy / d * f * alpha;
          if (!a.hub) { a.vx -= fx; a.vy -= fy; }
          if (!b.hub) { b.vx += fx; b.vy += fy; }
        }
      }
      links.forEach(function (l) {
        if (!linkVisible(l)) return;
        var dx = l.t.x - l.s.x, dy = l.t.y - l.s.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
        var k = (d - l.len) * l.k * alpha;
        var fx = dx / d * k, fy = dy / d * k;
        if (!l.s.hub) { l.s.vx += fx; l.s.vy += fy; }
        if (!l.t.hub) { l.t.vx -= fx; l.t.vy -= fy; }
      });
      vis.forEach(function (n) {
        var linked = n.keys[mode].length || (mode === "L12" && (n.course.foundation || []).length);
        var g = linked ? 0.002 : 0.006;
        n.vx += (W / 2 - n.x) * g * alpha; n.vy += (H / 2 - n.y) * g * alpha;
        if (n.dragging) { n.vx = 0; n.vy = 0; return; }
        n.vx *= 0.82; n.vy *= 0.82;
        var sp = Math.sqrt(n.vx * n.vx + n.vy * n.vy);
        if (sp > 12) { n.vx *= 12 / sp; n.vy *= 12 / sp; }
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
        if (!linkVisible(l)) return;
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
      links.forEach(function (l) { if (linkVisible(l) && (l.s === n || l.t === n)) { keep[l.s.id] = true; keep[l.t.id] = true; } });
      courses.forEach(function (c) { var d = !keep[c.id]; c.el.classList.toggle("dim", d); c.label.classList.toggle("dim", d); });
      links.forEach(function (l) { l.el.classList.toggle("dim", !(l.s === n || l.t === n)); });
    }
    function showTip(n, e) {
      tip.innerHTML = n.hub ? "<div class='t-name'>" + n.label + "</div>" : describe(n.id, n.state);
      tip.hidden = false;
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
      setShowE: function (v) { showE = v; applyVisibility(); heat(0.6); },
      setMode: function (m) {
        if (m === mode) return;
        mode = m; applyVisibility();
        if (last) update(last.taken, last.rec, last.plan);
        heat(0.9);
      },
      getMode: function () { return mode; }
    };
  }

  root.Graph = { create: create, COLOR: COLOR, STATE_FILL: STATE_FILL };
})(window);
