// 介面文字集中在這裡：zh 是中文，en 是英文（Claude 翻譯）。語言由 js/i18n.js 決定；en 缺的字退回中文。
(function (root) {
  var zh = {
    title: "ICI 學士班課程地圖（原型）",
    disclaimer: "以教務系統為準，這只是規劃工具。",
    draftBanner: function (n) { return "課程資料尚在確認中（還有 " + n + " 門課的資料沒有經過使用者確認）。"; },
    privacy: "勾選和目標只存在你自己的瀏覽器，不會送到任何伺服器。",
    builtAt: function (t, f) { return "資料來源：" + f + "（轉換時間 " + t + "）"; },

    sideTaken: "我修了這些課",
    sideGoal: "我想培養…",
    clearAll: "全部清除",
    search: "搜尋課名或編號",
    groups: {
      "必修": "必修",
      "群A": "群A（三軌基礎）",
      "群B": "群B（三軌進階）",
      "AI": "AI 創新應用微學程",
      "SUS": "永續轉型微學程",
      "E": "學院選修"
    },
    alsoIn: "也屬於：",
    viewCourse: "看這門課",
    goalIntro: "選你想培養的能力（可以選好幾個）。右邊會把它們的卡片展開，列出每一類全部可以修的課和理由。",
    goalClear: "清除選擇",
    goalGroupRecipe: "能力（試行版）",
    goalGroupOfficial: "學院正式規定",

    recipeTitle: "能力",
    recipeBadge: "試行版",
    recipeBadgeFull: "這些能力是 Claude 讀各課教學大綱起草的，不是學院官方能力，還在審查中。每項能力由幾類課組成，每類修到指定門數就算完成；同一門課可以同時算同一項能力的兩類。點卡片可以展開。",
    officialTitle: "學院正式規定（三軌專業、全英語微學程）",
    officialNote: "三軌：同一軌的群A 達 6 學分、群B 達 9 學分，就達到該軌專業認定標準；標兩軌的課兩軌都算。微學程：每一類修到最低學分。必修是三軌共同基礎，不計入認定學分。",
    goalBoxTitle: "你選的目標",
    overlapTitle: "同時補好幾個目標的課",
    overlapNote: "還沒修、而且能補上你選的兩個以上目標中還沒完成的類。補越多目標的排越前面。",
    overlapGoals: function (n) { return "補 " + n + " 個目標"; },
    none: "（沒有）",

    done: "完成",
    shortCourses: function (n) { return "再修 " + n + " 門就完成"; },
    shortCredits: function (n) { return "再修 " + n + " 學分就完成"; },
    nextCourses: function (n) { return "再修 " + n + " 門就完成："; },
    nextCredits: function (n) { return "再修 " + n + " 學分就完成："; },
    expand: "展開 ▾",
    collapse: "收合 ▴",
    dotDone: "這類完成",
    dotTodo: "這類還沒完成",
    needCourses: function (n) { return "修 " + n + " 門"; },
    needCredits: function (n) { return n + " 學分"; },
    progress: function (got, need, unit) { return got + "／" + need + " " + unit; },
    unitCredits: "學分",
    more: function (n) { return "…等 " + n + " 門"; },
    prereqNeed: function (names) { return "先修：" + names.join("、"); },
    foundationLine: function (n, total) { return "共同基礎（必修）：已修 " + n + "／" + total + " 門（R20，不計入認定學分）"; },
    reasonTrack: function (track, grp, short) { return track + " " + grp + (short ? " 還差 " + short + " 學分" : "") + "，這門是 " + track + " " + grp; },
    reasonProgram: function (prog, part, short) { return prog + "「" + part + "」" + (short ? "還差 " + short + " 學分" : "") + "，這門是" + part + "課"; },
    reasonFoundation: "三軌共同基礎（R20）",

    detailClose: "關閉",
    detailTaken: "我修過這門課",
    detailInRecipes: "在這些能力配方裡",
    detailNoRecipe: "這門課目前不在任何能力配方裡。",
    detailPeers: "跟它在同一個配方的課",
    detailPeersNote: "數字是一起出現在幾個配方。這就是課程之間的關係。",
    detailComp: "第三層：五種永續關鍵能力（Claude 起草）",
    detailCompNone: "（大綱裡看不出這五種能力）",
    detailSyllabus: "教學大綱",
    detailOfficial: "學院正式規定",
    confidence: "信心",
    credit: "學分",
    source: "出處",
    status: "狀態",
    reminders: "提醒",
    trackName: { SS: "SS 永續與社會", GG: "GG 全球治理", DA: "DA 資料分析" },
    progShort: { AI: "AI 微學程", SUS: "永續微學程" },
    progName: { AI: "AI 創新應用全英語微學程", SUS: "全球治理下的永續轉型全英語微學程" },
    // 資料裡的類別、等級（顯示用；資料本身不變）
    cat: { "必修": "必修", "群A": "群A", "群B": "群B", "不在學士班科目表": "不在學士班科目表", "學院選修（不在科目表）": "學院選修（不在科目表）" },
    part: { "基礎": "基礎", "進階": "進階", "應用": "應用", "核心": "核心" },
    conf: { "高": "高", "中": "中", "低": "低" },
    compLevel: { "主要": "主要", "部分": "部分" },
    // 標點：中文用全形，英文用半形
    lp: "（", rp: "）", colon: "：", sep: "、", dot: "・", bar: "｜", quoteL: "「", quoteR: "」", bl: "【", br: "】"
  };

  var en = {
    title: "ICI Undergraduate Course Map (Prototype)",
    disclaimer: "Always check the official course system. This is only a planning tool.",
    draftBanner: function (n) { return "Course data is still being checked (" + n + " courses have not been confirmed yet)."; },
    privacy: "Your checked courses and goals are saved only in your own browser. Nothing is sent to any server.",
    builtAt: function (t, f) { return "Data source: " + f + " (converted " + t + ")"; },

    sideTaken: "Courses I took",
    sideGoal: "I want to build…",
    clearAll: "Clear all",
    search: "Search name or code",
    groups: {
      "必修": "Required",
      "群A": "Group A (track basics)",
      "群B": "Group B (track advanced)",
      "AI": "AI Innovation micro-program",
      "SUS": "Sustainability micro-program",
      "E": "College electives"
    },
    alsoIn: "Also in: ",
    viewCourse: "View this course",
    goalIntro: "Pick the abilities you want to build (you can pick several). Their cards open on the right, listing every course you can take in each category, with reasons.",
    goalClear: "Clear",
    goalGroupRecipe: "Abilities (trial version)",
    goalGroupOfficial: "College requirements",

    recipeTitle: "Abilities",
    recipeBadge: "Trial version",
    recipeBadgeFull: "Claude drafted these abilities by reading each course syllabus. They are not official abilities of the college and are still being reviewed. Each ability is made of a few categories; take the listed number of courses in each category to complete it. One course can count for two categories of the same ability. Click a card to open it.",
    officialTitle: "College requirements (three tracks, English-taught micro-programs)",
    officialNote: "Tracks: 6 credits of Group A and 9 credits of Group B in the same track meet that track's requirement; a course listed under two tracks counts for both. Micro-programs: take the minimum credits in each category. Required courses are the shared base of all three tracks and do not count toward track credits.",
    goalBoxTitle: "Your goals",
    overlapTitle: "Courses that help several goals",
    overlapNote: "Courses you have not taken that fill an unfinished category in two or more of your goals. Courses that help more goals come first.",
    overlapGoals: function (n) { return "helps " + n + " goals"; },
    none: "(none)",

    done: "Done",
    shortCourses: function (n) { return n + " more " + (n === 1 ? "course" : "courses") + " to finish"; },
    shortCredits: function (n) { return n + " more credits to finish"; },
    nextCourses: function (n) { return n + " more " + (n === 1 ? "course" : "courses") + " to finish:"; },
    nextCredits: function (n) { return n + " more credits to finish:"; },
    expand: "Open ▾",
    collapse: "Close ▴",
    dotDone: "Category done",
    dotTodo: "Category not done yet",
    needCourses: function (n) { return "take " + n; },
    needCredits: function (n) { return n + " credits"; },
    progress: function (got, need, unit) { return got + "/" + need + " " + unit; },
    unitCredits: "credits",
    more: function (n) { return "…and " + n + " more"; },
    prereqNeed: function (names) { return "Take first: " + names.join(", "); },
    foundationLine: function (n, total) { return "Shared base (required courses): " + n + "/" + total + " taken (R20; not counted toward track credits)"; },
    reasonTrack: function (track, grp, short) { return (short ? track + " " + grp + " needs " + short + " more credits; " : "") + "this is a " + track + " " + grp + " course"; },
    reasonProgram: function (prog, part, short) { return (short ? prog + " \"" + part + "\" needs " + short + " more credits; " : "") + "this is a " + part + " course"; },
    reasonFoundation: "Shared base of the three tracks (R20)",

    detailClose: "Close",
    detailTaken: "I took this course",
    detailInRecipes: "Part of these abilities",
    detailNoRecipe: "This course is not part of any ability yet.",
    detailPeers: "Courses in the same abilities",
    detailPeersNote: "The number shows how many abilities the two courses share. This is how courses are related.",
    detailComp: "Level 3: five key sustainability competencies (drafted by Claude)",
    detailCompNone: "(None of the five shows up in the syllabus)",
    detailSyllabus: "Syllabus",
    detailOfficial: "College requirements",
    confidence: "confidence",
    credit: "credits",
    source: "Source",
    status: "Status",
    reminders: "Notes",
    trackName: { SS: "SS Sustainability & Society", GG: "GG Global Governance", DA: "DA Data Analytics" },
    progShort: { AI: "AI micro-program", SUS: "Sustainability micro-program" },
    progName: { AI: "AI Innovation and Applications micro-program (English-taught)", SUS: "Sustainability Transitions under Global Governance micro-program (English-taught)" },
    cat: { "必修": "Required", "群A": "Group A", "群B": "Group B", "不在學士班科目表": "Not in the BA curriculum", "學院選修（不在科目表）": "College elective (not in the curriculum)" },
    part: { "基礎": "Foundation", "進階": "Advanced", "應用": "Applied", "核心": "Core" },
    conf: { "高": "high", "中": "medium", "低": "low" },
    compLevel: { "主要": "main", "部分": "partial" },
    lp: " (", rp: ")", colon: ": ", sep: ", ", dot: " · ", bar: " | ", quoteL: "\"", quoteR: "\"", bl: "[", br: "] "
  };


  // 固定詞彙（第十七段，交接檔第八段 3.1：S2 自己的對照表，Claude 翻譯）：課程資料的「出處」「狀態」
  var SRC_TERMS = [["（使用者指定）", " (specified by user)"], ["（特殊修課規定 ", " (special course rules "], ["（修課規定 ", " (course rules "],
    ["（備註欄）", " (notes column)"], ["）", ")"], ["學士班", "BA curriculum list"], ["AI微學程", "AI micro-program list"],
    ["永續微學程", "Sustainability micro-program list"], ["選課系統", "Course search system"], ["；", "; "], ["、", ", "]];
  var REC_STATUS = { "Claude 整理": "Compiled by Claude", "使用者確認": "Confirmed by user", "院辦確認": "Confirmed by college office" };
  function srcText(s) {
    if (lang !== "en" || !s) return s;
    var out = String(s);
    SRC_TERMS.forEach(function (p) { out = out.split(p[0]).join(p[1]); });
    return /[\u3400-\u9fff]/.test(out) ? s : out; // 還有沒對到的中文就照原字（不亂翻）
  }
  var lang = root.I18N ? root.I18N.lang : "zh";
  var T = {};
  Object.keys(zh).forEach(function (k) { T[k] = zh[k]; });
  if (lang === "en") Object.keys(en).forEach(function (k) { T[k] = en[k]; });
  T.lang = lang;
  // 顯示資料裡的類別、等級：查得到翻譯就用，查不到照原字
  T.show = function (table, v) { return (T[table] && T[table][v]) || v; };
  T.srcText = srcText;
  T.recStatus = function (s) { return lang === "en" ? (REC_STATUS[s] || s) : s; };
  root.TEXT = T;
})(typeof window !== "undefined" ? window : globalThis);
