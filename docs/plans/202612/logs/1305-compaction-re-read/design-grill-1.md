## Grill decisions — the owner's answers in this run, the newest text

Settled = the human's answer; the design follows it and flags any departure for the human to confirm. Assumed = unconfirmed default; override only with a stated reason. Open = unknown; the design states how it resolves each.

Every answer below was given by the manager of the managed run on #1094 (`ask:design.grill`, Group 2, `by: manager`), not by the owner, so each stays assumed until the owner confirms it.

### Settled

None.

### Assumed, not confirmed

- Q1 How exact the reminder is: A) Name the exact files — `bkit workflows start` writes the workflow, run and feature into the chat's existing per-session state file, and the compaction hook builds the message from it; a chat running no workflow gets the rules line only — step 6 (goal: Runs finish unattended): the fixed sentence fails exactly when the summary has lost the run; step 2 supports it, the state file and `hostChat` (`.bkit/core/engine/commands/workflow/run-facts.ts:778`) already exist (Improve over duplicate).
- Q2 How much of the workflow file to re-read: A) The whole file; the design must say how a host whose read tool stops at about 60,000 characters reads the whole file, for example in bounded pages until the end — step 2: this run's owner directs a full re-read of the manager prompt after every compaction, and decision `never-recommend-word-neutral-filler-trimming` points toward complete text; step 6, goal Quality code out (above Fewer tokens), a partial read can miss a loop-back step.
- Q3 Antigravity, which has no compaction hook: A) Build a stand-in where a live check proves a reliable signal on a named Antigravity version, else record "no route" with the version and the fallback; the stand-in uses no new storage beyond the existing state file and hook, and delivers the message at most once per compaction — step 6 (goal: Build on the host): fill the gap where feasible.
- Q4 When the run record cannot be read: A) The rules line plus the fixed sentence "if you are running a /bkit-* workflow, re-read its workflow file and input file too" — step 1: an unreadable record is no proof that no run exists, so saying nothing about the run would be incorrect; goal Runs finish unattended agrees.
- Q5 Subagents: A) Leave subagents on today's rules-only behaviour; a Codex subagent must never be told its parent's run, and where the host gives no subagent marker the limit is documented in `providers.md` — step 1: Scope discipline, the Outcome names the chat that runs the workflow.
- Q6 Resumed sessions: A) Only a resume that loads a summary (reported as a compaction, or shown summarised by the spike) gets the wider message; a resume that restores the full history gets today's startup line — step 3: the read is lost only when a summary replaces the history; the spike checks each host's resume behaviour live.
- Q7 Draft acceptance scenario: A) Yes — the draft becomes the design's starting point, with one addition: the changes to agent hooks and guards (the read guard, the per-chat state writes and the compaction hooks) are `Sensitive files`, so the design lists each as an exact protected edit for the owner to approve at plan time (`Sensitive-file changes`), naming them without deciding them — step 3: every part is drawn from the issue text, Q1-Q6 and facts read from the repo.

### Open

None.

### Draft Acceptance Scenario

> **DRAFT only:** not reviewed by a human; built from the issue and the defaults. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.

The manager of the managed run reviewed and accepted this draft (Q7, `by: manager`); the owner has not.

#### Narrative

My chat running `/bkit-build` on any of the five hosts gets compacted. The next thing its agent sees is one message naming `.agents/rules.md`, this host's installed copy of `bkit-build.md` and the run's `build-input-{RUN}.md`. The agent reads all three to the end before it carries on. A chat that runs no workflow is told to re-read only the rules. Where a host offers no way to deliver the message, `providers.md` names the version checked and the fallback.

#### Success Criteria

1. On Claude, Codex and OpenCode, after each compaction of a chat whose `bkit workflows start` ran there, exactly one message names the rules file, that host's installed workflow file path and the run's input file path. A chat with no recorded run gets the rules-only message.
2. On Cursor, after `/compact` and after an automatic compaction, the same message arrives once before the next action, shown on a live Cursor. Otherwise `providers.md` names the checked version, says no route exists and gives the fallback.
3. On Antigravity App and CLI, the same message arrives through a stand-in signal proven live on a named version. It arrives at most once per compaction and uses no storage beyond the existing state file and hook. Otherwise the same documented "no route" applies.
4. The message says to read each file to the end, in bounded pages where the host's read tool caps one read. The read guard does not report those re-reads as repeats.
5. `.bkit/core/.bkit/providers.md` § Rules-read advisory describes the wider message for each host, with the live-verified version, and keeps no stale Cursor or Antigravity lines.

#### Key Edge Cases

- One chat runs several workflows in turn (for example `/bkit-auto`, or design then plan). The record names the latest started run. `workflows close` and `workflows fail` clear it, so a later compaction gets the rules line only.
- Parallel workers in one checkout: the record is per chat id, so a chat never gets another worker's run.
- The worktree is removed after `branches land`: the record is already cleared at close, so no message names a path that no longer exists.
- The hook's own dedup writes rewrite the state file with `{at, host}` today, which would wipe the run fields. The run fields must survive those writes.
- The run record cannot be read (missing, damaged, untrusted dir): the message is the rules line plus the fixed "if you are running a /bkit-* workflow" sentence (Q4).
- Debug names its input `debug-input-{DEBUG_ATTEMPT}.md`, not `-{RUN}`.
- Codex reports the parent's `session_id` inside a subagent: a Codex subagent must never be told its parent's run; where no subagent marker exists, the limit is documented (Q5).
- A resume that restores the full history gets today's startup line; a resume that loads a summary counts as a compaction (Q6).
- The hook, read-guard and state-file edits are `Sensitive files`: the design lists each as an exact protected edit for the owner to approve at plan time (Q7).
- `/bkit-manage` is out of scope (#1073 carries its own re-read line).

#### Process Sketch

- WHEN a Claude chat running build run 2 of `1305-x` compacts → THEN one message names `.agents/rules.md`, `.claude/commands/bkit-build.md` and `docs/plans/{YYYYMM}/logs/1305-x/build-input-2.md` (absolute worktree path).
- WHEN a chat that never ran `workflows start` compacts → THEN the rules-only message, as today.
- WHEN the run closes or fails, and the chat compacts later → THEN the rules-only message.
- WHEN a Cursor chat compacts and `sessionStart` re-fires → THEN the same message, once. WHEN it does not → THEN `providers.md` records no route, with the version and the fallback.
- WHEN an Antigravity chat compacts and the proven stand-in signal fires at the next tool call → THEN the same message, once, for that compaction.
