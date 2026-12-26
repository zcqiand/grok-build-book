// 第一轮常见偏差：用 split('') 逐「码元」迭代统计汉字。
// split('') 按 UTF-16 码元拆分，扩展 B 区汉字会被拆成 2 个孤代理项，
// 该扩展 B 区汉字（码点 U+20000）既数不进汉字，码点数也被虚增 1。
const codePoints = text.length;
let hanzi = 0;
for (const unit of text.split('')) {
  if (/\p{Script=Han}/u.test(unit)) {
    hanzi += 1;
  }
}