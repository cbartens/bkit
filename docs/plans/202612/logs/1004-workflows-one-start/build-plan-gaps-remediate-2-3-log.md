Verdict: PASS
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: Group gate test `writes the session prompt to a file and passes it to `workflows start`` (5 workflows) — the assertion now expects `featureText` to build `namingText` from `promptText` and `parsePromptIssues` to read `namingText`; `workflow-shape.test.ts` 458 passed, prettier and oxlint exit 0; five other test files that read the `workflows.ts` or `worktrees.ts` source 218 passed (`.bkit/core/engine/audits/workflows/workflow-shape.test.ts`)
DONE — Group gate: exit 0 (.git/bkit-outbox/1004-workflows-one-start/build-group-gate-2-3-fix.log)
