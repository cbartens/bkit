Verdict: PASS
Failures: 0
Fixable: false
Tasks: 21, 22, 23, 24, 25
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 6

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

All five Group 6 tasks (Tasks 21–25) are satisfied in the group diff and codebase:

- **TASK 21:** `normalizeEvidenceFile` in `.bkit/core/engine/commands/workflow/review-findings.ts` rejects blank, dot, and URI-scheme paths and enforces real-path containment against `repoRoot(cwd)`; `bkit review check` in `.bkit/core/engine/commands/workflow/review.ts` rejects empty, `.`, `..`, out-of-repo, and URI-scheme `--evidence-file` values with `EXIT_INVALID_CHECK`.
- **TASK 22:** `resolveAcceptedFindings` in `.bkit/core/engine/commands/workflow/challenge.ts` uses `decisionHeader` to skip decision files declaring a non-`CHALLENGE` `Question` or non-`challenge` `From` (preserving headerless legacy fixtures), and extracts finding IDs from `item.title` only with legacy location fallback when no ID is present.
- **TASK 23:** `latestStepSnapshot` in `.bkit/core/engine/commands/workflow/review.ts` matches only the requested `round` without falling back to an earlier round, so `bkit review check` exits `EXIT_NO_FINDING` when no snapshot exists for that round.
- **TASK 24:** `readStatusRows` in `.bkit/core/engine/commands/workflow/review.ts` validates `status.jsonl` through `parseStatusLines` plus an array check and throws `CommandError(EXIT_NO_STATUS)` naming the offending line with the `[bkit-review]` prefix.
- **TASK 25:** `parseFindings` strips surrounding backticks on `Prior` and `Confidence`, and `metaFields` extracts all `META` fields when an own-line `Confidence`/`Evidence`/`Prior` line also contains core meta fields (`Severity`, `Fixable`, `Location`).

Compiled `dist/` outputs and graph docs (`DETAILS.md`, `docs/capabilities.md`) match the TypeScript edits. Test-first audit `build-tests-green-6-1.md` is `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, with no loosened, taken-over, or already-landed tests. `build-decision-1-1.md` applies to Group 2 Verify attempt 2 and has no bearing on Group 6. Unit tier verified locally (`pnpm vitest run` at 1-min load 7.48): `review-findings.test.ts` (18 passed), `review.test.ts` (11 passed), `challenge.test.ts` (91 passed) — 3 files, 120 tests passed.

## Identified Gaps Log

None
