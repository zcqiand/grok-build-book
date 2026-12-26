    const currentTenantId = claims.tenant_id ?? memberships[0]?.tenantId ?? undefined;

    // roleIds 真值链：tenant_member_role ⨝ sys_role（roleIds 挂 tenant_member.id，
    // sys_role 按 tenant 分域 —— 按租户分组批量查，防 N+1）
    const byTenant = new Map<string, string[]>();
    for (const m of memberships) {
      const ids = byTenant.get(m.tenantId) ?? [];
      ids.push(m.id);
      byTenant.set(m.tenantId, ids);
    }
    const roleMapByTenant = new Map<string, Map<string, string[]>>();
    for (const [tid, memberIds] of byTenant) {
      roleMapByTenant.set(tid, await getMemberRoleIdsBatch(memberIds, tid));
    }

// ……（第 75 至 88 行省略：响应体组装）

  } catch (e) {
    const guardResp = tenantGuardErrorToNextResponse(e);
    if (guardResp) return guardResp;
    throw e;
  }