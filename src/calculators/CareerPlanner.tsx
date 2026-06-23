import { useWorkbook } from "../data/store";
import { Field } from "../components/ui";

/**
 * CareerPlanner — captures the student's degree/major and career interest into
 * their profile. The AI coach in this module then uses them to recommend next
 * jobs/careers (see M17's aiAsks). moduleId is part of the calculator contract
 * but this writes to the shared profile.
 */
export default function CareerPlanner(_props: { moduleId: string }) {
  const profile = useWorkbook((s) => s.workbook.profile);
  const updateProfile = useWorkbook((s) => s.updateProfile);

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        Tell us what you're studying and the kind of work that interests you. Your AI coach below will use this to
        recommend career paths and the income you can project.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Degree / major you're pursuing"
          value={profile.fieldOfStudy ?? ""}
          onChange={(e) => updateProfile({ fieldOfStudy: e.target.value })}
          placeholder="e.g. Business Administration"
        />
        <Field
          label="Career field that interests you"
          value={profile.careerInterest ?? ""}
          onChange={(e) => updateProfile({ careerInterest: e.target.value })}
          placeholder="e.g. Marketing, healthcare, IT…"
        />
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-sm font-medium text-slate-700">Your education goal</span>
          <select
            value={profile.educationGoal ?? ""}
            onChange={(e) => updateProfile({ educationGoal: e.target.value })}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none"
          >
            <option value="">Choose one…</option>
            <option value="Certificate / job skills">Certificate / job skills</option>
            <option value="Associate degree">Associate degree</option>
            <option value="Transfer to a 4-year university">Transfer to a 4-year university</option>
            <option value="Bachelor's degree">Bachelor's degree</option>
            <option value="Graduate / professional school">Graduate / professional school</option>
            <option value="Still exploring">Still exploring</option>
          </select>
        </label>
      </div>
      <div className="rounded-xl bg-brand-50 p-3 text-sm text-slate-700">
        💡 Next, generate the AI prompt below — it will recommend 3–5 careers that fit
        {profile.fieldOfStudy?.trim() ? ` your ${profile.fieldOfStudy.trim()} studies` : " your degree"} with typical
        pay and next steps.
      </div>
    </div>
  );
}
