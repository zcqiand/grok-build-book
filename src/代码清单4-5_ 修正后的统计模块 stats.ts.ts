// 文本统计模块：统一按 Unicode 码点口径计数，供命令行入口调用。
// 为什么按码点而不是 .length：JavaScript 字符串以 UTF-16 码元为单位，
// .length 数的是码元数；扩展 B 区汉字（码点 U+20000）一个字符占一对代理项
// 即 2 个码元，直接取 .length 会把一个汉字数成 2，统计口径必须先把
// 字符串展开成码点数组再计数。

export interface TextStats {
  codePoints: number;
  hanzi: number;
  lines: number;
  nonBlankLines: number;
}

export function analyzeText(text: string): TextStats {
  // 先剥离 BOM：部分编辑器和 Windows 工具链会在文件头写入 U+FEFF，
  // 不剥离会被计成一个码点，跨工具对拍时数字对不上。
  const normalized = text.startsWith('﻿') ? text.slice(1) : text;

  // Array.from 按码点迭代，把代理对还原成单个字符；
  // 后面的逐字符判定全部建立在这个展开结果上，口径不再分裂。
  const characters = Array.from(normalized);

  // 正则带 u 标志：按码点整体匹配，避免把代理对拆开判断，
  // 汉字计数要和码点展开保持同一口径。
  const hanPattern = /\p{Script=Han}/u;
  let hanziCount = 0;
  for (const ch of characters) {
    if (hanPattern.test(ch)) {
      hanziCount += 1;
    }
  }

  // 行数按换行符切分计数：末行没有换行符也计 1 行。
  const lines = normalized.split('\n');
  const nonBlankLines = lines.filter((line) => line.trim().length > 0).length;

  return {
    codePoints: characters.length,
    hanzi: hanziCount,
    lines: lines.length,
    nonBlankLines,
  };
}