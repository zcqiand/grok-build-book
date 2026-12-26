/** 测试辅助：用给定的 claims 签 HS256 token（单元测试用）。
 * 注意：tenant_id 可省略（用于「缺少 tenant_id claim」错误测试）；省略时 payload 中无 tenant_id 字段。 */
export async function signTestToken(claims: Record<string, unknown>): Promise<string> {
  // ADR-0019：删 "test-user" 字面 fallback。sub 是 OAuth 核心身份字段,缺即 throw。
  if (!claims.sub || typeof claims.sub !== "string") {
    throw new Error("signTestToken: sub is required (ADR-0019 禁字面默认值)");
  }
  const sub = String(claims.sub);
  const key = readSigningKey();
  const now = Math.floor(Date.now() / 1000);
  const payload: Record<string, unknown> = { sub };
  if (claims.tenant_id !== undefined) payload.tenant_id = String(claims.tenant_id);
  if (claims.scope) payload.scope = String(claims.scope);
  if (claims.email) payload.email = String(claims.email);
  return await new (await import("jose")).SignJWT(payload)
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuer(readIssuer())
    .setAudience(readAudience())
    .setSubject(sub)
    .setIssuedAt(now)
    .setExpirationTime(now + readTtlSeconds())
    .sign(key);
}