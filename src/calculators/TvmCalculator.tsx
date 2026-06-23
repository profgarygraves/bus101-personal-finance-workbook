import { useState } from "react";
import { useWorkbook } from "../data/store";
import {
  tvmFactor,
  futureValueOfDollar,
  presentValueOfDollar,
  futureValueOfAnnuity,
  presentValueOfAnnuity,
  type TvmFactorKind,
} from "../lib/finance";
import { Field, ResultStat, SaveButton } from "../components/ui";
import { GrowthArea } from "../components/charts";
import { formatCurrency, num } from "../lib/format";

const KINDS: { id: TvmFactorKind; label: string; isAnnuity: boolean; isFuture: boolean; verb: string }[] = [
  { id: "fvDollar", label: "Future Value of a Dollar", isAnnuity: false, isFuture: true, verb: "grows to" },
  { id: "fvAnnuity", label: "Future Value of an Annuity", isAnnuity: true, isFuture: true, verb: "grows to" },
  { id: "pvDollar", label: "Present Value of a Dollar", isAnnuity: false, isFuture: false, verb: "is worth today" },
  { id: "pvAnnuity", label: "Present Value of an Annuity", isAnnuity: true, isFuture: false, verb: "is worth today" },
];

export default function TvmCalculator({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const [kind, setKind] = useState<TvmFactorKind>("fvAnnuity");
  const [amount, setAmount] = useState("200");
  const [ratePct, setRatePct] = useState("8");
  const [years, setYears] = useState("40");

  const kindDef = KINDS.find((k) => k.id === kind)!;
  const amt = num(amount);
  const rate = num(ratePct) / 100;
  const n = Math.max(0, Math.round(num(years)));
  const factor = tvmFactor(kind, rate, n);

  const compute = (k: TvmFactorKind, periods: number) =>
    k === "fvDollar"
      ? futureValueOfDollar(amt, rate, periods)
      : k === "pvDollar"
        ? presentValueOfDollar(amt, rate, periods)
        : k === "fvAnnuity"
          ? futureValueOfAnnuity(amt, rate, periods)
          : presentValueOfAnnuity(amt, rate, periods);

  const result = compute(kind, n);

  // Year-by-year series for the growth chart (future-value modes only).
  const series = kindDef.isFuture ? Array.from({ length: n + 1 }, (_, t) => compute(kind, t)) : [];
  const contributed = kindDef.isAnnuity ? amt * n : amt;
  const growth = result - contributed;

  const save = () =>
    setModuleInput(moduleId, "tvm", { kind, amount: amt, ratePct: num(ratePct), years: n, result: Math.round(result) });

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="mb-1 block text-sm font-medium text-slate-700">Calculation type</span>
        <select
          value={kind}
          onChange={(e) => setKind(e.target.value as TvmFactorKind)}
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none"
        >
          {KINDS.map((k) => (
            <option key={k.id} value={k.id}>
              {k.label}
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field
          label={kindDef.isAnnuity ? "Payment each year ($)" : "Amount ($)"}
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <Field label="Interest rate (%)" inputMode="decimal" value={ratePct} onChange={(e) => setRatePct(e.target.value)} />
        <Field label="Years" inputMode="numeric" value={years} onChange={(e) => setYears(e.target.value)} />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <ResultStat value={formatCurrency(result)} caption={`${formatCurrency(amt)} × table factor ${factor.toFixed(4)}`} />
          {kindDef.isFuture && (
            <div className="text-right text-xs text-slate-500">
              <div className="tnum">
                You put in <span className="font-semibold text-slate-700">{formatCurrency(contributed)}</span>
              </div>
              <div className="tnum">
                Growth <span className="font-semibold text-emerald-600">+{formatCurrency(growth)}</span>
              </div>
            </div>
          )}
        </div>

        {kindDef.isFuture && series.length > 1 && (
          <div className="mt-3">
            <GrowthArea values={series} xLabel={`Over ${n} years at ${num(ratePct)}%`} />
          </div>
        )}
      </div>

      <SaveButton onSave={save} />
    </div>
  );
}
