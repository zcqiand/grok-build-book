# Grok Build 從入門到專案實踐 - 程式碼清單

[English](README.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md) | 繁體中文 | [Deutsch](README.de.md) | [Español](README.es.md)

## 關於本書

Grok Build 是原 Cursor 更名而來的 AI 編碼智慧體：2026 年 6 月 xAI 收購 Anysphere（Reuters 報道），2026 年 8 月 11 日 Cursor 官方更名 Grok Build（grok.com 公告），Agents Window 桌面端與 grok CLI 雙形態、Plan Mode 與五種 Agent 模式、六類定製件（Rules/Skills/Plugins/Hooks/MCP/Subagents）、多智慧體與 headless CI 等能力面整體併入 xAI 模型棧（grok-code-fast-1 編碼模型 + Grok 4 系列）。本書對功能與定價的描述均採用「當期快照+官方源核對」口徑（本倉基線為截至 2026-12 快照），換牌期的工具在漂移，書裡同時教讀者自己核對官方源的方法。

本書面向有程式設計基礎、想系統掌握 AI 編碼智慧體的開發者：Cursor 存量使用者（換牌後需要遷移路徑與新能力地圖）、用過 Copilot/Claude Code 等工具想縱深一款的工程師、想把 Grok Build 引入團隊工作流的技術負責人。不從零教程式設計，假設讀者熟悉指令列與 Git 的基本操作。

全書 5 卷 32 章，以兩個真實生產級業務倉（多租戶 SaaS 身份平臺、建築工程實驗室管理系統，均為 Next.js 形態、凍結 tag 的可執行倉）為案例宿主，從卷一認知與選型、卷二核心工作流、卷三定製與擴充套件，走到卷四多智慧體與工程化，卷五用四個實戰專案收束：saas 倉功能全鏈交付、lab 倉存量重構、雙倉測試修 bug、Cursor 專案遷移。換牌後新品牌詞下的圖書供給為零（2026-12 選題期多渠道實抓口徑），存量 Cursor 書系因更名整體錯牌——本書在這個視窗期提供一本能跟著跑完全程的成體系教程，並以第 30 章的遷移檢查清單承接存量使用者的設定、規則與團隊習慣。

## 本書特點

- **真實專案驅動**：每章有明確交付物，能力落進案例雙倉或隨書倉的可執行工程——第 14 章交付可複用的 rules 檔案集，第 24 章交付 CI 流水線設定與實跑記錄，第 30 章交付遷移檢查清單。「跟著書跑得通」是全書唯一驗收標準。
- **單工具縱深路線**：不做工具橫評拼盤，一個 Grok Build 從入門一路走到多智慧體工程化與真實專案交付；與 Cursor/Claude Code 的選型對比只作決策地圖（第 5 章），不作全書骨架。
- **換牌血統如實入書**：收購與更名的實錘時間線逐條給出來源（2026-06 收購見 Reuters，2026-08-11 更名見官方公告），Grok Build 與 Cursor 的同源關係、與 Claude Code 的差異在第 1、5 章講清。
- **六類定製件逐類給樣例**：Rules/Skills/Plugins/Hooks/MCP/Subagents 以案例倉為宿主逐類落成可執行設定樣例，並配套 Find Issues 逐行審查形成質量閉環。
- **遷移線**：第 30 章用案例雙倉做完整的 Cursor→Grok Build 遷移實操，交付設定、規則、習慣三項對照清單；換牌後此類遷移指南此前無同類供給。
- **時效對沖工藝**：定價、模型名、功能邊界等易變資訊一律「當期快照+官方源核對」口徑寫入並標註快照日期，第 32 章把快照留檔、官方源核對、版本適配整理成一套可執行的知識更新機制。

## 案例倉庫

本書隨書主倉收錄各章程式碼摘錄與章級實操工程（lab/chNN 目錄，各工程獨立可執行）；完整業務專案在案例雙倉，書內引用掛凍結 tag，可復現、可 fork。

| 倉庫 | 說明 |
| :--------- | :------------- |
| zcqiand/grok-build-book | 本書隨書倉：章節程式碼摘錄按章歸檔，lab/chNN 章級實操工程與六類定製件樣例，含勘誤 |
| zcqiand/saas-identity-platform-nextjs | 多租戶 SaaS 身份平臺（Next.js）：卷二 Agent 模式首登場，卷三 rules 檔案集宿主，卷五實戰一全鏈交付（書內引用掛 tag v0.7.80-20261215） |
| zcqiand/lab-management-system-nextjs | 建築工程實驗室管理系統（Next.js）：卷二 Worktrees 首登場，卷四 headless CI 實跑物件，卷五實戰二存量重構（書內引用掛 tag v0.3.100-20261215） |

## 程式碼清單說明

本書所有程式碼清單均收錄於本目錄，對應書稿中「程式碼清單 N-M」標題塊。

### 執行環境

```bash
案例双仓共享同一套核心栈（版本实查自两仓冻结 tag 的 package.json，npm 语义范围为仓内声明值，实际锁定以 tag 提交时的 lockfile 为准）：

| 组件 | 版本（两仓一致） |
|------|------|
| Next.js | ^15.1.0 |
| React / React DOM | ^19.0.0 |
| TypeScript | ^5.7.0 |
| Drizzle ORM / Kit | ^0.36.4 / ^0.28.1 |
| ESLint / Prettier | ^9.16+ / ^3.4.0 |

- **双仓版本差异**：Vitest 大版本不同（saas 仓 ^2.1.0，lab 仓 ^4.0.0），Tailwind CSS（^4.3.3 vs ^4.0.0）与 orval（^7.5.0 vs ^7.21.0）亦不同——涉测试命令、样式配置与生成链的示例，以宿主仓 tag 内实际值为准，正文按宿主仓分别注明。
- **Grok Build 工具本体**：双形态为 Agents Window 桌面端与 grok CLI，模型为 grok-code-fast-1 与 Grok 4 系列（截至 2026-12 快照）；工具处于换牌后快速迭代期，版本号与功能面以写作时官方文档快照为准，本书不杜撰具体版本号，并给读者自查方法。
- **clone 与运行**：案例仓 clone 后 checkout 书内引用的冻结 tag，再按标准流程启动：

git clone https://github.com/zcqiand/saas-identity-platform-nextjs
cd saas-identity-platform-nextjs
git checkout v0.7.80-20261215
npm install
npm run dev        # saas 仓：next dev -p 5101
npm run test       # vitest run；lab 仓 dev/start 端口为 5201
```

### 目錄結構

```
src/
├── 代码清单2-* … 代码清单32-*   # 第 2-32 章，共 109 个清单文件（命名「代码清单N-M_ 描述.扩展名」）
└── extracted_code_manifest.json   # 全部清单索引（title/lang/chapter_file/line/extracted_file/source）
```


## 配套資源

- 配書程式碼倉：https://github.com/zcqiand/grok-build-book
- 案例倉：https://github.com/zcqiand/saas-identity-platform-nextjs 、https://github.com/zcqiand/lab-management-system-nextjs
- 勘誤與問題反饋：https://github.com/zcqiand/grok-build-book/issues
- 電子郵件：1282301776@qq.com