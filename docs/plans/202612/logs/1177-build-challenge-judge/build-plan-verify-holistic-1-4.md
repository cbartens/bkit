Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of the plan's 4 groups (tasks 1-3, 4-6, 7-11 and 12-15).

## Integration Gaps

1 integration gap, `Fixable: true`:

1. Task 12 (group 4) makes `roundTrend` return `unknown` when the first round's `step-done` `artifacts` name a different reviewer set than this merge's `--report` paths. The `trend` output description that task 5 (group 2) wrote, `.bkit/core/engine/commands/workflow/challenge.ts`:772 and `dist/commands/workflow/challenge.js`:610, still gives "no first-round snapshot" as the only cause of `unknown`. `node dist/cli.js challenge merge --help` prints that text to the agents that run the merge.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `CONCERNS`, 2 integration gaps, closed by `build-plan-gaps-remediate-holistic-1-1-log.md` (`9f72143bc`).
- `build-plan-verify-holistic-1-2.md`: `CONCERNS`, 1 integration gap (`roundTrend` read the earliest round-1 row), closed by `build-plan-gaps-remediate-holistic-1-2-log.md` (`b16fbc0ae`).
- `build-plan-verify-holistic-1-3.md`: `PASS`, tasks 1-11, before challenge round 1 added group 4.
- Group 4: `build-plan-verify-4-1.md` (`CONCERNS`, task 15 (b)), `build-plan-gaps-remediate-4-1-log.md` (1 fixed), `build-plan-verify-4-2.md` (`PASS`, tasks 12-15).

## Notes

- Judged against `tmp/bkit-diff-1177-build-challenge-judge.md` (the full feature diff, which carries the group 4 hunks) and the worktree at `dd8ef4878`, plus the uncommitted plan ticks and `status.jsonl`. Since attempt 3 (`588db1135`), the non-log changes are: `challenge.ts` and `dist/` (task 12), `challenge.test.ts` and `workflow-shape.test.ts` (tasks 12, 13, 15), `bkit-build.md` (task 13 and its word cuts), `bkit-build-challenge-2.md` (task 15 and its word cuts), both `authoring.md` copies, `.bkit/instructions.md`, the render snapshot, the host mirrors, and one row each in `docs/decisions.jsonl`, `docs/deferrals.jsonl` and `docs/failures.jsonl`. I read every one of these hunks.
- Cross-group integration with group 4, checked:
  - Task 12 against task 5 and Step 11 (task 8): sub-step 4's `steps finish` passes the same report paths as `--artifact` that sub-step 5 passes to the merge as `--report`, and drops both challenge-1 paths together on a small round. The real round-1 row (`status.jsonl`:254) holds exactly the two report paths. `report` is a `repeatable` flag, so `ctx.flags.report as string[]` holds. The task 5 integration test (real `steps finish` rows, two rounds, stuck trend gives `pause`) still passes, so equal reviewer sets still compare equal. The only defect is the stale `trend` description (Integration Gaps 1).
  - Task 13 against task 8: both option sets give `B) Fix now` (`Accept`, `Fix now`, `Stop` for unfixable items; `Accept`, `Fix now` otherwise). The cut "and read the round limit" is still covered by sub-step 1's "Read the round limit on every path". The cut "never a task" leaves sub-step 5 still naming the out-of-goal deferral route.
  - Task 15 against tasks 7 and 11: the Output format task block that task 7's test parses is unchanged. "The rest of the OWASP Top 10." is still in step 6. The new Findings Log placeholder uses the ASCII `!=`.
- Task 14: satisfied through decision record `build-decision-1-2.md`. `bkit decisions answers` shows Q1 `Accept`, by `owner`, `assumed: false`, and `docs/decisions.jsonl` row `1177-challenge-unnamed-attacker-medium-deferral-details-accepted` records it. That meets the DONE WHEN's "the owner has decided, in a `docs/decisions.jsonl` row". The record also covers its TEST FIRST and `Derived Test Matrix` test, `challenge.test.ts` `a MEDIUM unnamed-attacker finding never merges deferred with route none and no owner decision`, which is absent from the file. A known-hit search for task 12's title in the same file returned 1.
- Unproven (from the group 4 test-first audit): task 14's test above. No red was recorded for it, and the owner answers it once, at the end of the build. No holistic test-first audit report was supplied, so step 8 does not apply here.
- Decision record `build-decision-1-1.md`: Q1 `Fix now`, by `headless`, `assumed: false`. It added task 11 and accepts no gap.
- Tasks 1-15: each `DONE WHEN` holds. Tasks 1-11 are as attempts 1-3 recorded, and the inputs they rely on still pass after the group 4 edits (see the runs below). Tasks 12, 13 and 15 are as `build-plan-verify-4-2.md` recorded, on the same tree. The integration gap is in an output description and does not undo any `DONE WHEN`.
- Derived Test Matrix: every row maps to a test in its task's `TEST FIRST` / `DONE WHEN`. The task 14 row is covered by the decision record above. Documentation Updates and observability: as attempts 1-3 recorded. The merge's `ctx.log` names the cause of each `unknown` trend, including the new reviewer-set cause.
- Not logged, minor: the `docs/testing.md` § Key test files row for `challenge.test.ts` does not list task 12's reviewer-set case. No plan task or `Documentation Updates` row asks for it.
- Runs in `/Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge` (load 14.54 at 11:04). Logs are in `/private/tmp/claude-501/s/878575011575/scratchpad/h4-*.log`:
  - `pnpm bkit:test:file .bkit/core/engine/commands/workflow/challenge.integration.test.ts`: started 11:04:31, exit 0, 2 passed.
  - `pnpm bkit:test:file .bkit/core/engine/commands/workflow/challenge.test.ts`: started 11:04:38, exit 0, 69 passed.
  - `node dist/cli.js check`: exit 0, "0 write(s) would occur".
  - `pnpm bkit:text:ceiling check`: exit 0, "ok — prompts 79615, workflows 56709". `scripts/gate/bkit-text-ceiling.json` is unchanged since `588db1135`.
  - Not re-run: `workflow-shape.test.ts`, `instructions-coverage.test.ts` and `instructions.ts`. `build-plan-verify-4-2.md` ran them on this same tree (only run logs changed since), and they passed. The holistic gate runs after this step.
- The gap is plan work left undone, recorded here for the fix round, so no `docs/failures.jsonl` row was written.

## Identified Gaps Log

INTEGRATION: group 2 task 5 and group 4 task 12 — the `trend` output description in `.bkit/core/engine/commands/workflow/challenge.ts`:772 (built into `dist/commands/workflow/challenge.js`:610 and printed by `node dist/cli.js challenge merge --help`) still says "unknown (no first-round snapshot)", but task 12's `roundTrend` (`challenge.ts`:538-547) now also returns `unknown` when the first round's `artifacts` name a different reviewer set than this merge's `--report` paths, so an agent reading `trend: unknown` is told the wrong cause; reword it to name both causes (no readable first-round snapshot, or a different reviewer set), then `pnpm build` so `dist/` matches — Fixable: true
