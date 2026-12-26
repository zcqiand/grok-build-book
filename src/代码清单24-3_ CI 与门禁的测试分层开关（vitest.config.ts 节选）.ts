const sharedExclude = ["node_modules", "dist", ".next", "src/**/*.{test,spec}.{ts,tsx}"];
// 真库分层（家族约定 CI=编译性 / gate=真库，aspnetcore Category!=RealDb /
// springboot -DexcludedGroups=pg 的 vitest 等价物）：CI 设 VITEST_SKIP_PG=1
// 排除 *-pg.test.ts——CI 的 postgres service 只有空库（db.smoke 自建 schema
// 不受影响），真库行为由本机 gate 对 lab_test 验证。
// 注意 vitest 的 CLI --exclude 不过滤文件（list/run 实测均忽略），必须走 config。
// 2026-12-02：pgExclude 双项目同挂 + glob 扩 *.dom 变体——jsdom 侧也有真库测试
// （test-records-pg.dom.test.tsx，B1 Phase3 PG 自播面），此前 jsdom project 无
// pg 门，CI 空库必炸（PostgresError: relation "test_records" does not exist 实锤）。
const pgExclude =
  process.env.VITEST_SKIP_PG === "1"
    ? ["tests/api/*-pg.test.ts", "tests/api/*-pg.dom.test.tsx"]
    : [];