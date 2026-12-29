Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1180-rules-one-decision-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 13 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "a resumed pause with nobody to ask stops again on its recorded Stop" | passed-accepted | passed |
| 13 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "an owner answer settles a pause whose automatic Stop stays listed" | passed-accepted | passed |
| 13 | `.bkit/core/engine/commands/workflow/counters.test.ts` "grant gives the allowance for an owner answer at an ask:false pause" | red | passed |
| 13 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "build, debug and ship ask the stopped question on a live-session resume with ask false" | red | passed |
| 14 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "build Decision Pause routes a decisions counts exit 6 to fix its problem and retry" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "a decision appended without --invocation is not attributed to the owner" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "a decision row appended without --invocation is never stamped decided.by owner" | red | passed |

## Gaps

None.

## Already landed

- Task 13 `.bkit/core/engine/commands/workflow/decisions.test.ts` "a resumed pause with nobody to ask stops again on its recorded Stop" — passed at the group's red, and the tests step accepted it: the headless Stop row already reads back as the pause's answer; it guards the headless half of the owner direction; no red is due
- Task 13 `.bkit/core/engine/commands/workflow/decisions.test.ts` "an owner answer settles a pause whose automatic Stop stays listed" — passed at the group's red, and the tests step accepted it: apply --by=owner already appends a second row after the automatic Stop at .bkit/core/engine/commands/workflow/decisions.ts; the test pins that it stays so; no red is due
