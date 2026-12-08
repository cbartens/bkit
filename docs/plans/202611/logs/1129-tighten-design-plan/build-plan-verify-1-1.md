Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 3, 4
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

- **TASK 1 (satisfied):** `.bkit/core/.bkit/workflows.md` § When to Run and `.bkit/core/.bkit/trackers.md` § Issue shapes state the upfront 2-3 question rule (independent of live attendance, no unscheduled mid-workflow pauses), the `change`-shape + `next:build` default for settled single-PR work, explicit `/bkit-plan` and `/bkit-design` triggers, and task-group packing within `bkit.workflows.tasks` caps. Confirmed no internal tracker issue numbers (`git grep -nE '#[0-9]+'` and `command grep -nE '#[0-9]+'` returned no matches; `#N` placeholders verified) and `pnpm bkit:lint:prose` exited 0 (0 errors across 152 files).
- **TASK 2 (not satisfied — 1 `Fixable: true` gap):** `.bkit/instructions.md` § `plan-runbook-tasks` retires the previous text and adds the packing and 0-test tail-group guidance, all 9 prompt carriers are synced, and `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0. However, the planned test `.bkit/core/engine/tools/instructions.test.ts` `plan-runbook-tasks requires packing groups within caps` is `not-green` in `build-tests-green-1-1.md` (`Enforced: true`, `Unproven: 0`, `Gaps: 1`, `Fixable: true`) and failed firsthand via `pnpm bkit:test:file .bkit/core/engine/tools/instructions.test.ts` (1 failed | 111 passed of 112): line 354 calls `checkClauses([entry], CORPUS)` with a single-clause array against the full `CORPUS`, causing `unlistedShared` to flag 855 unrelated shared sentences as `clause: "(none)"` while `checkClauses(CLAUSES, CORPUS)` (`has no findings`) and lines 328-353 pass.
- **TASK 3 (satisfied):** `PlanProblem["kind"]` and `checkPlanText` in `.bkit/core/engine/commands/workflow/tests.ts` implement `"packing"` for adjacent non-empty unticked groups whose combined tasks and `TEST FIRST` tests fit within `caps`, skipping cap-exceeding splits and groups with any `[x]` task; `.bkit/core/workflows/bkit-build.md` Step 4 routes `packing` to `@bkit-build-plan-convert`; `.bkit/core/.bkit/workflows.md` and `.bkit/instructions.md` are synced (`instructions.ts` exits 0); all 3 Task 3 planned tests are `red` → `passed` in `build-tests-green-1-1.md`; unit tests pass (`tests.test.ts` 254/254, `challenge.test.ts` 43/43, `tasks.test.ts` 52/52).
- **TASK 4 (satisfied):** `pnpm bkit:check:dist` exits 0 (`dist/commands/workflow/tests.js` matches compiled source), `pnpm bkit check` exits 0 (`0 write(s) would occur`, confirming `.bkit/workflows.md`, `.bkit/trackers.md`, `.bkit/version` and host mirrors have no drift), and unit tests pass across all render suites (`hosts.test.ts`, `models.test.ts`, `parts.test.ts`, `trackers.test.ts`) and `workflow-shape.test.ts` (355/355; 1004/1004 total across the 8 verified unit test files).

## Identified Gaps Log

TASK 2: `.bkit/core/engine/tools/instructions.test.ts` `plan-runbook-tasks requires packing groups within caps` — not-green — Fixable: true
