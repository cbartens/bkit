Verdict: PASS
Failures: 0
Fixable: false
Tasks: 36, 37, 38, 39, 40
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 10

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `docs/plans/202612/logs/1237-shared-findings-engine/build-plan-verify-10-1.md` (attempt 1 — `CONCERNS`, 1 fixable gap on Task 36; remediated in `docs/plans/202612/logs/1237-shared-findings-engine/build-plan-gaps-remediate-10-1-log.md`)

## Notes

Verified Group 10 (`Tasks 36, 37, 38, 39, 40`, attempt 2) against `build-brief-10-1.md`, `build-diff-10-2.md`, `build-tests-green-10-2.md`, `build-plan-verify-10-1.md`, `build-plan-gaps-remediate-10-1-log.md`, `build-decision-1-2.md`, and the codebase. Ran Vitest unit tier (`pnpm bkit:test:file`) on `.bkit/core/engine/commands/workflow/review.test.ts`, `.bkit/core/engine/commands/workflow/counters.test.ts`, `.bkit/core/engine/commands/workflow/decisions.test.ts`, `.bkit/core/engine/commands/workflow/review-findings.test.ts`, and `.bkit/core/engine/commands/workflow/challenge.test.ts` (5 test files, 432/432 tests passed).

- **Task 36 (satisfied — attempt 1 gap closed):** `.bkit/core/engine/commands/workflow/review.ts:829-861` detects stale same-round `rejected` checks via `checkStaleEvidence` so fresh `HEAD` checks supersede them without `EXIT_CONFLICT` or replaying stale SHAs, while non-stale checks still enforce replay and `EXIT_CONFLICT`. Attempt 1's downstream staleness gap is fixed in `.bkit/core/engine/commands/workflow/challenge.ts:892-915` (`challenge merge`) and `.bkit/core/engine/commands/workflow/review.ts:467-514` (`review open`), which now evaluate `currentStale` and `priorStale` against each finding's latest check row (`latestCurrentById` / `latestPriorByKey`) so superseding `confirmed` or fresh `rejected` checks at `HEAD` settle the finding cleanly. Covered by the planned test in `review.test.ts` and new regression tests in `challenge.test.ts` and `review.test.ts`; `dist/` and `docs/capabilities.md` are updated in sync.
- **Task 37 (satisfied):** `continuedByOwner` in `.bkit/core/engine/commands/workflow/counters.ts:315-409` checks `decisionHeader(text).Question?.trim() === "UNSETTLED"`, ignores `decision-counts` rows with `loop`, verifies `by === "owner"` and `Try again` across parsed item numbers (falling back to `countsRow.questions`), and binds to optional `pauseFile`; `decisions route` in `.bkit/core/engine/commands/workflow/decisions.ts:1515-1536` enforces `i.by === "owner"` on every routed `UNSETTLED` item and passes `pauseFile: file` to `grantLoopAllowance`.
- **Task 38 (satisfied):** `checkoutRoot` and `normalizeEvidenceFile` in `.bkit/core/engine/commands/workflow/review-findings.ts:119-177` anchor containment to `git rev-parse --show-toplevel`, return checkout-root-relative paths (`relRoot`), and reject single-letter drive prefixes (`/^[a-zA-Z]:/`) alongside `URI_SCHEME`; `checkStaleEvidence` and `readWidenedDiff` run git diffs from `checkoutRoot(cwd)`; `bkit review check` (`.bkit/core/engine/commands/workflow/review.ts:751-788`) rejects drive-letter and worktree-escaping `--evidence-file` inputs with `EXIT_INVALID_CHECK`.
- **Task 39 (satisfied):** `resolveAcceptedFindings` and `acceptedLocations` in `.bkit/core/engine/commands/workflow/challenge.ts:220,256` skip items with `item.rejected === true`.
- **Task 40 (satisfied):** `normalizeEvidenceFile` returns canonical checkout-root-relative paths from subdirectories and `checkStaleEvidence` normalizes `git diff --name-only` output and `evidence.files` against `checkoutRoot(cwd)`.
- **Already landed (`build-tests-green-10-2.md`):**
  - Task 37 `.bkit/core/engine/commands/workflow/decisions.test.ts` `"decisions route stops UNSETTLED when the routed pause lacks owner approval even if another pause matches continuedByOwner"` — passed at the group's red, accepted by the tests step because `decisions.ts:1519` already enforces `i.by === "owner"` on every item of the routed `UNSETTLED` pause before calling `grantLoopAllowance`.
- **Supplied decision record (`build-decision-1-2.md`):** Verified via `bkit decisions answers` (`status: DECIDED`; all items `Decide` / `Fix now` -> Group 8 Tasks 28–30); accepts no Group 10 gap.

## Identified Gaps Log

None
