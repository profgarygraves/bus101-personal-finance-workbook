/**
 * promptEngine.ts — the centerpiece of the AI strategy. The app never calls an
 * LLM itself; instead it assembles a high-quality, personalized prompt the
 * student copies into their own AI tool (ChatGPT / Claude / Gemini / Copilot).
 *
 * Prompt quality scales with how much the student has told us: the more of the
 * profile and module inputs are filled in, the higher the tier and the more
 * context we inject. This is the "progressive prompt quality" framework.
 */
import type { ModuleDef } from "../content/modules";
import type { Workbook, LifeStage } from "../data/types";

export type PromptTier = "beginner" | "intermediate" | "advanced";

/** Map profile completeness (0..1) to a prompt tier. */
export function selectTier(completeness: number): PromptTier {
  if (completeness < 0.34) return "beginner";
  if (completeness < 0.67) return "intermediate";
  return "advanced";
}

const LIFE_STAGE_LABEL: Record<LifeStage, string> = {
  unspecified: "a college student",
  "student-no-income": "a full-time community college student with no regular income",
  "student-part-time": "a community college student working part-time",
  "working-adult": "a working adult taking a college finance course",
  "supporting-family": "a college student who is also helping support a family",
};

/** Build a short context paragraph from whatever the student has shared. */
function buildContext(wb: Workbook, module: ModuleDef): string {
  const p = wb.profile;
  const bits: string[] = [];
  bits.push(`I'm ${LIFE_STAGE_LABEL[p.lifeStage]}`);
  if (p.incomeRange.trim()) bits.push(`my income is about ${p.incomeRange}`);
  if (p.jobTitle?.trim() || p.employer?.trim()) {
    const role = p.jobTitle?.trim() ? `as a ${p.jobTitle.trim()}` : "";
    const at = p.employer?.trim() ? ` at ${p.employer.trim()}` : "";
    bits.push(`I work ${role}${at}`.trim());
  }
  if (p.hoursPerWeek?.trim() && p.hourlyRate?.trim()) {
    bits.push(`about ${p.hoursPerWeek.trim()} hrs/week at $${p.hourlyRate.trim()}/hr`);
  }
  if (p.fieldOfStudy?.trim()) bits.push(`I'm studying ${p.fieldOfStudy.trim()}`);
  if (p.educationGoal?.trim()) bits.push(`my education goal is: ${p.educationGoal.trim()}`);
  if (p.careerInterest?.trim()) bits.push(`I'm interested in a career in ${p.careerInterest.trim()}`);
  if (p.zipCode?.trim()) bits.push(`I'm near ZIP ${p.zipCode.trim()}`);
  if (p.moneyPersonality?.trim()) bits.push(`my money personality is "${p.moneyPersonality.trim()}"`);

  // Pull this module's saved exercise inputs into the context.
  const mod = wb.modules[module.id];
  if (mod && Object.keys(mod.inputs).length > 0) {
    const inputSummary = Object.entries(mod.inputs)
      .map(([k, v]) => `${k}: ${formatValue(v)}`)
      .join(", ");
    if (inputSummary) bits.push(`my numbers for this exercise are (${inputSummary})`);
  }

  // Reference a top goal if one exists.
  const goal = wb.goals.find((g) => g.smartValidated) ?? wb.goals[0];
  if (goal?.text) {
    const deadline = goal.targetDate ? ` by ${goal.targetDate}` : "";
    const cost = goal.cost != null ? ` (about $${goal.cost.toLocaleString()})` : "";
    bits.push(`one of my goals is: "${goal.text}"${cost}${deadline}`);
  }
  return bits.join("; ") + ".";
}

function formatValue(v: unknown): string {
  if (typeof v === "number") return v.toLocaleString();
  if (v && typeof v === "object") return JSON.stringify(v);
  return String(v);
}

export interface BuiltPrompt {
  tier: PromptTier;
  text: string;
}

/**
 * Assemble the prompt. `tierOverride` lets the UI offer "simpler" / "more
 * detailed" variants regardless of completeness. `lang` makes the AI respond
 * in the student's chosen language.
 */
export function buildPrompt(
  module: ModuleDef,
  wb: Workbook,
  tierOverride?: PromptTier,
  lang: "en" | "es" = "en"
): BuiltPrompt {
  const tier = tierOverride ?? selectTier(wb.profile.completeness);
  const asks = module.aiAsks.map((a) => `- ${a}`).join("\n");
  const languageLine = lang === "es" ? " Respóndeme en español." : "";
  const audience =
    "Explain things simply, define any finance jargon, and remember this is for learning — not professional financial advice." +
    languageLine;

  let text: string;
  if (tier === "beginner") {
    // Minimal personal data: keep it general and educational.
    text = `I'm taking a personal finance course. Help me with ${module.aiTopic}.

Please:
${asks}

${audience}`;
  } else if (tier === "intermediate") {
    text = `I'm taking a personal finance course and working on "${module.title}". A bit about me: ${buildContext(
      wb,
      module
    )}

Help me with ${module.aiTopic}. Please:
${asks}

${audience}`;
  } else {
    // Rich context: ask for a concrete, personalized plan and a risk check.
    text = `I'm taking a personal finance course and working on "${module.title}". Here is my situation: ${buildContext(
      wb,
      module
    )}

Act as my personal finance coach for ${module.aiTopic}. Please:
${asks}
- Give me a concrete, step-by-step plan that uses my actual numbers.
- Point out the single biggest risk or blind spot in my plan.

${audience}`;
  }

  return { tier, text };
}
