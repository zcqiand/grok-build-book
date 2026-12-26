      login: async (username, password) => {
        set({ status: "loading", error: null });
        try {
          // 委托身份端点：用户名密码登录走 orval authLogin（全局 axios 拦截器
          // 注入 baseURL；lab 不持有用户密码、改密归 saas，M01.F03.I04 已废弃）。
          const { token, user } = await authLogin({ username, password });
          set({
            user: { ...user, permissions: [] },
            token,
            status: "authenticated",
            error: null,
          });
        } catch (err) {
          set({
            user: null,
            token: null,
            status: "error",
            error: extractErrorMessage(err),
          });
        }
      },

      // @entry M01.F05.I04
      //   SSO 回调（/login?code=&state=）拿到 token+user 后建会话：写 token，
      //   拉 /auth/permissions 拿权限集并入 user，标记 authenticated。
      acceptSsoSession: async (token, user) => {
        try {
          const resp = await authGetPermissions();
          const permissions = resp.permissions ?? user.permissions;
          set({
            user: { ...user, permissions },
            token,
            status: "authenticated",
            error: null,
          });
        } catch {
          set({ user, token, status: "authenticated", error: null });
        }
      },