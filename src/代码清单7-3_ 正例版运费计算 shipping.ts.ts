// 运费计算模块：口径为「订单金额不低于 99 元免邮，否则收单笔固定运费 8 元」。
// 金额一律先换算成「分」再做整数比较——直接用元做浮点比较不可靠。

const FREE_SHIPPING_THRESHOLD_CENTS = 9900;
const FLAT_FEE_CENTS = 800;

export interface ShippingFeeResult {
  freeShipping: boolean;
  feeInCents: number;
}

export function calcShipping(totalYuan: number): ShippingFeeResult {
  // 输入校验放在换算之前：NaN、Infinity 这类非有限值过不了金额语义，
  // 负数金额在本口径下不合法，直接抛错把问题暴露在调用现场。
  if (!Number.isFinite(totalYuan) || totalYuan < 0) {
    throw new Error('订单金额必须是有限的非负数，收到：' + String(totalYuan));
  }

  // 为什么不直接写 totalYuan >= 99：两位小数金额在二进制浮点里普遍没有
  // 精确表示，最典型的是 0.1 + 0.2 === 0.30000000000000004 而不等于 0.3。
  // 订单金额常由多个小数累加而来，直接和 99 比较时，表示误差可能让
  // 判定结果与业务口径相反。
  // 先乘 100 换算成「分」，再用 Math.round 收敛乘法本身引入的浮点漂移，
  // 得到确定整数后与门槛 9900 分做整数比较，判定不再随表示误差摆动。
  const totalCents = Math.round(totalYuan * 100);

  if (totalCents >= FREE_SHIPPING_THRESHOLD_CENTS) {
    return { freeShipping: true, feeInCents: 0 };
  }
  return { freeShipping: false, feeInCents: FLAT_FEE_CENTS };
}