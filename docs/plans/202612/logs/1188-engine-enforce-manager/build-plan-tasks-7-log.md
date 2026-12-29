Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 30: Exclude same-second prior-run rows in activeRunStatusRows and sort lastOfType chronologically via tsCompare (.bkit/core/engine/ledgers/status.ts, .bkit/core/engine/commands/workflow/workflows.ts)
DONE — TASK 31: Check latest owner-pause across full active run in continuedByOwnerEscalate so later non-escalate pauses invalidate stale escalate answers (.bkit/core/engine/commands/workflow/counters.ts)
DONE — TASK 32: already landed
DONE — TASK 33: Refuse escalate allowance grants in continuedByOwnerEscalate after workflow-failed or workflow-done terminal rows or a later non-escalate owner-pause (.bkit/core/engine/commands/workflow/counters.ts)
BLOCKED — TASK 30: test `.bkit/core/engine/ledgers/status.test.ts` `activeRunStatusRows excludes prior-run rows that share the exact whole-second timestamp of a later workflow-started` — `pnpm typecheck` (`tsc -p tsconfig.test.json`) fails with TS2304 at status.test.ts:1246 (`Cannot find name 'StatusRow'`; `type StatusRow` is not imported in status.test.ts); test files are locked/read-only in this step
BLOCKED — TASK 30: test `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds` — `pnpm typecheck` (`tsc -p tsconfig.test.json`) fails with TS2339 at workflows.test.ts:3346 (`Property 'list' does not exist on type '{}'` on `outcomeFrac?.unsticks?.list.map(...)`); test files are locked/read-only in this step
