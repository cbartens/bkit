Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 17: bkit-build Step 11 single-quotes key/why/run with escape hint (.bkit/core/workflows/bkit-build.md, .bkit/instructions.md, mirrors)
DONE — TASK 18: bkit-build Step 11 also single-quotes evidence-file (.bkit/core/workflows/bkit-build.md, mirrors, snapshots)
DONE — TASK 19: scrubSecrets no longer treats XDG_SESSION_*, DESKTOP_SESSION and similar session labels as credentials (.bkit/core/engine/commands/workflow/scrub-secrets.ts)
DONE — TASK 20: maskInlineCode pairs backtick runs Markdown-style, so a backslash never escapes a closing backtick (.bkit/core/engine/commands/workflow/review-findings.ts)
DONE — TASK 21: bkit-plan Step 6 and bkit-design Step 8 single-quote evidence-file; design spike check binds EVIDENCE_FILE to design-spike.md; two older shape tests updated (.bkit/core/workflows/bkit-plan.md, bkit-design.md)
DONE — restore: the two older workflow-shape.test.ts tests (design-spike and five-host render flows) restored to the recorded baseline; takeover TASK 22 and 23 rewrite them, so they fail until then
