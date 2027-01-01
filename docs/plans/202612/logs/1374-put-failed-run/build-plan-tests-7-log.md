Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 17: the step's base is read from the status file's folder (`commitOfRow`), with `parentSha` as the fallback, from .bkit/core/engine/commands/workflow/step-base.ts:56
SOURCE — TASK 17: the Git call's environment is `gitEnv()` plus the caller's entries from .bkit/core/engine/commands/lib.ts:1061
SOURCE — TASK 17: `gitEnv` keeps the `GIT_CONFIG_*` entries of the process from .bkit/core/engine/ledgers/telemetry.ts:63
SOURCE — TASK 17: `repo info --fetch` runs `git fetch origin dev` in the folder it starts in from .bkit/core/engine/commands/workflow/repo.ts:198
WROTE — TASK 17: `.bkit/core/engine/commands/workflow/branches.test.ts` `a step's base obeys no Git settings from the feature's log folder`
WROTE — TASK 17: `.bkit/core/engine/commands/workflow/repo.test.ts` `repo info takes no folder inside the checkout for a repository`
PASSES — TASK 17: `.bkit/core/engine/commands/workflow/branches.test.ts` `a step's base is found in a linked worktree and in a submodule's checkout`: guard; `commitOfRow` in step-base.ts finds the row's commit in both, because the environment from `gitEnv` adds no `safe.bareRepository`
PASSES — TASK 17: `.bkit/core/engine/commands/workflow/repo.test.ts` `repo info keeps the Git settings that the environment already holds`: guard; `runGit` in lib.ts passes on the `GIT_CONFIG_*` entries that `gitEnv` copies from the process
PASSES — TASK 17: `.bkit/core/engine/commands/workflow/steps.test.ts` `a commit hook does not see the settings of bkit's own Git calls`: guard; `gitEnv` in telemetry.ts adds no Git setting, so the commit's pre-commit hook reads none
