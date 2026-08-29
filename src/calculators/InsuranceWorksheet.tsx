import { useState } from "react";
import { useWorkbook } from "../data/store";
import { SaveButton } from "../components/ui";
import { useCalc } from "../i18n/calc";

const COVERAGES = [
  { id: "health", tk: "ins.health", nk: "ins.healthNote" },
  { id: "auto", tk: "ins.auto", nk: "ins.autoNote" },
  { id: "renters", tk: "ins.renters", nk: "ins.rentersNote" },
  { id: "life", tk: "ins.life", nk: "ins.lifeNote" },
  { id: "disability", tk: "ins.disability", nk: "ins.disabilityNote" },
];

// Stored value stays English (used by the plan summary); label is translated.
const LEVELS = ["Need now", "Later", "N/A"] as const;
type Level = (typeof LEVELS)[number];
const LEVEL_KEY: Record<Level, string> = { "Need now": "ins.needNow", Later: "ins.later", "N/A": "ins.na" };

export default function InsuranceWorksheet({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const tc = useCalc();
  const [picks, setPicks] = useState<Record<string, Level>>({});

  const save = () => setModuleInput(moduleId, "insurance", { priorities: picks });

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">{tc("ins.intro")}</p>
      <div className="space-y-2">
        {COVERAGES.map((c) => (
          <div key={c.id} className="flex flex-col gap-2 rounded-xl border border-slate-200 p-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="font-semibold text-slate-800">{tc(c.tk)}</div>
              <div className="text-xs text-slate-500">{tc(c.nk)}</div>
            </div>
            <div className="flex gap-1">
              {LEVELS.map((lvl) => {
                const active = picks[c.id] === lvl;
                return (
                  <button
                    key={lvl}
                    onClick={() => setPicks({ ...picks, [c.id]: lvl })}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      active
                        ? lvl === "Need now"
                          ? "bg-rose-500 text-white"
                          : lvl === "Later"
                            ? "bg-amber-400 text-ink-900"
                            : "bg-slate-300 text-slate-700"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {tc(LEVEL_KEY[lvl])}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <SaveButton onSave={save} />
    </div>
  );
}
