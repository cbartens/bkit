Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

WROTE — TASK 4: `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > puts Decisions Taken Without You right after the Verdict block in every workflow`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > reads None when the run took no choice without the owner`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > renders a build row with its point, choice, reason, why, runtime and file`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > marks a build row that needs confirmation`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > renders a grill row as the design assumes`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > lists automatic Fix now and Try again rows and keeps the verdict PASS`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > makes a design CONCERNS for assumed grill answers`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > lists build's assumed accepts once, not under Risks and Action Items`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > lists legacy assumed accepts when no row covers them`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > lists a union-merged duplicate row once`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > ship lists the feature's earlier design, build and debug rows`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > ship gives each rolled-up assumed accept its state at ship`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > ship lists unconfirmed items in the section with no separate heading`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > lists a rolled-up grill row and keeps a PASS ship at PASS`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > ship renders state unknown for a rolled-up build row whose decision file is gone`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows summary > ship reads the auto-decision rows of earlier runs in the status file`
WROTE — TASK 6: `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `every ask point records the choice it takes without asking > bkit-build.md passes its ask point to decisions apply --by=headless`
WROTE — TASK 6: `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `every ask point records the choice it takes without asking > bkit-debug.md records an ask-off Loop Question choice before it narrates`
WROTE — TASK 6: `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `every ask point records the choice it takes without asking > bkit-debug.md records on the would-have-asked branch and never on a routine continue`
WROTE — TASK 6: `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `every ask point records the choice it takes without asking > bkit-debug.md records the choice when the progress read fails`
WROTE — TASK 7: `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `every ask point records the choice it takes without asking > bkit-design.md records its assumed grill answers only when nobody was asked`
WROTE — TASK 7: `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `every ask point records the choice it takes without asking > finds the record line of every classified point (not vacuous)`
WROTE — TASK 7: `.bkit/core/engine/checks/status-holes.test.ts` `source derivation > puts the design grill record call on a branch arm`
SOURCE — TASK 4: decision-answer row fields point/question/chose/reason/why/runtime/artifact/assumed from .bkit/core/engine/commands/workflow/decisions.ts:686
SOURCE — TASK 4: headless row fields (q, answer, by, point, why, question, chose, reason, runtime) from .bkit/core/engine/commands/workflow/decisions.ts:827
SOURCE — TASK 5: ship confirm / reject / defer decision-answer rows from .bkit/core/engine/commands/workflow/decisions.ts:1005
SOURCE — TASK 5: ship defer row (rejected, deferred needs-decision) from .bkit/core/engine/commands/workflow/decisions.ts:1128
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/summary.test.ts` the five ship tests re-parented (nested describe "at ship" removed so names read "buildSummary > ship ..."); each now runs red for the missing Decisions section
