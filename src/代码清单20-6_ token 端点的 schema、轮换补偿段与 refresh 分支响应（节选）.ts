const TokenRequest = z.object({
  grantType: z.enum(["authorization_code", "refresh_token"]),
  // 5.59 B-1：删超契约 max 贴契约（TokenRequest.code?/refreshToken?/clientId/redirectUri? 均无约束；min1 保底）
  // R1 双轨残差（authorize @maxLength(500) vs token 无）按 5.59 人裁不扩修，仅记账。
  code: z.string().min(1).optional(),
  refreshToken: z.string().min(1).optional(),
  clientId: z.string().min(1),
  clientSecret: z.string().optional(),
  redirectUri: z.string().min(1).optional(),
});

// ……（第 44 至 157 行省略：POST 主体、clientId 查询与 authorization_code 分支）

  // 5.123② 轮换段原子化（内存 store 补偿回滚）：signToken 签发段故障即恢复旧 rt、
  // 同一 refresh 可重试；修前 rotate 先删旧行，signToken 抛错留「旧废新未落」半态
  let accessToken: string;
  try {
    accessToken = await signToken({
      sub: entry.userId,
      tenant_id: entry.tenantId,
      scope: entry.scope,
    });
  } catch {
    oauthStore.putRefresh(body.refreshToken, entry);
    return NextResponse.json(
      { code: "SERVER_ERROR", message: "token signing failed" },
      { status: 500 },
    );
  }
  const newRefresh = generateRefreshToken(entry.userId);
  oauthStore.putRefresh(newRefresh, entry);

  return NextResponse.json({
    accessToken,
    refreshToken: newRefresh,
    tokenType: "Bearer",
    expiresIn: 3600,
    scope: entry.scope,
    // T11(2026-09-16) SSOT TokenResponse 必填三件回显（三方共库 UUID 逐字相等）。
    userId: entry.userId,
    clientId: entry.clientId,
    tenantId: entry.tenantId,
  });
}