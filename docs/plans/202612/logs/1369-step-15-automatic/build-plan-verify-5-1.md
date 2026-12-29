Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 14, 15, 17
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 5

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Tasks 14, 15, and 17 satisfy every `DONE WHEN` and `TEST FIRST` check against `build-diff-5-1.md` and `build-tests-green-5-1.md`, with rebuilt `dist/` artifacts matching source.
- Task 16 has one `not-green` gap from `build-tests-green-5-1.md`: `steps.test.ts` passes and the source fixes in `test-proof.ts` (`collisionSafeFence`) and `steps.ts` (`allowPendingPlaceholders = o.step === "build-test-proof"`) match `DONE WHEN`, but the locked planned test at `.bkit/core/engine/commands/workflow/test-proof.test.ts:1448` asserts `expect(packet).not.toMatch(/^`{3,4}text$/m)` across the whole packet, which matches its own literal 4-backtick fixture line inside the 5-backtick outer fence; `build-plan-tasks-5-log.md` logged `BLOCKED`, so Task 16 stays off `Tasks` with `Fixable: true` (resolvable via a planned-test takeover task).
- Task 18's two `TEST FIRST` tests pass, but two repo-containment gaps remain against `DONE WHEN`: (1) `touchedTests` (`.bkit/core/engine/commands/workflow/tests.ts:1143`) and `standing` (`.bkit/core/engine/commands/workflow/tests.ts:3618`) still pass unguarded `t.test` to `git(top, ["hash-object", "--", t.test])` on `block === null` live-hash checks; (2) `resolveContainedPath(..., { allowMissing: true })` (`.bkit/core/engine/commands/workflow/test-identity.ts:396-403`) treats `ENOENT` from `fs.realpathSync(candidate)` after `fs.lstatSync(candidate)` succeeds on a dangling symlink as a missing file and returns `candidate`, allowing `proveAtParent` overlay `dest` (`tests-base.ts:1385`) to follow a dangling symlink outside the detached worktree. Both are `Fixable: true`.
- `build-tests-green-5-1.md` reports `Enforced: true`, `Unproven: 0`, and no `Taken over`, `Updated tests`, or `Already landed` entries. Supplied decision records (`build-decision-1-1.md`, `build-decision-1-2.md`, `build-decision-1-3.md`) apply to earlier phases/groups and do not accept any Group 5 gap. `bkit-text-ceiling.json` was not modified and no workflow or prompt markdown changed in Group 5.

## Identified Gaps Log

TASK 16: `.bkit/core/engine/commands/workflow/test-proof.test.ts` `seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING` — not-green — Fixable: true
TASK 18: `.bkit/core/engine/commands/workflow/tests.ts` lines 1143 and 3618 (`touchedTests` and `standing`) invoke `git(top, ["hash-object", "--", t.test])` without checking `resolveContainedPath(top, t.test)`, allowing traversal or symlink-escaping paths on `block === null` live-hash checks to read out-of-repo files — Fixable: true
TASK 18: `.bkit/core/engine/commands/workflow/test-identity.ts` lines 396-403 (`resolveContainedPath` with `allowMissing: true`) catches `ENOENT` from `fs.realpathSync(candidate)` after `fs.lstatSync(candidate)` succeeds on a dangling symlink (and similarly on dangling parent symlinks), returning the uncontained path so `proveAtParent` overlay `dest` (`tests-base.ts:1385`) can follow a dangling symlink to write outside the detached worktree — Fixable: true
