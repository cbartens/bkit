Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 1: transition output, phase and failed arithmetic from .bkit/core/engine/commands/workflow/issues.ts:235
SOURCE — TASK 1: Linear label ids/create-before-write, Jira full-set/state, GitHub additive writes from .bkit/core/engine/commands/workflow/tracker.ts:1106
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/issues.test.ts` `transitionLabels sets and clears next:* alongside bkit:<phase> and refuses combining --phase with --next`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/issues.test.ts` `bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/tracker.integration.test.ts` `CLI close persists next label alongside phase and unrelated labels`
PASSES — TASK 1: `.bkit/core/engine/commands/workflow/tracker.test.ts` `writeLabels creates missing next:* label on linear before updating issue labels and state`: existing writeLabels creates missing names then writes labels and state separately; affected file passed in /tmp/1135-fresh-task2-check.log
SOURCE — TASK 2: supported workflow names, failure labels, next-step validation and merged PR handling from .bkit/core/engine/commands/workflow/workflows.ts:545
SOURCE — TASK 2: actual Auto failed-on write from .bkit/core/workflows/bkit-auto.md:90
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail adds next:debug only when --next-step targets /bkit-debug`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/issues.test.ts` `auto failure uses issues labels and preserves unrelated labels without next:debug`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/workflows.test.ts` `merged ship failure preserves label order while replacing stale next labels`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `real failure command queues debug only for a debug next step and rejects auto workflow`
SOURCE — TASK 3: close command and tracker fallback shapes from .bkit/core/workflows/bkit-design.md:601
SOURCE — TASK 3: held and published review writes and grouped Step 7-9 headings from .bkit/core/workflows/bkit-build.md:717
WROTE — TASK 3: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `close issues labels lines pass the lifecycle --next value`
WROTE — TASK 3: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP`
SOURCE — TASK 4: RuleEntry text and Rules parser from .bkit/core/engine/tools/instructions-sources.ts:160
SOURCE — TASK 4: Clause texts and separate Clauses parser from .bkit/core/engine/tools/instructions.ts:156
SOURCE — TASK 4: existing tracker reconciliation labels/status sections from .bkit/core/prompts/bkit-utility-update-tracker.md:122
WROTE — TASK 4: `.bkit/core/engine/tools/instructions.test.ts` `tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker`
WROTE — TASK 4: `.bkit/core/engine/tools/instructions.test.ts` `update-tracker preserves reviewed workflow queues and excludes active merged and standing issues`
