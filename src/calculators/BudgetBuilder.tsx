import { useState } from "react";
import { useWorkbook } from "../data/store";
import { ResultStat, SaveButton } from "../components/ui";
import { Donut, Ring, type Segment } from "../components/charts";
import { formatCurrency, formatPercent, num } from "../lib/format";

const INCOME_FIELDS = ["Job / wages", "Financial aid", "Family support", "Other income"];
const EXPENSE_FIELDS = [
  "Rent / housing",
  "Utilities & phone",
  "Groceries",
  "Dining out",
  "Transportation",
  "Insurance",
  "Debt payments",
  "Subscriptions",
  "Fun / other",
];

export default function BudgetBuilder({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const [income, setIncome] = useState<Record<string, string>>({});
  const [expenses, setExpenses] = useState<Record<string, string>>({});

  const sum = (o: Record<string, string>) => Object.values(o).reduce((a, v) => a + num(v), 0);
  const totalIncome = sum(income);
  const totalExpenses = sum(expenses);
  const surplus = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? Math.max(0, surplus) / totalIncome : 0;

  // Top expense categories for the donut (skip zeros).
  const expenseSegments: Segment[] = EXPENSE_FIELDS.map((f) => ({ label: f, value: num(expenses[f]) }))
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
        <Column title="Monthly income" fields={INCOME_FIELDS} values={income} onChange={setIncome} />
        <Column title="Monthly expenses" fields={EXPENSE_FIELDS} values={expenses} onChange={setExpenses} />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <ResultStat
            value={formatCurrency(Math.abs(surplus))}
            caption={surplus < 0 ? "Monthly deficit" : "Monthly surplus"}
            tone={surplus < 0 ? "danger" : "money"}
          />
          <Ring value={savingsRate} size={104} color="#10b981" label={formatPercent(savingsRate)} sublabel="Savings rate" />
        </div>

        {expenseSegments.length > 0 && (
          <div className="mt-4 border-t border-slate-200 pt-4">
            <Donut segments={expenseSegments} centerLabel={formatCurrency(totalExpenses)} centerSub="Expenses" />
          </div>
        )}

        <p className="mt-3 text-xs text-slate-500">
          50/30/20 guide: aim for ~50% needs, ~30% wants, ~20% to savings &amp; debt payoff.
        </p>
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
}: {
  title: string;
  fields: string[];
  values: Record<string, string>;
  onChange: (v: Record<string, string>) => void;
}) {
  return (
    <div>
      <h4 className="mb-2 font-semibold text-slate-800">{title}</h4>
      <div className="space-y-2">
        {fields.map((f) => (
          <label key={f} className="flex items-center justify-between gap-2 text-sm">
            <span className="text-slate-600">{f}</span>
            <input
              inputMode="decimal"
              value={values[f] ?? ""}
              onChange={(e) => onChange({ ...values, [f]: e.target.value })}
              placeholder="0"
              aria-label={f}
              className="tnum w-28 rounded-lg border border-slate-300 px-2 py-1 text-right focus:border-brand-500 focus:outline-none"
            />
          </label>
        ))}
      </div>
    </div>
  );
}
