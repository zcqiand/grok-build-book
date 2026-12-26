function ContractsHeader({ onNew }: { onNew: () => void }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-semibold">合同管理</h1>
        <p className="text-sm text-slate-500">M02.F01 合同 CRUD 与工程信息维护</p>
      </div>
      <Button onClick={onNew} data-fn="M02.F01.I02">
        新建合同
      </Button>
    </div>
  );
}