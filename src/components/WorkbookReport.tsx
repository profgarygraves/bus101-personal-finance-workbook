/**
 * WorkbookReport — read-only rendering of a complete workbook. Shared by the
 * student Portfolio (local data) and Instructor Mode (an imported file) so
 * both show the same assembled work.
 */
import type { Workbook, GoalCategory, Goal } from "../data/types";
import { MODULES, goalTopicLabel } from "../content/modules";
import { summarizeModuleInputs } from "../lib/summarize";
import { formatCurrency, formatPercent } from "../lib/format";

function groupGoalsByTopic(goals: Goal[]): [string, { goal: Goal; index: number }[]][] {
  const map = new Map<string, { goal: Goal; index: number }[]>();
  goals.forEach((goal, index) => {
    const topic = goalTopicLabel(goal.sourceModule);
    if (!map.has(topic)) map.set(topic, []);
    map.get(topic)!.push({ goal, index });
  });
  return Array.from(map.entries());
}

const CATEGORY_LABEL: Record<GoalCategory, string> = {
  career: "Career",
  community: "Community",
  education: "Education",
  family: "Family",
  personal: "Personal",
};

export default function WorkbookReport({ wb }: { wb: Workbook }) {
  const completed = MODULES.filter((m) => wb.modules[m.id]?.status === "complete").length;
  const overall = MODULES.length ? completed / MODULES.length : 0;

  return (
    <div className="space-y-6">
      <header className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-xl font-extrabold text-slate-900">
          Financial Plan — {wb.profile.nickname || "Student"}
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          {completed}/{MODULES.length} modules complete ({formatPercent(overall)}) · {wb.goals.length} goals ·{" "}
          last updated {new Date(wb.updatedAt).toLocaleDateString()}
        </p>
      </header>

      {/* Goals */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h3 className="mb-3 font-bold text-slate-900">Goals</h3>
        {wb.goals.length === 0 ? (
          <p className="text-sm text-slate-500">No goals recorded yet.</p>
        ) : (
          <div className="space-y-3">
            {groupGoalsByTopic(wb.goals).map(([topic, items]) => (
              <div key={topic}>
                <h4 className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-400">{topic}</h4>
                <ul className="space-y-1.5 text-sm">
                  {items.map(({ goal: g, index }) => (
                    <li key={g.id} className="flex flex-wrap items-baseline gap-x-2">
                      <span className="tnum rounded bg-brand-100 px-1.5 py-0.5 text-xs font-bold text-brand-700">
                        G{String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-slate-600">
                        {CATEGORY_LABEL[g.category]}
                      </span>
                      <span className="font-medium text-slate-800">{g.text}</span>
                      <span className="tnum text-xs text-slate-500">
                        {g.cost != null && `· ${formatCurrency(g.cost)}`} {g.targetDate && `· by ${g.targetDate}`}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Module-by-module */}
      {MODULES.map((m) => {
        const p = wb.modules[m.id];
        if (!p || p.status === "not-started") return null;
        const summary = summarizeModuleInputs(p.inputs);
        return (
          <section key={m.id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">
                <span className="tnum mr-2 text-xs text-slate-400">{m.id}</span>
                {m.title}
              </h3>
              <span className={`text-xs font-bold ${p.status === "complete" ? "text-emerald-600" : "text-brand-600"}`}>
                {p.status === "complete" ? "✓ Complete" : "In progress"}
                {p.score != null && ` · quiz ${formatPercent(p.score)}`}
              </span>
            </div>

            {summary.length > 0 && (
              <ul className="mb-2 list-disc space-y-0.5 pl-5 text-sm text-slate-700">
                {summary.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            )}

            {p.reflections.length > 0 && (
              <div className="mt-2">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">Reflections</div>
                {p.reflections.map((r, i) => {
                  const [question, ...rest] = r.split("\n");
                  const answer = rest.join(" ").trim();
                  return (
                    <div key={i} className="mt-1.5">
                      <div className="text-sm font-semibold italic text-slate-500">{question}</div>
                      {answer && <div className="text-sm text-slate-800">{answer}</div>}
                    </div>
                  );
                })}
              </div>
            )}

            {p.aiResponses.length > 0 && (
              <div className="mt-2">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  AI coaching ({p.aiResponses.length})
                </div>
                {p.aiResponses.map((a, i) => (
                  <p key={i} className="mt-1 whitespace-pre-wrap text-sm text-slate-600">
                    {a.response}
                  </p>
                ))}
              </div>
            )}
          </section>
        );
      })}

      <p className="text-xs text-slate-400">Educational use only — not professional financial or legal advice.</p>
    </div>
  );
}
