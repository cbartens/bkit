## Session Prompt — this run's, newer than everything below

/bkit-design #1305 publish=false

## Issue description — oldest

Filed on the owner's go, 2026-12-21, as the follow-up to a gap left by [#947 — After compaction, agents skip re-reading the rules file](https://github.com/cbartens/bkit/issues/947). Found while rescoping [#1304 — Keep manager rules through compaction and trim its prompt](https://github.com/cbartens/bkit/issues/1304).

Widened on the owner's go, 2026-12-25: it covered only `.agents/rules.md` on Cursor and Antigravity. It now covers all five hosts, and also the workflow file and the run's input.

### Problem

When a host compacts a chat (summarises it to free up room), the summary replaces everything the agent had read. #947 built a hook that tells the agent to read `.agents/rules.md` again. Two gaps remain.

**1. The reminder names only the rules file, on every host.** A chat running a `/bkit-*` workflow also loses the workflow's own steps and the run's input, and nothing tells it to read them again.

- Claude puts back the start of the command by itself, but not all of it. In a build worker chat compacted on 2026-12-24, it put back 59,990 of the 127,710 characters in `.claude/commands/bkit-build.md` and stopped inside Step 4. This is one measured case.
- By size, the installed Claude copies of `bkit-debug.md` (79,928 characters) and `bkit-ship.md` (72,847) would be cut too. `bkit-design.md` (60,589) and `bkit-plan.md` (59,948) sit right at that size.
- What Codex, OpenCode, Cursor and Antigravity put back has not been measured.
- The run's input is already saved as `{workflow}-input-{RUN}.md` in the feature's logs folder (`debug-input-{DEBUG_ATTEMPT}.md` for debug). Nothing points the chat back to it.

**2. On Cursor and Antigravity there is no reminder at all after a compaction** (`.bkit/core/.bkit/providers.md` § Rules-read advisory, "After a compaction"):

- **Cursor:** `preCompact` fires before the summary, so a message sent then is summarised away with everything else. Nobody has verified whether `sessionStart` fires again after a compaction.
- **Antigravity:** there is no compaction hook at all. `SessionStart` gives only the once-per-chat reminder at the start.
- No reminder follows `/compact` or a resumed session on Grok Build 2.0.25 (`agent -c`), Antigravity CLI 1.6.1 (`--continue`) or Antigravity App 2.41.3.

So after a compaction an agent can carry on from a summary of its steps, and on two hosts from a summary of the rules as well. #1304 makes this matter more: it moved the manager's must-not-slip rules into `.agents/rules.md`, and the manager runs on Antigravity as well as Claude and Codex.

### Outcome

After a compaction on any host, the agent is told, before its next action, to read again:

1. `.agents/rules.md`
2. the workflow file it is running, when it is running one
3. that run's saved input

A chat that runs no workflow is told to read only the rules. A host with no route at all has that stated, with the fallback.

### Success criteria

- On Claude, Codex and OpenCode, a chat running a `/bkit-*` workflow gets one message after each compaction that tells it to re-read the rules file, its own host's copy of the workflow file, and the run's input file.
- On the same hosts, a chat running no workflow is asked to re-read only the rules.
- On Cursor, after `/compact` and after an automatic compaction, the agent gets the same message once, before its next action.
- On Antigravity (App and CLI), the same, or `.bkit/core/.bkit/providers.md` names the version checked, says no route exists and gives the fallback.
- Each route is shown working on a live host, not only by unit tests on a sample payload.
- `.bkit/core/.bkit/providers.md` § Rules-read advisory describes the wider message and has no stale Cursor or Antigravity lines.

### Constraints and non-goals

- One issue for all five hosts.
- Reuse the shared message and the per-session state in `.bkit/core/hooks/session-rules-advisory.js` and `.bkit/core/hooks/preflight-rules.sh`. No second advisory system.
- Point to the files already on disk. Save no copy of the workflow prompt in a run's logs: a copy is large, is committed to git, and goes stale when `dev` changes the workflow during a run.
- The Cursor part needs Cursor to run bkit's hooks at all. Today it runs none: [#1289 — Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop](https://github.com/cbartens/bkit/issues/1289). The wider message on Claude, Codex and OpenCode does not need #1289.
- `/bkit-manage` carries its own re-read line in its header, planned in [#1073 — Prepare and install /bkit-manage across all five hosts](https://github.com/cbartens/bkit/issues/1073). Neither issue waits for the other. The manager's input is the owner's starting message and settings at the top of its run journal, not an input file.
- Not in scope: counting compactions ([#1301 — Warn and hand over when the manager chat is compacted too often](https://github.com/cbartens/bkit/issues/1301)) and compaction thresholds ([#1132 — Support and document Antigravity auto-compaction settings](https://github.com/cbartens/bkit/issues/1132), [#690 — Determine context window and compaction options by host](https://github.com/cbartens/bkit/issues/690)).

### Open questions

1. Does Cursor fire `sessionStart` again after a compaction, and does its payload say so?
2. Can a tool hook stand in where a host has no compaction event? OpenCode 2.x re-arms a reminder that the next tool result carries. On Antigravity, the read guard's `PreToolUse` hook could carry it if something marks the compaction, for example a jump down in the chat's size.
3. Does Antigravity's `swarm` / `invoke_subagent` give each subagent its own conversation, and so its own advisory, after the parent compacts?
4. How does the hook know which workflow and run a chat is on? One option is for `bkit workflows start` to record both in the per-session state file where the hook already keeps the host's name. The simpler option is one fixed sentence that tells the agent to re-read the workflow file and input of any `/bkit-*` run it is in. The fixed sentence relies on the summary still naming the run.
5. Should the agent re-read the whole workflow file, or only the header and the step it is on? The whole file is the safer choice and costs more tokens after each compaction.

### Smallest fix

Add one fixed sentence to the shared after-compaction message: when you are running a `/bkit-*` workflow, read its workflow file and the run's input file again too. That reaches Claude, Codex and OpenCode with no new state. Then verify Cursor's `sessionStart` after compaction once #1289 lands, and wire the same message there if it fires. Leave Antigravity documented as having no route.

It leaves out naming the exact files. It gives up certainty when the summary does not say which run the chat was on.

### How it was found

- The Cursor and Antigravity gap was found only by reading code and docs: `.bkit/core/.bkit/providers.md` § Rules-read advisory, the "Cursor, Antigravity" line under "After a compaction". The host versions named above are the ones that line records as checked.
- The workflow-file gap was seen on a real run: the build worker for [#1127 — Build agents read matched skills by path; ship flags keepers](https://github.com/cbartens/bkit/issues/1127) in the managed run of 2026-12-24, measured from its Claude chat log.

### References

- [#947 — After compaction, agents skip re-reading the rules file](https://github.com/cbartens/bkit/issues/947)
- [#1304 — Keep manager rules through compaction and trim its prompt](https://github.com/cbartens/bkit/issues/1304)
- [#1289 — Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop](https://github.com/cbartens/bkit/issues/1289)
- [#1073 — Prepare and install /bkit-manage across all five hosts](https://github.com/cbartens/bkit/issues/1073)
- `.bkit/core/.bkit/providers.md` § Rules-read advisory, § ReadGuard
- `.bkit/core/hooks/session-rules-advisory.js`, `.bkit/core/hooks/preflight-rules.sh`

###### bkit:blocked-by start
- #1289
###### bkit:blocked-by end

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
