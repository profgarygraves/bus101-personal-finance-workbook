import { Link } from "react-router-dom";
import { useWorkbook } from "../data/store";
import { useI18n } from "../i18n/i18n";
import { getLocalizedModules, getLocalizedModule } from "../content/modules";
import { unitTheme, unitLabel } from "../content/units";
import { Card, Pill, SectionTitle, Field, Metric } from "../components/ui";
import { Ring } from "../components/charts";
import { formatCurrency, formatPercent } from "../lib/format";
import { computeWellness, wellnessBand } from "../lib/wellness";
import { recommendNextStep } from "../lib/nextStep";

function wellnessColor(score: number): string {
  if (score >= 80) return "#10b981";
  if (score >= 60) return "#6366f1";
  if (score >= 40) return "#f59e0b";
  return "#f43f5e";
}

export default function Dashboard() {
  const wb = useWorkbook((s) => s.workbook);
  const updateProfile = useWorkbook((s) => s.updateProfile);
  const t = useI18n((s) => s.t);
  const lang = useI18n((s) => s.lang);
  const MODULES = getLocalizedModules(lang);

  const completedCount = MODULES.filter((m) => wb.modules[m.id]?.status === "complete").length;
  const overall = MODULES.length ? completedCount / MODULES.length : 0;

  const wellness = computeWellness(wb);
  const nextStep = recommendNextStep(wb);
  const isWorking = ["student-part-time", "working-adult", "supporting-family"].includes(wb.profile.lifeStage);
  const hrs = parseFloat(wb.profile.hoursPerWeek ?? "");
  const rate = parseFloat(wb.profile.hourlyRate ?? "");
  const estMonthlyFromWork =
    Number.isFinite(hrs) && Number.isFinite(rate) && hrs > 0 && rate > 0 ? Math.round((hrs * rate * 52) / 12) : null;

  const byUnit = MODULES.reduce<Record<string, typeof MODULES>>((acc, m) => {
    (acc[m.unit] ??= []).push(m);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      {/* Hero */}
      <section className="overflow-hidden rounded-3xl bg-ink-900 p-6 text-white sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <Pill tone="dark">{t("hero.tag")}</Pill>
            <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
              {wb.profile.nickname ? `${t("hero.welcomeBack")}, ${wb.profile.nickname}.` : t("hero.welcome")}
            </h1>
            <p className="mt-2 text-sm text-slate-300">{t("hero.subtitle")}</p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
              <Metric value={`${completedCount}/${MODULES.length}`} label={t("stat.modules")} accent />
              <Metric value={String(wb.goals.length)} label={t("stat.goals")} />
              <Metric value={formatPercent(wb.profile.completeness)} label={t("stat.profile")} />
            </div>
          </div>
          <div className="grid shrink-0 place-items-center rounded-2xl bg-ink-800 p-4">
            <Ring value={overall} size={132} color="#34d399" label={formatPercent(overall)} sublabel={t("ring.course")} />
          </div>
        </div>
      </section>

      {nextStep && (
        <Link to={`/module/${nextStep.moduleId}`} className="block">
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-brand-300 bg-brand-50/60 p-4 transition hover:border-brand-400 hover:shadow-md">
            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-brand-700">{t("next.title")}</div>
              <div className="font-bold text-slate-900">
                {nextStep.moduleId} — {getLocalizedModule(nextStep.moduleId, lang)?.title ?? nextStep.title}
              </div>
              <div className="text-sm text-slate-600">{nextStep.reason}</div>
            </div>
            <span className="shrink-0 rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white">{t("next.go")}</span>
          </div>
        </Link>
      )}

      <Card>
        <div className="flex flex-wrap items-center gap-6">
          <Ring
            value={wellness.score / 100}
            size={120}
            stroke={13}
            color={wellnessColor(wellness.score)}
            label={String(wellness.score)}
            sublabel={t("wellness.of100")}
          />
          <div className="min-w-[240px] flex-1">
            <div className="mb-2 flex items-center justify-between">
              <SectionTitle>{t("wellness.title")}</SectionTitle>
              <Pill tone="indigo">{wellnessBand(wellness.score)}</Pill>
            </div>
            <div className="space-y-1.5">
              {wellness.factors.map((f) => (
                <div key={f.key}>
                  <div className="flex items-center justify-between text-xs">
                    <span className={f.present ? "text-slate-600" : "text-slate-400"}>
                      {f.label}
                      {!f.present && " · not yet"}
                    </span>
                    <span className="tnum text-slate-500">{f.present ? `${Math.round(f.value * 100)}%` : "—"}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${f.present ? f.value * 100 : 0}%`,
                        background: wellnessColor(wellness.score),
                        transition: "width 500ms ease",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            {wellness.topSuggestion && (
              <p className="mt-3 text-xs text-slate-500">💡 {t("wellness.opportunity")} {wellness.topSuggestion}</p>
            )}
          </div>
        </div>
      </Card>

      <Card className="border-brand-200 bg-brand-50/60">
        <SectionTitle>Your profile — powers smarter AI coaching</SectionTitle>
        <p className="mb-4 text-sm text-slate-600">
          The more you share, the more personalized your AI prompts become — from general tips to a step-by-step
          plan built around your real numbers.
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field
            label="Nickname"
            value={wb.profile.nickname}
            onChange={(e) => updateProfile({ nickname: e.target.value })}
            placeholder="e.g. Alex"
          />
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-slate-700">Life stage</span>
            <select
              value={wb.profile.lifeStage}
              onChange={(e) => updateProfile({ lifeStage: e.target.value as never })}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none"
            >
              <option value="unspecified">Choose one…</option>
              <option value="student-no-income">Student, no income</option>
              <option value="student-part-time">Student, part-time job</option>
              <option value="working-adult">Working adult</option>
              <option value="supporting-family">Supporting a family</option>
            </select>
          </label>
          <Field
            label="Monthly income (rough)"
            value={wb.profile.incomeRange}
            onChange={(e) => updateProfile({ incomeRange: e.target.value })}
            placeholder="e.g. $1,400/mo"
          />
          <Field
            label="ZIP code"
            inputMode="numeric"
            value={wb.profile.zipCode ?? ""}
            onChange={(e) => updateProfile({ zipCode: e.target.value })}
            placeholder="e.g. 92832"
            hint="Used to tailor local resources (credit unions, free tax help, 211)."
          />
        </div>

        {isWorking && (
          <div className="mt-4 border-t border-brand-200/60 pt-4">
            <p className="mb-3 text-sm font-semibold text-slate-700">Since you're working…</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Field
                label="Hours / week"
                inputMode="decimal"
                value={wb.profile.hoursPerWeek ?? ""}
                onChange={(e) => updateProfile({ hoursPerWeek: e.target.value })}
                placeholder="e.g. 20"
              />
              <Field
                label="Hourly rate ($)"
                inputMode="decimal"
                value={wb.profile.hourlyRate ?? ""}
                onChange={(e) => updateProfile({ hourlyRate: e.target.value })}
                placeholder="e.g. 18"
              />
              <Field
                label="Employer"
                value={wb.profile.employer ?? ""}
                onChange={(e) => updateProfile({ employer: e.target.value })}
                placeholder="e.g. Target"
              />
              <Field
                label="Job title"
                value={wb.profile.jobTitle ?? ""}
                onChange={(e) => updateProfile({ jobTitle: e.target.value })}
                placeholder="e.g. Sales associate"
              />
            </div>
            {estMonthlyFromWork != null && (
              <p className="mt-2 text-xs text-slate-500">
                Estimated from hours × rate: ~{formatCurrency(estMonthlyFromWork)}/mo before taxes.
              </p>
            )}
          </div>
        )}
      </Card>

      {wb.achievements.length > 0 && (
        <Card>
          <SectionTitle>🏅 Achievements</SectionTitle>
          <div className="flex flex-wrap gap-2">
            {wb.achievements.map((a) => (
              <span key={a} className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                {a}
              </span>
            ))}
          </div>
        </Card>
      )}

      {Object.entries(byUnit).map(([unit, mods]) => {
        const done = mods.filter((m) => wb.modules[m.id]?.status === "complete").length;
        const theme = unitTheme(unit);
        return (
          <section key={unit}>
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span aria-hidden className={`h-3 w-3 rounded-full ${theme.bar}`} />
                <SectionTitle>{unitLabel(unit, lang)}</SectionTitle>
              </div>
              <span className="tnum text-xs font-semibold text-slate-400">
                {done}/{mods.length}
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {mods.map((m) => {
                const status = wb.modules[m.id]?.status ?? "not-started";
                return (
                  <Link key={m.id} to={`/module/${m.id}`} className="group block">
                    <div
                      className={`relative h-full overflow-hidden rounded-2xl border bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg ${
                        status === "complete" ? "border-emerald-200" : "border-slate-200 hover:border-brand-300"
                      }`}
                    >
                      <span aria-hidden className={`absolute inset-y-0 left-0 w-1.5 ${theme.bar}`} />
                      <div className="mb-2 flex items-center justify-between">
                        <span className="tnum text-xs font-bold text-slate-400">{m.id}</span>
                        {status === "complete" ? (
                          <Pill tone="green">✓ Complete</Pill>
                        ) : status === "in-progress" ? (
                          <Pill tone="indigo">In progress</Pill>
                        ) : (
                          <Pill>Not started</Pill>
                        )}
                      </div>
                      <h3 className="font-bold text-slate-900 group-hover:text-brand-700">{m.title}</h3>
                      <p className="mt-1 text-sm text-slate-600">{m.blurb}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
