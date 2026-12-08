Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1172-word-agent-instructions-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "hook and engine sources never say an agent gets around or past a check" | red | passed |
| 6 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "engine sources never call a refused input forged or smuggled" | red | passed |
| 7 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "installed copies in this checkout carry none of the swept phrases" | red | passed |

## Gaps

None.
