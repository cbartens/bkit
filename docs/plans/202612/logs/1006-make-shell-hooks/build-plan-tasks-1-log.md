Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 1: Extract `shell-lex.js` for ReadGuard and guardrails, delete `shellWords`, and add `/private/tmp` to `isQuietLiteral` — created `.bkit/core/hooks/shell-lex.js`, spliced into all 10 guardrails and ReadGuard templates, replaced `shellWords` with `lexShell` in `readguard-engine.js`, and added `private/tmp` to `isQuietLiteral` (`.bkit/core/hooks/shell-lex.js`)
DONE — TASK 2: Fail closed when unrendered guardrails hook templates are executed or imported directly — added managed-block `typeof lexShell !== "function"` fail-closed guard across all 5 guardrails hook templates (`.bkit/core/.claude/hooks/bkit-guardrails.cjs`)
DONE — TASK 3: Trim OpenCode guardrails parts and route Claude Code and OpenCode through `classifyShell` — extracted `guardrails-cmd.js` and `guardrails-advice.js`, spliced across GateGuard and guardrails templates, trimmed OpenCode `bkit-guardrails.js` and routed Claude Code (`permissionDecision: "ask"`) and OpenCode (hold-once per `(sessionID, workdir, command)`) through `classifyShell`, retired v6.2.0 Claude driver hash `e53df0b2…` in `write.ts` and `docs/migrations.md`, and updated `HOOK_SOURCES` and `.bkit/instructions.md` `composeAdvice` sources (`.bkit/core/hooks/guardrails-cmd.js`)
