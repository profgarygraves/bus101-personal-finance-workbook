import { useState } from "react";
import { useWorkbook } from "../data/store";
import { debtPayoffPlan, type Debt } from "../lib/planners";
import { Button, ResultStat, SaveButton } from "../components/ui";
import { formatCurrency, num } from "../lib/format";
import { useCalc } from "../i18n/calc";

type Row = { name: string; balance: string; apr: string; minPayment: string };

export default function DebtPayoffCalculator({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const tc = useCalc();
  const [rows, setRows] = useState<Row[]>(() => [
    { name: tc("debt.cardA"), balance: "2000", apr: "22", minPayment: "40" },
    { name: tc("debt.cardB"), balance: "1000", apr: "13", minPayment: "25" },
  ]);
  const [budget, setBudget] = useState("300");
  const [strategy, setStrategy] = useState<"avalanche" | "snowball">("avalanche");

  const debts: Debt[] = rows.map((r) => ({
    name: r.name || "Debt",
    balance: num(r.balance),
    apr: num(r.apr),
    minPayment: num(r.minPayment),
  }));
  const plan = debtPayoffPlan(debts, num(budget), strategy);

  const update = (i: number, key: keyof Row, v: string) =>
    setRows(rows.map((r, idx) => (idx === i ? { ...r, [key]: v } : r)));
  const addRow = () => setRows([...rows, { name: "", balance: "", apr: "", minPayment: "" }]);
  const removeRow = (i: number) => setRows(rows.filter((_, idx) => idx !== i));

  const save = () =>
    setModuleInput(moduleId, "debtPayoff", {
      strategy,
      monthlyBudget: num(budget),
      months: Number.isFinite(plan.months) ? plan.months : null,
      totalInterest: Number.isFinite(plan.totalInterest) ? Math.round(plan.totalInterest) : null,
      order: plan.order,
    });

  const years = Math.floor(plan.months / 12);
  const remMonths = plan.months % 12;

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {(["avalanche", "snowball"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setStrategy(s)}
            className={`rounded-xl px-3 py-2 text-sm font-semibold capitalize ${
              strategy === s ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-700"
            }`}
          >
            {tc(`debt.${s}`)}
            <span className="ml-1 text-xs font-normal opacity-80">
              {s === "avalanche" ? tc("debt.leastCost") : tc("debt.mostMotivation")}
            </span>
          </button>
        ))}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-slate-500">
              <th className="pb-1">{tc("debt.colDebt")}</th>
              <th className="pb-1">{tc("debt.colBalance")}</th>
              <th className="pb-1">{tc("debt.colApr")}</th>
              <th className="pb-1">{tc("debt.colMin")}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td className="pr-2 py-1">
                  <input value={r.name} onChange={(e) => update(i, "name", e.target.value)} aria-label={`Debt ${i + 1} name`} className="w-32 rounded-lg border border-slate-300 px-2 py-1" />
                </td>
                <td className="pr-2 py-1">
                  <input value={r.balance} onChange={(e) => update(i, "balance", e.target.value)} inputMode="decimal" aria-label={`Debt ${i + 1} balance`} className="tnum w-24 rounded-lg border border-slate-300 px-2 py-1 text-right" />
                </td>
                <td className="pr-2 py-1">
                  <input value={r.apr} onChange={(e) => update(i, "apr", e.target.value)} inputMode="decimal" aria-label={`Debt ${i + 1} APR`} className="tnum w-16 rounded-lg border border-slate-300 px-2 py-1 text-right" />
                </td>
                <td className="pr-2 py-1">
                  <input value={r.minPayment} onChange={(e) => update(i, "minPayment", e.target.value)} inputMode="decimal" aria-label={`Debt ${i + 1} minimum`} className="tnum w-20 rounded-lg border border-slate-300 px-2 py-1 text-right" />
                </td>
                <td>
                  {rows.length > 1 && (
                    <button onClick={() => removeRow(i)} aria-label="Remove debt" className="px-2 text-slate-400 hover:text-rose-600">
                      ✕
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Button variant="secondary" onClick={addRow}>
        {tc("debt.add")}
      </Button>

      <div className="max-w-xs">
        <label className="mb-1 block text-sm font-medium text-slate-700">{tc("debt.budget")}</label>
        <input value={budget} onChange={(e) => setBudget(e.target.value)} inputMode="decimal" aria-label={tc("debt.budget")} className="tnum w-full rounded-xl border border-slate-300 px-3 py-2.5" />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        {plan.feasible ? (
          <div className="flex flex-wrap items-end justify-between gap-4">
            <ResultStat
              value={years > 0 ? `${years}y ${remMonths}m` : `${plan.months} ${tc("debt.months")}`}
              caption={tc("debt.timeToFree")}
              tone="ink"
            />
            <div className="text-right text-sm">
              <div className="tnum text-slate-600">
                {tc("debt.totalInterest")} <span className="font-bold text-rose-600">{formatCurrency(plan.totalInterest)}</span>
              </div>
              {plan.order.length > 0 && <div className="mt-1 text-xs text-slate-500">{tc("debt.order")} {plan.order.join(" → ")}</div>}
            </div>
          </div>
        ) : (
          <p className="text-sm font-semibold text-rose-600">{tc("debt.infeasible")}</p>
        )}
      </div>

      <SaveButton onSave={save} />
    </div>
  );
}
