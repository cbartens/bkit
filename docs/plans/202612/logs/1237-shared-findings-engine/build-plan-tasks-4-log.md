Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 11: Fold active-run snapshots across rounds up to targetRound in bkit review open — added foldedStepSnapshot keyed by finding key/id so Round-1 unsettled findings persist when Round 2 finishes PASS or reports only new findings (.bkit/core/engine/commands/workflow/review.ts)
DONE — TASK 12: Limit stale-evidence invalidation to rejected checks in bkit review open — filtered checkStaleEvidence inputs to result === "rejected" so confirmed findings stay settled and unsettled check history is preserved after fix commits (.bkit/core/engine/commands/workflow/review.ts)
DONE — TASK 13: Narrow resolveAcceptedFindings id extraction and lookup — restricted FINDING_ID_RE to [CPD] prefixes scanned on item.title only, resolved strictly against attemptMap when known, and preserved legacy location fallback (.bkit/core/engine/commands/workflow/challenge.ts)
DONE — TASK 14: Fix normalizeEvidenceFile blank/dot/cwd-equal and line-range handling — returns "" for empty, whitespace, backtick-only, ".", and cwd-equal inputs and strips :start-end ranges (.bkit/core/engine/commands/workflow/review-findings.ts)
DONE — TASK 15: Fail closed on unresolved round-2 diff in bkit review open — declared EXIT_DIFF_FAILED (27), verified fallback base commit resolution, and threw CommandError with [bkit-review] diagnostic on unresolved range or tryWriteDiffArtifact failure (.bkit/core/engine/commands/workflow/review.ts)
