// 设计草案：将 FlowStagePage.tsx（576 行）按职责拆为 4 个内部模块，
// 对外导出与 props 契约不变（FlowStagePage 名称、全部 props 签名保持原样）。
//
// flow-pipeline/
//   FlowStagePage.tsx        ← 保留原路径与导出，内部改为组合
//   stage-table.tsx          ← 列表表格与分页（消费 dataFn 数据）
//   stage-filter.tsx         ← 筛选区（消费 filterDataFn）
//   stage-row-actions.tsx    ← 行级按钮（查看详情 viewDataFn / 提交 actionDataFn）
//   stage-flow-actions.tsx   ← 批量/行级提交退回流转操作（runFlow，调 ACT_BY_STAGE[stage]）
//
// 约束：
// 1. 不改任何 @entry / @impl 注释锚与 data-fn 属性；
// 2. 不改 FlowStagePage 的 props 契约（4 张薄壳页零改动）；
// 3. 不改 flow-stages.ts；
// 4. 测试文件不搬移不重命名，保留原有断言文本。