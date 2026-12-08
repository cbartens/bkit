Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

1 of 1 (Group 1; plan group count: 1)

## Integration Gaps

0 — None.

## Previously Attempted

- `docs/plans/202611/logs/1129-tighten-design-plan/build-plan-verify-1-1.md` (Group 1, attempt 1): `Verdict: CONCERNS`, `Failures: 1`, `Fixable: true`, `Tasks: 1, 3, 4` — Task 2 failed `not-green` because line 354 of `.bkit/core/engine/tools/instructions.test.ts` called `checkClauses([entry], CORPUS)` against the full `CORPUS`.
- `docs/plans/202611/logs/1129-tighten-design-plan/build-plan-gaps-remediate-1-1-log.md`: `Verdict: FAIL` (`BLOCKED — Gap 1`) — code step could not rewrite a planned `TEST FIRST` test of unticked Task 2.
- `docs/plans/202611/logs/1129-tighten-design-plan/build-decision-1-1.md`: `bkit decisions answers` confirmed `status: DECIDED`, owner chose `A` (`Fix now`, `assumed: false`, `fixTask: 5`).
- `docs/plans/202611/logs/1129-tighten-design-plan/build-plan-verify-1-2.md` (Group 1, attempt 2): `Verdict: PASS`, `Failures: 0`, `Fixable: false`, `Tasks: 1, 2, 3, 4, 5`.
- Holistic verification attempt 1 (this report): first holistic attempt.

## Notes

- **Test-first audit (`build-tests-green-1-2.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - **Already landed (no gap):** Task 2 `.bkit/core/engine/tools/instructions.test.ts` `"plan-runbook-tasks requires packing groups within caps"` — passed at red and accepted because `.bkit/instructions.md` § `plan-runbook-tasks` and all 9 prompt carriers were already updated and synced in commit `105fe2472`.
  - **Taken over (judged sound, no gap):** Task 5 `.bkit/core/engine/tools/instructions.test.ts` `"plan-runbook-tasks requires packing groups within caps"` — taken over from Task 2 and rewritten to use `checkClauses(CLAUSES, CORPUS).filter((f) => f.clause === entry.name)`, retaining every requirement assertion on the clause, retired text, 9 carriers, `where-used` mode, and `carriersLine` while eliminating 855 `unlistedShared` false positives on unrelated clauses.
- **TASK 1 (satisfied):** `.bkit/core/.bkit/workflows.md` § When to Run and `.bkit/core/.bkit/trackers.md` § Issue shapes state the upfront 2-3 bounded questions rule (independent of live attendance, with no unscheduled mid-workflow pauses and keeping scheduled decision points such as `/bkit-design` Step 3 — Grill), the `change`-shape + `next:build` default for settled single-PR work, explicit `/bkit-plan` and `/bkit-design` triggers, and task-group packing within `bkit.workflows.tasks` caps. Corroborated `git grep -nE '#[0-9]+'` and `command grep -nE '#[0-9]+'` returned 0 matches in both docs (known-hit check matched `#1129`, `#1123`, `#260` in the plan); static `pnpm bkit:lint:prose` exited 0 (0 errors, 3 pre-existing warnings across 152 files).
- **TASK 2 (satisfied):** `.bkit/instructions.md` § `plan-runbook-tasks` retires the prior text and updates the active wording (preserving `within the per-group plan caps your Context names` with no `(default N)` literals) to require packing tasks into the fewest groups within caps and forbid splitting off a 0-test docs/rebuild tail group when the prior group has room; all 9 prompt carriers are synced; `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0; unit suite `.bkit/core/engine/tools/instructions.test.ts` passed (112/112).
- **TASK 3 (satisfied):** `PlanProblem["kind"]`, `"plan-check"` `output.problems`, and `checkPlanText` in `.bkit/core/engine/commands/workflow/tests.ts` implement `"packing"` for adjacent non-empty unticked groups whose combined tasks and `TEST FIRST` tests fit within `caps`, skipping cap-exceeding splits and groups with any `[x]` task; `.bkit/core/workflows/bkit-build.md` Step 4 routes `packing` to `@bkit-build-plan-convert`; `.bkit/core/.bkit/workflows.md` and `.bkit/instructions.md` are synced (`instructions.ts` exited 0); unit suites passed (`tests.test.ts` 254/254, `challenge.test.ts` 43/43, `tasks.test.ts` 52/52).
- **TASK 4 (satisfied):** Static `pnpm bkit:check:dist` exited 0 (`dist/commands/workflow/tests.js` matches compiled source), `pnpm bkit check` exited 0 (`0 write(s) would occur`, confirming `.bkit/workflows.md`, `.bkit/trackers.md`, `.bkit/version`, and all host mirrors in `.agents/`, `.claude/`, `.codex/`, `.cursor/`, `.opencode/` have 0 drift), and unit suites passed across all render tests (`hosts.test.ts`, `models.test.ts`, `parts.test.ts`, `trackers.test.ts`) and `workflow-shape.test.ts` (1116/1116 total across all 9 named unit test files via `pnpm bkit:test:file`).
- **TASK 5 (satisfied):** `.bkit/core/engine/tools/instructions.test.ts` line 354 filters `checkClauses(CLAUSES, CORPUS)` to `f.clause === entry.name`; unit suite `instructions.test.ts` passed (112/112 including `plan-runbook-tasks requires packing groups within caps`) and `instructions.ts` exited 0.
- **Holistic integration & matrix check:** Reviewed full feature diff (`tmp/bkit-diff-1129-tighten-design-plan.md`), `challenge.ts` (`planProblems` calling `checkPlanText`), `bkit-build.md` Step 4 convert routing, `bkit-plan.md` `plan-check` invocations, rendered mirrors, and compiled `dist/commands/workflow/tests.js`. Contracts match end-to-end across docs, shared clauses, prompts, engine validator, compiled `dist/`, snapshots, and host mirrors; all 5 `Derived Test Matrix` rows map to verified passing unit tests; all 5 tasks in Group 1 are satisfied.

## Identified Gaps Log

None
