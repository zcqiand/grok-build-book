export default function UserListPage({ params }: { params: Promise<{ tenantId: string }> }) {
  const { tenantId } = use(params);
  const qc = useQueryClient();
  // 2026-12-06 人裁：页面单标题——租户上下文复述副标题（「X 的所有成员」）退役，
  // 顶栏租户切换器已承载该信息；tenantQ 取名链随之整链退役。
  const usersQ = useTenantMembersListTenantUsers(tenantId);
  const rolesQ = useTenantRolesListSysRoles(tenantId, { clientId: "" } as never);
  const createMut = useTenantMembersCreateTenantUser();
  const updateMut = useTenantMembersUpdateTenantUser();
  const deleteMut = useTenantMembersDeleteTenantUser();
  const roleAssignMut = useTenantMembersAssignTenantMemberRoles();

  /* …（中略：状态声明、候选搜索与数据归一化，源文件 133-166 行）… */

  // 批 18：选中候选 → POST /members 挂关系（重建即复用语义，只传 username/email
  // ——本页不再创建 sys_user，无 password/status 可传）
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

  function closeCreateDialog() {
    setCreateOpen(false);
    setSearchQuery("");
    setPicked(null);
  }

  /* …（中略：I06 邀请成员退役注释，源文件 194-195 行）… */

  async function onUpdate(values: Record<string, unknown>) {
    if (!editTarget) return;
    try {
      // 5.13-①（2026-09-20 人裁）：email 走 PATCH（契约 UpdateSysUserRequest 已无 status），
      // status 走专职 /status 端点（与 react UserListPage 同款双通道）。
      await updateMut.mutateAsync({
        tenantId,
        userId: editTarget.id,
        data: { email: values.email as string } as UpdateSysUserRequest,
      });
      const nextStatus = values.status as MemberUserRow["status"];
      if (nextStatus && nextStatus !== editTarget.status) {
        await tenantMembersChangeTenantUserStatus(tenantId, editTarget.id, {
          status: nextStatus as TenantMembersChangeTenantUserStatusBody["status"],
        });
      }
      setEditTarget(null);
      usersQ.refetch();
      toast.success("用户已更新");
    } catch (err) {
      toast.error(`更新失败：${toApiError(err).message}`);
    }
  }

  /* …（中略：onAssignRoles 角色分配段，源文件 221-236 行）… */

  async function confirmDelete() {
    if (!deleteTarget) return;
    try {
      await deleteMut.mutateAsync({ tenantId, userId: deleteTarget.id });
      setDeleteTarget(null);
      usersQ.refetch();
      toast.success("成员已移除");
    } catch (err) {
      toast.error(`移除失败：${toApiError(err).message}`);
    }
  }