import { describe, it, expect } from "vitest";
import {
  futureValueOfDollar,
  presentValueOfDollar,
  futureValueOfAnnuity,
  presentValueOfAnnuity,
  tvmFactor,
  bondValue,
  monthlyLoanPayment,
  payoffMonths,
  netWorth,
  debtToIncome,
  projectFutureIncome,
} from "./finance";

/**
 * These fixtures come straight from the BUS 101 workbook's printed answer
 * keys (pp. 43-47). If the engine matches the instructor's published answers,
 * students can trust it as a drop-in replacement for the manual tables.
 */
describe("TVM matches BUS 101 answer keys", () => {
  it("Future Value of a Dollar (p.43)", () => {
    expect(futureValueOfDollar(5000, 0.1, 3)).toBeCloseTo(6655, 0);
    expect(futureValueOfDollar(3000, 0.12, 7)).toBeCloseTo(6632, 0);
    expect(futureValueOfDollar(4000, 0.12, 40)).toBeCloseTo(372204, -1);
  });

  it("Future Value of an Annuity (p.44)", () => {
    expect(futureValueOfAnnuity(5000, 0.1, 3)).toBeCloseTo(16550, 0);
    expect(futureValueOfAnnuity(3000, 0.12, 7)).toBeCloseTo(30267, -1);
    expect(futureValueOfAnnuity(2000, 0.08, 30)).toBeCloseTo(226566, -2);
  });

  it("Present Value of a Dollar (p.45)", () => {
    expect(presentValueOfDollar(5000, 0.1, 3)).toBeCloseTo(3757, 0);
    expect(presentValueOfDollar(100000, 0.1, 30)).toBeCloseTo(5730, -1);
  });

  it("Present Value of an Annuity (p.46)", () => {
    // Keys use 4-decimal table factors; our exact result matches within rounding.
    expect(Math.abs(presentValueOfAnnuity(5000, 0.1, 3) - 12435)).toBeLessThan(2);
    expect(Math.abs(presentValueOfAnnuity(3000, 0.05, 7) - 17359)).toBeLessThan(5);
  });

  it("exposes the printed table factors (Tables A-1..A-4)", () => {
    expect(tvmFactor("fvDollar", 0.1, 3)).toBeCloseTo(1.331, 4);
    expect(tvmFactor("pvDollar", 0.1, 3)).toBeCloseTo(0.7513, 4);
    expect(tvmFactor("fvAnnuity", 0.1, 3)).toBeCloseTo(3.31, 4);
    expect(tvmFactor("pvAnnuity", 0.1, 3)).toBeCloseTo(2.4869, 4);
  });
});

describe("Bond valuation matches BUS 101 answer key (p.47)", () => {
  it("$25,000 face, 10% coupon, 30yr at various market rates", () => {
    expect(bondValue(25000, 0.1, 0.05, 30)).toBeCloseTo(44216, -2);
    expect(bondValue(25000, 0.1, 0.08, 30)).toBeCloseTo(30630, -2);
    expect(bondValue(25000, 0.1, 0.12, 30)).toBeCloseTo(20973, -2);
  });

  it("$100,000 face, 7% coupon, 10yr at various market rates", () => {
    expect(bondValue(100000, 0.07, 0.06, 10)).toBeCloseTo(107360, -2);
    expect(bondValue(100000, 0.07, 0.1, 10)).toBeCloseTo(81562, -2);
  });
});

describe("Loans and payoff", () => {
  it("computes a standard amortized payment", () => {
    // $20,000 auto loan, 6% APR, 5 years ~ $386.66/mo
    expect(monthlyLoanPayment(20000, 0.06, 5)).toBeCloseTo(386.66, 1);
  });

  it("pays off a credit card and accrues interest", () => {
    const r = payoffMonths(2000, 0.18, 100);
    expect(r.months).toBeGreaterThan(0);
    expect(r.months).toBeLessThan(30);
    expect(r.totalInterest).toBeGreaterThan(0);
  });

  it("flags a payment that never covers interest", () => {
    const r = payoffMonths(2000, 0.18, 20); // interest alone is $30/mo
    expect(r.months).toBe(Infinity);
  });
});

describe("Net worth and ratios", () => {
  it("subtracts liabilities from assets", () => {
    const r = netWorth({ assets: { cash: 1000, savings: 5000 }, liabilities: { card: 2000 } });
    expect(r.totalAssets).toBe(6000);
    expect(r.totalLiabilities).toBe(2000);
    expect(r.netWorth).toBe(4000);
  });

  it("computes debt-to-income", () => {
    expect(debtToIncome(800, 2000)).toBeCloseTo(0.4, 5);
    expect(debtToIncome(800, 0)).toBe(0);
  });
});

describe("Future income projection (BUS 101 example p.33)", () => {
  it("$25,000 with 4% raises over 3 years ~ $28,123", () => {
    // Workbook rounds the 1.1249 factor; exact value is $28,121.60.
    expect(Math.abs(projectFutureIncome(25000, 0.04, 3) - 28123)).toBeLessThan(2);
  });
});
