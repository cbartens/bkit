Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1169-cut-hardening-stops-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 14 | `.bkit/core/engine/commands/launch.test.ts` "loadBkitEnv ignores a .bkit/.env that git tracks and says so" | red | passed |
| 14 | `.bkit/core/engine/commands/launch.test.ts` "launchApp does not spawn the BKIT_CURSOR_BIN that a git-tracked .bkit/.env names" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/branches.test.ts` "sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/branches.test.ts` "sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work" | red | passed |
| 17 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "secret tier › a command substitution inside a ${VAR:-...} default is still a secret read" | red | passed |
| 17 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "a force push inside a ${X:-$(...)} default is refused on every host" | red | passed |

## Gaps

None.
