# 测试栈为 vitest ^4.0.0（冻结 tag package.json 实查）；路径参数把范围限定到
# 本章对应测试文件，禁止去掉路径参数裸跑全树
npx vitest run tests/api/menus-route.dom.test.tsx
npx vitest run tests/api/contracts.crud.dom.test.tsx
npx vitest run tests/features/receipts/receiptFormObjectLink.dom.test.tsx tests/features/receipts/receiptFormParamFilter.dom.test.tsx tests/features/receipts/receiptListAnchors.dom.test.tsx tests/features/receipts/receiptStore.dom.test.ts
npx vitest run tests/features/task-assignment/TaskAssignmentCancel.dom.test.tsx