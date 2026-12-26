                {items.map((c) => (
                  <tr
                    key={c.id}
                    data-fn="M02.F01.I01"
                    className="border-t hover:bg-slate-50"
                  >
                    <td className="px-4 py-2 font-mono text-xs">{c.contractCode}</td>
                    <td className="px-4 py-2">{c.projectName}</td>
                    <td className="px-4 py-2">{c.clientUnit}</td>
                    <td className="px-4 py-2">{c.witness}</td>
                    <td className="px-4 py-2">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="px-4 py-2 text-xs text-slate-500">
                      {c.entrustedDate ?? "—"}
                    </td>
                    <td className="px-4 py-2 text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setMode({ kind: "edit", id: c.id });
                        }}
                      >
                        编辑
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="ml-2 text-red-600 hover:text-red-700"
                        data-fn="M02.F01.I05"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm(`确认删除合同 ${c.contractCode}？`)) {
                            remove.mutate(c.id, {
                              onSuccess: () => {
                                toast.success("合同已删除");
                              },
                              onError: (err) => toast.error(err.message),
                            });
                          }
                        }}
                      >
                        删除
                      </Button>
                    </td>
                  </tr>
                ))}