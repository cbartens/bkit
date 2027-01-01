Verdict: FAIL
Fixed: 6

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/typescript-advanced-types/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
DONE — Gap 1: plan with no parent design prints parentMonth null — prints ""; new case red then green (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — Gap 2: held-lock start prints the log line as its message — heldMessage helper used by locks acquire and workflows start; five new cases red then green (.bkit/core/engine/commands/workflow/locks.ts, .bkit/core/engine/commands/workflow/workflows.ts)
DONE — Gap 3: diagnostics carry the [bkit-workflows] prefix twice — run.log passes the line to ctx.log; new case red then green (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — Gap 4: invalid --open-pr leaves the lock behind — checked before the start begins, exit 2 kept; new case red then green (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — Gap 5: failed start prints route go — route is null on a non-zero exit and the verb's output says so; new case (exits 3, 4, 14, 80) red then green; pnpm cli:sync run (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — Gap 6: stale worktree-setup and canonical 11 step keys — prepare-input and 10 step keys (both mentions), copy re-rendered by pnpm bkit:generate (.bkit/core/.bkit/workflows.md, .bkit/workflows.md, docs/testing.md)
BLOCKED — Gap 7: docs/decisions.jsonl update of test-suite-guard-reasons — the ledger writer refuses this row to code agents; bkit-utility-update-decisions must append it: the ship-* keys follow the Step headings, per 1004-step-2-names-match-its-title
