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
