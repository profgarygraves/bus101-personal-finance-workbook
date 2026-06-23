import { useRef, useState } from "react";
import { importWorkbookFromText } from "../data/persistence";
import type { Workbook } from "../data/types";
import { MODULES } from "../content/modules";
import { Card, Button, SectionTitle, Pill } from "../components/ui";
import { Ring } from "../components/charts";
import WorkbookReport from "../components/WorkbookReport";
import { formatPercent } from "../lib/format";

export default function Instructor() {
  const [wb, setWb] = useState<Workbook | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const onFile = async (file: File) => {
    try {
      setErr(null);
      setWb(importWorkbookFromText(await file.text()));
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Could not read that file.");
      setWb(null);
    }
  };

  const completed = wb ? MODULES.filter((m) => wb.modules[m.id]?.status === "complete").length : 0;
  const overall = wb && MODULES.length ? completed / MODULES.length : 0;
  const quizzes = wb
    ? MODULES.map((m) => wb.modules[m.id]?.score).filter((s): s is number => typeof s === "number")
    : [];
  const avgQuiz = quizzes.length ? quizzes.reduce((a, b) => a + b, 0) / quizzes.length : null;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Instructor Mode</h1>
        <p className="text-sm text-slate-500">
          Import a student's exported workbook file to review their progress, calculations, reflections, and AI
          coaching. Files are read locally — nothing is uploaded.
        </p>
      </div>

      <Card>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onFile(f);
            e.target.value = "";
          }}
        />
        <Button onClick={() => fileRef.current?.click()}>Import a student file (.json)</Button>
        {err && <p className="mt-3 rounded-lg bg-rose-50 p-2 text-sm text-rose-700">{err}</p>}
      </Card>

      {wb && (
        <>
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <SectionTitle>{wb.profile.nickname || "Student"} — at a glance</SectionTitle>
                <div className="flex flex-wrap gap-2 text-sm">
                  <Pill tone="indigo">{completed}/{MODULES.length} modules complete</Pill>
                  {avgQuiz != null && <Pill tone="green">Avg quiz {formatPercent(avgQuiz)}</Pill>}
                  <Pill>{wb.goals.length} goals</Pill>
                  <Pill>Profile {formatPercent(wb.profile.completeness)}</Pill>
                </div>
              </div>
              <Ring value={overall} size={96} color="#6366f1" label={formatPercent(overall)} sublabel="Course" />
            </div>
          </Card>

          {/* Rubric / assignment checklist */}
          <Card>
            <SectionTitle>Module completion</SectionTitle>
            <div className="grid gap-1.5 sm:grid-cols-2">
              {MODULES.map((m) => {
                const status = wb.modules[m.id]?.status ?? "not-started";
                return (
                  <div key={m.id} className="flex items-center justify-between rounded-lg border border-slate-100 px-3 py-1.5 text-sm">
                    <span className="text-slate-700">
                      <span className="tnum mr-2 text-xs text-slate-400">{m.id}</span>
                      {m.title}
                    </span>
                    {status === "complete" ? (
                      <span className="text-xs font-bold text-emerald-600">✓</span>
                    ) : status === "in-progress" ? (
                      <span className="text-xs font-semibold text-brand-600">◐</span>
                    ) : (
                      <span className="text-xs text-slate-300">○</span>
                    )}
                  </div>
                );
              })}
            </div>
          </Card>

          <WorkbookReport wb={wb} />
        </>
      )}
    </div>
  );
}
