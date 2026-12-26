                {roles.map((r) => (
                  <TableRow key={r.id} data-testid="role-row">
                    <TableCell className="font-mono text-xs">{r.roleCode}</TableCell>
                    <TableCell className="font-medium">{r.roleName}</TableCell>
                    <TableCell className="text-right space-x-1">
                      {/* 权限矩阵按钮已废止（role_permissions 表 DROP，setPermissions endpoint 整体删） */}
                      <Button variant="ghost" size="sm" data-fn="M00.F04.I02" asChild>
                        <Link href={`/tenants/${tenantId}/roles/${r.id}/menus`}>菜单授权</Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        data-fn="M00.F03.I04"
                        onClick={() => setEditTarget(r)}
                      >
                        编辑
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        data-fn="M00.F03.I05"
                        className="text-red-600 hover:text-red-700"
                        onClick={() => setDeleteTarget(r)}
                      >
                        删除
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}