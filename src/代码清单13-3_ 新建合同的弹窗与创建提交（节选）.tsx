      {/* 新建 Dialog */}
      <Dialog
        open={mode.kind === "create"}
        onOpenChange={(open) => {
          if (!open) setMode({ kind: "idle" });
        }}
      >
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>新建合同</DialogTitle>
            <DialogDescription>创建一条合同记录（带 * 字段必填）。</DialogDescription>
          </DialogHeader>
          <ContractFormBody
            specialties={specialties.data ?? []}
            submitting={create.isPending}
            error={create.error?.message}
            onSubmit={(body) =>
              create.mutate(body, {
                onSuccess: () => {
                  toast.success("合同已创建");
                  setMode({ kind: "idle" });
                },
                onError: (err) => toast.error(err.message),
              })
            }
          />
        </DialogContent>
      </Dialog>