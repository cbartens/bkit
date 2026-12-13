Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 8: outcome validation shape (ok / reason) from .bkit/core/engine/ledgers/telemetry.ts:1874
SOURCE — TASK 8: outcomeEvent fixture from .bkit/core/engine/ledgers/telemetry.test.ts:205
WROTE — TASK 8: `.bkit/core/engine/ledgers/telemetry.test.ts` `validate accepts outcome.models entries and refuses an unknown role or source`
SOURCE — TASK 8: Claude agent model / effort frontmatter from .claude/agents/bkit-build-plan-tests.md:4
SOURCE — TASK 8: Cursor agent model / effort frontmatter from .cursor/agents/bkit-build-plan-tests.md:4
SOURCE — TASK 8: OpenCode agent model / variant frontmatter from .opencode/agents/bkit-build-plan-tests.md:5
SOURCE — TASK 8: Codex agent model / model_reasoning_effort keys from .codex/agents/bkit-build-plan-tests.toml:4
SOURCE — TASK 8: Antigravity agent dir ANTIGRAVITY_AGENTS_DIR from .bkit/core/engine/render/hosts.ts:561
WROTE — TASK 8: `.bkit/core/engine/render/models.test.ts` `configuredModel reads each host's installed agent model and effort, and returns null for a missing or unreadable file without exiting`
WROTE — TASK 8: `.bkit/core/engine/render/models.test.ts` `configuredModel reads OpenCode variant and Codex model_reasoning_effort as the effort`
SOURCE — TASK 10: OutcomeRow fixture with run.parentSha sha-{ts} from .bkit/core/engine/commands/analysis.test.ts:57
SOURCE — TASK 10: RunFigures fields from .bkit/core/engine/commands/analysis.ts:651
SOURCE — TASK 10: renderStatsMarkdown(report, title, header) and table rows `| a | b |` from .bkit/core/engine/commands/stats.ts:199
WROTE — TASK 10: `.bkit/core/engine/commands/analysis.test.ts` `computeRunFigures lists one host row per run from outcome.models and none when no row has models`
WROTE — TASK 10: `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown shows host, model and effort per run`
WROTE — TASK 6: `.bkit/core/engine/commands/lib.test.ts` `readAncestry lists ancestor names nearest first and is empty when ps fails`
SOURCE — TASK 6: readAncestry shape {name,start}[] and ps line format from feat/836-record-host-model:.bkit/core/engine/commands/lib.ts:708
SOURCE — TASK 6: platformOfProcess name matching (claude, codex, opencode, cursor, antigravity) from feat/836-record-host-model:.bkit/core/engine/commands/workflow/run-facts.ts:338
SOURCE — TASK 6: SESSION_ID id pattern and hostChat return shape from .bkit/core/engine/commands/workflow/run-facts.ts:334
SOURCE — TASK 7: state file name <session id>.json in the per-user state dir from .bkit/core/hooks/session-rules-advisory.js:33
SOURCE — TASK 9: Claude model-call model / effort (line-level effort) and subagent agentType meta from .bkit/core/engine/shared/chats.ts:658
SOURCE — TASK 9: Antigravity model / effort split (1.19 / 1.21) and brief agent (one bkit agent path, else null) from .bkit/core/engine/shared/chats.ts:1338
SOURCE — TASK 9: read / matched chat links from .bkit/core/engine/shared/chats.ts:1586
SOURCE — TASK 9: Antigravity and matched-Claude fixtures checked through listChatsSync / readChatSync with a scratch script (main gemini-3.5-pro/high; subs flash/medium/bkit-build-plan-tests, flash/low/null, pro/medium/null; garbage db reads as no records; the unnamed acme/widget chat links as matched)
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a Codex run started from a Claude Code shell is codex: the nearest host process wins and the inherited CLAUDE_CODE_SESSION_ID is ignored`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a Cursor or OpenCode run launched by bkit cursor or bkit opencode from a Claude Code shell is recorded as that host with its own chat id`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `each host's chat id comes from its own variable`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `one hook-confirmed variable decides the host, and two confirmed fall back to the parent-process walk`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `no hook record, no host program and no variable gives platform unknown`
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a hook record confirms only the chat-id variable of the host and id it names`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `modelsBlock gives one main entry and one entry per subagent prompt with host, model, effort, agent and source read`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a chat found only by repo, issue and time is marked matched`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a subagent prompt whose chat cannot be read gets a separate configured entry when its agent is known, and no entry when it is not`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `Antigravity entries carry the effort and agent read, a brief naming no or several bkit agents gives a read entry with the agent empty, and an unreadable main chat leaves model and effort empty`
SOURCE — TASK 7: state dir os.tmpdir()/bkit-rules-advisory-<uid> and sanitised <session id>.json file name from .bkit/core/hooks/session-rules-advisory.js:18
SOURCE — TASK 7: Codex SessionStart payload (hook_event_name, source, session_id) from .bkit/core/.codex/hooks/bkit-rules.cjs:55
SOURCE — TASK 7: Antigravity SessionStart payload (conversationId, hookEventName) from .bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs:51
SOURCE — TASK 7: OpenCode first tool result keyed by sessionID from .bkit/core/.opencode/plugin/bkit-rules.js:82
SOURCE — TASK 7: Claude SessionStart payload and output envelope from .bkit/core/.claude/hooks/bkit-preflight.sh:28
SOURCE — TASK 7: Cursor sessionStart conversation_id as the session id, from the plan's TASK 7 UPDATE line; output envelope from .bkit/core/.cursor/hooks/bkit-preflight.sh:63
WROTE — TASK 7: `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `each host's session-start hook records its host for its session id in the state dir`
WROTE — TASK 7: `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `a hook that cannot write its host record still emits the advisory and exits 0`
SOURCE — TASK 6: start writes session rows through recordChat, read back as type session rows, from .bkit/core/engine/commands/workflow/workflows.ts:240
SOURCE — TASK 9: close lists chats under os.homedir() (HOME) and writes the outcome row to .bkit/stats.jsonl from .bkit/core/engine/commands/workflow/workflows.ts:1601
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start writes a session row with platform unknown when no host is found`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/workflows.test.ts` `a run resumed in another host gets a second session row naming that host`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/workflows.test.ts` `two runs in one status file each record their own host in outcome.models`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/workflows.test.ts` `an unreadable chat file never fails the close and the outcome row is still written`
