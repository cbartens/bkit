Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 2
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

- **TASK 1 is not satisfied:** every named file is changed as planned and the named tests pass, but a build after a failed build gets no handover (see the log below). The planned tests miss it because they call `workflows input` without `workflows start`, and cover a rerun only for plan.
- **TASK 2 is satisfied:** the fix for TASK 1 changes engine code, so `dist/` has to be rebuilt with it.
- **Checks run in this step:** the 14 tests under `bkit workflows input` pass, and `instructions.test.ts` and `trackers.test.ts` pass (264 tests). `bkit check` reports 0 writes. `pnpm bkit:text:ceiling check` passes. `pnpm bkit:lint:prose` passes with 0 errors and 3 warnings. `node dist/cli.js workflows input --workflow=debug` on a throwaway repo with a failed build writes the handover.
- **Packed tarball:** not packed or installed again here. The build step's own logs and its consumer folder were inspected: `bkit check` there reports 0 writes, the debug input file holds the handover, and the installed `workflows.js` equals the one in `dist/`.
- **Word ceiling:** the `workflows` ceiling rose from 59159 to 59179 with a changed `reason`. That is the approved raise, so no gap.
- **Sensitive files:** the five workflow sentences and their installed copies match the list in `build-decision-1-1.md`, and the brief's `Deviations` record the owner's acceptance (Q6 A, Q12 A).
- **Test-first audit:** enforced, `PASS`, 0 gaps and 0 unproven tests.

## Identified Gaps Log

TASK 1: `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts` — a build that runs again after a failed build gets no handover. `workflows start` runs before `workflows input` (`.bkit/core/workflows/bkit-build.md` lines 576 and 596), and its `archiveBuildRun` moves `build-handover.md` into `build-run-{n}/`, while `failedRunHandover` looks only beside `status.jsonl`. Reproduced with `dist/cli.js`: `workflows start --workflow=build` then `workflows input --workflow=build` writes only the session prompt; the same sequence for debug adds the handover. This breaks the task's "for every workflow" and the edge case "The same workflow failed and runs again". Fix: when the failed run is a build whose files were moved, read the handover from its `build-run-{n}/` folder, date it by the last commit of the file before the move, and add a case that runs `workflows start` before `workflows input` for build after build — Fixable: true
