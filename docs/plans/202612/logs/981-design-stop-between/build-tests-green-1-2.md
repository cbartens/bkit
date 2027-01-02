Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/981-design-stop-between-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/commands/land.test.ts` "throws LandLockWait with exit code 1 after one attempt when the landing gate waits on the tests lock" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "returns exit 81 when the direct landing waits on the tests lock" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "returns exit 81 when a PR-close push waits on the tests lock" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "returns exit 19 when removing the workflow lock throws after the landing" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "prints the command to repeat when nothing landed, and not on exit 18" | vacuous | passed |
| 6 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "design and plan route branches land exits 18 and 19 as landed with a warning" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "design and plan carry the same landing routes and show the command to repeat on Failure Path" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "design and plan accept a lock or worktree left behind after the landing" | red | passed |

## Gaps

None.

## Unproven

- Task 5 `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "prints the command to repeat when nothing landed, and not on exit 18" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
