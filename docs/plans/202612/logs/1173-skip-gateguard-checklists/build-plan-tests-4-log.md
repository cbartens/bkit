Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 10: ctx.guard.commonDir/root shape from `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` checkoutCtx; linked-worktree layout from linkedWorktree in the same file
SOURCE — TASK 10: blocked sequence per host from `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` onceThenRuns (used by the .github/workflows refuse-once test)
WROTE — TASK 10: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write from a scratch repository under tmp/ into the enclosing repository keeps the edit verdict`
WROTE — TASK 10: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › isScratchPath from a scratch repository under tmp/ is false for a file of the enclosing repository`
WROTE — TASK 10: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › isScratchPath is false for a path outside the repository that is not in a system temp folder`
WROTE — TASK 10: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write outside the repository and outside the system temp folders keeps the edit verdict`
WROTE — TASK 10: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › isScratchPath from a linked worktree is false for a main-checkout file and for the main checkout's tmp/`
WROTE — TASK 10: `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › a write outside the repo and outside the system temp folders is refused once, then its retry carries the checklist`
WROTE — TASK 10: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/` (takeover, exact old name restored, asserts false for both)
WROTE — TASK 10: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout` (takeover, exact old name restored, outside target under os.tmpdir())
WROTE — TASK 10: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › isScratchPath is true for a path outside the repository` (takeover, outside paths under os.tmpdir(), absolute and relative)
NOTE — TASK 10: parity `edit tiers › a write outside the repo is refused once, then runs with no checklist` restored to its committed name and lines
