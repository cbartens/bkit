Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 29: Do not invalidate a prior-round rejected check as stale in review.ts once targetRound has a recorded step-done snapshot that did not re-raise the finding — skipped stale-evidence invalidation on prior-round rejected checks not present in targetRound recorded snapshot; review.test.ts (14/14) and review.integration.test.ts (5/5) pass (.bkit/core/engine/commands/workflow/review.ts)
DONE — TASK 30: Fold active-run build-challenge snapshots across rounds in run-facts.ts buildBlock so build.challenge.verdict matches review.ts and summary.ts — folded active-run build-challenge snapshots across rounds preserving missingReport on null snapshots; run-facts.test.ts (86/86) passes (.bkit/core/engine/commands/workflow/run-facts.ts)
DONE — TASK 28: Refresh docs/capabilities.md on the working tree so pnpm bkit:graph:check passes after Task 27 — ran graphify build + register on working tree after Tasks 29 & 30; pnpm bkit:graph:check exits 0 (docs/capabilities.md)
