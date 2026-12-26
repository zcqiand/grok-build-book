#!/bin/sh
# 写入前检查：拦截对密钥类文件与依赖锁文件的写入（随书仓收录）
set -u
target="${1:-}"
if [ -z "$target" ]; then
  echo "[pre-write-check] 拦截：未取得目标文件路径" >&2
  exit 2
fi
case "$target" in
  *.env|*.env.*|*.pem|*.key)
    echo "[pre-write-check] 拦截：$target 属密钥类受保护文件" >&2
    exit 2
    ;;
  *package-lock.json)
    echo "[pre-write-check] 拦截：$target 属依赖锁文件，交给包管理器维护" >&2
    exit 2
    ;;
esac
echo "[pre-write-check] 通过：目标文件不在受保护清单"
exit 0
