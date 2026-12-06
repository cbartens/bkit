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
| 1 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "markdown sources never say an agent gets around or past a check" | red | passed |
| 1 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "the Edit tools rule still keeps file edits on the edit and write tools" | red | passed |
| 2 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "markdown sources never call inline subagent work fake or not compliance" | red | passed |
| 2 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "the instructions register names no rule, clause or tag no-fake-subagents" | red | passed |
| 3 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "markdown sources never say recovery bypasses a gate" | red | passed |
| 4 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "bkit docs never call an agent's action faked, fabricated or tampered" | red | passed |
| 5 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "hook and engine sources never say an agent gets around or past a check" | red | passed |
| 6 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "engine sources never call a refused input forged or smuggled" | red | passed |
| 7 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "installed copies in this checkout carry none of the swept phrases" | red | passed |

## Gaps

None.
