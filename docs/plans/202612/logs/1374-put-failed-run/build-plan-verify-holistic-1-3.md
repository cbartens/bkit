Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 4, 5, 6
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 groups in the plan (tasks 1 to 6).

## Integration Gaps

0. The rules of group 3 also hold for the copy that a build start moves to `build-run-{n}/` (group 1) and in shallow clones (group 2).

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` and `build-plan-verify-holistic-1-2.md` (both `PASS`, 0 gaps): they cover groups 1 and 2 only. Group 3 was added afterwards from the first challenge round.
- Group reports: the latest of each group is `PASS` (`build-plan-verify-1-3.md`, `build-plan-verify-2-1.md`, `build-plan-verify-3-3.md`). The gaps that earlier attempts found in groups 1 and 3 are fixed.

## Notes

- **TASK 3 is not satisfied, for one reason:** its code and tests are right, but the packed run it asks for was made before group 3 and the last `dev` merge changed `dist/`. The two earlier holistic reports accepted that run because this build's own file in `dist/` was still the packed one. That is no longer true. This step may not pack or install.
- **TASK 1 is satisfied:** a current handover reaches all five inputs. The new sentence is in the five workflow sources, `.bkit/instructions.md`, the five snapshots and all 25 installed copies, and a text search finds the old wording in no tracked file outside `docs/plans/`.
- **TASK 2 is satisfied:** `bkit check`, the prose check and the word-limit check pass, and the changelog line is there. Its own packed run is recorded. The missing repeat is counted once, under TASK 3, which asks for the final `dist/`.
- **TASKS 4, 5 and 6 are satisfied:** a stop's text, an earlier run's text and a run without its own start row add no handover. The failed run's own handover is still added.
- **After the merge 36a07ac1d:** its only conflict among the engine, `dist/` and `scripts/` files was the word-limit record. The answer rows of #1376 keep the type `decision-answer`, so a stop that the manager answered also counts as a run that went on.
- **Cases run with `dist/cli.js` in throwaway repos:** 25, all as expected. They cover the five inputs, the moved copy with each rule of group 3, a ship failure only on `origin/dev`, a linked worktree of a depth 1 clone, and an outdated handover in a full clone and at depth 1, 2 and 50. `origin/dev` was a local ref or the clone's own ref, and no real failure flush was run.
- **Checks run in this step:** `workflows.test.ts`, `instructions.test.ts` and `trackers.test.ts` pass (495 tests). `tsc --noEmit` and `node dist/cli.js check` exit 0. `pnpm bkit:text:ceiling check` is ok (workflows 59154), and `pnpm bkit:graph:check` matches a rebuild. `pnpm bkit:lint:prose` has 0 errors and 3 warnings. The gate, a full `bkit tests changed`, `pnpm bkit:typecheck:tests` and lint were not run.
- **Built output:** the change in `dist/commands/workflow/workflows.js` matches its source by reading, and no other file in `dist/` differs from `dev`. No build was run here.
- **Word limit, accepted by a decision record:** the `workflows` ceiling rises from `dev`'s 59134 to 59154 with no `reason` change against `dev`. `build-decision-1-1.md` (Q1, `Accept`, by `owner`, not assumed) lists this edit under `approvedSensitive` for the 20 added words, so this is no gap. The record's `reason` names only #1376. Proposal: also name the owner decision behind the 20 words.
- **Sensitive files:** the five workflow sentences and their installed copies match `approvedSensitive` in the same record. Each file changes one line.
- **Open challenge findings, outside the plan's tasks:** four `OPEN` rows in `docs/deferrals.jsonl`, two `LOW` and two `MEDIUM` marked out-of-goal (a handover that is a symbolic link, and untrusted output quoted in a handover). They were not judged here.
- **Known limits, not gaps:** `build-plan-verify-3-3.md` lists them. They were not checked again.
- **Extra tests:** the build added nine tests under `bkit workflows input` that have no row in the `Derived Test Matrix`. They cover the gaps found in groups 1 and 3.
- **Test-first audits:** the latest report of each group is enforced, `PASS`, 0 gaps and 0 unproven tests. Against `dev`, the change to `workflows.test.ts` only adds lines.

## Identified Gaps Log

TASK 3: `dist/cli.js` — `DONE WHEN` wants one packed run that passes on the final `dist/`, and none is on record for the `dist/` that would ship. The recorded run (`build-plan-tasks-2-log.md`, 30 December 17:08) packed the `dist/commands/workflow/workflows.js` of 73f56a11e (SHA-1 `cd682c0b8`). Group 3 (6e9d50de9, 4f3de6850, 2e534edbe) and the `dev` merge 36a07ac1d changed that file afterwards (now `b8ca474dd`), and nine other files in `dist/` changed too. No group 3 log names a packed run, and no tarball found in the scratch folders holds the present file. Needed: on the present `dist/`, run `npm pack --ignore-scripts`, install the tarball in an empty folder outside the repo, run `bkit install`, `bkit upgrade`, `bkit check` and `bkit workflows input` there, and record the result with the commit it was packed from. No code change is expected — Fixable: true
