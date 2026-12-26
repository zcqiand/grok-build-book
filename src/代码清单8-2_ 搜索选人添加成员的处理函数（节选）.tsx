  async function onPickConfirm() {
    if (!picked) return;
    try {
      await createMut.mutateAsync({
        tenantId,
        data: {
          username: picked.username,
          email: picked.email ?? undefined,
        } as unknown as CreateSysUserRequest,
      });
      closeCreateDialog();
      usersQ.refetch();
      toast.success("成员已添加");
    } catch (err) {
      toast.error(`添加失败：${toApiError(err).message}`);
    }
  }