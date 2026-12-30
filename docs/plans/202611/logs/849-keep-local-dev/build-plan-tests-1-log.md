Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/vitest/references/features-mocking.md`
SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/node/rules/testing.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
SOURCE — TASK 1: PACKAGE_RUNNER "pnpm" from .bkit/core/engine/shared/package-manager.ts:17
SOURCE — TASK 1: frozen install argv from .bkit/core/engine/shared/package-manager.ts:23
SOURCE — TASK 1: move commands (merge --ff-only, fetch . sha:refs/heads/dev) from .bkit/core/engine/commands/workflow/branches.ts:3497
SOURCE — TASK 2: fetchDev(cwd) faked to throw, from .bkit/core/engine/commands/land.ts:42
SOURCE — TASK 2: log callback (message: string) => void from .bkit/core/engine/commands/lib.ts:279
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > equal: local dev matches origin/dev, nothing moves`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > behind with the main checkout on another branch moves only the dev ref`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > behind with the main checkout on dev fast-forwards and runs the frozen install`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > ahead: reports the count and a manual step, keeps local commits`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > divergent: reports both counts and never moves`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > a failed fetch reports unavailable: fetch-failed`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > an open close PR reports pending and fetches nothing`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > not-applicable for a runtime that cannot push dev and for a clone without local dev`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > targets the fetched origin/dev tip, not the landed SHA, and says the work landed`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > dev checked out in another worktree reports blocked: occupied`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > an edit to a file the update changes reports blocked: edited-files and keeps the edit and index`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > an untracked file at a path the update adds reports blocked: edited-files`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > an edit to an unrelated file still fast-forwards and keeps the edit`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > a staged change to an unrelated file still fast-forwards and keeps the index`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > a failed frozen install keeps fast-forwarded and names the re-run`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > an exception inside the sync reports unavailable: internal and does not throw`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > the routine debug-on-dev wording counts the run's replayed commits`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > the routine failure-handover wording for edited-files`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > two concurrent syncs in one clone end level and never move dev backwards`
