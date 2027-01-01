Verdict: PASS
Failures: 0
Fixable: false
Tasks: 3
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **TASK 3 is satisfied:** `failedRunHandover` and `movedHandoverDate` in `.bkit/core/engine/commands/workflow/workflows.ts` treat a date as unknown when the commit is listed in the clone's shallow file. This covers the local copy, the `origin/dev` copy and the copy moved to `build-run-{n}/`, including a committed move with the cut after it. The handover is left out, the exit code is 0, and one log line names the file and `git fetch --unshallow`. `committedAt` without a ref behaves as before, so the other sections keep their dates. Nothing fetches.
- **What was judged:** partial diff coverage in `build-diff-2-1.md`, so this step read `git diff 3cf45efa1 c0a1322db`, `git diff e4312c1ac HEAD` and the branch's side of the word-limit conflict instead. Changes from a2be75e0e were not judged.
- **Checks run in this step:** `workflows.test.ts` passes (220 tests, the three planned ones included), `tsc --noEmit` exits 0, `bkit check` exits 0, `pnpm bkit:text:ceiling check` is ok (workflows 59167), `pnpm bkit:graph:check` matches a rebuild, and `pnpm bkit:lint:prose` has 0 errors and 3 warnings. `pnpm bkit:typecheck:tests` was not run.
- **Reviewed case with `dist/cli.js`:** a rebuilt copy of the case leaves out the outdated handover in a full clone and at depth 1, 2 and 50. Only depth 1 and 2 print the log line. The copy has four commits, so its depth 50 clone is not shallow; the planned test covers a shallow clone that is deep enough. A linked worktree of the depth 1 clone behaves the same, and a handover with uncommitted changes is still added.
- **Built output:** the change to `dist/commands/workflow/workflows.js` matches its source by reading. It is the only file in `dist/` that differs from `dev`. No build was run here.
- **Packed run, not repeated:** `build-plan-tasks-2-log.md` records that it passed (install, upgrade, check, `workflows input`). This step may not pack or install, so that rests on the log alone. No packaging file differs from `dev`.
- **Word ceiling:** the `workflows` ceiling is 59167, `dev`'s 59147 plus the 20 words approved in `build-decision-1-1.md`. TASK 3 itself does not change the record. The merge kept `dev`'s `reason`, so the record no longer names the owner decision behind these 20 words. No gap, because the raise is approved.
- **Where the code was committed:** the source and `dist/` changes of TASK 3 are in 636c8a812, whose message says `worktree-setup`, and not in the group's code commit 73f56a11e.
- **Failed attempt on record:** `.bkit/friction.jsonl` has a new row that says `bkit:generate` exited 1 when the code step first finished. The step's log says that it passed later. It was not run again here.
- **Test-first audit:** enforced, `PASS`, 0 gaps and 0 unproven tests. The branch's change to `workflows.test.ts` only adds lines.

## Identified Gaps Log

None

