// 修复示意（教学片段——非仓内文件）：权限缺口的修复，vitest ^4.0.0 口径下断言。
// 改动一：SSO 轨的权限拉取失败不再静默——会话照常建立（token 已到手），
//         降级事实写入 error 通道作为非阻断提示，界面可据此提示「权限降级」。
        } catch (err) {
          set({
            user,
            token,
            status: "authenticated",
            error: `权限拉取失败，已按空权限集降级：${extractErrorMessage(err)}`,
          });
        }

// 改动二：密码登录轨与 SSO 轨对齐——登录成功即拉权限集，双轨 permissions 同源。
//         拉取失败降级为空集（会话不受阻；留痕策略同改动一，示意从简）。
        const { token, user } = await authLogin({ username, password });
        let permissions: string[] = [];
        try {
          permissions = (await authGetPermissions()).permissions ?? [];
        } catch {
          permissions = [];
        }
        set({
          user: { ...user, permissions },
          token,
          status: "authenticated",
          error: null,
        });