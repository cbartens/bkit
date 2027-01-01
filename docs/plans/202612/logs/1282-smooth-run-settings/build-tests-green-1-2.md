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
| 1 | `.bkit/core/engine/install/codex-config.test.ts` "merges bkit root keys above existing tables and preserves consumer keys and mcp_servers" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/install/codex-config.test.ts` "strips only bkit keys and tables on uninstall and returns null when empty" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/install/codex-config.test.ts` "keeps approvals_reviewer and codex_app plugin tool approvals verbatim and writes no absolute path" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/install/codex-config.test.ts` "writes the four codex_app tool approvals once, keeps a stricter consumer value, and strips only bkit entries" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/install/codex-config.test.ts` "writes the bkit cache and direnv filesystem grants and keeps consumer filesystem keys per key" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/install/modules/index.integration.test.ts` "install --codex writes .codex/config.toml, check detects drift, and uninstall strips only bkit entries" | red | passed |
| 2 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "upgrade merges bkit keys into existing .codex/config.toml without dropping consumer mcp_servers" | red | passed |
| 2 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "flags a home default_permissions profile the home file never defines and names the file" | red | passed |
| 2 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "never recommends approval_policy never or on-failure or home network and Git exceptions" | red | passed |
| 3 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "flags Claude defaultMode manual beside default and plan" | red | passed |
| 3 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "flags the Antigravity Request Review preset AGENT_PERMISSION_PRESET_DEFAULT and not Auto or Turbo" | red | passed |
| 3 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "lists missing Antigravity Deny grants only when the project installs Antigravity" | red | passed |
| 3 | `.bkit/core/engine/checks/tips/detect.test.ts` "names the configured tracker when its Codex mcp_servers table is missing or not approved" | red | passed |
| 3 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved" | red | passed |
| 4 | `.bkit/core/engine/install/cloud-env.test.ts` "cursor cli.json pre-approves the configured tracker once and skips tracker none" | red | passed |
| 4 | `.bkit/core/engine/install/modules/index.integration.test.ts` "fresh install --cursor --tracker=github writes the tracker pre-approval into .cursor/cli.json" | red | passed |
| 4 | `.bkit/core/engine/install/modules/index.integration.test.ts` "all five hosts ship aligned smooth-run settings with matching hard denies and no stray ask rules" | red | passed |
| 4 | `.bkit/core/engine/install/modules/index.integration.test.ts` "install, upgrade, check and uninstall leave every host's user-level config byte-identical" | red | passed |

## Gaps

None.
