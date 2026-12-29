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
| 20 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate quotes status file paths containing spaces and metacharacters in grantCommand" | passed-accepted | passed |
| 21 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Failure Path owner escalate allow stops and hands back to manager and workflows fail declares exit 3" | red | passed |
| 22 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate emits checkout-relative --file path in grantCommand and question when status file is inside the checkout" | red | passed |
| 23 | `.bkit/core/engine/commands/lib.test.ts` "isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked run dirs" | passed-accepted | passed |
| 24 | `.bkit/core/engine/commands/analysis.test.ts` "computeUnstickStats skips malformed unsticks blocks without crashing runAnalysis" | passed-accepted | passed |

## Gaps

None.

## Already landed

- Task 20 `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate quotes status file paths containing spaces and metacharacters in grantCommand" — passed at the group's red, and the tests step accepted it: checkEscalateCap already POSIX-single-quotes o.file via posixSingleQuote at .bkit/core/engine/commands/workflow/counters.ts:357 (landed in Task 14); no red is due
- Task 23 `.bkit/core/engine/commands/lib.test.ts` "isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked run dirs" — passed at the group's red, and the tests step accepted it: isManagedRun already handles symlinked run dirs, ENOENT/ENOTDIR, and fail-closed EACCES/ELOOP at .bkit/core/engine/commands/lib.ts:1207-1231 (landed in Task 17); no red is due
- Task 24 `.bkit/core/engine/commands/analysis.test.ts` "computeUnstickStats skips malformed unsticks blocks without crashing runAnalysis" — passed at the group's red, and the tests step accepted it: computeUnstickStats already validates r.unsticks and list items at runtime at .bkit/core/engine/commands/analysis.ts:698-756 (landed in Task 18); no red is due
