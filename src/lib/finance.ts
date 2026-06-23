/**
 * finance.ts — the single source of truth for all financial math in the app.
 *
 * Every calculator (savings, investing, retirement, loans, bonds, future
 * income) draws from these functions so results stay internally consistent.
 *
 * The BUS 101 workbook taught Time Value of Money via manual table lookups
 * (Tables A-1..A-4). These functions compute the same factors exactly, and
 * `tvmFactor()` exposes the table value so the UI can still "show the work" —
 * preserving the original pedagogy while removing the arithmetic burden.
 *
 * Rate convention: pass rates as decimals (10% => 0.10).
 */

/** Future Value of a single dollar amount. FV = PV * (1 + r)^n */
export function futureValueOfDollar(pv: number, rate: number, periods: number): number {
  return pv * Math.pow(1 + rate, periods);
}

/** Present Value of a single future dollar amount. PV = FV / (1 + r)^n */
export function presentValueOfDollar(fv: number, rate: number, periods: number): number {
  return fv / Math.pow(1 + rate, periods);
}

/**
 * Future Value of an ordinary annuity (equal payments at period end).
 * FV = PMT * [((1 + r)^n - 1) / r]
 */
export function futureValueOfAnnuity(payment: number, rate: number, periods: number): number {
  if (rate === 0) return payment * periods;
  return payment * ((Math.pow(1 + rate, periods) - 1) / rate);
}

/**
 * Present Value of an ordinary annuity (equal payments at period end).
 * PV = PMT * [(1 - (1 + r)^-n) / r]
 */
export function presentValueOfAnnuity(payment: number, rate: number, periods: number): number {
  if (rate === 0) return payment * periods;
  return payment * ((1 - Math.pow(1 + rate, -periods)) / rate);
}

/** The four TVM table types from the original workbook (Tables A-1..A-4). */
export type TvmFactorKind = "fvDollar" | "pvDollar" | "fvAnnuity" | "pvAnnuity";

/**
 * Returns the multiplier the student would have looked up in the printed
 * tables, so the UI can display "$5,000 x 1.3310 = $6,655" the way the
 * workbook does.
 */
export function tvmFactor(kind: TvmFactorKind, rate: number, periods: number): number {
  switch (kind) {
    case "fvDollar":
      return Math.pow(1 + rate, periods);
    case "pvDollar":
      return Math.pow(1 + rate, -periods);
    case "fvAnnuity":
      return rate === 0 ? periods : (Math.pow(1 + rate, periods) - 1) / rate;
    case "pvAnnuity":
      return rate === 0 ? periods : (1 - Math.pow(1 + rate, -periods)) / rate;
  }
}

/**
 * Value of a coupon bond = PV of coupon stream + PV of face value at maturity,
 * discounted at the current market rate. Coupons assumed annual.
 */
export function bondValue(
  faceValue: number,
  couponRate: number,
  marketRate: number,
  yearsToMaturity: number
): number {
  const coupon = faceValue * couponRate;
  const couponsPV = presentValueOfAnnuity(coupon, marketRate, yearsToMaturity);
  const facePV = presentValueOfDollar(faceValue, marketRate, yearsToMaturity);
  return couponsPV + facePV;
}

/** Fixed monthly payment for an amortizing loan. */
export function monthlyLoanPayment(principal: number, annualRate: number, years: number): number {
  const r = annualRate / 12;
  const n = years * 12;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}

export interface PayoffResult {
  months: number;
  totalInterest: number;
  totalPaid: number;
}

/**
 * Months to pay off a balance given a fixed monthly payment. Returns
 * months = Infinity when the payment never covers accruing interest.
 */
export function payoffMonths(balance: number, annualRate: number, monthlyPayment: number): PayoffResult {
  const r = annualRate / 12;
  if (monthlyPayment <= balance * r) {
    return { months: Infinity, totalInterest: Infinity, totalPaid: Infinity };
  }
  let bal = balance;
  let months = 0;
  let interest = 0;
  while (bal > 0 && months < 1200) {
    const i = bal * r;
    interest += i;
    bal = bal + i - monthlyPayment;
    months++;
  }
  const totalPaid = balance + interest;
  return { months, totalInterest: interest, totalPaid };
}

export interface NetWorthInput {
  assets: Record<string, number>;
  liabilities: Record<string, number>;
}

export interface NetWorthResult {
  totalAssets: number;
  totalLiabilities: number;
  netWorth: number;
}

export function netWorth(input: NetWorthInput): NetWorthResult {
  const sum = (o: Record<string, number>) =>
    Object.values(o).reduce((a, b) => a + (Number.isFinite(b) ? b : 0), 0);
  const totalAssets = sum(input.assets);
  const totalLiabilities = sum(input.liabilities);
  return { totalAssets, totalLiabilities, netWorth: totalAssets - totalLiabilities };
}

/** Debt-to-income ratio as a fraction (0.40 = 40%). */
export function debtToIncome(monthlyDebtPayments: number, grossMonthlyIncome: number): number {
  if (grossMonthlyIncome <= 0) return 0;
  return monthlyDebtPayments / grossMonthlyIncome;
}

/** Project income forward at a constant annual raise. Uses FV of a dollar. */
export function projectFutureIncome(currentIncome: number, annualRaise: number, years: number): number {
  return futureValueOfDollar(currentIncome, annualRaise, years);
}
