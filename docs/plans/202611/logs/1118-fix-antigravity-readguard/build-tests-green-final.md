Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1118-fix-antigravity-readguard-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "allows parallel adviseOnce retries without ping-ponging" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "uses top-level payload.cwd when args.Cwd is absent" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "read_file uses 800-line default cap so lines 801-1600 are not flagged as repeat" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "read_file with ByteOffset > 0 is not flagged as a repeat read" | red | passed |
| 4 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "persists and consumes all digests when parallel hook processes run concurrently" | red | passed |
| 5 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "read_file clamps explicit EndLine to 800 lines so lines 801-1600 are not flagged as repeat" | red | passed |
| 6 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "recovers adviseOnce delivery after failing open on a corrupt or schema-invalid retry file" | red | passed |
| 7 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "recovers adviseOnce advisories after a corrupt retry file fails open once" | red | passed |
| 8 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "fails open within timeout when a retry lock cannot be broken" | red | passed |
| 9 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "preserves the gateguard retry digest when a driver normalizes the payload before bkitGateguard" | red | passed |

## Gaps

None.
