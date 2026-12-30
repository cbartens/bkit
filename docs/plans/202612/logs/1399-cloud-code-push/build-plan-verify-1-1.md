Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

All five tasks meet their `DONE WHEN`. The checks below ran on Claude on the web as `root` (user id 0), without the `setpriv` prefix, with the stand-in `rm` first on `PATH`.

**The group gate will fail on `bkit:slop:delta`, and the fix needs the owner.**

- I reran `bkit ci slop`: exit 1, 15 added lines, 3 net findings, all `structure.duplicate-function-signatures`. They are on the wrapper template, its `scripts/ci/` copy and `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs`.
- The plan requires that fixture, and it is a third copy of the wrapper's functions.
- The code step proposes adding the fixture's path to `ignores` in `slop-scan.config.json`. That is a sensitive file, and `build-decision-1-1.md` does not list it, so nobody has approved the edit. The code step correctly did not make it.
- It is not logged as a gap: no `DONE WHEN` or `TEST FIRST` names this check, and the workflow routes the group gate.

**Checks run for this report:**

- TASK 1: the guard test passes with the real `process.cpuUsage` forced past 200 ms on every read. The whole file passes 75 of 75 without that.
- TASK 2:
  - `pnpm bkit:test:awake`: 43 passed, 1 skipped (macOS only).
  - The Ctrl-C test passes with a `ps` that takes 350 ms longer.
  - `core.integration.test.ts` and `test-file-script.integration.test.ts` pass, and `pnpm bkit:check:dist` exits 0.
  - Both copies of the wrapper, and both copies of its test, are identical. The 6.4.0 fixture and the `v6.2.0` text have the two hashes added to `SHIPPED_AWAKE_HASHES`.
  - The packed run was not repeated. I inspected the folders the code step left: the tarball holds the current wrapper and `dist/install/modules/core.js`, both upgraded projects (from 6.2.0 and 6.4.0) hold the new wrapper, and `bkit check`, rerun in each, exits 0.
- TASK 3: `husky-pre-push.integration.test.ts` passes 156 of 156 with a folder holding a stand-in `direnv` added to `PATH`.
- TASK 4: `machine-lock.integration.test.ts` passes 118 of 118, including both grandchild tests. By reading, `pidAlive` returns `true` for any state other than `Z`.
- TASK 5: all 16 permission tests pass, each confirmed by name. `package-json.test.ts` passes, and `bkit-gate-changed.test.mjs` passes 25 of 25. The six `package.json` script keys match the approved text.

**Limits:**

- The one skip in the `commands` run is an existing `skipIf` for `root` in `run-facts.test.ts`, not one of the 16 tests.
- The macOS-only assertion test did not run, so its changed line is checked by reading only.
- No whole push has used the new test start yet. The plan leaves that proof to the run's last push.

**Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven.

**Sensitive files:** every sensitive edit in the diff is listed in `build-decision-1-1.md`, accepted by the owner on 29 December 2026 ("Q19 A, Q20 A").

## Identified Gaps Log

None

