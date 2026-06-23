import { defineConfig } from "vitest/config";

// The finance engine tests are pure TypeScript (no DOM), so no plugins needed.
export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
