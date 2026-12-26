  // 用户名读登录会话（login 响应权威携带 user.username）。
  // 2026-11-04 人工测试反馈「明明登录的显示未登录」：曾读 useMeWhoami().data.username，
  // 但 CurrentUser 契约无 username 字段（只有 id/email/memberships）——映射漂移，永远
  // 回退「未登录」。会话态与登录页同源，无需额外请求。
  const { user } = useTenant();
  const username = user?.username ?? "未登录";

// ……（第 27 至 41 行省略：下拉触发按钮与菜单结构）

        <DropdownMenuItem
          data-testid="user-menu-logout"
          data-fn="M01.F04.I06"
          onSelect={() => void onLogout()}
          className="cursor-pointer"
        >
          <LogOut className="h-4 w-4 mr-2 text-slate-500" />
          登出
        </DropdownMenuItem>