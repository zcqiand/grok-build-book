# 在 saas-identity-platform-nextjs 仓根执行；vitest 版本口径 = tag 内 package.json devDependencies（^2.1.0）。
# scripts.test = "vitest run"（无内建过滤），裸 npm test 是全量跑，不满足定向回归纪律——
# 必须显式列出四页对应的测试文件（路径限定），文件清单见 tests/integration/ 下 tag 内实存件。
npx vitest run \
  tests/integration/role-list.test.tsx \
  tests/integration/user-list.test.tsx \
  tests/integration/members-create-relink.test.ts \
  tests/integration/tenant-applications-list.test.tsx \
  tests/integration/app-menus-page.test.tsx