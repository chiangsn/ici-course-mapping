// 計算能力配方卡、學院正式規定卡、點課時的關係。純計算，不碰畫面，瀏覽器和測試（node）都用這一份。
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

  // ---- 能力配方卡（第二段改版）----
  // 一門還沒修的課：擋修滿足＝can（建議），沒滿足＝locked（寫缺哪門）
  function candidate(map, set, code, reason, extra) {
    var c = map[code];
    var missing = c.prereqs.filter(function (p) { return !set[p]; });
    var x = { code: code, reason: reason, state: missing.length ? "locked" : "can", missing: missing,
              missingNames: missing.map(function (p) { return map[p].name; }) };
    for (var k in (extra || {})) x[k] = extra[k];
    return x;
  }

  // 收合的卡片上「再修 n 門就完成：」後面列的課：還沒完成的類裡的候選課，不重複，
  // 可以修的（擋修滿足）排前面，再照類別和候選順序（Claude 預設）
  function nextCourses(classes) {
    var seen = {}, can = [], locked = [];
    classes.forEach(function (cl) {
      if (cl.done) return;
      cl.candidates.forEach(function (x) {
        if (seen[x.code]) return;
        seen[x.code] = true;
        (x.state === "can" ? can : locked).push({ code: x.code, state: x.state, missingNames: x.missingNames });
      });
    });
    return can.concat(locked);
  }

  // 跨軌能力配方（Claude 起草）：每類已修的候選課門數 ≥ 要修的門數，這類就完成；每類都完成，配方就完成。
  // 同一門課可以同時算同一個配方的兩類（D-28）：每類各自算，所以自然成立。
  // 還差幾門＝每類還差的門數加總。
  function recipeCards(data, taken) {
    var map = byCode(data), set = {};
    taken.forEach(function (k) { set[k] = true; });
    var cards = (data.recipes || []).map(function (r, idx) {
      var classes = r.classes.map(function (cl) {
        var got = cl.items.filter(function (it) { return set[it.code]; });
        var cands = cl.items.filter(function (it) { return !set[it.code]; }).map(function (it) {
          return candidate(map, set, it.code, it.reason, { shortReason: it.shortReason || null, shortReasonEn: it.shortReasonEn || null,
                                                          reasonEn: it.reasonEn || null, confidence: it.confidence, syllabus: it.syllabus });
        });
        // 類別短名（S1 第三段）有就用，沒有就用原本的類別名稱
        return { name: cl.name, title: cl.shortName || cl.name, titleEn: cl.shortNameEn || cl.nameEn || null, desc: cl.desc, need: cl.need, unit: "門", got: got.length,
                 done: got.length >= cl.need, short: Math.max(0, cl.need - got.length),
                 taken: got.map(function (it) { return it.code; }), takenItems: got, candidates: cands, items: cl.items };
      });
      var short = classes.reduce(function (a, c) { return a + c.short; }, 0);
      // 短名稱（S1 第三段）有就當卡片標題，沒有就用原本的能力名稱
      // 英文欄（第八段第 2 部分接上 S1 的英文資料；還沒有就是 null，畫面退回中文）
      return { id: "K:" + r.id, code: r.id, kind: "recipe", name: r.name, title: r.shortName || r.name, desc: r.desc, tracks: r.tracks,
               nameEn: r.nameEn || null, titleEn: r.shortNameEn || r.nameEn || null, descEn: r.descEn || null,
               classes: classes, short: short, done: short === 0, idx: idx, next: nextCourses(classes) };
    });
    // 排序（Claude 預設）：還差越少越前面（已完成的最前），一樣就照編號
    cards.sort(function (a, b) { return a.short - b.short || a.idx - b.idx; });
    return cards;
  }

  // 學院正式規定（三軌、兩個微學程）也做成同樣的卡片，以學分計；數字直接用 abilities()
  function officialCards(data, taken, T) {
    var map = byCode(data), set = {};
    taken.forEach(function (k) { set[k] = true; });
    var ab = abilities(data, taken);
    var cards = [];
    data.tracks.forEach(function (t) {
      var tr = ab.tracks[t];
      var classes = ["群A", "群B"].map(function (grp) {
        var g = tr[grp];
        var cands = data.courses.filter(function (c) { return c.category === grp && c.tracks.indexOf(t) >= 0 && !set[c.code]; })
          .map(function (c) { return candidate(map, set, c.code, T.reasonTrack(t, T.show ? T.show("cat", grp) : grp, Math.max(0, g.need - g.got))); });
        return { name: grp, title: grp, need: g.need, unit: "學分", got: g.got, done: g.got >= g.need, short: Math.max(0, g.need - g.got),
                 taken: g.courses.slice(), candidates: cands };
      });
      cards.push({ id: "T:" + t, code: t, kind: "track", name: T.trackName[t], title: T.trackName[t], classes: classes, next: nextCourses(classes),
                   done: tr.reached, short: classes.reduce(function (a, c) { return a + c.short; }, 0),
                   foundation: tr.foundation });
    });
    data.programs.forEach(function (p) {
      var pr = ab.programs[p.id];
      var classes = pr.order.map(function (part) {
        var g = pr.parts[part];
        var cands = data.courses.filter(function (c) { return c.programs[p.id] === part && !set[c.code]; })
          .map(function (c) { return candidate(map, set, c.code, T.reasonProgram((T.progName && T.progName[p.id]) || p.name, T.show ? T.show("part", part) : part, Math.max(0, g.need - g.got))); });
        return { name: part, title: part, need: g.need, unit: "學分", got: g.got, done: g.got >= g.need, short: Math.max(0, g.need - g.got),
                 taken: g.courses.slice(), candidates: cands };
      });
      cards.push({ id: "P:" + p.id, code: p.id, kind: "program", name: p.name, title: p.name, classes: classes, next: nextCourses(classes),
                   done: pr.done, short: classes.reduce(function (a, c) { return a + c.short; }, 0) });
    });
    return cards;
  }

  // 選了兩個以上目標：還沒修、能補「還沒完成的類」的課，同時補越多目標的越前面
  function goalOverlap(cards, goals) {
    var found = {}, list = [];
    cards.forEach(function (card) {
      if (goals.indexOf(card.id) < 0) return;
      card.classes.forEach(function (cl) {
        if (cl.done) return;
        cl.candidates.forEach(function (x) {
          if (!found[x.code]) { found[x.code] = { code: x.code, goals: [], state: x.state, missingNames: x.missingNames }; list.push(found[x.code]); }
          if (found[x.code].goals.indexOf(card.id) < 0) found[x.code].goals.push(card.id);
        });
      });
    });
    return list.filter(function (x) { return x.goals.length >= 2; })
      .sort(function (a, b) { return b.goals.length - a.goals.length || (a.code < b.code ? -1 : 1); });
  }

  // 點一門課：它在哪些配方、哪一類（附理由），和同配方的其他課（＝課程之間的關係）
  function courseDetail(data, code) {
    var map = byCode(data);
    var inRecipes = [], peers = {};
    (data.recipes || []).forEach(function (r) {
      var hits = [];
      r.classes.forEach(function (cl) {
        cl.items.forEach(function (it) { if (it.code === code) hits.push({ className: cl.shortName || cl.name, classNameEn: cl.shortNameEn || cl.nameEn || null, classFull: cl.name,
          reason: it.reason, reasonEn: it.reasonEn || null, shortReason: it.shortReason || null, confidence: it.confidence, syllabus: it.syllabus }); });
      });
      if (!hits.length) return;
      inRecipes.push({ id: r.id, name: r.name, title: r.shortName || r.name, nameEn: r.nameEn || null, titleEn: r.shortNameEn || r.nameEn || null, hits: hits });
      r.classes.forEach(function (cl) {
        cl.items.forEach(function (it) {
          if (it.code === code) return;
          peers[it.code] = peers[it.code] || { code: it.code, recipes: [] };
          if (peers[it.code].recipes.indexOf(r.id) < 0) peers[it.code].recipes.push(r.id);
        });
      });
    });
    var peerList = Object.keys(peers).map(function (k) { return peers[k]; })
      .sort(function (a, b) { return b.recipes.length - a.recipes.length || (a.code < b.code ? -1 : 1); });
    var c = map[code];
    var syllabus = c.syllabus || (inRecipes[0] && inRecipes[0].hits[0].syllabus) || null;
    return { course: c, recipes: inRecipes, peers: peerList, comp: c.comp || {}, syllabus: syllabus };
  }

  var api = { abilities: abilities, byCode: byCode,
              recipeCards: recipeCards, officialCards: officialCards, goalOverlap: goalOverlap, courseDetail: courseDetail };
  root.Logic = api;
  if (typeof module !== "undefined") module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
