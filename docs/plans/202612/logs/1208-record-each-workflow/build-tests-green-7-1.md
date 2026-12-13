Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1208-record-each-workflow-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 20 | `.bkit/core/engine/shared/chats.test.ts` "an Antigravity run listing copies no conversation database last written before the run started" | red | passed |
| 21 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "a run naming no host copies no host's chat database at close" | red | passed |
| 21 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "a run naming no host still reports its Codex chat as matched at close" | passed-accepted | passed |

## Gaps

None.

## Already landed

- Task 21 `.bkit/core/engine/commands/workflow/run-facts.test.ts` "a run naming no host still reports its Codex chat as matched at close" — passed at the group's red, and the tests step accepted it: `modelsBlock` (.bkit/core/engine/commands/workflow/run-facts.ts:772) lists every host, Codex included, when `namedHosts` is empty, so the Codex chat is already matched; the test guards that the Task 21 narrowing to Claude Code and Codex keeps it; no red is due
