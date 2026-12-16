Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1188-engine-enforce-manager-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 30 | `.bkit/core/engine/ledgers/status.test.ts` "activeRunStatusRows excludes prior-run rows that share the exact whole-second timestamp of a later workflow-started" | red | passed |
| 30 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds" | red | passed |
| 31 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters grant for escalate refuses a stale escalate owner-answer once a later non-escalate owner-pause has occurred" | red | passed |
| 32 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate keeps --file relative without leaking checkout root across linked worktrees" | passed-accepted | passed |
| 32 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout" | passed-accepted | passed |
| 33 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters grant for escalate rejects grants after workflow-failed or after a later non-escalate owner-pause" | red | passed |

## Gaps

None.

## Already landed

- Task 32 `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate keeps --file relative without leaking checkout root across linked worktrees" — passed at the group's red, and the tests step accepted it: Group 6 Task 26 already updated `grantCommandFilePath` in `.bkit/core/engine/commands/workflow/counters.ts:261-291` to check `mainCheckout` containment and emit a cwd-relative POSIX `--file` path across linked worktrees.; no red is due
- Task 32 `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout" — passed at the group's red, and the tests step accepted it: Group 6 Task 26 already updated `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts:630-635` to pass `displayCwd: ctx.cwd` and `grantCommandFilePath` in `.bkit/core/engine/commands/workflow/counters.ts:261-291` to format `--file` relative to `displayCwd` without leaking the checkout root.; no red is due
