#!/bin/sh
# 提交前审计：对照第 15 章提交规范的可自动核对项（随书仓收录）
set -u
msg_file="${1:-}"
if [ -z "$msg_file" ] || [ ! -f "$msg_file" ]; then
  echo "[pre-commit-audit] 拦截：未取得提交说明文件" >&2
  exit 2
fi
subject=$(head -n 1 "$msg_file")
# 审计项 1：主题行汉字数不超过 30（依赖 grep 对 UTF-8 字符区间的支持）
hanzi=$(printf '%s' "$subject" | grep -o '[一-鿿]' | wc -l)
if [ "$hanzi" -gt 30 ]; then
  echo "[pre-commit-audit] 拦截：主题行汉字数 $hanzi 超过 30" >&2
  exit 2
fi
# 审计项 2：范围前缀须在 5 类之内（模块/修复/文档/配置/测试）
case "$subject" in
  模块*|修复*|文档*|配置*|测试*) ;;
  *)
    echo "[pre-commit-audit] 拦截：主题行缺少范围前缀（模块/修复/文档/配置/测试）" >&2
    exit 2
    ;;
esac
# 审计项 3：全文件禁密钥类词面
if grep -nE 'BEGIN (RSA |EC )?PRIVATE KEY|sk-[A-Za-z0-9]{16,}|password[[:space:]]*=' "$msg_file" >/dev/null 2>&1; then
  echo "[pre-commit-audit] 拦截：提交说明含疑似密钥内容" >&2
  exit 2
fi
echo "[pre-commit-audit] 通过：3 项审计全过"
exit 0
