/** Small shared formatting helpers. */

export function formatCurrency(value: number, fractionDigits = 0): string {
  if (!Number.isFinite(value)) return "—";
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  });
}

export function formatPercent(fraction: number, digits = 0): string {
  return (fraction * 100).toFixed(digits) + "%";
}

/** Parse a possibly-messy numeric input into a finite number (default 0). */
export function num(value: unknown, fallback = 0): number {
  const n = typeof value === "number" ? value : parseFloat(String(value));
  return Number.isFinite(n) ? n : fallback;
}
