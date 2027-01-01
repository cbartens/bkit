Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A project's own Vitest reporter refuses a run, and the copied changed-files gate now passes it, because `related` drops that reporter and `named` then leaves the file out
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs:579` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs:579-584` passes `--reporter=default --reporter=json` when `BKIT_TEST_REPORT_DIR` is unset, and a `--reporter` argument replaces the config's `reporters`. `bkit tests changed` does not set that variable (`.bkit/core/engine/commands/workflow/tests-changed.ts`, the `runGateUnderLock` call), so this is the path build and debug agents take. Observed with Vitest 5.1.2 and a config whose reporter sets exit code 1 for a file that ran no test: the old `related` arguments exit 1, the new ones exit 0 and the JSON report says `passed`. TASK 2 of the plan asks that `related` keeps every reporter it has today.
  - **DONE WHEN:** without `BKIT_TEST_REPORT_DIR`, the template's `related` run also runs the reporters the project's Vitest config sets, so a reporter that fails the run fails the gate; the JSON report is still written, and a file it shows as passed still runs once
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `the template gate keeps the reporters the project configures` fails on the template gate exiting 0, with the installed Vitest in a scratch repository whose configured reporter sets exit code 1 for a file that ran no test

<!-- bkit:task 1 end -->
