// 計算能力地圖和推薦。純計算，不碰畫面，瀏覽器和測試（node）都用這一份。
(function (root) {
  // 顯示用的課名：英文模式有英文課名就用（js/i18n.js），沒有就中文；node 測試裡一律中文
  function nm(c) { return root.I18N ? root.I18N.pick(c.name, c.nameEn) : c.name; }
  function byCode(data) {
    var m = {};
    data.courses.forEach(function (c) { m[c.code] = c; });
    return m;
  }

  // 能力地圖：taken 是已勾課程編號的陣列
  function abilities(data, taken) {
    var map = byCode(data);
    var set = {};
    taken.forEach(function (k) { if (map[k]) set[k] = true; });
    var tracks = {};
    data.tracks.forEach(function (t) {
      tracks[t] = { "群A": { got: 0, need: data.trackRule["群A"], courses: [] },
                    "群B": { got: 0, need: data.trackRule["群B"], courses: [] } };
    });
    var programs = {};
    data.programs.forEach(function (p) {
      var parts = {};
      p.parts.forEach(function (pt) { parts[pt[0]] = { got: 0, need: pt[1], courses: [] }; });
      programs[p.id] = { name: p.name, parts: parts, order: p.parts.map(function (pt) { return pt[0]; }) };
    });
    // 必修是三軌共同基礎（R20）：只記已修幾門，不算學分
    data.tracks.forEach(function (t) { tracks[t].foundation = { taken: [], total: 0 }; });
    // 第三層：五種永續能力，記哪些已修的課是「主要」「部分」
    var comps = {};
    (data.competencies || []).forEach(function (cp) { comps[cp.name] = { main: [], part: [] }; });
    var uncounted = [];
    data.courses.forEach(function (c) {
      (c.foundation || []).forEach(function (t) {
        tracks[t].foundation.total++;
        if (set[c.code]) tracks[t].foundation.taken.push(c.code);
      });
      if (!set[c.code]) return;
      var counted = false;
      Object.keys(c.comp || {}).forEach(function (name) {
        if (!comps[name]) return;
        comps[name][c.comp[name] === "主要" ? "main" : "part"].push(c.code); counted = true;
      });
      if (c.category === "群A" || c.category === "群B") {
        c.tracks.forEach(function (t) {
          var g = tracks[t][c.category];
          g.got += c.credits; g.courses.push(c.code); counted = true;
        });
      }
      Object.keys(c.programs).forEach(function (pid) {
        var g = programs[pid].parts[c.programs[pid]];
        g.got += c.credits; g.courses.push(c.code); counted = true;
      });
      if (!counted) uncounted.push(c.code);
    });
    Object.keys(tracks).forEach(function (t) {
      tracks[t].reached = tracks[t]["群A"].got >= tracks[t]["群A"].need && tracks[t]["群B"].got >= tracks[t]["群B"].need;
    });
    Object.keys(programs).forEach(function (pid) {
      var p = programs[pid];
      p.done = p.order.every(function (k) { return p.parts[k].got >= p.parts[k].need; });
    });
    return { tracks: tracks, programs: programs, comps: comps, uncounted: uncounted };
  }

  // 這門課能補哪些缺口（還沒達到的那一格）
  function gapsFilled(data, ab, c) {
    var out = [];
    if (c.category === "群A" || c.category === "群B") {
      c.tracks.forEach(function (t) {
        var g = ab.tracks[t][c.category];
        if (g.got < g.need) out.push({ kind: "track", track: t, group: c.category, short: g.need - g.got });
      });
    }
    Object.keys(c.programs).forEach(function (pid) {
      var part = c.programs[pid];
      var g = ab.programs[pid].parts[part];
      if (g.got < g.need) out.push({ kind: "program", program: pid, part: part, short: g.need - g.got });
    });
    // 第三層（Claude 預設）：某種能力還沒有任何「主要」的課，就算缺口
    Object.keys(c.comp || {}).forEach(function (name) {
      if (c.comp[name] === "主要" && ab.comps[name] && ab.comps[name].main.length === 0)
        out.push({ kind: "comp", comp: name });
    });
    return out;
  }

  function recommend(data, taken, T) {
    var map = byCode(data);
    var set = {};
    taken.forEach(function (k) { set[k] = true; });
    var ab = abilities(data, taken);
    var progName = {};
    data.programs.forEach(function (p) { progName[p.id] = (T.progName && T.progName[p.id]) || p.name; });
    var can = [], locked = [], other = [];
    data.courses.forEach(function (c, idx) {
      if (set[c.code]) return;
      var missing = c.prereqs.filter(function (p) { return !set[p]; });
      if (missing.length) {
        locked.push({ code: c.code, missing: missing, missingNames: missing.map(function (p) { return nm(map[p]); }) });
        return;
      }
      var gaps = gapsFilled(data, ab, c);
      if (!gaps.length) { other.push({ code: c.code }); return; }
      var reasons = gaps.map(function (g) {
        if (g.kind === "track") return T.reasonTrack(g.track, g.group, g.short);
        if (g.kind === "program") return T.reasonProgram(progName[g.program], g.part, g.short);
        return T.reasonComp(g.comp);
      });
      if (c.prereqs.length) reasons.push(T.reasonPrereq(c.prereqs.map(function (p) { return nm(map[p]); })));
      can.push({ code: c.code, gaps: gaps, reasons: reasons, idx: idx });
    });
    // 排序（Claude 預設）：先比第一、二層缺口數，再比第三層缺口數，最後照課程表順序
    function core(x) { return x.gaps.filter(function (g) { return g.kind !== "comp"; }).length; }
    can.sort(function (a, b) { return core(b) - core(a) || b.gaps.length - a.gaps.length || a.idx - b.idx; });
    return { abilities: ab, can: can, locked: locked, other: other };
  }

  // ---- 樹狀圖 ----
  // 欄位：通識 → 必修 → 群A → 群B → 微學程 → 學院選修
  var COLUMNS = ["通識", "必修", "群A", "群B", "微學程", "學院選修"];
  function columnOf(c) {
    if (c.level === "通識課程") return 0;
    if (c.category === "必修") return 1;
    if (c.category === "群A") return 2;
    if (c.category === "群B") return 3;
    if (c.code.charAt(0) === "E") return 5;
    return 4;
  }

  // 線條只畫資料裡找得到根據的關係（Claude 預設，待使用者確認）：
  //   prereq：擋修（先修課 → 這門課）
  //   foundation：必修 → 群A（必修是三軌共同基礎，R20）
  //   track ：同一軌的群A → 群B（專業認定要同一軌，D-11）
  //   program：同一個微學程，前一類 → 後一類（AI：基礎→進階→應用；永續：基礎→核心→進階）
  function treeEdges(data) {
    var edges = [], seen = {};
    function add(from, to, kind, label) {
      var k = from + ">" + to;
      if (from === to || seen[k]) return;
      seen[k] = true;
      edges.push({ from: from, to: to, kind: kind, label: label });
    }
    data.courses.forEach(function (c) {
      c.prereqs.forEach(function (p) { add(p, c.code, "prereq", "擋修"); });
    });
    var A = data.courses.filter(function (c) { return c.category === "群A"; });
    // 必修 → 群A：必修是三軌共同基礎（R20），連到同軌的群A
    data.courses.forEach(function (f) {
      (f.foundation || []).forEach(function (t) {
        A.forEach(function (a) { if (a.tracks.indexOf(t) >= 0) add(f.code, a.code, "foundation", t); });
      });
    });
    var B = data.courses.filter(function (c) { return c.category === "群B"; });
    A.forEach(function (a) {
      B.forEach(function (b) {
        var shared = a.tracks.filter(function (t) { return b.tracks.indexOf(t) >= 0; });
        if (shared.length) add(a.code, b.code, "track", shared.join("、"));
      });
    });
    data.programs.forEach(function (p) {
      var order = p.parts.map(function (x) { return x[0]; });
      for (var i = 0; i + 1 < order.length; i++) {
        var lo = data.courses.filter(function (c) { return c.programs[p.id] === order[i]; });
        var hi = data.courses.filter(function (c) { return c.programs[p.id] === order[i + 1]; });
        lo.forEach(function (a) { hi.forEach(function (b) { add(a.code, b.code, "program", p.id); }); });
      }
    });
    return edges;
  }

  // ---- Skillset（學生選的目標能力）----
  // 目標代號：T:SS／T:GG／T:DA（三軌）、P:AI／P:SUS（微學程）、C:系統思考…（第三層）
  function goalList(data) {
    var out = [];
    data.tracks.forEach(function (t) { out.push({ id: "T:" + t, layer: 1, key: t }); });
    data.programs.forEach(function (p) { out.push({ id: "P:" + p.id, layer: 2, key: p.id, name: p.name }); });
    (data.competencies || []).forEach(function (c) { out.push({ id: "C:" + c.name, layer: 3, key: c.name, name: c.full }); });
    return out;
  }

  // 朝選的目標，還沒修的課裡哪些能補上（每門附理由）；擋修沒滿足的另外列
  //   三軌：該軌群A／群B 還沒滿的那一類的課
  //   微學程：還沒滿的那一類的課
  //   第三層（Claude 預設）：這項能力是「主要」的課，不管已經修過幾門
  function goalPlan(data, taken, goals, T) {
    var map = byCode(data), set = {};
    taken.forEach(function (k) { set[k] = true; });
    var ab = abilities(data, taken);
    var progName = {};
    data.programs.forEach(function (p) { progName[p.id] = (T.progName && T.progName[p.id]) || p.name; });
    var found = {}, order = [];
    function hit(c, goalId, reason) {
      if (set[c.code]) return;
      if (!found[c.code]) { found[c.code] = { code: c.code, goals: [], reasons: [] }; order.push(c.code); }
      if (found[c.code].goals.indexOf(goalId) < 0) found[c.code].goals.push(goalId);
      if (found[c.code].reasons.indexOf(reason) < 0) found[c.code].reasons.push(reason);
    }
    var status = goals.map(function (g) {
      var kind = g.charAt(0), key = g.slice(2);
      if (kind === "T" && ab.tracks[key]) {
        var tr = ab.tracks[key];
        ["群A", "群B"].forEach(function (grp) {
          var x = tr[grp];
          if (x.got >= x.need) return;
          data.courses.forEach(function (c) {
            if (c.category === grp && c.tracks.indexOf(key) >= 0) hit(c, g, T.reasonTrack(key, grp, x.need - x.got));
          });
        });
        // 必修是三軌共同基礎（R20）：還沒修的必修也標成朝目標，但不算進群A／群B 學分
        data.courses.forEach(function (c) {
          if ((c.foundation || []).indexOf(key) >= 0) hit(c, g, T.reasonFoundation);
        });
        return { id: g, done: tr.reached };
      }
      if (kind === "P" && ab.programs[key]) {
        var pr = ab.programs[key];
        pr.order.forEach(function (part) {
          var x = pr.parts[part];
          if (x.got >= x.need) return;
          data.courses.forEach(function (c) {
            if (c.programs[key] === part) hit(c, g, T.reasonProgram(progName[key], part, x.need - x.got));
          });
        });
        return { id: g, done: pr.done };
      }
      if (kind === "C" && ab.comps[key]) {
        data.courses.forEach(function (c) {
          if ((c.comp || {})[key] === "主要") hit(c, g, T.reasonGoalComp(key));
        });
        return { id: g, done: false, main: ab.comps[key].main.length };
      }
      return { id: g, done: false };
    });
    var can = [], locked = [];
    order.forEach(function (code, idx) {
      var item = found[code], c = map[code];
      var missing = c.prereqs.filter(function (p) { return !set[p]; });
      if (missing.length) {
        item.missingNames = missing.map(function (p) { return nm(map[p]); });
        locked.push(item);
      } else {
        if (c.prereqs.length) item.reasons.push(T.reasonPrereq(c.prereqs.map(function (p) { return nm(map[p]); })));
        item.idx = data.courses.indexOf(c);
        can.push(item);
      }
    });
    // 排序（Claude 預設）：同時補越多個目標的越前面，再照課程表順序
    can.sort(function (a, b) { return b.goals.length - a.goals.length || a.idx - b.idx; });
    return { goals: goals, status: status, can: can, locked: locked };
  }

  // 每門課在樹狀圖上的狀態，以及每條線的狀態
  //   沒選 skillset：課＝taken 已修／suggest 建議（可以修、補缺口、和已修的課有線連著）／can／locked／other
  //   有選 skillset：課＝taken／suggest（朝目標、可以修）／locked（朝目標、擋修沒滿足）／dim（和目標無關）
  //   線：walked 兩端都修過／suggest 兩端都是已修或建議的課／locked 通往還不能修的課的擋修線／hidden 不畫
  //   （使用者要求：只畫和已勾的課、或選的 skillset 有關的線；滑鼠移上去才看到一門課的全部線）
  function treeState(data, taken, rec, edges, plan) {
    var set = {}, can = {}, locked = {};
    taken.forEach(function (k) { set[k] = true; });
    var node = {};
    var goalMode = plan && plan.goals.length;
    if (goalMode) {
      var gCan = {}, gLocked = {};
      plan.can.forEach(function (x) { gCan[x.code] = true; });
      plan.locked.forEach(function (x) { gLocked[x.code] = true; });
      data.courses.forEach(function (c) {
        var k = c.code;
        node[k] = set[k] ? "taken" : gCan[k] ? "suggest" : gLocked[k] ? "locked" : "dim";
      });
    } else {
      rec.can.forEach(function (x) { can[x.code] = true; });
      rec.locked.forEach(function (x) { locked[x.code] = true; });
      var suggest = {};
      edges.forEach(function (e) {
        if (set[e.from] && can[e.to]) suggest[e.to] = true;
        if (set[e.to] && can[e.from] && e.kind !== "prereq") suggest[e.from] = true; // 中間缺的課
      });
      data.courses.forEach(function (c) {
        var k = c.code;
        node[k] = set[k] ? "taken" : suggest[k] ? "suggest" : can[k] ? "can" : locked[k] ? "locked" : "other";
      });
    }
    function on(st) { return st === "taken" || st === "suggest"; }
    var edge = edges.map(function (e) {
      var a = node[e.from], b = node[e.to];
      if (a === "taken" && b === "taken") return "walked";
      if (e.kind === "prereq") {
        if (on(a) && b === "suggest") return "suggest";
        if (b === "locked" && (a === "taken" || goalMode)) return "locked";
        return "hidden";
      }
      // 沒選 Skillset：只畫碰到已修的課的線；有選：建議的課之間的線也畫（看得出路徑）
      if (on(a) && on(b) && (goalMode || a === "taken" || b === "taken")) return "suggest";
      return "hidden";
    });
    // 要畫出來的課（使用者要求：一開始什麼都不畫）：已修、建議的課，以及有畫出來的線兩端的課
    var show = {};
    data.courses.forEach(function (c) { if (on(node[c.code])) show[c.code] = true; });
    edges.forEach(function (e, i) { if (edge[i] !== "hidden") { show[e.from] = true; show[e.to] = true; } });
    return { node: node, edge: edge, show: show };
  }

  var api = { abilities: abilities, recommend: recommend, gapsFilled: gapsFilled, byCode: byCode,
              COLUMNS: COLUMNS, columnOf: columnOf, treeEdges: treeEdges, treeState: treeState,
              goalList: goalList, goalPlan: goalPlan };
  root.Logic = api;
  if (typeof module !== "undefined") module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
