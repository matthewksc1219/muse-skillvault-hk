"use strict";
const I18N = {
"zh-Hant":{skip:"跳去目錄",brand:"智能體寶庫",heroEyebrow:"AI Agent 綜合目錄 · 每日掃描更新",heroPicks:"睇按用途精選",heroLearn:"點安裝先安全？",picksEyebrow:"編輯精選",catalogEyebrow:"技能寶庫 SkillVault 專區",catsEyebrow:"索引",sourcesEyebrow:"數據來源",installedEyebrow:"本地對照",learnEyebrow:"入門指南",logEyebrow:"透明紀錄",compareEyebrow:"定位",faqEyebrow:"答疑",favEyebrow:"個人清單",settingsEyebrow:"無障礙",navHome:"首頁",navPicks:"精選",navCatalog:"目錄",navCats:"分類",navSources:"來源",navInstalled:"已裝",navLearn:"教學",navLog:"掃描日誌",navFav:"收藏",
heroTitle:"搵啱用嘅 Agent 技能同工具，一處睇晒",heroSub:"跨平台 Skills、MCP 工具、Rules 同 Instructions，每日掃描整理。只做目錄同安全標示，唔會自動安裝或連接任何第三方工具。",
searchLabel:"搜尋技能",searchBtn:"搜尋",searchPh:"例如：video、考試、保安…",offlineNote:"首次開啟需要網絡載入目錄；之後可離線睇已載入內容。",
picksTitle:"按用途精選",picksSub:"按常用範疇分組；每項都係目錄入面真實存在嘅技能。",catalogTitle:"技能目錄",
descNote:"技能原名同簡介保留原文（多數英文），介面同說明提供繁／簡／英。",
fSearch:"關鍵字",fCat:"分類",fSource:"來源",fLicense:"授權",fSafety:"安全標示",fSort:"排序",sortName:"名稱",sortCat:"分類",sortNew:"最近新增",
fInstalled:"只睇已裝",fFav:"只睇收藏",more:"顯示更多",catsTitle:"分類瀏覽",sourcesTitle:"掃描來源",
sourcesSub:"每日約 07:45（香港時間）掃描；只讀 metadata 同 SKILL.md 開頭簡介，唔下載或執行第三方腳本。",
installedTitle:"我哋已裝",learnTitle:"教學",logTitle:"每日掃描日誌",compareTitle:"同其他目錄比較",faqTitle:"常見問題",
favTitle:"我嘅收藏",favSub:"收藏只存喺你部裝置，唔會上傳。",exportFav:"匯出收藏清單",settingsTitle:"顯示設定",
bigText:"大字體",contrast:"高對比",reduceMotion:"減少動畫",
footer1:"智能體寶庫 AgentVault HK（技能寶庫 SkillVault 為站內專區）— 免費、冇廣告、開源（MIT）。非任何 AI 平台官方產品；各商標屬其持有者。新名未正式查冊。",
footer2:"引入嘅技能各自保留原授權，安裝前請睇清楚來源頁同授權。安全標示係 metadata 層面提示，唔等於深度安全審核。",
modeGeneral:"一般模式",modeAdvanced:"進階模式",modeGeneralShort:"一般",modeAdvancedShort:"進階",clearFilters:"清除篩選",filterBtn:"篩選",backTop:"返去頂部",clearSearch:"清除搜尋",all:"全部",results:n=>`搵到 ${fmtNum(n)} 個技能`,showing:(a,b)=>`顯示緊 ${fmtNum(a)} / ${fmtNum(b)}`,
noResults:"搵唔到符合嘅技能，試下改關鍵字或清除篩選。",noFav:"未有收藏。喺技能卡撳「收藏」就會加到呢度。",
detail:"詳情",favAdd:"☆ 收藏",favRemove:"★ 已收藏",installedTag:"已裝",localTag:"本地",cautionTag:"需留意",newTag:"今日新增",
statTotal:"技能總數",statUnique:"不重複名稱",statSources:"掃描來源",statCats:"分類",statInstalled:"我哋已裝",statAdded:"今日新增",
lastScan:t=>`最後掃描 ${t} HKT`,baseline:"· 今日基準日，新增/移除聽日開始計",
srcCount:n=>`${fmtNum(n)} 個技能`,srcOk:"掃描成功",srcFail:"掃描失敗",srcLicense:"授權",srcReview:"標示級別",
installedInfo:(n,pub)=>`本地已裝 ${n} 個自訂技能，其中 ${pub} 個已公開 GitHub（卡片有連結）；目錄入面同名嘅會標示「已裝」。`,
dSource:"來源",dAuthor:"作者",dLicense:"授權",dCategory:"分類",dSafety:"安全標示",dFirstSeen:"首次掃描到",
copyPrompt:"複製安裝指示（貼俾 Muse）",copyNpx:"複製 npx 指令",openSource:"開來源頁",openRepo:"開 GitHub 倉庫",publicTag:"已公開 GitHub",heroIndex:"我哋公開 Skills 總索引",installedIndex:"睇公開 Skills 總索引（GitHub）",copied:"已複製，去貼上啦",copyFail:"複製失敗，請手動選取文字。",
safetyNote:"安裝前提醒：先開來源頁睇完整 SKILL.md，檢查有冇可疑網絡連線、讀私人資料、要額外 API Key 或安裝腳本；唔肯定就唔好裝。",
installPrompt:s=>`請先幫我檢查呢個技能安唔安全（可疑網絡連線／私人資料／額外 API Key／安裝腳本），檢查通過先安裝，唔好直接執行任何腳本：${s.name}（來源：${s.repo} ${s.url||""}）。簡介原文：${s.description}`,
safety:{"installed-local":"已裝本地版","source-curated":"來源策展（未逐個深查）","source-claimed-scanned":"來源標示已掃描（未逐個深查）","caution-keywords":"需留意關鍵字","not-deep-checked":"未逐個深查"},
logDate:"日期",logTotal:"總數",logAdded:"新增",logRemoved:"移除",logSources:"各來源",baselineTag:"基準日",
exported:"收藏清單已匯出",updateReady:"有新版本，撳呢度更新",loading:"載入目錄中…",loadFail:"載入目錄失敗，請檢查網絡後重新整理。",
pickWhy:"點解揀：",navRoadmap:"路線圖",mascotAlt:"小智庫，智能體寶庫吉祥物：青綠色小管家戴主播耳機，拎住鎖匙同書",mascotCap:"小智庫 · 寶庫小管家",
fFormat:"格式",fCompat:"相容程度",dPlatforms:"適用平台",dFormat:"格式",dCompat:"相容程度",dKind:"類型",dInstallHint:"安裝位置提示",
readAloud:"朗讀簡介",stopRead:"停止朗讀",
kindLabels:{skill:"Skill 技能",mcp:"MCP 工具",rule:"Rules 規則",instruction:"Instructions 指示"},
formatLabels:{"skill-md":"SKILL.md","mcp-server":"MCP Server","cursor-rules":"Cursor Rules (.mdc)","copilot-instructions":"Copilot Instructions","agents-md":"AGENTS.md","gemini-md":"GEMINI.md","claude-md":"CLAUDE.md"},
compatLabels:{native:"原生支援",universal:"通用相容","needs-conversion":"需要轉換",unverified:"未核實"},
platformLabels:{universal:"通用 SKILL.md",muse:"Muse",claude:"Claude",codex:"Codex / ChatGPT",cursor:"Cursor",copilot:"Copilot / VS Code",gemini:"Gemini CLI",windsurf:"Windsurf",opencode:"OpenCode 等",microsoft:"Microsoft",huggingface:"Hugging Face",vercel:"Vercel"},
installHints:{"skill-md":"多數 Agent 讀 .agents/skills/；Claude Code 讀 .claude/skills/；Copilot 讀 .github/skills/。以各平台官方文件為準。",
"mcp-server":"喺你個 Agent 嘅 MCP 設定加入 server；連接前查清佢會存取咩工具同數據，用最小權限。以官方文件為準。",
"cursor-rules":"放喺專案 .cursor/rules/（.mdc 檔）。以 Cursor 官方文件為準。",
"copilot-instructions":"放喺專案 .github/instructions/ 或 .github/muse-instructions.md。以 GitHub 官方文件為準。",
"agents-md":"放喺專案根目錄 AGENTS.md。以各平台官方文件為準。",
"gemini-md":"放喺專案根目錄 GEMINI.md。以 Gemini CLI 官方文件為準。",
"claude-md":"放喺專案根目錄 CLAUDE.md。以 Claude Code 官方文件為準。"},
mcpWarn:"MCP 風險更高：連接後 Agent 可以存取外部工具同數據。連接前查清來源、權限同數據去向，用最小權限，唔好俾付款、刪檔等高風險權限；唔肯定就唔好連。",
roadmapEyebrow:"綜合站路線圖",roadmapTitle:"由技能目錄，走向 AI Agent 綜合站",
roadmap:[["v1.4（而家）","跨平台 Skills＋MCP＋平台篩選＋相容標示","已推出"],
["v1.5 Agent 工具目錄（籌備中）","主流 Agent 工具頁，加「適合工作」標籤（寫程式、廣東話寫作、做圖、做影片、研究查證、數據分析、辦公文件、教學、長文、本地私隱、免費唔綁卡），每頁延續安全提示","籌備中"],
["v1.6 模型專區＋工作對照表（籌備中）","免費／開源模型清單、API 免費額度、係咪要綁卡、一步一步申請教學（官方連結）、條款最後核實日期、Key 安全同額度用完降級建議；「唔同 AI 適合做邊啲工作」對照表，分清 Agent 工具同模型，標日期、來源同香港情境實測，唔扮權威排名","籌備中"]],
safetyTitle:"安全使用清單",
safetyList:["Skill 安裝前：查腳本、網絡連線、私人資料讀取同 API Key 需求；未深查標示唔等於安全保證。",
"MCP 連接前：佢會俾 Agent 存取外部工具同數據，風險更高；用最小權限，唔俾付款／刪檔權限。",
"API Key：只存自己裝置，唔貼入聊天、唔放公開倉庫；免費唔綁卡優先，留意額度同收費陷阱。",
"提示注入：唔好俾 Agent 亂跑陌生指令、刪檔或付款；重要動作自己確認。",
"私人資料：唔好餵入唔信任嘅工具；輸出要核實，尤其新聞、醫療、法律、財務。",
"版權授權：引入內容各自保留原授權，商用前睇清楚來源頁。"],
cats:{}},
"zh-Hans":{skip:"跳到目录",brand:"智能体宝库",heroEyebrow:"AI Agent 综合目录 · 每日扫描更新",heroPicks:"看按用途精选",heroLearn:"怎样安装才安全？",picksEyebrow:"编辑精选",catalogEyebrow:"技能宝库 SkillVault 专区",catsEyebrow:"索引",sourcesEyebrow:"数据来源",installedEyebrow:"本地对照",learnEyebrow:"入门指南",logEyebrow:"透明纪录",compareEyebrow:"定位",faqEyebrow:"答疑",favEyebrow:"个人清单",settingsEyebrow:"无障碍",navHome:"首页",navPicks:"精选",navCatalog:"目录",navCats:"分类",navSources:"来源",navInstalled:"已装",navLearn:"教学",navLog:"扫描日志",navFav:"收藏",
heroTitle:"找对用的 Agent 技能和工具，一处看完",heroSub:"跨平台 Skills、MCP 工具、Rules 和 Instructions，每日扫描整理。只做目录和安全标示，不会自动安装或连接任何第三方工具。",
searchLabel:"搜索技能",searchBtn:"搜索",searchPh:"例如：video、考试、保安…",offlineNote:"首次打开需要网络载入目录；之后可离线看已载入内容。",
picksTitle:"按用途精选",picksSub:"按常用范畴分组；每项都是目录里真实存在的技能。",catalogTitle:"技能目录",
descNote:"技能原名和简介保留原文（多为英文），界面和说明提供繁／简／英。",
fSearch:"关键词",fCat:"分类",fSource:"来源",fLicense:"授权",fSafety:"安全标示",fSort:"排序",sortName:"名称",sortCat:"分类",sortNew:"最近新增",
fInstalled:"只看已装",fFav:"只看收藏",more:"显示更多",catsTitle:"分类浏览",sourcesTitle:"扫描来源",
sourcesSub:"每日约 07:45（香港时间）扫描；只读 metadata 和 SKILL.md 开头简介，不下载或执行第三方脚本。",
installedTitle:"我们已装",learnTitle:"教学",logTitle:"每日扫描日志",compareTitle:"与其他目录比较",faqTitle:"常见问题",
favTitle:"我的收藏",favSub:"收藏只存在你的装置，不会上传。",exportFav:"导出收藏清单",settingsTitle:"显示设置",
bigText:"大字体",contrast:"高对比",reduceMotion:"减少动画",
footer1:"智能体宝库 AgentVault HK（技能宝库 SkillVault 为站内专区）— 免费、无广告、开源（MIT）。非任何 AI 平台官方产品；各商标属其持有者。新名未正式查册。",
footer2:"引入的技能各自保留原授权，安装前请看清来源页和授权。安全标示是 metadata 层面提示，不等于深度安全审核。",
modeGeneral:"一般模式",modeAdvanced:"进阶模式",modeGeneralShort:"一般",modeAdvancedShort:"进阶",clearFilters:"清除筛选",filterBtn:"筛选",backTop:"回到顶部",clearSearch:"清除搜索",all:"全部",results:n=>`找到 ${fmtNum(n)} 个技能`,showing:(a,b)=>`显示中 ${fmtNum(a)} / ${fmtNum(b)}`,
noResults:"找不到符合的技能，试试改关键词或清除筛选。",noFav:"未有收藏。在技能卡按「收藏」就会加到这里。",
detail:"详情",favAdd:"☆ 收藏",favRemove:"★ 已收藏",installedTag:"已装",localTag:"本地",cautionTag:"需留意",newTag:"今日新增",
statTotal:"技能总数",statUnique:"不重复名称",statSources:"扫描来源",statCats:"分类",statInstalled:"我们已装",statAdded:"今日新增",
lastScan:t=>`最后扫描 ${t} HKT`,baseline:"· 今日基准日，新增/移除明天开始计",
srcCount:n=>`${fmtNum(n)} 个技能`,srcOk:"扫描成功",srcFail:"扫描失败",srcLicense:"授权",srcReview:"标示级别",
installedInfo:(n,pub)=>`本地已装 ${n} 个自订技能，其中 ${pub} 个已公开 GitHub（卡片有链接）；目录里同名的会标示「已装」。`,
dSource:"来源",dAuthor:"作者",dLicense:"授权",dCategory:"分类",dSafety:"安全标示",dFirstSeen:"首次扫描到",
copyPrompt:"复制安装指示（贴给 Muse）",copyNpx:"复制 npx 指令",openSource:"开来源页",openRepo:"打开 GitHub 仓库",publicTag:"已公开 GitHub",heroIndex:"我们公开 Skills 总索引",installedIndex:"看公开 Skills 总索引（GitHub）",copied:"已复制，去贴上吧",copyFail:"复制失败，请手动选取文字。",
safetyNote:"安装前提醒：先开来源页看完整 SKILL.md，检查有无可疑网络连线、读私人资料、要额外 API Key 或安装脚本；不肯定就不要装。",
installPrompt:s=>`请先帮我检查这个技能是否安全（可疑网络连线／私人资料／额外 API Key／安装脚本），检查通过才安装，不要直接执行任何脚本：${s.name}（来源：${s.repo} ${s.url||""}）。简介原文：${s.description}`,
safety:{"installed-local":"已装本地版","source-curated":"来源策展（未逐个深查）","source-claimed-scanned":"来源标示已扫描（未逐个深查）","caution-keywords":"需留意关键词","not-deep-checked":"未逐个深查"},
logDate:"日期",logTotal:"总数",logAdded:"新增",logRemoved:"移除",logSources:"各来源",baselineTag:"基准日",
exported:"收藏清单已导出",updateReady:"有新版本，按这里更新",loading:"载入目录中…",loadFail:"载入目录失败，请检查网络后重新整理。",
pickWhy:"为何选：",navRoadmap:"路线图",mascotAlt:"小智库，智能体宝库吉祥物：青绿色小管家戴主播耳机，拿着钥匙和书",mascotCap:"小智库 · 宝库小管家",
fFormat:"格式",fCompat:"相容程度",dPlatforms:"适用平台",dFormat:"格式",dCompat:"相容程度",dKind:"类型",dInstallHint:"安装位置提示",
readAloud:"朗读简介",stopRead:"停止朗读",
kindLabels:{skill:"Skill 技能",mcp:"MCP 工具",rule:"Rules 规则",instruction:"Instructions 指示"},
formatLabels:{"skill-md":"SKILL.md","mcp-server":"MCP Server","cursor-rules":"Cursor Rules (.mdc)","copilot-instructions":"Copilot Instructions","agents-md":"AGENTS.md","gemini-md":"GEMINI.md","claude-md":"CLAUDE.md"},
compatLabels:{native:"原生支援",universal:"通用相容","needs-conversion":"需要转换",unverified:"未核实"},
platformLabels:{universal:"通用 SKILL.md",muse:"Muse",claude:"Claude",codex:"Codex / ChatGPT",cursor:"Cursor",copilot:"Copilot / VS Code",gemini:"Gemini CLI",windsurf:"Windsurf",opencode:"OpenCode 等",microsoft:"Microsoft",huggingface:"Hugging Face",vercel:"Vercel"},
installHints:{"skill-md":"多数 Agent 读 .agents/skills/；Claude Code 读 .claude/skills/；Copilot 读 .github/skills/。以各平台官方文件为准。",
"mcp-server":"在你的 Agent 的 MCP 设置加入 server；连接前查清它会存取什么工具和数据，用最小权限。以官方文件为准。",
"cursor-rules":"放在项目 .cursor/rules/（.mdc 档）。以 Cursor 官方文件为准。",
"copilot-instructions":"放在项目 .github/instructions/ 或 .github/muse-instructions.md。以 GitHub 官方文件为准。",
"agents-md":"放在项目根目录 AGENTS.md。以各平台官方文件为准。",
"gemini-md":"放在项目根目录 GEMINI.md。以 Gemini CLI 官方文件为准。",
"claude-md":"放在项目根目录 CLAUDE.md。以 Claude Code 官方文件为准。"},
mcpWarn:"MCP 风险更高：连接后 Agent 可以存取外部工具和数据。连接前查清来源、权限和数据去向，用最小权限，不要给付款、删档等高风险权限；不肯定就不要连。",
roadmapEyebrow:"综合站路线图",roadmapTitle:"由技能目录，走向 AI Agent 综合站",
roadmap:[["v1.4（现在）","跨平台 Skills＋MCP＋平台筛选＋相容标示","已推出"],
["v1.5 Agent 工具目录（筹备中）","主流 Agent 工具页，加「适合工作」标签（写程序、广东话写作、做图、做影片、研究查证、数据分析、办公文件、教学、长文、本地私隐、免费不绑卡），每页延续安全提示","筹备中"],
["v1.6 模型专区＋工作对照表（筹备中）","免费／开源模型清单、API 免费额度、是否要绑卡、一步一步申请教学（官方链接）、条款最后核实日期、Key 安全和额度用完降级建议；「不同 AI 适合做哪些工作」对照表，分清 Agent 工具和模型，标日期、来源和香港情境实测，不扮权威排名","筹备中"]],
safetyTitle:"安全使用清单",
safetyList:["Skill 安装前：查脚本、网络连线、私人资料读取和 API Key 需求；未深查标示不等于安全保证。",
"MCP 连接前：它会让 Agent 存取外部工具和数据，风险更高；用最小权限，不给付款／删档权限。",
"API Key：只存自己装置，不贴入聊天、不放公开仓库；免费不绑卡优先，留意额度和收费陷阱。",
"提示注入：不要让 Agent 乱跑陌生指令、删档或付款；重要动作自己确认。",
"私人资料：不要喂入不信任的工具；输出要核实，尤其新闻、医疗、法律、财务。",
"版权授权：引入内容各自保留原授权，商用前看清来源页。"],
cats:{}},
"en":{skip:"Skip to catalog",brand:"AgentVault",heroEyebrow:"AI agent directory · scanned daily",heroPicks:"Browse picks by use case",heroLearn:"How to install safely",picksEyebrow:"Editor’s picks",catalogEyebrow:"SkillVault zone",catsEyebrow:"Index",sourcesEyebrow:"Data sources",installedEyebrow:"Local comparison",learnEyebrow:"Getting started",logEyebrow:"Transparency",compareEyebrow:"Positioning",faqEyebrow:"Questions",favEyebrow:"Your list",settingsEyebrow:"Accessibility",navHome:"Home",navPicks:"Picks",navCatalog:"Catalog",navCats:"Categories",navSources:"Sources",navInstalled:"Installed",navLearn:"Guide",navLog:"Scan log",navFav:"Favorites",
heroTitle:"Find the right agent skill or tool, all in one place",heroSub:"Cross-platform skills, MCP tools, rules and instructions, scanned daily. Catalog and safety labels only — nothing is auto-installed or connected.",
searchLabel:"Search skills",searchBtn:"Search",searchPh:"e.g. video, exam, security…",offlineNote:"First open needs a network connection to load the catalog; afterwards loaded content works offline.",
picksTitle:"Picks by use case",picksSub:"Grouped by common needs; every pick is a real skill in the catalog.",catalogTitle:"Skill catalog",
descNote:"Skill names and descriptions stay in their original language (mostly English); the interface is in Traditional Chinese, Simplified Chinese and English.",
fSearch:"Keyword",fCat:"Category",fSource:"Source",fLicense:"License",fSafety:"Safety label",fSort:"Sort",sortName:"Name",sortCat:"Category",sortNew:"Recently added",
fInstalled:"Installed only",fFav:"Favorites only",more:"Show more",catsTitle:"Browse categories",sourcesTitle:"Scan sources",
sourcesSub:"Scanned daily around 07:45 HKT; metadata and SKILL.md frontmatter only — no third-party scripts are downloaded or run.",
installedTitle:"Installed here",learnTitle:"Guide",logTitle:"Daily scan log",compareTitle:"Compared with other catalogs",faqTitle:"FAQ",
favTitle:"My favorites",favSub:"Favorites stay on your device and are never uploaded.",exportFav:"Export favorites",settingsTitle:"Display settings",
bigText:"Large text",contrast:"High contrast",reduceMotion:"Reduce motion",
footer1:"AgentVault HK (SkillVault is the skills zone inside) — free, no ads, open source (MIT). Not an official product of any AI platform; trademarks belong to their owners. New name not yet trademark-searched.",
footer2:"Imported skills keep their own licenses — check the source page before installing. Safety labels are metadata-level hints, not a deep security audit.",
modeGeneral:"Simple mode",modeAdvanced:"Advanced mode",modeGeneralShort:"Simple",modeAdvancedShort:"Advanced",clearFilters:"Clear filters",filterBtn:"Filters",backTop:"Back to top",clearSearch:"Clear search",all:"All",results:n=>`${fmtNum(n)} skills found`,showing:(a,b)=>`Showing ${fmtNum(a)} / ${fmtNum(b)}`,
noResults:"No matching skills. Try another keyword or clear filters.",noFav:"No favorites yet. Tap “Favorite” on a skill card to add one.",
detail:"Details",favAdd:"☆ Favorite",favRemove:"★ Favorited",installedTag:"Installed",localTag:"Local",cautionTag:"Caution",newTag:"New today",
statTotal:"Total skills",statUnique:"Unique names",statSources:"Sources scanned",statCats:"Categories",statInstalled:"Installed here",statAdded:"Added today",
lastScan:t=>`Last scan ${t} HKT`,baseline:"· baseline day; changes counted from tomorrow",
srcCount:n=>`${fmtNum(n)} skills`,srcOk:"Scan OK",srcFail:"Scan failed",srcLicense:"License",srcReview:"Label level",
installedInfo:(n,pub)=>`${n} custom skills installed locally, ${pub} of them public on GitHub (linked on their cards); same-name catalog entries are marked “Installed”.`,
dSource:"Source",dAuthor:"Author",dLicense:"License",dCategory:"Category",dSafety:"Safety label",dFirstSeen:"First seen",
copyPrompt:"Copy install prompt (paste to Muse)",copyNpx:"Copy npx command",openSource:"Open source page",openRepo:"Open GitHub repo",publicTag:"Public on GitHub",heroIndex:"Our public skills index",installedIndex:"View the public skills index (GitHub)",copied:"Copied — ready to paste",copyFail:"Copy failed; please select the text manually.",
safetyNote:"Before installing: open the source page, read the full SKILL.md, and check for suspicious network calls, private-data access, extra API keys or install scripts. If unsure, do not install.",
installPrompt:s=>`Please first check whether this skill is safe (suspicious network calls / private data / extra API keys / install scripts); install only if it passes, and do not run any scripts directly: ${s.name} (source: ${s.repo} ${s.url||""}). Original description: ${s.description}`,
safety:{"installed-local":"Installed local version","source-curated":"Source-curated (not deep-checked)","source-claimed-scanned":"Source claims scanned (not deep-checked)","caution-keywords":"Caution keywords","not-deep-checked":"Not deep-checked"},
logDate:"Date",logTotal:"Total",logAdded:"Added",logRemoved:"Removed",logSources:"Per source",baselineTag:"Baseline",
exported:"Favorites exported",updateReady:"New version available — tap to update",loading:"Loading catalog…",loadFail:"Could not load the catalog. Check your connection and reload.",
pickWhy:"Why: ",navRoadmap:"Roadmap",mascotAlt:"Xiao Zhiku, the AgentVault mascot: a teal keeper with a presenter headset holding a key and a book",mascotCap:"Xiao Zhiku · vault keeper",
fFormat:"Format",fCompat:"Compatibility",dPlatforms:"Platforms",dFormat:"Format",dCompat:"Compatibility",dKind:"Type",dInstallHint:"Where it goes",
readAloud:"Read description",stopRead:"Stop reading",
kindLabels:{skill:"Skill",mcp:"MCP tool",rule:"Rules",instruction:"Instructions"},
formatLabels:{"skill-md":"SKILL.md","mcp-server":"MCP Server","cursor-rules":"Cursor Rules (.mdc)","copilot-instructions":"Copilot Instructions","agents-md":"AGENTS.md","gemini-md":"GEMINI.md","claude-md":"CLAUDE.md"},
compatLabels:{native:"Native",universal:"Universal format","needs-conversion":"Needs conversion",unverified:"Unverified"},
platformLabels:{universal:"Universal SKILL.md",muse:"Muse",claude:"Claude",codex:"Codex / ChatGPT",cursor:"Cursor",copilot:"Copilot / VS Code",gemini:"Gemini CLI",windsurf:"Windsurf",opencode:"OpenCode etc.",microsoft:"Microsoft",huggingface:"Hugging Face",vercel:"Vercel"},
installHints:{"skill-md":"Most agents read .agents/skills/; Claude Code reads .claude/skills/; Copilot reads .github/skills/. Always check official docs.",
"mcp-server":"Add the server in your agent's MCP settings; check what tools and data it can access first, and grant least privilege. Check official docs.",
"cursor-rules":"Place in your project's .cursor/rules/ (.mdc files). Check Cursor's official docs.",
"copilot-instructions":"Place in .github/instructions/ or .github/muse-instructions.md. Check GitHub's official docs.",
"agents-md":"Place AGENTS.md at the project root. Check each platform's official docs.",
"gemini-md":"Place GEMINI.md at the project root. Check Gemini CLI official docs.",
"claude-md":"Place CLAUDE.md at the project root. Check Claude Code official docs."},
mcpWarn:"MCP is higher risk: once connected, the agent can access external tools and data. Check the source, permissions and where data goes; grant least privilege, never payment or file-deletion rights. If unsure, do not connect.",
roadmapEyebrow:"Roadmap",roadmapTitle:"From a skills catalog to an AI agent hub",
roadmap:[["v1.4 (now)","Cross-platform skills + MCP + platform filters + compatibility labels","Live"],
["v1.5 Agent tools directory (planned)","Pages for major agent tools with “good for” tags (coding, Cantonese writing, images, video, research, data analysis, office docs, teaching, long-form, local privacy, free/no-card), each with safety notes","Planned"],
["v1.6 Models zone + work comparison (planned)","Free/open models, API free tiers, card requirements, step-by-step sign-up guides (official links), terms last-checked dates, key safety and downgrade advice; a “which AI for which job” table separating agent tools from models, dated and sourced with Hong Kong hands-on tests — not an authoritative ranking","Planned"]],
safetyTitle:"Safe-use checklist",
safetyList:["Before installing a skill: check scripts, network calls, private-data access and API key needs; “not deep-checked” is not a safety guarantee.",
"Before connecting MCP: it gives the agent access to external tools and data — higher risk. Least privilege; no payment or deletion rights.",
"API keys: keep them only on your own device; never paste into chat or public repos. Prefer free, no-card tiers; watch quotas and billing traps.",
"Prompt injection: never let an agent run untrusted commands, delete files or pay; confirm important actions yourself.",
"Private data: do not feed it to untrusted tools; verify outputs, especially news, medical, legal and financial content.",
"Licenses: imported content keeps its own license — check the source page before commercial use."],
cats:{}}
};
const CAT_LABELS={
"ai-maestro":["AI 團隊管理","AI 团队管理","AI fleet"],"ai-research":["AI 研究","AI 研究","AI research"],"analytics":["數據分析","数据分析","Analytics"],
"business-marketing":["商業營銷","商业营销","Business & marketing"],"career":["職涯","职涯","Career"],"creative-design":["創意設計","创意设计","Creative design"],
"curviate":["SaaS 營運","SaaS 营运","SaaS ops"],"database":["數據庫","数据库","Database"],"development":["軟件開發","软件开发","Development"],
"document-processing":["文件處理","文件处理","Documents"],"doordash":["外賣平台","外卖平台","Delivery platforms"],"enterprise-communication":["企業溝通","企业沟通","Enterprise comms"],
"everyday-assistant":["日常助理","日常助理","Everyday assistant"],"git":["Git","Git","Git"],"marketing":["營銷","营销","Marketing"],"media":["影音媒體","影音媒体","Media"],
"muse":["Muse 專屬","Muse 专属","Muse"],"open-banking-io":["開放銀行","开放银行","Open banking"],"operations":["系統營運","系统营运","Operations"],
"pocketbase":["PocketBase","PocketBase","PocketBase"],"productivity":["生產力","生产力","Productivity"],"railway":["部署平台","部署平台","Deployment"],
"scientific":["科學研究","科学研究","Scientific"],"security":["保安","保安","Security"],"sentry":["錯誤監察","错误监察","Error monitoring"],
"sports":["體育","体育","Sports"],"utilities":["實用工具","实用工具","Utilities"],"video":["影片製作","影片制作","Video"],
"web-data":["網絡數據","网络数据","Web data"],"web-development":["網站開發","网站开发","Web development"],"workflow-automation":["流程自動化","流程自动化","Automation"],
"education":["教育學習","教育学习","Education"],"media-news":["新聞媒體","新闻媒体","News & media"],
"general":["一般","一般","General"],"design":["設計","设计","Design"],"data":["數據","数据","Data"],"ai-agents":["AI 代理","AI 代理","AI agents"],
"writing":["寫作","写作","Writing"],"web-dev":["網站開發","网站开发","Web dev"],"testing":["測試","测试","Testing"],"mobile":["流動應用","移动应用","Mobile"],
"business":["商業","商业","Business"],"media":["媒體","媒体","Media"],"devops":["DevOps","DevOps","DevOps"],"dev-tools":["開發工具","开发工具","Dev tools"],
"unit-testing":["單元測試","单元测试","Unit testing"],"agency-delivery":["代理交付","代理交付","Agency delivery"],"e2e-testing":["端到端測試","端到端测试","E2E testing"],
"frontend":["前端","前端","Frontend"],"backend":["後端","后端","Backend"],"cloud-testing":["雲端測試","云端测试","Cloud testing"],
"mobile-testing":["流動測試","移动测试","Mobile testing"],"quality-review":["質素覆核","质量复核","Quality review"],"test-automation":["自動化測試","自动化测试","Test automation"]};
const PICKS=[
{id:"video",title:["影片製作","影片制作","Video production"],why:["剪接、字幕、動畫流程一應俱全，啱電視台同短片製作。","剪接、字幕、动画流程一应俱全，适合电视台和短片制作。","Editing, subtitles and animation workflows for TV and short-form video."],keys:["video","ffmpeg","subtitle","animation","thumbnail"]},
{id:"education",title:["SEN／教育","SEN／教育","SEN & education"],why:["教學設計、溫習同無障礙，照顧不同學習需要。","教学设计、温习和无障碍，照顾不同学习需要。","Teaching design, revision and accessibility for diverse learners."],keys:["education","tutor","learning","accessibility","teaching"]},
{id:"web",title:["網站開發","网站开发","Web development"],why:["前端設計、效能同無障礙，起站改版都用得着。","前端设计、效能和无障碍，建站改版都用得着。","Frontend design, performance and accessibility for building sites."],keys:["frontend","web","react","css","accessibility"]},
{id:"news",title:["新聞媒體","新闻媒体","News & media"],why:["採訪寫作、事實核查同內容策略，啱新聞同社交出帖。","采访写作、事实核查和内容策略，适合新闻和社交发帖。","Reporting, fact-checking and content strategy for news and social."],keys:["news","fact","content","social media","journal"]},
{id:"security",title:["保安","保安","Security"],why:["防禦為主嘅保安檢查，安裝任何技能前都值得先睇。","防御为主的保安检查，安装任何技能前都值得先看。","Defensive security checks worth reading before installing anything."],keys:["security","owasp","vulnerab","audit"]},
{id:"exam",title:["考試學習","考试学习","Exam study"],why:["零基礎教學、記憶同模擬練習，備考唔使跳步。","零基础教学、记忆和模拟练习，备考不用跳步。","Zero-base teaching, memory aids and mock practice for exams."],keys:["exam","study","flashcard","quiz","tutor"]},
{id:"daily",title:["日常助理","日常助理","Everyday assistant"],why:["日程、電郵、旅行同生活小事，慳返唔少時間。","日程、电邮、旅行和生活小事，省回不少时间。","Calendar, email, travel and daily-life helpers that save time."],keys:["calendar","email","travel","productivity","notes"]}];
const CONTENT={
"zh-Hant":{learn:`<h3>咩係 Skill？</h3><p>Skill 係一份 <code>SKILL.md</code> 文字檔，教 AI 助手一套可重用嘅工作流程：幾時用、點做、點先算做好。格式係 YAML 開頭（name＋description）加 Markdown 指示，唔同助手之間可以互通。</p>
<h3>點安裝？兩條路</h3><p><b>路一（最簡單）：</b>開技能來源頁，複製成份 <code>SKILL.md</code> 內容，貼俾 Muse，再加一句「以後我問到相關題目就用呢個技能，記住佢」。本站詳情頁嘅「複製安裝指示」已經幫你寫好一句，仲會要求先做安全檢查。</p>
<p><b>路二（開發者）：</b>用 skills.sh 指令，例如 <code>npx skills add aicodedecode/awesome-muse-skills --skill 技能名</code>，裝去支援嘅編程助手。詳情頁有得一撳複製。</p>
<h3>安裝前安全檢查清單</h3><ul><li>有冇可疑網絡連線、將資料傳去陌生伺服器？</li><li>有冇讀取私人資料（檔案、電郵、通訊錄）？</li><li>係咪要額外 API Key、付費或綁卡？免費唔綁卡優先。</li><li>有冇安裝腳本要執行？唔好直接跑，先逐行睇清楚。</li><li>授權係咩？引入技能各自保留原授權，商用前要確認。</li><li>唔肯定就唔裝，或者先做本地安全版，只取有用部分。</li></ul>
<h3>點寫自己嘅 Skill？</h3><p>開一個資料夾，放 <code>SKILL.md</code>：第一行 <code>---</code>，寫 <code>name</code> 同 <code>description</code>（講清幾時觸發），再 <code>---</code>，之後用 Markdown 寫步驟、規則同好例子。寫得越具體，助手跟得越準。先由一個成日重複嘅工作開始，試用幾次再改。</p>`,
compare:`<p>本站借鑑公開目錄嘅模式（搜尋、分類、一撳複製），但唔抄任何網站嘅設計或文案。</p>
<table><tr><th>目錄</th><th>強項</th><th>缺口</th><th>本站定位</th></tr>
<tr><td>Awesome Muse Skills 官網</td><td>3,400+ 技能、全文預覽、一撳複製</td><td>英文介面、單一來源、冇已裝對照</td><td>繁簡英三語、多來源合併、已裝對照</td></tr>
<tr><td>skills.sh</td><td>指令安裝去多個編程助手</td><td>偏開發者、唔係畀一般用戶瀏覽</td><td>一般模式大字大掣、新手長者都用到</td></tr>
<tr><td>aitmpl 等模板目錄</td><td>數量多、分類細</td><td>安全標示弱、授權唔清晰</td><td>安全分級標示、逐項標來源同授權</td></tr></table>
<p>本站缺口（如實講）：技能簡介未逐個翻譯、未逐個深查安全、未有評分同用家評論。呢啲排入之後優化，唔會扮已經做到。</p>`,
faq:`<h3>呢個站會唔會自動幫我安裝技能？</h3><p>唔會。只做目錄、掃描同標示。安裝要你自己決定，建議先做安全檢查；我哋自己嘅規則係逐個檢查、每日最多裝 3 個、付費或要 Key 嘅唔自動裝。</p>
<h3>數據幾耐更新一次？</h3><p>每日約 07:45（香港時間）自動掃描各來源，更新總數、新增同移除，結果寫入掃描日誌。來源失敗會如實標示，唔會扮成功。</p>
<h3>點解簡介係英文？</h3><p>簡介保留原文，避免翻譯走樣；介面、教學同說明有繁／簡／英三語。逐個翻譯簡介係之後優化項目。</p>
<h3>收藏會唔會上傳？</h3><p>唔會，只存喺你部裝置嘅 localStorage，匯出都係你自己下載檔案。本站冇廣告、冇追蹤、唔需要 AI Key。</p>
<h3>授權點計？</h3><p>本站程式 MIT 開源、免費任何人可用。目錄入面嘅技能各自保留原授權（原創多數 MIT，引入嘅睇逐項標示），使用前請睇來源頁。</p>`},
"zh-Hans":{learn:`<h3>什么是 Skill？</h3><p>Skill 是一份 <code>SKILL.md</code> 文字档，教 AI 助手一套可重用的工作流程：何时用、怎样做、怎样才算做好。格式是 YAML 开头（name＋description）加 Markdown 指示，不同助手之间可以互通。</p>
<h3>怎样安装？两条路</h3><p><b>路一（最简单）：</b>开技能来源页，复制整份 <code>SKILL.md</code> 内容，贴给 Muse，再加一句「以后我问到相关题目就用这个技能，记住它」。本站详情页的「复制安装指示」已帮你写好一句，还会要求先做安全检查。</p>
<p><b>路二（开发者）：</b>用 skills.sh 指令，例如 <code>npx skills add aicodedecode/awesome-muse-skills --skill 技能名</code>，装到支援的编程助手。详情页可一按复制。</p>
<h3>安装前安全检查清单</h3><ul><li>有无可疑网络连线、把资料传到陌生服务器？</li><li>有无读取私人资料（文件、电邮、通讯录）？</li><li>是否要额外 API Key、付费或绑卡？免费不绑卡优先。</li><li>有无安装脚本要执行？不要直接跑，先逐行看清。</li><li>授权是什么？引入技能各自保留原授权，商用前要确认。</li><li>不肯定就不装，或先做本地安全版，只取有用部分。</li></ul>
<h3>怎样写自己的 Skill？</h3><p>开一个文件夹，放 <code>SKILL.md</code>：第一行 <code>---</code>，写 <code>name</code> 和 <code>description</code>（讲清何时触发），再 <code>---</code>，之后用 Markdown 写步骤、规则和好例子。写得越具体，助手跟得越准。先由一个经常重复的工作开始，试用几次再改。</p>`,
compare:`<p>本站借鉴公开目录的模式（搜索、分类、一按复制），但不抄任何网站的设计或文案。</p>
<table><tr><th>目录</th><th>强项</th><th>缺口</th><th>本站定位</th></tr>
<tr><td>Awesome Muse Skills 官网</td><td>3,400+ 技能、全文预览、一按复制</td><td>英文界面、单一来源、没有已装对照</td><td>繁简英三语、多来源合并、已装对照</td></tr>
<tr><td>skills.sh</td><td>指令安装到多个编程助手</td><td>偏开发者、不是给一般用户浏览</td><td>一般模式大字大按钮、新手长者都能用</td></tr>
<tr><td>aitmpl 等模板目录</td><td>数量多、分类细</td><td>安全标示弱、授权不清晰</td><td>安全分级标示、逐项标来源和授权</td></tr></table>
<p>本站缺口（如实讲）：技能简介未逐个翻译、未逐个深查安全、未有评分和用户评论。这些排入之后优化，不会扮已经做到。</p>`,
faq:`<h3>这个站会不会自动帮我安装技能？</h3><p>不会。只做目录、扫描和标示。安装要你自己决定，建议先做安全检查；我们自己的规则是逐个检查、每日最多装 3 个、付费或要 Key 的不自动装。</p>
<h3>数据多久更新一次？</h3><p>每日约 07:45（香港时间）自动扫描各来源，更新总数、新增和移除，结果写入扫描日志。来源失败会如实标示，不会扮成功。</p>
<h3>为何简介是英文？</h3><p>简介保留原文，避免翻译走样；界面、教学和说明有繁／简／英三语。逐个翻译简介是之后优化项目。</p>
<h3>收藏会不会上传？</h3><p>不会，只存在你装置的 localStorage，导出也是你自己下载文件。本站无广告、无追踪、不需要 AI Key。</p>
<h3>授权怎样计？</h3><p>本站程式 MIT 开源、免费任何人可用。目录里的技能各自保留原授权（原创多为 MIT，引入的看逐项标示），使用前请看来源页。</p>`},
"en":{learn:`<h3>What is a skill?</h3><p>A skill is a <code>SKILL.md</code> text file that teaches an AI assistant a reusable workflow: when to use it, what steps to follow, and what good output looks like. It uses YAML frontmatter (name + description) followed by Markdown instructions, so it works across assistants.</p>
<h3>How to install — two ways</h3><p><b>Way 1 (easiest):</b> open the skill's source page, copy the whole <code>SKILL.md</code>, paste it to Muse and add “use this skill whenever I ask about this topic, and remember it”. The “Copy install prompt” button on each detail page writes this for you and asks for a safety check first.</p>
<p><b>Way 2 (developers):</b> use the skills.sh CLI, e.g. <code>npx skills add aicodedecode/awesome-muse-skills --skill &lt;name&gt;</code>, to install into supported coding assistants. One-tap copy is on each detail page.</p>
<h3>Safety checklist before installing</h3><ul><li>Any suspicious network calls sending data to unknown servers?</li><li>Does it read private data (files, email, contacts)?</li><li>Does it need an extra API key, payment or a card? Prefer free, no-card options.</li><li>Is there an install script to run? Never run it blind — read it line by line.</li><li>What is the license? Imported skills keep their own licenses; check before commercial use.</li><li>If unsure, do not install — or make a local safe version taking only the useful parts.</li></ul>
<h3>Writing your own skill</h3><p>Create a folder with <code>SKILL.md</code>: start with <code>---</code>, write <code>name</code> and <code>description</code> (say clearly when it should trigger), close with <code>---</code>, then write steps, rules and good examples in Markdown. The more specific, the better the assistant follows it. Start with one repeated task, try it a few times, then refine.</p>`,
compare:`<p>This site borrows the catalog pattern (search, categories, one-tap copy) from public directories without copying any site's design or copy.</p>
<table><tr><th>Catalog</th><th>Strengths</th><th>Gaps</th><th>Our positioning</th></tr>
<tr><td>Awesome Muse Skills site</td><td>3,400+ skills, full preview, one-tap copy</td><td>English UI, single source, no installed comparison</td><td>Trilingual UI, multi-source, installed comparison</td></tr>
<tr><td>skills.sh</td><td>CLI install into many coding assistants</td><td>Developer-focused, not for general browsing</td><td>Simple mode with big text and buttons for beginners and elders</td></tr>
<tr><td>Template catalogs (e.g. aitmpl)</td><td>Large counts, fine categories</td><td>Weak safety labels, unclear licenses</td><td>Graded safety labels, per-skill source and license</td></tr></table>
<p>Our gaps, honestly: descriptions are not individually translated, skills are not individually deep-audited, and there are no ratings or reviews yet. These are queued for later — we will not pretend they are done.</p>`,
faq:`<h3>Will this site install skills for me automatically?</h3><p>No. It only catalogs, scans and labels. Installing is your decision, ideally after a safety check. Our own rule: check each skill, at most 3 installs a day, never auto-install paid or key-requiring skills.</p>
<h3>How often is the data updated?</h3><p>Automatically every day around 07:45 HKT, updating totals, additions and removals in the scan log. Failed sources are labelled honestly, never faked as success.</p>
<h3>Why are descriptions in English?</h3><p>Descriptions stay in their original language to avoid mistranslation; the interface, guide and notes are trilingual. Translating every description is a later improvement.</p>
<h3>Are favorites uploaded?</h3><p>No — they live only in your device's localStorage, and export is a file you download yourself. No ads, no tracking, no AI key needed.</p>
<h3>How does licensing work?</h3><p>This site's code is MIT open source, free for anyone. Catalog skills keep their own licenses (originals mostly MIT; imports as labelled per skill) — check the source page before use.</p>`}};

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem("skillvault:"+k);return v?JSON.parse(v):d}catch(e){return d}},
set(k,v){try{localStorage.setItem("skillvault:"+k,JSON.stringify(v))}catch(e){}}};
let lang=store.get("lang","zh-Hant"), mode=store.get("mode","general");
let DATA={meta:null,skills:[]}, HISTORY=[], filtered=[], shown=0;
let favs=new Set(store.get("favs",[]));
let platformFilter="", kindFilter="";
const PLATFORM_ORDER=["universal","muse","claude","codex","cursor","copilot","gemini","windsurf","opencode","microsoft","huggingface","vercel"];
const KIND_ORDER=["skill","mcp","rule","instruction"];
const t=()=>I18N[lang];
const langIdx=()=>lang==="zh-Hant"?0:lang==="zh-Hans"?1:2;
const catLabel=c=>(CAT_LABELS[c]||[c,c,c])[langIdx()];
const keyOf=s=>s.source+"::"+s.name.toLowerCase();
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmtNum=n=>typeof n==="number"?n.toLocaleString("en-US"):n;
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)}
async function copyText(txt){try{await navigator.clipboard.writeText(txt);toast(t().copied)}
catch(e){const ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();
try{document.execCommand("copy");toast(t().copied)}catch(_){toast(t().copyFail)}ta.remove()}}

function applySettings(){
  document.documentElement.lang=lang;
  document.body.dataset.mode=mode;
  document.documentElement.dataset.theme=store.get("theme",matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
  document.documentElement.dataset.bigtext=store.get("bigText",false)?"1":"";
  document.documentElement.dataset.contrast=store.get("contrast",false)?"1":"";
  document.documentElement.dataset.motion=store.get("reduceMotion",false)?"reduce":"";
  $("#bigText").checked=!!store.get("bigText",false);
  $("#contrast").checked=!!store.get("contrast",false);
  $("#reduceMotion").checked=!!store.get("reduceMotion",false);
  $$(".lang-btn").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===lang?"true":"false"));
  const mb=$("#modeBtn");
  mb.innerHTML=`<span class="mode-full">${esc(mode==="general"?t().modeAdvanced:t().modeGeneral)}</span><span class="mode-short">${esc(mode==="general"?t().modeAdvancedShort:t().modeGeneralShort)}</span>`;
  mb.setAttribute("aria-pressed",mode==="advanced"?"true":"false");
  mb.setAttribute("aria-label",mode==="general"?t().modeAdvanced:t().modeGeneral);
  $$("[data-i18n]").forEach(el=>{const v=t()[el.dataset.i18n];if(typeof v==="string")el.textContent=v});
  $$("[data-i18n-alt]").forEach(el=>{const v=t()[el.dataset.i18nAlt];if(typeof v==="string")el.alt=v});
  $("#heroQ").placeholder=t().searchPh;$("#q").placeholder=t().searchPh;$("#miniQ").placeholder=t().searchPh;
  $("#backTop").setAttribute("aria-label",t().backTop);
  $$(".clear-btn").forEach(b=>b.setAttribute("aria-label",t().clearSearch));
  $("#learnBody").innerHTML=CONTENT[lang].learn+`<h3>${esc(t().safetyTitle)}</h3><ul>`+t().safetyList.map(x=>`<li>${esc(x)}</li>`).join("")+"</ul>";
  $("#compareBody").innerHTML=CONTENT[lang].compare;
  $("#faqBody").innerHTML=CONTENT[lang].faq;
}
function fillSelect(el,values,labelFn){
  const cur=el.value;
  el.innerHTML=`<option value="">${esc(t().all)}</option>`+values.map(v=>`<option value="${esc(v)}">${esc(labelFn(v))}</option>`).join("");
  el.value=cur;
}
function buildChips(){
  const pc=(DATA.meta&&DATA.meta.platforms)||{}, kc=(DATA.meta&&DATA.meta.kinds)||{};
  $("#platformChips").innerHTML=`<button class="fchip" data-platform="" aria-pressed="${!platformFilter}">${esc(t().all)}</button>`+
    PLATFORM_ORDER.filter(x=>pc[x]).map(x=>`<button class="fchip" data-platform="${x}" aria-pressed="${platformFilter===x}">${esc(t().platformLabels[x]||x)} <span>${fmtNum(pc[x])}</span></button>`).join("");
  $("#kindChips").innerHTML=`<button class="fchip kind" data-kind="" aria-pressed="${!kindFilter}">${esc(t().all)}</button>`+
    KIND_ORDER.filter(x=>kc[x]).map(x=>`<button class="fchip kind" data-kind="${x}" aria-pressed="${kindFilter===x}">${esc(t().kindLabels[x]||x)} <span>${fmtNum(kc[x])}</span></button>`).join("");
  $$("#platformChips .fchip").forEach(b=>b.onclick=()=>{platformFilter=b.dataset.platform;buildChips();applyFilters()});
  $$("#kindChips .fchip").forEach(b=>b.onclick=()=>{kindFilter=b.dataset.kind;buildChips();applyFilters()});
}
function buildFilters(){
  const cats=Object.keys(DATA.meta.categories);
  fillSelect($("#fCat"),cats,c=>`${catLabel(c)} (${DATA.meta.categories[c]})`);
  fillSelect($("#fSource"),DATA.meta.sources.map(s=>s.id),id=>{const s=DATA.meta.sources.find(x=>x.id===id);return `${s.label} (${fmtNum(s.count)})`});
  const lics=[...new Set(DATA.skills.map(s=>s.license))].sort();
  fillSelect($("#fLicense"),lics,v=>v);
  fillSelect($("#fSafety"),Object.keys(t().safety),v=>t().safety[v]);
  fillSelect($("#fFormat"),Object.keys((DATA.meta&&DATA.meta.formats)||{}),v=>`${t().formatLabels[v]||v} (${fmtNum(DATA.meta.formats[v])})`);
  fillSelect($("#fCompat"),Object.keys(t().compatLabels),v=>t().compatLabels[v]);
  for(const [id,label] of [["fInstalled",t().fInstalled],["fFav",t().fFav]]){
    const el=$("#"+id),cur=el.value;
    el.innerHTML=`<option value="">${esc(t().all)}</option><option value="1">${esc(label)}</option>`;
    el.value=cur;}
}
function safetyClass(s){return s.safety==="caution-keywords"?"warn":s.safety==="installed-local"?"":"neutral"}
function cardHTML(s){
  const fav=favs.has(keyOf(s));
  const isNew=DATA.meta&&!DATA.meta.baseline&&s.first_seen===DATA.meta.date;
  return `<article class="card">
  <div class="card-top"><span class="card-cat">${esc(catLabel(s.category))}</span>
  <span class="safety-dot ${safetyClass(s)}">${esc(t().safety[s.safety]||s.safety)}</span></div>
  <h3>${esc(s.name)}</h3><p>${esc(s.description||"—")}</p>
  <div class="tags"><span class="tag kind-${esc(s.kind||"skill")}">${esc(t().kindLabels[s.kind||"skill"]||s.kind)}</span>${(s.platforms||[]).slice(0,3).map(x=>`<span class="tag plat">${esc(t().platformLabels[x]||x)}</span>`).join("")}${(s.platforms||[]).length>3?`<span class="tag plat">+${s.platforms.length-3}</span>`:""}<span class="tag">${esc(t().formatLabels[s.format]||s.format||"SKILL.md")}</span><span class="tag compat-${esc(s.compatibility||"unverified")}">${esc(t().compatLabels[s.compatibility||"unverified"])}</span><span class="tag">${esc(s.repo==="local"?t().localTag:s.repo)}</span>${s.license&&s.license.toLowerCase()!==String(s.repo).toLowerCase()?`<span class="tag">${esc(s.license)}</span>`:""}
  ${s.installed?`<span class="tag gold">${esc(t().installedTag)}</span>`:""}
  ${s.publicUrl?`<span class="tag gold">${esc(t().publicTag)}</span>`:""}
  ${isNew?`<span class="tag gold">${esc(t().newTag)}</span>`:""}</div>
  <div class="card-actions"><button class="primary" data-detail="${esc(keyOf(s))}">${esc(t().detail)}</button>
  <button data-fav="${esc(keyOf(s))}" aria-pressed="${fav}">${esc(fav?t().favRemove:t().favAdd)}</button>${s.publicUrl?`<a href="${esc(s.publicUrl)}" target="_blank" rel="noopener"><button type="button">${esc(t().openRepo)}</button></a>`:""}</div></article>`;
}
function bindCards(root){
  root.querySelectorAll("[data-detail]").forEach(b=>b.onclick=()=>openDetail(b.dataset.detail));
  root.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{
    const k=b.dataset.fav;favs.has(k)?favs.delete(k):favs.add(k);
    store.set("favs",[...favs]);renderAll(false);});
}
function applyFilters(){
  const q=$("#q").value.trim().toLowerCase(),cat=$("#fCat").value,src=$("#fSource").value,
        lic=$("#fLicense").value,saf=$("#fSafety").value,sort=$("#fSort").value,
        fmt=$("#fFormat")?$("#fFormat").value:"",comp=$("#fCompat")?$("#fCompat").value:"";
  filtered=DATA.skills.filter(s=>{
    if(q&&!(s.name+" "+s.description+" "+s.category+" "+s.repo).toLowerCase().includes(q))return false;
    if(cat&&s.category!==cat)return false;
    if(src&&s.source!==src)return false;
    if(platformFilter&&!(s.platforms||[]).includes(platformFilter))return false;
    if(kindFilter&&(s.kind||"skill")!==kindFilter)return false;
    if(mode==="advanced"){
      if(lic&&s.license!==lic)return false;
      if(saf&&s.safety!==saf)return false;
      if(fmt&&(s.format||"skill-md")!==fmt)return false;
      if(comp&&(s.compatibility||"unverified")!==comp)return false;
      if($("#fInstalled").value==="1"&&!s.installed)return false;
      if($("#fFav").value==="1"&&!favs.has(keyOf(s)))return false;
    }
    return true;});
  filtered.sort((a,b)=>sort==="category"?a.category.localeCompare(b.category)||a.name.localeCompare(b.name)
    :sort==="new"?(b.first_seen||"").localeCompare(a.first_seen||"")||a.name.localeCompare(b.name)
    :a.name.localeCompare(b.name));
  shown=0;renderResults();
}
function renderResults(){
  const page=mode==="general"?24:48;
  shown=Math.min(filtered.length,shown+page);
  const slice=filtered.slice(0,shown);
  $("#results").innerHTML=slice.length?slice.map(cardHTML).join(""):`<div class="empty"><img class="empty-mascot" src="data:image/webp;base64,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" alt="">${esc(t().noResults)}</div>`;
  bindCards($("#results"));
  $("#resultInfo").textContent=t().results(filtered.length)+" · "+t().showing(shown,filtered.length);
  $("#moreBtn").style.display=shown<filtered.length?"":"none";
  $("#moreBtn").textContent=t().more+`（${fmtNum(shown)} / ${fmtNum(filtered.length)}）`;
  updateMiniSummary();
}
function updateMiniSummary(){
  const parts=[];
  const cat=$("#fCat").value,src=$("#fSource").value;
  if(cat)parts.push(catLabel(cat));
  if(src){const s=DATA.meta&&DATA.meta.sources.find(x=>x.id===src);if(s)parts.push(s.label)}
  if(mode==="advanced"){
    if($("#fInstalled").value==="1")parts.push(t().fInstalled);
    if($("#fFav").value==="1")parts.push(t().fFav);
  }
  $("#miniSummary").textContent=(parts.length?parts.join(" · ")+" · ":"")+fmtNum(filtered.length);
}
function renderStats(){
  const m=DATA.meta;
  const stats=[[fmtNum(m.total),t().statTotal],[fmtNum(m.unique_names),t().statUnique],
    [m.sources.filter(s=>s.status==="ok").length+"/"+m.sources.length,t().statSources],
    [Object.keys(m.categories).length,t().statCats],[fmtNum(m.installed_count),t().statInstalled],
    [m.baseline?"—":fmtNum(m.added_today),t().statAdded]];
  $("#stats").innerHTML=stats.map(([v,l])=>`<div class="stat"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("");
  $("#scanInfo").textContent=t().lastScan(m.generated_at.replace("T"," ").slice(0,16))+(m.baseline?" "+t().baseline:"");
}
function renderPicks(){
  $("#pickGroups").innerHTML=PICKS.map(g=>{
    const seen=new Set(),picks=[];
    for(const s of DATA.skills){
      const text=(s.name+" "+s.description).toLowerCase();
      if(g.keys.some(k=>text.includes(k))&&!seen.has(s.name.toLowerCase())){
        seen.add(s.name.toLowerCase());picks.push(s);}
      if(picks.length>=4)break;}
    return `<div class="pick-group"><div><h3>${esc(g.title[langIdx()])}</h3>
    <p class="why"><b>${esc(t().pickWhy)}</b>${esc(g.why[langIdx()])}</p></div>
    <div class="cards">${picks.map(cardHTML).join("")}</div></div>`;}).join("");
  bindCards($("#pickGroups"));
}
function renderCats(){
  $("#catGrid").innerHTML=Object.entries(DATA.meta.categories).map(([c,n])=>
    `<button class="cat-btn" data-cat="${esc(c)}"><span><b>${esc(catLabel(c))}</b><span class="cat-en">${esc(c)}</span></span><span class="cat-n">${fmtNum(n)}</span></button>`).join("");
  $$("#catGrid .cat-btn").forEach(b=>b.onclick=()=>{
    $("#fCat").value=b.dataset.cat;applyFilters();
    document.getElementById("catalog").scrollIntoView({behavior:"smooth"});});
}
function renderSources(){
  $("#sourceGrid").innerHTML=DATA.meta.sources.map(s=>`<div class="source-row">
    <div><h3>${esc(s.label)}</h3><span class="repo">${esc(s.repo)}</span></div>
    <div class="source-meta"><b>${esc(t().srcCount(s.count))}</b> ·
    <span class="${s.status==="ok"?"status-ok":"status-fail"}">${esc(s.status==="ok"?t().srcOk:t().srcFail+(s.error?": "+s.error:""))}</span><br>
    ${esc(t().srcLicense)}: ${esc(s.license)} · ${esc(t().srcReview)}: ${esc(t().safety[s.review]||s.review)}</div>
    ${s.repo!=="local"?`<a href="https://github.com/${esc(s.repo)}" target="_blank" rel="noopener"><button type="button" class="open-btn">${esc(t().openSource)}</button></a>`:"<span></span>"}
    </div>`).join("");
}
function renderInstalled(){
  const local=DATA.skills.filter(s=>s.source==="local-installed");
  $("#installedInfo").textContent=t().installedInfo(local.length,local.filter(x=>x.publicUrl).length);
  $("#installedGrid").innerHTML=local.map(cardHTML).join("");
  bindCards($("#installedGrid"));
}
function renderLog(){
  if(!HISTORY.length){$("#logBody").innerHTML="";return}
  const rows=[...HISTORY].reverse().slice(0,14).map(h=>`<tr><td>${esc(h.date)}${h.baseline?" ("+esc(t().baselineTag)+")":""}</td>
    <td>${fmtNum(h.total)}</td><td>${h.baseline?"—":fmtNum(h.added)}</td><td>${h.baseline?"—":fmtNum(h.removed)}</td>
    <td>${h.sources.map(s=>`${esc(s.id)}: ${s.status==="ok"?s.count:esc(t().srcFail)}`).join("<br>")}</td></tr>`).join("");
  $("#logBody").innerHTML=`<div class="table-wrap"><table><tr><th>${esc(t().logDate)}</th><th>${esc(t().logTotal)}</th>
    <th>${esc(t().logAdded)}</th><th>${esc(t().logRemoved)}</th><th>${esc(t().logSources)}</th></tr>${rows}</table></div>`;
}
function renderFavs(){
  const list=DATA.skills.filter(s=>favs.has(keyOf(s)));
  $("#favGrid").innerHTML=list.length?list.map(cardHTML).join(""):`<div class="empty">${esc(t().noFav)}</div>`;
  bindCards($("#favGrid"));
}
function openDetail(k){
  const s=DATA.skills.find(x=>keyOf(x)===k);if(!s)return;
  const src=DATA.meta.sources.find(x=>x.id===s.source);
  const npx=s.publicUrl?`npx skills add ${s.publicUrl.replace("https://github.com/","")} --skill ${s.name.replace(/_/g,"-")}`:s.repo&&s.repo!=="local"?`npx skills add ${s.repo} --skill ${s.name}`:"";
  const calloutCls=s.safety==="caution-keywords"?"warn":s.safety==="installed-local"?"ok":"";
  $("#dBody").innerHTML=`<div class="d-head"><span class="card-cat">${esc(catLabel(s.category))} · ${esc(s.repo==="local"?t().localTag:s.repo)}</span>
  <h3 id="dName">${esc(s.name)}</h3><p>${esc(s.description||"—")}</p></div>
  <div class="d-body">
  <div class="tags">${s.installed?`<span class="tag gold">${esc(t().installedTag)}</span>`:""}
  <span class="tag${s.safety==="caution-keywords"?" warn":""}">${esc(t().safety[s.safety]||s.safety)}</span>
  ${s.license&&s.license.toLowerCase()!==String(s.repo).toLowerCase()?`<span class="tag">${esc(s.license)}</span>`:""}</div>
  <table>
  <tr><th>${esc(t().dSource)}</th><td>${esc(src?src.label:s.source)}${s.repo!=="local"?` (${esc(s.repo)})`:""}</td></tr>
  <tr><th>${esc(t().dAuthor)}</th><td>${esc(s.author)}</td></tr>
  <tr><th>${esc(t().dLicense)}</th><td>${esc(s.license)}</td></tr>
  <tr><th>${esc(t().dCategory)}</th><td>${esc(catLabel(s.category))} (${esc(s.category)})</td></tr>
  <tr><th>${esc(t().dSafety)}</th><td>${esc(t().safety[s.safety]||s.safety)}${s.caution&&s.caution.length?" — "+esc(s.caution.join(", ")):""}</td></tr>
  <tr><th>${esc(t().dKind)}</th><td>${esc(t().kindLabels[s.kind||"skill"]||s.kind)}</td></tr>
  <tr><th>${esc(t().dPlatforms)}</th><td>${(s.platforms||[]).map(x=>esc(t().platformLabels[x]||x)).join("、")}</td></tr>
  <tr><th>${esc(t().dFormat)}</th><td>${esc(t().formatLabels[s.format]||s.format||"SKILL.md")}</td></tr>
  <tr><th>${esc(t().dCompat)}</th><td>${esc(t().compatLabels[s.compatibility||"unverified"])}${s.compat_note?" — "+esc(s.compat_note):""}</td></tr>
  <tr><th>${esc(t().dInstallHint)}</th><td>${esc(t().installHints[s.format||"skill-md"]||"")}</td></tr>
  <tr><th>${esc(t().dFirstSeen)}</th><td>${esc(s.first_seen||"")}</td></tr></table>
  ${s.kind==="mcp"?`<div class="safety-callout warn">${esc(t().mcpWarn)}</div>`:""}
  <div class="safety-callout ${calloutCls}">${esc(t().safetyNote)}</div>
  <div class="row"><button class="primary" id="dCopyPrompt">${esc(t().copyPrompt)}</button>
  ${npx?`<button id="dCopyNpx">${esc(t().copyNpx)}</button>`:""}
  ${s.url?`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.publicUrl?t().openRepo:t().openSource)}</a>`:""}
  <button id="dFav">${esc(favs.has(k)?t().favRemove:t().favAdd)}</button>
  <button id="dRead">${esc(t().readAloud)}</button></div></div>`;
  $("#dCopyPrompt").onclick=()=>copyText(t().installPrompt(s));
  const rb=$("#dRead");if(rb)rb.onclick=()=>{if(!("speechSynthesis" in window))return;
    if(speechSynthesis.speaking){speechSynthesis.cancel();rb.textContent=t().readAloud;return}
    const u=new SpeechSynthesisUtterance(s.name+". "+(s.description||""));
    u.lang=lang==="en"?"en":lang==="zh-Hans"?"zh-CN":"zh-HK";
    u.onend=()=>rb.textContent=t().readAloud;rb.textContent=t().stopRead;speechSynthesis.speak(u)};
  const nb=$("#dCopyNpx");if(nb)nb.onclick=()=>copyText(npx);
  $("#dFav").onclick=()=>{favs.has(k)?favs.delete(k):favs.add(k);store.set("favs",[...favs]);renderAll(false);openDetail(k)};
  const d=$("#detail");if(!d.open){d.showModal();d.scrollTop=0;$("#dClose").focus({preventScroll:true})}
}
function renderRoadmap(){
  $("#roadmapBody").innerHTML=t().roadmap.map(([v,d,st])=>
    `<div class="road-card"><span class="tag ${st===t().roadmap[0][2]?"gold":""}">${esc(st)}</span><h3>${esc(v)}</h3><p>${esc(d)}</p></div>`).join("");
}
function renderAll(refilter=true){
  applySettings();
  if(!DATA.meta)return;
  buildFilters();buildChips();renderRoadmap();renderStats();renderPicks();renderCats();renderSources();
  renderInstalled();renderLog();renderFavs();
  if(refilter)applyFilters();else{const keep=shown;shown=0;renderResults();while(shown<keep&&shown<filtered.length)renderResults()}
}
async function load(){
  $("#resultInfo").textContent=t().loading;
  try{
    const [d1,d2,h,pub]=await Promise.all([
      fetch("data/skills-1.json").then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}),
      fetch("data/skills-2.json").then(r=>r.ok?r.json():{skills:[]}).catch(()=>({skills:[]})),
      fetch("data/history.json").then(r=>r.ok?r.json():[]).catch(()=>[]),
      fetch("data/public-repos.json").then(r=>r.ok?r.json():null).catch(()=>null)]);
    // Public-repo links live in data/public-repos.json, maintained separately
    // from the daily scan (scan.py never writes it), so reruns keep the links.
    const d={meta:d1.meta,skills:[...(d1.skills||[]),...(d2.skills||[])]};
    const repos=(pub&&pub.repos)||{};
    for(const sk of d.skills){
      if(sk.source!=="local-installed")continue;
      const url=repos[sk.name.replace(/_/g,"-")];
      if(url){sk.publicUrl=url;sk.url=url;}
    }
    DATA=d;HISTORY=h;renderAll();
  }catch(e){$("#resultInfo").textContent=t().loadFail}
}
$$(".lang-btn").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;store.set("lang",lang);renderAll()});
$("#modeBtn").onclick=()=>{mode=mode==="general"?"advanced":"general";store.set("mode",mode);renderAll()};
$("#themeBtn").onclick=()=>{const cur=document.documentElement.dataset.theme;
  store.set("theme",cur==="dark"?"light":"dark");applySettings()};
["bigText","contrast","reduceMotion"].forEach(id=>$("#"+id).onchange=e=>{store.set(id,e.target.checked);applySettings()});
let debounce;
function syncSearch(from){
  const v=from.value;
  for(const id of ["heroQ","q","miniQ"]){const el=$("#"+id);if(el!==from)el.value=v}
  $$(".clear-btn").forEach(b=>{b.hidden=!$("#"+b.dataset.clear).value});
}
for(const id of ["heroQ","q","miniQ"]){
  $("#"+id).addEventListener("input",e=>{syncSearch(e.target);
    clearTimeout(debounce);debounce=setTimeout(applyFilters,180)});}
$$(".clear-btn").forEach(b=>b.onclick=()=>{const el=$("#"+b.dataset.clear);el.value="";syncSearch(el);applyFilters();el.focus()});
["fCat","fSource","fLicense","fSafety","fSort","fInstalled","fFav","fFormat","fCompat"].forEach(id=>$("#"+id).addEventListener("change",applyFilters));
$("#clearFilters").onclick=()=>{
  for(const id of ["heroQ","q","miniQ"])$("#"+id).value="";
  syncSearch($("#q"));
  for(const id of ["fCat","fSource","fLicense","fSafety","fInstalled","fFav","fFormat","fCompat"])$("#"+id).value="";
  platformFilter="";kindFilter="";buildChips();
  $("#fSort").value="name";applyFilters();};
$("#moreBtn").onclick=renderResults;
$("#heroSearch").addEventListener("submit",e=>{e.preventDefault();syncSearch($("#heroQ"));applyFilters();
  document.getElementById("catalog").scrollIntoView({behavior:"smooth"})});
$("#miniFilter").onclick=()=>document.getElementById("catalog").scrollIntoView({behavior:"smooth"});
$("#miniQ").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();applyFilters();
  document.getElementById("catalog").scrollIntoView({behavior:"smooth"})}});
$("#backTop").onclick=()=>window.scrollTo({top:0,behavior:document.documentElement.dataset.motion==="reduce"?"auto":"smooth"});
$("#dClose").onclick=()=>{if("speechSynthesis" in window)speechSynthesis.cancel();$("#detail").close()};
$("#detail").addEventListener("click",e=>{if(e.target.id==="detail")e.target.close()});
$("#detail").addEventListener("keydown",e=>{if(e.key==="Escape")e.target.close()});
/* 黏性迷你工具列＋導航高亮（手機捲過 hero 先出現，導航列收起唔遮內容） */
const miniBar=$("#miniBar"),siteHead=document.querySelector(".site-head");
function onScroll(){
  const hero=document.querySelector(".hero");
  const past=hero&&scrollY>hero.offsetTop+hero.offsetHeight-140;
  const show=!!past&&innerWidth<=900;
  document.body.dataset.scrolled=show?"1":"";
  miniBar.hidden=!show;
  if(show)miniBar.style.top=siteHead.getBoundingClientRect().height+"px";
  $("#backTop").hidden=scrollY<1200;
  const stickyH=siteHead.getBoundingClientRect().height+(show?miniBar.offsetHeight:0)+10;
  document.documentElement.style.setProperty("--sticky-h",stickyH+"px");
}
addEventListener("scroll",()=>requestAnimationFrame(onScroll),{passive:true});
addEventListener("resize",onScroll);
const navLinks=$$(".mainnav a");
const sectionObs=new IntersectionObserver(entries=>{
  for(const en of entries){if(en.isIntersecting){
    navLinks.forEach(a=>{const on=a.getAttribute("href")==="#"+en.target.id;
      a.classList.toggle("active",on);if(on)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")});
  }}},{rootMargin:"-30% 0px -60% 0px"});
["picks","catalog","categories","sources","installed","learn","log","fav","roadmap"].forEach(id=>{
  const el=document.getElementById(id);if(el)sectionObs.observe(el)});
$("#exportBtn").onclick=()=>{
  const list=DATA.skills.filter(s=>favs.has(keyOf(s))).map(s=>({name:s.name,source:s.source,repo:s.repo,license:s.license,url:s.url}));
  const blob=new Blob([JSON.stringify({exported_at:new Date().toISOString(),favorites:list},null,2)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="skillvault-favorites.json";a.click();
  URL.revokeObjectURL(a.href);toast(t().exported)};
applySettings();load();
if("serviceWorker" in navigator){
  navigator.serviceWorker.register("sw.js").then(reg=>{
    reg.addEventListener("updatefound",()=>{const w=reg.installing;
      w&&w.addEventListener("statechange",()=>{if(w.state==="installed"&&navigator.serviceWorker.controller){
        const el=$("#toast");el.textContent=t().updateReady;el.classList.add("show");
        el.onclick=()=>location.reload();setTimeout(()=>el.classList.remove("show"),8000)}})});}).catch(()=>{});
}
