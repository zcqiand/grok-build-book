# 先确认测试文件在位，避免对着不存在的路径跑出空结果
ls tests
# 范围限定：把目标文件路径交给 vitest run，只跑这一个文件而不扫全仓
npx vitest run tests/tasks.test.ts