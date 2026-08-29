import { useWorkbook } from "../data/store";
import { Field } from "../components/ui";
import { useCalc } from "../i18n/calc";

const EDU_GOALS: { value: string; tk: string }[] = [
  { value: "Certificate / job skills", tk: "car.goal.cert" },
  { value: "Associate degree", tk: "car.goal.assoc" },
  { value: "Transfer to a 4-year university", tk: "car.goal.transfer" },
  { value: "Bachelor's degree", tk: "car.goal.bachelor" },
  { value: "Graduate / professional school", tk: "car.goal.grad" },
  { value: "Still exploring", tk: "car.goal.exploring" },
];

/**
 * CareerPlanner — captures the student's degree/major and career interest into
 * their profile. The AI coach in this module then uses them to recommend next
 * jobs/careers (see M17's aiAsks). moduleId is part of the calculator contract
 * but this writes to the shared profile.
 */
export default function CareerPlanner(_props: { moduleId: string }) {
  const profile = useWorkbook((s) => s.workbook.profile);
  const updateProfile = useWorkbook((s) => s.updateProfile);
  const tc = useCalc();

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">{tc("car.intro")}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label={tc("car.degree")}
          value={profile.fieldOfStudy ?? ""}
          onChange={(e) => updateProfile({ fieldOfStudy: e.target.value })}
          placeholder="e.g. Business Administration"
        />
        <Field
          label={tc("car.interest")}
          value={profile.careerInterest ?? ""}
          onChange={(e) => updateProfile({ careerInterest: e.target.value })}
          placeholder="e.g. Marketing, healthcare, IT…"
        />
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-sm font-medium text-slate-700">{tc("car.eduGoal")}</span>
          <select
            value={profile.educationGoal ?? ""}
            onChange={(e) => updateProfile({ educationGoal: e.target.value })}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none"
          >
            <option value="">{tc("car.chooseOne")}</option>
            {EDU_GOALS.map((g) => (
              <option key={g.value} value={g.value}>
                {tc(g.tk)}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="rounded-xl bg-brand-50 p-3 text-sm text-slate-700">
        {tc("car.tip1")}{" "}
        {profile.fieldOfStudy?.trim() ? `${profile.fieldOfStudy.trim()} ${tc("car.tip2")}` : tc("car.tip3")}{" "}
        {tc("car.tip4")}
      </div>
    </div>
  );
}
