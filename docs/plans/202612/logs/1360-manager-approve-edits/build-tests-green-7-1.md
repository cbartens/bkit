Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1360-manager-approve-edits-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 20 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer keeps Sensitive files-titled Fixable: false or Fix code not gates items and bold Fixable: false overflow items owner-only" | red | passed |
| 21 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses Sensitive files-titled Fix code not gates, exception-refused, or Fixable: false items and CHALLENGE overflow architectural findings mentioning protected files" | red | passed |
| 22 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions record and apply --by=manager bind managedRunFor and evidence lookup to the target file checkout and refuse cross-repo, outside-checkout, and worktree-superseded owner decisions" | red | passed |
| 23 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions record --workflow=debug --by=manager closes an open owner-pause with owner-answer by manager on success and leaves it open on refusal" | red | passed |
| 24 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions record --workflow=debug --by=manager validates branch-local evidence against the worktree holding --file when run from the main checkout" | red | passed |

## Gaps

None.
