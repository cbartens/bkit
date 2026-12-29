Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 11: harvest report text = renderReport(rows, names, now, logDirs) + renderRunCheck(runCheck(rows), names) from scripts/harvest/bkit-harvest.mjs:4080
SOURCE — TASK 11: scan({hosts, statsFile, settleHours, now, log}) signature, same at group 1 start, from scripts/harvest/bkit-harvest.mjs:2549
SOURCE — TASK 11: hostsFor(home, platforms) from scripts/harvest/bkit-harvest.mjs:3975
SOURCE — TASK 11: Codex dedup by session_meta.payload.id keeping the bigger file, subagent parent from source.subagent.thread_spawn.parent_thread_id, agent from agent_role, from .bkit/core/engine/shared/chats.ts:889
SOURCE — TASK 11: copied parent history ends at session_meta.payload.subagent_history_start_ordinal from .bkit/core/engine/shared/chats.ts:797
SOURCE — TASK 11: usage.total.turns counts main and subagent calls, agents.byAgent.<role>.n per subagent, from scripts/harvest/bkit-harvest.test.mjs:887
WROTE — TASK 11: `scripts/harvest/bkit-harvest.test.mjs` `harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes`
PASSES — TASK 11: `scripts/harvest/bkit-harvest.test.mjs` `the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent`: listCodex in .bkit/core/engine/shared/chats.ts:889 already keys each rollout by session_meta.payload.id and keeps only the biggest copy across sessions/, the .jsonl.zst copy and archived_sessions/, and groupByRoot (chats.ts:596) folds the subagent under its parent, so on this synthetic home no chat or call is counted twice; the real-home Codex jump the task investigates is not reproduced by copies alone
