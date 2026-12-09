Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1157-challenge-merge-drops-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "keeps two findings at one line with different titles" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "a second finding at the line of an open earlier task gets its own task" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/summary.test.ts` "resolves two challenge findings at one line through their own verified tasks" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "keeps each goal for different MEDIUM titles at one line" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "two LOW findings at one line get distinct deferral keys, and a location-only row still counts as written" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a closed LOW deferral resolves its finding under the title key or a location-only key" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "writes separate out-of-goal MEDIUM deferrals and replays new and legacy keys" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary-findings.test.ts` "matches OPEN and CLOSED out-of-goal deferrals by title or a legacy location key" | red | passed |

## Gaps

None.
