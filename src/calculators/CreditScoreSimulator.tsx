import { useState } from "react";
import { useWorkbook } from "../data/store";
import { estimateCreditScore } from "../lib/planners";
import { SaveButton } from "../components/ui";
import { Ring } from "../components/charts";
import { useCalc } from "../i18n/calc";

function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="block">
      <span className="mb-1 flex items-center justify-between text-sm font-medium text-slate-700">
        <span>{label}</span>
        <span className="tnum text-slate-500">
          {value}
          {suffix}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
        className="w-full accent-indigo-600"
      />
    </label>
  );
}

const BAND_KEY: Record<string, string> = {
  Exceptional: "band.exceptional",
  "Very good": "band.veryGood",
  Good: "band.good",
  Fair: "band.fair",
  Poor: "band.poor",
};

export default function CreditScoreSimulator({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const tc = useCalc();
  const [onTimePct, setOnTime] = useState(95);
  const [utilizationPct, setUtil] = useState(30);
  const [ageYears, setAge] = useState(3);
  const [recentInquiries, setInq] = useState(1);
  const [accountTypes, setTypes] = useState(2);

  const est = estimateCreditScore({ onTimePct, utilizationPct, ageYears, recentInquiries, accountTypes });
  const ringValue = (est.score - 300) / 550;
  const color = est.score >= 740 ? "#10b981" : est.score >= 670 ? "#6366f1" : est.score >= 580 ? "#fbbf24" : "#f43f5e";

  const save = () =>
    setModuleInput(moduleId, "creditScore", { onTimePct, utilizationPct, ageYears, recentInquiries, accountTypes, score: est.score, band: est.band });

  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-500">{tc("cs.intro")}</p>
      <div className="grid gap-6 sm:grid-cols-2 sm:items-center">
        <div className="space-y-4">
          <Slider label={tc("cs.onTime")} value={onTimePct} min={0} max={100} suffix="%" onChange={setOnTime} />
          <Slider label={tc("cs.util")} value={utilizationPct} min={0} max={100} suffix="%" onChange={setUtil} />
          <Slider label={tc("cs.age")} value={ageYears} min={0} max={20} suffix={` ${tc("c.yrs")}`} onChange={setAge} />
          <Slider label={tc("cs.inquiries")} value={recentInquiries} min={0} max={6} onChange={setInq} />
          <Slider label={tc("cs.types")} value={accountTypes} min={1} max={4} onChange={setTypes} />
        </div>
        <div className="grid place-items-center rounded-2xl bg-slate-50 p-4">
          <Ring value={ringValue} size={160} stroke={14} color={color} label={String(est.score)} sublabel={tc(BAND_KEY[est.band] ?? "band.good")} />
          <p className="mt-2 text-center text-xs text-slate-500">{tc("cs.range")}</p>
        </div>
      </div>
      <SaveButton onSave={save} />
    </div>
  );
}
