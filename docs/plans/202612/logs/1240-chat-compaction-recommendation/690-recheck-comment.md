### Host compaction recheck (live-size & compaction policy update)

Following the compaction spike and implementation of [#1240 — Once-per-chat compaction recommendation and close-time signal](https://github.com/cbartens/bkit/issues/1240) (building on [#1239 — One configurable compaction window](https://github.com/cbartens/bkit/issues/1239)), here is the verified per-host compaction policy now enforced by `.bkit/core/engine/commands/workflow/compaction-advice.ts` and held in parity with `.bkit/providers.md` § Context compaction:

<!-- prettier-ignore -->
| Host surface | bkit action | Engine key | Size source | Compact command | Status |
| --- | --- | --- | --- | --- | --- |
| Claude Code | `native` | `claude-code:false` | Native setting (`autoCompactWindow` / `CLAUDE_CODE_AUTO_COMPACT_WINDOW`) | `/compact` | Verified |
| Codex | `native` | `codex:false` | Native setting (`model_auto_compact_token_limit`) | `/compact` | Verified |
| Antigravity App (2.0) | `recommend-once` | `antigravity:false` | `transcript.jsonl` 256 KiB tail (`PLANNER_RESPONSE` `input_tokens + cache_read_tokens`) | `/compact` | Verified |
| Antigravity CLI (no override) | `recommend-once` | `antigravity:false` | `transcript.jsonl` 256 KiB tail (`PLANNER_RESPONSE` `input_tokens + cache_read_tokens`) | `/compact` | Verified |
| Antigravity CLI (`AGY_CLI_AUTO_COMPACT_OVERRIDE` set) | `native` | `antigravity:true` | Native env override | `/compact` | Verified |
| Antigravity IDE (pre-2.0) | `recommend-once` | `antigravity:false` | `transcript.jsonl` tail (falls back to `sizeUnreadable` if absent) | `/compact` | Unverified |
| Antigravity subagents and swarm workers | `limitation` | `unknown:false` | Excluded (workers never run step verbs) | None | Out of scope |
| OpenCode | `recommend-once` | `opencode:false` | `opencode.db` `session_message` (`tokens.input + tokens.cache.read`, latest completed turn) | `/compact` or `/summarize` | Verified |
| Cursor (CLI and IDE) | `limitation` | `cursor:false` | None — local files store no token counts | `/summarize` | CLI verified; IDE unverified |

#### Spike findings confirmed
- **Antigravity App / CLI (2.0):** Live `transcript.jsonl` writes `PLANNER_RESPONSE` records with `input_tokens` and `cache_read_tokens` during active turns; positioned 256 KiB tail reads succeed without blocking. `agy conversations compact` shrinks idle chats on disk only, not a live turn's context.
- **OpenCode:** Read-only WAL-safe `opencode.db` queries read `session_message` rows (`tokens.input + tokens.cache.read`), reflecting the latest completed assistant turn (one call behind during a tool call).
- **Cursor CLI:** Neither `state.vscdb`, `store.db`, nor `agent-transcripts/` stores live token counts, and `stop` hook follow-up `/summarize` messages reach the model as plain text rather than executing the slash command. Cursor docs links for hooks have also redirected to `docs.grok.com` and remain tracked here.

#### Open probes remaining
- [ ] **Cursor IDE:** Re-verify whether a newer Cursor IDE release exposes local token counts or programmatic `/summarize` execution, and recheck the redirected Cursor hooks documentation links.
- [ ] **Antigravity IDE (pre-2.0):** Verify whether pre-2.0 Antigravity IDE builds write `transcript.jsonl` in the same layout as Antigravity 2.0 or only legacy `.pb` / `.db` files (currently fails open via `sizeUnreadable`).
