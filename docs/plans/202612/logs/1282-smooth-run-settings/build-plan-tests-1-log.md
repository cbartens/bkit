Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/typescript-advanced-types/SKILL.md`
SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/property-based-testing/SKILL.md`
SKILL — read: `.agents/skills/systematic-debugging/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
SKILL — read: `.agents/skills/vitest/references/core-test-api.md`
SKILL — read: `.agents/skills/node/rules/testing.md`
SOURCE — TASK 1: table headers, dotted-key forms and plugin header `codex-app-tools@openai-bundled` from .codex/config.toml:13
SOURCE — TASK 1: `[mcp_servers.github]` consumer table from .codex/config.toml:44
WROTE — TASK 1: `.bkit/core/engine/install/codex-config.test.ts` `merges bkit root keys above existing tables and preserves consumer keys and mcp_servers`
WROTE — TASK 1: `.bkit/core/engine/install/codex-config.test.ts` `strips only bkit keys and tables on uninstall and returns null when empty`
WROTE — TASK 1: `.bkit/core/engine/install/codex-config.test.ts` `keeps approvals_reviewer and codex_app plugin tool approvals verbatim and writes no absolute path`
WROTE — TASK 1: `.bkit/core/engine/install/codex-config.test.ts` `writes the four codex_app tool approvals once, keeps a stricter consumer value, and strips only bkit entries`
WROTE — TASK 1: `.bkit/core/engine/install/codex-config.test.ts` `writes the bkit cache and direnv filesystem grants and keeps consumer filesystem keys per key`
SOURCE — TASK 1: corrected line numbers: `[permissions.bkit]` from .codex/config.toml:12
SOURCE — TASK 1: corrected line numbers: `[mcp_servers.github]` from .codex/config.toml:39
SOURCE — TASK 1: corrected line numbers: codex_app plugin tool header from .codex/config.toml:45
SOURCE — TASK 2: `BKIT_CODEX_USER_CONFIG` home-file override from .bkit/core/engine/checks/after/host-permissions.ts:36
WROTE — TASK 2: `.bkit/core/engine/checks/after/host-permissions.test.ts` `flags a home default_permissions profile the home file never defines and names the file`
WROTE — TASK 2: `.bkit/core/engine/checks/after/host-permissions.test.ts` `never recommends approval_policy never or on-failure or home network and Git exceptions`
SOURCE — TASK 3: finding ids `host-user-{key}-{file}` from .bkit/core/engine/checks/after/host-permissions.ts:251
SOURCE — TASK 3: `userSettings.permissionPreset` from .bkit/core/engine/checks/after/host-permissions.ts:323
SOURCE — TASK 3: Antigravity plugin sentinel `.agents/plugins/bkit/plugin.json` from .bkit/core/engine/install/hosts.ts:12
WROTE — TASK 3: `.bkit/core/engine/checks/after/host-permissions.test.ts` `flags Claude defaultMode manual beside default and plan`
WROTE — TASK 3: `.bkit/core/engine/checks/after/host-permissions.test.ts` `flags the Antigravity Request Review preset AGENT_PERMISSION_PRESET_DEFAULT and not Auto or Turbo`
WROTE — TASK 3: `.bkit/core/engine/checks/after/host-permissions.test.ts` `lists missing Antigravity Deny grants only when the project installs Antigravity`
SOURCE — TASK 3: `bkit.tracker.default` read as `issueTracker`, default `none`, from .bkit/core/engine/install/manifest.ts:69
SOURCE — TASK 3: `.codex/config.toml` `[mcp_servers.<name>]` shape from .bkit/core/engine/checks/tips/detect.ts:684
SOURCE — TASK 3: table ref form `[mcp_servers.github]` from .bkit/core/engine/checks/tips/catalogue.ts:171
WROTE — TASK 3: `.bkit/core/engine/checks/tips/detect.test.ts` `names the configured tracker when its Codex mcp_servers table is missing or not approved`
WROTE — TASK 3: `.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved`
SOURCE — TASK 4: `Mcp(<server>:*)` allow form from .bkit/core/engine/install/cloud-env.ts:835
WROTE — TASK 4: `.bkit/core/engine/install/cloud-env.test.ts` `cursor cli.json pre-approves the configured tracker once and skips tracker none`
SOURCE — TASK 2: `bkit check` stale finding id `bkit-managed-stale` from .bkit/core/engine/checks/after/managed.ts:140
WROTE — TASK 2: `.bkit/core/engine/install/modules/index.integration.test.ts` `install --codex writes .codex/config.toml, check detects drift, and uninstall strips only bkit entries`
WROTE — TASK 2: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `upgrade merges bkit keys into existing .codex/config.toml without dropping consumer mcp_servers`
SOURCE — TASK 4: `BKIT_*_USER_CONFIG` names and home-relative user files from .bkit/core/engine/checks/after/host-permissions.ts:28
WROTE — TASK 4: `.bkit/core/engine/install/modules/index.integration.test.ts` `fresh install --cursor --tracker=github writes the tracker pre-approval into .cursor/cli.json`
WROTE — TASK 4: `.bkit/core/engine/install/modules/index.integration.test.ts` `all five hosts ship aligned smooth-run settings with matching hard denies and no stray ask rules`
WROTE — TASK 4: `.bkit/core/engine/install/modules/index.integration.test.ts` `install, upgrade, check and uninstall leave every host's user-level config byte-identical`
