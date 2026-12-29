## Session Prompt — this run's, newer than everything below

/bkit-design #1198 — Use one compaction threshold for Cursor, Antigravity and other hosts (https://github.com/cbartens/bkit/issues/1198). Resume the paused design run.

## Issue description — oldest

### Problem

bkit currently hard-codes `300000` separately across host-specific tips and agent frontmatter:
- Claude Code: `"autoCompactWindow": 300000` in `.claude/settings.json` and `autoCompactWindow: 300000` in every rendered `bkit-*` subagent frontmatter (`#668`).
- Codex: `model_auto_compact_token_limit = 300000` in `.codex/config.toml`.
- Antigravity: CLI `v1.5.15+` exposes `AGY_CLI_AUTO_COMPACT_OVERRIDE`, **but Antigravity App / IDE and all Antigravity subagents / swarm workers have no configurable auto-compaction setting** (`#1132`).

Real transcript forensics from a 40-hour Antigravity weekly run (`#1108`) showed that Antigravity's internal compaction triggers at **`~512k`** (not `~135k`):
- **131 conversations** exceeded `350k` context; multiple reached **`512k` with 0 compactions**.
- **57.7% of all Gemini spend (`3.11B` of `5.39B` tokens)** happened in `>=200k` context turns (`44.3%` in `200k–400k`, `13.4%` in `>=400k`), while generating only `32.3%` of fresh tokens.
- A single `neon-high` coordinator burned `367.7M` tokens across `1,312` calls camping at `350k–512k`.
- Because Antigravity quota burns **proportionally to token cost** (confirmed by `agy usage --json`), running past `300k` up to `512k` wastes substantial weekly quota.

### Outcome

A single setting in `package.json` (`bkit.autoCompactWindow`, default `300000`, read via `.bkit/core/engine/shared/settings.ts`) drives **both** native auto-compaction settings/tips across all hosts **and** a manual `/compact` / handover bridge on hosts lacking native auto-compact (especially Antigravity App/IDE and all Antigravity agents/workers), so every host compacts at or near the same configured window. In Cursor, bkit automatically triggers `/summarize` when the live chat reaches `bkit.autoCompactWindow`.

### Success criteria

- `bkit.autoCompactWindow` (integer, default `300000`) is defined once in `.bkit/core/engine/shared/settings.ts` and documented in `.bkit/core/.bkit/providers.md`.
- Every host renderer, agent frontmatter generator, and `compaction-window` setup tip reads `bkit.autoCompactWindow` instead of duplicating literal `300000` (Claude `.claude/settings.json` + agent frontmatter, Codex `.codex/config.toml`, Antigravity CLI `AGY_CLI_AUTO_COMPACT_OVERRIDE`).
- Antigravity agents (coordinators, workflow orchestrators, swarm workers, and subagents) bridge the missing native auto-compact with a manual `/compact` or clean handover at or near `bkit.autoCompactWindow`, rather than climbing to `~512k`.
- In a live Cursor chat, verify that crossing a configured `bkit.autoCompactWindow` triggers `/summarize` and the chat is summarized without the user entering a command. Below the threshold the bkit trigger stays idle.
- Verification confirms the native host settings, the Antigravity bridge and the Cursor trigger honor the same `package.json` value.

### Constraints and non-goals

- Respect decision `549-compaction-threshold-is-a-tip-not-shipped` (explicit user env vars such as `CLAUDE_CODE_AUTO_COMPACT_WINDOW` and `AGY_CLI_AUTO_COMPACT_OVERRIDE` still win).
- Do not emit unsupported frontmatter keys into `.agents/plugins/bkit/agents/*.md` (`applyAntigravityPrompt` strips `autoCompactWindow` until Antigravity supports it).
- Note that `agy conversations compact` shrinks *idle* saved conversations on disk rather than summarizing live turn context, so it is not a live-turn substitute for `/compact`.

### Decisions already made

- Keep the coordinator on `gemini-4-neon-high` for quality and control context cost via compaction at `bkit.autoCompactWindow` (`300000`), not by downgrading the coordinator model.
- Configure the window once in `package.json` and reuse that same value for both native auto-compact settings and manual compaction bridges across all hosts.

- Owner, 9 December 2026: include automatic Cursor `/summarize` at the configured threshold in v6.4.

### Open questions

- How should Antigravity agents measure their own live context size with zero token overhead (for example reading the latest `input_tokens + cache_read_tokens` line from their own `~/.gemini/antigravity/brain/<conversation-id>/.system_generated/logs/transcript.jsonl` via a hook or `bkit` CLI helper)?
- Since `/compact` is a user-only slash command in Antigravity App/IDE, what is the cleanest bridge split between interactive sessions (proactive `/compact` prompt/banner at `>= autoCompactWindow`) and autonomous `swarm` workers/subagents (fresh replacement / handover before crossing `autoCompactWindow`)?
- Verify how Cursor exposes the live context size and which supported integration can invoke `/summarize` in the active chat. Record the live result or the specific host limitation.

### References

- #1132 — Support and document Antigravity auto-compaction settings
- #690 — Determine context window and compaction options by host
- #668 — Set autoCompactWindow: 300000 on bkit Claude Code subagents
- #1108 — Subscription values (Dec 7–9 transcript forensics: https://github.com/cbartens/bkit/issues/1108#issuecomment-7533570693)
- #1080 — How to organise work in the tracker
- `.bkit/core/.bkit/providers.md` § Context compaction
- `.bkit/core/engine/shared/settings.ts`
- `.bkit/core/engine/render/hosts.ts`
- `docs/decisions.jsonl` key `668-subagent-autocompact-window-300k`
- `docs/decisions.jsonl` key `549-compaction-threshold-is-a-tip-not-shipped`

## Issue comment — posted 2026-12-09T00:40:46.000Z

9 December planning evidence for the Cursor check. Cursor documents `agent.summarize()` for SDK-managed local agents in both TypeScript and Python, including streamed summary events. The SDK release notes say cloud agents reject that method. The IDE release notes separately document `/summarize` in a cloud-agent chat. These are different entry points. A design spike still needs to prove that a supported caller can address the same active IDE conversation, read its current context size, and trigger once at the configured threshold. Use a disposable conversation for that check. [Cursor SDK release notes](https://prod.cursor.com/docs/release-notes) · [Cursor IDE release notes](https://prod.cursor.com/docs/release-notes/ide)

## Issue comment — posted 2026-12-09T04:51:34.000Z

**Interactive Antigravity decision.** At the configured threshold, keep the existing chat and prompt once for `/compact`. Resume the current workflow there. The owner wants managers to retain the conversation when raising effort or using a more capable model to get a stuck run moving, then return to the usual process. This settles the interactive chat choice. The unattended-worker mechanism and Cursor capability requirement remain separate.

## Grill decisions — the owner's answers in this run, the newest text

Settled = the human's answer; the design follows it and flags any departure for the human to confirm. Assumed = unconfirmed default; override only with a stated reason. Open = unknown; the design states how it resolves each.

### Settled

- 9 Dec turn, Interactive Antigravity chat (issue comment 2026-12-09T04:51Z): keep the existing chat, prompt once for `/compact`, resume the workflow there. Replaced by Q5 below, which keeps the same once-and-continue shape and widens it to every host.
- Q1 Unattended Antigravity workers: where the host has no automatic compaction feature, bkit adds no bridge (no handover to a fresh worker); document the limitation. Refined by Q5: when bkit can read the context size, it recommends compaction once.
- Q2 Cursor fallback: if the spike proves no supported way to trigger `/summarize` in the live chat, bkit adds no automatic trigger; document the limitation. Refined by Q5: when bkit can read the context size, it recommends compaction once.
- Q3 opencode and other hosts: same rule as Q1 and Q2, with no extra bridge beyond Q5.
- Q4 Draft acceptance scenario (first draft): accepted with the answers above. Superseded by the revised draft accepted in Q8.
- Q5 Hosts without automatic compaction: if bkit can read the chat's context size, it recommends running compact (`/compact`, or `/summarize` in Cursor) once at `bkit.autoCompactWindow`, then the workflow moves on. This applies to every host where the context size is visible. Where the size is not visible, bkit does nothing and the limitation is documented.
- Q6 Tracking the later recheck: use #690 (Determine context window and compaction options by host); no new issue. The recheck list was posted as https://github.com/cbartens/bkit/issues/690#issuecomment-7668911255.
- Q7 Unattended runs: the one-time recommendation goes into the run's issue progress comment and its status log, and the run carries on.
- Q8 Draft acceptance scenario (revised draft): accepted as the design's starting point.

### Assumed, not confirmed

None.

### Open

- Cursor capability: can a supported caller address the active IDE conversation, read its context size and trigger `/summarize` at `bkit.autoCompactWindow`? A 9 Dec docs-and-installed-CLI check found no documented way but never exercised a live conversation. The design resolves it with a spike against a disposable live conversation; the result picks Success Criterion 3's branch.
- Per host, whether bkit can read the live context size (Antigravity App / IDE / subagents / swarm workers, opencode, Cursor) and through what source. The design resolves each by lookup or spike and records it in `.bkit/core/.bkit/providers.md` § Context compaction.

### Draft Acceptance Scenario

> **DRAFT only:** reviewed in the design interview. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.

#### Narrative

The owner sets one number, `bkit.autoCompactWindow` in `package.json` (default `300000`). Hosts with their own automatic compaction setting use it through bkit's setup tips and subagent files. On hosts without one, when bkit can see how large the chat is, it recommends once that the owner compact, then carries on; where bkit cannot see the size, it does nothing and the limitation is written down.

#### Success Criteria

1. Changing `bkit.autoCompactWindow` and running upgrade changes every place bkit states the window (Claude settings tip and subagent frontmatter, Codex tip, Antigravity CLI tip) to the new value; no separate literal `300000` copy remains.
2. On a host with no automatic setting where bkit can read the context size, crossing the window produces exactly one compaction recommendation and the workflow continues; below the window bkit does nothing. In an unattended run the recommendation lands in the run's issue progress comment and status log.
3. In Cursor: if the spike proves a supported way to trigger `/summarize` in the live chat, crossing the window summarizes it automatically, once; if bkit can only read the size, criterion 2 applies; if neither, criterion 5 applies.
4. An explicit user environment variable (`CLAUDE_CODE_AUTO_COMPACT_WINDOW`, `AGY_CLI_AUTO_COMPACT_OVERRIDE`) still wins over the `package.json` value (decision `549-compaction-threshold-is-a-tip-not-shipped`).
5. `.bkit/core/.bkit/providers.md` § Context compaction states, per host, which of the three cases applies (native setting, recommend once, documented limitation) and why.

#### Key Edge Cases

- A chat already past the window gets one recommendation, not one per turn; ignoring it does not bring it back.
- Parallel workers each measure only their own chat.
- The context-size source disappears or changes format (missing log, new schema) → bkit falls back to doing nothing for that chat and never fails the run.
- Where the host's own automatic setting is active (Claude Code, Codex, Antigravity CLI with its override), bkit adds no recommendation.

#### Process Sketch

- WHEN the owner sets `bkit.autoCompactWindow` to `250000` and runs upgrade → THEN every tip and subagent file shows `250000`.
- WHEN an Antigravity App chat crosses the window and bkit can read its size → THEN one recommendation to run `/compact`, and the workflow carries on.
- WHEN an unattended run's chat crosses the window and bkit can read its size → THEN one recommendation appears in the issue progress comment and status log, and the run carries on.
- WHEN a live Cursor chat crosses the window → THEN the spike's result decides: automatic summary, one recommendation, or nothing (documented).
- WHEN opencode exposes no readable context size → THEN nothing happens and `providers.md` says so.
