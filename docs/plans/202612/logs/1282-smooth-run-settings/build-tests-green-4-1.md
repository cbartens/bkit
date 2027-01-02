Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1282-smooth-run-settings-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 8 | `.bkit/core/engine/commands/install/uninstall.test.ts` "a bare uninstall preserves a Codex config when the Codex module was never installed" | red | passed |
| 9 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "flags a legacy sandbox_mode in the project Codex config" | red | passed |
| 10 | `.bkit/core/engine/install/codex-config.test.ts` "adds no codex_app tool approval under a stricter server-wide approval mode" | red | passed |
| 11 | `.bkit/core/engine/install/codex-config.test.ts` "strips a single-quoted bkit selector together with the profile it names" | red | passed |
| 11 | `.bkit/core/engine/install/codex-config.test.ts` "keeps the bkit profile while a consumer profile extends it" | red | passed |
| 12 | `.bkit/core/engine/install/codex-config.test.ts` "adds no network or write grant to a bkit profile that extends read-only" | red | passed |
| 12 | `.bkit/core/engine/install/codex-config.test.ts` "adds no write grant below a folder the consumer denied or made read-only" | red | passed |

## Gaps

None.
