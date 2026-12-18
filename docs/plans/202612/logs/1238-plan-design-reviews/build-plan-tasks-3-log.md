Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 8: Quoted inline-code field markers in finding titles or Evidence sub-lines corrupt Location/Confidence/Prior parsing and reject valid or legacy reports — masked inline code spans via ANY_SPAN in extractInlineFields and stripTitleFields (.bkit/core/engine/commands/workflow/review-findings.ts)
DONE — TASK 9: status route feeds all historical rejected checks into checkStaleEvidence — extracted shared evaluateStaleRejectedChecks in review-findings.ts and wired it into status.ts route() and review.ts (.bkit/core/engine/commands/workflow/review-findings.ts, .bkit/core/engine/commands/workflow/status.ts, .bkit/core/engine/commands/workflow/review.ts)
DONE — TASK 10: deriveFindingStatuses excludes stale current-round checks from checksUsed — recorded validRoundCheckKeys before skipping staleIds binding in deriveFindingStatuses (.bkit/core/engine/commands/workflow/review-findings.ts)
DONE — TASK 12: extractSectionTitle drops the next sentence when punctuation follows a bold lead — updated bold-lead regex in extractSectionTitle to tolerate single asterisks and absorb trailing sentence punctuation after closing ** (.bkit/core/engine/commands/workflow/review-findings.ts)
DONE — TASK 11: Double-quoted FINDING_KEY, CHECK_WHY and CHECK_RUN in bkit-plan.md and bkit-design.md review check commands execute embedded backticks or $(...) and echo expanded $VAR secrets unscrubbed — single-quoted --key/--why/--run with embedded single-quote escaping rule in bkit-plan.md Step 6 and bkit-design.md Step 8, scrubbed target.key and key in review.ts EXIT_KEY_MISMATCH, regenerated render snapshots, synced all five host mirrors via upgrade, and rebuilt dist/ (.bkit/core/workflows/bkit-plan.md, .bkit/core/workflows/bkit-design.md, .bkit/core/engine/commands/workflow/review.ts, .bkit/core/engine/render/__snapshots__/bkit-plan.none.txt, .bkit/core/engine/render/__snapshots__/bkit-design.none.txt, dist/commands/workflow/review.js)
