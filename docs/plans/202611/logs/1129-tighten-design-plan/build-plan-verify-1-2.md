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

- `docs/plans/202611/logs/1129-tighten-design-plan/build-plan-verify-1-1.md` (attempt 1): `Verdict: CONCERNS`, `Failures: 1`, `Fixable: true`, `Tasks: 1, 3, 4`. Task 2 failed `not-green` because line 354 of `.bkit/core/engine/tools/instructions.test.ts` called `checkClauses([entry], CORPUS)` against the full `CORPUS`.
- `docs/plans/202611/logs/1129-tighten-design-plan/build-plan-gaps-remediate-1-1-log.md`: `Verdict: FAIL` (`BLOCKED — Gap 1`), because a code step may not rewrite a planned `TEST FIRST` test of unticked Task 2.
- `docs/plans/202611/logs/1129-tighten-design-plan/build-decision-1-1.md`: owner selected `A` (`Fix now`, `assumed: false`, `fixTask: 5`), scheduling takeover Task 5 to fix the test assertion.

## Notes

- **Test-first audit (`build-tests-green-1-2.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - **Already landed (no gap):** Task 2 `.bkit/core/engine/tools/instructions.test.ts` `"plan-runbook-tasks requires packing groups within caps"` — passed at the group's red, accepted by the tests step because `.bkit/instructions.md` § `plan-runbook-tasks` (lines 3884-3898) and all nine prompt carriers were already updated and synced on this branch in commit `105fe2472` before Task 2 blocked on the earlier `checkClauses([entry], CORPUS)` call.
  - **Taken over (judged sound, no gap):** Task 5 `.bkit/core/engine/tools/instructions.test.ts` `"plan-runbook-tasks requires packing groups within caps"` — taken over from Task 2 and rewritten to replace `checkClauses([entry], CORPUS)` with `checkClauses(CLAUSES, CORPUS).filter((f) => f.clause === entry.name)`. Judged against Task 5's `DONE WHEN`, Task 5's `TEST FIRST`, and both Task 2 and Task 5 `Derived Test Matrix` rows: the test retains all assertions on `within the per-group plan caps your Context names`, no `(default N)` literals, packing into fewest groups, 0-test docs/rebuild tail group prohibition, retired wording, all 9 prompt carriers, `where-used` mode, and `carriersLine`, while checking `plan-runbook-tasks` carrier drift without triggering 855 `unlistedShared` false positives on unrelated clauses.
- **TASK 1 (satisfied):** `.bkit/core/.bkit/workflows.md` § When to Run and `.bkit/core/.bkit/trackers.md` § Issue shapes state the upfront 2-3 bounded questions rule (independent of attended/unattended mode, with no unscheduled mid-workflow pauses and keeping scheduled decision points such as `/bkit-design` Step 3 — Grill), the `change`-shape + `next:build` default for settled single-PR work, explicit `/bkit-plan` and `/bkit-design` triggers, and group packing within `bkit.workflows.tasks` caps. Confirmed 0 internal tracker issue numbers with corroborated `git grep -nE '#[0-9]+'` and `command grep -nE '#[0-9]+'` (known-hit check matched `#1129`, `#1123`, `#260` in `docs/plans/202611/1129-tighten-design-plan-plan.md`); static `pnpm bkit:lint:prose` exited 0 (0 errors, 3 pre-existing warnings across 152 files).
- **TASK 2 (satisfied):** `.bkit/instructions.md` § `plan-runbook-tasks` moves the prior text into its `retired` block and adds group-packing and 0-test docs/rebuild tail-group rules while keeping `within the per-group plan caps your Context names` with no `(default N)` literals; all 9 prompt carriers are synced; `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0 with no findings; unit suite `.bkit/core/engine/tools/instructions.test.ts` passed (112/112 tests).
- **TASK 3 (satisfied):** `PlanProblem["kind"]`, `"plan-check"` `output.problems`, and `checkPlanText` in `.bkit/core/engine/commands/workflow/tests.ts` implement `"packing"` for adjacent non-empty unticked groups whose combined tasks and `TEST FIRST` tests fit within `caps`, skipping cap-exceeding splits and groups with any `[x]` task; `.bkit/core/workflows/bkit-build.md` Step 4 routes `packing` to `@bkit-build-plan-convert`; `.bkit/core/.bkit/workflows.md` and `.bkit/instructions.md` are synced (`instructions.ts` exited 0); all 3 Task 3 planned tests are `red` → `passed` in `build-tests-green-1-2.md`; unit tests passed (`tests.test.ts` 254/254, `challenge.test.ts` 43/43, `tasks.test.ts` 52/52).
- **TASK 4 (satisfied):** Static `pnpm bkit:check:dist` exited 0 (`dist/commands/workflow/tests.js` matches compiled source) and `pnpm bkit check` exited 0 (`0 write(s) would occur`, confirming `.bkit/workflows.md`, `.bkit/trackers.md`, `.bkit/version` and host mirrors have no drift); unit suites passed across all render tests (`hosts.test.ts`, `models.test.ts`, `parts.test.ts` 9/9, `trackers.test.ts` 107/107) and `workflow-shape.test.ts` (355/355; 1004/1004 total across the 8 named unit test files run via `pnpm bkit:test:file`).
- **TASK 5 (satisfied):** `.bkit/core/engine/tools/instructions.test.ts` line 354 checks `checkClauses(CLAUSES, CORPUS).filter((f) => f.clause === entry.name)` instead of `checkClauses([entry], CORPUS)`; unit suite `.bkit/core/engine/tools/instructions.test.ts` passed (112/112 tests including `plan-runbook-tasks requires packing groups within caps`) and `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0.
- **Matrix & docs coverage:** All 5 `Derived Test Matrix` rows map to verified, passing unit tests across Tasks 2, 3, and 5; canonical docs and rendered mirrors are in sync.

## Identified Gaps Log

None

