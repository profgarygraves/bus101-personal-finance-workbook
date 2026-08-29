import { useState } from "react";
import { useWorkbook } from "../data/store";
import { estimateFederalTax } from "../lib/planners";
import { Field, ResultStat, SaveButton } from "../components/ui";
import { Donut } from "../components/charts";
import { formatCurrency, formatPercent, num } from "../lib/format";
import { useCalc } from "../i18n/calc";

export default function TaxCalculator({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const tc = useCalc();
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
        <Field label={tc("tax.gross")} inputMode="decimal" value={gross} onChange={(e) => setGross(e.target.value)} />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <ResultStat value={`${formatCurrency(t.takeHomeMonthly)}/mo`} caption={tc("tax.takeHome")} />
          <div className="text-right text-xs text-slate-500">
            <div className="tnum">{tc("tax.effective")} <span className="font-semibold text-slate-700">{formatPercent(t.effectiveRate)}</span></div>
            <div className="tnum">{tc("tax.marginal")} <span className="font-semibold text-slate-700">{formatPercent(t.marginalRate)}</span></div>
          </div>
        </div>
        <div className="mt-4">
          <Donut
            segments={[
              { label: tc("tax.takeHomeLabel"), value: t.takeHomeAnnual, color: "#10b981" },
              { label: tc("tax.federal"), value: t.federalTax, color: "#f43f5e" },
            ]}
            centerLabel={formatCurrency(g)}
            centerSub={tc("tax.grossLabel")}
          />
        </div>
        <p className="mt-3 text-xs text-slate-500">{tc("tax.disclaimer")}</p>
      </div>

      <SaveButton onSave={save} />
    </div>
  );
}
