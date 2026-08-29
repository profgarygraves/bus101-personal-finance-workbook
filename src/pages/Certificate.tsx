import { Link } from "react-router-dom";
import { useWorkbook } from "../data/store";
import { MODULES } from "../content/modules";
import { Button } from "../components/ui";
import { computeWellness, wellnessBand } from "../lib/wellness";

export default function Certificate() {
  const wb = useWorkbook((s) => s.workbook);
  const completed = MODULES.filter((m) => wb.modules[m.id]?.status === "complete").length;
  const wellness = computeWellness(wb);
  const date = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div>
          <Link to="/portfolio" className="text-sm font-semibold text-brand-700">
            ← Back to Plan
          </Link>
          <h1 className="text-2xl font-extrabold text-slate-900">Your Certificate</h1>
        </div>
        <Button onClick={() => window.print()}>Print / Save as PDF</Button>
      </div>

      {/* The certificate itself */}
      <div className="mx-auto max-w-2xl rounded-2xl border-4 border-double border-brand-400 bg-white p-8 text-center shadow-sm">
        <div className="text-xs font-bold uppercase tracking-[0.3em] text-brand-600">Personal Finance Workbook</div>
        <div className="mt-6 text-sm uppercase tracking-widest text-slate-400">Certificate of Completion</div>
        <div className="mt-4 text-lg text-slate-600">This certifies that</div>
        <div className="mt-2 border-b border-slate-200 pb-2 text-3xl font-extrabold text-slate-900">
          {wb.profile.nickname || "________________"}
        </div>
        <p className="mx-auto mt-6 max-w-md text-slate-700">
          has completed <strong>{completed}</strong> of {MODULES.length} modules of the BUS 101 Personal Finance
          Workbook, building a personal financial plan with goals, budget, and a path forward.
        </p>

        <div className="mt-6 flex justify-center gap-10">
          <div>
            <div className="tnum text-2xl font-extrabold text-brand-600">{wellness.score}</div>
            <div className="text-xs text-slate-500">Wellness score</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-emerald-600">{wellnessBand(wellness.score)}</div>
            <div className="text-xs text-slate-500">Standing</div>
          </div>
        </div>

        <div className="mt-8 flex items-end justify-between">
          <div className="text-left">
            <div className="border-t border-slate-300 pt-1 text-xs text-slate-500">Date</div>
            <div className="text-sm text-slate-700">{date}</div>
          </div>
          <div aria-hidden className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-emerald-400 text-lg text-ink-950">
            ◈
          </div>
          <div className="text-right">
            <div className="border-t border-slate-300 pt-1 text-xs text-slate-500">Course</div>
            <div className="text-sm text-slate-700">BUS 101 · Fullerton College</div>
          </div>
        </div>
      </div>

      <p className="text-center text-xs text-slate-400 print:hidden">
        Educational milestone — not an official transcript or credential.
      </p>
    </div>
  );
}
