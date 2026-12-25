# Grok Build 从入门到项目实践 - 代码清单

## 关于本书

《Grok Build 从入门到项目实践》：全球首本 Grok Build（原 Cursor，2026-08 并入 xAI 后更名）单工具纵深实操书。以两个真实生产级业务仓（多租户 SaaS 身份平台、建筑工程实验室管理系统，均为 Next.js 形态）为案例宿主，从入门一路走到多智能体工程化与真实项目交付，附带全球独一份的 Cursor→Grok Build 迁移指南。AI 与智能体系列，面向有编程基础、想系统掌握 AI 编码智能体的开发者。

## 本书特点

- 单工具纵深路线：不做工具横评拼盘，一个 Grok Build 从入门走到多智能体工程化
- 案例双仓驱动：每章能力落进可运行仓，交付物可跑、可追溯冻结 tag
- 六类定制件逐类给样例：Rules/Skills/Plugins/Hooks/MCP/Subagents 全部落成可运行配置集
- 时效对冲工艺：易变信息一律「当期快照+官方源核对」口径，并给出读者自查方法

## 案例仓库

| 仓库名 | 说明 |
| :----- | :--- |
| [saas-identity-platform-nextjs](https://github.com/zcqiand/saas-identity-platform-nextjs) | 多租户 SaaS 身份平台（Next.js 形态），冻结 tag `v0.7.80-20261215` |
| [lab-management-system-nextjs](https://github.com/zcqiand/lab-management-system-nextjs) | 建筑工程实验室管理系统（Next.js 形态），冻结 tag `v0.3.100-20261215` |

> 两个案例仓库均为真实生产级业务系统，书中所有实验数据可在冻结 tag 下复现。

## 代码清单说明

本书所有代码清单均收录于本目录，对应书稿中「代码清单 N-M」标题块（`src/代码清单N-M_*`）；章级验证工程一律放 `lab/chNN/<工程名>/`——一章可含多个工程，各工程独立可运行、自带 .gitignore 排除构建产物。

### 运行环境

```bash
# 案例（任选其一，Node.js >= 20）
git clone https://github.com/zcqiand/saas-identity-platform-nextjs
git clone https://github.com/zcqiand/lab-management-system-nextjs

# 随书验证工程（Node.js >= 20）
npm install
npm run dev
```

### 目录结构

```
lab/
chNN/<工程名>/
src/
代码清单N-M_*
```

## 联系我们

- 代码仓问题反馈：https://github.com/zcqiand/grok-build-book/issues
- 邮箱：1282301776@qq.com
