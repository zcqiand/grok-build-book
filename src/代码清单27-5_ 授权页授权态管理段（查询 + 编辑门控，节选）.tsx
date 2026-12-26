  const menusQ = useQuery({
    queryKey: ["roleMenuGrantMenus", tenantId, roleId, selectedApp.id],
    queryFn: async () => (await clientMenusListSysMenus(selectedApp.id)).data,
    enabled: !!tenantId && !!roleId && !!selectedApp.id,
  });
  const grantQ = useTenantRoleMenusListSysRoleMenus(tenantId, roleId, { clientId: "" } as never);
  const saveMut = useTenantRoleMenusSetSysRoleMenus();

  const [granted, setGranted] = useState<Set<string>>(new Set());
  // 用户已编辑（勾选/清空）即停覆盖式初始化——grant 数据（重）到达不冲掉编辑
  // （2026-12-06 人裁 bug 修复，react 仓镜像同批；CI run 47539099788 超时例=
  // 本缺陷时序形态：清空发生在 grant 在途，响应落地后 effect 无条件覆盖回授权集）
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (dirty) return;
    const ids = grantQ.data?.data?.menuIds ?? [];
    // 内容不变时保持旧引用（hook 桩每渲染给新 data 引用，直接 new Set 会引发
    // setGranted → 重渲染 → effect 再跑 的无限循环，jsdom 下堆爆）
    setGranted((prev) =>
      prev.size === ids.length && ids.every((id) => prev.has(id)) ? prev : new Set(ids),
    );
  }, [grantQ.data, dirty]);