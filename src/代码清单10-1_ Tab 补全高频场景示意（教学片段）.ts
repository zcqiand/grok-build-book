export function formatDuration(totalSeconds: number): string {
  // 写完签名行后，后续各行由行级补全逐行接受补齐（示意）
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const parts = [hours, minutes, seconds].map((n) => String(n).padStart(2, "0"));
  return parts.join(":");
}