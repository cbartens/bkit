Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/vitest/references/features-mocking.md`
SKILL — read: `.agents/skills/vitest/references/core-test-api.md`
SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/node/rules/testing.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
SOURCE — TASK 3: LocalDevSync fields (state, reason, ahead, behind, to, target, installed, line) from .bkit/core/engine/commands/workflow/local-dev.ts:44
SOURCE — TASK 3: line "dependency install failed" and "landed on origin/dev (short)" prefix from .bkit/core/engine/commands/workflow/local-dev.ts:109
SOURCE — TASK 3: PACKAGE_RUNNER "pnpm" from .bkit/core/engine/shared/package-manager.ts:17
SOURCE — TASK 3: runtimeDevPushes false for CLOUD_CLAUDE from .bkit/core/engine/commands/workflow/runtime.ts:171
SOURCE — TASK 3: gh pr list / pr view / pr merge shapes from .bkit/core/engine/commands/workflow/prs.ts:156
SOURCE — TASK 3: fixture-install-runs and fixture-install-args from tests/fixtures/gates/pnpm.cjs:17
SOURCE — TASK 4: replay log text from .bkit/core/engine/commands/workflow/branches.ts:1401
SOURCE — TASK 4: refusal texts from .bkit/core/engine/commands/workflow/worktrees.ts:603
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `branches sync-dev > emits localDev and keeps exit 16 when the install fails`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `branches sync-dev > ahead: reports the counts and no git pull --rebase advice`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `branches land > fast-forwards local dev to the fetched origin/dev tip and emits localDev`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `branches land > a runtime that cannot push dev emits localDev not-applicable`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `branches land > a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `branches land > the landPr fallback on a runtime that pushes dev emits localDev`
WROTE — TASK 3: `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `bkit-design.md local close squash > the close JSON reports localDev blocked: edited-files and exits 0`
WROTE — TASK 3: `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `bkit-design.md local close squash > a close that moves local dev under the main checkout runs one frozen install`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/branches.test.ts` `branches push > the own-commit replay log names a manual step, not git pull --rebase`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `branches land > unpushedDevCause advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/worktrees.test.ts` `assertShipEligible > advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/worktrees.test.ts` `bkit worktrees setup --help > EXIT_REFUSED help drops publish dev, then re-run for manual level-up`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/worktrees.test.ts` `worktrees setup > inheritedDevRefusal advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev`
