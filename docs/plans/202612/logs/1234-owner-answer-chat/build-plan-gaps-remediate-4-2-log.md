Verdict: FAIL
Fixed: 0

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

BLOCKED — Gap 1: Task 9 `classifyShell` test gap — fixing it edits a planned test, which a code step may not do; it goes to a fix task at the decision pause.
BLOCKED — Gap 2: Task 11 Cursor headline gap — the owner-approved change to `.bkit/core/.cursor/hooks/bkit-guardrails.cjs` is routed to a fix task at the decision pause.
BLOCKED — Gap 3: Task 9 docs gap (`prompts.md:487` and the `guardrails-decisions-owner` entry) — held for the decision pause so it becomes a planned fix task with gaps 1 and 2; fixable as a doc change.
