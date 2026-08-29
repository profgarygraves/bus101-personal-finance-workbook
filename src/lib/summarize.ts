/**
 * summarize.ts — turn a module's saved calculator inputs into human-readable
 * lines. Shared by the Portfolio (student) and Instructor Mode views so both
 * render saved work consistently.
 */
import { formatCurrency } from "./format";

type Obj = Record<string, any>;

function n(v: unknown): number {
  return typeof v === "number" && Number.isFinite(v) ? v : 0;
}

const FORMATTERS: Record<string, (d: Obj) => string[]> = {
  budget: (d) => [
    `Income ${formatCurrency(n(d.totalIncome))}/mo, expenses ${formatCurrency(n(d.totalExpenses))}/mo`,
    `${d.surplus >= 0 ? "Surplus" : "Deficit"} ${formatCurrency(Math.abs(n(d.surplus)))}/mo · savings rate ${n(d.savingsRatePct)}%`,
  ],
  netWorth: (d) => [`Net worth: ${formatCurrency(n(d.netWorth))}`],
  tvm: (d) => [`${d.kind}: ${formatCurrency(n(d.amount))} → ${formatCurrency(n(d.result))} over ${n(d.years)} yrs at ${n(d.ratePct)}%`],
  debtPayoff: (d) => [
    `${d.strategy} strategy, ${formatCurrency(n(d.monthlyBudget))}/mo`,
    d.months != null ? `Debt-free in ${n(d.months)} months · interest ${formatCurrency(n(d.totalInterest))}` : "Budget below minimums",
  ],
  creditScore: (d) => [`Estimated score ${n(d.score)} (${d.band})`],
  savings: (d) => [`Save ${formatCurrency(n(d.monthlyNeeded))}/mo to reach ${formatCurrency(n(d.target))} in ${n(d.years)} yr(s)`],
  investment: (d) => [`Invest ${formatCurrency(n(d.monthly))}/mo → ${formatCurrency(n(d.futureValue))} in ${n(d.years)} yrs`],
  loan: (d) => [`Loan ${formatCurrency(n(d.amount))}: ${formatCurrency(n(d.monthlyPayment))}/mo · interest ${formatCurrency(n(d.totalInterest))}`],
  rentVsBuy: (d) => [`Mortgage ${formatCurrency(n(d.monthlyMortgage))}/mo · recommendation: ${d.recommendation}`],
  retirement: (d) => [`Nest egg ${formatCurrency(n(d.nestEgg))} · withdraw ${formatCurrency(n(d.monthlyWithdrawal))}/mo`],
  futureIncome: (d) => [`Income in 5 yrs: ${formatCurrency(n(d.year5))} (from ${formatCurrency(n(d.currentIncome))})`],
  tax: (d) => [`Take-home ${formatCurrency(n(d.takeHomeMonthly))}/mo · effective rate ${n(d.effectiveRatePct)}%`],
  bond: (d) => [`Bond value ${formatCurrency(n(d.value))} (face ${formatCurrency(n(d.faceValue))}, coupon ${n(d.couponPct)}%, market ${n(d.marketPct)}%)`],
  dti: (d) => [`Debt-to-income ${n(d.ratioPct)}% — ${d.band}`],
  insurance: (d) => {
    const p = (d.priorities ?? {}) as Record<string, string>;
    const needs = Object.entries(p).filter(([, v]) => v === "Need now").map(([k]) => k);
    return [needs.length ? `Priority coverage: ${needs.join(", ")}` : "Coverage priorities recorded"];
  },
};

/** Produce readable summary lines for everything a module has saved. */
export function summarizeModuleInputs(inputs: Record<string, unknown>): string[] {
  const out: string[] = [];
  for (const [key, value] of Object.entries(inputs)) {
    const fmt = FORMATTERS[key];
    if (fmt && value && typeof value === "object") out.push(...fmt(value as Obj));
  }
  return out;
}
