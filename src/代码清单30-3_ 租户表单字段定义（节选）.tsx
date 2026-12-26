const FIELDS: FieldDef[] = [
  { name: "tenantKey", label: "代码", required: true, placeholder: "acme" },
  { name: "name", label: "名称", required: true, placeholder: "ACME Corp" },
  {
    name: "status",
    label: "状态",
    type: "select",
    required: true,
    defaultValue: "active",
    options: [
      { value: "active", label: "启用" },
      { value: "suspended", label: "停用" },
    ],
  },
];

// 编辑态：tenantKey 是身份字段（引用面：成员/应用/角色路径与 SSO clientId 接线），创建后不可改
// （2026-11-04 人工测试反馈：编辑租户 Code 不应可编辑）
const EDIT_FIELDS: FieldDef[] = FIELDS.map((f) =>
  f.name === "tenantKey" ? { ...f, disabled: true } : f,
);