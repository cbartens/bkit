Verdict: PASS
Failures: 0
Fixable: false
Tasks: 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- TASK 8 satisfied. `pnpm exec vitest run .bkit/core/engine/install/shell-permissions.test.ts -t "the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs"` → 1 passed, 24 skipped. The full file `.bkit/core/engine/install/shell-permissions.test.ts` → 25 passed.
- The group diff (`build-diff-3-1.md`) holds only generated graph counts in `DETAILS.md` and `docs/capabilities.md`. The test rewrite landed in 3a6290457, an ancestor of HEAD and before the group start commit 23e34204b. No source change was needed: TASK 6's ask-before-deny order (`buildOpencodeShellPermissions` in `.bkit/core/engine/install/shell-permissions.ts`) and TASK 7's own-row shape (`BKIT_OWNER_ASK_ROW` in `.bkit/core/engine/checks/after/host-permissions.ts`) already satisfy it.
- Taken over (test-first audit `build-tests-green-3-1.md`, `Enforced: true`, 0 gaps, 0 unproven): Task 8 `.bkit/core/engine/install/shell-permissions.test.ts` "the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs", from Task 2. The rewrite drops the old "ask globs come after deny globs" check, which contradicted TASK 6's `DONE WHEN` (under OpenCode's last-match rule, `sudo bkit decisions apply --by=owner` must resolve to `deny`). It replaces that check with the reverse order (last ask before first deny, at least one deny), checks that `bkit decisions apply --by=owner` resolves to `ask` and `sudo bkit decisions apply --by=owner` to `deny`, and checks that every Claude ask row matches the shape `bkit check` leaves out. Every other expectation is kept. This matches TASK 8's `DONE WHEN` and its `Derived Test Matrix` row, and it is not a loosening.
- Mandatory checks: the matrix row for Task 8 is the test that Task 8's `DONE WHEN` names. Task 8 changed only its own test, and the whole file passes. Task 8 has no `Documentation Updates` row and no error-logging change. The plan's `[ ]` box for TASK 8 stays unticked: the caller ticks it.
- Decision record `build-decision-1-1.md` (plan review, accepted as A with the managed-run verification direction) does not affect Task 8.

## Identified Gaps Log

None
