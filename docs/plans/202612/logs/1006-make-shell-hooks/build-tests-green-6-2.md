Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1006-make-shell-hooks-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 19 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts" | red | passed |
| 20 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "parameter expansions with nested command substitutions or quoted braces still enforce deny, ask, and private-key tiers" | red | passed |
| 21 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "malformed glob operands like [z-a] do not crash guardrails into fail-open bypasses" | red | passed |
| 22 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "ANSI-C quoted commands and operands like bash -c $'...' do not bypass deny, ask, or secret tiers" | red | passed |
| 23 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "env split-string variants and long wrapper options do not bypass deny, ask, or private-key tiers" | red | passed |

## Gaps

None.
