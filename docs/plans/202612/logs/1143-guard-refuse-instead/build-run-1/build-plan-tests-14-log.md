Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 43: CPU-clock deadline (`cpuMs`) and the `analysis-deadline` verdict from .bkit/core/hooks/guardrails-cmd.js:223 and .bkit/core/hooks/guardrails-tiers.js:1239
SOURCE — TASK 44: friction row key `guard-retry-{rule}` and `recurrenceCount` from .bkit/core/engine/commands/workflow/guard.integration.test.ts:92
SOURCE — TASK 45: `migrateLocalAsks(root, { dryRun })` signature and the seeded ask rows from .bkit/core/engine/install/local-asks.test.ts:33
SOURCE — TASK 46: `moved` and `kept` entry shape (`file`, `entry`, `action`, `prefix`) observed from the dry run of migrateLocalAsks in .bkit/core/engine/install/local-asks.ts:205
SOURCE — TASK 47: shell write verdict `{ tier: "edit" }` observed from classifyShell in .bkit/core/hooks/guardrails-tiers.js:1253
WROTE — TASK 43: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `refuse once — Claude Code refuses a retry whose analysis hits the deadline again`
WROTE — TASK 44: `.bkit/core/engine/commands/workflow/guard.integration.test.ts` `bkit guard retries › a retry before --since is counted by a later run with an earlier --since`
WROTE — TASK 45: `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › a failed package.json write leaves the local ask rows in place`
WROTE — TASK 46: `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › finds prompt rules in every .codex/rules/*.rules file and with extra keyword arguments`
WROTE — TASK 47: `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny`
WROTE — TASK 47: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `chained forms › a shell write into a live hook or permission file is a hard deny`
