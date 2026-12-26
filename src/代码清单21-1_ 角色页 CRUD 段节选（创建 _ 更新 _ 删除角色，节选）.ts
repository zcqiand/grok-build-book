  async function onCreate(values: Record<string, unknown>) {
    try {
      await createMut.mutateAsync({
        tenantId,
        data: { ...(values as unknown as CreateSysRoleRequest), clientId: "saas-console" },
      });
      setCreateOpen(false);
      list.refetch();
      toast.success("角色已创建");
    } catch (err) {
      toast.error(`创建失败：${toApiError(err).message}`);
    }
  }

  async function onUpdate(values: Record<string, unknown>) {
    if (!editTarget) return;
    try {
      await updateMut.mutateAsync({
        tenantId,
        roleId: editTarget.id,
        data: { roleName: values.roleName as string } as UpdateSysRoleRequest,
      });
      setEditTarget(null);
      list.refetch();
      toast.success("角色已更新");
    } catch (err) {
      toast.error(`更新失败：${toApiError(err).message}`);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    try {
      await deleteMut.mutateAsync({ tenantId, roleId: deleteTarget.id });
      setDeleteTarget(null);
      list.refetch();
      toast.success("角色已删除");
    } catch (err) {
      toast.error(`删除失败：${toApiError(err).message}`);
    }
  }