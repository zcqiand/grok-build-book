# 目录结构规范（rules-structure.md）

> 适用范围：src/app 路由与页面文件布局。
> 每条规范都以 saas-identity-platform-nextjs（tag v0.7.80-20261215）的真实路径为取证，新增页面前先对照。

1. 路由即目录：一个页面就是一个目录下的 page.tsx，目录名即 URL 段——src/app/tenants/page.tsx 对应 /tenants，src/app/admin/users/page.tsx 对应 /admin/users。叶子页面目录里只放 page.tsx 一个文件（src/app 顶层另有 layout.tsx 与全局样式，不在此限），不建 index.tsx 或同名组件目录。
2. 动态段用方括号目录名，并与取参变量同名：src/app/tenants/[tenantId]/roles/page.tsx 里从 params 解出 tenantId，src/app/tenants/[tenantId]/roles/[roleId]/menus/page.tsx 解出 tenantId 与 roleId。新增嵌套资源逐级挂动态段，不把 id 拼进静态目录名。
3. 页面按权限域分区：平台级管理页放 src/app/admin/ 下（admin/users），租户域页面放 src/app/tenants/ 下，租户内嵌套资源挂在 [tenantId] 之下（roles、roles/[roleId]/menus），两类页面不互相混放。
4. 根布局 src/app/layout.tsx 只做全局装配：metadata、Providers、RequireAuth 与全局级 data-fn 锚点（M04.F04.I08）；业务标题与操作一律由页面内的 PageHeader 表达，不进布局文件。
5. 页面不直连 HTTP：数据层走 @/api/endpoints/<资源>/ 下的客户端模块（admin-tenants、tenant-roles、tenant-role-menus、admin-users），请求与响应类型统一从 @/api/endpoints.schemas 引入。