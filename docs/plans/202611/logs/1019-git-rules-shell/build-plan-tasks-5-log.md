Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 10: Placing `"git push --force-with-lease*": "ask"` last in OpenCode `permission.bash` downgrades force-push combinations — lease ask row moved to sit right after `"git push -f*": "deny"` and before every anywhere-force deny row; the two recorded TASK 2 key-order tests in `.bkit/core/engine/install/modules/opencode.integration.test.ts` were restored to their recorded baseline and assigned to takeover TASK 12, 13 for rewrite; instructions.md opencode-permission block hand-edited (check-only, instructions:sync does not rewrite it); mirrors re-rendered (.bkit/shared/.opencode/opencode.json, .opencode/opencode.json, .bkit/instructions.md, .bkit/version)
DONE — TASK 11: Codex hold-once retry key omits `cwd` — `decideShell` signature is now `JSON.stringify([v.tier, ctx && ctx.cwd ? ctx.cwd : "", c])`; mirror re-rendered (.bkit/core/.codex/hooks/bkit-guardrails.cjs, .codex/hooks/bkit-guardrails.cjs)
