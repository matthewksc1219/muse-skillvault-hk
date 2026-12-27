# 智能體寶庫 AgentVault HK

版本 v1.4.0（2026-12-27 改名智能體寶庫 AgentVault HK，技能寶庫 SkillVault 保留做站內 Skills 專區；跨平台 Skills＋MCP＋Cursor Rules＋Copilot Instructions，平台篩選＋相容標示，吉祥物「小智庫」入站，移動端底部導航；新名未正式查冊，GitHub 倉庫 slug 暫保留 muse-skillvault-hk 以免 Pages 舊連結失效。v1.3.1 已裝 Skills 加公開 GitHub 連結＋總索引入口，共 51 個公開 Skill；v1.3.0 2026-12-24 品牌定案：A Logo「書庫拱門＋技能星」＋乙用色「明亮青綠＋琥珀」；v1.2 移動端使用感升級、v1.1 專業設計「專業技能圖書館」編輯風）

## 品牌

- Logo：書庫拱門（寶庫／圖書館）＋三本書脊（技能目錄）＋技能星（精選），源檔 `icons/icon.svg`，PNG 16／32／180／192／512 同 OG 分享圖 `icons/og.png` 同步生成
- 用色（乙）：主色明亮青綠 `#0D5C4D`、主掣 `#0B6E5D` 白字、琥珀 `#F2B33D` 克制點綴、底 `#F6F8F3`、墨色 `#14231F`；深色模式深青綠對應色，對比度達 WCAG AA

AI Agent 綜合目錄網站（第一階段）：跨平台 Agent Skills、MCP 工具、Cursor Rules、Copilot Instructions，每日掃描多個公開來源，整理成可搜尋、可按平台／格式／相容程度篩選嘅目錄。路線圖：v1.5 Agent 工具目錄（「適合工作」標籤）、v1.6 模型專區＋工作對照表＋免費模型申請教學（籌備中）。
繁體中文（香港）／簡體中文／英文三語介面，一般＋進階雙模式，大字體／高對比／深色模式。

**免費、冇廣告、開源（MIT），任何人可用。** 非任何 AI 平台官方產品；各商標屬其持有者。

## 功能

- 首頁真實統計（總數／不重複名稱／來源／分類／已裝／今日新增）同最後掃描時間
- 按用途精選（影片、SEN／教育、網站開發、新聞媒體、保安、考試、日常助理）
- 三軸分類：適用平台（通用／Muse／Claude／Codex／Cursor／Copilot／Gemini／Windsurf／OpenCode 等）× 格式（SKILL.md／MCP Server／Cursor Rules／Copilot Instructions）× 用途分類；每卡相容程度誠實分級（原生／通用相容／需要轉換／未核實）
- 搜尋＋篩選（類型／平台 chips、分類／來源／格式／相容／授權／安全標示／已裝／收藏）＋排序，分頁載入唔塞爆手機
- 詳情：一撳複製「貼俾 Muse 嘅安裝指示」（含先安全檢查）同 `npx skills` 指令
- 「我哋已裝」本地自訂技能對照（已公開嘅附 GitHub 倉庫連結）、分類瀏覽、來源瀏覽（授權／掃描狀態）
- 公開 Skills 總索引入口：https://github.com/matthewksc1219/muse-skills-index
- 教學（咩係 Skill、兩條安裝路、安全檢查清單、點寫自己 Skill）、每日掃描日誌、產品比較、FAQ
- 收藏只存用戶裝置，可匯出 JSON；PWA 離線睇已載入目錄（首次開啟需要網絡）
- 安全標示分級：已裝本地版／來源策展／來源標示已掃描／需留意關鍵字／未逐個深查
  （metadata 層面提示，唔等於深度安全審核）

## 每日掃描

`python3 scripts/scan.py`（每日約 07:45 HKT 由排程執行）：

- 來源登記喺 `scripts/sources.json`：aicodedecode/awesome-muse-skills（原創＋精選引入兩個 JSON）、
  anthropics/skills、vercel-labs/agent-skills、openai/skills、microsoft/skills、
  google-gemini/gemini-skills、huggingface/skills、davila7/claude-code-templates、harshsinghmp/skills、
  VoltAgent/awesome-agent-skills（README 清單）、github/awesome-copilot（SKILL.md＋.instructions.md）、
  PatrickJS/awesome-cursorrules（.mdc）、官方 MCP Registry（最近發布首 500，registry 總量數千，標明上限）、
  modelcontextprotocol/servers 官方參考 MCP servers，加本地 `~/workspace/custom-skills/` 已裝清單
- 只讀 metadata 同 frontmatter；**唔下載或執行第三方腳本，唔自動安裝任何技能，唔連接任何 MCP server**
- 安全使用清單（三語）喺教學區：Skill 安裝前檢查、MCP 最小權限、Key 只存自己裝置、提示注入、私人資料、輸出核實、版權、免費額度陷阱
- 來源失敗／rate limit 會記錄並跳過該來源，唔扮成功；輸出 `data/skills.json`、`data/meta.json`、`data/history.json`（真實 diff）

技能原名同簡介保留原文（多數英文）；引入技能各自保留原授權，逐項標示來源同授權。

## 公開 Skills 連結（mapping 機制）

已公開 GitHub 嘅本地 Skills 連結登記喺 `data/public-repos.json`，同每日掃描數據分開維護：
掃描器 `scripts/scan.py` 只寫 `data/skills.json`、`data/meta.json`、`data/history.json`，
永遠唔會覆寫 mapping 檔，所以掃描重跑唔會洗走連結。網站載入時按正規化名稱
（底線轉連字號，例如 `fact_check_workflow` → `fact-check-workflow`）只配對
`local-installed` 卡，唔會加錯去同名嘅第三方技能。

之後每有新 Skill 公開（倉庫名 `muse-skill-<name>`）：喺 `data/public-repos.json`
嘅 `repos` 加一行 `"<name>": "https://github.com/matthewksc1219/muse-skill-<name>"`，
同步更新總索引倉庫，再推送本站即可，唔使改程式碼。

## 本地運行

```bash
python3 -m http.server 8000
# 開 http://localhost:8000
```

## 授權

本站程式以 MIT 授權釋出，見 `LICENSE`。目錄內技能各自保留原授權。
