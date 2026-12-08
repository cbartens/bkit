Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 (Groups 1 and 2; plan group count: 2)

## Integration Gaps

0 — None.

## Previously Attempted

- `docs/plans/202611/logs/1129-tighten-design-plan/build-plan-verify-1-1.md` (Group 1, attempt 1): `Verdict: CONCERNS`, `Failures: 1`, `Fixable: true`, `Tasks: 1, 3, 4` — Task 2 failed `not-green` because line 354 of `.bkit/core/engine/tools/instructions.test.ts` called `checkClauses([entry], CORPUS)` against the full `CORPUS`.
- `docs/plans/202611/logs/1129-tighten-design-plan/build-plan-gaps-remediate-1-1-log.md`: `Verdict: FAIL` (`BLOCKED — Gap 1`) — code step could not rewrite a planned `TEST FIRST` test of unticked Task 2.
- `docs/plans/202611/logs/1129-tighten-design-plan/build-decision-1-1.md`: `bkit decisions answers` confirmed `status: DECIDED`, owner chose `A` (`Fix now`, `by: owner`, `assumed: false`, `fixTask: 5`).
- `docs/plans/202611/logs/1129-tighten-design-plan/build-plan-verify-1-2.md` (Group 1, attempt 2): `Verdict: PASS`, `Failures: 0`, `Fixable: false`, `Tasks: 1, 2, 3, 4, 5`.
- `docs/plans/202611/logs/1129-tighten-design-plan/build-plan-verify-holistic-1-1.md` (Holistic, attempt 1): `Verdict: PASS`, `Failures: 0`, `Fixable: false`, `Tasks: 1, 2, 3, 4, 5` (before Challenge round 1 appended Group 2).
- `docs/plans/202611/logs/1129-tighten-design-plan/build-plan-verify-2-1.md` (Group 2, attempt 1): `Verdict: PASS`, `Failures: 0`, `Fixable: false`, `Tasks: 6, 7, 8`.

## Notes

- **Test-first audits (`build-tests-green-1-2.md`, `build-tests-green-2-1.md`):** Both `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - **Already landed (no gap):** Group 1 Task 2 `.bkit/core/engine/tools/instructions.test.ts` `"plan-runbook-tasks requires packing groups within caps"` — passed at Group 1 red and accepted because `.bkit/instructions.md` § `plan-runbook-tasks` and all 9 prompt carriers were already synced in commit `105fe2472`.
  - **Taken over (judged sound, no gap):** Group 1 Task 5 `.bkit/core/engine/tools/instructions.test.ts` `"plan-runbook-tasks requires packing groups within caps"` — taken over from Task 2 and rewritten to filter `checkClauses(CLAUSES, CORPUS)` to `f.clause === entry.name`, retaining every assertion on the clause wording, retired text, 9 prompt carriers, `where-used` mode, and `carriersLine` while eliminating 855 `unlistedShared` false positives on unrelated clauses.
  - **Group 2 tests:** All 5 planned tests across Tasks 6, 7, and 8 proven `red` → `passed`.
- **Group 1 tasks (Tasks 1–5 — all satisfied):**
  - **TASK 1:** `.bkit/core/.bkit/workflows.md` § When to Run and `.bkit/core/.bkit/trackers.md` § Issue shapes state the upfront 2-3 bounded questions rule (independent of attended/unattended mode, with no unscheduled mid-workflow pauses and keeping scheduled decision points such as `/bkit-design` Step 3 — Grill), the `change`-shape + `next:build` default for settled single-PR work, explicit `/bkit-plan` and `/bkit-design` triggers, and task-group packing within `bkit.workflows.tasks` caps. Corroborated `git grep -nE '#[0-9]+'` and `command grep -nE '#[0-9]+'` returned 0 matches in both docs (known-hit check matched `#1129`, `#1123`, `#260` in the plan); `pnpm bkit:lint:prose` exited 0 (0 errors, 3 pre-existing warnings across 152 files).
  - **TASK 2:** `.bkit/instructions.md` § `plan-runbook-tasks` retires the prior text and adds group-packing and 0-test docs/rebuild tail-group rules while keeping `within the per-group plan caps your Context names` and no `(default N)` literals; all 9 prompt carriers are synced; `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0; `instructions.test.ts` passed (112/112).
  - **TASK 3:** `PlanProblem["kind"]`, `"plan-check"` `output.problems`, and `checkPlanText` in `.bkit/core/engine/commands/workflow/tests.ts` implement `"packing"` for adjacent non-empty unticked authored groups whose combined tasks and `TEST FIRST` tests fit within `caps`, skipping cap-exceeding splits and groups with any `[x]` task; `.bkit/core/workflows/bkit-build.md` Step 4 routes `packing` to `@bkit-build-plan-convert`; `.bkit/core/.bkit/workflows.md` and `.bkit/instructions.md` are synced; `tests.test.ts` (255/255), `challenge.test.ts` (44/44), and `tasks.test.ts` (54/54) passed.
  - **TASK 4:** `node scripts/gate/bkit-check-dist.mjs --ref=HEAD` exited 0 (`dist/` matches compiled source), `node dist/cli.js check` exited 0 (`0 write(s) would occur`, `0 blocker`), and render suites (`hosts.test.ts`, `models.test.ts`, `parts.test.ts`, `trackers.test.ts`) plus `workflow-shape.test.ts` passed.
  - **TASK 5:** `.bkit/core/engine/tools/instructions.test.ts` line 354 checks `checkClauses(CLAUSES, CORPUS).filter((f) => f.clause === entry.name)`; `instructions.test.ts` passed (112/112) and `instructions.ts` exited 0.
- **Group 2 tasks (Tasks 6–8 — all satisfied):**
  - **TASK 6:** `plan-blocks.ts` exports `TAKEOVER_GROUP_TITLE` (`"Planned tests the build took over"`) and `isEngineAppendedGroupTitle`, `tasks.ts` reuses `TAKEOVER_GROUP_TITLE`, `tests.ts` excludes adjacent groups matching `isEngineAppendedGroupTitle` from `packing`, `dist/` is rebuilt, and `tasks.test.ts` verifies `addTakeoverTasks` output passes `checkPlanText` under default caps (`CONFIG_DEFAULTS.tasks`) after both an open unticked tail group and a red-recorded takeover group without weakening caps.
  - **TASK 7:** `plan-blocks.ts` exports `challengeGroupTitle` and matches `/^Challenge round \d+ findings$/` in `isEngineAppendedGroupTitle`, `challenge.ts` uses `challengeGroupTitle(round)` and excludes `p.kind === "packing"` in `planProblems`, `dist/` is rebuilt, and `challenge.test.ts` verifies `bkit challenge merge` exits 0 appending round-2 findings after an open round-1 challenge group with empty `checkPlanText(merged, planCaps(cwd)).problems` (including when all prior groups are unticked).
  - **TASK 8:** `checkPlanText` accepts `opts?: { packing?: boolean }` and `bkit tests plan-check` adds `--no-packing` (verified via `node dist/cli.js tests plan-check --help` and `tests.test.ts`), `.bkit/core/workflows/bkit-build.md` passes `--no-packing` in Decision Pause step 5 (`Fix now`, line 294) and Step 8 sub-step 7 (line 828) while keeping packing enforced in Step 4 and `bkit-plan.md`, and `dist/`, `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md`, render snapshot `bkit-build.none.txt`, and all host mirrors are synced.
- **Cross-group integration & verification evidence:**
  - Full feature diff (`tmp/bkit-diff-1129-tighten-design-plan.md`, 84 files) reviewed across Groups 1 and 2: `plan-blocks.ts` is the single shared definition of engine-appended group titles consumed by `tasks.ts`, `challenge.ts`, and `tests.ts`; `tests.ts` keeps `packing` enabled by default for `bkit-plan.md` and `bkit-build.md` Step 4 while allowing mid-build `--no-packing` in Decision Pause `Fix now` and Step 8; docs, shared clauses, prompts, compiled `dist/`, snapshots, and all host mirrors agree end-to-end.
  - All 10 `Derived Test Matrix` rows map to verified, passing unit tests.
  - Firsthand checks run at `HEAD`: `pnpm bkit:test:file` across 12 named unit test files (`instructions.test.ts`, `instructions-coverage.test.ts`, `cli-doc.test.ts`, `tests.test.ts`, `tasks.test.ts`, `challenge.test.ts`, `workflow-shape.test.ts`, `agent-text-ceiling.test.ts`, `hosts.test.ts`, `models.test.ts`, `parts.test.ts`, `trackers.test.ts`): 12/12 files passed, 1202/1202 tests passed; `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exit 0; `node scripts/gate/bkit-check-dist.mjs --ref=HEAD` exit 0; `node dist/cli.js check` exit 0 (`0 write(s) would occur`, `0 blocker`); `node dist/cli.js tests plan-check --help` lists `--no-packing`; `pnpm bkit:lint:prose` exit 0 (0 errors).

## Identified Gaps Log

None
