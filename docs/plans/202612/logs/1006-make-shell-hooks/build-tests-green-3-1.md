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
| 7 | `.bkit/core/engine/install/shell-permissions.test.ts` "generated OpenCode permission.bash denies git push -fu combined with --force-with-lease" | red | passed |
| 8 | `.bkit/core/engine/install/write.test.ts` "replaces an unedited v6.2.0 OpenCode guardrails driver and warns when an edited driver drops sessionID" | red | passed |
| 9 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "renderOpencodeJson fails closed instead of returning allow-all bash permissions when buildOpencodeShellPermissions throws" | red | passed |
| 10 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers" | red | passed |
| 11 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers" | red | passed |

## Gaps

None.
