// 命令行入口：读取一个文本文件，输出码点口径的统计报告。
import { existsSync, readFileSync } from 'node:fs';
import { analyzeText, TextStats } from './stats';

function printReport(filePath: string, stats: TextStats): void {
  console.log(`文件：${filePath}`);
  console.log(`码点数：${stats.codePoints}`);
  console.log(`汉字数：${stats.hanzi}`);
  console.log(`行数：${stats.lines}`);
  console.log(`非空行数：${stats.nonBlankLines}`);
}

const filePath = process.argv[2];
if (!filePath) {
  // 缺参不算程序错误堆栈，直接给用法说明并退出，
  // 让读者第一次跑错时看到的是指引而不是异常。
  console.log('用法：node dist/index.js <文本文件路径>');
  console.log('示例：node dist/index.js sample.txt');
  process.exit(1);
}

if (!existsSync(filePath)) {
  console.log(`错误：文件不存在：${filePath}`);
  process.exit(1);
}

const text = readFileSync(filePath, 'utf8');
const stats = analyzeText(text);
printReport(filePath, stats);
