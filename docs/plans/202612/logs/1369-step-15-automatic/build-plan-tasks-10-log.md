Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 29: Bounded parseVerdictArtifact task chunks at the earliest following markdown heading (/^#{1,6}\s+/m) so incomplete blocks cannot borrow Proof fields from unparsed headings (.bkit/core/engine/commands/workflow/test-proof.ts)
DONE — TASK 30: Separated heading code sanitization from table-cell pipe escaping in sealEvidencePacket and added sanitized-alias receipt lookup in runApplyMode so test names with pipes, backticks, or redacted tokens round-trip cleanly (.bkit/core/engine/commands/workflow/test-proof.ts)
DONE — TASK 31: Excluded active-run receipts already covered by a live-matching red-replayed test-proof row from omitted-receipt and empty-body errors in runApplyMode (.bkit/core/engine/commands/workflow/test-proof.ts)
DONE — TASK 32: Enforced fs.statSync(...).isFile() for both allowMissing=false and existing leaves with allowMissing=true in resolveContainedPath so directory paths fail closed instead of crashing with EISDIR (.bkit/core/engine/commands/workflow/test-identity.ts)
DONE — TASK 33: Emitted test-proof-apply on every parsed review with malformed flag in runApplyMode and folded latestProofs by (task, test, testName) while preserving ownerRequired across malformed retries in buildBlock (.bkit/core/engine/commands/workflow/test-proof.ts, .bkit/core/engine/commands/workflow/run-facts.ts)
