// 窄屏适配方向：按钮行收紧行内占位保持单行，读数字号随视口收缩。
const narrowScreenStyle = `
.controls { gap: 6px; }
.controls button { padding: 6px 10px; font-size: 14px; }
#time-display { font-size: clamp(36px, 13vw, 64px); }
`;