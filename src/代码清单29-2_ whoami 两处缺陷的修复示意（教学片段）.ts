// 修复示意（教学片段——非仓内文件）：whoami 两处缺陷的最小修复
// 改动一：清单 29-1 第 72 至 74 行的串行循环改并行——每租户一次批量查询
//         同时发出，总耗时从逐租户累加变为取决于最慢一路。
const roleMapByTenant = new Map<string, Map<string, string[]>>(
  await Promise.all(
    Array.from(byTenant, async ([tid, memberIds]) => {
      return [tid, await getMemberRoleIdsBatch(memberIds, tid)] as const;
    }),
  ),
);

// 改动二：guard 类异常之外的异常统一转为 JSON 错误体，
//         调用方看到的失败形态不再随异常类型分叉。
  } catch (e) {
    const guardResp = tenantGuardErrorToNextResponse(e);
    if (guardResp) return guardResp;
    return NextResponse.json(
      { code: "SERVER_ERROR", message: "whoami failed" },
      { status: 500 },
    );
  }