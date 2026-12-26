# 三步均在案例仓 saas-identity-platform-nextjs 仓根执行；
# vitest 版本口径 = tag 内 package.json devDependencies（^2.1.0）。
# scripts.test = "vitest run"（无内建过滤），裸 npm test 是全量跑，
# 定向回归必须显式列出菜单模块相关的测试文件（路径限定）。
npm run gen:shared
npm run typecheck
npx vitest run \
  tests/integration/app-menus-page.test.tsx \
  tests/integration/role-menu-grant.test.tsx \
  tests/integration/role-menus-set.test.ts