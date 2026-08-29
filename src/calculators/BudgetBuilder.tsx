import { useState } from "react";
import { useWorkbook } from "../data/store";
import { ResultStat, SaveButton } from "../components/ui";
import { Donut, Ring, type Segment } from "../components/charts";
import { formatCurrency, formatPercent, num } from "../lib/format";
import { useCalc } from "../i18n/calc";

const INCOME_FIELDS = [
  { key: "Job / wages", tk: "bud.job" },
  { key: "Financial aid", tk: "bud.aid" },
  { key: "Family support", tk: "bud.family" },
  { key: "Other income", tk: "bud.otherIncome" },
];
const EXPENSE_FIELDS = [
  { key: "Rent / housing", tk: "bud.rent" },
  { key: "Utilities & phone", tk: "bud.utilities" },
  { key: "Groceries", tk: "bud.groceries" },
  { key: "Dining out", tk: "bud.dining" },
  { key: "Transportation", tk: "bud.transport" },
  { key: "Insurance", tk: "bud.insurance" },
  { key: "Debt payments", tk: "bud.debt" },
  { key: "Subscriptions", tk: "bud.subs" },
  { key: "Fun / other", tk: "bud.fun" },
];

export default function BudgetBuilder({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const tc = useCalc();
  const [income, setIncome] = useState<Record<string, string>>({});
  const [expenses, setExpenses] = useState<Record<string, string>>({});

  const sum = (o: Record<string, string>) => Object.values(o).reduce((a, v) => a + num(v), 0);
  const totalIncome = sum(income);
  const totalExpenses = sum(expenses);
  const surplus = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? Math.max(0, surplus) / totalIncome : 0;

  const expenseSegments: Segment[] = EXPENSE_FIELDS.map((f) => ({ label: tc(f.tk), value: num(expenses[f.key]) }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);

  const save = () =>
    setModuleInput(moduleId, "budget", {
      totalIncome: Math.round(totalIncome),
      totalExpenses: Math.round(totalExpenses),
      surplus: Math.round(surplus),
      savingsRatePct: Math.round(savingsRate * 100),
    });

  return (
    <div className="space-y-4">
      <div className="grid gap-6 sm:grid-cols-2">
        <Column title={tc("bud.incomeTitle")} fields={INCOME_FIELDS} values={income} onChange={setIncome} tc={tc} />
        <Column title={tc("bud.expensesTitle")} fields={EXPENSE_FIELDS} values={expenses} onChange={setExpenses} tc={tc} />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <ResultStat
            value={formatCurrency(Math.abs(surplus))}
            caption={surplus < 0 ? tc("bud.deficit") : tc("bud.surplus")}
            tone={surplus < 0 ? "danger" : "money"}
          />
          <Ring value={savingsRate} size={104} color="#10b981" label={formatPercent(savingsRate)} sublabel={tc("bud.savingsRate")} />
        </div>

        {expenseSegments.length > 0 && (
          <div className="mt-4 border-t border-slate-200 pt-4">
            <Donut segments={expenseSegments} centerLabel={formatCurrency(totalExpenses)} centerSub={tc("bud.expenses")} />
          </div>
        )}

        <p className="mt-3 text-xs text-slate-500">{tc("bud.guide")}</p>
      </div>

      <SaveButton onSave={save} />
    </div>
  );
}

function Column({
  title,
  fields,
  values,
  onChange,
  tc,
}: {
  title: string;
  fields: { key: string; tk: string }[];
  values: Record<string, string>;
  onChange: (v: Record<string, string>) => void;
  tc: (k: string) => string;
}) {
  return (
    <div>
      <h4 className="mb-2 font-semibold text-slate-800">{title}</h4>
      <div className="space-y-2">
        {fields.map((f) => (
          <label key={f.key} className="flex items-center justify-between gap-2 text-sm">
            <span className="text-slate-600">{tc(f.tk)}</span>
            <input
              inputMode="decimal"
              value={values[f.key] ?? ""}
              onChange={(e) => onChange({ ...values, [f.key]: e.target.value })}
              placeholder="0"
              aria-label={tc(f.tk)}
              className="tnum w-28 rounded-lg border border-slate-300 px-2 py-1 text-right focus:border-brand-500 focus:outline-none"
            />
          </label>
        ))}
      </div>
    </div>
  );
}
