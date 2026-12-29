Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/node/rules/testing.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/vitest/references/core-test-api.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
SOURCE — TASK 1: pinned install bullet from .bkit/core/engine/commands/workflow/skills.ts:53
SOURCE — TASK 1: PLAN_REVIEW decision file and status rows from .bkit/core/engine/commands/workflow/plans.test.ts:285
SOURCE — TASK 1: workflow lock line from .bkit/core/engine/commands/workflow/locks.ts:121
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/plans.test.ts` `the keep list holds the plan, design, step log, decision files and installed skills only`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --fid deletes the run files of one feature in one commit`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --dry-run lists files and sizes and changes nothing`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune never deletes an untracked or changed file`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune never follows a symbolic link out of the log folder`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune skips a feature with an open worktree or a held lock`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `fids find, skills recommend and plans unreviewed answer the same after a prune`
SOURCE — TASK 2: GitHub state closed from .bkit/core/engine/commands/workflow/tracker.ts:960
SOURCE — TASK 2: ship workflow-done row from .bkit/core/engine/checks/before/repo.ts:317
SOURCE — TASK 2: Linear state type from .bkit/core/engine/commands/workflow/tracker.ts:993
SOURCE — TASK 2: Jira statusCategory key from .bkit/core/engine/commands/workflow/tracker.ts:1044
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all prunes closed issues only, and an issue-less feature only after a finished ship run`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all skips what it could not check and exits 80`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/plans.test.ts` `issueClosed tells an open issue from a closed one on Linear and Jira`
