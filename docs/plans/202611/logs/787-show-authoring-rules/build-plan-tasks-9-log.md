Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 30: Deliver shell-edit advice and the per-file checklist on OpenCode as a refuse-once hold — managed block splices gateguard-engine.js with GATEGUARD_PROCESS_PERSISTS, edit tier held once through adviseOnceDelivery and acknowledged only when delivered, refuse-once acknowledges after a first-call hold; fixed two non-planned tests the change broke (OpenCode added to the `git checkout -- a.txt` MATRIX_HOST_ROWS hold beside Antigravity; the "excludes GateGuard checklists" assertion now checks the engine is spliced); guardrails-parity + gateguard-parity 491/491 pass (.bkit/core/.opencode/plugin/bkit-guardrails.js, .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts)
DONE — TASK 31: Match the docs to the OpenCode behaviour and refresh the installed mirrors — providers.md (Shell-as-edit-channel row, gateguard-engine.js part row, OpenCode guardrails parts line, OpenCode edit-tool row), prompts.md Guardrails row and docs/testing.md gateguard-parity, guardrails-parity and Guardrails OpenCode plugin rows updated; `rg -n -i "except opencode|not on opencode"` finds none; `upgrade` rewrote .opencode/plugin/bkit-guardrails.js, .bkit/providers.md, .bkit/prompts.md and .bkit/version; dogfood-templates, dogfood-noop, parts and gateguard-dogfood suites 138/138 pass and `bkit check` exits 0; upgrade also rewrote docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md (components.md links to areas.md), outside this plan, left for the caller (.bkit/core/.bkit/providers.md, .bkit/core/.bkit/prompts.md, docs/testing.md)
