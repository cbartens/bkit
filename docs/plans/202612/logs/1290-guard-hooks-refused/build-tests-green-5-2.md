Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1290-guard-hooks-refused-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 13 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold" | red | passed |
| 13 | `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` "plan-mode write under ~/.claude/plans is not held when BKIT_GATEGUARD is deny" | red | passed |
| 14 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "a multi-file shell read containing a secret file logs none of its operands" | red | passed |
| 14 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "the identical multi-file cat .env.example .env retry passes guardrails and ReadGuard" | red | passed |
| 15 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "secretFileKind evaluates repeated wildcards and brace alternations within the hook latency budget" | red | passed |
| 15 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "ReadGuard returns promptly on a wildcard-heavy non-secret filename" | red | passed |
| 16 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "secretFileKind classifies uppercase and mixed-case .env names while keeping .env.example non-secret" | red | passed |
| 16 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "ReadGuard skips uppercase .env reads as secret files" | red | passed |
| 17 | `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` "a subagent retry logs session and agent separately in retries.jsonl" | red | passed |

## Gaps

None.
