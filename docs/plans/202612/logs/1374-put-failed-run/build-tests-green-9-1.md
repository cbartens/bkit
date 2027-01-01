Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1374-put-failed-run-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 19 | `.bkit/core/engine/commands/launch.integration.test.ts` "the listing for the shell starts no configured command" | red | passed |
| 19 | `.bkit/core/engine/install/cloud-env.test.ts` "the keys file is not written in a folder that is its own Git folder and does not ignore it" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/status.test.ts` "refuses an invocation whose log folder is a Git folder with its own work tree" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/status.test.ts` "rebuilds no receipt from a log folder that is a Git folder with its own work tree" | red | passed |

## Gaps

None.
