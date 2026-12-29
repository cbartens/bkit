Verdict: FAIL
Strategy: STANDARD
Fixed: 6

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: harvest tallyOf test not green under plain node --test — the node test runner now loads tsx (--import=tsx), so bkit:test:file and the changed-gate run the file; 79 tests pass (scripts/ci/bkit-test-file.mjs)
DONE — Gap 2: harvest Antigravity/Cursor subagent test not green — same fix as Gap 1 (scripts/ci/bkit-test-file.mjs)
DONE — Gap 3: Task 4 before/after comparison — ran old (base commit) and new harvest `scan --dry-run --home=$HOME` on the real home; the old test file has zero removed lines and all pass. Counts differ by the planned changes, not equal: codex chats rose several times over (rollouts under sessions and archived_sessions, zst), antigravity chats fell sharply (subagent .db files folded under their chat), cursor chats fell slightly (a few subagents folded), an opencode subagent folded. Exact equality is not claimed
DONE — Gap 4: Task 5 claudeContextBlock removed — merged with antigravityContextBlock into one hostContextBlock over listChatsSync/readChatSync (.bkit/core/engine/commands/workflow/run-facts.ts)
DONE — Gap 5: Task 5 antigravityContextBlock removed — same change as Gap 4 (.bkit/core/engine/commands/workflow/run-facts.ts)
DONE — Gap 6: Task 5 claudeTranscripts keeps only the chat id; the folder comes from shared/chats.ts (CLAUDE_CONFIG_DIR fallback there); caller in workflows.ts and its unit test updated; agentContextBlock keeps an optional claudeDir override the tests use (run-facts.ts, workflows.ts, run-facts.test.ts)
DONE — bkit:generate: exit 0 (dist/commands/workflow/run-facts.js, workflows.js regenerated)
BLOCKED — Local tests: `bkit tests changed` exit 1 — only failures: 2 tests in .bkit/core/engine/commands/workflow/tests.test.ts read .github/ISSUE_TEMPLATE/bkit-change.yml, removed by 5f7dde0ec (already in docs/failures.jsonl as change-form-test-reads-removed-bkit-change-yml, unrelated to this work); the other 4158 related tests, the 13 named files, lint, prettier and typecheck pass
