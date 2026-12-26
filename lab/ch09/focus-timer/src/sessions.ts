// 会话统计模块：专注计时器的最小统计实现。
// 记录每次会话时长并给出累计口径，接口保持稳定，
// 供 Max 切面扩展为宿主功能时在此基础上替换或增强。

export interface SessionRecord {
  index: number; // 会话序号，从 1 起
  durationMs: number; // 本次会话时长（毫秒）
  endedAt: number; // 会话结束的墙钟时刻（毫秒时间戳）
}

export interface SessionStats {
  count: number; // 已结束的会话数
  totalMs: number; // 全部会话的累计时长
}

// 为什么记录收在模块内部而不直接导出数组：调用方若能绕过函数改数组，
// 序号与结束时刻的一致性就没有人维护；统一从函数进退可保证
// 每条记录的字段自洽，后续扩展统计口径时也只需要改这一处。
const records: SessionRecord[] = [];

export function recordSession(durationMs: number): SessionRecord {
  const record: SessionRecord = {
    index: records.length + 1,
    durationMs,
    endedAt: Date.now(),
  };
  records.push(record);
  return record;
}

export function getRecords(): readonly SessionRecord[] {
  return records;
}

export function getStats(): SessionStats {
  return {
    count: records.length,
    totalMs: records.reduce((sum, r) => sum + r.durationMs, 0),
  };
}

export function formatDuration(ms: number): string {
  // 读数按 分:秒.十分之一秒 展示：十分位取毫秒十位截断，
  // 让运行中的读数有细颗粒的走动感，又不至于闪烁过快难以读清。
  const totalTenths = Math.floor(ms / 100);
  const tenths = totalTenths % 10;
  const totalSeconds = Math.floor(totalTenths / 10);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);
  const pad = (n: number, width = 2) => String(n).padStart(width, '0');
  return `${pad(minutes)}:${pad(seconds)}.${tenths}`;
}
