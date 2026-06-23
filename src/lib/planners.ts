/**
 * planners.ts — higher-level financial planning models built on top of the
 * core finance.ts primitives. These power the Phase-2/3 calculators
 * (debt payoff, savings, investing, retirement, taxes, credit, loans).
 *
 * Everything here is an educational estimate, not professional advice.
 */
import { futureValueOfDollar, futureValueOfAnnuity, monthlyLoanPayment } from "./finance";

/* ----------------------------- Savings & investing ----------------------------- */

/** Monthly contribution needed to reach a future goal (monthly compounding). */
export function requiredMonthlyForGoal(target: number, annualRate: number, years: number): number {
  const i = annualRate / 12;
  const n = years * 12;
  if (n <= 0) return target;
  if (i === 0) return target / n;
  return target / ((Math.pow(1 + i, n) - 1) / i);
}

/** Future value of a lump sum plus fixed monthly contributions. */
export function futureValueWithContributions(
  principal: number,
  monthlyContribution: number,
  annualRate: number,
  years: number
): number {
  const i = annualRate / 12;
  const n = years * 12;
  const fvPrincipal = principal * Math.pow(1 + i, n);
  const fvContrib = i === 0 ? monthlyContribution * n : monthlyContribution * ((Math.pow(1 + i, n) - 1) / i);
  return fvPrincipal + fvContrib;
}

/** Year-by-year balance series for a growth chart. Index 0 = today. */
export function balanceSeries(
  principal: number,
  monthlyContribution: number,
  annualRate: number,
  years: number
): number[] {
  return Array.from({ length: years + 1 }, (_, y) =>
    futureValueWithContributions(principal, monthlyContribution, annualRate, y)
  );
}

/* ----------------------------- Debt payoff ----------------------------- */

export interface Debt {
  name: string;
  balance: number;
  apr: number; // annual %, e.g. 18 for 18%
  minPayment: number;
}

export interface PayoffPlan {
  months: number;
  totalInterest: number;
  totalPaid: number;
  order: string[];
  feasible: boolean;
}

/**
 * Simulate paying off multiple debts with a fixed monthly budget.
 * Strategy "avalanche" targets highest APR first; "snowball" targets the
 * smallest balance first (more motivating). Returns Infinity-ish if the
 * budget can't cover the combined minimum payments.
 */
export function debtPayoffPlan(
  debts: Debt[],
  monthlyBudget: number,
  strategy: "avalanche" | "snowball"
): PayoffPlan {
  const live = debts
    .filter((d) => d.balance > 0)
    .map((d) => ({ ...d, balance: d.balance }));
  const totalMin = live.reduce((a, d) => a + d.minPayment, 0);
  if (live.length === 0) return { months: 0, totalInterest: 0, totalPaid: 0, order: [], feasible: true };
  if (monthlyBudget < totalMin) {
    return { months: Infinity, totalInterest: Infinity, totalPaid: Infinity, order: [], feasible: false };
  }

  const order: string[] = [];
  let months = 0;
  let totalInterest = 0;
  let totalPaid = 0;

  while (live.some((d) => d.balance > 0) && months < 1200) {
    months++;
    // Accrue interest.
    for (const d of live) {
      if (d.balance > 0) {
        const interest = d.balance * (d.apr / 100 / 12);
        d.balance += interest;
        totalInterest += interest;
      }
    }
    // Pay minimums first.
    let budget = monthlyBudget;
    for (const d of live) {
      if (d.balance > 0) {
        const pay = Math.min(d.minPayment, d.balance, budget);
        d.balance -= pay;
        budget -= pay;
        totalPaid += pay;
      }
    }
    // Direct any leftover to the strategy target.
    const targets = live
      .filter((d) => d.balance > 0)
      .sort((a, b) => (strategy === "avalanche" ? b.apr - a.apr : a.balance - b.balance));
    for (const t of targets) {
      if (budget <= 0) break;
      const pay = Math.min(budget, t.balance);
      t.balance -= pay;
      budget -= pay;
      totalPaid += pay;
      if (t.balance <= 0.005 && !order.includes(t.name)) order.push(t.name);
    }
  }
  return { months, totalInterest, totalPaid, order, feasible: true };
}

/* ----------------------------- Retirement ----------------------------- */

export interface RetirementResult {
  nestEgg: number;
  annualWithdrawal: number;
  monthlyWithdrawal: number;
}

export function retirementProjection(opts: {
  currentSavings: number;
  monthlyContribution: number;
  preRetirementReturn: number; // decimal
  yearsToRetire: number;
  postRetirementReturn: number; // decimal
  yearsInRetirement: number;
}): RetirementResult {
  const nestEgg = futureValueWithContributions(
    opts.currentSavings,
    opts.monthlyContribution,
    opts.preRetirementReturn,
    opts.yearsToRetire
  );
  const r = opts.postRetirementReturn;
  const y = opts.yearsInRetirement;
  const annualWithdrawal = r === 0 ? nestEgg / y : (nestEgg * r) / (1 - Math.pow(1 + r, -y));
  return { nestEgg, annualWithdrawal, monthlyWithdrawal: annualWithdrawal / 12 };
}

/* ----------------------------- Taxes (simplified) ----------------------------- */

// 2024 federal brackets, single filer — an educational approximation.
const BRACKETS_SINGLE: { upTo: number; rate: number }[] = [
  { upTo: 11600, rate: 0.1 },
  { upTo: 47150, rate: 0.12 },
  { upTo: 100525, rate: 0.22 },
  { upTo: 191950, rate: 0.24 },
  { upTo: 243725, rate: 0.32 },
  { upTo: 609350, rate: 0.35 },
  { upTo: Infinity, rate: 0.37 },
];
const STD_DEDUCTION_SINGLE = 14600;

export interface TaxResult {
  taxableIncome: number;
  federalTax: number;
  effectiveRate: number;
  marginalRate: number;
  takeHomeAnnual: number;
  takeHomeMonthly: number;
}

/** Rough federal income tax estimate for a single filer (no state/FICA detail). */
export function estimateFederalTax(grossAnnualIncome: number): TaxResult {
  const taxable = Math.max(0, grossAnnualIncome - STD_DEDUCTION_SINGLE);
  let tax = 0;
  let lower = 0;
  let marginal = 0.1;
  for (const b of BRACKETS_SINGLE) {
    if (taxable > lower) {
      const slice = Math.min(taxable, b.upTo) - lower;
      tax += slice * b.rate;
      marginal = b.rate;
      lower = b.upTo;
    } else break;
  }
  const takeHomeAnnual = grossAnnualIncome - tax;
  return {
    taxableIncome: taxable,
    federalTax: tax,
    effectiveRate: grossAnnualIncome > 0 ? tax / grossAnnualIncome : 0,
    marginalRate: marginal,
    takeHomeAnnual,
    takeHomeMonthly: takeHomeAnnual / 12,
  };
}

/* ----------------------------- Credit score (heuristic) ----------------------------- */

export interface CreditFactors {
  onTimePct: number; // 0..100
  utilizationPct: number; // 0..100
  ageYears: number;
  recentInquiries: number;
  accountTypes: number; // distinct types, 1..4
}

export interface CreditEstimate {
  score: number;
  band: string;
}

/**
 * Educational FICO-style estimate using the published factor weights
 * (35/30/15/10/10). NOT a real FICO score — for teaching only.
 */
export function estimateCreditScore(f: CreditFactors): CreditEstimate {
  const payment = (f.onTimePct / 100) * 0.35;
  const util = (1 - Math.min(1, f.utilizationPct / 100)) * 0.3;
  const age = Math.min(1, f.ageYears / 10) * 0.15;
  const inquiries = Math.max(0, 1 - f.recentInquiries / 6) * 0.1;
  const mix = Math.min(1, f.accountTypes / 4) * 0.1;
  const composite = payment + util + age + inquiries + mix; // 0..1
  const score = Math.round(300 + composite * 550);
  const band =
    score >= 800 ? "Exceptional" : score >= 740 ? "Very good" : score >= 670 ? "Good" : score >= 580 ? "Fair" : "Poor";
  return { score, band };
}

/* ----------------------------- Loans / housing ----------------------------- */

export interface AmortRow {
  year: number;
  balance: number;
}

/** Remaining-balance series by year for an amortizing loan (for charts). */
export function amortizationSeries(principal: number, annualRate: number, years: number): AmortRow[] {
  const pmt = monthlyLoanPayment(principal, annualRate, years);
  const i = annualRate / 12;
  let bal = principal;
  const rows: AmortRow[] = [{ year: 0, balance: bal }];
  for (let m = 1; m <= years * 12; m++) {
    bal = bal + bal * i - pmt;
    if (m % 12 === 0) rows.push({ year: m / 12, balance: Math.max(0, bal) });
  }
  return rows;
}

export interface RentVsBuy {
  monthlyMortgage: number;
  rentTotal: number;
  buyTotal: number; // payments + est. costs, minus equity built (rough)
  recommendation: "rent" | "buy" | "close";
}

/** Very rough rent-vs-buy comparison over a horizon (educational). */
export function rentVsBuy(opts: {
  homePrice: number;
  downPayment: number;
  mortgageRate: number; // decimal
  loanYears: number;
  monthlyRent: number;
  years: number;
}): RentVsBuy {
  const loan = Math.max(0, opts.homePrice - opts.downPayment);
  const monthlyMortgage = monthlyLoanPayment(loan, opts.mortgageRate, opts.loanYears);
  // Ownership extra costs ~1.5%/yr of home value (tax, insurance, upkeep).
  const monthlyExtra = (opts.homePrice * 0.015) / 12;
  const months = opts.years * 12;
  const rentTotal = opts.monthlyRent * months;
  const paid = (monthlyMortgage + monthlyExtra) * months + opts.downPayment;
  // Rough equity = principal paid down over the horizon.
  const series = amortizationSeries(loan, opts.mortgageRate, opts.loanYears);
  const balAtHorizon = series.find((r) => r.year === opts.years)?.balance ?? series[series.length - 1].balance;
  const equity = loan - balAtHorizon + opts.downPayment;
  const buyTotal = paid - equity;
  const diff = buyTotal - rentTotal;
  const recommendation = Math.abs(diff) < rentTotal * 0.1 ? "close" : diff < 0 ? "buy" : "rent";
  return { monthlyMortgage, rentTotal, buyTotal, recommendation };
}

/* ----------------------------- Income projection ----------------------------- */

export function futureIncomeSeries(currentIncome: number, annualRaise: number, years: number): number[] {
  return Array.from({ length: years + 1 }, (_, y) => futureValueOfDollar(currentIncome, annualRaise, y));
}

/** Re-export for convenience where annuity FV is handy in planners. */
export { futureValueOfAnnuity };
