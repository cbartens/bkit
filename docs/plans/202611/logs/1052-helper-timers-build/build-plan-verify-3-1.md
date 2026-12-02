Verdict: PASS
Failures: 0
Fixable: false
Tasks: 9, 10, 11, 12, 13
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

All five Group 3 tasks (Tasks 9, 10, 11, 12, 13) satisfy their `DONE WHEN` and `TEST FIRST` requirements against `build-diff-3-1.md` and the current codebase, with matching compiled outputs under `dist/commands/workflow/` (`junit.js`, `tests-base.js`, `tests.js`).

- **TASK 9:** `.bkit/core/engine/commands/workflow/tests-base.ts` exempts `statusPath` using `checkoutRelPath(top, statusPath)` (guarded by `isSafeRegularCheckoutFile`) and compares `gateLog`, `receipt.log`, and `manifest.row.resolvedLog` via `resolvePreservingLeaf` in `selectGateReceipt` and `manifestMatchesReceipt` without dereferencing symlinked leaf logs.
- **TASK 10:** `.bkit/core/engine/commands/workflow/tests.ts` (`tests progress`) canonicalizes existing `--checkout` directories via `fs.realpathSync` with `path.resolve` fallback for non-existent paths, validating single-line identity before and after canonicalization so `observeHelper` matches `scripts/ci/bkit-machine-lock.sh`.
- **TASK 11:** `.bkit/core/engine/commands/workflow/junit.ts` (`listContainedXmlFiles`, `inventoryJunitReports`, `readFailureReports`) walks report directories using `fs.lstatSync` and strict `fs.realpathSync` containment inside `fs.realpathSync(dir)`, skipping symlinked `.xml` files and symlinked subdirectories; `dist/commands/workflow/junit.js` matches.
- **TASK 12:** `.bkit/core/engine/commands/workflow/junit.ts` (`resolveSegments`, `resolvePreservingLeaf`, `checkoutRelPath`) removes the lexical fast-path and canonicalizes existing ancestors of `top` and `fullPath` before checking containment, returning `null` for escaping directory symlinks and canonical repo-relative paths for intra-repo directory symlinks; `dist/commands/workflow/junit.js` matches.
- **TASK 13:** `.bkit/core/engine/commands/workflow/tests-base.ts` (`checkoutRelativeForOutContainment`, `assertSafeOutTarget`, checked before work, before `mkdirSync`, and before `writeFileSync`) exits non-zero (`EXIT.USAGE`) without writing when `--out` is a symlink or non-regular file or traverses a symlinked ancestor inside `top`, while allowing OS-level symlinks above `top` and non-checkout outbox paths; `dist/commands/workflow/tests-base.js` matches.
- **Test-first audit & spot-checks:** `build-tests-green-3-1.md` records `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` across all 5 Group 3 `TEST FIRST` tests (no `Taken over`, `Unproven`, `Changed by a code step`, `Updated tests`, or `Already landed` entries). Independent targeted Vitest spot-checks passed: `unit` tier `.bkit/core/engine/commands/workflow/junit.test.ts` (2 passed for Tasks 11–12), `integration` tier `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` (2 passed for Tasks 9 and 13), and `integration` tier `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` (1 passed for Task 10).
- **Supplied decision record:** `build-decision-1-1.md` (`bkit decisions answers`: `status: DECIDED`, `by: owner`, `assumed: false`) is a historical Group 1 record from `1052-helper-timers-build-plan.md`; no Group 3 gap relies on it.

## Identified Gaps Log

None
