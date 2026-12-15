Verdict: PASS
Failures: 0
Fixable: false
Tasks: 11, 12, 13, 14, 15
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

All five Group 4 tasks (Tasks 11–15) map to real changes in the group diff (`build-diff-4-1.md`), compiled `dist/` outputs, and passing `TEST FIRST` tests in `build-tests-green-4-1.md` (`Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, no updated/taken-over/unproven/already-landed entries). `build-plan-current.md` is `PASS` (`Affected: 0`). Supplied `build-decision-1-1.md` applies to Group 2 (Task 5 / Task 10), not Group 4.

- **Task 11:** `foldedStepSnapshot` in `.bkit/core/engine/commands/workflow/review.ts` folds active-run `step-done` snapshots across rounds `<= targetRound` keyed by `key`/`id` with later rounds updating earlier entries, retaining unsettled Round-1 findings in `findings` and `unsettledHigh` after Round 2 finishes `PASS`.
- **Task 12:** `review.ts` scopes `checkStaleEvidence` in `bkit review open` strictly to `result === "rejected"` checks (keeping current-round non-rejected checks fresh so superseded prior rejections do not invalidate them), preserving `confirmed` status and `unsettledHigh[].checks` history after fix commits edit `evidence.files`.
- **Task 13:** `resolveAcceptedFindings` in `.bkit/core/engine/commands/workflow/challenge.ts` narrows `FINDING_ID_RE` to `\b([CPD]\d+-\d+)\b`, scans `item.title` only, resolves strictly against `attemptMap` when known (`const lookup = attemptMap ?? byId`), and preserves legacy location fallback when `item.title` carries no finding id.
- **Task 14:** `normalizeEvidenceFile` in `.bkit/core/engine/commands/workflow/review-findings.ts` returns `""` for empty, whitespace, backtick-only, `"."`, `"./"`, and `cwd`-equal inputs (causing `bkit review check --result=rejected --evidence-file=""` to fail with `EXIT_INVALID_CHECK`) and strips `:start-end` / `:line:col` suffixes.
- **Task 15:** `review.ts` declares `EXIT_DIFF_FAILED = 27` in `reviewCommand.verbs.open.exitCodes` and throws `CommandError(EXIT_DIFF_FAILED, ...)` (emitted with `[bkit-review]` diagnostic) without writing a diff-less Round-2 artifact whenever both the Round-1 base commit and fallback `defaultRange` fail to resolve or `tryWriteDiffArtifact` returns `ok: false`. The existing fallback integration test fixture in `.bkit/core/engine/commands/workflow/review.integration.test.ts` sets `refs/remotes/origin/dev` so valid fallback remains exercised.

Local test re-execution was skipped because 1-minute load (`uptime`) was above 10 (`33.29`); test verification relies on `build-tests-green-4-1.md` and code inspection, with the group gate covering the full affected suite.

## Identified Gaps Log

None
