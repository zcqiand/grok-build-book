  // 4. refreshToken（refresh-token 链批终审 Critical 修复）：用 lab 自家
  //    LabJwtSigner 重签 RT（saas 真 RT 内嵌 saas_refresh_token claim，与
  //    login/refresh 路由同语义）——此前透传 saas 原始不透明 RT，前端存
  //    lab.refreshToken 后 /api/auth/refresh 的 verify(rt, "refresh") 验签闸
  //    结构性拒绝（非 lab JWT → 401）→ 双键清空 → 强制重登，SSO 用户刷新链
  //    永不生效。saas 未发 RT 时省略键（契约 LoginResponse.refreshToken 可选，
  //    login 路由先例；绝不回空串）。
  const labCfg = readLabConfig();
  const signer = new LabJwtSigner(
    labCfg.jwt.secret,
    labCfg.jwt.issuer,
    labCfg.jwt.ttlSeconds,
    labCfg.jwt.refreshTtlSeconds,
  );

  // 2026-12-05 三缺陷批①：token 改铸 lab 自签 JWT——此前透传 saas 原始
  // accessToken（iss=saas-identity-platform，lab 验签不认）→ SSO 会话全 API 401，
  // 仅靠 react 前端 refresh 自愈掩盖。tenant_id 推导：授权租户（SAAS_TENANT_ID）
  // 经 admin/tenants 映射成 tenant_key（与 tenants 快照同源映射），membership
  // 内校验；miss 落快照首租户；membership 空 → 无 claim 铸 token（下游 403
  // ADR-0019 语义诚实失败，禁 demo 字面量兜底）。