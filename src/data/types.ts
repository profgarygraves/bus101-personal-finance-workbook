/**
 * types.ts — the shape of a student's workbook. This object is what lives in
 * localStorage and what gets exported/imported as a JSON file. It is the
 * app's entire "database" (there is no server).
 */

export const SCHEMA_VERSION = "1.0.0";

export type GoalCategory = "career" | "community" | "education" | "family" | "personal";

export interface Goal {
  id: string;
  category: GoalCategory;
  text: string;
  cost: number | null;
  targetDate: string | null; // ISO date
  monthlyBudget: number | null;
  /** true once it has a specific amount + deadline (SMART). */
  smartValidated: boolean;
  /** Module the goal was created in (for organizing the master list by topic). */
  sourceModule?: string;
}

export type ModuleStatus = "not-started" | "in-progress" | "complete";

export interface AiResponse {
  promptTier: "beginner" | "intermediate" | "advanced";
  prompt: string;
  response: string;
  savedAt: string;
}

export interface ModuleProgress {
  status: ModuleStatus;
  /** Calculator/exercise inputs, keyed by exercise id. */
  inputs: Record<string, unknown>;
  reflections: string[];
  aiResponses: AiResponse[];
  /** Knowledge-check score, 0..1, or null if not taken. */
  score: number | null;
  startedAt: string | null;
  completedAt: string | null;
}

export type LifeStage =
  | "unspecified"
  | "student-no-income"
  | "student-part-time"
  | "working-adult"
  | "supporting-family";

export interface Profile {
  nickname: string;
  lifeStage: LifeStage;
  incomeRange: string; // e.g. "$0-1000/mo"
  /** 0..1 — drives AI prompt tier. Recomputed from how much is filled in. */
  completeness: number;
  // Employment details (collected when the student is working).
  employer?: string;
  jobTitle?: string;
  hoursPerWeek?: string;
  hourlyRate?: string;
  // Education / career direction (used by the M17 career recommender).
  fieldOfStudy?: string;
  careerInterest?: string;
  educationGoal?: string;
  // Location — powers localized resources (find a nearby credit union, VITA site, 211, etc.).
  zipCode?: string;
  // Money personality (from the M0 quiz) — tailors the AI coach's tone.
  moneyPersonality?: string;
}

export interface PortfolioBlock {
  moduleId: string;
  title: string;
  /** Rendered summary content for the compiled Financial Plan. */
  summary: string;
}

export interface Workbook {
  schemaVersion: string;
  exportedAt: string | null;
  createdAt: string;
  updatedAt: string;
  profile: Profile;
  goals: Goal[];
  modules: Record<string, ModuleProgress>;
  achievements: string[];
  /** Net-worth snapshots over the term, for a trajectory chart. */
  netWorthHistory: { date: string; value: number }[];
  portfolio: {
    blocks: PortfolioBlock[];
    compiledAt: string | null;
  };
}

export function emptyModuleProgress(): ModuleProgress {
  return {
    status: "not-started",
    inputs: {},
    reflections: [],
    aiResponses: [],
    score: null,
    startedAt: null,
    completedAt: null,
  };
}

export function createEmptyWorkbook(now: string): Workbook {
  return {
    schemaVersion: SCHEMA_VERSION,
    exportedAt: null,
    createdAt: now,
    updatedAt: now,
    profile: {
      nickname: "",
      lifeStage: "unspecified",
      incomeRange: "",
      completeness: 0,
    },
    goals: [],
    modules: {},
    achievements: [],
    netWorthHistory: [],
    portfolio: { blocks: [], compiledAt: null },
  };
}
