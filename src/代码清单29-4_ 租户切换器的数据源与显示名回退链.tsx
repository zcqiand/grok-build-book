  const membershipsQ = useQuery({
    queryKey: ["meListMyTenants"],
    queryFn: async () => (await meListMyTenants({ clientId: "" })).data,
  });
  const tenantsQ = useQuery({
    queryKey: ["adminTenantsListTenants"],
    queryFn: async () => (await adminTenantsListTenants()).data.items,
  });

  const memberships = membershipsQ.data ?? [];
  const nameById = new Map((tenantsQ.data ?? []).map((t) => [t.id, t.name]));

  const current = memberships.find((m) => m.tenantId === currentTenantId);

// ……（第 46 至 89 行省略：切换函数与下拉触发按钮）

              <Building2 className="h-4 w-4 mr-2 text-slate-500" />
              {/* 2026-11-04 人工测试反馈：下拉项只显示名称，不显示代码 */}
              <span className="font-medium" data-testid="tenant-option-name">
                {nameById.get(m.tenantId) ?? m.tenantId.slice(0, 8)}
              </span>
            </DropdownMenuItem>