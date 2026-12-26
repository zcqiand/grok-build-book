// 需求：订单系统要加一个运费计算：满 99 元包邮，不满就收运费。

export function calcShipping(total: number): { freeShipping: boolean; fee: number } {
  if (total > 99) {
    return { freeShipping: true, fee: 0 };
  }
  return { freeShipping: false, fee: 10 };
}