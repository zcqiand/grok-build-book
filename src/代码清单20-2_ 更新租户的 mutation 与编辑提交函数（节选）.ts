  const updateMut = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTenantRequest }) =>
      adminTenantsUpdateTenant(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["adminTenantsListTenants"] });
      toast.success("租户已更新");
    },
    onError: (err) => toast.error(`更新失败：${toApiError(err).message}`),
  });

// ……（第 88 至 220 行省略：列表查询、新建与删除 mutation 及表格渲染，与本清单观察面无关）

        onSubmit={async (values) => {
          if (!editTarget) return;
          await updateMut.mutateAsync({
            id: editTarget.id,
            data: {
              name: values.name as string,
              status: values.status as "active" | "suspended",
            },
          });
          setEditTarget(null);
        }}