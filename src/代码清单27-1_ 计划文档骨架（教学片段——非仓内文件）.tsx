模块：应用维度菜单管理（目标页面 src/app/admin/clients/[clientId]/menus/page.tsx）
范围：功能节点 M04.F04.I01-I08、M00.F04.I02、M00.F04.I03（对应表 27-1 全部 10 行）
契约依赖：CreateSysMenuRequest / UpdateSysMenuRequest / SysMenu（orval 生成，禁手改，改规范源后重生）
数据面：列表查询 useClientMenusListSysMenus；树构造用共享 buildTree；同级次序随排序字段提交
授权面：已授权菜单查询与整批保存（useTenantRoleMenusListSysRoleMenus / useTenantRoleMenusSetSysRoleMenus）
明确不做：只读详情视图（页面不设）；独立排序控件（随表单字段承载）
验收口径：gen:shared 重生契约 → tsc --noEmit → 三份菜单相关集成测试的路径限定回归