/**
 * nextStep.ts — recommends what the student should do next, using their saved
 * numbers when there's a clear signal, otherwise the next unfinished module.
 * Turns 21 modules into a guided path.
 */
import { MODULES } from "../content/modules";
import type { Workbook } from "../data/types";

export interface NextStep {
  moduleId: string;
  title: string;
  reason: string;
}

export function recommendNextStep(wb: Workbook): NextStep | null {
  const done = (id: string) => wb.modules[id]?.status === "complete";
  const input = (id: string, key: string): any => wb.modules[id]?.inputs?.[key];
  const title = (id: string) => MODULES.find((m) => m.id === id)?.title ?? id;

  // Signal-driven priorities (only surface if that module isn't done yet).
  const budget = input("M2", "budget") ?? input("M3", "budget");
  if (budget && typeof budget.surplus === "number" && budget.surplus < 0 && !done("M2")) {
    return { moduleId: "M2", title: title("M2"), reason: "Your budget shows a monthly deficit — let's fix your cash flow first." };
  }

  const debt = input("M6", "debtPayoff");
  if (debt && debt.months == null && !done("M6")) {
    return { moduleId: "M6", title: title("M6"), reason: "Your payoff budget is below your minimums — let's build a workable plan." };
  }

  const credit = input("M5", "creditScore");
  if (credit && typeof credit.score === "number" && credit.score < 620 && !done("M5")) {
    return { moduleId: "M5", title: title("M5"), reason: "A few habits could lift your credit score — see how." };
  }

  // Otherwise: the first module that isn't complete.
  const next = MODULES.find((m) => wb.modules[m.id]?.status !== "complete");
  if (!next) return null;
  const started = wb.modules[next.id]?.status === "in-progress";
  return {
    moduleId: next.id,
    title: next.title,
    reason: started ? "Pick up where you left off." : "Continue your plan with the next module.",
  };
}
