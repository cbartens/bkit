Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 20: validateAuthorityTable scans all non-table lines (pre-table, post-table, fenced blocks) under Managed-run ask-point authority — passed (.bkit/core/engine/audits/workflows/ask-point-authority.test.ts)
DONE — TASK 21: parseAuthorityTable enforces separator column count against header and CommonMark §4.5 backtick fence opening — passed (.bkit/core/engine/audits/workflows/ask-point-authority.test.ts)
DONE — TASK 22: findUnclassifiedWorkflowPauses parses quoted/space-separated flags, Q{n} headings (mapping Draft acceptance scenario and skipping placeholders), digit-bearing PAUSE_QUESTION, non-suppressed prose reason waits, and backtick-only fallback matching — passed (.bkit/core/engine/audits/workflows/ask-point-authority.test.ts)
DONE — TASK 23: validateAuthorityTable scans all non-table lines (pre/post-table prose and fenced blocks) and ISSUE_REF_RE catches repo-qualified #NNNN and /issues/NNNN refs — passed (.bkit/core/engine/audits/workflows/ask-point-authority.test.ts)
