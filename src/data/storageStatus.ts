/**
 * storageStatus.ts — tracks whether a save to localStorage failed (e.g. the
 * browser's storage quota is full). The persistence layer flags this via
 * getState() (no React hook needed); Layout shows a banner so a student is
 * never silently losing work.
 */
import { create } from "zustand";

interface StorageStatus {
  failed: boolean;
  dismissed: boolean;
  setFailed: (failed: boolean) => void;
  dismiss: () => void;
}

export const useStorageStatus = create<StorageStatus>((set) => ({
  failed: false,
  dismissed: false,
  setFailed: (failed) => set(failed ? { failed: true } : { failed: false, dismissed: false }),
  dismiss: () => set({ dismissed: true }),
}));
