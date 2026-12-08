Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 14: GIT_GLOBAL_VALUE_OPTS and parseGit global-option stride from .bkit/core/hooks/guardrails-deny.js:11
SOURCE — TASK 14: Cursor hook JSON permission ("deny" | "ask" | "allow") via run({ command }) from .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts:23
WROTE — TASK 14: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `blocks force-push and asks on git reset, git stash and git push after space-separated --attr-source`
SOURCE — TASK 14: five-host verdict record via verdictByHost(command) and ALL("deny") from .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:303
WROTE — TASK 14: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `env-wrapped git --attr-source force-push stays denied on all five hooks`
