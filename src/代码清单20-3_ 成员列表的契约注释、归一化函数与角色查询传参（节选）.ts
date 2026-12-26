// ADR-0029 待裁决：shared tsp 把 members list 200 定义为嵌套 TenantMemberView
// {member,user,roles}，但 4 后端 + msw + contract-test（M96.F02.I10 仲裁）实际
// 契约是扁平 User（id/tenantId/username/email/status/roleIds/createdAt/updatedAt）。
// 页面按仲裁现实（扁平）读；shared 改判后此处随 gen-shared 一起调整。

// ……（第 30 至 38 行省略：MemberUserRow 接口声明）

/** ADR-0029 双形态兼容：嵌套 TenantMemberView（aspnetcore）/扁平 User（msw/nextjs）统一归一化 */
function normalizeMemberRow(raw: unknown): MemberUserRow {
  const r = raw as Record<string, unknown>;
  if (r.member && r.user) {
    const member = r.member as { id: string; tenantId: string; status: MemberUserRow["status"] };
    const user = r.user as {
      id: string;
      username: string;
      email: string;
      status?: MemberUserRow["status"];
    };
    return {
      id: user.id ?? member.id,
      tenantId: member.tenantId as string,
      username: user.username,
      email: user.email,
      status: (member.status ?? user.status) as MemberUserRow["status"],
      roleIds: (r.roles as string[] | undefined) ?? [],
    };
  }
  return r as unknown as MemberUserRow;
}

// ……（第 61 至 125 行省略：导入、表单定义与组件状态声明）

  const usersQ = useTenantMembersListTenantUsers(tenantId);
  const rolesQ = useTenantRolesListSysRoles(tenantId, { clientId: "" } as never);