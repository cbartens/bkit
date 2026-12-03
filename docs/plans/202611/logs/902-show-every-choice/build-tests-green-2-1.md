Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/902-show-every-choice-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > puts Decisions Taken Without You right after the Verdict block in every workflow" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > reads None when the run took no choice without the owner" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > renders a build row with its point, choice, reason, why, runtime and file" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > marks a build row that needs confirmation" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > renders a grill row as the design assumes" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > lists automatic Fix now and Try again rows and keeps the verdict PASS" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > makes a design CONCERNS for assumed grill answers" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > lists build's assumed accepts once, not under Risks and Action Items" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > lists legacy assumed accepts when no row covers them" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > lists a union-merged duplicate row once" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship lists the feature's earlier design, build and debug rows" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship gives each rolled-up assumed accept its state at ship" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship lists unconfirmed items in the section with no separate heading" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > lists a rolled-up grill row and keeps a PASS ship at PASS" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship renders state unknown for a rolled-up build row whose decision file is gone" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows summary > ship reads the auto-decision rows of earlier runs in the status file" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-build.md passes its ask point to decisions apply --by=headless" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-debug.md records an ask-off Loop Question choice before it narrates" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-debug.md records on the would-have-asked branch and never on a routine continue" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-debug.md records the choice when the progress read fails" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-design.md records its assumed grill answers only when nobody was asked" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > finds the record line of every classified point (not vacuous)" | red | passed |
| 7 | `.bkit/core/engine/checks/status-holes.test.ts` "source derivation > puts the design grill record call on a branch arm" | red | passed |

## Gaps

None.
