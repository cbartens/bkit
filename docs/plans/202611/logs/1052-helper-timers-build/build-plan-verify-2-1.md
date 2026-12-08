Verdict: PASS
Failures: 0
Fixable: false
Tasks: 4, 5, 6, 7, 8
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

Mode `Group`, attempt 1. Judged against the group diff `build-diff-2-1.md` and the code on disk in `.worktrees/1052-helper-timers-build`. `build-tests-green-2-1.md` reports 7 of 7 Group 2 tests red then green, with Gaps 0 and Unproven 0. Test-first audit: Enforced true, no Taken over, Changed by a code step, Updated tests or Already landed entries. I did not re-run the suites.

- TASK 4: `withStatusAppendLock` in `tests.ts` now wraps `withExclusiveFileLock`.
  - `readLockText` returns null on `ENOENT`, so a lock that disappears between stat and read is retried.
  - The lock body is `pid + random token`. Release deletes only when the body equals its own, and stale-PID reclaim re-reads and compares before removing.
  - At the 5s deadline with a live holder it throws instead of running `fn()` unlocked.
  - Both planned tests are present at `tests.test.ts` lines 5765 and 5812.
- TASK 5: `publishCompatViews` stages `{log}.reports`, publishes `{log}` through `publishSafeFile` and swaps the directory.
  - The work runs under `withExclusiveFileLock` keyed by the sha256 of the resolved log path, and `freshReportDir` is removed.
  - `logBytes: execLogBuf.byteLength` replaces `fs.statSync(log).size` at `tests.ts:3530`.
  - Both planned tests are present at `tests.test.ts` lines 5902 and 5921.
- TASK 6: `assertPublishTargetSafe` rejects a leaf that is a symlink or non-regular file (`lstatSync`).
  - It also rejects a symlinked ancestor inside `top` and compares the canonical path against `realpath(top)` plus the relative path.
  - It is applied to `log`, `${log}.reports`, `artifactFull` and the clamp log, both before and at publication. Publication goes through `publishSafeFile`, which stages and renames.
  - `dist/commands/workflow/tests.js` and `dist/commands/workflow/tests-base.js` carry the matching changes: `withExclusiveFileLock`, `assertPublishTargetSafe`, `execLogBuf.byteLength`, `priorOnlyRels` and the `classname` check.
  - The planned test is at `tests-base.integration.test.ts:2901`.
- TASK 7: `sameCase` in `tests-base.ts:816` now requires `candidate.classname === original.classname`.
  - The planned test is at `tests-base.test.ts:622`.
- TASK 8: `evaluateSource` tracks `priorOnlyRels` and skips a prior `--out` receipt when `preExisted === false`, the path is absent from `sourceCommit` (`git ls-tree`), and `lstatSync` is `undefined`.
  - Any file still present at that path still goes through `verifyProvenanceOutput`, so modified, executable or symlinked files are rejected.
  - The planned test is at `tests-base.integration.test.ts:3038`.
- TASKS 9-13 (Group 3) are open in the brief's "Remaining" list. They are not required for Group 2 and are not claimed.
- Challenge files `build-challenge-1.md` and `build-challenge-2.md` are the source of Tasks 4-8 (and 9-13). They show Verdict CONCERNS, Failures 0. No gap is attributed to Group 2.
- Plan-level `Documentation Updates` rows are outside Tasks 4-8's `DONE WHEN` text and are not gated by this group.

## Identified Gaps Log

None
