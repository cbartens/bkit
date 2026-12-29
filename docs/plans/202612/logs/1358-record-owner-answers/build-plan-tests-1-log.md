Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 1: classifyShell verdicts and SHELL_TIER_TABLE ids (decisions-apply-owner, git-push, git-stash-drop, git-push-production) from .bkit/core/hooks/guardrails-tiers.js:117
WROTE — TASK 1: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `the owner answer gets no ask and no refusal on any host, mode or spelling`
WROTE — TASK 1: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `a guarded command chained with an owner answer keeps its own verdict`
SOURCE — TASK 1: rendered host hook decision shapes (allow, ask, force_ask, deny) from .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:242
WROTE — TASK 1: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `every host hook runs the owner answer without a prompt`
SOURCE — TASK 2: permission builders (buildClaudeShellPermissions, renderClaudeSettingsJson, buildOpencodeShellPermissions, buildCodexRules, buildCursorShellDeny, verifyShellPermissionParity) from .bkit/core/engine/install/shell-permissions.ts:380
WROTE — TASK 2: `.bkit/core/engine/install/shell-permissions.test.ts` `no generated permission file holds an owner-answer row`
SOURCE — TASK 2: renderOpencodeJson and reconcileOpencodeJson behavior from .bkit/core/engine/install/modules/opencode.ts:255
WROTE — TASK 2: `.bkit/core/engine/install/modules/opencode.integration.test.ts` `writes no owner-answer policy and keeps consumer policies`
SOURCE — TASK 2: grok-owner-ask-missing advisory from .bkit/core/engine/checks/after/host-permissions.ts:284
WROTE — TASK 2: `.bkit/core/engine/checks/after/host-permissions.test.ts` `a missing Grok owner-answer row raises no advisory`
SOURCE — TASK 3: Decision Pause step 6 in .bkit/core/workflows/bkit-build.md:343 and Confirm Assumed Items step 3 in .bkit/core/workflows/bkit-ship.md:418
WROTE — TASK 3: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build and ship show the owner's words beside each recorded answer`
