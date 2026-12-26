---
name: commit-helper
description: 按团队提交规范生成中文提交说明。当用户要求提交代码、撰写 commit message 或汇总本次改动说明时使用。
---

# 提交说明生成（commit-helper）

按以下流程执行：

1. 查看当前改动，归纳本次改动的范围与目的。
2. 读取 references/commit-rules.md，取得提交说明规范。
3. 产出提交说明：一行主题，必要时附正文说明，逐条满足规范。
4. 产出后自检：对照规范 5 条逐项核对，有不符处先改再交付。
