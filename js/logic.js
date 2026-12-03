// 計算能力地圖和推薦。純計算，不碰畫面，瀏覽器和測試（node）都用這一份。
(function (root) {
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
    var uncounted = [];
    data.courses.forEach(function (c) {
      if (!set[c.code]) return;
      var counted = false;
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
    return { tracks: tracks, programs: programs, uncounted: uncounted };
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
    return out;
  }

  function recommend(data, taken, T) {
    var map = byCode(data);
    var set = {};
    taken.forEach(function (k) { set[k] = true; });
    var ab = abilities(data, taken);
    var progName = {};
    data.programs.forEach(function (p) { progName[p.id] = p.name; });
    var can = [], locked = [], other = [];
    data.courses.forEach(function (c, idx) {
      if (set[c.code]) return;
      var missing = c.prereqs.filter(function (p) { return !set[p]; });
      if (missing.length) {
        locked.push({ code: c.code, missing: missing, missingNames: missing.map(function (p) { return map[p].name; }) });
        return;
      }
      var gaps = gapsFilled(data, ab, c);
      if (!gaps.length) { other.push({ code: c.code }); return; }
      var reasons = gaps.map(function (g) {
        return g.kind === "track" ? T.reasonTrack(g.track, g.group, g.short)
                                  : T.reasonProgram(progName[g.program], g.part, g.short);
      });
      if (c.prereqs.length) reasons.push(T.reasonPrereq(c.prereqs.map(function (p) { return map[p].name; })));
      can.push({ code: c.code, gaps: gaps, reasons: reasons, idx: idx });
    });
    // 排序（Claude 預設）：補越多缺口的越前面；一樣多就照課程表順序
    can.sort(function (a, b) { return b.gaps.length - a.gaps.length || a.idx - b.idx; });
    return { abilities: ab, can: can, locked: locked, other: other };
  }

  var api = { abilities: abilities, recommend: recommend, gapsFilled: gapsFilled, byCode: byCode };
  root.Logic = api;
  if (typeof module !== "undefined") module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
