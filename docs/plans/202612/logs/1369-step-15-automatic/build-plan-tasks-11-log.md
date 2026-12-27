Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 34: Reject duplicate Verdict headers, duplicate Proof/evidenceHash lines, and valid-plus-malformed duplicate task blocks fail-closed — parseVerdictArtifact rejects duplicate Verdict headers and duplicate Proof/evidenceHash lines and records (task, test, testName) on malformed blocks; runApplyMode rejects any key present in both items and malformed blocks without writing test-proof rows (.bkit/core/engine/commands/workflow/test-proof.ts)
DONE — TASK 35: Sanitize newline-split fence markers in scrubSingleLine — scrubSingleLine now collapses CR/LF runs to a single space before calling sanitizeFenceToken and slicing to maxChars so neither single-line fields nor table cells can emit literal FENCE_OPEN or FENCE_CLOSE tokens (.bkit/core/engine/commands/workflow/test-proof.ts)
