Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 14: commitOwnSet, ownSet, retriggerCommit and OwnCommit from .bkit/core/engine/commands/workflow/ledgers.ts:677
SOURCE — TASK 14: git is spawned by name with the process PATH from .bkit/core/engine/commands/workflow/ledgers.ts:195
WROTE — TASK 14: `.bkit/core/engine/commands/workflow/ledgers.test.ts` `commitOwnSet > a fast-forward of dev between the read and the commit keeps the landed file`
WROTE — TASK 14: `.bkit/core/engine/commands/workflow/ledgers.test.ts` `commitOwnSet > a fast-forward of dev during a re-trigger commit keeps the landed file`
SOURCE — TASK 15: closeLocalDev and its emit from .bkit/core/engine/commands/workflow/workflows.ts:3718
SOURCE — TASK 15: in-place push with the run's record from .bkit/core/engine/commands/workflow/branches.ts:1080
SOURCE — TASK 15: localDev states and the "Local dev:" wording from .bkit/core/engine/commands/workflow/local-dev.ts:106
WROTE — TASK 15: `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows close --final-return > a debug run in place on dev leaves the localDev report to its push`
