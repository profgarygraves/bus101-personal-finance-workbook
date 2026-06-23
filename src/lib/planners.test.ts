import { describe, it, expect } from "vitest";
import {
  requiredMonthlyForGoal,
  futureValueWithContributions,
  balanceSeries,
  debtPayoffPlan,
  retirementProjection,
  estimateFederalTax,
  estimateCreditScore,
  rentVsBuy,
  futureIncomeSeries,
} from "./planners";

describe("savings & investing", () => {
  it("solves the monthly contribution to hit a goal", () => {
    const pmt = requiredMonthlyForGoal(10000, 0.05, 5);
    const fv = futureValueWithContributions(0, pmt, 0.05, 5);
    expect(fv).toBeCloseTo(10000, 0);
  });

  it("grows a lump sum plus contributions", () => {
    // $0 + $100/mo at 0% for 10 years = $12,000 exactly.
    expect(futureValueWithContributions(0, 100, 0, 10)).toBeCloseTo(12000, 5);
    expect(futureValueWithContributions(1000, 0, 0, 10)).toBeCloseTo(1000, 5);
  });

  it("produces a yearly series ending at the full value", () => {
    const s = balanceSeries(0, 100, 0.06, 30);
    expect(s).toHaveLength(31);
    expect(s[0]).toBe(0);
    expect(s[30]).toBeCloseTo(futureValueWithContributions(0, 100, 0.06, 30), 4);
  });
});

describe("debt payoff", () => {
  const debts = [
    { name: "Card A", balance: 2000, apr: 22, minPayment: 40 },
    { name: "Card B", balance: 1000, apr: 12, minPayment: 25 },
  ];

  it("avalanche targets the highest APR first", () => {
    const plan = debtPayoffPlan(debts, 300, "avalanche");
    expect(plan.feasible).toBe(true);
    expect(plan.order[0]).toBe("Card A");
    expect(plan.months).toBeGreaterThan(0);
    expect(plan.months).toBeLessThan(24);
  });

  it("snowball targets the smallest balance first", () => {
    const plan = debtPayoffPlan(debts, 300, "snowball");
    expect(plan.order[0]).toBe("Card B");
  });

  it("flags an infeasible budget below the minimums", () => {
    expect(debtPayoffPlan(debts, 50, "avalanche").feasible).toBe(false);
  });
});

describe("retirement", () => {
  it("builds a nest egg and a sustainable withdrawal", () => {
    const r = retirementProjection({
      currentSavings: 0,
      monthlyContribution: 200,
      preRetirementReturn: 0.08,
      yearsToRetire: 40,
      postRetirementReturn: 0.05,
      yearsInRetirement: 25,
    });
    expect(r.nestEgg).toBeGreaterThan(500000);
    expect(r.annualWithdrawal).toBeGreaterThan(0);
    expect(r.monthlyWithdrawal).toBeCloseTo(r.annualWithdrawal / 12, 5);
  });
});

describe("taxes", () => {
  it("estimates federal tax for a single filer", () => {
    const t = estimateFederalTax(50000);
    // taxable = 50000 - 14600 = 35400; spans the 10% and 12% brackets.
    expect(t.taxableIncome).toBe(35400);
    expect(t.federalTax).toBeGreaterThan(0);
    expect(t.marginalRate).toBe(0.12);
    expect(t.takeHomeAnnual).toBeLessThan(50000);
  });

  it("owes nothing below the standard deduction", () => {
    expect(estimateFederalTax(10000).federalTax).toBe(0);
  });
});

describe("credit score heuristic", () => {
  it("rewards on-time payments and low utilization", () => {
    const good = estimateCreditScore({ onTimePct: 100, utilizationPct: 5, ageYears: 10, recentInquiries: 0, accountTypes: 4 });
    const bad = estimateCreditScore({ onTimePct: 60, utilizationPct: 95, ageYears: 1, recentInquiries: 6, accountTypes: 1 });
    expect(good.score).toBeGreaterThan(bad.score);
    expect(good.score).toBeLessThanOrEqual(850);
    expect(bad.score).toBeGreaterThanOrEqual(300);
  });
});

describe("rent vs buy", () => {
  it("returns a recommendation", () => {
    const r = rentVsBuy({
      homePrice: 400000,
      downPayment: 40000,
      mortgageRate: 0.07,
      loanYears: 30,
      monthlyRent: 2000,
      years: 7,
    });
    expect(r.monthlyMortgage).toBeGreaterThan(0);
    expect(["rent", "buy", "close"]).toContain(r.recommendation);
  });
});

describe("income projection", () => {
  it("grows income each year", () => {
    const s = futureIncomeSeries(40000, 0.04, 5);
    expect(s[0]).toBe(40000);
    expect(s[5]).toBeGreaterThan(40000);
  });
});
