Verdict: PASS
Failures: 0
Fixable: false
Tasks: 15, 16
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 6

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **TASK 15:** `failedRunHandovers` takes the newest finished run that opened, then adds the newest handover that a later failed run without a start row recorded, oldest first. `inputVerb` adds every section. The **Inputs** text in `.bkit/core/.bkit/workflows.md` and the plan's edge case give the rule, and the installed `.bkit/workflows.md` differs only in the managed-marker line.
- **Earlier rules after the restructuring:** All are kept.
  - `startOf` finds the run's start as before: only rows of the same workflow up to the end row, without copies of the end row.
  - `recordedBy` still counts from the start row, else from the failure row, up to the workflow's next start.
  - A later handover row of the same workflow whose `blob` is missing or differs still hides the older text.
  - A `workflow-done` row counts as a run that ended well even without a start row. That matches the plan's first edge case, but the **Inputs** text says "it has a start row of its own".
- **`build-run-{n}` number:** Starts are now counted up to the time of the handover row. No other start of the workflow lies between a run's failure and its own handover row, so the number is the same as before. For a refused build it matches the folder that the next `workflows start` creates (probe: `build-run-1`).
- **TASK 16:** `checkoutTop` derives the top folder from the status log's path without a Git call. The build added four direct Git calls: `hash-object` twice, `rev-parse --verify` and `show`. It also calls the existing `ownWrite` (`git status`). All of them run from the checkout's top folder. `workflows handover` uses its existing `tree` for this. The link check compares with the same top folder.
- **Status path of another shape:** `workflows input --file` with a path outside `docs/plans/{YYYYMM}/logs/{FID}/` now adds no handover and logs one line.
- **Test run by this check:** `pnpm exec vitest run .bkit/core/engine/commands/workflow/workflows.test.ts -t "bkit workflows (handover|input)"` gave 95 passed and 140 skipped by the name filter. All four planned tests are among the passed ones. The rest of that file and the group gate were not run here.
- **Probe by this check:** `dist/cli.js` ran in throwaway repositories, with a wrapper that logged the folder of every Git call. No call ran from the log folder, for `workflows input` and for `workflows handover`, also with a hostile `config` there, whose marker command did not run. The handover was added from a linked worktree, from the main checkout for a linked worktree, from `origin/dev` in a linked worktree and from `build-run-1/`.
- **Test-first audit:** `Enforced: true`, `Verdict: PASS`, 0 gaps, 0 unproven.
- **Taken over:** TASK 15 rewrote one expectation and its comment in each of two tests, as its `DONE WHEN` names: `the next input holds the handover of a run that failed before its start row` (from TASK 12) and `the next input leaves out a handover when the failed run has no start row of its own` (listed from TASK 8 by the audit, from TASK 6 by the plan). No other existing assertion changed.
- **Outside this group, no gap:** When the local `status.jsonl` holds the same `workflow-started` line of a build twice, the reader counts two starts and looks in `build-run-2/`, but `workflows start` drops the repeat and moves the files to `build-run-1/`. The next input then leaves the handover out without a log line that names it (seen in the probe). The code before this group counted the same undeduplicated rows. A union merge of the log can leave such a repeat. It is not recorded in `docs/failures.jsonl`, because this check writes only its own report.
- **Text ceiling:** `bkit-text-ceiling.json` is unchanged in this group.
- **Decision record:** `build-decision-1-1.md` was read. No gap needed it.

## Identified Gaps Log

None

