Verdict: CONCERNS
Affected: 2

<!-- verdict:end -->

# Plan Currency

## Affected Tasks

### 1. TASK 3: Add Codex to `outcome.context`

- **Class:** `Reword`
- **Landed change:** commit `1c93c9723` `docs(1283): document verified five-host limitations bkit [skip ci]` added `## Verified host limitations` to `.bkit/core/.bkit/providers.md:1101` (mirror `.bkit/providers.md`). Its Cursor row (`.bkit/core/.bkit/providers.md:1108`) already records that `outcome.context`, `outcome.usage` and live compaction size are absent on Cursor, and names `§ Context compaction` (`:692`) and `.bkit/jsonl.md` as the canonical sections. The same commit added the Cursor clause to the `outcome` row `context?` field (`.bkit/core/.bkit/jsonl.md:154`). The `§ Per-surface compaction behaviour` Cursor row that TASK 3 edits is unchanged and moved from line 720 to line 721.
- **Re-run must resolve:** whether TASK 3's `UPDATE` `.bkit/core/.bkit/providers.md` (Cursor row Notes in `§ Per-surface compaction behaviour`: `bkit workflows close` writes no `outcome.context`) is still needed now that `§ Verified host limitations` states the fact (`One home per fact`), or is reworded to sit in the `§ Context compaction` section the new table names. Carry the answer into TASK 4's `READ` of `.bkit/core/engine/audits/templates/compaction-parity.test.ts`: that note assumes TASK 3 edits the `§ Per-surface compaction behaviour` section, so it goes if the edit is dropped. Also update the `Out of Scope` Cursor row, `Documentation Updates` row `.bkit/core/.bkit/providers.md`, and the `Documentation Consultation` `host catalog` row (`line 720`). The TASK 3 Codex work is untouched: no symbol in `run-facts.ts`, `chats.ts`, `telemetry.ts` or `session-rules-advisory.js` moved.

### 2. TASK 2: Record Antigravity and OpenCode subagent peaks and a Claude Code orchestrator peak beside the existing entries, with bounded agent keys

- **Class:** `Reword`
- **Landed change:** commit `1c93c9723` `docs(1283): document verified five-host limitations bkit [skip ci]` changed the `outcome` row `context?` field in `.bkit/core/.bkit/jsonl.md:154` (mirror `.bkit/jsonl.md:154`) from `absent on other hosts or with no data` to `absent on Cursor (local Cursor files hold no per-call token counts), on other unmeasured hosts or with no data`. The same commit recorded the transcript-only Antigravity exception in `.bkit/core/.bkit/providers.md:1116` (`§ Verified host limitations`), pointing at `§ Antigravity — installs as a workspace plugin`. The `Session + context telemetry` row TASK 2 rewrites (`.bkit/core/.bkit/providers.md:98`) is unchanged and still says `not rolled up at close`.
- **Re-run must resolve:** drop "Cursor's absence as a verified limitation (local Cursor files hold no per-call token counts)" from TASK 2's `UPDATE` `.bkit/core/.bkit/jsonl.md`, because the outcome row already says it. Keep the four-host `orchestrator` plus subagent shape, the Claude Code orchestrator source and formula, the member-role rule and the `MODEL_ENTRY_AGENT` key bound. Reword the matching part of the `Documentation Updates` row `.bkit/core/.bkit/jsonl.md`. The `.bkit/core/.bkit/providers.md` row-98 rewrite still applies, and it now lands in the section that `§ Verified host limitations` names as canonical for the transcript-only exception. No code symbol that TASK 2 names (`hostContextBlock`, `agentContextBlock`, `readChatSync`, `groupByRoot`, `listOpencode`, `listAntigravity`, `MODEL_ENTRY_AGENT`) moved.
