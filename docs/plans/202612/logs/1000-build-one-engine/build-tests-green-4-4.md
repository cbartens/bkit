Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1000-build-one-engine-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 15 | `.bkit/core/engine/commands/workflow/loops.test.ts` "latest matching repair supersedes a gate rerun in both build loops" | passed-accepted | passed |
| 15 | `.bkit/core/engine/commands/workflow/loops.test.ts` "post-fix progress includes intermediate commits since the preceding step" | passed-accepted | passed |
| 15 | `.bkit/core/engine/commands/workflow/loops.test.ts` "post-fix comparison errors survive an empty diff and Fixed 0" | passed-accepted | passed |
| 15 | `.bkit/core/engine/commands/workflow/loops.test.ts` "only tests pause early on stuck or worse progress" | passed-accepted | passed |
| 15 | `.bkit/core/engine/commands/workflow/loops.test.ts` "repeatLine preserves the Repeat tests prefix and ordered names across resume" | passed-accepted | passed |
| 15 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Limits line names decisions route as the allowance grant" | passed-accepted | passed |
| 15 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "plan review clears a stale loop before entering Decision Pause" | passed-accepted | passed |
| 15 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "gate metadata reaches remediation only for failed gates and Step 14 returns to fresh tests" | passed-accepted | passed |
| 15 | `.bkit/core/engine/checks/status-holes.test.ts` "holistic Step 9 replay accounts for both remediation branches" | passed-accepted | passed |
| 19 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions check refuses a verify or holistic pause without its attempt line" | red | passed |

## Gaps

None.

## Test exceptions

- Task 15 — honoured; cleared nothing

## Already landed

- Task 15 `.bkit/core/engine/commands/workflow/loops.test.ts` "latest matching repair supersedes a gate rerun in both build loops" — passed at the group's red, and the tests step accepted it: already written and green on the branch (Q78 manual repair landed); left unchanged; no red is due
- Task 15 `.bkit/core/engine/commands/workflow/loops.test.ts` "post-fix progress includes intermediate commits since the preceding step" — passed at the group's red, and the tests step accepted it: already written and green on the branch (Q78 manual repair landed); left unchanged; no red is due
- Task 15 `.bkit/core/engine/commands/workflow/loops.test.ts` "post-fix comparison errors survive an empty diff and Fixed 0" — passed at the group's red, and the tests step accepted it: already written and green on the branch (Q78 manual repair landed); left unchanged; no red is due
- Task 15 `.bkit/core/engine/commands/workflow/loops.test.ts` "only tests pause early on stuck or worse progress" — passed at the group's red, and the tests step accepted it: already written and green on the branch (Q78 manual repair landed); left unchanged; no red is due
- Task 15 `.bkit/core/engine/commands/workflow/loops.test.ts` "repeatLine preserves the Repeat tests prefix and ordered names across resume" — passed at the group's red, and the tests step accepted it: already written and green on the branch (Q78 manual repair landed); left unchanged; no red is due
- Task 15 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Limits line names decisions route as the allowance grant" — passed at the group's red, and the tests step accepted it: existing test already green; bkit-build.md Limits line and Step 4 already carry the grant and PAUSE_LOOP reset; no red is due
- Task 15 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "plan review clears a stale loop before entering Decision Pause" — passed at the group's red, and the tests step accepted it: existing test already green; bkit-build.md Limits line and Step 4 already carry the grant and PAUSE_LOOP reset; no red is due
- Task 15 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "gate metadata reaches remediation only for failed gates and Step 14 returns to fresh tests" — passed at the group's red, and the tests step accepted it: bkit-build.md Step 9 already hands GATE_COMMAND only on FAIL and Step 14 already re-runs Step 12; no red is due
- Task 15 `.bkit/core/engine/checks/status-holes.test.ts` "holistic Step 9 replay accounts for both remediation branches" — passed at the group's red, and the tests step accepted it: Step 9 already carries both finish keys and the contract replay is clean for each branch; no red is due
