Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 13, 14
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Full Group 3 verification (attempt 1) against `build-brief-3-1.md`, `build-diff-3-1.md`, `build-plan-tests-3-log.md`, `build-plan-tasks-3-log.md`, `build-tests-green-3-1.md`, `build-decision-2-1.md`, and `build-decision-2-2.md`, plus direct codebase inspection and targeted checks.

- **Supplied decision records:** `build-decision-2-1.md` records owner `Accept` (`assumed: false`) on the plan review; `build-decision-2-2.md` records manager `Try again` (`assumed: false`) on Group 2 verify attempt 2. Neither accepts any Group 3 gap.
- **Ceilings and mirrors:** `bkit-text-ceiling.json` is unchanged in `build-diff-3-1.md`; `pnpm bkit:text:ceiling check` passed (`rules 5838, prompts 88012, workflows 57676`), `node dist/cli.js check` reported `0 write(s) would occur`, and `.bkit/core/engine/tools/instructions.test.ts` passed (150/150).
- **Test runs:** Unit tests run on changed files: `open-decision.test.ts` passed, `decisions.test.ts` passed (274/274), `plans.test.ts` passed, `instructions.test.ts` passed (150/150), `sensitive-files.test.ts` failed 1/32 (Task 12 planned test). Integration test run on `workflows.integration.test.ts -t "plan ask settings real-CLI integration"` passed (8/8).
- **Satisfied tasks (13, 14):**
  - **Task 13:** `approvedPlanReviewSensitiveChanges` (`open-decision.ts:1530-1538`, rebuilt in `dist/`) validates `status.jsonl` strictly with `parseStatusLines` without `sanitizeStatusText` and returns `null` on missing or torn/malformed lines; planned test proved red and passes.
  - **Task 14:** `plans summary` (`plans.ts:806-822`, rebuilt in `dist/`) uses a `ctx.cwd`-relative reader and returns `reviewed: false` when `planSensitive !== "" && !planSensitiveConfirmed` unless an owner-accepted `PLAN_REVIEW` in `decisionFiles` has non-null `approvedPlanReviewSensitiveChanges` covering every normalized sensitive-file line; planned test proved red and passes.
- **Unsatisfied tasks (10, 11, 12):**
  - **Task 10:** `planReviewSensitiveChanges` meets the anchoring, non-shadowing, and closer-stripping requirements, but `readReferencedPlanText` (`open-decision.ts:1357-1388`) passes repo-relative `header.Plan` / `workflow-started.plan` directly to `read(...)` while `decisions answers` (`decisions.ts:1939`) passes raw `readIf` (which checks `process.cwd()`, not the decision file's checkout root). Live reproduction against `dist/` confirmed `decisions answers --file=<abs-decision>` returns `approvedSensitive: null` on a valid owner-approved `PLAN_REVIEW` whenever `process.cwd()` differs from that checkout (e.g. reading a worktree pause from the main checkout).
  - **Task 11:** The same `readIf` vs checkout-root mismatch in `decisions.ts` (`1076`, `1571`, `1606`, `1699`, `2136`) and `readReferencedPlanText` causes `planUntickedSensitiveChanges` to return `null` when `process.cwd()` differs from the decision file's checkout. Live reproduction against `dist/` with `bkit.workflows.build.plan.ask: false` confirmed `decisions check` exits 0 (`problem: null`) and `decisions apply --by=worker --point=build.plan` exits 0 (`status: "ASSUMED"`, `applied: [1]`) on a generic `PLAN_REVIEW` for an unticked sensitive plan. (The Task 11 test in `decisions.test.ts:8788` did not set `build.plan.ask: false` or an active managed run, so both CLI assertions exited 2 on prerequisite checks before reaching `pauseProblem`/`applyRecommendations`/`whoMayAnswer`.) Also `applyRecommendations` (`decisions.ts:629-633`) ignores `opts?.planHasUntickedSensitive` when `opts?.question !== "PLAN_REVIEW"` (relabelled `From: plan` pauses), and `readReferencedPlanText` omits `readRunPlan`'s flat `plan.md` fallback.
  - **Task 12:** Source edits in `.bkit/core/prompts/bkit-build-plan-tests.md:96`, `.bkit/core/workflows/bkit-build.md:757`, `.bkit/instructions.md`, and host mirrors satisfy the `DONE WHEN` wording, but `build-plan-tasks-3-log.md` logged `BLOCKED — TASK 12` and `build-tests-green-3-1.md` reports `not-green` because the planned test asserts `expect(planTestsReads).toHaveLength(1)` while `bkit-build.md` legitimately invokes `@bkit-build-plan-tests` twice (Step 7 sub-step 4 at line 756 and Step 9 sub-step 2.1 test-loosened restore at line 919). Needs a takeover task rewriting that planned test assertion (`Fixable: true`).

## Identified Gaps Log
TASK 10: `.bkit/core/engine/commands/workflow/open-decision.ts` `readReferencedPlanText` / `.bkit/core/engine/commands/workflow/decisions.ts:1939` `decisions answers` — `readReferencedPlanText` passes repo-relative `header.Plan` (and `workflow-started.plan`) to `read(...)` without resolving against the decision file's checkout root (`checkoutOf(rel, "")`), and `decisions answers` passes raw `readIf` (relative to `process.cwd()`), causing `approvedPlanReviewSensitiveChanges` to return `null` on a valid owner-approved `PLAN_REVIEW` (or read a stale plan from the wrong checkout) whenever `process.cwd()` differs from the decision file's checkout (e.g. a worktree decision file read from the main checkout or `runCommand` with `cwd !== process.cwd()`) — Fixable: true
TASK 11: `.bkit/core/engine/commands/workflow/decisions.ts:629,1076,1571,1606,1699,2136` / `.bkit/core/engine/commands/workflow/open-decision.ts:1357` — `decisions check`, `decisions apply --by=worker`, `decisions apply` `pauseProblem`, and `decisions route` pass raw `readIf` with absolute `file` into `checkProblem`, `pauseProblem`, `planUntickedSensitiveChanges`, and `routeProblem`, so `readReferencedPlanText` looks up `header.Plan` in `process.cwd()` instead of the decision file's checkout root; with `build.plan.ask: false` and `process.cwd()` outside that checkout (e.g. main checkout targeting a worktree pause or `runCommand` with `cwd !== process.cwd()`), `decisions check` returns `problem: null` and `decisions apply --by=worker --point=build.plan` exits 0 with `applied: [1]` on a generic `PLAN_REVIEW` for an unticked sensitive plan (also `applyRecommendations` gates `planHasUntickedSensitive` behind `opts?.question === "PLAN_REVIEW"`, missing relabelled `From: plan` pauses, and `readReferencedPlanText` omits `readRunPlan`'s flat `plan.md` fallback) — Fixable: true
TASK 12: `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions` — not-green — Fixable: true
