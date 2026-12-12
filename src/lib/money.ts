/** All money is integer minor units. Never use floats for totals. */
export function formatMoney(minor: number, currency: string, locale = "en"): string {
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(minor / 100);
}

export function sumMinor(values: number[]): number {
  return values.reduce((a, b) => {
    if (!Number.isInteger(a) || !Number.isInteger(b)) throw new Error("Non-integer money value");
    return a + b;
  }, 0);
}
