Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1197-task-groups-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 22 | `tests/shell/bkit-graphify-refresh.bats` "refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched" | red | passed |
| 23 | `scripts/gate/bkit-gate-changed.test.mjs` "planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md" | red | passed |
| 24 | `scripts/gate/bkit-gate-changed.test.mjs` "planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs" | red | passed |

## Gaps

None.
