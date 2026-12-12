Verdict: CONCERNS
Failures: 9
Fixable: true
Tasks: none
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

- Mode `Group`, group 1, attempt 1, judged against `build-diff-1-1.md` (commits `02ad8a5ab`, `dc7561b19`). Briefs `build-brief-1-1.md` and `build-brief-1-2.md` have no `Deviations` section. No earlier verify report, gaps-remediate log or decision record exists.
- Tasks 1-4: every named DONE WHEN test file passes on this run: `open-decision.test.ts`, `steps.test.ts`, `decisions.test.ts`, `step-table.test.ts`, `status.test.ts`, `tasks.test.ts`, `conventions.test.ts`, `summary.test.ts`, `loops.test.ts`, `counters.test.ts` (10 files, 999 tests passed) and `planned-test-lock.integration.test.ts` (16 passed). `open-decision.ts` exports every named helper and imports only `ledgers/status.js`, `../lib.js` and `./plan-blocks.js`. `decisions.ts` does not import `tasks.ts`. The committed `dist/cli.js help` exits 0 with no cycle error, `decisions route` is registered, and `decisions counts --source-changed` is refused as an unknown flag. `pnpm build` was not run here (this verifier does not build); `dist/` landed in the same commit as the sources.
- Tasks 1-4 are still left off `Tasks`: Task 1 broke two `ship-verdict.integration.test.ts` tests and left them broken, and Tasks 2, 3 and 4 each skipped one UPDATE field that removes a duplicate copy of a rule (see the gaps log). In all four, the behaviour the DONE WHEN names works.
- Task 5 was not started (execution log `HANDOVER`). The test-first audit's 4 `not-green` gaps are its planned `workflow-shape.test.ts` tests, logged at the audit's `Fixable: true`.
- Test-first audit: `Enforced: true`, `Unproven: 0`. It has no `Taken over`, `Updated tests` or `Already landed` sections and no `null` fixable to decide.
- Derived Test Matrix: every row maps to a TEST FIRST test whose file is in its task's DONE WHEN. Documentation Updates: `docs/decisions.jsonl` row `1001-decisions-route-owns-pause-routing` exists, and `.bkit/core/.bkit/cli.md` / `.bkit/cli.md` already list `decisions route` and drop `--source-changed`. Every other row belongs to Task 5 and is open.
- Observability: new refusals go through `CommandError` with the `[bkit-decisions]` prefix, like the existing verbs. No gap.
- `.bkit/friction.jsonl` gained a row saying `bkit:generate` exited 1 at the `build-plan-tasks` finish, so the generated output may be stale. This run did not check generated catalogs.
- Load rule breach: `planned-test-lock.integration.test.ts` ran while the 1-minute load was 19.15. Its load check was chained into the same command as the test run, so it did not wait. The 10 unit files started at a load of 7.90, and `ship-verdict.integration.test.ts` started after waiting for 7.66.

## Identified Gaps Log

Gaps: 9
TASK 1: `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `the build, debug and design lines end in summaries listing every choice` and `ship rolls up a design grill assumption and a build assumed accept` — broken by Task 1: `recordDesignAndBuild` (line 501) still runs the built CLI's `decisions counts --decision=... --source-changed=false`, which now exits with `[bkit-decisions] unknown flag --source-changed`; no task updates this file (2 failed, 7 passed on this run) — Fixable: true
TASK 2: `tasksCommand` in `.bkit/core/engine/commands/workflow/tasks.ts` — the UPDATE says `tick --decision` delegates to `tickDecisionTasks` in `./open-decision.js`, but it only shares `acceptedTaskNumbers` and keeps its own tick loop and its own `decisionProblem` header rule, so two copies of the decision-tick rule remain (`tickDecisionTasks` returns `[]` where `tasks tick --decision` exits 2) — Fixable: true
TASK 3: `resolveDecisionTarget` in `.bkit/core/engine/commands/workflow/step-table.ts` — the UPDATE says it accepts missing-verification state and routes to full group or whole-build verification; it is unchanged, and the recovery target (`build-plan-verify` / `build-plan-verify-holistic`, takeover first) is instead computed twice, in `recover` inside the `decisions route` verb (`decisions.ts`) and in `verificationRecovery` (`status.ts:442`) — Fixable: true
TASK 4: `gateRerunPause` in `.bkit/core/engine/commands/workflow/summary.ts` — the UPDATE (and the task title) say `summary.ts` reuses `gateRerunAtCounts` from `open-decision.ts`; `summary.ts` never imports it and still rebuilds the pause-as-counts-saw-it status inline (`summary.ts:412-433`) before calling `gateRerun` — Fixable: true
TASK 5: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed` — not-green — Fixable: true
TASK 5: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table` — not-green — Fixable: true
TASK 5: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options` — not-green — Fixable: true
TASK 5: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build resumes missing verification commits through full verification and fresh verdicts` — not-green — Fixable: true
TASK 5: work not started (execution log HANDOVER) — no change on the branch to `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`, `docs/testing.md`, `counter-prose-audit.test.ts`, `question-option-format.test.ts` or `debug-ci-evidence.integration.test.ts`; no instructions sync, text-ceiling lower, mirror upgrade, `bkit:gate:static` run or scratch-consumer install recorded; the Documentation Updates rows it owns are open — Fixable: true
