Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

1 of 1 (the plan has 1 group).

## Integration Gaps

0. The plan has one group, so there is no cross-group contract. The three tasks fit together: `archiveBuildRun` moves only top-level `build-*` files, `artifactLinks` links only files directly in `logs/{FID}/`, and the `.bkit/core/.bkit/workflows.md` text (move at Step 2 sub-step 3, `n` = the earlier run's number, a name clash fails the start with nothing moved, a resumed run moves nothing) matches the code.

## Previously Attempted

- `docs/plans/202612/logs/1286-build-rebuilt-issue/build-plan-verify-1-1.md`: group 1 verify, attempt 1, PASS, 0 gaps.
- No earlier holistic attempt and no `build-plan-gaps-remediate-*-log.md` files.

## Notes

- TASK 1: `archiveBuildRun` in `.bkit/core/engine/commands/workflow/workflows.ts` runs in the `start` verb for `workflow === "build"`, not `resumed`, before the `workflow-started` row is appended. It counts earlier build runs with `fold(...)`, the same count `runNumber` in `.bkit/core/engine/ledgers/status.ts:1124` uses, so `build-run-{n}` names the earlier run. It checks every target before moving and throws `CommandError(EXIT.USAGE, ...)` on a clash. It logs one `ctx.log` line naming the folder and the file count. `pnpm exec vitest run .bkit/core/engine/commands/workflow/workflows.integration.test.ts -t "workflows start"`: 5 passed, 10 skipped.
- TASK 2: `artifactLinks` keeps only files whose directory is `docs/plans/{month}/logs/{fid}`. `pnpm exec vitest run .bkit/core/engine/commands/workflow/workflows.test.ts -t "artifactLinks"`: 1 passed, 294 skipped.
- TASK 3: `.bkit/core/.bkit/workflows.md` and the re-rendered `.bkit/workflows.md` carry the same edits (`workflow-started` shape row, `workflow-started` command row, build Step 2 row, Workflow logs row). `dist/commands/workflow/workflows.js` carries the same change as `workflows.ts`. `node dist/cli.js check` exited 0.
- Cross-step behaviour checked: in `.bkit/core/workflows/bkit-build.md`, `workflows start` (sub-step 3) runs before `workflows input` writes `build-input-{RUN}.md` (sub-step 4), so the new run's own input is never moved. The `build-worktree-setup` step commits with `--commit=auto` (`git add -A`, `.bkit/core/engine/commands/workflow/steps.ts:788`), so the moves are committed in the same step. `groupHandoverClosed` (`open-decision.ts:1006`) reads only the top-level `build-plan-tasks-{group}-log.md`.
- Derived Test Matrix: all 6 rows are in the `DONE WHEN` of TASK 1 or TASK 2. Documentation Updates: the only row that needs a change (`.bkit/core/.bkit/workflows.md`) is done.
- Test-first audit (`build-tests-green-1-1.md`): `Enforced: true`, 0 gaps. It has no Taken over, Unproven, Updated tests or Already landed section.
- `build-decision-1-1.md` is the owner's PLAN_REVIEW answer (Q1=A, Accept). It accepts no gap.
- Not part of this feature, so not gaps: the `.bkit/friction.jsonl` and `.bkit/version` changes are run side effects, and the orchestrator restores `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md`. Running `start` without `--lock-held` and hitting a clash leaves the lock that `start` took. This is out of scope because the build workflow always passes `--lock-held`.
- The session rule allowed only the Edit and Write tools for file changes, so this report was written with Write and not with `echo >>`. No gap entries were needed.

## Identified Gaps Log

None
