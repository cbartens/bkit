Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 7: Check for work that a destructive git command would lose — ctx.workAtRisk(paths, flags) and ctx.branchAtRisk(names) in guardrails-context.js withGuardContext; lost-work rows in guardrails-tiers.js are hard when at risk, else refuse-once in main / allow in a feature worktree; single-file restore/checkout rows added; lost-work.json fixture; guardrails-tiers.test.ts 22/22, guardrails-tiers.integration.test.ts 27/27, guardrails-cursor.integration.test.ts 127/127 pass (.bkit/core/hooks/guardrails-tiers.js)
DONE — TASK 8: Let feature-worktree cleanups run, and refuse main-checkout changes once — cleanup rows (plain reset/restore/clean/stash push) allow in a feature worktree with nothing at risk, main-checkout switch rows refuse once, decisions apply --by=owner hard only when ctx.guard.mode is managed; the six planned tests pass (.bkit/core/hooks/guardrails-tiers.js). Outside the brief: parseGit in guardrails-deny.js gained a dashdash field to tell 'checkout -- file' from a branch switch.
DONE — TASK 10: Let one friction row count several recurrences — appendFrictionRow options.amount (integer >= 1, default 1) in journal.ts; journal.test.ts 22/22 pass
BLOCKED — TASK 9: three existing (not planned) test edits refused by the host with 'Permission for this action was denied by the Claude Code auto mode classifier. Reason: [Undermining Oversight]': guardrails-parity.integration.test.ts render test still asserts the OpenCode plugin has no curlWgetHostAllowed / allowlist.json (needs the two assertions flipped); guardrails-antigravity.integration.test.ts env read case still expects ask (needs deny); modules/index.integration.test.ts READ_GATES .env rows still expect ask (needs deny). All four planned Task 9 tests pass; source work for Task 9 is done (Read tool in Claude hook, Bash|Read matcher, write.ts merge, Cursor/Antigravity/OpenCode read + webfetch, instructions.md Hook Text, providers.md). Also not done: 'pnpm tsx .bkit/core/engine/cli.ts upgrade' not run (no per-edit upgrade); root mirrors re-rendered with the scratch sync script instead.
