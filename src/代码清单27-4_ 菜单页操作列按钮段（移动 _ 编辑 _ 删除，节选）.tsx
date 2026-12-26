                    <TableCell className="text-right space-x-1 whitespace-nowrap">
                      <Button
                        variant="ghost"
                        size="sm"
                        data-fn="M04.F04.I07"
                        onClick={() => setMoveTarget(r)}
                      >
                        移动
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        data-fn="M04.F04.I04"
                        onClick={() => setEditTarget(r)}
                      >
                        编辑
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        data-fn="M04.F04.I05"
                        className="text-red-600 hover:text-red-700"
                        onClick={() => setDeleteTarget(r)}
                      >
                        删除
                      </Button>
                    </TableCell>