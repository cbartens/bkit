Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/981-design-stop-between-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 7 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "does not report a landing when the merged commit's document is missing on origin/dev" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "does not report a landing when the merge commit is not on origin/dev" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` "reports the given merge commit on a --pr re-run only when the branch is gone" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "a --pr re-run after exit 81 pushes the merge of dev that the first run committed" | red | passed |

## Gaps

None.
