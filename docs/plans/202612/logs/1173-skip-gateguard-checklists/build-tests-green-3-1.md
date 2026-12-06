Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1173-skip-gateguard-checklists-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 7 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell write from a linked worktree into the main checkout keeps the edit verdict" | red | passed |
| 7 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/" | red | passed |
| 8 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell move from tmp/ into an existing repo folder keeps the edit verdict and names the moved file" | red | passed |

## Gaps

None.
