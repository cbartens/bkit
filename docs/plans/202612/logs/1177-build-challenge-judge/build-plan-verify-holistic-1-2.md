Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 6, 7, 8, 9, 10, 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of the plan's 3 groups (tasks 1-3, 4-6 and 7-11).

## Integration Gaps

1 integration gap, `Fixable: true`:

1. Task 5 (group 2) reads round 1's baseline for the round trend from the EARLIEST `build-challenge` `step-done` row of the first recorded round (`roundTrend`, `.bkit/core/engine/commands/workflow/challenge.ts`:536, `.sort(...)[0]` over rows in `at` order). The plan's Architecture line says the LATEST row of that round. Step 11's reformat path (`.bkit/core/workflows/bkit-build.md`:1153-1155, the Step 11 that task 8 wires) re-runs sub-steps 3-5 on exit 22 or 23, so sub-step 4's `steps finish` writes a second row for the same round, holding the snapshot of the rewritten reports that the merge actually applied. The trend then counts the discarded first reports, while `buildSummary` judges each round by its last row (`lastOf`, `summary.ts`:672). No `challenge.test.ts` case has two rows for one round (the `trendStatus` fixtures at `:1235`-`:1330` write one row per round).

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `CONCERNS`, 2 integration gaps (the Step 11 catalog row said an overflow merge "writes nothing"; the `outOfGoal` output description named `CRITICAL / HIGH / MEDIUM`), tasks 1-11 named.
- `build-plan-gaps-remediate-holistic-1-1-log.md`: `PASS`, 3 fixed in `9f72143bc`, after the holistic gate run `d7e15447c`.
- Group rounds: `build-plan-verify-1-1.md` (CONCERNS), `-1-2.md` (PASS), `-2-1.md` (PASS), `-3-1.md` (CONCERNS), `-3-2.md` (CONCERNS), `-3-3.md` (PASS); fix rounds `build-plan-gaps-remediate-1-1-log.md` and `-3-1-log.md`; decision record `build-decision-1-1.md` added task 11.

## Notes

- Judged against `tmp/bkit-diff-1177-build-challenge-judge.md` (the full feature diff; every engine hunk read, prompts, workflow, docs and mirrors checked by file list and the earlier rounds' reports) and the worktree at `9f72143bc`. Since attempt 1 (`670edd46e`) the tree changed only in `.bkit/core/.bkit/workflows.md` and `.bkit/workflows.md` (line 998), `challenge.ts`:757 and `dist/commands/workflow/challenge.js`, `.bkit/core/.bkit/authoring.md` and `.bkit/authoring.md` (line 149), `.bkit/version`, the plan's ticks for tasks 3, 7 and 11, and run logs.
- Attempt-1 gap 1 closed: both copies of the Step 11 row now say an overflow merge "writes the round's `LOW` and `out-of-goal` deferral rows, then lists the in-goal locations as `CHALLENGE_OVERFLOW_LOCATIONS`".
- Attempt-1 gap 2 closed: the `outOfGoal` description in `challenge.ts`:757 and `dist/` names "out-of-goal MEDIUM finding"; the old `CRITICAL / HIGH / MEDIUM finding not already` text is gone from `.bkit/core/engine` and `dist`.
- The remediation's third fix (`authoring.md`:149 re-quoted to match `bkit-build-challenge-2.md`:93) is outside the plan's tasks; it was routed by the manager, the quote now matches the prompt word for word, and it changes no plan task. Not a gap.
- Task 5 stays off the `Tasks` line: its `DONE WHEN` checks hold (the tests below pass), but its work departs from the plan's Architecture line on which round-1 row it reads (Integration Gaps 1). Tasks 1-4 and 6-11: each `DONE WHEN` holds, as attempt 1 and the group rounds recorded, and nothing they rely on changed since.
- Other cross-group checks found no gap: `steps finish` (task 4) and the merge (task 2) resolve goals by the same `findingGoal` over the same `mergeFindings` order; `snapshotFindings` (task 5) is the one shape check `challengeResolution` (task 6) calls; `challengeDeferrals` (task 3) and `challengeResolution` share `outOfGoalDeferralKey`; triage (task 1) exempts the `by.step` the merge writes; the keys Step 11 holds (task 8) are the keys the merge prints; `BRIEF_SECTIONS` (task 9) is the list the conversion test imports.
- No holistic test-first audit report was supplied, so step 8 does not apply. Decision record `build-decision-1-1.md`: Q1 `Fix now`, applied by the headless run (`assumed: false`), not the owner; it added task 11 and accepts no gap.
- Derived Test Matrix, Documentation Updates and observability: as attempt 1 recorded, with its one open `Documentation Updates` item (the `.bkit/core/.bkit/workflows.md` overflow wording) now done.
- Runs in `/Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge` (load 7.74 at 08:58): `pnpm bkit:test:file .bkit/core/engine/commands/workflow/challenge.test.ts` started 08:58:52, exit 0, 67 passed; `pnpm bkit:test:file .bkit/core/engine/commands/workflow/challenge.integration.test.ts` started 08:59:02, exit 0, 2 passed; `node dist/cli.js check` exit 0, "0 write(s) would occur". Logs: `/private/tmp/claude-501/s/878575011575/scratchpad/h2-*.log`. Not re-run: the other planned test files, `instructions*.test.ts`, the text ceiling and `bkit:graph:check`, because none of their inputs changed since attempt 1 and the holistic gate runs after this step.
- The gap is plan work left undone, recorded for the fix round, so no `docs/failures.jsonl` row was written.

## Identified Gaps Log

INTEGRATION: group 2 task 5 and group 3 task 8 (Step 11) — `roundTrend` in `.bkit/core/engine/commands/workflow/challenge.ts`:536 (built into `dist/commands/workflow/challenge.js`:416) takes `.sort((a, b) => Number(a.round) - Number(b.round))[0]` over rows `runStatusRows` returns in `at` order, so it reads the EARLIEST `build-challenge` `step-done` row of the first recorded round; the plan's Architecture line for `challenge.ts` says "takes the latest `build-challenge` `step-done` row of the first recorded round". Step 11's reformat path (`.bkit/core/workflows/bkit-build.md`:1153-1155: exit 22 or 23 re-runs sub-steps 3-5, so sub-step 4's `steps finish --field=round={CHALLENGE_ROUND}` writes a second row for the same round) leaves the first row holding the snapshot of reports the merge never applied, while `buildSummary` judges each round by its last row (`lastOf` in `summary.ts`:672); round 2's `trend` and `inGoalCounts` then compare against the wrong baseline and can route `pause` or `fix` wrongly. Fix: pick the last row of the lowest recorded round below the current one, add a `challenge.test.ts` case with two round-1 rows (the later one's count decides the trend), then `pnpm build` so `dist/` matches — Fixable: true
