import * as path from "node:path";

import { defineConfig } from "vitest/config";

import { unitTimeouts } from "./vitest.timeout-budget.ts";
import { testWorkers } from "./vitest.test-lock.ts";

// `bkit tests run` hands every gate a folder in BKIT_TEST_REPORT_DIR and counts the
// failing test cases in the JUnit files written there. One file per vitest process,
// so the unit and integration runs of one gate never overwrite each other.
// `default` is named in both cases: with no reporters set, Vitest prints only failures when an
// AI agent starts the run, so a long run is silent and a hung one looks the same.
const reportDir = process.env.BKIT_TEST_REPORT_DIR;
const reporting = reportDir
  ? {
      reporters: ["default", "junit"],
      outputFile: { junit: path.join(reportDir, `vitest-${process.pid}.xml`) },
    }
  : {
      reporters:
        process.env.GITHUB_ACTIONS === "true" ? ["default", "github-actions"] : ["default"],
    };

export default defineConfig({
  test: {
    include: [
      ".bkit/core/engine/**/*.test.ts",
      ".bkit/core/engine/**/*.integration.test.ts",
      "scripts/harvest/**/*.test.ts",
    ],
    // Strip inherited GIT_* env vars in every worker so temp-repo git ops can
    // never hit the real repo when the suite runs from a git hook (see
    // vitest.setup.ts for the 2026-07-13 branch-hijack incident).
    setupFiles: ["./vitest.setup.ts"],
    globalSetup: ["./vitest.test-lock.ts"],
    ...testWorkers(),
    // Unit-tier limits: strict under CI, a fixed multiple elsewhere (vitest.timeout-budget.ts).
    // vitest.setup.ts re-applies the tier per test file.
    ...unitTimeouts(),
    ...reporting,
    // Report-only coverage — dogfoods the bkit-stub:coverage scaffold shipped to
    // consumers. json-summary + json are load-bearing: vitest-coverage-report-action
    // reads coverage-summary.json and coverage-final.json. No thresholds here, so the
    // integration run stays report-only; the unit floor lives in vitest.unit.config.ts.
    coverage: {
      provider: "v8",
      // "text" pins skipFull: false explicitly — vitest 4.x auto-forces skipFull:
      // true on it under AI-agent detection (std-env `isAgent`, e.g. CLAUDECODE),
      // which silently drops any 100%-covered file's row from the printed table
      // (json-summary/json data is unaffected either way). Without this override,
      // an agent running `pnpm test:coverage:unit` sees a shorter table than a
      // human running the identical command — e.g. render/trackers.ts (100% branch)
      // vanishes from the report though it's fully measured.
      reporter: [["text", { skipFull: false }], "json-summary", "json"],
      reportOnFailure: true,
    },
  },
});
