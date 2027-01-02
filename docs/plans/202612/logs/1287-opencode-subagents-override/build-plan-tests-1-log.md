Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: tool parsing, missing-field output and renderer signature from .bkit/core/engine/render/hosts.ts:17
WROTE — TASK 1: `.bkit/core/engine/render/hosts.test.ts` `opencodeToolsBlock emits false for omitted built-in tools and never emits true`
WROTE — TASK 1: `.bkit/core/engine/render/hosts.test.ts` `applyOpencodeAgent omits tools block when all built-in tools are declared`
SOURCE — TASK 2: inert CLI POST and curl reply forms from docs/plans/202612/logs/1287-opencode-subagents-override/build-input-1.md:30
SOURCE — TASK 2: existing HTTP inspection classification is refuse-once/fetch from .bkit/core/hooks/guardrails-tiers.js:1448
SOURCE — TASK 2: generated map base signature, insertion order and hard-deny entries from .bkit/core/engine/install/shell-permissions.ts:397
WROTE — TASK 2: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `opencode api permission reply calls are hard-denied`
WROTE — TASK 2: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `read-only permission inspection and other opencode api reads stay allowed`
SOURCE — TASK 2: existing Claude and Cursor privileged-command patterns from .bkit/core/engine/install/shell-permissions.ts:254
WROTE — TASK 2: `.bkit/core/engine/install/shell-permissions.test.ts` `buildOpencodeShellPermissions denies opencode api permission replies`
SOURCE — TASK 3: real five-host hook rendering and verdict adapters from .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:1002
SOURCE — TASK 3: verifier frontmatter and declared editing tools from .bkit/core/prompts/bkit-build-plan-verify.md:1
WROTE — TASK 3: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `every host hard-denies opencode api permission self-approval`
WROTE — TASK 3: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `every host preserves permission inspection and ordinary opencode api requests`
WROTE — TASK 3: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `scratch OpenCode agents preserve project permission rules without generated allows`
SOURCE — TASK 4: expected block from `opencodeToolsBlock` signature and output form at .bkit/core/engine/render/hosts.ts:12
SOURCE — TASK 4: declared tools of the two masters from .claude/agents/utility-new-release.md:6 and .claude/agents/utility-pre-release-check.md:6
WROTE — TASK 4: `.bkit/core/engine/render/hosts.test.ts` `the hand-written OpenCode release agents disable what their Claude masters omit`
SOURCE — TASK 5: `opencodeToolsBlock` signature, inline `tools:` form and output form from .bkit/core/engine/render/hosts.ts:17
WROTE — TASK 5: `.bkit/core/engine/render/hosts.test.ts` `opencodeToolsBlock disables write and edit only when both are omitted`
