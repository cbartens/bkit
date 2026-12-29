Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 12: parent and subagent payload fields (own conversation_id/session_id per subagent, parent_agent_id = parent id, absent on parent) from docs/plans/202612/logs/1290-guard-hooks-refused/cursor-probe-payloads.md:8-24
SOURCE — TASK 12: hold key `payload.session_id || payload.conversation_id` from .bkit/core/.cursor/hooks/bkit-guardrails.cjs:155
PASSES — TASK 12: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `a subagent's first cat .env is held after the parent's hold`: the probe shows a Cursor subagent has its own session_id, so the existing key `payload.session_id || payload.conversation_id` already holds it separately; no code change is needed
