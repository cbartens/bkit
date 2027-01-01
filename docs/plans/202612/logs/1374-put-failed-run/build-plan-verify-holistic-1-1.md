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

None at holistic scope. Group reports: `build-plan-verify-1-1.md` (`CONCERNS`, 1 gap, fixed), `build-plan-verify-1-2.md`, `build-plan-verify-1-3.md` and `build-plan-verify-2-1.md` (all `PASS`).

## Notes

- **TASK 1 is satisfied:** `workflows input` adds the failed run's handover for all five workflows. The new sentence is in the five workflow sources, `.bkit/instructions.md`, the five snapshots and all 25 installed copies, and the old wording is gone from tracked files outside `docs/plans/`.
- **TASK 2 is satisfied:** `bkit check` reports no drift, the prose and word-limit checks pass, and the changelog line is there.
- **TASK 3 is satisfied:** a handover whose date a shallow clone cannot know is left out with exit code 0 and one log line that names the file and `git fetch --unshallow`.
- **Checks run in this step:** `workflows.test.ts`, `instructions.test.ts` and `trackers.test.ts` pass (484 tests). `tsc --noEmit`, `bkit check`, `pnpm bkit:text:ceiling check` (workflows 59167) and `pnpm bkit:graph:check` exit 0. `pnpm bkit:lint:prose` has 0 errors and 3 warnings. The full `bkit tests changed` was not run, as instructed.
- **Both groups together, with `dist/cli.js` on throwaway repos:** a current handover reaches all five inputs. After a real `workflows start --workflow=build` it is read from `build-run-1/`, before and after the move is committed, and in a full clone. A depth 1 clone after the move, and a linked worktree of that clone, leave it out with the log line. A ship failure that is only on `origin/dev` is read from there. An outdated handover is left out in the full repo and at depth 1, 2 and 50. That repo is short, so its depth 50 clone is not shallow. A longer repo gave a shallow depth 50 clone, which left out its handover too.
- **Built output:** the change in `dist/commands/workflow/workflows.js` matches its source by reading, and no other file in `dist/` differs from `dev`. No build was run here.
- **Packed run, not repeated:** `build-plan-tasks-2-log.md` records that it passed. This step may not pack or install, so that rests on the log alone.
- **Word limit, accepted by a decision record:** the `workflows` ceiling rises from `dev`'s 59147 to 59167 with no `reason` change against `dev`. `build-decision-1-1.md` (Q1, `Accept`, by `owner`, not assumed) lists this edit under `approvedSensitive` for the 20 added words, so this is no gap. The merge bb7c3dcc6 dropped the reason that 0f42cbeae had recorded, so the record now names only #1192. `docs/security.md` § Word ceiling update wants the reason of a manager-approved raise to name the owner decision. Proposal: put that reason back.
- **Sensitive files:** the five workflow sentences and their installed copies match `approvedSensitive` in the same record. Each file changes one line.
- **Build reruns, outside this plan:** only `@bkit-build-plan-convert` reads `build-input-{RUN}.md`, and it runs only when the plan is missing, has no task blocks or is out of date. A build that runs again with a current plan therefore has the handover in its input file, but no helper reads it. Design, plan, debug and ship have helpers that read their input file. The issue and the plan ask only for the file and rule out changes to `Read` lines, so this is no gap. The changelog's "a rerun starts with what was already tried" is too broad for such a build. Proposal: a separate issue.
- **Extra test:** `a build started again after a failed build gets the handover start moved aside` has no row in the `Derived Test Matrix`. It covers the edge case "The same workflow failed and runs again".
- **Test-first audits:** the latest report of each group is enforced, `PASS`, 0 gaps and 0 unproven tests. The change to `workflows.test.ts` only adds lines.
- **Where the code was committed:** the code of TASK 3 is in 636c8a812, whose message says `worktree-setup`.

## Identified Gaps Log

None

