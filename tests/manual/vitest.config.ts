import { defineConfig } from "vitest/config";

// Tests run by hand: `pnpm exec vitest run --config tests/manual/vitest.config.ts`. They are named
// `*.manual.ts`, so no `*.test.ts` run picks them up. To put one back in the normal run, move it to
// `.bkit/core/engine/audits/` and name it `*.integration.test.ts`.
export default defineConfig({
  test: {
    // Pinned so `include` resolves against this folder, not the caller's.
    root: import.meta.dirname,
    include: ["*.manual.ts"],
    testTimeout: 600_000,
    fileParallelism: false,
    reporters: ["default"],
  },
});
