// 這個檔案由 tools/build_data.py 從課程資料表.xlsx 自動產生，請不要手改。
window.COURSE_DATA = {
 "builtAt": "2026-12-04 00:36",
 "sourceFile": "課程資料表.xlsx",
 "trackRule": {
  "群A": 6,
  "群B": 9
 },
 "tracks": [
  "SS",
  "GG",
  "DA"
 ],
 "programs": [
  {
   "id": "AI",
   "name": "AI 創新應用全英語微學程",
   "parts": [
    [
     "基礎",
     3
    ],
    [
     "進階",
     6
    ],
    [
     "應用",
     3
    ]
   ],
   "rule": "R14"
  },
  {
   "id": "SUS",
   "name": "全球治理下的永續轉型全英語微學程",
   "parts": [
    [
     "基礎",
     3
    ],
    [
     "核心",
     3
    ],
    [
     "進階",
     6
    ]
   ],
   "rule": "R17"
  }
 ],
 "unconfirmedCount": 91,
 "competencies": [
  {
   "name": "系統思考",
   "full": "系統思考 Systems-thinking"
  },
  {
   "name": "預測",
   "full": "預測 Anticipatory"
  },
  {
   "name": "規範",
   "full": "規範 Normative"
  },
  {
   "name": "策略",
   "full": "策略 Strategic"
  },
  {
   "name": "人際協作",
   "full": "人際協作 Interpersonal"
  }
 ],
 "recipes": [
  {
   "id": "K01",
   "name": "用資料分析永續與社會議題",
   "shortName": "永續數據分析",
   "desc": "能把一個永續或社會議題轉成可以量測的問題，找資料、做分析，並用指標說明結果和它的限制。",
   "tracks": "DA、SS＋微學程、學院選修",
   "rule": "每類都修到指定門數：資料分析工具 1 門；永續與社會議題 1 門；指標與數據應用 1 門。同一門課可以同時算兩類（使用者 2026-12-03 決定）",
   "source": "Claude 起草",
   "status": "Claude 起草",
   "classes": [
    {
     "name": "資料分析工具",
     "shortName": "資料分析",
     "desc": "蒐集、整理、分析資料的實際操作能力",
     "need": 1,
     "items": [
      {
       "code": "A06",
       "reason": "從資料蒐集、清理到建模全流程用 Python 實作：第 2、9 週蒐集圖片與新聞資料、第 10 週文字前處理與 TF-IDF、第 13 週評估分類模型；幾乎每週作業（30%），期末專題要自己蒐集資料並說明資料品質（30%）。",
       "shortReason": "自蒐資料做Python專題",
       "confidence": "高",
       "syllabus": "115-1 ZU1015001 呂欣澤　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1015&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "G03",
       "reason": "第 3–8 週教 R 的資料框、資料探勘與視覺化，第 11–14 週做文字探勘、時間序列、GIS、網路爬蟲；分組做研究專案，提案 10%＋期末報告 35%，作業 20%。",
       "shortReason": "用R分組做資料專案",
       "confidence": "高",
       "syllabus": "114-2 ZU1047001 卞中佩　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1047&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E24",
       "reason": "以社會議題為例教完整工具鏈：第 2–4 週 Python、第 5–14 週交替做資料整理（合併、遺漏值、API、爬蟲）與分析（迴歸、群集）；每週任務 30%、四次 Milestone 40%、期末 Dashboard／海報 30%。",
       "shortReason": "用Python做社會資料儀表板",
       "confidence": "高",
       "syllabus": "114-2 ZU1867001 杜福童　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1867&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E18",
       "reason": "用 WVS、ISSP、PISA 等跨國調查資料實作清理、加權、合併與多層次模型（第 2–15 週）；三次 Problem Set 須交程式碼與輸出（30%），分組完成跨國比較研究（40%）。",
       "shortReason": "分析跨國調查做比較研究",
       "confidence": "高",
       "syllabus": "115-1 ZU1860001 蔡咏諭　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1860&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E09",
       "reason": "每週以 Stata 做資料管理與計量分析（迴歸、DID、追蹤資料、工具變數，第 2–14 週），每週作業 20%＋小考 20%，期中是 Stata 實作題（25%），期末寫含資料與實證策略的研究計畫（25%）。",
       "shortReason": "用Stata做計量實作",
       "confidence": "高",
       "syllabus": "115-1 ZU1848001 唐孟祺　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1848&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "M02",
       "reason": "第 2–7 週有公開資料蒐集、資料前處理與基礎統計、視覺化、Cytoscape 社群網路分析的課堂實作，期末要做結合 SDGs 的 AI 專案（50%）；但後半偏機器學習與生成式 AI 工具介紹，資料分析部分僅約半學期。",
       "shortReason": "做結合SDGs的AI專案",
       "confidence": "中",
       "syllabus": "115-1 070394021 吳致勳　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=070394&gop=02&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E13",
       "reason": "「資料視覺化與說故事」作業要學生自選開放資料集分析並做視覺化（20%），以 Excel 即可，適合程式門檻低的學生。（驗證時建議新增，Claude 採納）",
       "shortReason": "用開放資料做視覺化",
       "confidence": "中",
       "syllabus": "114-2 ZU1855001 蔡咏諭　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1855&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "永續與社會議題",
     "shortName": "議題脈絡",
     "desc": "理解議題本身的脈絡、成因和爭點",
     "need": 1,
     "items": [
      {
       "code": "S01",
       "reason": "每週一個永續議題（第 3 週氣候與循環經濟、第 5–7 週糧食／能源／水、第 10 週環境移民、第 11 週廢棄物），從發展研究與人類學角度談爭點；分組報告文章 30%、個人期末論文 30%。",
       "shortReason": "逐週剖析永續爭點寫論文",
       "confidence": "高",
       "syllabus": "114-2 044110001 何浩慈　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=044110&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "S02",
       "reason": "以台灣為案例談氣候減緩、調適與韌性，涵蓋排放結構、情境路徑、產業脫碳與氣候正義（第 2–10 週）；期中寫氣候韌性迷思批判（30%），期末分組做氣候韌性行動方案（40%）。",
       "shortReason": "分組寫氣候韌性行動方案",
       "confidence": "高",
       "syllabus": "115-1 044120001 呂采穎、趙家緯　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=044120&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E22",
       "reason": "分三部分探討糧食體系與氣候變遷的因果與解方（第 3 週計算糧食體系排放、第 7–11 週脆弱社群與調適、第 12–15 週淨零與替代蛋白）；12 次導讀筆記 36%、氣候變遷衝擊報告 32%。",
       "shortReason": "計算食物體系排放與衝擊",
       "confidence": "高",
       "syllabus": "113-2 ZU1865001 江順楠　https://newdoc.nccu.edu.tw/teaschm/1132/schmPrv.jsp-yy=113&smt=2&num=ZU1865&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "G05",
       "reason": "以亞洲城市為脈絡分析永續政治：第 4 週實地走訪河岸非正式聚落，第 5–7 週零碳城市與政策移轉，第 9–10 週 ESG 與碳會計；每週 memo 17%、期中考 25%、期末分析報告或創作 30%。",
       "shortReason": "走訪聚落分析都市永續",
       "confidence": "高",
       "syllabus": "114-1 ZU1040001 陳虹穎　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1040&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "A07",
       "reason": "第二部分「永續發展的地理學」談基礎設施政治與空間分析，並有田野觀察（第 7 週自主田野、期末田野報告 30%）；但前半學期是人文地理基本概念（空間、領域、認同），永續議題只占約一半。",
       "shortReason": "田野觀察永續地理",
       "confidence": "中",
       "syllabus": "114-2 ZU1023001 陳虹穎　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1023&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "指標與數據應用",
     "shortName": "指標應用",
     "desc": "把議題轉成指標、用數據支持永續決策",
     "need": 1,
     "items": [
      {
       "code": "S06",
       "reason": "第 8–10 週專講永續指標建構與儀表板開發，第 13–14 週用政大能源與碳排資料做校園能源儀表板；練習課要準備資料與程式碼完成專案，期末個人須以資料分析寫永續主題論文。",
       "shortReason": "做校園能源儀表板",
       "confidence": "高",
       "syllabus": "115-1 ZU1895001 卞中佩　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1895&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "S10",
       "reason": "學永續報告書框架（GRI→ISSB，第 3–5 週）與碳盤查邊界、範疇三（第 11–13 週），並以政大永續報告書為案例共同撰寫評析報告（27%）；重點在批判「量化治理」的邏輯，學生並不自己用數據做分析或決策，偏「讀懂、評論指標」。",
       "shortReason": "評析永續報告書",
       "confidence": "中",
       "syllabus": "115-1 ZU1850001 江順楠　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1850&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    }
   ]
  },
  {
   "id": "K02",
   "name": "負責任地治理 AI 與數位科技",
   "shortName": "AI治理與倫理",
   "desc": "能說明一項 AI 或數位科技怎麼運作，判斷它帶來的倫理與權利問題，並提出法律或治理上的回應。",
   "tracks": "DA、GG＋微學程、學院選修",
   "rule": "每類都修到指定門數：AI 與資料技術 1 門；AI 倫理與治理 1 門；數位權利與法制 1 門。同一門課可以同時算兩類（使用者 2026-12-03 決定）",
   "source": "Claude 起草",
   "status": "Claude 起草",
   "classes": [
    {
     "name": "AI 與資料技術",
     "shortName": "AI技術",
     "desc": "知道 AI／資料系統實際怎麼做出來",
     "need": 1,
     "items": [
      {
       "code": "A02",
       "reason": "第 2–4 週深度學習、CNN、RNN，第 7–8 週 BERT 與微調／遷移學習，第 9–12 週生成式 AI 與 AI Agent；作業 20%、期中考 25%、分組 AI 專題提案 10%＋期末論文 35%。",
       "shortReason": "分組提AI專題研究",
       "confidence": "高",
       "syllabus": "114-2 ZU1017001 卞中佩　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1017&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "A06",
       "reason": "學生實際動手做模型：第 4–7 週標註資料、K-means 分群並以 IoU 評估，第 11 週自己寫 Perceptron，第 13 週訓練並評估句子分類模型；每週作業 30%、期末資料集專題 30%。",
       "shortReason": "動手訓練與評估模型",
       "confidence": "高",
       "syllabus": "115-1 ZU1015001 呂欣澤　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1015&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "M01",
       "reason": "前半是計算思維與電腦運作架構（第 2–7 週），第 9–11 週介紹 AI 技術與生成式 AI，第 13 週用 RapidMiner 做 no-code 模型；實習課 30%、期末 AI 與永續專題 25%。講授占 60%，技術深度屬入門。",
       "shortReason": "用RapidMiner做模型",
       "confidence": "中",
       "syllabus": "115-1 070393011 吳致勳　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=070393&gop=01&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "M02",
       "reason": "第 9–11 週有監督／非監督式學習與深度學習的課堂實作，第 11–13 週生成式 AI 工具實作，期末做 SDGs 相關 AI 專案（50%）；講授占 50%，偏工具應用，對模型原理著墨較淺。",
       "shortReason": "實作機器學習與生成式AI",
       "confidence": "中",
       "syllabus": "115-1 070394021 吳致勳　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=070394&gop=02&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "M03",
       "reason": "系統教機器學習與深度學習原理（第 2 週線性代數與機率、第 5 週梯度下降、第 6–7 週反向傳播與 CNN、第 10–13 週 RNN／Transformer／生成模型），作業全用 Python（30%），期末專題 40%；數學門檻較高，講授占 80%。",
       "shortReason": "用Python實作深度學習",
       "confidence": "高",
       "syllabus": "115-1 753826001 彭彥璁　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=753826&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "AI 倫理與治理",
     "shortName": "AI倫理治理",
     "desc": "判斷 AI 帶來的倫理問題和治理難題",
     "need": 1,
     "items": [
      {
       "code": "G02",
       "reason": "每週一個 AI 倫理問題並附關鍵提問：第 2 週隱私、第 3、5 週演算法歧視與責任、第 6–7 週假訊息與民主、第 12 週黑箱與侵權責任、第 14 週全球治理；期中報告 20%、期末報告 20%、期末論文 40%（3000 字）。",
       "shortReason": "逐週分析AI倫理問題",
       "confidence": "高",
       "syllabus": "115-1 ZU1042001 陳柏良　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1042&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "G01",
       "reason": "以《Digital Empires》為主軸比較美國市場、中國國家、歐盟權利三種數位／AI 治理模式（第 4–12 週），第 3 週談操控型 AI 的倫理風險；期中報告 30%、期末報告與論文 50%。偏治理與地緣政治，倫理判斷的練習較少，講授占 60%。",
       "shortReason": "比較三種數位治理模式",
       "confidence": "中",
       "syllabus": "114-2 ZU1046001 陳柏良　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1046&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "G11",
       "reason": "沒有上傳教學大綱，只能依課名「假訊息治理與民主政治」判斷：與 AI 生成內容與平台治理相關，但無法確認課程是否處理 AI 或要求學生做什麼。",
       "shortReason": "探討假訊息治理",
       "confidence": "低",
       "syllabus": "只看課名（有開課但沒有上傳教學大綱）",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "數位權利與法制",
     "shortName": "數位法制",
     "desc": "了解並運用保護權利、管理資料的法律和制度",
     "need": 1,
     "items": [
      {
       "code": "E40",
       "reason": "第 11–13 週談隱私為何是自由前提、數位威權與監控資本主義，第 10 週參訪司改會數位法小組認識數位人權法案運動；「數位自我防衛工作坊」占 25%（學習保護隱私的工具）。但以政治經濟批判與個人反思為主（個人陳述 35%），法律條文與制度運用著墨少。",
       "shortReason": "參加數位自我防衛工作坊",
       "confidence": "中",
       "syllabus": "113-1 ZU1913001 黃寬心　https://newdoc.nccu.edu.tw/teaschm/1131/schmPrv.jsp-yy=113&smt=1&num=ZU1913&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E02",
       "reason": "直接教資料治理法制：第 4–6 週個資保護、GDPR 原則與 DPIA、跨境傳輸，第 7–8 週歐盟 Data Governance Act 與 Data Act，第 10–11 週 AI 與自動化決策；期中分組案例報告 45%、期末分組報告 45%，要求套用法規分析案例並提出改革建議。",
       "shortReason": "套用個資法規分析案例",
       "confidence": "高",
       "syllabus": "115-1 ZU1841001 彭睿仁　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1841&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E13",
       "reason": "談資訊公開法、開放資料原則與政府資料治理（第 2–5 週）及隱私等倫理問題（第 14–15 週），學生要用公開資料做分析與視覺化（20%）並提出開放資料應用提案（25%）；重點在「開放與運用」資料，個人權利保護的法律只占一部分。",
       "shortReason": "提出開放資料應用提案",
       "confidence": "中",
       "syllabus": "114-2 ZU1855001 蔡咏諭　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1855&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E01",
       "reason": "後半學期以 WHO 指引談 AI 醫療的倫理治理與法規（屬／非屬醫療器材），前半談人體研究法、生物資料庫的資料管理規範；三次作業 30%、期末研究報告 35%（大學部 5000 字以上）。範圍限醫療領域；限大三以上且須事先取得教師同意。",
       "shortReason": "寫AI醫療倫理研究報告",
       "confidence": "中",
       "syllabus": "113-2 Z23922001 劉宏恩　https://newdoc.nccu.edu.tw/teaschm/1132/schmPrv.jsp-yy=113&smt=2&num=Z23922&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    }
   ]
  },
  {
   "id": "K03",
   "name": "設計並落地社會創新方案",
   "shortName": "社會創新實作",
   "desc": "能深入理解一個社群的需求，用設計方法發想方案，並和在地夥伴一起把方案做出來、測試、修正。",
   "tracks": "DA、GG、SS＋微學程、學院選修",
   "rule": "每類都修到指定門數：設計與創新方法 1 門；理解社會現場 1 門；實作專案 1 門。同一門課可以同時算兩類（使用者 2026-12-03 決定）",
   "source": "Claude 起草",
   "status": "Claude 起草",
   "classes": [
    {
     "name": "設計與創新方法",
     "shortName": "設計方法",
     "desc": "以使用者為中心的設計流程和創新工具",
     "need": 1,
     "items": [
      {
       "code": "A10",
       "reason": "完整走過設計思考流程與工具：第 2 週同理心地圖與旅程地圖、第 3 週 HMW 問題重構、第 4 週發想、第 5–6 週原型與 d.school Wallet 測試；團隊表現 30%、報告 20%。但練習對象主要是學生自己的習慣與人生設計，不是外部使用者或社群。",
       "shortReason": "走完設計思考與原型測試",
       "confidence": "中",
       "syllabus": "115-1 ZU1026001 紀俊麟　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1026&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E43",
       "reason": "第 4 週設計思考工作坊、第 6 週價值主張圖、第 7 週商業模式圖為課堂練習；但其餘多為創新管理與數位轉型的講授與個案，期中為測驗（30%），期末報告是評析既有方案（30%），而非自己設計方案。",
       "shortReason": "練習價值主張與商業模式圖",
       "confidence": "中",
       "syllabus": "114-2 ZU1922001 史蘭亭　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1922&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E04",
       "reason": "密集課程，教精實創業（Lean Startup）、建立並測試價值主張、顧客輪廓與市場區隔，並用 AI 模擬產品市場適配；電梯簡報 30%、期末分組簡報（價值主張、市場分析、執行計畫）40%。偏商業產品，社會面向少，也沒有實際訪談使用者的作業。",
       "shortReason": "練精實創業與價值主張",
       "confidence": "中",
       "syllabus": "115-1 ZU1843001 韋積慶　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1843&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "G13",
       "reason": "第一部分含以人為本（Human-Centered）創新取向，第二部分用產品市場適配等工具設計創新執行計畫。（驗證時建議新增，Claude 採納）",
       "shortReason": "設計創新執行計畫",
       "confidence": "中",
       "syllabus": "114-2 ZU1028001 韋積慶、黃慧娟　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1028&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "理解社會現場",
     "shortName": "社會現場",
     "desc": "看懂人群、文化和社會結構，知道問題從哪裡來",
     "need": 1,
     "items": [
      {
       "code": "A01",
       "reason": "第 7–8 週學參與觀察與詮釋，第 9 週交觀察兩小時社會場景的「厚描述」計畫，第 14 週交厚描述論文（25%），第 12 週實地走訪樂生療養院；另有三次單元測驗（30%）。",
       "shortReason": "觀察社會場景寫厚描述",
       "confidence": "高",
       "syllabus": "114-1 ZU1007001 歐子綺　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1007&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "A03",
       "reason": "系統介紹社會學想像、社會建構、階級、族群、性別、組織與社會變遷（第 2–15 週），能幫助看懂社會結構；但評量以期中期末考（50%）與課堂練習（30%）為主，沒有田野或接觸社群的作業。",
       "shortReason": "分析階級族群等社會結構",
       "confidence": "中",
       "syllabus": "114-2 000216001 劉叡穎　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=000216&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "G14",
       "reason": "以移民飲食文化為主題，結合 USR 計畫邀新住民、移工分享，第 4 週到桃園移工服務中心田野、第 5–9 週社會實踐（20%），「Homeland in a Pot」專題 20%，期末策展 35%。",
       "shortReason": "到移工服務中心做田野",
       "confidence": "高",
       "syllabus": "114-2 ZU1006001 歐子綺　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1006&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E17",
       "reason": "第 3–6 週實地訪問印尼、菲律賓移工庇護所、小馬尼拉與台北車站，交三份訪談／政策報告（30%）；之後為高中生設計並執行兩天移工主題營隊（執行 35%）。須申請修課。",
       "shortReason": "訪問移工庇護所寫報告",
       "confidence": "高",
       "syllabus": "114-1 ZU1859001 歐子綺　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1859&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "實作專案",
     "shortName": "實作專案",
     "desc": "和外部夥伴合作、實際執行一個專案",
     "need": 1,
     "items": [
      {
       "code": "E41",
       "reason": "總整課程，學生二選一：到機構實習（每週 6–8 小時，督導評分 15%）或執行自己的社會創新專案（專案完成 15%、原型展示 15%）；每週進度報告，第 16 週對機構夥伴公開成果展。須申請修課，限高年級。",
       "shortReason": "執行社會創新專案或實習",
       "confidence": "高",
       "syllabus": "114-2 ZU1919001 陳虹穎　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1919&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E29",
       "reason": "與寶藏巖文化村協會、台北國際藝術村合作：第 3 週與社區夥伴討論，第 4–6 週發想、原型與測試，第 8–12 週進場佈展光節裝置，後半做繪本出版與社區修理隊；期中提案 40%、期末與社區公開分享評量 40%。",
       "shortReason": "和寶藏巖社區合作佈展",
       "confidence": "高",
       "syllabus": "113-1 ZU1876001 陳虹穎　https://newdoc.nccu.edu.tw/teaschm/1131/schmPrv.jsp-yy=113&smt=1&num=ZU1876&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "M05",
       "reason": "企業代表每週參與課程，學生做出原型並在 InnoFest 發表、品質合格會交給企業，符合「和外部夥伴合作執行專案」。（驗證時建議新增，Claude 採納）",
       "shortReason": "和企業合作做AI原型",
       "confidence": "中",
       "syllabus": "114-2 ZU1883001 呂欣澤　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1883&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "G14",
       "reason": "結合 USR 計畫，第 5–9 週社會實踐（20%）並和移工社群合辦期末聯展（35%）。（驗證時建議新增，Claude 採納）",
       "shortReason": "和移工社群合辦聯展",
       "confidence": "中",
       "syllabus": "114-2 ZU1006001 歐子綺　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1006&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    }
   ]
  },
  {
   "id": "K04",
   "name": "分析氣候與能源轉型政策",
   "shortName": "氣候能源政策",
   "desc": "能分析氣候變遷和能源轉型牽涉的科技、社會與生態關係，並評估或提出政策工具。",
   "tracks": "DA、GG、SS＋微學程、學院選修",
   "rule": "每類都修到指定門數：氣候與環境系統 1 門；科技與社會爭議 1 門；政策與治理工具 1 門。同一門課可以同時算兩類（使用者 2026-12-03 決定）",
   "source": "Claude 起草",
   "status": "Claude 起草",
   "classes": [
    {
     "name": "氣候與環境系統",
     "shortName": "氣候系統",
     "desc": "理解氣候、環境和社會系統之間的關係",
     "need": 1,
     "items": [
      {
       "code": "S02",
       "reason": "第2–4週分析各國排放輪廓與碳足跡（作業：國家排放輪廓分析），第6–9週用情境模擬器比較減碳路徑、部門轉型；期末分組作業（40%）研究某部門／產業／城市到2050年的脫碳行動，直接處理氣候、能源與社會系統的關係。",
       "shortReason": "用情境模擬器比較減碳路徑",
       "confidence": "高",
       "syllabus": "115-1 044120001 呂采穎、趙家緯　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=044120&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E22",
       "reason": "三部分架構：食物體系作為氣候變遷的成因（第3–5週計算食物體系溫室氣體排放）、受衝擊者（第7–11週作物、供應鏈、脆弱社群、調適）與解方（第12–15週淨零轉型、替代蛋白）；評量有每週導讀筆記36%和「氣候變遷衝擊報告」32%。",
       "shortReason": "計算食物體系溫室氣體",
       "confidence": "高",
       "syllabus": "113-2 ZU1865001 江順楠　https://newdoc.nccu.edu.tw/teaschm/1132/schmPrv.jsp-yy=113&smt=2&num=ZU1865&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "S05",
       "reason": "以社會理論分析環境議題：第3–8週環境經濟學、生態現代化、生態馬克思主義、去成長，第11–14週環境正義、人類世、女性主義政治生態學；評量為每週備忘錄36%與「分析者工具手冊」12%。著重理論框架，氣候／能源個案較少，所以給中。",
       "shortReason": "用社會理論分析環境議題",
       "confidence": "中",
       "syllabus": "114-2 ZU1864001 江順楠　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1864&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "G15",
       "reason": "找不到教學大綱，只能從課名「環境人文：理論與議題」判斷與環境—社會關係有關，無法確認是否處理氣候或能源。",
       "shortReason": "探討環境人文議題",
       "confidence": "低",
       "syllabus": "只看課名（找不到教學大綱）",
       "source": "Claude 起草"
      },
      {
       "code": "S07",
       "reason": "以田野與談判劇場探討氣候緊急狀態與戰爭生態：第3週塑膠治理（台塑博物館）、第4週能源安全、第7週台灣氣候外交與能源轉型（拜訪媽媽氣候行動聯盟）、第8週水政治；評量為出席參與60%與田野筆記剪貼簿40%。比較偏韌性與國防，氣候系統本身的分析較少。",
       "shortReason": "田野走訪與氣候談判劇場",
       "confidence": "中",
       "syllabus": "115-1 ZU1875001 彭保羅　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1875&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "G05",
       "reason": "處理零碳轉型、智慧城市與IPCC報告、ESG指標在都市治理中的角色，期末專題30%；可作為城市尺度的氣候—社會系統課。（驗證時建議新增，Claude 採納）",
       "shortReason": "分析零碳城市與ESG指標",
       "confidence": "中",
       "syllabus": "114-1 ZU1040001 陳虹穎　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1040&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "科技與社會爭議",
     "shortName": "能源爭議",
     "desc": "分析能源科技在社會中引發的爭議和利害關係",
     "need": 1,
     "items": [
      {
       "code": "G10",
       "reason": "以STS分析台灣科技爭議個案，第6–7週離岸風電（產業技術、生態與漁業衝突）、第8週農漁電共生、第13週核能；評量含「能源議題爭議地圖」ANT個案研究20%（第10週工作坊）與期末團體報告40%，直接要求分析能源科技的社會爭議與利害關係。",
       "shortReason": "畫能源議題爭議地圖",
       "confidence": "高",
       "syllabus": "114-2 ZU1044001 楊智元　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1044&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "G09",
       "reason": "系統介紹STS理論（技術物政治性、大型技術系統、專家政治、社會技術想像），第14–15週以光電與候鳥、農電共生為案例；但評量只有口頭摘要報告50%與10次心得50%，沒有要求學生自己分析一個能源爭議，給中。",
       "shortReason": "以光電案例讀STS理論",
       "confidence": "中",
       "syllabus": "115-1 ZU1041001 楊智元　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1041&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "政策與治理工具",
     "shortName": "政策工具",
     "desc": "分析、設計和倡議公共政策",
     "need": 1,
     "items": [
      {
       "code": "E19",
       "reason": "整學期做一個政策分析專題（50%）：問題陳述（10%，10/13）、三個方案的多準則或成本效益評估（15%，11/10）、利害關係人與政治可行性分析（10%，12/15），第15–16週以模擬記者會倡議（15%），完整涵蓋分析、設計與倡議。",
       "shortReason": "完成政策分析與模擬記者會",
       "confidence": "高",
       "syllabus": "115-1 ZU1861001 蔡咏諭　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1861&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "S09",
       "reason": "找不到教學大綱，只能從課名「探索淨零排放路徑：概論與行動設計」推測含減碳路徑與行動方案設計，與政策工具相關，但無法確認作業內容。",
       "shortReason": "設計淨零行動",
       "confidence": "低",
       "syllabus": "只看課名（找不到教學大綱）",
       "source": "Claude 起草"
      },
      {
       "code": "E15",
       "reason": "比較兩岸三地的政策移轉與學習，第12–13週環境政策（管制執行、公眾參與與環境正義）；評量含分組報告35%與約5000字分組專題、1500–2500字個人文獻反思。有政策分析，但方案設計與倡議成分較少、氣候／能源只占兩週。",
       "shortReason": "分組比較兩岸環境政策",
       "confidence": "中",
       "syllabus": "114-1 ZU1857001 王慧敏　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1857&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "S10",
       "reason": "學習永續報告（GRI、ISSB，第3–6週）與碳盤查（GHG Protocol範疇界定、範疇三、查證與抵換，第10–13週）這兩種環境治理工具，並批判量化治理；評量含合寫的全球大學永續報告評析27%。屬於治理工具的分析，不是公共政策設計或倡議，給中。",
       "shortReason": "研讀碳盤查與永續報告",
       "confidence": "中",
       "syllabus": "115-1 ZU1850001 江順楠　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1850&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    }
   ]
  },
  {
   "id": "K05",
   "name": "分析科技地緣政治與經濟安全",
   "shortName": "科技地緣政治",
   "desc": "能分析國際政治如何影響科技產業和供應鏈，並說明國家用哪些規則和管制工具回應。",
   "tracks": "GG＋學院選修",
   "rule": "每類都修到指定門數：國際關係與秩序 1 門；科技產業與供應鏈 1 門；國際規則與管制 1 門。同一門課可以同時算兩類（使用者 2026-12-03 決定）",
   "source": "Claude 起草",
   "status": "Claude 起草",
   "classes": [
    {
     "name": "國際關係與秩序",
     "shortName": "國際關係",
     "desc": "國際政治的理論和區域安全分析",
     "need": 1,
     "items": [
      {
       "code": "E27",
       "reason": "以Frieden等《World Politics》講授國際關係理論：第4–7週戰爭成因、國內政治、國際制度與非國家暴力，第9–11週國際貿易與金融；評量為20次課堂小考60%與兩次分組報告40%。",
       "shortReason": "用IR理論分析戰爭與貿易",
       "confidence": "高",
       "syllabus": "115-1 ZU1872001 陳至潔　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1872&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E07",
       "reason": "印太安全專題：第5–7週以現實主義、自由主義、建構主義與人類安全分析亞太衝突，第10–14週中國、印度、強權與Quad、核武擴散；評量含安全危機模擬演練20%（第15–16週）、報告20%、期末考40%。",
       "shortReason": "做安全危機模擬演練",
       "confidence": "高",
       "syllabus": "115-1 ZU1846001 潘孟吉　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1846&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E37",
       "reason": "分析國際組織的權力、正當性與表現：第7、9週安理會、制裁與維和，第14週台灣參與國際組織與WTO；評量期末考60%、課堂報告20%。偏重國際組織與國際秩序，對區域安全著墨較少，給中。",
       "shortReason": "分析國際組織權力與正當性",
       "confidence": "中",
       "syllabus": "114-1 ZU1908001 張佳康　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1908&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "科技產業與供應鏈",
     "shortName": "產業供應鏈",
     "desc": "了解半導體等關鍵產業和全球供應鏈",
     "need": 1,
     "items": [
      {
       "code": "E26",
       "reason": "第2–7週全球供應鏈政治經濟、半導體產業與技術、產業政策與產業經濟，第10–11週以開源情報（OSINT）調查技術與供應鏈；評量含兵棋推演（Tabletop Exercise）20%與期末報告50%。",
       "shortReason": "用開源情報查供應鏈",
       "confidence": "高",
       "syllabus": "115-1 ZU1871001 張智程、連賢明、楊光磊　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1871&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E28",
       "reason": "密集課程：晶圓代工與先進封裝技術、台灣高科技供應鏈、地緣政治與半導體風險情境分析（李佳怡老師單元要求分組做風險分析），參訪台積電創新館，6/28期末專題發表。內容高度相關，但評量寫「見附件」，大綱資訊不完整，且為113-1的暑期密集班。",
       "shortReason": "分組做半導體風險分析",
       "confidence": "中",
       "syllabus": "113-1 ZU1874001 王信實、曲建仲、吳崇涵、李佳怡、羅明琇　https://newdoc.nccu.edu.tw/teaschm/1131/schmPrv.jsp-yy=113&smt=1&num=ZU1874&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "國際規則與管制",
     "shortName": "規則管制",
     "desc": "了解出口管制、制裁、國際法等規則工具",
     "need": 1,
     "items": [
      {
       "code": "E21",
       "reason": "第2–5週多邊不擴散與出口管制體制（NSG、MTCR、Australia Group）及各國制度，第8–9週新興科技與無形技術移轉，第10週美國出口管制，第11週制裁，第12週外資國安審查；評量含12–15頁論文40%與分組報告40%。",
       "shortReason": "寫出口管制與制裁論文",
       "confidence": "高",
       "syllabus": "114-2 ZU1863001 金美英　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1863&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "A09",
       "reason": "國際公法全貌：第4、6週法源與國家地位，第7–9週聯合國憲章、爭端解決與武力使用，第13–14週國家責任；評量期末考60%、分組報告20%。提供國際法規則基礎，但沒有出口管制或經濟制裁的單元，和科技、經濟安全的連結要學生自己搭。",
       "shortReason": "掌握國際法基本規則",
       "confidence": "中",
       "syllabus": "115-1 ZU1005011 張佳康　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1005&gop=01&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E20",
       "reason": "以UNCLOS為主的海洋法：基線、主權、無害通過、海上軍事活動與執法（第7週）、國際海峽通行（第10–11週），期中短文與報告30%、期末35%。屬國際法規則工具，和海峽航行與區域衝突有關，但與科技產業、出口管制、經濟安全關聯間接。",
       "shortReason": "分析海峽航行的海洋法",
       "confidence": "低",
       "syllabus": "115-1 ZU1862001 田力品　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1862&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E26",
       "reason": "第12–14週講貿易政策與經濟安全、出口管制的法律框架與執行、制裁與研究安全，期末報告50%，同時適合兩類。（驗證時建議新增，Claude 採納）",
       "shortReason": "研析出口管制與制裁法制",
       "confidence": "中",
       "syllabus": "115-1 ZU1871001 張智程、連賢明、楊光磊　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1871&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E30",
       "reason": "整學期讀經濟治國術、知識管制與國安、美國貿易政策、制裁史（第3–16週），正是規則與管制工具，比放在「科技產業與供應鏈」貼切。（驗證時建議新增，Claude 採納）",
       "shortReason": "研讀經濟治國術與制裁史",
       "confidence": "中",
       "syllabus": "113-1 ZU1877001 吳建輝　https://newdoc.nccu.edu.tw/teaschm/1131/schmPrv.jsp-yy=113&smt=1&num=ZU1877&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    }
   ]
  },
  {
   "id": "K06",
   "name": "推動人權與社會正義倡議",
   "shortName": "人權倡議",
   "desc": "能用國際人權規範分析一個群體受到的不公平對待，並設計倡議行動爭取改變。",
   "tracks": "GG、SS＋學院選修",
   "rule": "每類都修到指定門數：人權法與國際規範 1 門；社會運動與群體處境 1 門；倡議實作 1 門。同一門課可以同時算兩類（使用者 2026-12-03 決定）",
   "source": "Claude 起草",
   "status": "Claude 起草",
   "classes": [
    {
     "name": "人權法與國際規範",
     "shortName": "人權規範",
     "desc": "國際人權法和國際司法的規範依據",
     "need": 1,
     "items": [
      {
       "code": "G12",
       "reason": "第2–5週聯合國、歐洲、美洲、非洲人權監督體系，第6週國際人權公約在台灣的實施，第8週起人權判例（如禁止酷刑、不遣返原則）；評量為導讀播客等30%、期中與期末口試各35%。修課需先修過憲法或國際公法。",
       "shortReason": "研析人權判例並口試",
       "confidence": "高",
       "syllabus": "115-1 ZU1024001 翁燕菁　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1024&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "A09",
       "reason": "第10週國際人權法核心公約、第11週國際人道法與國際刑法、第13週難民法，第7–8週國際法院與爭端解決；但人權只占幾週，評量以期末考60%為主，是概論層次的規範依據。",
       "shortReason": "認識人權法與難民法",
       "confidence": "中",
       "syllabus": "115-1 ZU1005011 張佳康　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1005&gop=01&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E12",
       "reason": "前半講國際法院（管轄、諮詢意見、國家地位與武力使用判決），後半第11–15週講國際刑事法院與特設法庭、羅馬規約罪行要件，涉及大規模暴行的司法究責；評量期中30%、期末35%、課堂抽問25%。屬國際司法而非人權條約本身，給中。",
       "shortReason": "分析國際法院判決",
       "confidence": "中",
       "syllabus": "114-2 ZU1854001 田力品　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1854&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "社會運動與群體處境",
     "shortName": "社會運動",
     "desc": "理解受影響群體的處境和社會運動",
     "need": 1,
     "items": [
      {
       "code": "G06",
       "reason": "逐週分析全球社會運動：民主運動、非暴力與直接行動策略（第5週）、居住與反迫遷（第6–7週環民新村）、性別與LGBTQIA+、勞工、原住民與土地抗爭；評量含學生主導工作坊25%、每週備忘錄20%、總結報告40%（第8週先交計畫書）。",
       "shortReason": "主導社會運動工作坊",
       "confidence": "高",
       "syllabus": "114-1 ZU1025001 陳虹穎　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1025&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E35",
       "reason": "分析族群、宗教與民族主義如何造成暴力與排除：第6、9–10週族群暴力與數位動員（含印尼個案），第11週伊朗與土耳其；評量為以至少兩個理論分析個案的政策評論短文25%、期末論文30%、報告30%。重點在衝突與認同，較少處理受害群體的運動與權利主張。",
       "shortReason": "用理論寫族群衝突評論",
       "confidence": "中",
       "syllabus": "115-1 ZU1896001 DeasyRumondang Prisc　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1896&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E11",
       "reason": "從監獄廢除（第2–4週，設計土城少年觀護所的教案）、原住民世界觀、去成長、轉型正義（第12–13週）探討社會變革的想像；期末專題要帶全班到台灣某地進行工作坊（第13–16週）。評量只寫參與、出席與期末專題，未列配分，給中。",
       "shortReason": "帶全班做社會變革工作坊",
       "confidence": "中",
       "syllabus": "114-2 ZU1853001 郭怡慧　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1853&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "倡議實作",
     "shortName": "倡議實作",
     "desc": "實際做政策倡議或和群體一起行動",
     "need": 1,
     "items": [
      {
       "code": "E19",
       "reason": "倡議技巧完整：利害關係人與政治可行性分析（第10週，作業10%）、框架與媒體（第13週）、模擬記者會（第15–16週，15%）；但題目由學生自選、不限人權，也沒有和受影響群體一起行動的設計。",
       "shortReason": "模擬記者會做政策倡議",
       "confidence": "中",
       "syllabus": "115-1 ZU1861001 蔡咏諭　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1861&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E17",
       "reason": "第3–6週到印尼、菲律賓移工庇護所與小馬尼拉田野訪問，交三份訪談與政策報告（30分），第7–14週和移工社群籌辦給高中生的兩天營隊並執行（35分），是實際和群體一起行動的倡議專案。",
       "shortReason": "和移工社群辦高中營隊",
       "confidence": "高",
       "syllabus": "114-1 ZU1859001 歐子綺　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1859&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    }
   ]
  },
  {
   "id": "K07",
   "name": "把 AI 做成解決真實問題的產品",
   "shortName": "AI產品實作",
   "desc": "能用 AI 技術做出原型，並從使用者、市場和組織的角度判斷它要怎麼推出、推廣。",
   "tracks": "DA＋微學程、學院選修",
   "rule": "每類都修到指定門數：AI 與程式技術 1 門；生成式 AI 實作專案 1 門；創新管理與商業化 1 門。同一門課可以同時算兩類（使用者 2026-12-03 決定）",
   "source": "Claude 起草",
   "status": "Claude 起草",
   "classes": [
    {
     "name": "AI 與程式技術",
     "shortName": "AI技術",
     "desc": "動手寫程式、訓練或使用 AI 模型",
     "need": 1,
     "items": [
      {
       "code": "A02",
       "reason": "第 2–8 週講深度學習、CNN、RNN、BERT 與微調，第 9–12 週生成式 AI 與 AI Agent；評量註明作業要獨立寫程式，期末分組提出研究問題、資料與結果（期末報告 35%）。大綱沒列出具體程式作業，所以信心給中。",
       "shortReason": "分組做AI研究專題",
       "confidence": "中",
       "syllabus": "114-2 ZU1017001 卞中佩　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1017&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "A06",
       "reason": "幾乎每週有 Python 實作與作業（如第 10 週 TF-IDF、第 11 週自己寫感知器、第 13 週句子分類並評估表現），用 Pandas、Scikit-learn、Hugging Face；作業 30%、期末專題 30%。",
       "shortReason": "每週用Python實作",
       "confidence": "高",
       "syllabus": "115-1 ZU1015001 呂欣澤　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1015&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "M01",
       "reason": "以講授計算思維與電腦架構為主（講述 60%），動手做 AI 模型主要只有第 13 週用 RapidMiner 做無程式碼練習，另有實習課 30%；能「使用」AI 模型，但寫程式的訓練很少，偏入門。",
       "shortReason": "用無程式碼工具做模型",
       "confidence": "低",
       "syllabus": "115-1 070393011 吳致勳　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=070393&gop=01&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "M02",
       "reason": "第 2–13 週多數是課堂實作：資料蒐集與前處理、Cytoscape 網路分析、第 9 週機器學習實作、第 11 週深度學習實作、第 11–13 週生成式 AI 工具；期末完成結合 SDGs 的 AI 專案（期末報告 50%）。偏工具操作，程式深度不明。",
       "shortReason": "實作機器學習與AI工具",
       "confidence": "中",
       "syllabus": "115-1 070394021 吳致勳　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=070394&gop=02&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "M03",
       "reason": "全部作業規定用 Python，內容涵蓋迴歸、反向傳播、CNN、RNN／Transformer、第 11–13 週 VAE／GAN／Diffusion；兩次作業 30%、期末專題 40%。",
       "shortReason": "用Python實作深度學習",
       "confidence": "高",
       "syllabus": "115-1 753826001 彭彥璁　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=753826&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E23",
       "reason": "要求具備 Python 與 Colab 基礎；第 6 週用 NLP 評估文本、第 10–11 週用生成式 AI 研究理查三世、第 13 週用電腦視覺分析清明上河圖；研究專題 20% 加期末發表 40%。",
       "shortReason": "用AI分析文本與古畫",
       "confidence": "高",
       "syllabus": "114-2 ZU1866001 呂欣澤　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1866&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "生成式 AI 實作專案",
     "shortName": "AI實作專案",
     "desc": "和企業或真實場域合作做 AI 專案",
     "need": 1,
     "items": [
      {
       "code": "M04",
       "reason": "和 AMD 等合作單位合作，第 2 週由合作方介紹真實 AI 專案，第 8 週提案、第 9–13 週每週專案會議，用 Claude Code／Codex 建 AI agent，依合作方期限交件；先修需有 Python 基礎。",
       "shortReason": "為合作單位建AI代理",
       "confidence": "高",
       "syllabus": "115-1 ZU1870001 卞中佩　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1870&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "M05",
       "reason": "和三家企業合作，企業代表每週參與；第 9–10 週問題分析與解決方案設計、第 12–13 週做原型、InnoFest 發表；評量為方案設計 40%、原型 30%、期末報告 30%。",
       "shortReason": "和企業做生成式AI原型",
       "confidence": "高",
       "syllabus": "114-2 ZU1883001 呂欣澤　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1883&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "創新管理與商業化",
     "shortName": "商業化",
     "desc": "產品、市場、組織和領導的創新管理",
     "need": 1,
     "items": [
      {
       "code": "G13",
       "reason": "第二部分第 11 週產品市場契合（Olsen）、第 12 週 OKR、第 14 週 OGSM 與 Intuit 快速實驗案例，期末工作坊交創新執行計畫（15%）；第一部分分析 P&G、Flipkart、TSMC、Siemens 等 AI 創新案例。",
       "shortReason": "設計創新執行計畫",
       "confidence": "高",
       "syllabus": "114-2 ZU1028001 韋積慶、黃慧娟　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1028&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E04",
       "reason": "密集課程，練習精實創業、價值主張、顧客分群，用 AI 模擬器做產品市場契合與五力分析；電梯簡報 30%、期末小組簡報（價值主張、市場分析、執行計畫）40%。只有 1 學分。",
       "shortReason": "用AI模擬產品市場契合",
       "confidence": "高",
       "syllabus": "115-1 ZU1843001 韋積慶　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1843&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E14",
       "reason": "精實創業、價值主張、顧客分群、五力分析，再加創新領導與事後檢討（AAR）練習；電梯簡報 30%、期末小組簡報（價值主張、市場分析、執行計畫）40%。只有 1 學分，內容和 E04 大幅重疊。",
       "shortReason": "做電梯簡報與執行計畫",
       "confidence": "高",
       "syllabus": "114-1 ZU1856001 韋積慶　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1856&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E08",
       "reason": "以組織框架分析八種領導風格如何影響 AI 導入，每週小組備忘錄 24%、小考 24%，期末寫個人創新領導策略；能補「組織和領導」，但沒有產品或市場的練習。",
       "shortReason": "寫AI導入的領導策略",
       "confidence": "中",
       "syllabus": "115-1 ZU1847001 黃慧娟　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1847&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E33",
       "reason": "國際智財管理的期末作業要學生再發明一項專利產品，並寫智財授權、技轉等商業計畫，比 E31 更貼近商業化。（驗證時建議新增，Claude 採納）",
       "shortReason": "再發明專利產品寫商業計畫",
       "confidence": "中",
       "syllabus": "114-1 ZU1888001 宋皇志　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1888&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    }
   ]
  },
  {
   "id": "K08",
   "name": "規劃企業永續與 ESG 策略",
   "shortName": "企業ESG策略",
   "desc": "能用永續發展的框架檢視一家企業，運用 ESG 和碳盤查等工具，提出永續轉型的策略。",
   "tracks": "DA、SS＋微學程、學院選修",
   "rule": "每類都修到指定門數：永續發展框架 1 門；企業永續工具 1 門；創新與管理 1 門。同一門課可以同時算兩類（使用者 2026-12-03 決定）",
   "source": "Claude 起草",
   "status": "Claude 起草",
   "classes": [
    {
     "name": "永續發展框架",
     "shortName": "永續框架",
     "desc": "理解永續發展的目標、爭議和全球發展脈絡",
     "need": 1,
     "items": [
      {
       "code": "S01",
       "reason": "從發展研究和人類學看 SDGs 與全球發展落差，逐週談氣候與循環經濟、糧食、能源、第 9 週社會經濟與 ESG／CSR、環境移民與正義；小組報告 30%、個人期末論文 30%。",
       "shortReason": "從SDGs剖析全球發展落差",
       "confidence": "高",
       "syllabus": "114-2 044110001 何浩慈　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=044110&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "S04",
       "reason": "從 Grand Challenges 與 SDGs 談創新如何被當成全球發展問題的解方，並討論其爭議（第 12–14 週社會技術轉型、負責任創新、超越解方）；全學期兩人一組做台灣創新個案研究並寫 3000 字文章（41%）。重點在創新，不是 SDGs 本身，所以給中。",
       "shortReason": "做台灣創新個案研究",
       "confidence": "中",
       "syllabus": "115-1 ZU1873001 江順楠　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1873&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "G05",
       "reason": "永續發展與都市政治以亞洲都市為背景，探討永續的爭議、零碳轉型與 ESG 評等等指標；每週備忘錄 40%、期末專題 30%。（驗證時建議新增，Claude 採納）",
       "shortReason": "分析ESG評等與零碳轉型",
       "confidence": "中",
       "syllabus": "114-1 ZU1040001 陳虹穎　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1040&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "企業永續工具",
     "shortName": "ESG工具",
     "desc": "ESG、永續報告、碳盤查等實務工具",
     "need": 1,
     "items": [
      {
       "code": "S08",
       "reason": "第 9–13 週逐週研讀 TSMC、Apple、Microsoft、Giant、NIKE、LVMH 等企業的英文永續報告書，比較淨零、水資源、人權與治理合規，第 15 週漂綠案例；期末小組做 ESG 比較簡報，小組與期末 45%、個人作業 35%。",
       "shortReason": "比較企業永續報告書",
       "confidence": "高",
       "syllabus": "115-1 ZU1868001 蔡文宜　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1868&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "S10",
       "reason": "第一部分學永續報告（第 5 週 GRI 到 ISSB、第 8 週政大永續辦公室），第二部分學碳盤查（第 11 週邊界與架構、第 12 週範疇三、第 13 週查證與抵換）；全班共同完成並公開發表一份報告（27%）。",
       "shortReason": "合寫永續報告評析",
       "confidence": "高",
       "syllabus": "115-1 ZU1850001 江順楠　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1850&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "創新與管理",
     "shortName": "創新管理",
     "desc": "企業的創新策略和組織轉型",
     "need": 1,
     "items": [
      {
       "code": "G13",
       "reason": "比較四種創新管理取向並分析跨國企業案例，第 12、14 週用 OKR、OGSM 設計創新執行計畫；能提供創新策略，但組織轉型與永續的連結大綱沒有特別處理。",
       "shortReason": "用OKR設計執行計畫",
       "confidence": "中",
       "syllabus": "114-2 ZU1028001 韋積慶、黃慧娟　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1028&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E43",
       "reason": "第 2–3 週創新策略與執行、第 7 週商業模式圖、第 8 週永續創新講座、第 14–15 週數位轉型與價值鏈策略；個案報告 10%，期末小組論文分析一項創新／數位轉型計畫的執行步驟與挑戰（30%）。",
       "shortReason": "分析數位轉型計畫執行",
       "confidence": "高",
       "syllabus": "114-2 ZU1922001 史蘭亭　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1922&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E04",
       "reason": "教精實創業、產品市場契合、OKR 與 OGSM 情境規劃，屬創新策略；但以產品管理為主，較少談組織轉型，且只有 1 學分。",
       "shortReason": "練習OKR與情境規劃",
       "confidence": "中",
       "syllabus": "115-1 ZU1843001 韋積慶　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1843&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    }
   ]
  },
  {
   "id": "K09",
   "name": "解讀亞洲的政治與社會變遷",
   "shortName": "亞洲政治社會",
   "desc": "能用比較政治和社會文化的觀點，分析一個亞洲國家或區域的政治、社會變遷。",
   "tracks": "GG、SS＋學院選修",
   "rule": "每類都修到指定門數：比較政治方法 1 門；區域與歷史脈絡 2 門；社會文化視角 1 門。同一門課可以同時算兩類（使用者 2026-12-03 決定）",
   "source": "Claude 起草",
   "status": "Claude 起草",
   "classes": [
    {
     "name": "比較政治方法",
     "shortName": "比較政治",
     "desc": "比較不同國家政治制度的理論和方法",
     "need": 1,
     "items": [
      {
       "code": "A04",
       "reason": "政治學入門，涵蓋國家、民主、政體（第 4–6 週）、憲政、選舉、政黨等比較政治子領域；小組論文 20% 可選政治理論或比較政治題目，期中期末考共 60%。是比較政治的基礎，不是專門的方法課。",
       "shortReason": "寫比較政治小組論文",
       "confidence": "中",
       "syllabus": "113-2 ZU1039001 詳備註　https://newdoc.nccu.edu.tw/teaschm/1132/schmPrv.jsp-yy=113&smt=2&num=ZU1039&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E45",
       "reason": "第 2 週比較政治研究途徑，再逐一比較韓國、英、美、法、德、日本、中國的政府體制、政黨與國家社會關係；期中期末考各 35%、小組報告 20%。",
       "shortReason": "比較七國政府體制",
       "confidence": "高",
       "syllabus": "114-2 ZU1946001 錢宜群　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1946&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E15",
       "reason": "第 2 週比較政策分析理論、第 7 週政策移轉，比較中國、香港、澳門的社會保障與醫療政策；小組報告 35%、小組專題 15%。比較的是公共政策而非政治制度，所以給中；也可算在區域類。",
       "shortReason": "比較兩岸三地社會政策",
       "confidence": "中",
       "syllabus": "114-1 ZU1857001 王慧敏　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1857&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "區域與歷史脈絡",
     "shortName": "區域脈絡",
     "desc": "特定亞洲國家或區域的歷史、政治與發展",
     "need": 2,
     "items": [
      {
       "code": "G04",
       "reason": "台灣 1860–1987 的近代化：日治（第 5–6 週）、二二八（第 9–10 週）、戒嚴與威權（第 11 週）、民主轉型（第 13–14 週）；期中與期末口頭報告各 20%、期末論文 40%。",
       "shortReason": "研究台灣近代化寫論文",
       "confidence": "高",
       "syllabus": "115-1 ZU1011001 陳柏良　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1011&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "G08",
       "reason": "探討不穩定勞動、不平等、政治動盪等全球議題如何在亞洲社會出現，以民族誌閱讀和 4 次民族誌實作（20 分）、影像論文（20 分）、期末專題（30 分）為主；偏社會文化，較少談政治制度與歷史。",
       "shortReason": "做亞洲議題民族誌實作",
       "confidence": "中",
       "syllabus": "115-1 ZU1045001 歐子綺　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1045&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E36",
       "reason": "第 3–7 週後進發展理論與發展型國家、第 9–11 週東亞民主化與政治分歧、第 12–15 週中國政治經濟；兩篇反思文 40%、小組報告挑一個東亞國家的議題 40%。",
       "shortReason": "選東亞國家議題做報告",
       "confidence": "高",
       "syllabus": "114-2 ZU1902001 曾偉峯　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1902&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E39",
       "reason": "分析東南亞威權與混合政體的民主化挑戰，並連到中、台、日與新南向政策；期中寫 1000 字政策評論，要用至少 2 個理論分析一個案例（25%），期末 4000–5000 字個案論文（30%）。",
       "shortReason": "用理論寫東南亞政策評論",
       "confidence": "高",
       "syllabus": "115-1 ZU1912001 DeasyRumondang Prisc　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1912&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E44",
       "reason": "東南亞政治入門：殖民遺緒、社會運動、選舉、公民社會、侍從主義、軍人干政、民粹，並有印尼專題；兩篇短文 30%、2500 字個案期末論文 30%。",
       "shortReason": "寫東南亞個案論文",
       "confidence": "高",
       "syllabus": "114-2 ZU1925001 DeasyRumondang Prisc　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1925&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E05",
       "reason": "前半講中共體制、習近平時期政治變遷與都市化、戶口、不平等等社會轉型，後半講香港、澳門、台灣與中國的關係；報告 35%、期末專題 4000 字 15%、期中報告 20%。",
       "shortReason": "寫中國與兩岸三地專題",
       "confidence": "高",
       "syllabus": "115-1 ZU1844001 王慧敏　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1844&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E03",
       "reason": "從古文明、殖民史（第 9 週）到印度政治體制（第 10 週）、外交（第 11 週）、性別、科技與氣候；以講授為主（60%），期末考 40%。只有 1 學分，深度有限。",
       "shortReason": "認識印度政治與外交",
       "confidence": "中",
       "syllabus": "115-1 ZU1842001 潘孟吉　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1842&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E07",
       "reason": "印太區域發展講亞太的安全議題與外交，第 15–16 週分配國家角色做模擬演練（20%）。（驗證時建議新增，Claude 採納）",
       "shortReason": "扮演國家做安全模擬",
       "confidence": "中",
       "syllabus": "115-1 ZU1846001 潘孟吉　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1846&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "社會文化視角",
     "shortName": "社會文化",
     "desc": "從文化、宗教、族群看政治與社會",
     "need": 1,
     "items": [
      {
       "code": "A01",
       "reason": "文化人類學入門，第 3 週種族與族群、第 6 週儀式與象徵、第 10 週殖民、第 11–12 週權力與人權；以參與觀察寫深描報告（25 分）。是通論，沒有聚焦亞洲。",
       "shortReason": "參與觀察寫深描報告",
       "confidence": "中",
       "syllabus": "114-1 ZU1007001 歐子綺　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1007&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "A03",
       "reason": "社會學入門，第 3 週社會建構、第 11 週種族與族群、第 15 週社會變遷；講述 60%、期中期末考共 50%，練習較少，偏通論。",
       "shortReason": "認識族群與社會變遷",
       "confidence": "中",
       "syllabus": "114-2 000216001 劉叡穎　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=000216&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E32",
       "reason": "比較民主與非民主國家的宗教與政治關係（世俗化、基本教義派、暴力），案例包含印度、緬甸、印尼；期中短文要用 2 個理論分析案例，期末 4000–5000 字個案論文。",
       "shortReason": "比較各國宗教與政治",
       "confidence": "高",
       "syllabus": "114-2 ZU1887001 DeasyRumondang Prisc　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1887&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E35",
       "reason": "分析族群、宗教如何塑造民族主義、衝突與歸屬，地區包含東亞、南亞、東南亞；期中 1000 字政策評論要套用 2 個理論於案例，期末 4000–5000 字論文，並可能參訪長老教會或慈濟。",
       "shortReason": "分析宗教族群與民族主義",
       "confidence": "高",
       "syllabus": "115-1 ZU1896001 DeasyRumondang Prisc　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1896&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    }
   ]
  },
  {
   "id": "K10",
   "name": "分析全球健康議題與政策",
   "shortName": "全球健康政策",
   "desc": "能分析一個跨國健康議題的治理結構，用資料或經濟分析找證據，並判斷其中科技帶來的倫理與法律問題。",
   "tracks": "DA、GG＋學院選修",
   "rule": "每類都修到指定門數：全球治理與國際組織 1 門；健康經濟與資料分析 1 門；科技倫理與法律 1 門。同一門課可以同時算兩類（使用者 2026-12-03 決定）",
   "source": "Claude 起草",
   "status": "Claude 起草",
   "classes": [
    {
     "name": "全球治理與國際組織",
     "shortName": "全球治理",
     "desc": "國際組織和全球衛生治理怎麼運作",
     "need": 1,
     "items": [
      {
       "code": "G07",
       "reason": "整門課就是全球衛生治理：第2週WHO與《國際衛生條例》、第4週WHO大流行協定；學生分組扮演各國決策者，第13、15週做WHO公衛緊急事件模擬（占40%），另有國家健康風險報告與口頭報告（30%）、解決方案期末報告（20%）。",
       "shortReason": "扮演各國模擬WHO決策",
       "confidence": "高",
       "syllabus": "115-1 ZU1009001 連賢明、劉汗曦　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1009&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E37",
       "reason": "第2–4週分析國際組織的權力、正當性與國際法角色，第5–15週逐一看聯合國、區域組織、人權、WTO；學生要交反思筆記（10%）、課堂報告（20%），期末考占60%。能學到國際組織怎麼運作，但大綱沒有衛生專題週，「全球衛生」部分要靠G07或自己連結。",
       "shortReason": "分析聯合國等國際組織",
       "confidence": "中",
       "syllabus": "114-1 ZU1908001 張佳康　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1908&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "健康經濟與資料分析",
     "shortName": "健康經濟",
     "desc": "用經濟學和資料分析健康問題",
     "need": 1,
     "items": [
      {
       "code": "E10",
       "reason": "每週以教科書加研究論文講健康保險、道德風險、醫院供給、第9週台灣總額支付、第12週疫情等；每週摘要與小考30%、第8週文獻回顧25%、期末研究計畫25%（須含Data與Empirical Strategy章節）。注意：資料分析停在研究計畫層次，沒有實際跑資料的作業。",
       "shortReason": "寫健康經濟研究計畫",
       "confidence": "高",
       "syllabus": "115-1 ZU1849001 唐孟祺　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1849&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E09",
       "reason": "第2–14週用STATA做迴歸、差異中的差異、處理效果、工具變數，每週作業20%與小考20%、帶回家期中考25%、期末研究計畫25%；資料分析訓練很紮實，但大綱沒有任何健康主題，要靠學生自己把方法用在健康問題上。",
       "shortReason": "用Stata做因果分析",
       "confidence": "中",
       "syllabus": "115-1 ZU1848001 唐孟祺　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1848&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E18",
       "reason": "學生用R等軟體分析跨國調查資料：第6週專講WHO全球老化與成人健康調查（SAGE），三次問題集30%、自訂跨國實證研究40%；健康只是五個資料庫之一，學生可選健康題目但非必然，故信心中。",
       "shortReason": "可用健康調查做跨國分析",
       "confidence": "中",
       "syllabus": "115-1 ZU1860001 蔡咏諭　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1860&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "科技倫理與法律",
     "shortName": "科技倫理",
     "desc": "判斷醫療、生醫和 AI 等科技帶來的倫理與法律問題",
     "need": 1,
     "items": [
      {
       "code": "E01",
       "reason": "課程內容是人體研究與受試者保護、生物資料庫、《人體研究法》《人體生物資料管理條例》、臨床試驗倫理，以及WHO對AI醫療的倫理與規範準則；三次心得或小報告30%、期末5000字以上研究論文35%。注意：限大三以上，須事先取得老師同意（大綱為113-2）。（使用者 2026-12-03 把這類改成「科技倫理與法律」，沿用原理由）",
       "shortReason": "寫生醫倫理研究論文",
       "confidence": "高",
       "syllabus": "113-2 Z23922001 劉宏恩　https://newdoc.nccu.edu.tw/teaschm/1132/schmPrv.jsp-yy=113&smt=2&num=Z23922&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "G02",
       "reason": "AI與倫理：第2週隱私與GDPR、第4週EU AI Act、第6–7週AI假訊息與平台架構、第14週全球AI治理，期末論文40%；沒有醫療單元，但能練習判斷科技的倫理與法律問題（使用者 2026-12-03 把這類改成「科技倫理與法律」後放入；理由取自驗證子代理讀大綱的結果）",
       "shortReason": "分析AI隱私與法規問題",
       "confidence": "中",
       "syllabus": "115-1 ZU1042001 陳柏良　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1042&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    }
   ]
  },
  {
   "id": "K11",
   "name": "設計研究、用證據回答社會問題",
   "shortName": "社會研究設計",
   "desc": "能把一個社會問題寫成研究問題，選擇合適的量化或質性方法蒐集證據，並整合不同學科寫出有根據的論證。",
   "tracks": "DA、GG、SS＋微學程、學院選修",
   "rule": "每類都修到指定門數：研究設計與寫作 1 門；量化分析 1 門；質性與田野 1 門；跨學科整合 1 門。同一門課可以同時算兩類（使用者 2026-12-03 決定）",
   "source": "Claude 起草",
   "status": "Claude 起草",
   "classes": [
    {
     "name": "研究設計與寫作",
     "shortName": "研究設計",
     "desc": "提出研究問題、設計研究、寫學術論證",
     "need": 1,
     "items": [
      {
       "code": "E06",
       "reason": "整門課圍繞寫一份研究計畫（占80%）：引言20%、理論背景30%、研究方法20%、修訂版10%；第4週建立論證樹、第5–6週找文獻與評估文獻，第12–16週口頭答辯研究計畫（20%），須說明研究問題並為方法辯護。",
       "shortReason": "寫研究計畫並口頭答辯",
       "confidence": "高",
       "syllabus": "115-1 ZU1845001 蔡葵希　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1845&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "B06",
       "reason": "第2週從研究困惑到研究問題，第3–5週系統性文獻回顧，之後學問卷、半結構訪談、田野觀察；分段完成研究計畫的六個部分（研究困惑、既有答案、研究問題與資料蒐集設計、初稿等，共24%），另有每週方法練習（36%）。",
       "shortReason": "分段完成研究計畫",
       "confidence": "高",
       "syllabus": "114-2 ZU1012001 江順楠　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1012&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "量化分析",
     "shortName": "量化分析",
     "desc": "用統計或資料分析回答問題",
     "need": 1,
     "items": [
      {
       "code": "G03",
       "reason": "第3–8週學R語言、資料框處理、資料探勘與視覺化，第11週文字探勘與時間序列、第13週GIS、第14週爬蟲；期中考25%、期末專題計畫10%與期末報告35%。偏資料處理與程式，大綱沒寫統計推論（迴歸、檢定）的內容，故信心中。",
       "shortReason": "用R做資料專題報告",
       "confidence": "中",
       "syllabus": "114-2 ZU1047001 卞中佩　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1047&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E09",
       "reason": "第2–14週用STATA做簡單與多元迴歸、合併資料、差異中的差異、處理效果、面板資料、工具變數；每週作業與小考共40%、帶回家實證期中考25%、期末實證研究計畫25%，直接訓練用資料回答因果問題。",
       "shortReason": "用Stata回答因果問題",
       "confidence": "高",
       "syllabus": "115-1 ZU1848001 唐孟祺　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1848&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E18",
       "reason": "用R分析WVS、ISSP、PISA等跨國調查：抽樣、遺漏值、測量信效度、加權，第12–15週中介／調節、固定效果、差異中的差異、多層次模型；三次問題集須交程式與結果（30%），自訂跨國實證研究含假設與分析（40%）。",
       "shortReason": "自訂跨國實證研究",
       "confidence": "高",
       "syllabus": "115-1 ZU1860001 蔡咏諭　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1860&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E24",
       "reason": "用Python完成社會資料分析全流程：第6、9、11、13週分析單元（單變量、z檢定、邏輯斯迴歸、迴歸表、預測機率），第15週分群；每週任務30%、四個里程碑40%、期末儀表板或海報與報告30%。",
       "shortReason": "用Python做迴歸與儀表板",
       "confidence": "高",
       "syllabus": "114-2 ZU1867001 杜福童　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1867&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "質性與田野",
     "shortName": "質性田野",
     "desc": "訪談、田野、民族誌等質性研究",
     "need": 1,
     "items": [
      {
       "code": "A01",
       "reason": "第7–8週參與觀察與厚描述（Geertz），第9週須到現場觀察社會情境兩小時並交厚描述構想，期末交900–1200字厚描述報告（25%）；但這是人類學入門課，多數週次讀理論、有三次單元測驗（30%），田野練習份量小。",
       "shortReason": "觀察兩小時寫厚描述",
       "confidence": "中",
       "syllabus": "114-1 ZU1007001 歐子綺　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1007&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E17",
       "reason": "第3–6週到印尼、菲律賓移工庇護所、小馬尼拉、台北車站做田野走訪，每次要交訪談或政策報告（三次共30%）；之後規劃並執行移工主題高中營隊（35%）。訪談與田野很具體，但後半偏活動執行而非研究分析。",
       "shortReason": "移工庇護所田野訪談",
       "confidence": "高",
       "syllabus": "114-1 ZU1859001 歐子綺　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1859&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "G14",
       "reason": "課程目標明列「反思性民族誌技能」；第4週移工服務中心田野、第8週「Homeland in a Pot」移民香草敘事作業（20%）、社會實踐（20%）、期末展覽（35%）；大綱沒寫訪談或田野方法的教學細節，故信心中。",
       "shortReason": "移工中心田野與敘事作業",
       "confidence": "中",
       "syllabus": "114-2 ZU1006001 歐子綺　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1006&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "A07",
       "reason": "人文地理：期末田野工作報告（書面＋口頭）占30%，指定讀物有《田野敲敲門：現地研究基本功》，有實際田野作業。（驗證時建議新增，Claude 採納）",
       "shortReason": "寫田野工作報告",
       "confidence": "中",
       "syllabus": "114-2 ZU1023001 陳虹穎　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1023&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "跨學科整合",
     "shortName": "跨域整合",
     "desc": "整合自然科學和社會科學的觀點",
     "need": 1,
     "items": [
      {
       "code": "E25",
       "reason": "以E. O. Wilson的「融通」為主軸：第5週做自然科學實驗並交實驗報告（10%），第6–7週比較自然與社會科學方法，第8–10週以環境、健康、科技為案例，期中交整合自然與社會科學觀點的研究論文（20%）；第13–14週還有腦科學、生物工程倫理。",
       "shortReason": "做實驗寫跨領域論文",
       "confidence": "高",
       "syllabus": "113-1 ZU1869001 郭怡君　https://newdoc.nccu.edu.tw/teaschm/1131/schmPrv.jsp-yy=113&smt=1&num=ZU1869&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "S05",
       "reason": "從經濟、政治、生態三方面讀環境社會理論：第8週生態經濟學、第12週多物種民族誌與人類世、第14週環境科學的STS；每週備忘錄36%、自製「環境分析師手冊」12%。整合角度是從社會科學看生態，沒有自然科學本身的實作。",
       "shortReason": "製作環境分析師手冊",
       "confidence": "中",
       "syllabus": "114-2 ZU1864001 江順楠　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1864&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    }
   ]
  },
  {
   "id": "K12",
   "name": "分析科技爭議與數位社會",
   "shortName": "科技爭議分析",
   "desc": "能分析一項科技在社會中引起的爭議，看懂背後的權力和價值衝突，並評估資訊與數位治理的做法。",
   "tracks": "DA、GG、SS＋微學程、學院選修",
   "rule": "每類都修到指定門數：科技與社會理論 1 門；資訊與數位治理 1 門；數位與 AI 素養 1 門。同一門課可以同時算兩類（使用者 2026-12-03 決定）",
   "source": "Claude 起草",
   "status": "Claude 起草",
   "classes": [
    {
     "name": "科技與社會理論",
     "shortName": "STS理論",
     "desc": "科學技術與社會（STS）的分析觀點",
     "need": 1,
     "items": [
      {
       "code": "A05",
       "reason": "以社會學看科技與社會：第3週科技系統失效（Vaughan）、第6週監控、第12週技術決定論、第13週科技與政治；但第4–11週多是Weber、Durkheim、Foucault、Marx等一般社會學理論，評量以期末選擇與簡答考試為主（50%），STS分析的練習較少。",
       "shortReason": "分析科技系統失效與監控",
       "confidence": "中",
       "syllabus": "115-1 ZU1037001 楊智元　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1037&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "G09",
       "reason": "系統介紹STS觀點：第3週技術決定論、第4週技術物的政治性、第5週技術的社會建構、第6週大型技術系統、第10週科學知識社會學、第15週行動者網絡理論，搭配台灣光電與生態案例（第14週）；口頭摘要報告50%、10次課後心得50%，以閱讀討論為主。",
       "shortReason": "讀STS理論寫心得",
       "confidence": "高",
       "syllabus": "115-1 ZU1041001 楊智元　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1041&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "G10",
       "reason": "以台灣科技爭議個案做STS分析：六輕、RCA、離岸風電、農漁電共生、高雄氣爆、核能（第3–13週）；第10週ANT工作坊製作能源爭議地圖（20%），兩人一組6000字期末報告（40%），直接練習分析科技爭議中的權力與價值衝突。",
       "shortReason": "畫能源爭議地圖寫報告",
       "confidence": "高",
       "syllabus": "114-2 ZU1044001 楊智元　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1044&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "資訊與數位治理",
     "shortName": "數位治理",
     "desc": "資料開放、數位權利、資料治理等議題",
     "need": 1,
     "items": [
      {
       "code": "E40",
       "reason": "第11–14週談隱私、數位威權、監控資本主義、假訊息與言論自由，第10、15週參訪司改會數位法小組、開放文化基金會、台權會；「數位自我防衛工作坊」占25%、兩篇個人陳述共35%。取向偏批判與自我賦權，對治理制度設計著墨較少；只有2學分。",
       "shortReason": "參訪人權團體做數位防衛",
       "confidence": "中",
       "syllabus": "113-1 ZU1913001 黃寬心　https://newdoc.nccu.edu.tw/teaschm/1131/schmPrv.jsp-yy=113&smt=1&num=ZU1913&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E13",
       "reason": "開放資料與開放政府：第2週資訊公開法發展、第3–4週透明與課責、第14週數位資料系統治理、第15週倫理挑戰；作業有開放資料視覺化與敘事（20%）、開放資料應用個案研究（25%）、開放資料應用提案（25%）。資料開放部分很完整，假訊息不在範圍內。",
       "shortReason": "做開放資料應用個案研究",
       "confidence": "高",
       "syllabus": "114-2 ZU1855001 蔡咏諭　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1855&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E02",
       "reason": "科技法律與資料治理：大綱涵蓋個資保護、AI治理、平台責任、政府開放資料、跨境資料流，期中分組報告45%、期末分組報告45%，比E40更貼近治理制度。（驗證時建議新增，Claude 採納）",
       "shortReason": "分組分析資料治理法規",
       "confidence": "中",
       "syllabus": "115-1 ZU1841001 彭睿仁　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1841&gop=00&s=1.html",
       "source": "Claude 起草"
      }
     ]
    },
    {
     "name": "數位與 AI 素養",
     "shortName": "AI素養",
     "desc": "實際接觸資料和 AI 工具，知道它們能做什麼、不能做什麼",
     "need": 1,
     "items": [
      {
       "code": "E23",
       "reason": "在Google Colab用Python實作：第3週LLM、NLP、電腦視覺工具，第6–7週用NLP評估文本品質並討論人為偏誤，第10–11週用生成式AI與RAG研究理查三世，第12–13週用影像分割分析〈清明上河圖〉；作業30%、研究專題20%、期末發表40%。需先會基本Python。",
       "shortReason": "用Colab實作AI人文研究",
       "confidence": "高",
       "syllabus": "114-2 ZU1866001 呂欣澤　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1866&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "E24",
       "reason": "從零開始用Python處理真實社會資料（第2–5、8、10、12、14週資料整理、API與爬蟲），每週任務30%與四個里程碑40%；資料面接觸很充分，但AI只有第15週分群，沒有生成式AI或模型限制的討論，所以「AI工具」部分偏弱。",
       "shortReason": "從零處理真實社會資料",
       "confidence": "中",
       "syllabus": "114-2 ZU1867001 杜福童　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1867&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "A06",
       "reason": "資料科學全流程：第2週蒐集資料、第4週標註資料並算IoU、第6–7週K-means、第10–11週TF-IDF與感知器、第13週評估新聞句子分類模型表現（知道模型能做到哪裡）；幾乎每週作業30%、期末蒐集資料並證明資料品質的專題30%。",
       "shortReason": "評估分類模型表現",
       "confidence": "高",
       "syllabus": "115-1 ZU1015001 呂欣澤　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1015&gop=00&s=1.html",
       "source": "Claude 起草"
      },
      {
       "code": "M01",
       "reason": "計算思維與人工智慧：有隔週實習課（30%）做AI程式實作，並討論AI的社會影響與倫理，適合沒有程式基礎的學生。（驗證時建議新增，使用者 2026-12-03 同意採納）",
       "shortReason": "隔週實習做AI程式",
       "confidence": "中",
       "syllabus": "115-1 070393011 吳致勳　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=070393&gop=01&s=1.html",
       "source": "Claude 起草"
      }
     ]
    }
   ]
  }
 ],
 "courses": [
  {
   "code": "B01",
   "name": "經濟學",
   "nameEn": null,
   "credits": 6,
   "category": "必修",
   "tracks": [],
   "foundation": [
    "SS",
    "GG",
    "DA"
   ],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "國貿系、經濟系",
   "level": null,
   "suggestedTerm": "1上、1下",
   "source": "學士班 p.1；選課系統（使用者指定）",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "第6、10週分析政府政策、外部性與公共財對市場效率的影響，觸及經濟體系內的互動，但不是跨領域系統分析。",
    "人際協作": "評量含分組影片報告（15%），屬一般小組作業。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "中",
   "syllabus": "115-1 000219511 吳文傑　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=000219&gop=51&s=1.html"
  },
  {
   "code": "B02",
   "name": "全球研究導論",
   "nameEn": null,
   "credits": 3,
   "category": "必修",
   "tracks": [],
   "foundation": [
    "SS",
    "GG",
    "DA"
   ],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "1上",
   "source": "學士班 p.1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "主要",
    "預測": "部分",
    "規範": "部分",
    "人際協作": "主要"
   },
   "compReason": {
    "系統思考": "目標要整合 GG、SS、DA 三軌視角剖析複雜全球議題；第 6–8 週跨軌議題（如 AI 熱潮與能源轉型），第二次圓桌論壇（圓桌共 50%）要用三軌拆解同一議題、理解其交織。",
    "預測": "第 11 週閱讀《全球風險報告 2026》與 RAND 2045 前瞻研究，屬單次內容觸及。",
    "規範": "第 4 週全球不平等、第 8 週「誰的全球化」、第 6 週「誰該擁有 AI」涉及公平與正義問題，但非評量重點。",
    "人際協作": "課程把「協作技能培養」列為貫穿主軸，目標要透過圓桌論壇與團隊合作展現溝通協調能力；圓桌論壇佔 50%、同儕對話 5%。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1001001 歐子綺　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1001&gop=00&s=1.html"
  },
  {
   "code": "B03",
   "name": "統計學（一）",
   "nameEn": null,
   "credits": 3,
   "category": "必修",
   "tracks": [],
   "foundation": [
    "SS",
    "GG",
    "DA"
   ],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "1上",
   "source": "學士班 p.1",
   "status": "Claude 整理",
   "comp": {
    "人際協作": "部分"
   },
   "compReason": {
    "人際協作": "第 15 週 R 小組專題，規定組員至少來自兩個國家，小組活動佔授課 45%，但協作非評量重點。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1014001 關秉寅　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1014&gop=00&s=1.html"
  },
  {
   "code": "B04",
   "name": "程式設計",
   "nameEn": null,
   "credits": 3,
   "category": "必修",
   "tracks": [],
   "foundation": [
    "SS",
    "GG",
    "DA"
   ],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "1上",
   "source": "學士班 p.1",
   "status": "Claude 整理",
   "comp": {
    "人際協作": "部分"
   },
   "compReason": {
    "人際協作": "授課方式含20%小組活動，作業可由個人或團隊繳交。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1022001 呂欣澤　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1022&gop=00&s=1.html"
  },
  {
   "code": "B05",
   "name": "統計學（二）",
   "nameEn": null,
   "credits": 3,
   "category": "必修",
   "tracks": [],
   "foundation": [
    "SS",
    "GG",
    "DA"
   ],
   "prereqs": [
    "B03"
   ],
   "prereqText": "先修課程為「統計學（一）」",
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "1下",
   "source": "學士班 p.1",
   "status": "Claude 整理",
   "comp": {
    "人際協作": "部分"
   },
   "compReason": {
    "人際協作": "分組（至少兩國學生）做研究專題並報告，屬一般小組作業。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-2 ZU1016001 關秉寅　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1016&gop=00&s=1.html"
  },
  {
   "code": "B06",
   "name": "研究方法",
   "nameEn": null,
   "credits": 3,
   "category": "必修",
   "tracks": [],
   "foundation": [
    "SS",
    "GG",
    "DA"
   ],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "2下",
   "source": "學士班 p.1",
   "status": "Claude 整理",
   "comp": {
    "規範": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "規範": "每種研究方法都討論研究倫理，並要求合乎倫理地使用生成式 AI，屬附帶涉及。",
    "人際協作": "全班共同註解閱讀（24%）與小組討論為主要上課方式，並需訪談與導師諮詢，但未強調協作過程本身。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-2 ZU1012001 江順楠　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1012&gop=00&s=1.html"
  },
  {
   "code": "A01",
   "name": "人類學",
   "nameEn": null,
   "credits": 3,
   "category": "群A",
   "tracks": [
    "SS"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "1上",
   "source": "學士班 p.1",
   "status": "Claude 整理",
   "comp": {
    "規範": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "規範": "第 10–12 週單元「為什麼人權重要」討論殖民、權力與國家暴力，屬內容觸及，未要求學生做價值論證。",
    "人際協作": "授課有 10% 小組活動與期末海報發表，另有與首爾大學學生合作田野的加分項，但協作不是評量重點。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-1 ZU1007001 歐子綺　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1007&gop=00&s=1.html"
  },
  {
   "code": "A02",
   "name": "AI導論",
   "nameEn": "Introduction to AI",
   "credits": 3,
   "category": "群A",
   "tracks": [
    "DA"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {
    "AI": "基礎"
   },
   "unit": "創國 Global Studies",
   "level": "學 B",
   "suggestedTerm": "1下",
   "source": "學士班 p.1；AI微學程 p.1",
   "status": "Claude 整理",
   "comp": {
    "人際協作": "部分"
   },
   "compReason": {
    "人際協作": "第一堂組 3–5 人團隊，各圓桌週與期末由小組報告專題，但大綱未強調協作過程本身。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-2 ZU1017001 卞中佩　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1017&gop=00&s=1.html"
  },
  {
   "code": "A03",
   "name": "社會學",
   "nameEn": null,
   "credits": 3,
   "category": "群A",
   "tracks": [
    "SS"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "社會系",
   "level": null,
   "suggestedTerm": "1下",
   "source": "學士班 p.1；選課系統（使用者指定）",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "課程目標要學生以社會學想像分析個人行為、社會關係與社會制度之間的連結，但未要求跨領域系統分析。",
    "人際協作": "課堂活動含小組活動（授課方式 5%），以小組分析常見假設，屬附帶性質。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-2 000216001 劉叡穎　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=000216&gop=00&s=1.html"
  },
  {
   "code": "A04",
   "name": "政治學",
   "nameEn": null,
   "credits": 3,
   "category": "群A",
   "tracks": [
    "GG"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "1下",
   "source": "學士班 p.1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "規範": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "課程簡介要求思考國家與經濟、社會、文化的關係，第13週談政治經濟與全球化，但未要求分析互動結構。",
    "預測": "課程簡介提到透過當前政治趨勢（如威權復興）思考政治如何形塑未來，屬附帶。",
    "規範": "第3–5週討論政治意識形態、國家與民主，要求批判思考政治議題，但未特別練習價值論證。",
    "人際協作": "每週分組討論並輪流代表報告，另有小組論文與20分鐘報告（20%）。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "113-2 ZU1039001 詳備註　https://newdoc.nccu.edu.tw/teaschm/1132/schmPrv.jsp-yy=113&smt=2&num=ZU1039&gop=00&s=1.html"
  },
  {
   "code": "A05",
   "name": "科技與當代社會",
   "nameEn": null,
   "credits": 3,
   "category": "群A",
   "tracks": [
    "SS"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "2上",
   "source": "學士班 p.1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "規範": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "第3週分析科技系統性失誤（列車事故）、學習成效要求分析科技、媒體與政治的交纏，但以閱讀與期末考為主。",
    "規範": "課程探討社會不平等的來源與後果及「技術物有政治性嗎」，屬內容觸及，未要求價值論證作業。",
    "人際協作": "30%小組閱讀摘要報告，屬一般分組作業。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1037001 楊智元　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1037&gop=00&s=1.html"
  },
  {
   "code": "A06",
   "name": "資料科學",
   "nameEn": "Data Science",
   "credits": 3,
   "category": "群A",
   "tracks": [
    "DA"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {
    "AI": "基礎"
   },
   "unit": "創國 Global Studies",
   "level": "學 B",
   "suggestedTerm": "2上",
   "source": "學士班 p.1；AI微學程 p.1",
   "status": "Claude 整理",
   "comp": {
    "人際協作": "部分"
   },
   "compReason": {
    "人際協作": "授課方式50%為小組活動，期末專題可由團隊完成，但未強調協作過程本身。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1015001 呂欣澤　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1015&gop=00&s=1.html"
  },
  {
   "code": "A07",
   "name": "人文地理",
   "nameEn": "Human Geography",
   "credits": 3,
   "category": "群A",
   "tracks": [
    "SS"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {
    "SUS": "核心"
   },
   "unit": "ICI(B) 2／創國學二",
   "level": "B 學",
   "suggestedTerm": "2下",
   "source": "學士班 p.1；永續微學程 p.1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "主要",
    "規範": "部分",
    "策略": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "課程目標是理解社會與環境的複雜互動並做跨尺度空間分析；「側寫我的城市」四次作業（20%）要分析人與環境關係，第 11 週工作坊繪製資源開採地理。",
    "規範": "第 7–8 週「城市生活的倫理」與權力—權利辯論，目標包含評價差異與不平等的不同立場，但不是主要評量。",
    "策略": "期中考題用來發展個人提案，期末田野報告延續提案，但以研究為主，未要求設計介入方案。",
    "人際協作": "小組田野與 InnoFest/USR Fest 口頭報告，團隊合作佔 10%（同儕互評），屬一般小組作業。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-2 ZU1023001 陳虹穎　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1023&gop=00&s=1.html"
  },
  {
   "code": "A08",
   "name": "行政學",
   "nameEn": null,
   "credits": 3,
   "category": "群A",
   "tracks": [
    "GG"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "2下",
   "source": "學士班 p.1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "規範": "部分",
    "策略": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "目標要分析人、結構、誘因如何形塑官僚行為；第 10 週多層次治理與協力治理，屬部分涉及。",
    "規範": "第 2 週「何謂好政府」、第 14 週 AI 與公共行政倫理，反思文章 1 談公共服務價值，非主要評量。",
    "策略": "目標包含評估治理工具與公部門改革，比較公共行政專題比較各國做法，但未明確要求設計方案。",
    "人際協作": "3–4 人小組做比較公共行政專題（30%），屬一般小組作業。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-2 ZU1043001 蔡咏諭　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1043&gop=00&s=1.html"
  },
  {
   "code": "A09",
   "name": "國際公法",
   "nameEn": null,
   "credits": 3,
   "category": "群A",
   "tracks": [
    "GG"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "2下",
   "source": "學士班 p.2",
   "status": "Claude 整理",
   "comp": {
    "規範": "部分",
    "策略": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "規範": "第10–11週國際人權法、人道法，學習成效要求批判法律材料與論證，但以法律規則為主。",
    "策略": "課程目標提到透過研究、倡議與政策制定來應用國際法，但評量中沒有設計方案的作業。",
    "人際協作": "小組主題報告佔20%（第12週學生報告）。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1005011 張佳康　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1005&gop=01&s=1.html"
  },
  {
   "code": "A10",
   "name": "設計思維",
   "nameEn": null,
   "credits": 3,
   "category": "群A",
   "tracks": [
    "DA"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "3上、3下",
   "source": "學士班 p.2",
   "status": "Claude 整理",
   "comp": {
    "預測": "部分",
    "策略": "主要",
    "人際協作": "主要"
   },
   "compReason": {
    "預測": "第 10 週起勾勒「美好人生」藍圖與里程碑、第 11–15 週設計未來職涯路徑與替代方案，屬個人層次的未來想像。",
    "策略": "學習成效要求依設計思考流程共創解決方案並做成原型；整學期個人專案執行行為設計實驗並迭代（第 2–6 週習慣設計、Good Life 原型）。",
    "人際協作": "學習成效明列與隊友協作溝通、共創方案；團隊表現佔 30%，課程強調心理安全感、同儕回饋框架與協作模擬（第 1、11 週）。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1026001 紀俊麟　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1026&gop=00&s=1.html"
  },
  {
   "code": "G01",
   "name": "AI與治理",
   "nameEn": null,
   "credits": 3,
   "category": "群B",
   "tracks": [
    "GG",
    "DA"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "3上、3下、4上、4下",
   "source": "學士班 p.2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "規範": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "第 4–12 週比較美國市場、中國國家、歐盟權利三種數位監管模式及其全球影響與相互競爭，屬內容涵蓋，未見系統分析作業。",
    "預測": "課程目標是幫助學生因應「即將到來的智慧機器時代」，討論 AI 取代勞動的未來衝擊，但無情境或預測作業。",
    "規範": "課程目標提供倫理基礎，討論 AI 利益能否公平分配、自動決策如何確保道德原則，但評量（報告與期末論文）未明確要求倫理論證。",
    "人際協作": "小組活動占 20%，有期中與期末報告，屬一般分組。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "中",
   "syllabus": "114-2 ZU1046001 陳柏良　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1046&gop=00&s=1.html"
  },
  {
   "code": "G02",
   "name": "AI與倫理",
   "nameEn": null,
   "credits": 3,
   "category": "群B",
   "tracks": [
    "GG",
    "DA"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "3上、3下、4上、4下",
   "source": "學士班 p.2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "規範": "主要",
    "策略": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "第 3、13 週涉及社會技術系統中的公平問題，以及 AI 運算基礎設施的能源與水資源衝擊。",
    "預測": "課程簡介談 AI 取代勞工的社會衝擊評估，第 14 週討論前沿 AI 風險。",
    "規範": "課程目標：建立倫理基礎；每週以應然問題（利益是否公平分配、誰應負責、AI 是否算倫理上永續）討論，期末報告 40%。",
    "策略": "多週探討法律應如何回應 AI（如隱私、言論、責任規範），授課方式含實務模擬活動。",
    "人際協作": "期中、期末報告各 20%，並與國內外學生一同參與線上課程。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1042001 陳柏良　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1042&gop=00&s=1.html"
  },
  {
   "code": "G03",
   "name": "大數據與社會分析",
   "nameEn": null,
   "credits": 3,
   "category": "群B",
   "tracks": [
    "DA"
   ],
   "foundation": [],
   "prereqs": [
    "B03",
    "B05"
   ],
   "prereqText": "先修課程為「統計學（一）」及「統計學（二）」",
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "3上、3下、4上、4下",
   "source": "學士班 p.2",
   "status": "Claude 整理",
   "comp": {
    "人際協作": "部分"
   },
   "compReason": {
    "人際協作": "課程目標要求與隊友共同開發研究專題，授課方式含20%小組活動。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-2 ZU1047001 卞中佩　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1047&gop=00&s=1.html"
  },
  {
   "code": "G04",
   "name": "台灣近代史",
   "nameEn": null,
   "credits": 3,
   "category": "群B",
   "tracks": [
    "SS",
    "GG"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "3上、3下、4上、4下",
   "source": "學士班 p.2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "從政治、經濟、社會、文化四面向分析西方衝擊與台灣、東亞的相互調整。",
    "人際協作": "授課方式含20%小組活動，屬一般分組。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1011001 陳柏良　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1011&gop=00&s=1.html"
  },
  {
   "code": "G05",
   "name": "永續發展與都市政治",
   "nameEn": "Sustainable Development and Urban Politics",
   "credits": 3,
   "category": "群B",
   "tracks": [
    "SS"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {
    "SUS": "進階"
   },
   "unit": "ICI(B) 3&4、ICI (M)、IMAS 1&2／創國學三四、創國碩士、亞太碩一二",
   "level": "B/M 學/碩",
   "suggestedTerm": "3上、3下、4上、4下",
   "source": "學士班 p.2；永續微學程 p.2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "主要",
    "預測": "部分",
    "規範": "主要",
    "策略": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "學習成效：辨識與評估形塑都市永續政治的行動者與力量，並放在地方與全球過程中理解；第 3 週都市政治生態學、第 6 週政策移轉，每週備忘錄與期中考考應用分析。",
    "預測": "第 7 週閱讀氣候變遷下的都市未來，第四單元探討新興永續想像，與九州大學「東亞都市永續未來」課程合作。",
    "規範": "課程核心為培養「永續素養」：判斷哪些作法真正生態友善、社會包容，哪些只是漂綠；第 9 週批判 ESG、探問誰定義永續，並討論環境不正義。",
    "策略": "期末專題（30%）可做分析報告或創作專案；第四單元探討草根實驗與替代治理模式。",
    "人際協作": "兩人一組帶領導讀（13%），小組期末專題含同儕互評，並與日本九州大學跨國共同授課。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "中",
   "syllabus": "114-1 ZU1040001 陳虹穎　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1040&gop=00&s=1.html"
  },
  {
   "code": "G06",
   "name": "全球公民運動",
   "nameEn": null,
   "credits": 3,
   "category": "群B",
   "tracks": [
    "SS",
    "GG"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "3上、3下、4上、4下",
   "source": "學士班 p.2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "規範": "主要",
    "策略": "部分",
    "人際協作": "主要"
   },
   "compReason": {
    "系統思考": "第1週讀 Young「結構作為正義的主體」，目標要求分析運動的社會、文化、政治影響，但未要求系統圖等關係分析。",
    "預測": "課程簡介提到運動如何拉近「仍值得期待的未來」，屬附帶主題，無未來情境作業。",
    "規範": "學習目標明列在全球不平等與結構暴力中培養倫理參與與團結，並要分析運動「相對於價值與目標」的策略選擇；第5週戰術與倫理、每週反思日誌與期末報告都要求價值判斷。",
    "策略": "目標要求分析運動的策略選擇；第8週團隊提交計畫書/工作計畫，但屬研究規劃而非設計介入方案。",
    "人際協作": "學習目標明列團隊合作（群體動態、公平分工、共同承擔成果），評量含學生主持工作坊25%與團隊期中計畫，另有校外參訪、zine 製作工作坊。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-1 ZU1025001 陳虹穎　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1025&gop=00&s=1.html"
  },
  {
   "code": "G07",
   "name": "全球衛生治理",
   "nameEn": null,
   "credits": 3,
   "category": "群B",
   "tracks": [
    "GG"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "3上、3下、4上、4下",
   "source": "學士班 p.2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "規範": "部分",
    "策略": "主要",
    "人際協作": "主要"
   },
   "compReason": {
    "系統思考": "課程強調全球衛生議題需跨國、整合、跨領域處理，涵蓋 One Health 與氣候與健康。",
    "預測": "討論大流行預備，並以模擬公衛緊急事件情境進行演練。",
    "規範": "第 9–10 週討論分配正義與稀缺資源的分配。",
    "策略": "學生在 WHO 模擬中扮演決策者撰寫立場文件，期末提交所屬國家的解決方案報告。",
    "人際協作": "WHO 模擬（佔 40%）由外部專家、公民團體與記者參與，學生分國分角色協作；期中需訪談所屬國家的聯絡人。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1009001 連賢明、劉汗曦　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1009&gop=00&s=1.html"
  },
  {
   "code": "G08",
   "name": "全球議題在亞洲",
   "nameEn": null,
   "credits": 3,
   "category": "群B",
   "tracks": [
    "GG"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "3上、3下、4上、4下",
   "source": "學士班 p.2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "規範": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "第三部分「結構」單元分析不穩定、不平等、供應鏈勞動（如富士康）等跨尺度議題，但目標以人類學觀點批判分析為主，無系統關係分析作業。",
    "規範": "第7–8週不穩定階級、不平等與勞工處境的民族誌閱讀與每週討論問題涉及公平議題，但未要求以原則做規範性論證。",
    "人際協作": "授課方式含30%小組活動與第13週田野參訪，四次民族誌實作與期末報告，但未強調協作過程本身。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1045001 歐子綺　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1045&gop=00&s=1.html"
  },
  {
   "code": "G09",
   "name": "科技社會與文化",
   "nameEn": null,
   "credits": 3,
   "category": "群B",
   "tracks": [
    "SS",
    "GG"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "3上、3下、4上、4下",
   "source": "學士班 p.2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "規範": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "第6週大型技術系統、第14–15週以光電、農業與候鳥案例分析能源轉型中的社會技術交織。",
    "預測": "第13週單元「社會技術想像」探討現代性的未來想像。",
    "規範": "學習目標：辨識科技內生的政治、文化與性別特性，理解科技非中立而帶有價值與權力關係。",
    "人際協作": "兩人一組做口頭摘要報告（50%）。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1041001 楊智元　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1041&gop=00&s=1.html"
  },
  {
   "code": "G10",
   "name": "科技社會與爭議",
   "nameEn": null,
   "credits": 3,
   "category": "群B",
   "tracks": [
    "SS",
    "DA"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "3上、3下、4上、4下",
   "source": "學士班 p.2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "主要",
    "預測": "部分",
    "規範": "部分",
    "策略": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "課程以「系統面」等五個面向分析科技爭議，第10週ANT製圖工作坊要分組畫出能源議題的爭議地圖（20%），分析行動者之間的關係。",
    "預測": "分析面向包括「不確定性」，第2週閱讀「科技治理：面對不確定性的年代」，屬內容觸及。",
    "規範": "案例如RCA事件「遲來的正義」、環評知識的政治，觸及正義議題，但未要求價值論證。",
    "策略": "學習目標寫「從而提出行動方案的可能」，但沒有對應的方案設計作業。",
    "人際協作": "口頭報告與期末報告都是兩人一組，屬一般小組作業。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-2 ZU1044001 楊智元　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1044&gop=00&s=1.html"
  },
  {
   "code": "G11",
   "name": "假訊息治理與民主政治",
   "nameEn": null,
   "credits": 3,
   "category": "群B",
   "tracks": [
    "GG",
    "DA"
   ],
   "foundation": [],
   "prereqs": [
    "A06"
   ],
   "prereqText": "先修課程為「資料科學」",
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "3上、3下、4上、4下",
   "source": "學士班 p.2",
   "status": "Claude 整理",
   "comp": {
    "規範": "部分",
    "策略": "部分"
   },
   "compReason": {
    "規範": "只看課名：「民主政治」可能涉及民主價值與言論自由的取捨。",
    "策略": "只看課名：「假訊息治理」可能涉及治理策略的設計。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "低",
   "syllabus": "只看課名（有開課但沒有上傳教學大綱）"
  },
  {
   "code": "G12",
   "name": "國際人權法",
   "nameEn": null,
   "credits": 3,
   "category": "群B",
   "tracks": [
    "GG"
   ],
   "foundation": [],
   "prereqs": [
    "A09"
   ],
   "prereqText": "先修課程為「國際公法」",
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "3上、3下、4上、4下",
   "source": "學士班 p.3",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "規範": "主要",
    "策略": "部分",
    "人際協作": "主要"
   },
   "compReason": {
    "系統思考": "課程把國際人權法視為地方與全球治理的一環，比較聯合國、歐洲、美洲、非洲體系與台灣在地化實施，屬多層次治理但以制度介紹為主。",
    "規範": "第8–13週以判例分析不遣返、現代奴役、歧視、氣候與人權等原則，期中蘇格拉底式口試與期末模擬法庭各35%依「論證品質」評分，要求以人權原則做規範論證。",
    "策略": "期末模擬法庭中替申請方或被告國構思法律論證策略並交換書狀，屬附帶的倡議策略練習。",
    "人際協作": "每組3人須來自不同文化與學科背景合作製作podcast，期末以團隊進行模擬法庭（35%）對抗辯論，屬模擬協商/會議型協作評量。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1024001 翁燕菁　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1024&gop=00&s=1.html"
  },
  {
   "code": "G13",
   "name": "國際創新管理",
   "nameEn": null,
   "credits": 3,
   "category": "群B",
   "tracks": [
    "DA"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "3上、3下、4上、4下",
   "source": "學士班 p.3",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "策略": "主要",
    "人際協作": "主要"
   },
   "compReason": {
    "系統思考": "目標要求把四種創新管理取徑應用於美、印、台、德的AI個案並比較其情境適用性，觸及跨國脈絡但未分析系統互動。",
    "預測": "課程簡介要學生檢視AI與工業5.0如何改變全球創新，備忘錄要求反思AI的影響，屬趨勢討論、非主要評量。",
    "策略": "學習目標明列「在書面報告中設計創新管理策略」「在簡報中論證策略」，第二部分以產品市場適配、目標、資源、監測與評估工具設計執行計畫。",
    "人際協作": "評量大部分為小組備忘錄、多次小組簡報與期末工作坊（合計約60%），評分標準明列「小組協作與平均貢獻」，各組並帶領全班討論。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "中",
   "syllabus": "114-2 ZU1028001 韋積慶、黃慧娟　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1028&gop=00&s=1.html"
  },
  {
   "code": "G14",
   "name": "移民與全球化",
   "nameEn": null,
   "credits": 3,
   "category": "群B",
   "tracks": [
    "SS",
    "GG"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": null,
   "level": null,
   "suggestedTerm": "3上、3下、4上、4下",
   "source": "學士班 p.3",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "規範": "部分",
    "策略": "主要",
    "人際協作": "主要"
   },
   "compReason": {
    "系統思考": "目標要求分析遷移理論的社會、政治、文化面向，第4週讀「不穩定鏈」等跨國勞動遷移結構，但無系統分析作業。",
    "規範": "第7週邊界、國家與種族主義及目標「培養社會責任意識」涉及正義與權利，但評量未要求規範論證。",
    "策略": "評量含社會實踐20%與期末展覽35%，學生策劃展覽倡議移民困境與融入策略，目標明列培養「行動」為社群帶來正面影響。",
    "人際協作": "課程結合USR計畫，邀新移民、移工與NGO到課分享，學生至移民社群做社會實踐並參與聯合USR展覽，屬與外部社群合作。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-2 ZU1006001 歐子綺　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1006&gop=00&s=1.html"
  },
  {
   "code": "G15",
   "name": "環境人文：理論與議題",
   "nameEn": "Environmental Humanities: Theories and Issues",
   "credits": 3,
   "category": "群B",
   "tracks": [
    "SS"
   ],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {
    "SUS": "核心"
   },
   "unit": "ICI(B) 3&4／創國學三四",
   "level": "B 學",
   "suggestedTerm": "3上、3下、4上、4下",
   "source": "學士班 p.3；永續微學程 p.1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "規範": "部分"
   },
   "compReason": {
    "系統思考": "只看課名：環境人文可能探討人與環境的關係。",
    "規範": "只看課名：環境人文通常涉及環境倫理與價值。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "低",
   "syllabus": "只看課名（找不到教學大綱）"
  },
  {
   "code": "M01",
   "name": "計算思維與人工智慧／計算思維與人工智慧應用導論",
   "nameEn": "Computational Thinking and Artificial Intelligence / Computational Thinking and Introduction to Artificial Intelligence",
   "credits": 3,
   "category": "不在學士班科目表",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {
    "AI": "進階"
   },
   "unit": "AI中心/人智應學士 IAIC/Bachelor Program in Artificial Intelligence Applications",
   "level": "學 B",
   "suggestedTerm": null,
   "source": "AI微學程 p.1",
   "status": "Claude 整理",
   "comp": {
    "預測": "部分",
    "規範": "部分",
    "策略": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "預測": "第 9 週介紹人工智慧發展歷程與未來趨勢，屬單週內容。",
    "規範": "第 14 週討論未來 AI 應用的倫理問題，課程目標含公民素養，屬單週內容。",
    "策略": "期末 AI 與永續專題（25%）以 no-code AI 實作，可能涉及提出解法，但大綱未說明需設計介入方案。",
    "人際協作": "課程目標提到透過期末專題提升溝通、領導力與團隊合作，小組活動占 15%。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 070393011 吳致勳　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=070393&gop=01&s=1.html"
  },
  {
   "code": "M02",
   "name": "人工智慧方法與工具",
   "nameEn": "Artificial Intelligence : Methods and Tools",
   "credits": 3,
   "category": "不在學士班科目表",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {
    "AI": "進階"
   },
   "unit": "AI中心/人智應學士 IAIC/Bachelor Program in Artificial Intelligence Applications",
   "level": "學 B",
   "suggestedTerm": null,
   "source": "AI微學程 p.1",
   "status": "Claude 整理",
   "comp": {
    "規範": "部分",
    "策略": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "規範": "課程目標包含培養永續素養、落實大學社會責任，屬附帶。",
    "策略": "期末要完成一個結合 SDGs 的人工智慧專案。",
    "人際協作": "第 15 週為社區孩童舉辦 AI 園遊會，進行場域實踐。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 070394021 吳致勳　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=070394&gop=02&s=1.html"
  },
  {
   "code": "M03",
   "name": "深度學習：基礎及應用",
   "nameEn": "Deep Learning：Fundamentals and Applications",
   "credits": 3,
   "category": "不在學士班科目表",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {
    "AI": "進階"
   },
   "unit": "資訊系 Computer Science",
   "level": "碩 M；大三大四由開課單位加簽",
   "suggestedTerm": null,
   "source": "AI微學程 p.1",
   "status": "Claude 整理",
   "comp": {},
   "compReason": {},
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 753826001 彭彥璁　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=753826&gop=00&s=1.html"
  },
  {
   "code": "M04",
   "name": "生成式AI及資料科學應用實作",
   "nameEn": "Capstone: Practice of Generative AI and Data Science",
   "credits": 3,
   "category": "不在學士班科目表",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {
    "AI": "應用"
   },
   "unit": "創國 Global Studies",
   "level": "學 B",
   "suggestedTerm": null,
   "source": "AI微學程 p.1",
   "status": "Claude 整理",
   "comp": {
    "策略": "主要",
    "人際協作": "主要"
   },
   "compReason": {
    "策略": "團隊依合作單位提出的真實需求，設計工作流程、提交提案並實作AI專案解決實際問題。",
    "人際協作": "與AMD等合作單位與業師合作，2–5人團隊每週開會報告進度，並有回饋工作坊。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1870001 卞中佩　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1870&gop=00&s=1.html"
  },
  {
   "code": "M05",
   "name": "生成式AI實作",
   "nameEn": "Capstone: Generative AI",
   "credits": 3,
   "category": "不在學士班科目表",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {
    "AI": "應用"
   },
   "unit": "創國 Global Studies",
   "level": "學 B",
   "suggestedTerm": null,
   "source": "AI微學程 p.1",
   "status": "Claude 整理",
   "comp": {
    "策略": "主要",
    "人際協作": "主要"
   },
   "compReason": {
    "策略": "課程目標是用生成式AI解決合作企業的真實問題，第9–13週做問題分析、方案設計、提案與原型開發，方案設計（40%）與原型（30%）是主要評量。",
    "人際協作": "與三家企業合作，企業代表每週參與課堂活動，學生分組完成企業專案並在InnoFest發表、交付企業。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "中",
   "syllabus": "114-2 ZU1883001 呂欣澤　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1883&gop=00&s=1.html"
  },
  {
   "code": "S01",
   "name": "國際永續發展專題",
   "nameEn": "Key Issues in International Sustainable Development",
   "credits": 3,
   "category": "不在學士班科目表",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {
    "SUS": "基礎"
   },
   "unit": "Graduate Institute of Development Studies／國發所",
   "level": "通識課程",
   "suggestedTerm": null,
   "source": "永續微學程 p.1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "規範": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "依主題涵蓋氣候、食物、能源、水、廢棄物等，並讀氣候治理的尺度（Adger）與河川流域治理，但未要求分析互動關係。",
    "規範": "第4週「情緒與道德」讀倫理發展，第10週環境正義，但評量只見課堂討論與個人期末論文，未明列價值論證要求。",
    "人際協作": "評量含小組口頭報告30%，屬一般小組作業。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "中",
   "syllabus": "114-2 044110001 何浩慈　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=044110&gop=00&s=1.html"
  },
  {
   "code": "S02",
   "name": "氣候變遷對社會韌性的挑戰",
   "nameEn": "Climate Resilience in Motion",
   "credits": 3,
   "category": "不在學士班科目表",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {
    "SUS": "基礎"
   },
   "unit": "International College of Innovation／創國學院",
   "level": "通識課程",
   "suggestedTerm": null,
   "source": "永續微學程 p.1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "主要",
    "預測": "主要",
    "規範": "部分",
    "策略": "主要",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "目標要求解讀排放、危害、暴露、脆弱度與調適能力資料並說明減緩、調適與韌性的關係；第10週分析能源轉型與國安的取捨，第12週把熱浪當作系統性風險分析。",
    "預測": "目標明列「用情境模擬器比較政策路徑並溝通不確定性」，第6–7週IPCC情境與排放路徑、En-ROADS模擬，期末小組要研究2050年部門脫碳路徑。",
    "規範": "目標要求以氣候正義評估減緩與調適選項，第12週辨識不當調適與公平問題，屬評估面向之一。",
    "策略": "目標明列「共同設計具執行路徑與可衡量指標的氣候韌性行動方案」，期末小組報告40%與第12週設計社區熱韌性策略。",
    "人際協作": "期末為3–5人小組作業，第12週角色扮演討論，目標寫「共同設計」，但未強調與外部夥伴協作。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 044120001 呂采穎、趙家緯　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=044120&gop=00&s=1.html"
  },
  {
   "code": "S03",
   "name": "永續發展與地方創生",
   "nameEn": "Sustainable Development and Regional Revitalization",
   "credits": 3,
   "category": "不在學士班科目表",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {
    "SUS": "基礎"
   },
   "unit": "International College of Innovation／創國學院",
   "level": "通識課程",
   "suggestedTerm": null,
   "source": "永續微學程 p.1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "規範": "部分",
    "策略": "主要",
    "人際協作": "主要"
   },
   "compReason": {
    "系統思考": "課程簡介要求把經濟、社會、環境整合進地方發展策略，第6週探討永續城鄉、觀光與地方創生的關係，但無系統分析作業。",
    "預測": "第15週「反思影響、規劃未來」單次課程探討永續發展與地方創生的未來方向。",
    "規範": "第2–3週SDGs原則及課程主題中的社會公平，屬內容介紹與討論。",
    "策略": "目標明列「發展並評估地方經濟多元化策略」「專案規劃、實施與評估的實務技能」，並為萬華在地組織製作短影片（田野作業35%）。",
    "人際協作": "目標強調社區參與與利害關係人參與，兩次萬華田野與在地組織互動、與在地公司夥伴合作完成實作。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "113-2 ZU1881001 蔡文宜　https://newdoc.nccu.edu.tw/teaschm/1132/schmPrv.jsp-yy=113&smt=2&num=ZU1881&gop=00&s=1.html"
  },
  {
   "code": "S04",
   "name": "創新與全球發展",
   "nameEn": "Innovation and Global Development",
   "credits": 3,
   "category": "不在學士班科目表",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {
    "SUS": "基礎"
   },
   "unit": "ICI(B) 2&3&4／創國學二三四",
   "level": "B 學",
   "suggestedTerm": null,
   "source": "永續微學程 p.1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "主要",
    "預測": "部分",
    "規範": "部分",
    "策略": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "學習目標要「辨識並分析創新背後全球議題的脈絡」「發展利害關係人分析能力」，學期個案研究（41%）使用利害關係人分析繪圖工具，第12週社會—技術轉型。",
    "預測": "課程核心問題之一是辨識創新是否帶來非預期後果，屬附帶的影響預評。",
    "規範": "第13週負責任研究與創新、第14週「超越解方」討論創新的正當性，但無明確價值論證作業。",
    "策略": "目標是用多種取徑評估既有或潛在創新，第10–11週政策與商業模式創新，但學生不需自行設計方案。",
    "人際協作": "兩人一組完成個案研究並做田野調查，第15–16週課堂互評草稿，屬一般小組合作。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1873001 江順楠　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1873&gop=00&s=1.html"
  },
  {
   "code": "S05",
   "name": "社會理論中的全球環境：經濟、政治與生態",
   "nameEn": "Global Environment in Social Theory: Economics, Politics, and Ecology",
   "credits": 3,
   "category": "不在學士班科目表",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {
    "SUS": "核心"
   },
   "unit": "ICI(B) 2&3&4／創國學二三四",
   "level": "B 學",
   "suggestedTerm": null,
   "source": "永續微學程 p.1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "主要",
    "規範": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "課程以經濟、政治、生態三面向的相互關聯理解社會與環境的複雜關係，第二部分為跨尺度環境治理；目標要求整合不同理論傳統分析具體環境議題，並製作「環境分析師手冊」與期末分析考。",
    "規範": "第5週生態馬克思主義、第8週去成長、第11週環境正義、第13週女性主義政治生態學，比較不同理論立場，但評量未明列規範判斷。",
    "人際協作": "每人輪流擔任小組討論引導者並撰寫討論摘要，屬課內協作，未涉外部夥伴。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-2 ZU1864001 江順楠　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1864&gop=00&s=1.html"
  },
  {
   "code": "S06",
   "name": "永續發展數據分析：理論與應用",
   "nameEn": "Data Analysis for Sustainable Development: Theory and Applications",
   "credits": 3,
   "category": "不在學士班科目表",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {
    "SUS": "進階"
   },
   "unit": "創國學三四、創國碩士、應社碩一二",
   "level": "B/M 學/碩",
   "suggestedTerm": null,
   "source": "永續微學程 p.2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "策略": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "目標要用數據分析企業、階級、族群與國家等行動者如何影響永續發展進程，第4週組織與環境、第6週國家與國際援助。",
    "預測": "第8週氣候風險、社會脆弱度與永續指標，屬單一主題。",
    "策略": "第13–14週政大能源使用與節電策略、校園能源儀表板與解方實作，期末提案報告，屬附帶的方案提出。",
    "人際協作": "授課方式含25%小組活動，學生須回饋他組評論文章，屬一般小組作業。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "中",
   "syllabus": "115-1 ZU1895001 卞中佩　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1895&gop=00&s=1.html"
  },
  {
   "code": "S07",
   "name": "蓋婭政治與戰時生態學",
   "nameEn": "Gaiapolitics and War Ecology",
   "credits": 3,
   "category": "不在學士班科目表",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {
    "SUS": "進階"
   },
   "unit": "ICI(B) 3&4、Sociology(B)3&4、Sociology(M)1&2／創國學三四、社會學三四、社會碩一二",
   "level": "B/M 學/碩",
   "suggestedTerm": null,
   "source": "永續微學程 p.2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "規範": "部分",
    "策略": "部分",
    "人際協作": "主要"
   },
   "compReason": {
    "系統思考": "課程以「戰爭生態學」連結氣候緊急、能源安全、水、塑膠與國安等議題，但評量只有出席參與與田野剪貼簿，未要求系統分析。",
    "預測": "課程簡介探討社會韌性與能源轉型如何影響集體面對氣候變遷與戰爭「情境」的準備，第11週辯論核電重啟，屬內容討論。",
    "規範": "第12週人權博物館與前政治犯對談、課程延續跨物種正義關懷，屬參訪討論。",
    "策略": "第9週民防與停電因應、第14週準備問題向立委提問，屬附帶的行動準備。",
    "人際協作": "每週多次「協商劇場」（第2–3週起），與NGO、民防團體、學者與立委面對面討論，參與與小組討論占60%。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1875001 彭保羅　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1875&gop=00&s=1.html"
  },
  {
   "code": "S08",
   "name": "永續發展商業模式：選擇、實施與最佳案例分析",
   "nameEn": "Sustainable Business Strategy: Choice, Implementation and Best Practices Sharing",
   "credits": 3,
   "category": "不在學士班科目表",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {
    "SUS": "進階"
   },
   "unit": "社會學三四、創國學三四、社會碩一二",
   "level": "B/M 學/碩",
   "suggestedTerm": null,
   "source": "永續微學程 p.2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "規範": "主要",
    "策略": "主要",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "第1週分析碳政策對企業營運的轉型風險，第6週、第12週分析全球供應鏈合規與勞動權益，屬供應鏈分析但以個案評估為主。",
    "預測": "第1週氣候變遷趨勢與轉型風險、追蹤淨零承諾執行時程，屬附帶。",
    "規範": "學習成效要求運用國際人權與DEI框架剖析企業員工福祉與家庭照護差異，第3週ISO 26000、ILO勞動標準，並以此評估企業表現與辨識漂綠。",
    "策略": "目標明列「結合財政工具與組織策略，針對治理缺陷與供應鏈弱點提出具體可行方案」，期末專題（含分組討論45%）提出前瞻策略與改善建議。",
    "人際協作": "分組討論及期末報告占45%，另有企業參訪與專家論壇，但未強調協作過程。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1868001 蔡文宜　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1868&gop=00&s=1.html"
  },
  {
   "code": "S09",
   "name": "探索淨零排放路徑：概論與行動設計",
   "nameEn": "Pathways to Net-Zero Emission: Theory and Actions Design",
   "credits": 3,
   "category": "不在學士班科目表",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {
    "SUS": "進階"
   },
   "unit": "ICI(B) 3&4、ICI (M)／創國學三四、創國碩士",
   "level": "B/M 學/碩",
   "suggestedTerm": null,
   "source": "永續微學程 p.2",
   "status": "Claude 整理",
   "comp": {
    "預測": "部分",
    "策略": "部分"
   },
   "compReason": {
    "預測": "只看課名：「淨零排放路徑」可能涉及未來路徑與情境。",
    "策略": "只看課名：「行動設計」可能要求設計減碳行動方案。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "低",
   "syllabus": "只看課名（找不到教學大綱）"
  },
  {
   "code": "S10",
   "name": "量化的環境治理：永續指標的實作與政治",
   "nameEn": "Governing Environment by Numbers: the Practices and Politics of Sustainability Metrics",
   "credits": 3,
   "category": "不在學士班科目表",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {
    "SUS": "進階"
   },
   "unit": "ICI(B) 3&4／創國學三四",
   "level": "B 學",
   "suggestedTerm": null,
   "source": "永續微學程 p.2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "規範": "部分",
    "策略": "部分",
    "人際協作": "主要"
   },
   "compReason": {
    "系統思考": "第11–12週碳盤查的組織與營運邊界、範疇三價值鏈排放，觸及價值鏈分析但以會計架構為主。",
    "規範": "集體報告要問大學報告書揭示其如何理解「環境責任」，第4週可共量化、第15週數字信任，討論量化治理的政治性。",
    "策略": "學習目標寫「評估量化治理的限制並提出替代做法」，但沒有對應的方案設計作業。",
    "人際協作": "全班集體撰寫一份全球高教永續報告的批判報告並公開發表（27%），強調整合成一致報告；另與政大永續辦公室、綠色公民行動聯盟互動及LinkedIn專業社群討論（26%）。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1850001 江順楠　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1850&gop=00&s=1.html"
  },
  {
   "code": "E01",
   "name": "生物醫學倫理與法律（一）",
   "nameEn": "Bioethics and Law (Ⅰ)",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學士",
   "suggestedTerm": null,
   "source": "選課系統 113-2",
   "status": "Claude 整理",
   "comp": {
    "規範": "主要"
   },
   "compReason": {
    "規範": "課程目標聚焦生醫研究受試者保護與 AI 醫療的倫理治理（依 WHO 指引討論可負責、可信賴、透明等原則），評量含重視討論的平時成績 35%、三次心得作業與期末研究報告。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "中",
   "syllabus": "113-2 Z23922001 劉宏恩　https://newdoc.nccu.edu.tw/teaschm/1132/schmPrv.jsp-yy=113&smt=2&num=Z23922&gop=00&s=1.html"
  },
  {
   "code": "E02",
   "name": "科技法律與資料治理",
   "nameEn": "Technology Law and Data Governance",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 115-1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "規範": "部分",
    "策略": "主要",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "分析政府、企業、平台、資料中介在資料治理中的責任分工與相互關係，屬部分涉及。",
    "預測": "第 12 週風險導向的 AI 規範，期末報告要評估治理風險，屬附帶涉及。",
    "規範": "每週案例討論資料治理與公共利益、產業創新、基本權保障之間的關係，涉及價值取捨，但以法規分析為主。",
    "策略": "學習成效要求對爭議案例提出法律或政策改革建議；期末小組報告（45%）必須針對具體議題提出法律或政策改革方案。",
    "人際協作": "期中小組口頭報告與期末小組報告，屬一般小組作業。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1841001 彭睿仁　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1841&gop=00&s=1.html"
  },
  {
   "code": "E03",
   "name": "認識印度：從古文明到現代發展",
   "nameEn": "Understanding India: Ancient Civilisation to Contemporary Era",
   "credits": 1,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學一創國學二創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 115-1",
   "status": "Claude 整理",
   "comp": {
    "人際協作": "部分"
   },
   "compReason": {
    "人際協作": "評量含模擬演練（Simulation Exercise）20%與課堂報告，但大綱未說明協作內容。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "中",
   "syllabus": "115-1 ZU1842001 潘孟吉　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1842&gop=00&s=1.html"
  },
  {
   "code": "E04",
   "name": "AI時代的創新與產品管理",
   "nameEn": "Innovation and Product Management in the AI Era",
   "credits": 1,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 115-1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "策略": "主要",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "用AI模擬市場機會、顧客、價值主張等動態，並做波特五力分析。",
    "預測": "第3天教情境式策略規劃（OGSM）、敏感度分析與財務預測。",
    "策略": "課程目標：用精實創業方法管理創新專案；作業要做含價值主張、市場分析與執行計畫的小組提案。",
    "人際協作": "小組活動與討論占30%、期末小組報告，屬一般小組作業。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1843001 韋積慶　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1843&gop=00&s=1.html"
  },
  {
   "code": "E05",
   "name": "治理中國：政治變遷、社會轉型與台港澳關係",
   "nameEn": "Governing China: Political Change, Social Transformation, and Relation s with Taiwan, Hong Kong, and Macau",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 115-1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "第 7 週整合政治秩序、國家能力、國家—社會、政治經濟、社會轉型等脈絡；第 14 週兩岸經濟互賴與安全、美中台三角關係，屬內容層次。",
    "預測": "第 7 週討論中國走向民主化、崩潰或威權韌性的可能路徑，屬單次觸及。",
    "人際協作": "每位學生須帶領或共同帶領一次讀書討論（課堂討論 20%），期末小組或個人案例報告。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1844001 王慧敏　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1844&gop=00&s=1.html"
  },
  {
   "code": "E06",
   "name": "學術寫作的邏輯與研究設計",
   "nameEn": "Designing and Understanding Research",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 115-1",
   "status": "Claude 整理",
   "comp": {},
   "compReason": {},
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1845001 蔡葵希　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1845&gop=00&s=1.html"
  },
  {
   "code": "E07",
   "name": "印太區域發展",
   "nameEn": "Regional Development in Indo-Pacific",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 115-1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "策略": "部分",
    "人際協作": "主要"
   },
   "compReason": {
    "系統思考": "課程目標要學生把區域地緣政治與亞太及全球局勢相互關聯起來分析。",
    "預測": "閱讀與討論涉及亞洲衝突與合作的前景（如美中關係是否必然衝突），並在模擬中面對安全危機情境。",
    "策略": "學生被指派為特定國家或角色，在安全危機模擬中做出決策。",
    "人際協作": "第 15–16 週兩次角色模擬演練（佔 20%），學生扮演不同國家進行互動與決策，課程簡介也強調此設計。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "中",
   "syllabus": "115-1 ZU1846001 潘孟吉　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1846&gop=00&s=1.html"
  },
  {
   "code": "E08",
   "name": "創新領導與新興科技",
   "nameEn": "Leadership for Innovation in Emerging Technologies",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 115-1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "規範": "部分",
    "策略": "部分",
    "人際協作": "主要"
   },
   "compReason": {
    "系統思考": "用結構、人力資源、政治、象徵四個組織框架分析領導風格對決策、協調、權力的影響，屬組織層次的部分涉及。",
    "規範": "第 8 週倫理領導，課程簡介涵蓋演算法偏誤、隱私、AI for social good，目標評估負責任的科技採用策略，但非主要評量。",
    "策略": "目標要「設計並論證」個人領導策略，期末論文與領導反思處理，但屬個人層次，不是介入或轉型方案。",
    "人際協作": "課程本身即培養領導力；每週小組備忘錄（24%）、小組簡報評分含協作與平均貢獻，第 1 週共同訂定班規，第 3 週政治框架談權力、衝突與協商。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1847001 黃慧娟　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1847&gop=00&s=1.html"
  },
  {
   "code": "E09",
   "name": "實證經濟學與資料分析",
   "nameEn": "Empirical Economics and Data Analysis",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 115-1",
   "status": "Claude 整理",
   "comp": {},
   "compReason": {},
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1848001 唐孟祺　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1848&gop=00&s=1.html"
  },
  {
   "code": "E10",
   "name": "健康經濟學",
   "nameEn": "Health Economics",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 115-1",
   "status": "Claude 整理",
   "comp": {},
   "compReason": {},
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1849001 唐孟祺　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1849&gop=00&s=1.html"
  },
  {
   "code": "E11",
   "name": "重塑世界的想像：社會變革的政治與藝術",
   "nameEn": "Reimagining the World: The Politics and Art of Social Change",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學一創國學二創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 114-2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "主要",
    "規範": "主要",
    "策略": "部分",
    "人際協作": "主要"
   },
   "compReason": {
    "系統思考": "學習目標要用女性主義、原住民、廢除主義等框架分析權力系統，但未要求分析跨領域互動關係。",
    "預測": "課程主軸是想像並共同創造「可能的世界」，第 6–7 週去成長、第 8–9 週以科幻文學想像地球未來，第 9 週課堂活動讓學生建構另類照護、親屬與正義的世界，目標要發展共同願景。",
    "規範": "以監獄廢除、修復式與轉型正義、原住民世界觀、非人類動物等議題討論正義與照護，學習目標要學生反思自身倫理與政治承諾。",
    "策略": "第 3–4 週設計並發表給土城少年觀護所使用的教案，第 7 週構思「在政大能做到什麼改變」的期末專題，但期末專題形式偏工作坊而非完整行動方案。",
    "人際協作": "學習目標強調協作發展共同願景，第 13–16 週期末專題由學生在台灣某地點帶領全班進行工作坊（引導），學生小組並為全班選讀材料。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "中",
   "syllabus": "114-2 ZU1853001 郭怡慧　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1853&gop=00&s=1.html"
  },
  {
   "code": "E12",
   "name": "國際司法與國際秩序",
   "nameEn": "International Courts and Tribunals: Rules and Orders",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學二創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 114-2",
   "status": "Claude 整理",
   "comp": {
    "規範": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "規範": "第 11–12 週反思國際刑事司法對正義的實現、主權與法治之間的張力，但評量以法律分析為主，未要求價值論證。",
    "人際協作": "期中、期末報告與 20% 小組活動，屬一般課堂活動。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-2 ZU1854001 田力品　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1854&gop=00&s=1.html"
  },
  {
   "code": "E13",
   "name": "開放資料與開放政府",
   "nameEn": "Open Data and Open Government",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學二創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 114-2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "規範": "部分",
    "策略": "主要"
   },
   "compReason": {
    "系統思考": "開放資料應用案例研究（25%）要分析資料如何轉化為服務並為使用者與社會創造價值，屬部分涉及。",
    "規範": "反思文章題目如「透明是否保證問責」「NGO 是否有揭露義務」，第 15 週開放政府的倫理挑戰，屬單次作業。",
    "策略": "目標要「設計以資料為本的方案解決真實治理挑戰」；期末開放資料應用提案（25%）要設計 app 或服務並處理執行上的治理挑戰。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-2 ZU1855001 蔡咏諭　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1855&gop=00&s=1.html"
  },
  {
   "code": "E14",
   "name": "創新與領導力：矽谷模式",
   "nameEn": "Innovation and Leadership: the Silicon Valley Way",
   "credits": 1,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 114-1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "策略": "主要",
    "人際協作": "主要"
   },
   "compReason": {
    "系統思考": "第2天分析創新擴散、技術接受與波特五力等競爭結構。",
    "預測": "第3天「策略性管理不確定性」、情境式策略規劃與財務預測。",
    "策略": "課程目標：用精實創業管理創新專案、運用策略架構；作業為含執行計畫的小組提案。",
    "人際協作": "課程目標：在不確定中有效領導團隊；第3天練習團隊動態、跨界領導，並做團隊事後檢討（AAR）。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-1 ZU1856001 韋積慶　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1856&gop=00&s=1.html"
  },
  {
   "code": "E15",
   "name": "兩岸公共政策比較研究",
   "nameEn": "Comparative Public Policy in Greater China",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 114-1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "規範": "部分",
    "策略": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "學習目標要分析社會經濟、社會政治與制度環境如何影響大中華地區的公共政策發展，第6週探討全球化對各地政策議程的影響。",
    "規範": "第9週討論社會安全改革的公平挑戰、第13週討論環境正義，屬內容觸及。",
    "策略": "學習目標：運用分析技巧檢視政策移轉的選項，處理真實世界問題；但未明確要求設計方案。",
    "人際協作": "第14–15週分組報告（35%）與小組書面報告，學習目標含團隊合作，但未強調協作過程。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-1 ZU1857001 王慧敏　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1857&gop=00&s=1.html"
  },
  {
   "code": "E16",
   "name": "數位賦能教育科技管理研究",
   "nameEn": "Study on Digital Empowerment and Education Technology Management",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 114-1、115-1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "策略": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "課程簡介提到學習 MIT 系統動力學建模，但每週進度未見對應活動。",
    "預測": "課程簡介提到以模擬為基礎的情境規劃（scenario planning），但每週進度未見對應活動。",
    "策略": "學習目標包含發展並應用數位創新於組織學習的構想與步驟，並須完成與永續發展教育相關的個案研究。",
    "人際協作": "每週皆有小組討論，小組活動占 30%，但屬一般課堂分組。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "中",
   "syllabus": "115-1 ZU1858001 顏敏仁　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1858&gop=00&s=1.html"
  },
  {
   "code": "E17",
   "name": "移民工研究實作",
   "nameEn": "Capstonce : Migration Studies",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 114-1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "規範": "部分",
    "策略": "主要",
    "人際協作": "主要"
   },
   "compReason": {
    "系統思考": "第 4 週閱讀「不穩定鏈」探討東南亞移工跨國流動循環，屬內容觸及。",
    "規範": "目標強調善盡社會責任，探討移工在台處境並撰寫政策報告，但未要求系統性價值論證。",
    "策略": "主要專案是由學生企劃並執行兩天的高中生移工議題營隊（專案執行 35%），第 7–14 週從構想、方案草稿、後勤到實際執行。",
    "人際協作": "學生分配角色共同籌辦營隊、與潛在參與者會面、帶領高中生對話交流；並至印尼、菲律賓移工庇護所訪談，屬社區參與式協作。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-1 ZU1859001 歐子綺　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1859&gop=00&s=1.html"
  },
  {
   "code": "E18",
   "name": "大型跨國調查資料之分析與應用",
   "nameEn": "Analysis and Application of Large-Scale International Survey Data",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 114-1、115-1",
   "status": "Claude 整理",
   "comp": {
    "人際協作": "部分"
   },
   "compReason": {
    "人際協作": "大學部以小組完成跨國比較研究專題（40%）並有提案工作坊與發表，屬一般小組作業。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1860001 蔡咏諭　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1860&gop=00&s=1.html"
  },
  {
   "code": "E19",
   "name": "公共政策分析與倡議",
   "nameEn": "Public Policy Analysis and Advocacy",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學二創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 114-1、115-1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "規範": "部分",
    "策略": "主要",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "利害關係人分析作業（10%）要用倡議聯盟、鐵三角等架構分析推薦方案的政治脈絡與各方相互關係。",
    "預測": "替代方案評估作業要用成本效益或多準則矩陣推估各方案的後果，屬附帶的影響預評估。",
    "規範": "第 6 週討論公平、效率、安全、自由等評估準則間的取捨。",
    "策略": "政策分析專案（50%）要界定問題、提出三個方案並給出明確建議、評估政治可行性，最後以模擬記者會倡議方案。",
    "人際協作": "專案可 2–3 人分組完成，另有同儕互動作業（依同學提案排議程、做決策）。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1861001 蔡咏諭　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1861&gop=00&s=1.html"
  },
  {
   "code": "E20",
   "name": "海洋法－法律框架、國家實踐、及挑戰",
   "nameEn": "The Law of the Sea-Legal Framework, State Practice, and Challenges",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學二創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 114-1、115-1",
   "status": "Claude 整理",
   "comp": {
    "規範": "部分"
   },
   "compReason": {
    "規範": "課程要學生檢視國與國之間、個別國家與國際社會之間的權益平衡，以及適當顧及義務，但評量未明確要求規範性論證。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "中",
   "syllabus": "115-1 ZU1862001 田力品　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1862&gop=00&s=1.html"
  },
  {
   "code": "E21",
   "name": "國際商務與國家安全的鏈結：出口管制、制裁、外國直接投資與供應鏈",
   "nameEn": "Intersection of International Business and National Security: Export Controls, Sanctions, Foreign Direct Investments, and Supply Chain",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 113-2、114-2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "規範": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "課程目標：分析出口管制、制裁、外資審查與供應鏈安全如何共同影響國安與經濟。",
    "預測": "第 2 週閱讀 2030 年大規模毀滅性武器的未來推估，僅為閱讀內容。",
    "規範": "課程目標提到各國如何在安全與繁榮之間取得平衡，觸及價值取捨但非評量重點。",
    "人際協作": "評量含 40% 小組報告。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "中",
   "syllabus": "114-2 ZU1863001 金美英　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1863&gop=00&s=1.html"
  },
  {
   "code": "E22",
   "name": "氣候變遷下的全球食物體系",
   "nameEn": "Climate Change and Global Food System",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 113-2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "主要",
    "預測": "部分",
    "策略": "部分",
    "人際協作": "主要"
   },
   "compReason": {
    "系統思考": "課程目標：分析食物體系對排放的貢獻與對氣候變遷的脆弱性並整合跨領域觀點；期末報告從一個非人類實體（作物、基礎設施）追蹤其在全球食物商品鏈中的氣候影響。",
    "預測": "第 12–13 週討論淨零轉型與替代蛋白的「爭議未來」，影響報告評估氣候變遷衝擊。",
    "策略": "課程目標：提出永續解方並撰寫政策導向報告；期末為政策型報告（32%），但重點在影響評估而非方案設計。",
    "人際協作": "課程以 5–6 人小組討論為核心，每人輪流擔任討論引導者並撰寫小組討論摘要，參與占 26%。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "113-2 ZU1865001 江順楠　https://newdoc.nccu.edu.tw/teaschm/1132/schmPrv.jsp-yy=113&smt=2&num=ZU1865&gop=00&s=1.html"
  },
  {
   "code": "E23",
   "name": "數位人文與AI",
   "nameEn": "Digital Humanities and Artificial Intelligence",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 113-2、114-2",
   "status": "Claude 整理",
   "comp": {
    "人際協作": "部分"
   },
   "compReason": {
    "人際協作": "須參與InnoFest成果展與工作坊，授課方式含30%小組活動，期末研究專題可分組。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-2 ZU1866001 呂欣澤　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1866&gop=00&s=1.html"
  },
  {
   "code": "E24",
   "name": "資料科學基礎：社會科學的工具箱",
   "nameEn": "Data Science Fundamentals for the Social Sciences",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 113-2、114-2",
   "status": "Claude 整理",
   "comp": {
    "人際協作": "部分"
   },
   "compReason": {
    "人際協作": "授課方式含22%小組活動，期末做儀表板／海報並報告。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-2 ZU1867001 杜福童　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1867&gop=00&s=1.html"
  },
  {
   "code": "E25",
   "name": "融合：架築自然與社會科學之橋",
   "nameEn": "Consilience: Bridging Natural and Social Sciences",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學一創國學二創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 113-1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "主要",
    "規範": "部分",
    "策略": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "學習成效：整合自然與社會科學知識處理氣候變遷、公衛等全球挑戰；期中研究報告須整合兩類觀點分析個案，第 8 週提出跨領域環境研究專題計畫。",
    "規範": "第 14 週分組討論生物工程倫理兩難；第 8 週閱讀環境倫理。",
    "策略": "學習成效：綜合自然與社會科學知識對當代議題提出解方；第 8 週提出研究專題計畫。",
    "人際協作": "學習成效列出團隊合作，評量含分組報告 20%。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "113-1 ZU1869001 郭怡君　https://newdoc.nccu.edu.tw/teaschm/1131/schmPrv.jsp-yy=113&smt=1&num=ZU1869&gop=00&s=1.html"
  },
  {
   "code": "E26",
   "name": "科技地緣政治時代的半導體產業",
   "nameEn": "Semiconductor Industry in the Era of Techno-Geopolitics",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 113-1、114-1、115-1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "策略": "主要",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "第 2–4 週分析地緣政治競爭如何重塑全球科技供應鏈與半導體全球價值鏈，但未見專門的系統分析作業。",
    "策略": "學習目標明列「提出、分析、評估科技法律與政策改革方案」與「構思、設計並執行政策研究專題」，評量有桌上推演 20% 與期末報告 50%。",
    "人際協作": "學習目標列「有效團隊合作」，並有桌上推演（20%），但大綱未說明協作或模擬會議的具體設計。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1871001 張智程、連賢明、楊光磊　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1871&gop=00&s=1.html"
  },
  {
   "code": "E27",
   "name": "國際關係",
   "nameEn": "International Relations",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學一創國學二創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 113-1、114-1、115-1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "規範": "部分",
    "策略": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "課程要分析國家與非國家行為者在全球層次的互動，並從多元觀點檢視安全、發展、人權與環境議題。",
    "規範": "學習成效包含檢視人權等議題，第 13 週討論國際法與規範，屬內容涉及。",
    "策略": "課程目標提到結合理論與證據分析並提出全球挑戰的解決方案，但評量未見對應的方案設計作業。",
    "人際協作": "兩次分組報告（佔 40%）。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1872001 陳至潔　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1872&gop=00&s=1.html"
  },
  {
   "code": "E28",
   "name": "地緣政治下的台灣半導體產業與全球競爭戰略",
   "nameEn": "Taiwan's Semiconductor Industry and Global Competitive Strategies in G eopolitical Context",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 113-1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "目標為建立全球半導體供應鏈的整體觀，課堂以啤酒遊戲體驗供應鏈長鞭效應的成因。",
    "預測": "地緣政治單元要學生分組做風險分析，評估產業受衝擊的不同情境。",
    "人際協作": "地緣政治單元有分組應用理論的活動，另有企業參訪。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "中",
   "syllabus": "113-1 ZU1874001 王信實、曲建仲、吳崇涵、李佳怡、羅明琇　https://newdoc.nccu.edu.tw/teaschm/1131/schmPrv.jsp-yy=113&smt=1&num=ZU1874&gop=00&s=1.html"
  },
  {
   "code": "E29",
   "name": "社會創新設計進階實作",
   "nameEn": "Capstone Advanced: Design for Social Innovation",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 113-1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "規範": "部分",
    "策略": "主要",
    "人際協作": "主要"
   },
   "compReason": {
    "系統思考": "學習目標：理解社會的複雜性、人與環境關係，並做現地觀察與場址社會分析。",
    "預測": "列出「情境願景」（Scenario Visioning）為要學的工具之一。",
    "規範": "以SDGs為導向的環境與社會設計，探討非正式聚落居住與治理挑戰。",
    "策略": "與社區共同發想、原型、測試並實際佈展（光節展覽）、做繪本出版與社區修理隊專案；期中交提案。",
    "人際協作": "與寶藏巖文化村協會、藝術村、業師合作，雙語跨文化協作，期末與社區舉辦分享論壇，且組員互評。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "113-1 ZU1876001 陳虹穎　https://newdoc.nccu.edu.tw/teaschm/1131/schmPrv.jsp-yy=113&smt=1&num=ZU1876&gop=00&s=1.html"
  },
  {
   "code": "E30",
   "name": "美中科技競爭下的經濟安全",
   "nameEn": "Economic Security in a Time of US-China Technological Rivalry",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 113-1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分"
   },
   "compReason": {
    "系統思考": "課程目標要理解美中科技競爭的起源、政策工具與連鎖影響，並放在全球供應鏈結構轉變的脈絡下，但以閱讀與考試為主。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "113-1 ZU1877001 吳建輝　https://newdoc.nccu.edu.tw/teaschm/1131/schmPrv.jsp-yy=113&smt=1&num=ZU1877&gop=00&s=1.html"
  },
  {
   "code": "E31",
   "name": "美國專利法與實務",
   "nameEn": "US Patent Law and Practice",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 114-2",
   "status": "Claude 整理",
   "comp": {
    "策略": "部分"
   },
   "compReason": {
    "策略": "學習成效：評估事實情境中的侵權風險並提出被控侵權人的策略性抗辯，屬法律策略而非永續介入。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-2 ZU1884001 宋皇志　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1884&gop=00&s=1.html"
  },
  {
   "code": "E32",
   "name": "現代世界的宗教與政治",
   "nameEn": "Religion and Politics in the Modern World",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 113-2、114-2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "規範": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "學習目標：理解世俗化、公民宗教、民族主義等概念之間的交互關係如何形塑各國宗教民族主義。",
    "規範": "課程簡介談宗教提供尊嚴、團結等民主價值與多元主義的衝突，及數位科技帶來的倫理問題；期末報告要求立場論證。",
    "人際協作": "每週有辯論、遊戲、模擬活動，報告可分組進行。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "中",
   "syllabus": "114-2 ZU1887001 DeasyRumondang Prisc　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1887&gop=00&s=1.html"
  },
  {
   "code": "E33",
   "name": "國際智財管理",
   "nameEn": "International Intellectual Property Management",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 114-1",
   "status": "Claude 整理",
   "comp": {
    "策略": "主要",
    "人際協作": "主要"
   },
   "compReason": {
    "策略": "小組整學期依既有專利做再創新，撰寫專利說明書、設計品牌，期末提出授權、技轉或智財融資的營運計畫（期中 30%＋期末 40%）。",
    "人際協作": "團隊專案占 70% 且含組員互評與他組評分，期末另有外部專家評分，幾乎每週有小組討論推進專案。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-1 ZU1888001 宋皇志　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1888&gop=00&s=1.html"
  },
  {
   "code": "E34",
   "name": "政治學概論",
   "nameEn": "Introduction to Political Science",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學一創國學二創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 114-1、115-1",
   "status": "Claude 整理",
   "comp": {
    "規範": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "規範": "閱讀涵蓋正當性、人權、正義戰爭等政治思想，並要求在辯論與期末論文形成政治論證，但價值判斷非明列目標。",
    "人際協作": "第16週三輪辯論為小組報告（30%）。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1889001 梁家瑜　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1889&gop=00&s=1.html"
  },
  {
   "code": "E35",
   "name": "種族、宗教、民族主義：全球的暴力與歸屬政治",
   "nameEn": "Ethnicity, Religion, Nationalism:Violence and the Politics of Belonging in the Global World",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 113-1、114-1、115-1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "規範": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "學習目標：分析族群、宗教如何產生民族主義並引發衝突，含地方與全球政治動態的連結。",
    "規範": "課程探討公民身分、包容與排除等歸屬政治議題，期末報告要求論證立場。",
    "人際協作": "課堂有辯論、模擬活動，並計畫參訪長老教會或慈濟與宗教領袖對談。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "中",
   "syllabus": "115-1 ZU1896001 DeasyRumondang Prisc　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1896&gop=00&s=1.html"
  },
  {
   "code": "E36",
   "name": "東亞政治與經濟發展",
   "nameEn": "Political Economy of East Asia",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學一創國學二創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 113-2、114-2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "分析東亞經濟發展與政治民主化的關係（發展型國家、企業治理、民主化與福利國家），但未要求系統互動分析作業。",
    "人際協作": "期末小組報告占 40%，屬一般分組報告。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-2 ZU1902001 曾偉峯　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1902&gop=00&s=1.html"
  },
  {
   "code": "E37",
   "name": "國際組織",
   "nameEn": "International Organisations",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學二創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 113-1、114-1、115-1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "規範": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "分析國際組織的設計、權力、決策與成效，以及其與國家和其他國際組織的互動。",
    "規範": "討論國際組織的正當性、人權、轉型正義，以及國際組織的法律與倫理責任（第 3、12、15 週）。",
    "人際協作": "第 10–11 週課堂報告（佔 20%）。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-1 ZU1908001 張佳康　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1908&gop=00&s=1.html"
  },
  {
   "code": "E38",
   "name": "環太平洋語言：歷史，語言，社會與政治",
   "nameEn": "The Languages of the Pacific: History, Linguistics, Sociology, and Politics",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 114-1",
   "status": "Claude 整理",
   "comp": {
    "人際協作": "部分"
   },
   "compReason": {
    "人際協作": "授課方式含20%小組活動，多週有個案報告與討論（報告佔30%）。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-1 ZU1911001 戴智偉　https://newdoc.nccu.edu.tw/teaschm/1141/schmPrv.jsp-yy=114&smt=1&num=ZU1911&gop=00&s=1.html"
  },
  {
   "code": "E39",
   "name": "混合政體：東南亞的民主挑戰",
   "nameEn": "Hybrid Regimes: Democratic Challenges in Southeast Asia",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 113-1、114-1、115-1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "規範": "部分",
    "策略": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "學習成效：評估歷史軌跡、民族主義、現代化與科技變遷如何交互形塑民主發展與威權韌性。",
    "規範": "課程探問民主的價值、全球人權價值與「亞洲價值」的辯論（第 5 週）。",
    "策略": "目標提到評估強化民主治理的路徑，期中為政策評論短文，優秀者投稿政策平台。",
    "人際協作": "課堂有辯論、模擬活動，並規劃與師大東亞系學生共同上課。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "中",
   "syllabus": "115-1 ZU1912001 DeasyRumondang Prisc　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1912&gop=00&s=1.html"
  },
  {
   "code": "E40",
   "name": "數位時代的自由與人權",
   "nameEn": "Freedom and Human Rights in the Digital Age",
   "credits": 2,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學一創國學二創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 113-1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "預測": "部分",
    "規範": "主要",
    "策略": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "分析政治經濟、法律與科技如何重組公民與國家的權力關係，並從個人、人際到民主社會多層次看影響（第 7 週）。",
    "預測": "第 8 週討論「人類最後一代還有選擇」的未來圖像，第 6 週探討更好世界的可能性。",
    "規範": "課程目標要學生探索自身要承擔的價值與目標，兩份個人宣言（35%）、第 10 週數位人權法案、第 11 週論證隱私為何是自由的前提。",
    "策略": "數位自我防衛工作坊（25%）要學生採取保護隱私的實際作法，並認識倡議數位權利的集體行動。",
    "人際協作": "第 10、15 週參訪司改會、開放文化基金會、台權會等 NGO。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "113-1 ZU1913001 黃寬心　https://newdoc.nccu.edu.tw/teaschm/1131/schmPrv.jsp-yy=113&smt=1&num=ZU1913&gop=00&s=1.html"
  },
  {
   "code": "E41",
   "name": "社會創新設計實作",
   "nameEn": "Capstone: Design for Social Innovation",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 114-2",
   "status": "Claude 整理",
   "comp": {
    "規範": "部分",
    "策略": "主要",
    "人際協作": "主要"
   },
   "compReason": {
    "規範": "學習成效要辨識個人價值並以社會價值為創新核心，專題軌評量含「設計理由」10%（說明設計選擇與社會價值）。",
    "策略": "專題實作軌要把構想轉為行動、開發原型或實驗，第 2 週做可行性評估，評量含專題完成度、成果發表／原型與設計理由。",
    "人際協作": "學習成效列同儕協作，第 6–14 週隔週跨軌同儕會談與回饋，同儕貢獻占 20%（部分由同儕評分），實習軌在外部機構實作，期末公開發表邀請合作機構。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-2 ZU1919001 陳虹穎　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1919&gop=00&s=1.html"
  },
  {
   "code": "E42",
   "name": "跨境數位貿易",
   "nameEn": "Cross Border Digital Trade",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 113-1、114-1、115-1",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "策略": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "第 10–12 週分析公私協力、區域單一窗口的互通性與法制框架如何連結全球價值鏈。",
    "策略": "期末小組專題要提出跨境數位貿易的最佳實踐或新構想並寫執行摘要。",
    "人際協作": "期末為小組專題（30%），課堂有個案討論與同儕互評。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "115-1 ZU1921001 史蘭亭　https://newdoc.nccu.edu.tw/teaschm/1151/schmPrv.jsp-yy=115&smt=1&num=ZU1921&gop=00&s=1.html"
  },
  {
   "code": "E43",
   "name": "創新管理與數位轉型",
   "nameEn": "Innovation Management and Digital Transformation",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 113-2、114-2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "策略": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "第9、14–15週談平台與生態系、價值鏈創新，但以個案分析為主，未特別要求分析系統互動。",
    "策略": "第6–7週價值主張畫布、商業模式畫布課堂練習，但期末報告是評論既有案例而非設計方案。",
    "人際協作": "第4週設計思考工作坊，個案報告與期末報告為小組作業。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-2 ZU1922001 史蘭亭　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1922&gop=00&s=1.html"
  },
  {
   "code": "E44",
   "name": "東南亞政治: 變革與延拓",
   "nameEn": "Politics in Southeast Asia: Change and Continuity",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學一創國學二創國學三創國學四",
   "suggestedTerm": null,
   "source": "選課系統 113-2、114-2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "規範": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "學習目標：理解歷史軌跡如何影響近期事件，比較各國社會政治發展的異同。",
    "規範": "課程以民主化為核心概念，討論包容性民主與公民社會推動非自由價值，期末報告要求論證立場。",
    "人際協作": "主題報告可分組進行，課堂有辯論、遊戲、模擬活動。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "中",
   "syllabus": "114-2 ZU1925001 DeasyRumondang Prisc　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1925&gop=00&s=1.html"
  },
  {
   "code": "E45",
   "name": "比較政府與政治",
   "nameEn": "Comparative Government and Politics",
   "credits": 3,
   "category": "學院選修（不在科目表）",
   "tracks": [],
   "foundation": [],
   "prereqs": [],
   "prereqText": null,
   "programs": {},
   "unit": "創國學院",
   "level": "學士班；創國學一創國學二",
   "suggestedTerm": null,
   "source": "選課系統 113-2、114-2",
   "status": "Claude 整理",
   "comp": {
    "系統思考": "部分",
    "人際協作": "部分"
   },
   "compReason": {
    "系統思考": "課程分析各國政治文化、政黨政治與公民社會之間的互動關係，但以國別介紹與筆試為主。",
    "人際協作": "第14–15週小組報告（20%），屬一般小組作業。"
   },
   "compSource": "Claude 起草",
   "compConfidence": "高",
   "syllabus": "114-2 ZU1946001 錢宜群　https://newdoc.nccu.edu.tw/teaschm/1142/schmPrv.jsp-yy=114&smt=2&num=ZU1946&gop=00&s=1.html"
  }
 ],
 "reminders": [
  {
   "id": "R11",
   "level": "畢業",
   "text": "「全民國防教育軍事訓練」及「體育」選修課不採計為畢業學分",
   "source": "學士班 p.3（特殊修課規定 7）",
   "status": "Claude 整理"
  },
  {
   "id": "R12",
   "level": "畢業",
   "text": "單學期必修科目，修校內同名全學年課程時，依本表學分數採計；下學期課程可計入本院選修學分",
   "source": "學士班 p.3（特殊修課規定 6）",
   "status": "Claude 整理"
  },
  {
   "id": "R13",
   "level": "其他",
   "text": "三軌每學年開設主題將彈性調整與變動；鼓勵跨院修課；鼓勵至少 1 學期國際交換；替代科目請查學士班官網課程檢核表",
   "source": "學士班 p.3（特殊修課規定 3、4、5、9）",
   "status": "Claude 整理"
  },
  {
   "id": "R15",
   "level": "能力第二層",
   "text": "AI微學程進階課「計算思維與人工智慧」「人工智慧方法與工具」：限選讀 EMI 課程，開課情形依當學期公告為準",
   "source": "AI微學程 p.1（備註欄）",
   "status": "Claude 整理"
  },
  {
   "id": "R16",
   "level": "能力第二層",
   "text": "AI微學程「深度學習：基礎及應用」為碩士班課程，大三大四由開課單位加簽",
   "source": "AI微學程 p.1（備註欄）",
   "status": "Claude 整理"
  },
  {
   "id": "R18",
   "level": "能力第二層",
   "text": "永續微學程：同一授課教師所開設之課程，至多採計二門，合計以六學分為限",
   "source": "永續微學程 p.3（修課規定 2）",
   "status": "Claude 整理"
  }
 ]
};
