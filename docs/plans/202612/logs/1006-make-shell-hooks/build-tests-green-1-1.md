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
| 1 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "readguard-engine uses lexShell and defines no separate shellWords tokenizer" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "tracks a plain shell read whose path escapes spaces with backslashes" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "redirects under /private/tmp outside the workspace root are silent" | red | passed |
| 2 | `.bkit/core/engine/render/parts.test.ts` "unrendered CJS guardrails templates exit non-zero and emit no allow JSON when run directly" | red | passed |
| 2 | `.bkit/core/engine/render/parts.test.ts` "unrendered OpenCode guardrails template rejects when imported directly" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the installed Claude hook returns ask permissionDecision for env-wrapped git reset --hard and cat .env" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the installed OpenCode plugin holds env-wrapped git reset --hard and cat .env once and allows the identical retry" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the rendered OpenCode guardrails plugin excludes GateGuard checklists and KNOWN_WRITERS" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "all five installed hooks give one verdict for the same command table" | red | passed |
| 3 | `.bkit/core/engine/install/write.test.ts` "replaces an unedited v6.2.0 Claude guardrails driver and warns when an edited driver drops ask verdicts" | red | passed |

## Gaps

None.
