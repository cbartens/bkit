Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 10: Enforce exact Group 4 row count (23) and required Group 4 Point keys in validateAuthorityTable and tighten hasBuildSensitiveFileRow — unit test green (.bkit/core/engine/audits/workflows/ask-point-authority.test.ts)
DONE — TASK 11: Scan unfenced prose header and tighten ISSUE_REF_RE, INTERNAL_LEDGER_KEY_RE, and BARE_RECOMMENDED_NONE_RE in validateAuthorityTable — unit test green (.bkit/core/engine/audits/workflows/ask-point-authority.test.ts)
DONE — TASK 12: Track fenced blocks, enforce separator row and closing unescaped pipe, stop after canonical table, and handle escaped backslashes in parseAuthorityTable and splitEscapedPipeRow — unit test green (.bkit/core/engine/audits/workflows/ask-point-authority.test.ts)
DONE — TASK 13: Add fail-closed unclassified default and Group 4 precedence over Group 2 and Group 3 under Active-run boundary and resolution, expand rule:sensitive-files trigger to checked/built/unsure, and sync .bkit/workflows.md via bkit upgrade — unit test green (.bkit/core/.bkit/workflows.md, .bkit/workflows.md)
DONE — TASK 14: Verified takeover rewrites in ask-point-authority.test.ts (EXPECTED_GROUP4_COUNT exact length 23 and exact byPoint Group 4 lookups for workflow:build.check-harm and workflow:build.unsettled) pass 15/15 — unit test green (.bkit/core/engine/audits/workflows/ask-point-authority.test.ts)
