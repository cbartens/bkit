Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1120-add-bkit-antigravity-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/launch.test.ts` "resolves and launches antigravity with BKIT_ANTIGRAVITY_BIN and .bkit/.env" | red | passed |
| 1 | `.bkit/core/engine/commands/launch.test.ts` "antigravity warns with Cmd+Q when already running without probing opencode serve" | red | passed |
| 1 | `.bkit/core/engine/cli.test.ts` "routes antigravity verb to launchApp" | red | passed |
| 1 | `.bkit/core/engine/cli.test.ts` "documents bkit antigravity, BKIT_ANTIGRAVITY_BIN and native subagent delegation in help text" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "launchd tip fires on antigravity-only install" | red | passed |
| 4 | `.bkit/core/engine/commands/launch.test.ts` "launchApp ignores BKIT_ANTIGRAVITY_BIN set in .bkit/.env" | red | passed |
| 4 | `.bkit/core/engine/commands/launch.test.ts` "loadBkitEnv strips binary-override and runtime-hijack env vars from .bkit/.env" | red | passed |
| 5 | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` "antigravity github MCP setup docs guard against empty token, plaintext exposure, and cross-workspace scope" | red | passed |
| 6 | `.bkit/core/engine/commands/launch.test.ts` "loadBkitEnv strips case-variant and prefix-matched GIT_, NPM_CONFIG_, ELECTRON_, DYLD_, and LD_ hijack vars while preserving GitHub tokens" | red | passed |
| 6 | `.bkit/core/engine/commands/launch.test.ts` "loadBkitEnv strips bash, runtime, library, and config-dir hijack vars from .bkit/.env" | red | passed |
| 7 | `.bkit/core/engine/commands/launch.test.ts` "loadBkitEnv strips credential-MITM proxy and TLS trust-store env vars from .bkit/.env" | red | passed |

## Gaps

None.
