Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of the plan's 3 groups (tasks 1-3, 4-6 and 7-11).

## Integration Gaps

2 integration gaps, both `Fixable: true`:

1. Task 3 (group 1) makes an overflow merge write the round's `LOW` and out-of-goal deferral rows before it pauses (Q5 A). The Step 11 row in `.bkit/core/.bkit/workflows.md`:998 (task 8, group 3) still says the overflow merge "writes nothing". The plan's `Documentation Updates` row for `.bkit/core/.bkit/workflows.md` lists "overflow rows" for that row. The rendered copy `.bkit/workflows.md`:998 has the same wording.
2. Task 2 (group 1) makes `findingGoal` keep every `CRITICAL` and `HIGH` finding in goal (the owner's Q3 answer, widened to `HIGH`). Task 3's `outOfGoal` output description in `.bkit/core/engine/commands/workflow/challenge.ts`:757 (and `dist/commands/workflow/challenge.js`:598) says one row is written "per out-of-goal CRITICAL / HIGH / MEDIUM finding". `node dist/cli.js challenge merge --help` prints that text to the agents that run the merge, so it tells them a `HIGH` or `CRITICAL` finding can be deferred, which the engine never does.

## Previously Attempted

- No earlier holistic verification for this run.
- Group verifications: `build-plan-verify-1-1.md` (CONCERNS, 1 gap), `build-plan-verify-1-2.md` (PASS, tasks 1-3), `build-plan-verify-2-1.md` (PASS, tasks 4-6), `build-plan-verify-3-1.md` (CONCERNS, 3 gaps), `build-plan-verify-3-2.md` (CONCERNS, 1 gap), `build-plan-verify-3-3.md` (PASS, tasks 7-11).
- Fix rounds: `build-plan-gaps-remediate-1-1-log.md` (1 fixed), `build-plan-gaps-remediate-3-1-log.md` (3 fixed). Decision record `build-decision-1-1.md` added task 11.

## Notes

- Judged against `tmp/bkit-diff-1177-build-challenge-judge.md` (the full feature diff, 4177 lines, read for every engine, prompt, workflow and doc file; mirror and `dist/` hunks checked by file list) and the worktree at `670edd46e`. Files changed since `0e03d2593`, where group 3 attempt 3 ran its checks, are run logs only.
- Task 3 is `[ ]` in the plan, although `build-plan-verify-1-1.md` and `build-plan-verify-1-2.md` both named it. Cause: the group tick passes `--green=build-tests-green-1-2.md`, and `tasks tick` drops every task that report gaps. That report's one gap is Task 3 `delete-still-referenced` (`lowDeferrals`, `Fixable: null`), which both group verifications decided was no gap. This works as the workflow intends ("Keep test-first gaps open"). The holistic tick passes no `--green`, so naming task 3 here ticks it.
- Task 3 re-checked here: `git grep` finds no `lowDeferrals` in code, prompts, current docs or `dist/`. `rg -w` finds it only in `docs/decisions.jsonl`, the plan's own decision rows that cite it as precedent. The known-hit check (`lowDeferralKey` in `.bkit/core/engine` and `dist`) returned 4 files. `challengeDeferrals` writes both reasons. All ten task 3 tests pass. No holistic test-first audit report was supplied, so step 8 does not apply.
- Every `TEST FIRST` title in the plan (39 tests across tasks 1-9 and 11) exists word for word in its named file. Every `Derived Test Matrix` row maps to a test in its task's `DONE WHEN` / `TEST FIRST`. The Static `instructions.test.ts` row is in task 7's `DONE WHEN`.
- Cross-group integration checked with no gap found:
  - The `challengeFindings` snapshot that `steps finish` writes (task 4) stores `goal: findingGoal(f)` over the same `mergeFindings` precedence the merge uses (task 2). `snapshotFindings` (task 5) reads it back, and reads entries with no `goal` as in goal.
  - `roundTrend` counts both rounds by one rule: in goal, not `LOW`, not at an accepted location. It picks the lowest recorded round below the current one, and reads a missing status file or snapshot as `unknown`, with a log line giving the reason.
  - `challengeDeferrals` (task 3) and `challengeResolution` (task 6) share `outOfGoalDeferralKey`. `buildSummary` labels rows by `reason`. `triageDeferrals` (task 1) exempts only `build-challenge` `out-of-goal` rows, which is the `by.step` the merge writes.
  - Step 11 sub-step 5 and the resume path's Open decision step 3 hold `trend`, `inGoalCounts` and `overflowLocations` under the names the Decision Pause reads (task 8). The merge prints exactly those keys.
  - `BRIEF_SECTIONS` (task 9) is the list the conversion test imports. The conversion prompt's new `## Out of Scope` needs no table shape: `plan-check` does not read that section, and `outOfScope` returns null for a non-table section, which triage reads as no declaration.
- Tests run in `/Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge` through `pnpm bkit:test:file` (load average 6.73 at 08:12). Each exited 0:
  - `.bkit/core/engine/commands/workflow/challenge.integration.test.ts`: started 08:12:47, 2 passed.
  - `.bkit/core/engine/commands/workflow/challenge.test.ts`: started 08:12:53, 67 passed.
  - `.bkit/core/engine/commands/workflow/summary-findings.test.ts`: started 08:13:06, 6 passed.
  - `.bkit/core/engine/commands/workflow/summary.test.ts`: started 08:13:08, 113 passed.
  - `.bkit/core/engine/commands/workflow/steps.test.ts`: started 08:13:11, 294 passed.
  - `.bkit/core/engine/commands/workflow/ledgers.test.ts`: started 08:14:08, 158 passed.
  - `.bkit/core/engine/ledgers/telemetry.test.ts`: started 08:14:23, 313 passed.
  - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: started 08:14:24, 359 passed.
  - `.bkit/core/engine/commands/workflow/counters.test.ts`: started 08:14:35, 90 passed.
  - `.bkit/core/engine/commands/workflow/decisions.test.ts`: started 08:14:36, 164 passed.
  - Logs are in `/private/tmp/claude-501/s/878575011575/scratchpad/holistic-*.log`.
- Not re-run here, because the tree is unchanged since `0e03d2593` apart from run logs: `instructions.test.ts`, `instructions-coverage.test.ts`, `pnpm bkit:text:ceiling check`, `node dist/cli.js check` and `pnpm bkit:graph:check`. `build-plan-verify-3-3.md` records each as passing at `0e03d2593`. `node dist/cli.js challenge merge --help` ran here, exit 0. The holistic gate runs after this step.
- Tasks 1-11: each `DONE WHEN` holds. The two integration gaps are wording defects in a catalog row and an output description. They do not undo any task's `DONE WHEN`.
- Decision record `build-decision-1-1.md`: Q1 `Fix now`, applied by the headless run (`assumed: false`), not given by the owner. It added task 11 and accepts no gap.
- Documentation Updates rows: done for `.bkit/core/.bkit/jsonl.md`, `bkit-audit-deferrals.md` (source and rendered copy), `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/instructions.md`, `CHANGELOG.md`, `docs/capabilities.md` and `docs/testing.md`. The decision rows `1177-challenge-goal-mark`, `1177-out-of-goal-deferral-reason` and `1177-challenge-round-trend-pause` are present, as are all six `1177-oos-*` deferral rows. `.bkit/core/.bkit/workflows.md` is done except the Step 11 overflow wording (integration gap 1). Observability: the merge's `ctx.log` names the cause of an `unknown` trend. No log prefix or telemetry field was added.
- Out-of-scope find, proposed separately and carried over from `build-plan-verify-3-3.md`: `.bkit/core/.bkit/authoring.md`:149 (and `.bkit/authoring.md`) still quotes the old `class: mechanical` line of `bkit-build-challenge-2.md`. No plan task or `Documentation Updates` row covers it.
- Minor, not logged: the `out-of-goal` doc comment in `.bkit/core/engine/ledgers/telemetry.ts` and the `.bkit/core/.bkit/jsonl.md` reason row do not say "at `MEDIUM`", which the plan's Architecture line for `telemetry.ts` names. They are less precise, not wrong.
- The two gaps are plan work left undone, recorded here for the fix round. No `docs/failures.jsonl` row was written.

## Identified Gaps Log

INTEGRATION: groups 1 and 3, tasks 3 and 8 — `.bkit/core/.bkit/workflows.md`:998 (and its rendered copy `.bkit/workflows.md`:998), the Step 11 row, says an overflow merge "writes nothing", but task 3 makes the overflow merge append the round's `LOW` and `out-of-goal` deferral rows before it pauses (Q5 A), and the plan's `Documentation Updates` row for that file lists "overflow rows"; reword to say the overflow leaves the plan unchanged and writes the deferral rows, then re-render with `pnpm tsx .bkit/core/engine/cli.ts upgrade` so `bkit check` stays clean — Fixable: true
INTEGRATION: group 1, tasks 2 and 3 — the `outOfGoal` output description in `.bkit/core/engine/commands/workflow/challenge.ts`:757 (built into `dist/commands/workflow/challenge.js`:598 and printed by `bkit challenge merge --help`) says "one per out-of-goal CRITICAL / HIGH / MEDIUM finding", but `findingGoal` (task 2, the owner's Q3 answer widened to `HIGH`) keeps every `CRITICAL` and `HIGH` finding in goal, so only `MEDIUM` findings become `out-of-goal` rows; reword to name `MEDIUM` only, then `pnpm build` so `dist/` matches — Fixable: true
