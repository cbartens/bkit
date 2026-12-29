Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1290-guard-hooks-refused-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 22 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "secretFileKind stays linear on large brace alternations with unclosed brackets or braces" | red | passed |
| 22 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "ReadGuard returns promptly on a large brace-bracket non-secret filename" | red | passed |
| 23 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "mayNameKeyFile classifies uppercase and mixed-case .ssh globs while keeping .ssh/*.pub non-secret" | red | passed |
| 23 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "read_file on uppercase .SSH glob is hard-denied" | red | passed |
| 24 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny" | red | not passed |
| 24 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "ReadGuard returns promptly on a brace-separated unclosed-bracket filename" | red | passed |
| 25 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "mayNameKeyFile matches uppercase and mixed-case .ssh directories case-insensitively" | red | passed |
| 25 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "guardrails hard-denies shell reads of uppercase .ssh wildcards" | red | passed |
| 26 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "GateGuard keeps in-repo checklists and outside-repo holds when os.homedir throws" | red | passed |

## Gaps

- Task 24 `not-green` — "advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny" failure: expected null to match object { tier: 'deny', table: 'hard', …(1) } — Fixable: true — log: TASK 24: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```
   ✓ secretFileKind evaluates repeated wildcards and brace alternations within the hook latency budget 4ms
   ✓ secretFileKind classifies uppercase and mixed-case .env names while keeping .env.example non-secret 8ms
   ✓ secretFileKind stays linear on large brace alternations with unclosed brackets or braces 76ms
   ✓ mayNameKeyFile classifies uppercase and mixed-case .ssh globs while keeping .ssh/*.pub non-secret 9ms
   × advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny 275ms
   ✓ mayNameKeyFile matches uppercase and mixed-case .ssh directories case-insensitively 6ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny
AssertionError: expected null to match object { tier: 'deny', table: 'hard', …(1) }

- Expected:
{
  "id": "live-file-write",
  "table": "hard",
  "tier": "deny",
}

+ Received:
null

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:2348:19
    2346|   const arg = "{" + "*[,".repeat(14000) + "}";
    2347|   const verdict = classifyShell(`cat ${arg} && echo x > .claude/settin…
    2348|   expect(verdict).toMatchObject({ tier: "deny", table: "hard", id: "li…
       |                   ^
    2349| });
    2350|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 82 passed (83)
   Start at  22:19:21
   Duration  15.09s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-tY3HWj/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
