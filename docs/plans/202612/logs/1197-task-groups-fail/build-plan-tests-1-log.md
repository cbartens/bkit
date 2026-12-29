Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 1: staged graph register and DETAILS embedding from tests/shell/bkit-graphify-refresh.bats:29; staged tree selection from scripts/graphify/bkit-graphify.sh:459; prompt word counts and record shape from .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts:33
WROTE — TASK 1: `tests/shell/bkit-graphify-refresh.bats` `refresh --worktree reflects unstaged code edits instead of reverting to HEAD`
WROTE — TASK 1: `tests/shell/bkit-graphify-refresh.bats` `worktree refresh preserves staged defaults and writes only graph documents`
SOURCE — TASK 2: generation spawn and failure branch from .bkit/core/engine/commands/workflow/steps.ts:2024; friction key from .bkit/core/engine/commands/workflow/steps.ts:210; declared pipeline and lock environment from package.json:67; real planned test fixture and finish arguments from .bkit/core/engine/commands/workflow/steps.test.ts:3172; reusable external-command dispatcher from tests/fixtures/gh/bin/gh:49
WROTE — TASK 1: `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `lower --worktree updates ceilings from unstaged prompt edits without git add`
WROTE — TASK 1: `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `worktree lower preserves staged defaults and refuses increases`
WROTE — TASK 2: `.bkit/core/engine/audits/repo/package-json.test.ts` `bkit:generate formats before upgrade and keeps running upgrade when instructions:sync exits non-zero`
PASSES — TASK 2: `.bkit/core/engine/audits/repo/package-json.test.ts` `generate retains lock settings and skips missing Graphify with a notice`: package.json bkit:generate already preserves LOCAL_STACK_LOCK_WAIT_S and skips absent Graphify with its notice.
SOURCE — TASK 3: planChanged inputs and existing selection fields from scripts/gate/bkit-gate-changed.mjs:113; real stage subprocess boundary from scripts/gate/bkit-gate-changed.mjs:145; command names and table check contract from package.json:77; isolated temporary Git fixture from scripts/gate/bkit-gate-changed.test.mjs:133
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses failing bkit:generate instead of silently landing stale outputs`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish rejects malformed post-generation package for both HEAD workflow shapes`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish bounds generation and records timeout without committing`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/steps.test.ts` `affected normal and takeover tests refresh exactly two graph outputs after existing locks`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses a third output from a successful graph refresh`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish skips an undeclared graph refresh script with Graphify available`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/steps.test.ts` `test graph refresh skips missing Graphify and refuses failed refresh`
WROTE — TASK 3: `scripts/gate/bkit-gate-changed.test.mjs` `planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files`
WROTE — TASK 3: `scripts/gate/bkit-gate-changed.test.mjs` `changed gate executes selected checks and propagates failures`
WROTE — TASK 3: `scripts/gate/bkit-gate-changed.test.mjs` `changed gate skips missing Graphify and avoids unrelated stages`
SOURCE — TASK 7: staged blob text (trailing newline) from .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts:22 (words helper) and :101 (gitIn returns untrimmed output)
PASSES — TASK 7: `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `lower --worktree updates ceilings from unstaged prompt edits without git add`: Task 1 code in scripts/gate/bkit-text-ceiling.mjs already supports lower --worktree; the old assertion was the only wrong part, and it now compares the staged blob with words(5) exactly.
