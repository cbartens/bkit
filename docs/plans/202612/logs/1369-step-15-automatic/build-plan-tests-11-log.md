Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 34: parseVerdictArtifact and runApplyMode from .bkit/core/engine/commands/workflow/test-proof.ts:620-950
SOURCE — TASK 35: scrubSingleLine, sanitizeTableCell, and sealEvidencePacket from .bkit/core/engine/commands/workflow/test-proof.ts:375-465
SOURCE — TASK 35: FENCE_OPEN and FENCE_CLOSE from .bkit/core/engine/commands/workflow/scrub-secrets.ts:78-79
WROTE — TASK 34: `.bkit/core/engine/commands/workflow/test-proof.test.ts` `rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply`
WROTE — TASK 35: `.bkit/core/engine/commands/workflow/test-proof.test.ts` `sanitizes newline-split fence markers in single-line fields and table cells in sealEvidencePacket`
