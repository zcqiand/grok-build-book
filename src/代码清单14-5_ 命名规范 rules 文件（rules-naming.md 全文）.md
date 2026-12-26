# 命名规范（rules-naming.md）

> 适用范围：src/app 与 src/components 下全部 TypeScript / TSX 代码。
> 每条规范都以 saas-identity-platform-nextjs（tag v0.7.80-20261215）的真实代码为取证，照抄前先读一遍括注来源。

1. 页面组件用「资源语义 + 页型」的 PascalCase 名并默认导出：列表页叫 XxxListPage（如 TenantListPage、RoleListPage、AdminUsersPage），授权页叫 RoleMenuGrantPage。禁止 Page、Index 这类无语义名。
2. 每个可交互入口必须带 data-fn="模块.功能.交互" 属性，编号取自功能台账，如 data-fn="M00.F01.I02"（新建租户按钮）、data-fn="M00.F04.I03"（保存授权按钮）；整页级锚点标在页面根元素或 body 上，如 data-fn="M01.F05.I01"。
3. 数据获取变量自述资源：查询用名词（list、roleQ、menusQ、grantQ），变更统一 Mut 后缀（createMut、updateMut、deleteMut、saveMut）；同一页面同一资源只保留一个查询变量。
4. 事件与提交处理函数用动词短语：一次性内联 onClick 用箭头函数，复用逻辑提成具名函数——搜索叫 onSearch，表单提交叫 onCreate / onUpdate，确认删除叫 confirmDelete，树勾选叫 toggle，整批清空叫 clearAll，保存叫 save。
5. 状态变量自述形态：布尔状态用形容词或 Open / Dirty 结尾（createOpen、dirty、isSelected）；「当前操作对象」类用名词 + Target（editTarget、deleteTarget）。禁止 flag、status 这类泛称。
6. 用户可见文案一律中文短句：按钮动词开头（新建租户、保存、清空、搜索）；成功提示用「宾语 + 已 + 动词」句式（租户已创建、角色已删除、菜单授权已保存）；失败提示用「动作失败：<原因>」（创建失败：……）。
7. 空态、加载、徽章、页头等通用展示一律引用 @/components/app 共享组件（EmptyState、LoadingState、StatusBadge、PageHeader），页面内不重复实现同类 UI。