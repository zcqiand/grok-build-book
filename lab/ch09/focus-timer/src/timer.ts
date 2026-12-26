// 计时核心：专注计时器的状态机（idle/running/paused）与读数驱动。
// 为什么用时间戳差值而不是帧数累加：requestAnimationFrame 的帧间隔随设备
// 负载波动，掉帧时一帧可能超过 100ms，按帧数累计会把卡顿折算进读数；
// 以 Date.now() 的时间戳差值为基准，读数只跟随真实流逝的时间。
import { recordSession, getRecords, formatDuration } from './sessions';

type TimerState = 'idle' | 'running' | 'paused';

const byId = (id: string) => document.getElementById(id) as HTMLElement;
const display = byId('time-display');
const listEl = byId('session-list');
const buttons = {
  start: byId('btn-start') as HTMLButtonElement,
  pause: byId('btn-pause') as HTMLButtonElement,
  resume: byId('btn-resume') as HTMLButtonElement,
  reset: byId('btn-reset') as HTMLButtonElement,
};

let state: TimerState = 'idle';
let originAt = 0; // 计时起点：本次 start 的墙钟时刻
let frozenMs = 0; // 非运行状态下冻结显示的已跑时长

function elapsedNow(): number {
  // 运行中按当前墙钟对起点取差值；其余状态回退到冻结值，
  // 保证暂停期间读数静止，不随墙钟继续走动。
  return state === 'running' ? Date.now() - originAt : frozenMs;
}

function syncButtons(): void {
  buttons.start.disabled = state !== 'idle';
  buttons.pause.disabled = state !== 'running';
  buttons.resume.disabled = state !== 'paused';
  buttons.reset.disabled = state === 'idle' && frozenMs === 0;
}

function renderList(): void {
  listEl.innerHTML = getRecords()
    .map((r) => `<li>会话 ${r.index}：${formatDuration(r.durationMs)}</li>`)
    .join('');
}

function tick(): void {
  display.textContent = formatDuration(elapsedNow());
  requestAnimationFrame(tick);
}

function start(): void {
  if (state !== 'idle') return;
  originAt = Date.now();
  frozenMs = 0;
  state = 'running';
  syncButtons();
}

function pause(): void {
  if (state !== 'running') return;
  frozenMs = Date.now() - originAt; // 冻结本段已跑时长供显示
  state = 'paused';
  syncButtons();
}

function resume(): void {
  if (state !== 'paused') return;
  // 【种子缺陷】继续时未扣除已暂停的时长：渲染仍以当前墙钟时间对首次
  // start 的起点取差值，暂停期间流逝的时间被整段计入读数，继续瞬间
  // 读数向前跳变，跳变量恰为暂停时长。修法方向：暂停时把已跑时长
  // 累加进累计值，继续时把计时起点重置为当前墙钟时刻。
  state = 'running';
  syncButtons();
}

function reset(): void {
  // 重置即结算：发生过计时就把本次时长写入会话记录并刷新列表，
  // 让重置按钮同时承担结束与记录两项职责，界面保持四键最简。
  const total = state === 'running' ? Date.now() - originAt : frozenMs;
  if (state !== 'idle' && total > 0) recordSession(total);
  state = 'idle';
  frozenMs = 0;
  display.textContent = formatDuration(0);
  syncButtons();
  renderList();
}

buttons.start.addEventListener('click', start);
buttons.pause.addEventListener('click', pause);
buttons.resume.addEventListener('click', resume);
buttons.reset.addEventListener('click', reset);
renderList();
requestAnimationFrame(tick);
