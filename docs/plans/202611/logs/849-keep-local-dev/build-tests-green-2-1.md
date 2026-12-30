Enforced: true
Verdict: null
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/849-keep-local-dev-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 3 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "branches sync-dev > emits localDev and keeps exit 16 when the install fails" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "branches sync-dev > ahead: reports the counts and no git pull --rebase advice" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "branches land > fast-forwards local dev to the fetched origin/dev tip and emits localDev" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "branches land > a runtime that cannot push dev emits localDev not-applicable" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "branches land > a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "branches land > the landPr fallback on a runtime that pushes dev emits localDev" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` "bkit-design.md local close squash > the close JSON reports localDev blocked: edited-files and exits 0" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` "bkit-design.md local close squash > a close that moves local dev under the main checkout runs one frozen install" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/branches.test.ts` "branches push > the own-commit replay log names a manual step, not git pull --rebase" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "branches land > unpushedDevCause advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "assertShipEligible > advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "bkit worktrees setup --help > EXIT_REFUSED help drops publish dev, then re-run for manual level-up" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "worktrees setup > inheritedDevRefusal advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev" | red | passed |

## Gaps

- Task 3 `delete-still-referenced` — DELETE `fastForwardDev` in `.bkit/core/engine/commands/workflow/branches.ts` is still referenced: `CHANGELOG.md:304`, `docs/audits/202611/deferrals-20261116T065554Z.md:240`, `docs/audits/202611/deferrals-20261116T065554Z.md:258`, `docs/decisions.jsonl:477` — Fixable: null — log: TASK 3: delete-still-referenced — Fixable: null
