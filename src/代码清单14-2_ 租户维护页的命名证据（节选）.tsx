  const [createOpen, setCreateOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Tenant | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Tenant | null>(null);

  const tenants = list.data ?? [];
  return (
    <div className="space-y-6">
      {/* 2026-12-06 人裁（页面单标题收口第二批扩展）：职责说明副标题与「已选中
          … (key)」复述退役——页头 h1 已是「租户维护」，选中态由行高亮承载 */}
      <PageHeader
        title="租户维护"
        actions={
          <Button data-fn="M00.F01.I02" onClick={() => setCreateOpen(true)}>
            新建租户
          </Button>
        }
      />
      <Card>
        <CardContent className="px-0">
          {list.isPending ? (
            <LoadingState />
          ) : tenants.length === 0 ? (
            <EmptyState title="还没有租户" description="创建第一个租户开始使用" />