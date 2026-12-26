# Grok Build 从入门到项目实践 - 代码清单

[English](README.md) | [日本語](README.ja.md) | 简体中文 | [繁體中文](README.zh-TW.md) | [Deutsch](README.de.md) | [Español](README.es.md)

## 关于本书

Grok Build 是原 Cursor 更名而来的 AI 编码智能体：2026 年 6 月 xAI 收购 Anysphere（Reuters 报道），2026 年 8 月 11 日 Cursor 官方更名 Grok Build（grok.com 公告），Agents Window 桌面端与 grok CLI 双形态、Plan Mode 与五种 Agent 模式、六类定制件（Rules/Skills/Plugins/Hooks/MCP/Subagents）、多智能体与 headless CI 等能力面整体并入 xAI 模型栈（grok-code-fast-1 编码模型 + Grok 4 系列）。本书对功能与定价的描述均采用「当期快照+官方源核对」口径（本仓基线为截至 2026-12 快照），换牌期的工具在漂移，书里同时教读者自己核对官方源的方法。

本书面向有编程基础、想系统掌握 AI 编码智能体的开发者：Cursor 存量用户（换牌后需要迁移路径与新能力地图）、用过 Copilot/Claude Code 等工具想纵深一款的工程师、想把 Grok Build 引入团队工作流的技术负责人。不从零教编程，假设读者熟悉命令行与 Git 的基本操作。

全书 5 卷 32 章，以两个真实生产级业务仓（多租户 SaaS 身份平台、建筑工程实验室管理系统，均为 Next.js 形态、冻结 tag 的可运行仓）为案例宿主，从卷一认知与选型、卷二核心工作流、卷三定制与扩展，走到卷四多智能体与工程化，卷五用四个实战项目收束：saas 仓功能全链交付、lab 仓存量重构、双仓测试修 bug、Cursor 项目迁移。换牌后新品牌词下的图书供给为零（2026-12 选题期多渠道实抓口径），存量 Cursor 书系因更名整体错牌——本书在这个窗口期提供一本能跟着跑完全程的成体系教程，并以第 30 章的迁移检查清单承接存量用户的配置、规则与团队习惯。

## 本书特点

- **真实项目驱动**：每章有明确交付物，能力落进案例双仓或随书仓的可运行工程——第 14 章交付可复用的 rules 文件集，第 24 章交付 CI 流水线配置与实跑记录，第 30 章交付迁移检查清单。「跟着书跑得通」是全书唯一验收标准。
- **单工具纵深路线**：不做工具横评拼盘，一个 Grok Build 从入门一路走到多智能体工程化与真实项目交付；与 Cursor/Claude Code 的选型对比只作决策地图（第 5 章），不作全书骨架。
- **换牌血统如实入书**：收购与更名的实锤时间线逐条给出来源（2026-06 收购见 Reuters，2026-08-11 更名见官方公告），Grok Build 与 Cursor 的同源关系、与 Claude Code 的差异在第 1、5 章讲清。
- **六类定制件逐类给样例**：Rules/Skills/Plugins/Hooks/MCP/Subagents 以案例仓为宿主逐类落成可运行配置样例，并配套 Find Issues 逐行审查形成质量闭环。
- **迁移线**：第 30 章用案例双仓做完整的 Cursor→Grok Build 迁移实操，交付配置、规则、习惯三项对照清单；换牌后此类迁移指南此前无同类供给。
- **时效对冲工艺**：定价、模型名、功能边界等易变信息一律「当期快照+官方源核对」口径写入并标注快照日期，第 32 章把快照留档、官方源核对、版本适配整理成一套可执行的知识更新机制。

## 案例仓库

本书随书主仓收录各章代码摘录与章级实操工程（lab/chNN 目录，各工程独立可运行）；完整业务项目在案例双仓，书内引用挂冻结 tag，可复现、可 fork。

| 仓库 | 说明 |
| :--------- | :------------- |
| zcqiand/grok-build-book | 本书随书仓：章节代码摘录按章归档，lab/chNN 章级实操工程与六类定制件样例，含勘误 |
| zcqiand/saas-identity-platform-nextjs | 多租户 SaaS 身份平台（Next.js）：卷二 Agent 模式首登场，卷三 rules 文件集宿主，卷五实战一全链交付（书内引用挂 tag v0.7.80-20261215） |
| zcqiand/lab-management-system-nextjs | 建筑工程实验室管理系统（Next.js）：卷二 Worktrees 首登场，卷四 headless CI 实跑对象，卷五实战二存量重构（书内引用挂 tag v0.3.100-20261215） |

## 代码清单说明

本书所有代码清单均收录于本目录，对应书稿中「代码清单 N-M」标题块。

### 运行环境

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

### 目录结构

```
src/
├── 代码清单2-* … 代码清单32-*   # 第 2-32 章，共 109 个清单文件（命名「代码清单N-M_ 描述.扩展名」）
└── extracted_code_manifest.json   # 全部清单索引（title/lang/chapter_file/line/extracted_file/source）
```


## 配套资源

- 配书代码仓：https://github.com/zcqiand/grok-build-book
- 案例仓：https://github.com/zcqiand/saas-identity-platform-nextjs 、https://github.com/zcqiand/lab-management-system-nextjs
- 勘误与问题反馈：https://github.com/zcqiand/grok-build-book/issues
- 电子邮件：1282301776@qq.com