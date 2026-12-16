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
| 25 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree" | red | passed |
| 26 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree" | red | passed |
| 26 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate emits a cwd-relative --file path in grantCommand that succeeds when run from a checkout subdirectory" | red | passed |
| 27 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/status.test.ts` "refuses engine-only allowance-granted row type via status row" | red | passed |
| 29 | `.bkit/core/engine/ledgers/status.test.ts` "activeRunStatusRows and managerUnstickEpisodes keep chronological order across rows lacking or carrying unparseable timestamps" | red | passed |
| 29 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters grant for escalate rejects out-of-order owner-answer even when a row without at sits between pause and answer" | red | passed |

## Gaps

None.
