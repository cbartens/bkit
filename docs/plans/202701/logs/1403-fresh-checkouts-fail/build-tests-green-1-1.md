Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 2

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202701/1403-fresh-checkouts-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "setup runs the declared script and reports its failure" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "a gate starts through direnv when .envrc exists" | no row | passed |
| 2 | `.bkit/core/engine/commands/ci/push-gate.test.ts` "the push gate starts through direnv when .envrc exists" | no row | passed |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "a run without worktrees leaves a clean dev for its branch" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "a run without worktrees on a dev with uncommitted changes refuses and names the files" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "a run without worktrees takes the feature branch that origin holds" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "a design run without worktrees cuts its branch off origin/dev while local dev is ahead" | red | passed |

## Gaps

None.

## Unproven

- Task 2 `.bkit/core/engine/commands/workflow/tests.test.ts` "a gate starts through direnv when .envrc exists" — no tests step recorded a red for it (`bkit tests red --group=1`); the owner answers it at the end of the build
- Task 2 `.bkit/core/engine/commands/ci/push-gate.test.ts` "the push gate starts through direnv when .envrc exists" — no tests step recorded a red for it (`bkit tests red --group=1`); the owner answers it at the end of the build
