Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/node/rules/testing.md`
SKILL — read: `.agents/skills/bash-scripting/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
SOURCE — TASK 4: tests-lock status lines `lock=tests` / `outcome=gave-up` and exit 75 from .bkit/core/engine/commands/lib.ts:253
SOURCE — TASK 4: status file env var `LOCAL_STACK_LOCK_STATUS_FILE` from .bkit/core/engine/commands/lib.ts:172
WROTE — TASK 4: `.bkit/core/engine/commands/land.test.ts` `throws LandLockWait with exit code 1 after one attempt when the landing gate waits on the tests lock`
SOURCE — TASK 5: PR-close pre-push status file handed to `git push` from .bkit/core/engine/commands/workflow/branches.ts:1003
SOURCE — TASK 5: workflow lock line `{at} {workflow} {fid} {token}` from .bkit/core/engine/commands/workflow/locks.ts:116
SOURCE — TASK 5: `Lock removal failed` line text from .bkit/core/engine/commands/workflow/branches.ts:3731
SOURCE — TASK 5: printed command shape (`cd` into the main checkout, `resolveBkitBinary`, the call's flags) from docs/plans/202612/981-design-stop-between-plan.md:280
SOURCE — TASK 5: pinned binary `node_modules/.bin/bkit` from .bkit/core/engine/commands/workflow/repo.ts:75
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `returns exit 81 when the direct landing waits on the tests lock`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `returns exit 81 when a PR-close push waits on the tests lock`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `returns exit 19 when removing the workflow lock throws after the landing`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `prints the command to repeat when nothing landed, and not on exit 18`
SOURCE — TASK 6: Step 12 / Step 8 `Route:` of `branches land`, `**Locks:**`, Gate items and Final return from .bkit/core/workflows/bkit-design.md:699
SOURCE — TASK 6: **Commands** exit 81 contract from .bkit/core/workflows/bkit-design.md:36
SOURCE — TASK 6: route wording, `CANONICAL_REF` = `origin/dev`, `LAND_WARNING` from docs/plans/202612/981-design-stop-between-plan.md:284
WROTE — TASK 6: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design and plan route branches land exits 18 and 19 as landed with a warning`
WROTE — TASK 6: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design and plan carry the same landing routes and show the command to repeat on Failure Path`
WROTE — TASK 6: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design and plan accept a lock or worktree left behind after the landing`
SOURCE — TASK 5: printed binary is chosen when `branches land` prints (pinned if it exists, else `bkit` on PATH) from .bkit/core/engine/commands/workflow/repo.ts:75
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `prints the command to repeat when nothing landed, and not on exit 18`
