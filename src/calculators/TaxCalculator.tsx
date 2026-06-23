import { useState } from "react";
import { useWorkbook } from "../data/store";
import { estimateFederalTax } from "../lib/planners";
import { Field, ResultStat, SaveButton } from "../components/ui";
import { Donut } from "../components/charts";
import { formatCurrency, formatPercent, num } from "../lib/format";

export default function TaxCalculator({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const [gross, setGross] = useState("45000");
  const g = num(gross);
  const t = estimateFederalTax(g);

  const save = () =>
    setModuleInput(moduleId, "tax", {
      grossAnnual: g,
      federalTax: Math.round(t.federalTax),
      takeHomeMonthly: Math.round(t.takeHomeMonthly),
      effectiveRatePct: Math.round(t.effectiveRate * 100),
    });

  return (
    <div className="space-y-4">
      <div className="max-w-xs">
        <Field label="Gross annual income ($)" inputMode="decimal" value={gross} onChange={(e) => setGross(e.target.value)} />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <ResultStat value={`${formatCurrency(t.takeHomeMonthly)}/mo`} caption="estimated take-home pay" />
          <div className="text-right text-xs text-slate-500">
            <div className="tnum">Effective rate <span className="font-semibold text-slate-700">{formatPercent(t.effectiveRate)}</span></div>
            <div className="tnum">Marginal rate <span className="font-semibold text-slate-700">{formatPercent(t.marginalRate)}</span></div>
          </div>
        </div>
        <div className="mt-4">
          <Donut
            segments={[
              { label: "Take-home", value: t.takeHomeAnnual, color: "#10b981" },
              { label: "Federal tax", value: t.federalTax, color: "#f43f5e" },
            ]}
            centerLabel={formatCurrency(g)}
            centerSub="Gross"
          />
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Educational estimate: 2024 federal brackets, single filer, standard deduction. Excludes state tax and FICA.
        </p>
      </div>

      <SaveButton onSave={save} />
    </div>
  );
}
