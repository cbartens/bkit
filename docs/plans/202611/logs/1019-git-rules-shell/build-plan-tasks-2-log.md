Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 2: ask on every reset, stash and push — gitAskRule push/reset/stash cases, Claude and OpenCode ask rows, lease allow removed, lease ask last in OpenCode; old lease allow gate rows now ask (.bkit/core/hooks/guardrails-tiers.js, .bkit/shared/.claude/settings.json, .bkit/shared/.opencode/opencode.json)
DONE — TASK 3: guard message names .agents/rules.md § Git, CI & Merges (.bkit/core/hooks/gateguard-engine.js)
DONE — TASK 4: Codex hold-once via adviseOnceDelivery and a hold verdict (.bkit/core/.codex/hooks/bkit-guardrails.cjs, antigravity-hook.js comment)
DONE — TASK 5: instructions index hand-edited in generated blocks (sync only rewrites near-copies; also removed group allow-force-with-lease and its applies: carrier line), upgrade re-rendered mirrors, .codex/hooks outside-marker text synced by hand, ceiling 83837/57977, bkit check no drift (.bkit/instructions.md)
BLOCKED — TASK 2: test `.bkit/core/engine/install/modules/index.integration.test.ts` `ASK on \` — the planned ASK on tests are untouched; the only edits are two permissions-parity table rows (git push --force-with-lease, plain and after git -C) that expected allow and now must expect ask, because the lease allow was removed as the task requires
DONE — TASK 2: ask on every reset, stash and push — planned ASK on tests left as the tests step wrote them; parity table lease rows updated allow to ask (.bkit/core/engine/install/modules/index.integration.test.ts)
