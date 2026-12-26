  const selectedAppId = selectedAppCode; // 后续 menusQ/mutation 统一用 slug（后端已兼容 Guid↔code）

  const menusQ = useClientMenusListSysMenus(selectedAppId);
  const createMut = useClientMenusCreateSysMenu();
  const updateMut = useClientMenusUpdateSysMenu();
  const deleteMut = useClientMenusDeleteSysMenu();
  const moveMut = useClientMenusMoveSysMenu();

  const [createOpen, setCreateOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<SysMenu | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<SysMenu | null>(null);
  const [moveTarget, setMoveTarget] = useState<SysMenu | null>(null);

  const menuTree = useMemo(
    () => buildMenuTree((menusQ.data?.data ?? []) as unknown as SysMenu[]),
    [menusQ.data],
  );
  // 父菜单下拉用：展开所有节点的扁平视图（无视 expand/collapse 状态）
  const rowsForSelect = useMemo(() => flattenVisibleForSelect(menuTree), [menuTree]);

  /* …（中略：onCreate / onUpdate 两个提交段，源文件 164-187 / 189-209 行，已在第 21 章清单 21-4 摘录；
     confirmDelete 提交段在下方 onMove 之后，源文件 229-239 行）… */

  async function onMove(values: Record<string, unknown>) {
    if (!moveTarget) return;
    const parentId =
      values.parentId && values.parentId !== "" ? String(values.parentId) : undefined;
    try {
      await moveMut.mutateAsync({
        clientId: selectedAppId,
        menuId: moveTarget.id,
        data: { parentId },
      });
      setMoveTarget(null);
      menusQ.refetch();
      toast.success("父级已切换");
    } catch (err) {
      toast.error(`移动失败：${toApiError(err).message}`);
    }
  }