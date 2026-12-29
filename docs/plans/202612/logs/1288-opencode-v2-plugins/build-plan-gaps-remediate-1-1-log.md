Verdict: PASS
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 4 live `/compact` check on OpenCode v2.6.5 — ran `opencode run --archived -m openrouter/~anthropic/claude-haiku-latest --auto "Reply with the single word ok..."`, then `opencode api session.compact --param sessionID=<id> -d {}` (returned a `compaction` message), then `opencode run -s <id> ... "Use the bash tool to run: echo hello"`: the tool result carried "[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now..." (RULES_COMPACT_ADVISORY); a second tool call in the same session showed it 0 times, so once only (session deleted afterwards; no source change)
DONE — Gap 2: TASK 4 providers.md Network and GateGuard rows now state the fixed OpenCode 2.6.5 behaviour (.bkit/core/.bkit/providers.md, .bkit/providers.md)
DONE — Group gate: exit 0 (bkit tests changed --fallback=bkit:gate:static-unit, gate bkit:gate:changed PASS; `node dist/cli.js check` reports only the routine `.bkit/version` re-record for .bkit/providers.md, which the caller commits)
