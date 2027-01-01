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

2 of 2 groups in the plan (tasks 1, 2 and 3).

## Integration Gaps

0. The shallow-clone check of group 2 covers all three places from which group 1 reads a handover: the local file, the copy on `origin/dev` and the copy moved to `build-run-{n}/`.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (`PASS`, 0 gaps). The holistic gate after it was red on two tests that came from `dev`, and `dev` was merged again in 905786756. `build-plan-gaps-remediate-holistic-1-1-log.md` records this; that step changed no code.
- Group reports: `build-plan-verify-1-1.md` (`CONCERNS`, 1 gap, fixed), `build-plan-verify-1-2.md`, `build-plan-verify-1-3.md` and `build-plan-verify-2-1.md` (all `PASS`).

## Notes

- **After the merge:** `workflows.ts`, `workflows.test.ts` and `dist/commands/workflow/workflows.js` are unchanged since the code commit of group 2 (73f56a11e). Apart from the plan's own logs, the branch differs from `dev` (61d67590c) in 51 files.
- **TASK 1 is satisfied:** `workflows input` adds the failed run's handover for all five workflows. The new sentence is in the five workflow sources, `.bkit/instructions.md`, the five snapshots and all 25 installed copies, and a text search finds the old wording in no tracked file outside `docs/plans/`.
- **TASK 2 is satisfied:** `bkit check` reports 0 writes, the prose and word-limit checks pass, and the changelog line is there.
- **TASK 3 is satisfied:** a handover whose date a shallow clone cannot know is left out with exit code 0 and one log line that names the file and `git fetch --unshallow`.
- **Checks run in this step:** `workflows.test.ts`, `instructions.test.ts` and `trackers.test.ts` pass (484 tests). `tsc --noEmit`, `bkit check`, `pnpm bkit:text:ceiling check` (workflows 59167) and `pnpm bkit:graph:check` exit 0. `pnpm bkit:lint:prose` has 0 errors and 3 warnings. The full `bkit tests changed` and `pnpm bkit:typecheck:tests` were not run.
- **Both groups together, with `dist/cli.js` on throwaway repos:** a current handover reaches all five inputs, and a later done run removes it. A ship failure that is only on `origin/dev` is read from there. After a real `workflows start --workflow=build`, the handover is read from `build-run-1/`, before and after the move is committed; a depth 1 clone after the move leaves it out with the log line. An outdated handover is left out in a full repo and in shallow clones of depth 1, 2 and 50.
- **With `bkit plans prune` from the merge:** by reading only, the two fit together. Prune keeps `status.jsonl` and deletes handovers of finished features, and `failedRunHandover` adds nothing when the file is missing.
- **Built output:** the change in `dist/commands/workflow/workflows.js` matches its source by reading, and no other file in `dist/` differs from `dev`. No build was run here.
- **Packed run, not repeated since the merge:** `build-plan-tasks-2-log.md` records that it passed, before `dev` was merged in 905786756. This step may not pack or install, so that rests on the log. The merge changed six other files in `dist/` and only `scripts` entries in `package.json`; this build's own file in `dist/` is the one that was packed. No gap.
- **Word limit, accepted by a decision record:** the `workflows` ceiling rises from `dev`'s 59147 to 59167 with no `reason` change against `dev`. `build-decision-1-1.md` (Q1, `Accept`, by `owner`, not assumed) lists this edit under `approvedSensitive` for the 20 added words, so this is no gap. The record's `reason` still names only #1192. Proposal: name the owner decision behind the 20 words, as `docs/security.md` § Word ceiling update wants for a manager-approved raise.
- **Sensitive files:** the five workflow sentences and their installed copies match `approvedSensitive` in the same record. Each file changes one line.
- **Build reruns, outside this plan:** attempt 1 found that a build that runs again with a current plan has the handover in its input file, but that no helper reads that file then. The issue and the plan ask only for the file, so this is no gap. The changelog's "a rerun starts with what was already tried" is too broad for such a build. This was not checked again. Proposal: a separate issue.
- **Extra test:** `a build started again after a failed build gets the handover start moved aside` has no row in the `Derived Test Matrix`. It covers the edge case "The same workflow failed and runs again".
- **Test-first audits:** the latest report of each group is enforced, `PASS`, 0 gaps and 0 unproven tests. The change to `workflows.test.ts` only adds lines.
- **Gate result, not judged here:** the repeat was red on the timing test in `gateguard-parity.integration.test.ts`, which this branch does not change. The gate runs again after this step.

## Identified Gaps Log

None
