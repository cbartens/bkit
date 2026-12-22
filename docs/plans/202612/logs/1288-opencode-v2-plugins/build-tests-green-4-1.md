Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1288-opencode-v2-plugins-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` "retains each project directory across repeated server and setup initialization" | red | passed |
| 9 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "retains each project allowlist across repeated server and setup initialization" | red | passed |
| 10 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "keeps each OpenCode plugin instance's allowlist after another project loads" | red | passed |
| 10 | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` "keeps protected-file hard denials bound to the original OpenCode plugin instance" | red | passed |

## Gaps

None.
