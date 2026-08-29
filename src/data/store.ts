/**
 * store.ts — the single global state container (Zustand). Holds the workbook,
 * autosaves every change to localStorage, and exposes typed actions used by
 * every screen. No data leaves the device.
 */
import { create } from "zustand";
import {
  createEmptyWorkbook,
  emptyModuleProgress,
  type Goal,
  type ModuleProgress,
  type Profile,
  type Workbook,
} from "./types";
import { loadWorkbook, saveWorkbook, clearWorkbook } from "./persistence";

function now(): string {
  return new Date().toISOString();
}

/** Profile completeness drives AI prompt quality (beginner -> advanced). */
export function computeCompleteness(wb: Workbook): number {
  let filled = 0;
  const total = 5;
  if (wb.profile.nickname.trim()) filled++;
  if (wb.profile.lifeStage !== "unspecified") filled++;
  if (wb.profile.incomeRange.trim()) filled++;
  if (wb.goals.length > 0) filled++;
  const modulesTouched = Object.values(wb.modules).some((m) => m.status !== "not-started");
  if (modulesTouched) filled++;
  return Math.round((filled / total) * 100) / 100;
}

interface WorkbookState {
  workbook: Workbook;
  initialized: boolean;
  init: () => void;
  reset: () => void;
  importWorkbook: (wb: Workbook) => void;

  updateProfile: (patch: Partial<Profile>) => void;
  addGoal: (goal: Goal) => void;
  updateGoal: (id: string, patch: Partial<Goal>) => void;
  removeGoal: (id: string) => void;

  getModule: (moduleId: string) => ModuleProgress;
  setModuleInput: (moduleId: string, key: string, value: unknown) => void;
  addReflection: (moduleId: string, text: string) => void;
  addAiResponse: (
    moduleId: string,
    entry: ModuleProgress["aiResponses"][number]
  ) => void;
  setModuleScore: (moduleId: string, score: number) => void;
  completeModule: (moduleId: string) => void;

  award: (achievement: string) => void;
  recordNetWorth: (value: number) => void;
}

/** Mutate the workbook, stamp updatedAt + completeness, persist, and return new state. */
function commit(wb: Workbook): Workbook {
  const next: Workbook = { ...wb, updatedAt: now() };
  next.profile = { ...next.profile, completeness: computeCompleteness(next) };
  saveWorkbook(next);
  return next;
}

export const useWorkbook = create<WorkbookState>((set, get) => ({
  workbook: createEmptyWorkbook(now()),
  initialized: false,

  init: () => {
    const loaded = loadWorkbook();
    set({ workbook: loaded ?? createEmptyWorkbook(now()), initialized: true });
  },

  reset: () => {
    clearWorkbook();
    set({ workbook: createEmptyWorkbook(now()) });
  },

  importWorkbook: (wb) => set({ workbook: commit(wb) }),

  updateProfile: (patch) =>
    set((s) => ({ workbook: commit({ ...s.workbook, profile: { ...s.workbook.profile, ...patch } }) })),

  addGoal: (goal) =>
    set((s) => ({ workbook: commit({ ...s.workbook, goals: [...s.workbook.goals, goal] }) })),

  updateGoal: (id, patch) =>
    set((s) => ({
      workbook: commit({
        ...s.workbook,
        goals: s.workbook.goals.map((g) => (g.id === id ? { ...g, ...patch } : g)),
      }),
    })),

  removeGoal: (id) =>
    set((s) => ({
      workbook: commit({ ...s.workbook, goals: s.workbook.goals.filter((g) => g.id !== id) }),
    })),

  getModule: (moduleId) => get().workbook.modules[moduleId] ?? emptyModuleProgress(),

  setModuleInput: (moduleId, key, value) =>
    set((s) => {
      const m = s.workbook.modules[moduleId] ?? emptyModuleProgress();
      const updated: ModuleProgress = {
        ...m,
        status: m.status === "not-started" ? "in-progress" : m.status,
        startedAt: m.startedAt ?? now(),
        inputs: { ...m.inputs, [key]: value },
      };
      return { workbook: commit({ ...s.workbook, modules: { ...s.workbook.modules, [moduleId]: updated } }) };
    }),

  addReflection: (moduleId, text) =>
    set((s) => {
      const m = s.workbook.modules[moduleId] ?? emptyModuleProgress();
      const updated: ModuleProgress = {
        ...m,
        status: m.status === "not-started" ? "in-progress" : m.status,
        startedAt: m.startedAt ?? now(),
        reflections: [...m.reflections, text],
      };
      return { workbook: commit({ ...s.workbook, modules: { ...s.workbook.modules, [moduleId]: updated } }) };
    }),

  addAiResponse: (moduleId, entry) =>
    set((s) => {
      const m = s.workbook.modules[moduleId] ?? emptyModuleProgress();
      const updated: ModuleProgress = { ...m, aiResponses: [...m.aiResponses, entry] };
      return { workbook: commit({ ...s.workbook, modules: { ...s.workbook.modules, [moduleId]: updated } }) };
    }),

  setModuleScore: (moduleId, score) =>
    set((s) => {
      const m = s.workbook.modules[moduleId] ?? emptyModuleProgress();
      const updated: ModuleProgress = { ...m, score };
      return { workbook: commit({ ...s.workbook, modules: { ...s.workbook.modules, [moduleId]: updated } }) };
    }),

  completeModule: (moduleId) =>
    set((s) => {
      const m = s.workbook.modules[moduleId] ?? emptyModuleProgress();
      const updated: ModuleProgress = {
        ...m,
        status: "complete",
        startedAt: m.startedAt ?? now(),
        completedAt: now(),
      };
      return { workbook: commit({ ...s.workbook, modules: { ...s.workbook.modules, [moduleId]: updated } }) };
    }),

  award: (achievement) =>
    set((s) => {
      if (s.workbook.achievements.includes(achievement)) return s;
      return { workbook: commit({ ...s.workbook, achievements: [...s.workbook.achievements, achievement] }) };
    }),

  recordNetWorth: (value) =>
    set((s) => {
      const date = now().slice(0, 10);
      // Replace an existing same-day snapshot so daily re-saves don't pile up.
      const history = s.workbook.netWorthHistory.filter((p) => p.date !== date);
      return {
        workbook: commit({ ...s.workbook, netWorthHistory: [...history, { date, value }] }),
      };
    }),
}));
