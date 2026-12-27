Verdict: PASS
Failures: 0
Fixable: false
Tasks: 38, 39, 40, 41, 42
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 13

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

All five Group 13 challenge round 3 tasks (Tasks 38–42) satisfy their `DONE WHEN` and `TEST FIRST` requirements in `.bkit/core/engine/commands/workflow/test-proof.ts` (with matching compiled output in `dist/commands/workflow/test-proof.js`, confirmed clean by `pnpm bkit:check:dist`), `.bkit/core/engine/commands/workflow/test-proof.test.ts`, and `.bkit/core/engine/commands/workflow/run-facts.test.ts`.

- **Task 38:** `testsReplayVerb` separates each task's own red state (`redByKey`) from its takeover-propagated lock baseline (`lockByKey`), matching `tests.ts` `redEntries()` and `lockBaselines()` on takeover chains.
- **Task 39:** `runApplyMode` keys `liveRedReplayed` by `(task, test, testName)` without `evidenceHash` and filters pending receipts via `isReceiptPending` (`isLiveReceiptCandidate` + trusted-header `readPacketEvidenceHashes`), preventing spurious `omitted active receipt` errors for reverted or drifted receipts.
- **Task 40:** `testsReplayVerb` keys `existingReceipts` by whole-file `candidateBlob` and `candidateFileSha256` alongside `candidateBlock`, requires `candidatePassed === true` and a non-transient skip for reuse, and accounts reused detached-checkout `preFixSha` entries in `distinctShas` to enforce the 4-checkout cap.
- **Task 41:** `runApplyMode` checks receipt existence (`missing-receipt`) and `evidenceHash` match (`evidence-hash-mismatch`) before accepting `OWNER_REQUIRED` into `ownerRequiredKeys`, failing closed as `repairable: true` without inflating `ownerRequired`. The existing non-planned test fixture in `test-proof.test.ts` gained its matching Task 2 receipt without loosening assertions.
- **Task 42:** `runApplyMode` emits `malformed: reviewerErrors > 0 && parsed.items.length === 0` on `test-proof-apply`, preserving prior valid `verdictOwnerRequired` in `buildBlock()` across empty-body and wholly unparsed-heading retries while resetting cleanly on parsed retries.
- **Test-first audit (`build-tests-green-13-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`; all five planned tests transitioned `red` → `passed`.
- **Checks run:** Vitest `unit` suite on `.bkit/core/engine/commands/workflow/test-proof.test.ts` (30/30 passed) and `.bkit/core/engine/commands/workflow/run-facts.test.ts` (148/148 passed); `pnpm bkit:lint:file` on the three changed `.ts` files (0 errors, 0 warnings); `pnpm bkit:check:dist` (exit 0).
- **Other diff notes:** `docs/deferrals.jsonl` additions in `build-diff-13-1.md` are `build-challenge` `LOW` / `out-of-goal` deferrals unrelated to Tasks 38–42; `bkit-text-ceiling.json` is unchanged and unaffected; `build-plan-current.md` reports `Affected: 0`.

## Identified Gaps Log

None
