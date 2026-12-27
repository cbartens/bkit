Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log
SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/typescript-advanced-types/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
SKILL — read: `.agents/skills/pnpm/SKILL.md`
DONE — TASK 1: Extract cycle-free `test-identity.ts` leaf (including pure red/green classifiers) and extend `plan-blocks.ts` test-tier parsing — extracted test-identity.ts, re-exported from tests.ts, registered in conventions.test.ts, extended plan-blocks.ts matrix Type/e2e parsing; unit tests pass (.bkit/core/engine/commands/workflow/test-identity.ts)
BLOCKED — TASK 2: test `.bkit/core/engine/commands/workflow/tests.test.ts` `captures scrubbed bounded failureMessage and failureDetail on tests red` — planned test writes workflow-started without an unconsumed build-plan-tests step-done row for group 1 so requireOpenPlanTestsStep exits 2; requires planned-test fixture rewrite to add build-plan-tests step-done row (remaining Task 2 code, docs, and tests pass)
DONE — TASK 3: Extend `junit.ts`, `worktrees.ts`, and `tests-base.ts` with shared bounded-timeout detached-worktree runner — added process-group timeout and load-high waitMs to junit.ts/lib.ts, bounded-timeout install to worktrees.ts, and proveAtParent/replayTempPrefix/sweepStaleReplayWorktrees to tests-base.ts; unit tests pass (.bkit/core/engine/commands/workflow/tests-base.ts)
DONE — TASK 4: Create cycle-free `test-proof.ts` replay preparation, safe-skip classifier, takeover origin resolution, canonical fence reuse, and CLI doc sync (`bkit tests replay`) — created test-proof.ts, moved canonical fence helpers to scrub-secrets.ts, re-exported from context.ts, updated agent-wording.test.ts and conventions.test.ts, wired replay verb in tests.ts, synced .bkit/core/.bkit/cli.md; unit, integration, agent-wording, cli-doc, and conventions tests pass (.bkit/core/engine/commands/workflow/test-proof.ts)
BLOCKED — TASK 5: test `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` `clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven` — planned test invokes `bkit decisions pending --file=${statusPath}` and asserts `pending.json?.pending`, whereas `decisions pending` requires `--fid` and `--month` and outputs `items`/`count`; requires planned-test rewrite (all 4 Task 5 unit tests and all preceding replay/--apply/tests-green/untouched-red assertions pass)
