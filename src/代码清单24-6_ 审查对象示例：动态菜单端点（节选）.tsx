// @entry M01.F04.I01 — 动态菜单下发（GET /api/auth/menus）
// GET /api/auth/menus -> 菜单树（ADR-0009：saas 快照缓存 -> miss 503）

export async function GET(request: Request) {
  const sub = subFromBearer(request.headers.get("authorization"));
  if (sub === null) {
    // ADR-0019：无 Bearer = 401，不再 fallback "USER-A" 走 demo 路径。
    return NextResponse.json(
      { code: "UNAUTHORIZED", message: "Bearer token required (ADR-0019)" },
      { status: 401 },
    );
  }