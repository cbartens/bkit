Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 9

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1006-make-shell-hooks-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/install/shell-permissions.test.ts` "shared settings templates contain no hand-written destructive or ask shell globs" | no row | passed |
| 4 | `.bkit/core/engine/install/shell-permissions.test.ts` "generated Claude and OpenCode shell patterns match classifyShell and fail on table drift" | no row | passed |
| 4 | `.bkit/core/engine/install/modules/index.integration.test.ts` "permissions-parity" | no row | passed |
| 4 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "claude settings gate every bash class opencode gates (reverse-direction parity)" | no row | passed |
| 5 | `.bkit/core/engine/install/write.test.ts` "prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules" | no row | passed |
| 5 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "prunes retired bkit-shipped permission.bash keys during reconcileOpencodeJson and keeps consumer keys" | no row | passed |
| 5 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "upgrades a v6.2.0 install by pruning retired shell settings rows and refreshing the Claude guardrails driver" | no row | passed |
| 6 | `.bkit/core/engine/tools/instructions-sources.test.ts` "every hook message has an entry and every entry is still emitted" | no row | passed |
| 6 | `.bkit/core/engine/tools/instructions-sources.test.ts` "shipped permission patterns and store groups match exactly" | no row | passed |

## Gaps

None.

## Unproven

- Task 4 `.bkit/core/engine/install/shell-permissions.test.ts` "shared settings templates contain no hand-written destructive or ask shell globs" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 4 `.bkit/core/engine/install/shell-permissions.test.ts` "generated Claude and OpenCode shell patterns match classifyShell and fail on table drift" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 4 `.bkit/core/engine/install/modules/index.integration.test.ts` "permissions-parity" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 4 `.bkit/core/engine/install/modules/opencode.integration.test.ts` "claude settings gate every bash class opencode gates (reverse-direction parity)" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 5 `.bkit/core/engine/install/write.test.ts` "prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 5 `.bkit/core/engine/install/modules/opencode.integration.test.ts` "prunes retired bkit-shipped permission.bash keys during reconcileOpencodeJson and keeps consumer keys" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 5 `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "upgrades a v6.2.0 install by pruning retired shell settings rows and refreshing the Claude guardrails driver" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 6 `.bkit/core/engine/tools/instructions-sources.test.ts` "every hook message has an entry and every entry is still emitted" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 6 `.bkit/core/engine/tools/instructions-sources.test.ts` "shipped permission patterns and store groups match exactly" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
