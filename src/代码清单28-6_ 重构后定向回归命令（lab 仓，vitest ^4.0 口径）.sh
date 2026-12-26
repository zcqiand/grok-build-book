# 定向回归：只跑与 10 个绑定功能点相关的测试文件，禁裸跑全量（F31 口径）
npx vitest run \
  tests/features/flow-pipeline/FlowStagePage.dom.test.tsx \
  tests/features/reports/reportStagePages.dom.test.tsx \
  tests/features/receipts/ReceiptDetailPageFn.dom.test.tsx \
  tests/features/receipts/ReceiptDetailPage.dom.test.tsx \
  tests/features/receipts/detailLabels.dom.test.ts \
  tests/features/data-entry/pdfPreviewModal.dom.test.tsx \
  tests/features/data-entry/reportTemplateUrl.test.ts \
  tests/features/data-entry/sampleNameComposition.test.ts \
  tests/features/data-entry/templateParamSources.test.ts