// /api/v1/oauth/authorize — @impl M04.F03.I01
//
// TypeSpec: AuthorizeCodeRequest { clientId, redirectUri, responseType: "code", scope?, state }

// ……（第 4 至 32 行省略：语义注释与导入）

const AuthorizeCodeRequest = z.object({
  // 5.59 A-1/B-1：删超契约 max 贴契约（AuthorizeCodeRequest.clientId 无约束；min1 保底）
  clientId: z.string().min(1),
  redirectUri: z.string().min(1).max(2048),
  responseType: z.string().min(1).max(64),
  // 5.59 B-1：删超契约 max 贴契约（scope?/state 无约束；min1 保底）
  scope: z.string().min(1),
  state: z.string().min(1),
});

// ……（第 42 至 137 行省略：辅助函数与 POST 主体校验段）

  const code = generateAuthCode();
  const ttl = Number(process.env.OAUTH_CODE_TTL) || 600; // 秒；aspnetcore 同款 10min