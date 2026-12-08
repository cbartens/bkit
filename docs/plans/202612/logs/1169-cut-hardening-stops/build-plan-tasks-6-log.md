Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 14: launcher ignores a git-tracked .bkit/.env and says so (.bkit/core/engine/commands/launch.ts, docs/security.md)
DONE — TASK 15: sentinel write re-checks the real path against the repository (sentinelWriteEscape in branches.ts); branches.test.ts passes (324)
DONE — TASK 16: refused reconcile paths emit sentinelError once; syncVerb skips a second record (branches.ts); branches.test.ts passes (324)
DONE — TASK 17: lexer counts brace depth in ${...} and passes inner $(...) and backtick bodies to subshell (.bkit/core/hooks/shell-lex.js); guardrails-tiers.test.ts (57) and guardrails-parity.integration.test.ts (103) pass; host hook mirrors not yet re-rendered
BLOCKED — bkit:generate: the permission classifier denied `pnpm bkit:generate` and `pnpm bkit install`, so the hook mirrors still carry the old lexer and five guardrails-cursor.integration.test.ts mirror-freshness tests stay red
