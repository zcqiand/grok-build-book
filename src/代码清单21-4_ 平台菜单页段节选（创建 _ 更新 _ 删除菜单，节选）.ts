  async function onCreate(values: Record<string, unknown>) {
    const parentId =
      values.parentId && values.parentId !== "" ? String(values.parentId) : undefined;
    try {
      await createMut.mutateAsync({
        clientId: selectedAppId,
        data: {
          clientId: selectedAppId,
          code: String(values.code ?? "").trim(),
          name: String(values.name ?? "").trim(),
          path: (values.path as string) || undefined,
          type: values.type as "directory" | "menu" | "button",
          parentId,
          sortOrder: Number(values.sortOrder ?? 0),
          status: Number(values.status ?? 1),
        } as unknown as CreateSysMenuRequest,
      });
      setCreateOpen(false);
      menusQ.refetch();
      toast.success("菜单已创建");
    } catch (err) {
      toast.error(`创建失败：${toApiError(err).message}`);
    }
  }

  async function onUpdate(values: Record<string, unknown>) {
    if (!editTarget) return;
    try {
      await updateMut.mutateAsync({
        clientId: selectedAppId,
        menuId: editTarget.id,
        data: {
          name: values.name as string,
          path: (values.path as string) || undefined,
          type: values.type as "directory" | "menu" | "button",
          sortOrder: Number(values.sortOrder ?? 0),
          status: Number(values.status ?? 1),
        } as unknown as UpdateSysMenuRequest,
      });
      setEditTarget(null);
      menusQ.refetch();
      toast.success("菜单已更新");
    } catch (err) {
      toast.error(`更新失败：${toApiError(err).message}`);
    }
  }

  /* …（中略：onMove 移动菜单段，源文件 211-227 行，属 M04.F04.I07 不在本章范围）… */

  async function confirmDelete() {
    if (!deleteTarget) return;
    try {
      await deleteMut.mutateAsync({ clientId: selectedAppId, menuId: deleteTarget.id });
      setDeleteTarget(null);
      menusQ.refetch();
      toast.success("菜单已删除");
    } catch (err) {
      toast.error(`删除失败：${toApiError(err).message}`);
    }
  }