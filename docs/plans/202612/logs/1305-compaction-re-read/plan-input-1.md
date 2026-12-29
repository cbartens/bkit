## Session Prompt — this run's, newer than everything below

/bkit-plan #1305 publish=false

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

## Issue comment — posted 2026-12-25T16:43:03.000Z

**Q152 — [#1305 — After compaction, re-read rules, workflow and input on all hosts](https://github.com/cbartens/bkit/issues/1305): may the after-compaction message carry run-specific text?**

**Background.** #1305's design (`docs/plans/202612/logs/1305-compaction-re-read/design-v3-organised.md` on `feat/1305-compaction-re-read`) makes each host deliver one message after a compaction, meaning the host shrinking the chat into a summary. The message names the exact files to re-read: `.agents/rules.md`, the host's installed workflow file and the run's input file, with the run's feature id, run number and two line counts. `bkit workflows start` builds the message from values the engine itself has checked, never from issue or user text (design D3).

**Why only you can decide:** your decision `700-session-start-rules-read-advisory` says the rules reminder is one fixed sentence that never carries issue or user text. This design departs from that, and departing from an owner decision goes to you (`Decision order` step 1).

- **A) Allow engine-checked values only.** The agent gets its exact files even when the summary has lost the run. The reminder is no longer fixed text, but it still never carries issue or user text. The plan names the departure again in its `Sensitive-file changes` entry for `session-rules-advisory.js`.
- B) Keep the fixed text: only the generic sentence "if you are running a /bkit-* workflow, re-read its workflow file and input file too". Nothing new goes into the message, but the agent has to work out its run from the summary, which is the failure this issue exists to fix.

**I recommend A** (`Decision order` step 6, goal `Runs finish unattended`; step 2 keeps decision 700 for everything except values the engine has checked).

**Meanwhile:** the design is in a manager unstick (episode 1 of 2). Its end-of-run summary failed because the live spike, the step that tested the design's claims on real hosts, disproved four of the first draft's claims about Cursor and Antigravity. The design was then rewritten around that evidence. No owner action is needed for that part.

**What it holds up:** #1305's design landing, and its three plans.

```text
Q152 A
```

## Issue comment — posted 2026-12-25T16:51:26.000Z

**Q153 — [#1305 — After compaction, re-read rules, workflow and input on all hosts](https://github.com/cbartens/bkit/issues/1305): accept the reviewed design over the spike's FAIL?**

**Background.** The design's live spike tested its claims on real hosts. It disproved four first-draft claims: Cursor doesn't re-fire `sessionStart` after `/compact`; Cursor's `preToolUse` runs only for shell calls; the Cursor CLI also runs Claude's hooks, which wipe the Cursor chat's run record; and Antigravity's step counter never drops at a compaction. The review then rewrote the design around that evidence (`design-v3-organised.md` D4, D10, D11, D23, D27). The design's own verdict is now PASS.

The end-of-run summary still fails, because of how the engine scores a spike FAIL. `summary.ts:716-746` clears it only when the later review-apply verdict is exactly PASS, and this run's was CONCERNS because one optional review item was left out. So the FAIL comes from the scoring rule, not from a stale design. The manager diagnosis (`manager-diagnose-1.md`, unstick episode 1 of 2) found no route to a true PASS in this run. Step 7 runs once, a resume would skip the failed summary, and a re-run spike can't pass while the Cursor and Antigravity desktop-app checks need a person.

**Why only you can decide:** accepting work past a failed gate is yours (§ Manager Rules, `Owner-only questions`). You decided the same case on #397 (decision `397-owner-accepts-reviewed-v3-design-over-spike-fail`): you accepted the reviewed design over its spike FAIL, with no re-run.

- **A) Accept the reviewed design (v3) as it is.** The worker ends the hand-off as declined (`workflows fail --escalate-declined`), finishes the failure route, and moves v3 to its proper place with `bkit workflows promote`. I record your decision row (modelled on 397) and land the design on local `dev`. Before landing, one overclaim gets corrected: `design-v3-organised.md:146` says Cursor `postToolUse` delivery is proven for `/compact`, but the spike proved it only before any compaction. That becomes an explicit build Task 0 check.
- B) Re-run `/bkit-design #1305` as run 2. It costs a full design run, and its spike still can't reach PASS for the same desktop-app reasons.
- C) Fix the summary engine first (a separate issue), then re-run.

**I recommend A** (`Decision order` step 2: your #397 decision is the same case; step 5: B and C spend a full run and still end at CONCERNS).

**Separately:** the engine's scoring rule is a real bug. Its docs disagree (`.bkit/core/.bkit/workflows.md:800` and `:950` say a spike FAIL answered by the review is a concern, not a failure). The worker records it as a failures row, `design-summary-spike-fail-needs-apply-review-pass`, as the rules require for every discovered bug. Filing it as an issue would be a separate proposal.

Q152 (whether the message may carry run-specific text) is still open and independent of this question.

**What it holds up:** #1305's design landing, and its three plans.

```text
Q153 A
```

## Issue comment — posted 2026-12-26T04:14:50.000Z

## Design revision: the after-compaction message is now fixed text

The owner answered two questions in the manager chat on 26 Dec 2026:

- **Q152 B** ("q152 - I'd prefer fixed text", https://github.com/cbartens/bkit/issues/1305#issuecomment-8071398172): the message after a compaction stays fixed text, as decision `700-session-start-rules-read-advisory` requires. It carries no feature id, run number, line count or path built per run.
- **Q153 A** (https://github.com/cbartens/bkit/issues/1305#issuecomment-8071563634): the reviewed design is accepted even though the spike scored FAIL.

The design was edited in place: `docs/plans/202612/logs/1305-compaction-re-read/design-v3-organised.md`, promoted to `docs/plans/202612/1305-compaction-re-read-design.md` on branch `feat/1305-compaction-re-read`. It is not on `dev` yet. The newest text wins over the earlier design comments.

### Changed

- **The message:** every host's compaction route sends one fixed text. It is today's rules sentence plus "If you are running a /bkit-* workflow, read its workflow file and the run's input file again too, each to its last line, continuing from where a read stops early." It replaces today's constant in both `session-rules-advisory.js` and `preflight-rules.sh` (new D31).
- **Success criterion 1, Narrative, Process Sketch:** they now describe one fixed message. A chat with no workflow gets the same text; the workflow sentence is conditional (D13).
- **Success criterion 3:** the Antigravity App fallback gives the owner the same fixed message to send after `/compact` (D15, WS-12).
- **Cursor delivery status (the delivery table and D10):** the design used to say the Cursor `postToolUse` route was proven for `/compact`. That was wrong. Spike C6 proved delivery only on turn 1, before any compaction. Build Task 0 check 2 now runs the whole path after a real `/compact` and after an automatic compaction (`preCompact` re-arm, then `postToolUse` delivery, then a full re-read) before any Cursor delivery code. If it fails, the surface is recorded as "no route" (WS-8).
- **New build Task 0 check 5:** on each host with a route, after a real compaction, does a chat running a workflow re-read its workflow and input files to the last line, given the fixed text? The spike's C3 runs gave exact paths, not this text (WS-7, WS-11).
- **D4:** JS hook writes still keep the keys they don't own, now to protect `compactedAt`, `agCheckpoint` and `agOffset`. The shell half (write the host record only when no record exists) is dropped.
- **D8:** the message says to read to the last line. It gives no line counts.
- **D17:** subagents get the same fixed message. The text names no run, so no subagent is told its parent's run (the purpose of Q5). There are no per-host subagent checks.
- **D19, D26, D20:** the re-read size estimate and the 40% warning stay. They are reported as `rereadEstimate` (`rereadTokens`, `window`) in the output of `workflows start` and `steps finish`. No `status.jsonl` field.
- **D24:** the Bats test now covers the new shell code (the constant, the skip under Grok, the off switch). There is no shell reader any more.
- **D27:** the skip when Claude-compat runs under Grok stays. Without it, Claude's preflight wipes the Cursor chat's re-arm and sends a second startup line.
- **Data Model:** the only new keys are `compactedAt`, `agCheckpoint` and `agOffset`. The message is never stored.
- **Architecture, Components, Reuse, Flows:** the engine writes no hook state. The flows are renumbered: Flow 1 is the estimate, Flow 2 delivery, Flow 3 the App fallback, Flow 4 the live checks (was Flow 6).
- **Sensitive-file changes:** the list is cut to the constant, merge-on-write, the `compactedAt` merge, the skip under Grok, the off switch, the Antigravity stand-in, the read-guard reset and the new Cursor driver plus its registrations. The engine's per-chat state writes are gone.
- **WS-1:** records Q152 B and Q153 A. Settled questions 3, 5, 6 and 7 stand.
- **WS-4:** renamed "Engine re-read size estimate"; now requires only WS-1.
- **WS-9:** requires WS-1, WS-2, WS-3 and WS-8 (WS-4 dropped from it).
- **WS-11:** requires WS-1, WS-2 and WS-10 (WS-4 dropped from it).
- **WS-12:** requires WS-2 (was WS-4).
- **WS-7:** requires WS-2 to WS-5 (WS-6 dropped from it).
- **P-1** covers WS-1, WS-2, WS-3, WS-4, WS-5 and WS-7.

No task or workstream was renumbered. Removed numbers are left as gaps.

### Dropped

- **D1, D2, D3, D5:** the record the engine wrote per chat, the composed message, the run-specific text and the three reader outcomes. Q152 B rules out run-specific text.
- **D6, D7, D28, D29:** clearing the record, refreshing it, its 12-hour age check and its 3000-byte budget. With no record there is nothing to clear, refresh, age or size.
- **D9, D14:** the rules for which checkout and which input path go into the message. The message names no path.
- **Open question 1:** answered by the owner (Q152 B).
- **Settled question 2 (the Codex subagent outcome), WS-6 and old Task 0 check 5 (Codex subagent compaction):** the fixed text cannot tell a Codex subagent its parent's run, so the check is no longer needed.
- **Settled question 4 (naming `/bkit-auto`):** the fixed text covers any `/bkit-*` workflow.
- **`hostChat` `confirmed`, the Cursor chat confirmation via `CURSOR_CONVERSATION_ID`, `rereadRecord` and `rereadClear`:** these existed only so the engine could write the record.
- **Key edge cases** about the record (several workflows in one chat, parallel workers, engine and hook racing, an unconfirmed chat, an unreadable record, paths the shell cannot carry, abandoned runs, removed worktrees, debug input naming): none of them apply without a record.
- **Trade-offs** for D1, D2, D3, the shell host write and the unconfirmed chat: their decisions are gone.

### Unmet issue requirements (left open, no new mechanism)

- The issue says a workflow chat is told to re-read "its own host's copy of the workflow file". The fixed text cannot name that copy.
- The issue says a chat running no workflow is asked to re-read only the rules. It now gets the same message with a conditional workflow sentence.
- An agent whose summary lost which run it was on cannot follow the second half of the message. The issue's `Smallest fix` accepts this.

Please review the revision.

## Issue comment — posted 2026-12-26T04:25:09.000Z

## Design revision 2: landing review fixes

These are the fixes from the landing review of the fixed-text design. Both copies were edited and stay identical: `docs/plans/202612/logs/1305-compaction-re-read/design-v3-organised.md` and `docs/plans/202612/1305-compaction-re-read-design.md`. They are on branch `feat/1305-compaction-re-read`, not yet on `dev`. The newest text wins over https://github.com/cbartens/bkit/issues/1305#issuecomment-8084296585.

### Changed

- **D27, Flow 2, the Key Edge Case, WS-3 and the Bats test:** Grok runs Claude's hooks as well as Cursor's. Under Grok (`GROK_SESSION_ID` set, `CURSOR_PROJECT_DIR` unset), Claude's shell hook now still sends its startup rules line and skips only the state-file write. The earlier version sent nothing. Grok runs `.cursor/hooks.json` only when `cursor_hook_entries` is on, and it is off by default. So in a normal Cursor CLI chat in a repo that also installs Claude, Claude's hook sends the only startup rules line, and suppressing it would have left the chat with none. When hook entries are on, the chat gets the line twice, which is accepted. The Bats test now checks that the line is sent and the state file is left byte-identical.
- **Task 0 check 5 (Flow 4.5) and new WS-13 "Fixed-message live check":** check 5 now runs before WS-2 and before any delivery code. It uses a throwaway hook that sends the fixed text on Claude Code, codex-cli, OpenCode and Antigravity CLI. It adds a Claude subagent case: when a subagent's own context is compacted (`SessionStart` compact with `agent_id`, spike C19), does it carry on with its task instead of starting a workflow? If check 5 fails, the result goes into `providers.md` and the build stops for the owner (through the manager in a managed run). Checks 1 and 2 cover the Cursor surfaces with the fixed text (WS-8). The Antigravity App is covered only if check 3 finds the `CHECKPOINT` record, in the same session (WS-10). Otherwise the App relies on the fallback line the owner sends, which no hook delivers. WS-2 now requires WS-1 and WS-13. WS-7 requires WS-13. P-1 covers WS-13.
- **D12, the Reuse row, WS-5 and the Sensitive-file list:** the OpenCode 2.x read-guard reset moves into the OpenCode driver's own managed block (`.bkit/core/.opencode/plugin/bkit-readguard.js:32-71`). That block also splices `session-rules-advisory.js`. `readguard-engine.js` stays unchanged, because the Claude, Codex and Cursor read guards splice it without `session-rules-advisory.js`.
- **D26, D20, Flow 1, WS-4 and SC6:** the re-read size warning now estimates the workflow file from its packaged source, `.bkit/core/workflows/bkit-{workflow}.md`. Every host's installed copy is rendered from it. The warning goes to stderr only, and `providers.md` § Context compaction describes it.
- **New D32, SC3, the Data Model rules and WS-1:** the Antigravity stand-in's claim stays a separate `<conversation id>.ckpt-<index>` entry in the existing state dir. This departs from grill Q3 ("no new storage beyond the existing state file"), which was a manager answer, and SC3 now says so. A claim inside the state file is not atomic, because the file is rewritten in place: spike C15 saw three parallel first calls all deny when the store was unlocked. WS-1 asks the owner to confirm the departure.
- **D17:** corrected. Codex subagents carry their own `agent_id` (spike C17, settled). Whether a subagent's own compaction fires `SessionStart` is unsettled (C18, blocked).
- **Risks, unmet requirements:** added one more. Cursor (D10, D23) and Antigravity (D11) deliver the message after the next tool call, not "before its next action".

### Dropped

- **D19:** the exported map from each host to its installed workflow file, and the test that the router table matches it. The size estimate now reads the packaged source, so nothing needs the map.
- **`rereadEstimate`:** the output field on `workflows start` and `steps finish`, the change to their output contract, and the `docs/observability.md` rows for it. The agent takes no action on the estimate, so a stderr line is enough.
- **Looking up the host from the run's `runtime-resolved` row:** not needed once the estimate uses the packaged source.
- **The reset in `readguard-engine.js`:** moved to the OpenCode driver's block, as above.

### Not done

Correcting the four deferral rows that still describe the dropped run record: `1305-windows-state-dir-mismatch`, `1305-hook-text-catalog-rules-advisory`, `1305-reread-from-current-step` and `1305-bkit-manage-reread-line`. `bkit ledgers append` refused it with "the design orchestrator does not write deferral rows (orchestrators: build, ship, utility)". The corrected rows are prepared and waiting for an allowed writer.

Please review the revision.

## Issue comment — posted 2026-12-26T04:26:19.000Z

## Design revision 3: the manager settles the Antigravity claim-entry departure

This follow-up changes both design copies, which stay identical, on branch `feat/1305-compaction-re-read`. The newest text wins over https://github.com/cbartens/bkit/issues/1305#issuecomment-8084473568.

### Changed

- **D32 and WS-1:** the Antigravity claim entry, `<conversation id>.ckpt-<index>`, departs from grill Q3. Q3 was a manager assumption, not an owner decision. The manager settled the departure on 26 Dec 2026, by `Decision order` steps 1 and 3. Step 1: a claim kept inside a file that is rewritten in place is not atomic. Step 3: spike C15 saw three parallel first calls all deny. The build therefore has no owner stop for it (goal **Runs finish unattended**). WS-1 no longer asks the owner to confirm it.
- **Architecture:** it now says the only new files are those short-lived claim entries, in the existing state dir.

### Dropped

- **The owner confirmation of the D32 departure in WS-1:** the manager settled it instead.

## Issue comment — posted 2026-12-26T04:30:32.000Z

**Design landed on local `dev`** as `d470d0d3a` (not pushed yet), as part of [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094).

- **Design:** `docs/plans/202612/1305-compaction-re-read-design.md`. After a compaction, every host sends one fixed message: the rules sentence plus one conditional sentence to re-read the running workflow's file and the run's input file. It carries no run-specific values.
- **Owner decisions** (now in `docs/decisions.jsonl`):
  - `1305-owner-accepts-reviewed-v3-design-over-spike-fail` (Q153 A)
  - `1305-compaction-message-stays-fixed-text` (Q152 B)
- **Landing review:** two rounds. The first found one HIGH problem: the Cursor CLI's startup rules line would be lost in its default setup. It also found five MEDIUM problems. All six are fixed, and round 2 passed.
- **Left for wave end:** four deferral rows still describe the dropped per-chat record. The design workflow may not append deferral rows, so the wave-end deferrals update corrects them.
- **For the plan:** settle WS-8's failure action for the Cursor fixed-text check, which should match WS-13's stop for the owner. A one-blank-line difference between the canonical design and `design-v3-organised.md` is cosmetic.

Next: `/bkit-plan`.

## Design — docs/plans/202612/1305-compaction-re-read-design.md — last committed 2026-12-26T04:30:11.000Z

<!-- bkit:anchor
baseSha: 36fd28bc74199899191833d2d8428672d4d149bb
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Design: Re-read the rules, the workflow file and the run's input after a compaction, on every host

## Related Issues

- #947 — After compaction, agents skip re-reading the rules file (closed) — https://github.com/cbartens/bkit/issues/947
- #1304 — Keep manager rules through compaction and trim its prompt (closed) — https://github.com/cbartens/bkit/issues/1304
- #1289 — Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop (closed) — https://github.com/cbartens/bkit/issues/1289
- #1170 — Load the rules file through each host instead of a read reminder (closed) — https://github.com/cbartens/bkit/issues/1170
- #1240 — Once-per-chat compaction recommendation and signal (1198) (closed) — https://github.com/cbartens/bkit/issues/1240
- #1208 — Record each workflow's host, model and effort from one chat reader (closed) — https://github.com/cbartens/bkit/issues/1208
- #1301 — Warn and hand over when the manager chat is compacted too often (open) — https://github.com/cbartens/bkit/issues/1301
- #1306 — Feature: Split rules.md into a core file and sub-files read on demand (open) — https://github.com/cbartens/bkit/issues/1306
- #1073 — Prepare and install /bkit-manage across all five hosts (open) — https://github.com/cbartens/bkit/issues/1073

## Acceptance Scenario

Built from the input's `Draft Acceptance Scenario` (accepted by the manager under Q7, not yet by the owner). Each change to the draft has a `Decisions` row (D13, D15, D16). Design review round 1 and the spike (`design-spike.md`) changed Success criteria 2 (D23), 3 (D11) and 6 (D25, D26), the Key Edge Cases (D4, D17, D18, D24, D25, D27) and the Process Sketch (D10, D11, D26). The owner's answer Q152 B (https://github.com/cbartens/bkit/issues/1305#issuecomment-8071398172) made the message fixed text (D31), which changed Success criterion 1, the Narrative and the Process Sketch.

### Narrative

My chat running `/bkit-build` on any of the five hosts gets compacted. Before its agent does anything else (on Cursor, with the result of its first tool call after the summary), it is told to read `.agents/rules.md` again and, because it is running a `/bkit-*` workflow, that workflow's file and the run's input file too, each to its last line, and it reads them before it carries on. The message is the same fixed text in every chat. Where a host gives bkit no way in, `providers.md` names the version checked and the fallback; on Antigravity App, where I run `/compact` myself, bkit's compaction recommendation already hands me the line to send afterwards.

### Success Criteria

1. On Claude, Codex and OpenCode, after each compaction, exactly one message tells the agent to read `.agents/rules.md` again and, if it is running a `/bkit-*` workflow, that workflow's file and the run's input file too, each to its last line. The message is fixed text and carries no run-specific value (no feature id, run number, line count or path built per run), per decision `700-session-start-rules-read-advisory` and the owner's answer Q152 B.
2. On Cursor, after `/compact` and after an automatic compaction, the same message arrives once, with the next tool result (`postToolUse`), shown live on the Cursor CLI and on the Cursor IDE. On a surface where no route works, `providers.md` names the checked version, says no route exists and gives the fallback.
3. On Antigravity App and CLI, the same message arrives at most once per compaction, through the transcript's `CHECKPOINT` record (proven on Antigravity CLI `agy` 1.6.4), using no storage beyond the existing per-user state dir (the chat's state file plus one short-lived claim entry per compaction, D32) and no new hook registration. On a surface where the record is not proven live, the documented "no route" applies, with the fallback: the steps-finish compaction recommendation gives the owner the same fixed message to send after `/compact`.
4. The message says to read each file to its last line, continuing from where a read stops early. On no host does the read guard report these post-compaction re-reads as repeats, OpenCode 2.x and Antigravity included (Antigravity only where the stand-in is proven).
5. `.bkit/core/.bkit/providers.md` § Rules-read advisory and § ReadGuard describe the wider message and the reset for each host, with the live-verified versions. They keep no stale Cursor or Antigravity lines and no stale "Claude and Cursor's `SessionStart` hooks hold no state on disk" line.
6. `workflows start` and `steps finish` warn on stderr, naming the estimated re-read size and the window, when the estimate passes 40% of `bkit.providers.autoCompactWindow`. `BKIT_COMPACT_REREAD=off` restores today's rules-only message on every host and turns the Antigravity stand-in off.

### Key Edge Cases

- **Hook writes would wipe the new hook keys.** Today `rulesCompactAdvice`, `rearmRulesCompactAdvice` and `rulesReadAdviceOnce` (`.bkit/core/hooks/session-rules-advisory.js:158`, `:177`, `:209`, `:215`) replace the whole file. The new keys `compactedAt`, `agCheckpoint` and `agOffset` would then be lost at the next unrelated hook write. Every JS hook write keeps the keys it does not own (D4).
- **Cursor CLI in a repo that also installs Claude.** Grok Build runs the `.claude/settings.json` `SessionStart` and `PreCompact` hooks too, keyed by the same chat id, at every new session and every resume (`source: "load"`). Without a guard, bkit's Claude preflight replaces the Cursor chat's state file with `{at, host: "claude-code"}`, dropping the Cursor re-arm (spike C9). Grok runs `.cursor/hooks.json` entries only with `cursor_hook_entries` on, which is off by default (`.bkit/core/.bkit/providers.md` § Guardrails and § ReadGuard, Gaps), so in a default Cursor CLI chat the Claude-compat preflight is the only startup rules line. The shell part recognises that run (`GROK_SESSION_ID` set, `CURSOR_PROJECT_DIR` unset), still emits its line and skips only the state write (D27). With hook entries on, the chat gets the startup line twice, which is accepted.
- **The summary no longer names the run.** The fixed message cannot say which workflow file or input file the chat was on, so an agent whose summary lost that fact cannot follow the second half of the message. The owner accepted this with Q152 B; it is the give-up the issue's `Smallest fix` names (Risks).
- **Long run, 24h clean-up:** the hooks delete state files untouched for 24h, across all hosts, because the state dir is shared per user. A lost `agCheckpoint` or `agOffset` reads as "no compaction" and re-baselines without a deny (D25); a lost `compactPending` drops one pending message.
- **Parallel first calls after a compaction (Antigravity):** the model may issue several tool calls at once, and each hook call is its own process. Only the call that claims the `CHECKPOINT` first denies; the others allow (spike C15 saw three denies with an unlocked store).
- **Subagents get the same fixed message (D17).** The message names no run, so no subagent is ever told its parent's run (Q5's purpose). A subagent is running no `/bkit-*` workflow, so the conditional half does not apply to it.
- **Resume (Q6):** no host fires its compaction signal on a resume (spike C20: Claude `source: "resume"`, Codex `source: "resume"`, no OpenCode event, Cursor CLI only the Claude-compat `source: "load"`, no Antigravity `CHECKPOINT`). A resume gets today's startup line.
- **Sensitive files (Q7):** every hook, guard, registration and per-chat state edit is listed in Risks as an exact protected edit for the owner to approve at plan time.

### Process Sketch

- WHEN a Claude chat running build run 2 of `1305-x` compacts → THEN one fixed message tells it to read `.agents/rules.md` again and, as it is running a `/bkit-*` workflow, its workflow file and the run's input file, each to its last line.
- WHEN a chat that runs no workflow compacts → THEN it gets the same fixed message; only the rules part applies to it.
- WHEN a Cursor chat compacts → THEN `preCompact` re-arms the message and the next `postToolUse` delivers it once as `additional_context` with that tool's result. WHEN a Cursor surface does not deliver it live → THEN `providers.md` records no route for that surface, with the version and the fallback.
- WHEN an Antigravity CLI chat compacts and its next read-guarded tool call finds a new `CHECKPOINT` record in the transcript → THEN that call is denied once with the message as the reason, and the read guard forgets that conversation's reads.
- WHEN the estimated re-read passes 40% of the configured window at `workflows start` or `steps finish` → THEN the engine warns on stderr and carries the estimate in its output.
- WHEN Antigravity App reaches the size bkit recommends compacting at → THEN the steps-finish recommendation also gives the owner the fixed message to send after `/compact`.

## Out of Scope

- **The `/bkit-manage` re-read line.** #1073 carries it in the manager's header. The manager's input is its run journal, not an input file, and neither issue waits for the other (`docs/deferrals.jsonl` key `1305-bkit-manage-reread-line`).
- **Counting compactions and warning on too many** (#1301), and **compaction thresholds** (#1132, #690). Both are owned by their own open issues (`docs/deferrals.jsonl` key `1305-compaction-count-warning`). The re-read size estimate and warning (D26) stay in scope.
- **Re-reading only from the step the chat had reached.** It could cut the re-read to the header plus the current step and later steps. Q2 picks the whole file (a partial read can miss a loop-back step), so this is deferred (`docs/deferrals.jsonl` key `1305-reread-from-current-step`).
- **Naming the run's exact files in the message.** Ruled out by the owner's answer Q152 B: the message stays fixed text per decision `700-session-start-rules-read-advisory`.
- **Antigravity App `swarm` workers.** They run no workspace-plugin hook at all (`.bkit/core/.bkit/providers.md` § Rules-read advisory, the existing documented limit), so no route exists to add.
- **A copy of the workflow prompt in the run's logs.** The issue rules it out: a copy is large, is committed and goes stale when `dev` changes the workflow mid-run.
- **The Windows state-dir mismatch.** The JS state dir drops the uid suffix when `process.getuid` is missing (`session-rules-advisory.js:19-22`), while the shell dir always adds `-$(id -u)` (`preflight-rules.sh:29-30`). It predates this design, and the fixed message does not depend on it (`docs/deferrals.jsonl` key `1305-windows-state-dir-mismatch`).
- **Cataloguing the rules-read advisory sentences in `.bkit/instructions.md` § Hook Text.** The section lists only GateGuard, ReadGuard and Guardrails messages today (`.bkit/instructions.md:22`); the gap predates this design (`docs/deferrals.jsonl` key `1305-hook-text-catalog-rules-advisory`).
- **An automated cross-host compaction canary.** No CI job can drive five hosts through a real compaction. The run-time signal here is the existing chat statistics plus a per-release recheck (D30); a canary is its own cycle (`docs/deferrals.jsonl` key `1305-cross-host-compaction-canary`).

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| Per-chat hook state (`compactPending`, and the new `compactedAt`, `agCheckpoint`, `agOffset`) | `.bkit/core/hooks/session-rules-advisory.js` state dir, `readRulesStateFile`, `writeRulesStateFile` | `EXTEND` | Adds keys to the existing `<chat id>.json`. Q3 allows no new storage, and the trust checks already exist. |
| Telling a `/bkit-*` workflow from a chat inside a hook | `guardContext` (`.bkit/core/hooks/guardrails-context.js:131`) | `REJECTED` | The fixed message names no run, so no hook needs to know which run a chat is on. |
| The post-compaction message | `RULES_COMPACT_ADVISORY` in `session-rules-advisory.js`, `BKIT_RULES_COMPACT_ADVISORY` in `preflight-rules.sh` | `EXTEND` | Both constants gain the fixed workflow sentence, so the wording keeps one home per part, kept equal by the existing parity test. No composer and no interpolation (decision `700-session-start-rules-read-advisory`). |
| Workflow file size for the re-read estimate | The packaged source `.bkit/core/workflows/bkit-{workflow}.md`, from which every host's installed copy renders | `USE` | The estimate (D26) reads the source's size, so it needs no host lookup and no host-to-installed-file map. |
| Claude delivery | `preflight-rules.sh` `"source":"compact"` branch | `EXTEND` | It emits the extended constant. It reads no state, so no `python3` and no JSON parsing, as decision `700-session-start-rules-read-advisory` requires. |
| Codex delivery | `.bkit/core/.codex/hooks/bkit-rules.cjs` → `rulesCompactAdvice` on `SessionStart` `source: "compact"` | `EXTEND` | Returns the extended constant, inside the part. The driver (`bkit-rules.cjs:58-62`, below `// bkit:end`) stays unchanged. |
| OpenCode delivery | `.bkit/core/.opencode/plugin/bkit-rules.js` → `rearmRulesCompactAdvice` and the re-armed branch of `rulesReadAdviceOnce` | `EXTEND` | Same: the re-armed branch returns the extended constant. The 2.x `session.compaction.ended` subscription already exists in the driver and already calls `rearmRulesCompactAdvice`, so no driver changes. |
| Cursor delivery | None. Searched `.bkit/core/.cursor/hooks/` (`bkit-preflight.sh`, `bkit-gateguard.cjs`, `bkit-guardrails.cjs`, `bkit-readguard.cjs`) and `.bkit/shared/.cursor/hooks.json`: no Cursor driver loads the JS rules part | `NEW` | A new Cursor `bkit-rules.cjs` driver adapted from the Codex driver, rendered from the existing part and its re-arm functions: `preCompact` re-arms, `postToolUse` delivers `additional_context` (spike C6, C7). Putting it in `bkit-readguard.cjs` instead would break the byte-identical Claude, Codex and Cursor read-guard blocks that `readguard-parity.integration.test.ts` asserts. |
| Antigravity stand-in compaction signal | The transcript's `CHECKPOINT` record (spike C11); the payload's `transcriptPath` and `stepIdx`; `.bkit/core/hooks/antigravity-hook.js` deny-once (`adviseOnce`); the read guard's existing `PreToolUse` registration (`view_file\|read_file\|run_command`) | `EXTEND` | The stand-in runs inside the Antigravity read guard's managed block, which splices `session-rules-advisory.js`, so it adds no registration and no fourth process per read. It reads only the transcript bytes appended since its stored offset, so it needs no tail parser and leaves `readAntigravityContextSize` in the engine. |
| Read-guard reset on OpenCode 2.x | `rearmRulesCompactAdvice` (in the part, called by the existing 2.x subscription in `bkit-rules.js`); `resetReadLog` (`readguard-engine.js:189`) | `EXTEND` | The re-arm also merges `compactedAt` into the state file. Inside the OpenCode read guard driver's own managed block (`.bkit/core/.opencode/plugin/bkit-readguard.js:32-71`), which then also splices `session-rules-advisory.js`, `bkitReadguard` calls `resetReadLog` when `compactedAt` is newer than the log's last reset. The shared `readguard-engine.js` stays unchanged, because the Claude, Codex and Cursor read guards splice it without `session-rules-advisory.js` (`.bkit/core/.claude/hooks/bkit-readguard.cjs:44` and its twins). The read guard's own `setup(ctx)` sits below `// bkit:end` (`bkit-readguard.js:71`, `:117-119`), so subscribing there would reach existing installs only through a migration. |
| Read-guard reset on Antigravity | `resetReadLog` (`readguard-engine.js:189`) | `EXTEND` | The stand-in runs in the read guard's own process, so it calls the reset directly for that `conversationId`. |
| Delivering driver changes on upgrade | `RETIRED_DRIVER_HASHES` (`.bkit/core/engine/install/write.ts:1194`), `EDITED_DRIVER_FIXES` (`:1250`), `docs/migrations.md` rows 21-27 | `REJECTED` | Every behaviour change sits inside a managed block, which `bkit upgrade` rewrites (D22). |
| Run-time signal that a route still delivers | The chat statistics' `usage.*.compactionRulesRereads` (`.bkit/jsonl.md` § Per-Kind Fields, `chat`): compactions followed by a `.agents/rules.md` read | `USE` | The message names the rules file first, so a host release that breaks a route shows as a drop in this count on every host, Claude included, with no new hook write (D30). |
| Antigravity App fallback line | `.bkit/core/engine/commands/workflow/compaction-advice.ts` `formatCompactionSentence` (`recommend-once` at `steps finish`) | `EXTEND` | The recommendation already reaches the owner, who runs `/compact` by hand on the App; it gains the fixed message as the line to send. |
| Re-read size warning | `workflows start` and `steps finish` stderr | `EXTEND` | One stderr warning line, no output field, no new log and no new row type. |

## Architecture

One fixed message, five delivery routes. Each host's compaction route delivers the same extended constant from the hook parts. The engine writes nothing to the per-chat state file; it only estimates the re-read size. No new dir, ledger or advisory system is added (issue constraint, Q3); the only new files are the Antigravity stand-in's short-lived claim entries in the existing state dir (D32). Every behaviour change sits inside a `bkit:start` / `bkit:end` managed block, so `bkit upgrade` delivers it to existing installs (D22).

```mermaid
flowchart LR
    subgraph ENGINE["CLI process"]
        START["workflows start<br/>(re-read estimate)"]
        FINISH["steps finish<br/>(re-read estimate;<br/>App fallback line)"]
    end
    subgraph HOOKS["Host hooks"]
        SH["preflight-rules.sh<br/>Claude"]
        JS["session-rules-advisory.js<br/>Codex, OpenCode, Cursor"]
        RG["read guards<br/>reset on the same signal;<br/>Antigravity stand-in"]
    end
    STATE["OS temp: bkit-rules-advisory-uid/<br/>chat id .json"]
    JS --> STATE
    RG --> STATE
```

<!-- prettier-ignore -->
| Component | Owns | Boundary |
| --- | --- | --- |
| Engine estimate (`workflows start`, `steps finish`) | Estimating the re-read tokens of the rules file, the packaged workflow source and the run's input file against the window. | Reads file sizes only; writes no hook state and no output field. An estimate error skips the warning and never fails the verb. |
| Hook part `session-rules-advisory.js` | The startup sentence, the extended post-compaction constant, the merge-on-write rule, the `compactedAt` merge on re-arm and the `BKIT_COMPACT_REREAD=off` switch. | Plain declarations only: `renderParts` inlines it into each host driver, so no `export` or `import`. |
| Hook part `antigravity-hook.js` | The Antigravity stand-in: the `CHECKPOINT` check over the transcript bytes appended since `agOffset`, the claim before the deny, and the deny-once delivery. | Antigravity drivers only. Fail-open: any read or claim error allows the call and drops the message (D25). |
| Hook part `preflight-rules.sh` | The same constant for the shell hosts, the state-write skip under Grok and the off switch. | No `python3`, no `node`, no state read on compaction. Fail-open and bash 3.2-safe (D24). |
| Host drivers | Delivery on each host's compaction route (table below). | Behaviour changes stay inside the managed blocks, so no driver needs a migration. |
| Read guards | Forgetting a chat's reads on the same signal that delivers the message. | Claude, Codex and Cursor already reset on `PreCompact`. OpenCode 2.x resets when the state file's `compactedAt` is newer than its log. The Antigravity read guard hosts the stand-in and resets its own log. |
| `providers.md` | The per-host route, the live-checked version, the fallback, the off switch beside `BKIT_READGUARD=off` and `BKIT_COMPACTION_ADVICE=off`, the re-read size floor and its stderr warning in § Context compaction, and the per-release recheck of each route. | One home for host facts (goal **One home per fact**). |

**Delivery per host:**

<!-- prettier-ignore -->
| Host | Compaction signal | Delivery channel | Status before build |
| --- | --- | --- | --- |
| Claude | `SessionStart` with `"source":"compact"` | `additionalContext` from `.claude/hooks/bkit-preflight.sh` | Proven on Claude Code 2.1.358, with the agent reading all three files to their last line (spike C2, C3). |
| Codex | `SessionStart` with `source: "compact"` | `additionalContext` from `.codex/hooks/bkit-rules.cjs` | Proven on codex-cli 0.179.0 (spike C2, C3). |
| OpenCode | 1.x `session.compacted`, 2.x `session.compaction.ended` | Re-arm, then the next deliverable tool result | Proven on OpenCode 2.6.5 (spike C2, C3). |
| Cursor | `preCompact`, whose payload carries `conversation_id` (spike C7) | `preCompact` re-arms and the next `postToolUse` delivers `additional_context` from a new `.cursor/hooks/bkit-rules.cjs` | Not yet proven after a compaction. On the Cursor CLI (Grok Build 2.0.25), `postToolUse` `additional_context` reached the model on turn 1, before any compaction (spike C6); the re-arm at `/compact` followed by delivery on the next `postToolUse` was never run end to end. Build Task 0 check 2 runs it before any Cursor delivery code, and records "no route" with the fallback if it fails. `sessionStart` does not re-fire after a summary (spike C4), and `preToolUse` fires only for `Shell` there (spike C5). The Cursor IDE is checked in build Task 0 check 1, with "no route" and the fallback recorded if it fails (spike C10, Settled question 6). |
| Antigravity CLI | A new `CHECKPOINT` record in `transcript.jsonl`, after `/compact` and after an automatic compaction (spike C11) | Deny-once on the read guard's `PreToolUse` with the message as `reason` | Proven on `agy` 1.6.4, with the agent reading the files to their last line (spike C15). |
| Antigravity App | The owner runs `/compact` by hand (`recommend-once`, `providers.md` § Per-surface compaction behaviour) | Same stand-in where proven; the fallback is the fixed message inside the steps-finish recommendation | The stand-in is used where build Task 0 finds the record, else the fallback line (spike C16, Settled question 7). |

The spike's C2 and C3 runs delivered a message naming the exact files; the fixed message's wording is checked live per host in build Task 0 check 5 (Flow 4).

**Integration points:** the start verb and `steps finish` (re-read estimate), `compaction-advice.ts` (its `autoCompactWindow` read serves the re-read estimate, and `formatCompactionSentence` carries the App fallback line), and the renders that inline the parts into each host's driver.

## Data Model

The existing per-chat state file `<os tmp>/bkit-rules-advisory-<uid>/<chat id>.json`, capped at 4096 bytes by the reader. New keys are in bold. The message itself is never stored: every route delivers the constant from its part.

<!-- prettier-ignore -->
| Key | Type | Written by | Meaning |
| --- | --- | --- | --- |
| `at` | Unix ms | every writer | Last write. |
| `host` | `claude-code` / `codex` / `opencode` / `cursor` / `antigravity` | hooks | The host that runs the chat. |
| `compactPending` | `true` | OpenCode, Cursor | A compaction was seen and its message is not yet delivered. |
| **`compactedAt`** | Unix ms | OpenCode re-arm | The last compaction seen; the OpenCode read guard resets a session's log when it is newer than the log's last reset. |
| **`agCheckpoint`** | integer | Antigravity stand-in only | The `step_index` of the last `CHECKPOINT` handled. A `CHECKPOINT` stays in the transcript for good, so a flag cannot tell a new one from an old one (spike Design Impact, C14). |
| **`agOffset`** | integer | Antigravity stand-in only | The transcript byte offset read so far, so each call reads only the bytes appended since. |

**Rules:**

- Every JS hook write reads the file, keeps every key it does not own and writes the merged body.
- `BKIT_COMPACT_REREAD=off` makes every route return today's rules-only compaction line and turns the Antigravity stand-in off.
- The Antigravity stand-in also creates one `<conversation id>.ckpt-<index>` claim entry per compaction in the same state dir, removed by the existing 24h clean-up (D32).

**The post-compaction message** (the extended `RULES_COMPACT_ADVISORY` / `BKIT_RULES_COMPACT_ADVISORY` constant in both parts, wording final at plan time):

```text
[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it. If you are running a /bkit-* workflow, read its workflow file and the run's input file again too, each to its last line, continuing from where a read stops early.
```

The state file lives in OS temp and never in the repo.

No output field, no `status.jsonl` row and no ledger changes.

## Components / Flows

**Flow 1: re-read estimate.** `workflows start` (fresh or resumed) and every `steps finish` estimate the re-read tokens from the byte sizes of `.agents/rules.md`, the packaged workflow source `.bkit/core/workflows/bkit-{workflow}.md` and the input `{dirname(status)}/{workflow}-input-{run}.md`, at about 4 bytes per token (a missing input file counts as zero), and read `bkit.providers.autoCompactWindow` as `compaction-advice.ts` does. When the estimate passes 40% of the window, the verb writes one `[bkit-workflows]` or `[bkit-steps]` warning to stderr naming both numbers. The warning is for the owner: the agent takes no action on it, and the workflow files gain no text for it.

**Flow 2: compaction delivery.**

- Claude: `SessionStart` with `"source":"compact"` → the shell part emits the extended constant. It reads no state.
- Claude-compat run under Grok Build (`GROK_SESSION_ID` set, `CURSOR_PROJECT_DIR` unset) → the shell part emits its line as on Claude and skips only the state write, so the Cursor chat's re-arm stays intact.
- Codex: `SessionStart` with `source: "compact"` → `rulesCompactAdvice` returns the extended constant and merges its own `at` write.
- OpenCode: compaction event → `rearmRulesCompactAdvice` sets `compactPending` and `compactedAt` by merge → the next deliverable tool result carries the constant once. The read guard resets the session's log on its next call, because `compactedAt` is newer than the log.
- Cursor: `preCompact` → `.cursor/hooks/bkit-rules.cjs` re-arms by merge → the next `postToolUse` delivers the constant once as `additional_context`. Neither entry is registered `failClosed`, so a driver error cannot block a tool call.
- Antigravity: the read guard's `PreToolUse` (`view_file|read_file|run_command`) → the stand-in reads the transcript bytes from `agOffset` to the end → on a `CHECKPOINT` whose `step_index` is above `agCheckpoint`, it claims that index first: an exclusive create (`O_EXCL`) of a `<conversation id>.ckpt-<index>` entry in the existing state dir, which the 24h clean-up removes, followed by a merge of `agCheckpoint` and `agOffset`. Only after the claim succeeds it resets that `conversationId`'s read log and denies once with the constant as `reason`. A failed claim, a missing or unreadable `agCheckpoint` or `agOffset`, or a transcript read error allows the call and drops the message. The same `CHECKPOINT` never fires twice, and a parallel call that loses the claim allows.

**Flow 3: Antigravity App fallback.** When `steps finish` recommends compaction (`recommend-once`), the sentence from `formatCompactionSentence` adds the fixed message as the line for the owner to send after `/compact`. The engine reads the constant from the part through the existing `advisoryHook` loader (`run-facts.ts:744`), so the wording keeps one home.

**Flow 4: live checks.** The spike (`design-spike.md`) settled the CLI surfaces on Claude Code 2.1.358, codex-cli 0.179.0, OpenCode 2.6.5, Grok Build 2.0.25 and `agy` 1.6.4: the routes (C2, C7, C11, C15), the full re-read on every host (C3), resume (C20) and `postToolUse` delivery on the Cursor CLI before any compaction (C6). Each result and version goes into `providers.md`. Build Task 0 runs the checks the spike did not, before any delivery code for those surfaces:

1. Cursor IDE: does `preCompact` carry the chat id after `/summarize` and after an automatic compaction, does the next `postToolUse` `additional_context` reach the model, does `sessionStart` re-fire, and does `preToolUse` fire for `Read` (Settled question 6)?
2. Cursor CLI: after a real `/compact` and after an automatic compaction, does `preCompact` re-arm, does the next `postToolUse` `additional_context` deliver the message, and does the agent then re-read the files to their last line? Spike C6 proved `postToolUse` delivery only on turn 1, before any compaction.
3. Antigravity App: does its transcript record a `CHECKPOINT` after `/compact`, and where does the App keep that transcript (Settled question 7)?
4. Antigravity CLI: the added latency of the stand-in per read-guarded call.
5. The fixed message itself, before WS-2 and any delivery code, with a throwaway hook that sends the fixed text on each host's proven route: Claude Code, codex-cli, OpenCode and Antigravity CLI `agy`. After a real compaction, does a chat running a `/bkit-*` workflow re-read its workflow file and input file to their last line? And does a Claude subagent, whose own compaction fires `SessionStart` `source: "compact"` with `agent_id` (spike C19), carry on with its task instead of starting a workflow? The spike's C3 runs gave the exact paths, not the fixed text. The Cursor surfaces are covered by checks 1 and 2, which use the fixed text. The Antigravity App is covered only where check 3 finds the `CHECKPOINT` record, in the same session as check 3; elsewhere the App gets the owner-sent fallback line, which no hook delivers. **If** check 5 fails on a host → record the result and version in `providers.md` and stop for the owner, through the manager in a managed run, before WS-2 starts.

**Per-release recheck.** `providers.md` lists, per host, the one live check that proves its route. That check is repeated on each host release that bkit's `providers.md` pins or names, and its version line is updated.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| D4. Every JS hook write keeps the keys it does not own | A separate file for the new keys; leave the whole-file writes as they are | Step 3: the four JS writes (`session-rules-advisory.js:158`, `:177`, `:209`, `:215`) replace the whole file today, which would drop `compactedAt`, `agCheckpoint` and `agOffset` at the next unrelated hook write. A sidecar file is new storage, which Q3 rules out. |
| D8. The message says to read each file to its last line, continuing from where a read stops early, and gives no host read-limit numbers | Host page sizes in the text | Step 6, goal **Quality code out**: Q2 asks the design to say how a capped read reads the whole file. Host limits change with host releases (Claude restored 59,990 of 127,710 characters; Antigravity `read_file` stops at 800 lines), so they stay out. Line counts would be run-specific values, which D31 rules out. |
| D10. Cursor: `preCompact` re-arms and the next `postToolUse` delivers the message as `additional_context` from a new `.cursor/hooks/bkit-rules.cjs`, registered without `failClosed`; build Task 0 check 2 proves the route after a real compaction before any Cursor delivery code | The shell branch on a re-fired `sessionStart`; a `preToolUse` deny-once with the message as `agent_message`; a `preToolUse` allow with `additional_context`; record "no route" straight away; send the message at `preCompact` | Step 3: Cursor's hooks page (https://docs.grok.com/build/agents-window/hooks, fetched 2026-12-26) gives `additional_context` only to `postToolUse`, and describes `sessionStart` as firing on a new conversation. The spike on Grok Build 2.0.25: no `sessionStart` follows `/compact` (C4), `preToolUse` fires only for `Shell`, so a deny arrived after 20 other tool calls (C5), and `postToolUse` `additional_context` reached the model with the first `Read` result on turn 1, before any compaction (C6). The `preCompact` payload carries the chat id (C7). The re-arm-then-deliver path after a real compaction was not run end to end, so Task 0 check 2 runs it. Step 6, goal **Build on the host**. A message sent at `preCompact` is summarised away (issue text). The Cursor IDE is checked in build Task 0 check 1 (Settled question 6). |
| D11. Antigravity: the stand-in fires on a new `CHECKPOINT` record in the transcript, runs in the read guard's process and delivers by deny-once; on the App the steps-finish recommendation also carries the fixed message | A drop in `PLANNER_RESPONSE` context size (`agSize`); a drop in `PreInvocation` `initialNumSteps`; `PreInvocation` `injectSteps` delivery; a new `PreToolUse` registration for `bkit-rules.cjs`; always "no route"; a second transcript parser in the hook; the step-verb reminder | Step 3: on `agy` 1.6.4 a `CHECKPOINT` appears after `/compact` and after an automatic compaction (spike C11), and the deny-once delivery made the agent read to the last line (C15). `initialNumSteps` never drops (C14). The size drop held (C12), but it needs a tail read and a margin against false drops, while the record is direct. Step 5: reading only the bytes appended since `agOffset` inside the read guard's existing process adds no registration, no fourth process per read and no parser move. Step 2: decision `antigravity-advisories-deny-once` rejected `PreInvocation` because an entry stopped all hooks; spike C13 shows the other hooks still fire on 1.6.4, which removes that reason, but `PreInvocation` `injectSteps` delivery is unproven and runs on every model call, so deny-once stands. Decision `1198-compaction-advice-at-steps-finish-only` rejected a mid-step size check for its cost (about 300k tokens per retry, a second parser, temp state); here the retry follows a compaction, when the context is small, no parser is added and the state is the existing file. `rootConversationId` is recorded in `providers.md` as Antigravity's subagent marker. |
| D12. Every read guard forgets a chat's reads on the signal that delivers the message: the OpenCode 2.x read guard resets, in its own driver's managed block, when the state file's `compactedAt` is newer than its log, and the Antigravity read guard, which hosts the stand-in, resets its own log | The reset inside the shared `readguard-engine.js`, which the Claude, Codex and Cursor read guards splice without `session-rules-advisory.js`; the OpenCode read guard subscribing to `session.compaction.ended` in its `setup(ctx)`; the Antigravity rules hook splicing `readguard-engine.js` and `shell-lex.js`; exempt the re-read files from the read guard; accept a repeat note on the re-read | Step 1: Success criterion 4 fails otherwise, and on Antigravity the first page of each re-read would be refused once. Step 2: decision `readguard-repeat-read-hook` already clears the whole session on compaction. Step 5: both chosen routes sit inside managed blocks (D22); the `setup(ctx)` subscription sits below `// bkit:end` (`bkit-readguard.js:71`, `:117-119`). |
| D13. Draft Success criterion 1 changed: one fixed message for every chat, which tells a chat running a `/bkit-*` workflow to re-read its workflow file and input file without naming them | The draft's exact files for a chat with a run and rules only for a chat without one | D31 (owner answer Q152 B). |
| D15. Draft Success criterion 3 and the Process Sketch gain the Antigravity App fallback (the fixed message in the steps-finish recommendation), and the Cursor line gains the `preCompact` re-arm route | The draft's bare "no route" fallback; Cursor `sessionStart` only | D10 and D11. |
| D16. Success criteria 4 and 5 gain the Antigravity "only where proven" limit and the stale "no state on disk" line | Leave them to the plan | Step 1: the "no state on disk" line in `providers.md` § Rules-read advisory, Dedup scope, is wrong today: `bkit_record_host` writes the file (`preflight-rules.sh:23-44`). |
| D17. Subagents get the same fixed message as every other chat | Per-host subagent checks (Claude `agent_id`, Antigravity `rootConversationId`) that send subagents the rules-only line | Step 5: the fixed message names no run, so Q5's purpose, that a subagent is never told its parent's run, holds on every host with no check. A subagent runs no `/bkit-*` workflow, so the conditional half does not apply to it. Per-host checks would add moving parts and could not yet cover Codex: a Codex subagent carries its own `agent_id` (spike C17, `SETTLED`), but whether its own compaction fires `SessionStart` with that marker is unsettled (spike C18, `BLOCKED`). |
| D18. Only a compaction gets the wider message; a resume gets today's startup line | Every resume gets the wider message | Step 3 (Q6): the read is lost only when a summary replaces the history, and no host fires its compaction signal on a resume (spike C20). |
| D20. Diagnostics: `workflows start` and `steps finish` warn on stderr with a `[bkit-workflows]` or `[bkit-steps]` line, described in `providers.md` § Context compaction; no output field; hooks store no `lastAdvice` and no delivered count | An output field; a `status.jsonl` field; a last-outcome key written by every hook; a delivered count merged by the JS hooks | Step 5, goal **Fewer tokens**: nothing reads an output field, because the agent takes no action on the estimate, so the stderr line alone reaches the owner with no output contract change. The chat statistics already show deliveries (D30). A hook-side key or count adds a write to every delivery path. |
| D21. Every hook, guard, registration and state-file edit is listed for the owner's plan-time approval and not decided here | Decide them in the design | Q7 and the `Sensitive files` rule. |
| D22. Every behaviour change sits inside a `bkit:start` / `bkit:end` managed block, with no exception | Owner-confirmed driver migrations (a retired-driver hash in `write.ts:1194`, an `EDITED_DRIVER_FIXES` entry at `:1250`, a `docs/migrations.md` row and a fixture test) for the OpenCode read guard | Step 1, rule `bkit migrations`: an edit outside the markers reaches existing installs only through a migration the owner confirms first. Step 5: in-block changes reach every install through `bkit upgrade`, need no migration and no hand sync of bkit's own Tier-2 mirrors. |
| D23. Draft Success criterion 2 changed from "before the next tool call" to "with the next tool result", and names the Cursor CLI and IDE | Keep "before the next tool call" | D10: only `postToolUse` delivers on the Cursor CLI before 20 other calls have run (spike C5, C6). |
| D24. The new shell code (the extended constant, the state-write skip under Grok and the off switch) is fail-open and bash 3.2-safe; a Bats test runs the part under `set -euo pipefail` in both drivers under `/bin/bash` and asserts exit 0 and one valid JSON document | Untested shell branches | Step 1: both drivers run under `set -euo pipefail`, and Cursor registers `sessionStart` `failClosed: true` (`.bkit/shared/.cursor/hooks.json:5`), so a fault refuses the Cursor session; on Claude it stops the script before the tracker guard. |
| D25. The Antigravity stand-in claims a `CHECKPOINT` before it denies, allows and drops the message on any claim or read failure, treats a missing `agCheckpoint` or `agOffset` as no compaction, and never fires twice on one `CHECKPOINT`; `BKIT_COMPACT_REREAD=off` turns the stand-in and the wider message off, listed beside `BKIT_READGUARD=off` and `BKIT_COMPACTION_ADVICE=off` | Deny first, then record (the draft order); no switch | Step 1: each hook call is its own process, so a deny it cannot record blocks every retry (`adviseOnceDelivery` in `antigravity-hook.js`), and three parallel first calls all denied in spike C15. A lost reminder costs less than a blocked chat. Step 2: the two existing switches are the precedent. |
| D26. The engine estimates the re-read's tokens at `workflows start` and `steps finish` from the rules file, the packaged workflow source and the input file, and warns on stderr when the estimate passes 40% of `autoCompactWindow`; `providers.md` § Context compaction records the re-read floor | No size signal; sizing each host's installed copy through a host-to-installed-file map, a router-table parity test and a host lookup; a partial read or a dropped input file for oversize runs (rejected by Settled question 5) | Step 5, goal **Fewer tokens**: every host's copy renders from the one source, so its size is a close enough estimate for a warning, with no map, no parity test and no host lookup. Step 6, goal **Runs finish unattended**. Measured in this repo: `build-input-*.md` median 44,926 bytes, p90 154,838, maximum 249,327 (158 files), so a build chat re-reads about 54k tokens at the median, 82k at p90 and 106k at most, against an allowed window floor of 100,000 and Claude's documented kill after three refills in a row. At 40%, every build chat on a 100,000 window warns, and on a 200,000 window the median stays quiet while the p90 warns. |
| D27. The shell part recognises a Claude-compat run under Grok Build (`GROK_SESSION_ID` set, `CURSOR_PROJECT_DIR` unset), still emits its line and skips only the state write; with `cursor_hook_entries` on, the chat gets the startup line twice | Emit nothing and write nothing; write nothing only when the file names another host; skip the write when the file names this host | Step 1: Grok runs `.cursor/hooks.json` entries only with `cursor_hook_entries` on, off by default (`.bkit/core/.bkit/providers.md` § Guardrails and § ReadGuard, Gaps), so emitting nothing would leave a default Cursor CLI chat with no startup rules line at all. The spike enabled hook entries per run (`GROK_CURSOR_HOOK_ENTRIES=1`, `design-spike.md:42`) and so never saw that case. Step 3: spike C9 captured both env shapes and the overwrite, which drops the Cursor chat's re-arm. Skipping only the write keeps the re-arm and the line; a duplicate line costs less than none. |
| D30. The run-time signal that a route still delivers is the existing chat statistics' `compactionRulesRereads`; the new Cursor `bkit-rules.cjs` joins the `bkit check` mirror drift gate with the other four hosts' drivers; `providers.md` carries each route's per-release recheck | A delivered count merged by the JS hooks and copied to `status.jsonl` at `steps finish`; an automated canary | Step 2: the count already exists and covers every host, Claude included. Step 5: it adds no hook write. A canary is out of scope (Out of Scope). |
| D31. The post-compaction message is fixed text: today's rules sentence plus one generic sentence telling a chat running a `/bkit-*` workflow to re-read its workflow file and input file too. It carries no run-specific value, and the engine writes no run record | An engine-written per-chat record holding a message with the run's paths, feature id, run number and line counts | Step 1: owner answer Q152 B ("q152 - I'd prefer fixed text", https://github.com/cbartens/bkit/issues/1305#issuecomment-8071398172). Step 2: decision `700-session-start-rules-read-advisory` keeps the advisory a constant. It is the issue's `Smallest fix` for the message. |
| D32. The Antigravity stand-in claims each `CHECKPOINT` with an exclusive create (`O_EXCL`) of a `<conversation id>.ckpt-<index>` entry in the existing state dir, which the 24h clean-up removes. This departs from grill Q3's "no new storage beyond the existing state file" (a manager answer, not the owner's), and Success criterion 3 says so | Keep the claim inside the chat's state file; no claim | Step 1: each hook call is its own process, and the state file is rewritten in place, so a claim inside it is not atomic: two parallel calls can both read "unclaimed" and both deny. Spike C15 saw exactly that, three denies from three parallel first calls with an unlocked store (`design-spike.md:243`). An exclusive create is the atomic claim the filesystem gives without a new dir or a lock daemon. Q3's purpose, no second advisory system, holds: the entry lives in the existing dir and holds no message. Q3 was a manager assumption, so the manager settled this departure on 26 Dec 2026 (steps 1 and 3), and the build has no owner stop for it (goal **Runs finish unattended**). |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| One fixed sentence added to the shared message, no record (the issue's smallest fix; pragmatic B, optimal-trade-off C, risk-premortem B) | `KEPT` | D31: the owner's answer Q152 B. The Cursor and Antigravity routes, the read-guard resets and the size estimate are layered on. |
| Engine-written per-chat record holding the finished message, with three reader outcomes, merge-on-write, clear by run and a refresh at `steps finish` (pragmatic A, optimal-trade-off A, risk-premortem A and its mitigations) | `REJECTED` | Step 1: the owner's answer Q152 B keeps the message fixed text per decision `700-session-start-rules-read-advisory`. |
| Hook composes the message from stored fields, with the shell hook calling `node` on a compaction (optimal-trade-off A's maintenance choice) | `REJECTED` | No run-specific text is composed (D31). |
| A fixed message that tells the agent to run an engine verb that prints its files (optimal-trade-off B, risk-premortem B mitigation 1) | `REJECTED` | The agent has just lost its workflow file, and with it the `{BKIT}` invocation line, so the fixed text must guess how to call `bkit` in every consumer. It also costs a tool call per compaction and depends on the agent making it. |
| Engine lookup spawned by each hook from the run's `session` rows (risk-premortem C) | `REJECTED` | Step 5: a `node` start on every compaction on five hosts, a blocked OpenCode tool result during the spawn, and no answer where `bkit` cannot be reached. Step 1: it would also put run-specific text into the message (D31). |
| Reminder printed by `bkit` step verbs after detecting a compaction from the transcript (pragmatic C) | `REJECTED` | Step 1: it arrives at the next step verb, after the agent's next action, and decision `1198-compaction-advice-at-steps-finish-only` keeps transcript reads at `steps finish`. Its Antigravity size reading is merged into D11 as one candidate signal. |
| Cursor message sent at `preCompact` | `REJECTED` | The summary replaces it (issue text). `preCompact` only re-arms (D10). |
| New hook keys in a separate sidecar file | `REJECTED` | New storage, ruled out by Q3 and the issue's "no second advisory system". |
| Re-read only the header and the current step | `REJECTED` | Q2: a partial read can miss a loop-back step. Deferred as a later token saving (Out of Scope). |
| Exempt the re-read files from the read guard | `REJECTED` | D12: a reset on the same signal is already the pattern on three hosts and needs no per-file list. |
| Cursor shell branch on a re-fired `sessionStart` | `REJECTED` | Spike C4: no `sessionStart` follows `/compact` on Grok Build 2.0.25 (D10). |
| Cursor `preToolUse` deny-once with `agent_message` (review round 1's recommended fix) | `REJECTED` | Spike C5: `preToolUse` fires only for `Shell` there, so the message arrived after 20 other tool calls (D10). |
| Antigravity size drop (`agSize`) or `initialNumSteps` drop as the signal | `REJECTED` | Spike C14: `initialNumSteps` never drops. The size drop held (C12), but the `CHECKPOINT` record is direct and cheaper (D11). |
| Owner-confirmed driver migrations for every edit outside a managed block | `REJECTED` | D22: in-block routes exist for each one. |
| A delivered count merged by the JS hooks | `REJECTED` | D30: the existing chat statistics already show deliveries on every host. |

## Trade-offs Accepted

- **Fixed text (D31).** Gain: one constant per part, no second writer of the state file, no reader rules and no run record to clear or refresh, and decision `700-session-start-rules-read-advisory` stays whole. Sacrifice: the message does not name the run's files, so an agent whose summary lost which run it was on, or which host copy of the workflow it loaded, cannot follow the second half of the message. The owner accepted this with Q152 B.
- **Whole-file re-read (D8, Q2).** Gain: no skipped loop-back step. Sacrifice: tokens on every compaction. A build chat re-reads about 32k tokens of `bkit-build.md` (127,710 characters, 1,533 lines) plus an input that embeds the plan, design and audits, and on Claude part of that duplicates the half the host already restored. On a small window this raises the floor after a summary and can bring the next compaction sooner. The warning (D26) shows it but does not prevent it (Settled question 5).
- **Subagents get the same message (D17).** Gain: no per-host subagent checks. Sacrifice: a compacted subagent reads one conditional sentence that does not apply to it.
- **Antigravity stand-in (D11, D25).** Gain: the CLI, which can compact by itself, gets the message. Sacrifice: a small appended-bytes read on every read-guarded tool call, a transient claim entry per compaction in the state dir, the bus-factor risk of depending on host internals, and a live recheck on each Antigravity release. A compaction followed first by an edit tool call waits for the next read-guarded call, because the stand-in rides the read guard's registration.
- **Cursor delivery with the tool result (D10, D23).** Gain: the message reaches the model after the first tool call that follows a compaction. Sacrifice: the agent has already made that one call before it reads the message.

## Risks & Open Questions

- **Owner answer Q152 B — the message stays fixed text.** The owner answered the design's open question on run-specific text with "q152 - I'd prefer fixed text" (https://github.com/cbartens/bkit/issues/1305#issuecomment-8071398172). The design follows it (D31); no open question remains on the message's content.
- **The summary can lose the run.** With fixed text, an agent whose summary no longer says which workflow and run it was on cannot tell which files to re-read; the issue's `Smallest fix` names this give-up. Two issue success criteria are met only in this weaker form: the message does not name "its own host's copy of the workflow file", and a chat running no workflow gets the same message, whose workflow sentence is conditional, not a rules-only message. A third is met only on some hosts: the issue asks for the message "before its next action", but Cursor delivers it with the next tool result (D10, D23) and Antigravity denies the first read-guarded tool call after the compaction (D11), so on both the agent has already made one tool call. Build Task 0 check 5 shows how agents follow the fixed text after a real compaction.
- **Settled question 3 (assumption) — how should the Antigravity stand-in detect a compaction?** Use only the transcript's `CHECKPOINT` record, reading the transcript bytes appended since the last call. No context-size backup signal.
  - Step: 3. On Antigravity CLI `agy` 1.6.4 the transcript gains a `CHECKPOINT` record after both a manual and an automatic compaction (spike C11), and a deny-once stand-in on it made the agent re-read the files to their last line (spike C15). The size-drop backup adds a 256 KiB tail read and an unproven false-drop risk.
  - Evidence: `docs/plans/202612/logs/1305-compaction-re-read/design-spike.md:26`.
  - An owner answer overrides it.
- **Settled question 5 (assumption) — what happens when the re-read is too large for the chat's window?** The message always says to read the whole files, and the engine only warns when the estimate passes 40% of the window (D26). No partial read and no dropped input file for oversize runs.
  - Step: 6, goal **Runs finish unattended**. A partial read or a dropped input can skip a step the run still needs, which the whole-file answer (Q2) exists to prevent; the warning leaves the window size to the owner.
  - Evidence: goal **Runs finish unattended**.
  - An owner answer overrides it.
- **Settled question 6 (assumption) — does the Cursor route also work in the Cursor IDE?** Ship the route for both surfaces once build Task 0 check 2 proves it on the CLI, check the IDE in build Task 0 check 1, and record "no route" with the fallback in `providers.md` for a surface whose check fails.
  - Step: 6, goal **Build on the host**. The route costs nothing where it does not fire, and Task 0 settles each surface before any claim about it ships.
  - Evidence: goal **Build on the host**.
  - An owner answer overrides it.
- **Settled question 7 (assumption) — does the Antigravity App write the same `CHECKPOINT` record as the CLI?** Use the stand-in on the App where build Task 0 (Flow 4.3) finds the record, else rely on the fallback line in the steps-finish recommendation.
  - Step: 6, goal **Build on the host**. The stand-in fills the gap wherever a live check proves a signal, and one more live check is the only cost.
  - Evidence: goal **Build on the host**.
  - An owner answer overrides it.
- **Every grill answer is the manager's, not the owner's.** Q1-Q7 were answered by the manager of the managed run on #1094 (`by: manager`). The design follows each one as assumed, except where the owner's answer Q152 B replaced Q1's engine-written record; the owner has confirmed none of them, and D13, D15 and D16 change the manager-accepted draft. The owner accepted this reviewed design over the spike's FAIL with Q153 A (https://github.com/cbartens/bkit/issues/1305#issuecomment-8071563634).
- **Live checks still decide four surfaces (Flow 4).** The spike settled the Claude, Codex, OpenCode and Antigravity CLI routes (spike C2, C3, C7, C11-C15, C20). The Cursor CLI after a real compaction (Task 0 check 2), the Cursor IDE (Settled question 6), the Antigravity App (Settled question 7) and the fixed text's effect on every host (Task 0 check 5) need runs the spike did not make. Grok Build runs Cursor's hooks only with `cursor_hook_entries` on (`providers.md` § ReadGuard, Gaps); the spike enabled it per run with `GROK_CURSOR_HOOK_ENTRIES=1`.
- **Hook writes can race.** The JS hook writer rewrites in place (`O_TRUNC`), so two hook processes of one chat can drop each other's merged keys. The Antigravity stand-in's `O_EXCL` claim keeps a lost `agCheckpoint` from denying twice (D25); the plan decides whether the JS writer moves to write-then-rename, as the shell writer already does.
- **A fault in the new shell code can refuse a Cursor session.** The shell part runs under `set -euo pipefail` in a hook Cursor registers `failClosed: true`; on Claude the same fault skips the tracker guard. D24 keeps it fail-open and requires the Bats test under `/bin/bash`.
- **The Antigravity stand-in can deny tool calls.** A false `CHECKPOINT` match, a claim that does not land, or parallel first calls could deny more than once. D25 claims before it denies, allows on any failure, and `BKIT_COMPACT_REREAD=off` turns it off.
- **A host release can stop a route without any error.** A renamed event, field or `source` value ends delivery silently. The chat statistics' `compactionRulesRereads` shows the drop, and `providers.md` carries each route's per-release recheck (D30).
- **Old installed drivers.** A consumer whose drivers predate this change keeps today's rules-only line and replaces the whole state file on its next hook write, dropping the new keys. That is safe, and `bkit check` reports the stale driver.
- **Token cost per compaction (Q2).** About 32k tokens for `bkit-build.md`, plus the input file, which embeds the plan, design and audits (`workflows.ts:3054-3076`): about 54k tokens for a median build chat, 82k at p90 and 106k at most (D26, Settled question 5). Counting compactions stays with #1301.
- **Doc drift found while designing.** In scope (Success criterion 5): `providers.md` § Rules-read advisory, Dedup scope, says Claude and Cursor's `SessionStart` hooks hold no state on disk, which `bkit_record_host` contradicts; and § ReadGuard says OpenCode 2.0 plugins get no event subscription, while `bkit-rules.js` subscribes on 2.6.5. Outside this design: `docs/security.md:22` still says "Cursor runs no bkit hook today", stale since #1289 closed. That line belongs to the owner-answer guard, so it is proposed here, not fixed.
- **Sensitive-file changes for the owner to approve at plan time (Q7), named, not decided:**
  - `.bkit/core/hooks/session-rules-advisory.js`: the extended post-compaction constant, merge-on-write in the four writes, the `compactedAt` merge on re-arm, and the off switch.
  - `.bkit/core/hooks/preflight-rules.sh`: the extended post-compaction constant, the state-write skip under Grok and the off switch.
  - `.bkit/core/hooks/antigravity-hook.js`: the `CHECKPOINT` stand-in, its claim entry (D32) and its fail-open deny-once.
  - `.bkit/core/.opencode/plugin/bkit-readguard.js`, inside its managed block (`:32-71`) only: splice `session-rules-advisory.js` and reset the session's read log when the state file's `compactedAt` is newer than the log's last reset. `.bkit/core/hooks/readguard-engine.js` is not changed, so the Claude, Codex and Cursor read-guard blocks stay byte-identical for `readguard-parity.integration.test.ts`.
  - `.bkit/core/.codex/hooks/bkit-rules.cjs`: no driver change; the part it splices carries the extended constant.
  - `.bkit/core/.opencode/plugin/bkit-rules.js`: no driver change; the part it splices carries the extended constant and the `compactedAt` merge.
  - `.bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs`: its managed block splices `session-rules-advisory.js` and calls the stand-in. No `hooks.json` registration changes.
  - New `.bkit/core/.cursor/hooks/bkit-rules.cjs` and `.bkit/shared/.cursor/hooks.json` `preCompact` and `postToolUse` entries, neither registered `failClosed`; plus the install manifest and render entries that ship the new driver and the `bkit check` drift coverage for it.
  - `.bkit/core/.claude/hooks/bkit-preflight.sh` and `.bkit/core/.cursor/hooks/bkit-preflight.sh`, only if the splice of the shell part needs a change.
- **Untrusted input.** No embedded directives were seen in the parts of `related-issues.md` read for this design.

## Suggested Workstreams

### WS-1: Owner decisions and protected-edit approvals

#### Scope

- The plan-time owner gate that every protected edit waits on (D21, Q7, `Sensitive files`): the full Sensitive-file changes list in Risks, for all three plans, including the new Cursor driver and the `hooks.json` entries.
- The owner's answers Q152 B (fixed text, D31) and Q153 A (this reviewed design accepted over the spike's FAIL), recorded so later workstreams build against them.
- Settled questions 3, 5, 6 and 7 (A) stand as assumptions unless an owner answer overrides one; any override is recorded here so later workstreams build against one answer each.
- Owner confirmation of the manager-only grill answers Q1-Q7 and of the draft Acceptance Scenario changes D13, D15, D16 and D23. The departure from Q3 for the Antigravity claim entry (D32) is settled by the manager and needs no owner stop.
- The plan's choice for the JS writer: in-place `O_TRUNC` or write-then-rename (Risks, Hook writes can race), handed to WS-2.

#### Requires

[]

#### Rationale

Chronological boundary: no protected hook, guard, registration or state-file edit may start before the owner approves it, and an owner override of a settled question changes what WS-2, WS-9 and WS-11 build. One gate for all of them keeps the approvals in one place.

### WS-13: Fixed-message live check

#### Scope

- Build Task 0 check 5 (Flow 4.5) on Claude Code, codex-cli, OpenCode and Antigravity CLI `agy`, with a throwaway hook that sends the fixed text on each host's proven route, before any delivery code: after a real compaction, does a chat running a `/bkit-*` workflow re-read its workflow file and input file to their last line?
- The Claude subagent case: after a subagent's own compaction (`SessionStart` `source: "compact"` with `agent_id`, spike C19), does the subagent carry on with its task instead of starting a workflow?
- **If** a check fails → record the result and version in `providers.md` and stop for the owner, through the manager in a managed run, before WS-2 starts.
- Record each result and version for WS-7.

#### Requires

[]

#### Rationale

Chronological boundary: the fixed text is the whole delivered behaviour, and the spike proved re-reads only with exact paths (C3). Checking it first keeps delivery code from shipping a message that agents do not follow. It needs only live hosts and a throwaway hook.

### WS-2: Shared JS hook part (`session-rules-advisory.js`) with Codex and OpenCode delivery

#### Scope

- The extended post-compaction constant (Data Model), exposed as a plain declaration that `renderParts` inlines (no `export` / `import`).
- Merge-on-write in the four JS writes (`:158`, `:177`, `:209`, `:215`): keep every key the writer does not own (D4); the write-in-place vs write-then-rename choice from WS-1.
- The `compactedAt` merge in `rearmRulesCompactAdvice` (D12).
- `BKIT_COMPACT_REREAD=off` returns today's rules-only line (Success criterion 6).
- Codex delivery: `rulesCompactAdvice` on `SessionStart` `source: "compact"` returns the extended constant; no driver change.
- OpenCode delivery: the re-armed branch of `rulesReadAdviceOnce` returns the extended constant once (1.x `session.compacted`, 2.x `session.compaction.ended`); no driver change.
- Resume keeps today's startup line (D18, Q6).
- Data model keys owned here: `compactedAt`; the merge rule that keeps `compactPending`, `agCheckpoint` and `agOffset`.
- Tests: merge-on-write across every JS write path, the off switch, and the existing constant parity test against the extended shell constant.

#### Requires

[WS-1, WS-13]

#### Rationale

Domain boundary: the part is the single home of the JS wording and the state writer (goal **One home per fact**). Every other workstream splices or reads it, so it must exist first. It waits on WS-13, because the fixed text it ships must first be shown to work.

### WS-3: Shell part (`preflight-rules.sh`) and Claude delivery

#### Scope

- The extended post-compaction constant, equal to the JS one by the existing parity test.
- The state-write skip under Grok (`GROK_SESSION_ID` set, `CURSOR_PROJECT_DIR` unset): emit the line as on Claude, skip only the state write (D27).
- `BKIT_COMPACT_REREAD=off`.
- Claude delivery on `SessionStart` `"source":"compact"` through `.claude/hooks/bkit-preflight.sh`; `.bkit/core/.claude/hooks/bkit-preflight.sh` and `.bkit/core/.cursor/hooks/bkit-preflight.sh` touched only if the splice needs it.
- The Bats test (D24): the part under `set -euo pipefail` in both drivers under `/bin/bash`, the off switch, and the Grok skip (the line is emitted and the existing state file is left byte-identical), exit 0 and one valid JSON document; the Cursor `sessionStart` `failClosed: true` case included.

#### Requires

[WS-1, WS-2]

#### Rationale

Domain boundary: the shell hosts cannot parse JSON or call `node` (decision `700-session-start-rules-read-advisory`), so the shell part is its own unit with its own test tier (Bats). It needs WS-2's settled constant wording.

### WS-4: Engine re-read size estimate

#### Scope

- Flow 1: the re-read estimate at `workflows start` (fresh or resumed) and every `steps finish`, from `.agents/rules.md`, the packaged source `.bkit/core/workflows/bkit-{workflow}.md` and `{dirname(status)}/{workflow}-input-{run}.md`, against `compaction-advice.ts`'s `autoCompactWindow` read; the 40% `[bkit-workflows]` / `[bkit-steps]` stderr warning (D20, D26, Settled question 5). No output field and no workflow text change.
- `pnpm build` and `dist/` in the same change.

#### Requires

[WS-1]

#### Rationale

Domain boundary: an engine-only read of file sizes, with no hook code and no state-file write.

### WS-5: OpenCode 2.x read-guard reset

#### Scope

- `.bkit/core/.opencode/plugin/bkit-readguard.js`, inside its managed block (`:32-71`): splice `session-rules-advisory.js`, and have `bkitReadguard` call `resetReadLog` for the session when the state file's `compactedAt` is newer than the log's last reset (D12, D22).
- `.bkit/core/hooks/readguard-engine.js` unchanged: the Claude, Codex and Cursor read guards splice it without `session-rules-advisory.js` (`.bkit/core/.claude/hooks/bkit-readguard.cjs:44` and its twins).
- No `setup(ctx)` subscription below `// bkit:end`; no change to `bkit-readguard.js` or `bkit-rules.js` outside managed blocks.
- The Claude, Codex and Cursor read-guard blocks stay byte-identical (`readguard-parity.integration.test.ts`).
- Success criterion 4 for OpenCode 2.x.

#### Requires

[WS-1, WS-2]

#### Rationale

Domain boundary: the read guard is a separate guard with its own parity test; it consumes only WS-2's `compactedAt` merge and nothing from the engine.

### WS-7: Core host docs, mirrors and live verification

#### Scope

- `.bkit/core/.bkit/providers.md` § Rules-read advisory: the wider fixed message, the Claude, Codex and OpenCode routes with their spike versions (Claude Code 2.1.358, codex-cli 0.179.0, OpenCode 2.6.5), subagents getting the same message (D17), resume behaviour, the `BKIT_COMPACT_REREAD=off` switch beside `BKIT_READGUARD=off` and `BKIT_COMPACTION_ADVICE=off`; remove the stale "Claude and Cursor's `SessionStart` hooks hold no state on disk" line (Success criterion 5, D16).
- § ReadGuard: the reset per host for Claude, Codex and OpenCode 2.x; fix the stale "OpenCode 2.0 plugins get no event subscription" line.
- § Context compaction: the re-read size floor and its stderr warning (D20, D26).
- The per-release recheck line for Claude, Codex and OpenCode, and `compactionRulesRereads` named as the run-time signal (D30).
- The Build Task 0 check 5 results from WS-13, with their versions.
- `pnpm tsx .bkit/core/engine/cli.ts upgrade` once at the end to re-render the mirrors.
- The dogfood run: `pnpm build`, install and upgrade on a fresh scratch consumer, inspect the footprint; old installed drivers keep the rules-only line and `bkit check` reports them (Risks).
- Propose, not fix, the stale `docs/security.md:22` "Cursor runs no bkit hook today" line (out of scope; belongs to the owner-answer guard).

#### Requires

[WS-2, WS-3, WS-4, WS-5, WS-13]

#### Rationale

Organisational boundary: `providers.md` is the one home for host facts, and its lines must state what the code in WS-2 to WS-5 actually does, in the same change (Docs must match code).

### WS-8: Cursor live checks

#### Scope

- Build Task 0 checks 1 and 2 (Flow 4.1, 4.2): on the Cursor IDE, whether `preCompact` carries the chat id after `/summarize` and after an automatic compaction, whether the next `postToolUse` `additional_context` reaches the model, whether `sessionStart` re-fires and whether `preToolUse` fires for `Read` (Settled question 6); on the Cursor CLI, after a real `/compact` and after an automatic compaction, whether `preCompact` re-arms, whether the next `postToolUse` `additional_context` delivers the message, and whether the agent then re-reads the files to their last line (spike C6 proved delivery only before any compaction).
- Both checks run with a throwaway hook that sends the fixed text, so they also cover check 5 on the Cursor surfaces. **If** a check fails → record the result, version and fallback in `providers.md` as "no route" for that surface.
- Record each result and version for WS-9.

#### Requires

[]

#### Rationale

Chronological boundary: the design orders these checks before any Cursor delivery code. They need only a live host and a throwaway hook, not bkit code from this change.

### WS-9: Cursor delivery driver and registration

#### Scope

- New `.bkit/core/.cursor/hooks/bkit-rules.cjs`, adapted from the Codex driver and rendered from the part: `preCompact` re-arms by merge, the next `postToolUse` delivers the extended constant once as `additional_context` (D10, D23).
- `.bkit/shared/.cursor/hooks.json` `preCompact` and `postToolUse` entries, neither `failClosed`.
- Install manifest and render entries that ship the driver; the driver joins the `bkit check` mirror drift gate (D30).
- Not in `bkit-readguard.cjs`, so the read-guard parity holds.
- `providers.md` Cursor lines: the CLI result from WS-8 with Grok Build 2.0.25, the IDE result or "no route" with the version and fallback (Settled question 6), the `cursor_hook_entries` gap, the per-release recheck, and removal of stale Cursor lines (Success criteria 2 and 5).
- Install and upgrade dogfood for the new driver.

#### Requires

[WS-1, WS-2, WS-3, WS-8]

#### Rationale

Domain boundary: the only new driver and the only new hook registration in the design, on one host. It needs the part it renders (WS-2), the Grok skip that keeps the Cursor CLI's re-arm intact (WS-3), and the CLI and IDE evidence (WS-8).

### WS-10: Antigravity App live check

#### Scope

- Build Task 0 check 3 (Flow 4.3): does the Antigravity App transcript record a `CHECKPOINT` after `/compact`, and where does the App keep that transcript (Settled question 7).
- **If** the record is found → run check 5 (Flow 4.5) on the App in the same session, with the throwaway hook and the fixed text; on failure, record it in `providers.md` and stop for the owner, through the manager in a managed run.
- Record the results and version for WS-11.

#### Requires

[]

#### Rationale

Chronological boundary: decides whether WS-11 enables the stand-in on the App or the App relies on the fallback line only.

### WS-11: Antigravity stand-in and read-guard reset

#### Scope

- `.bkit/core/hooks/antigravity-hook.js`: the `CHECKPOINT` check over the transcript bytes appended since `agOffset`; the claim before the deny (`O_EXCL` `<conversation id>.ckpt-<index>` in the existing state dir, then merge `agCheckpoint` and `agOffset`); `resetReadLog` for that `conversationId`; deny-once with the extended constant as `reason`; fail-open on any claim or read error; missing `agCheckpoint` / `agOffset` means no compaction; never twice on one `CHECKPOINT`; honours `BKIT_COMPACT_REREAD=off` (D11, D12, D25, Settled question 3).
- `.bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs` managed block splices `session-rules-advisory.js` and calls the stand-in; no `hooks.json` change.
- Data model keys owned here: `agCheckpoint`, `agOffset`.
- Tests for parallel first calls (one deny, others allow) and every fail-open path.
- Build Task 0 check 4 (Flow 4.4): the stand-in's added latency per read-guarded call on `agy`.
- App enablement per WS-10's result, else "no route" for the App.
- `providers.md` Antigravity lines: the CLI route with `agy` 1.6.4, the App result, `rootConversationId` as the subagent marker, the `swarm` limit kept, the per-release recheck, removal of stale Antigravity lines (Success criteria 3, 4, 5).

#### Requires

[WS-1, WS-2, WS-10]

#### Rationale

Domain boundary: the only route that can deny tool calls, built on host internals, with its own off switch and its own risk (Risks, The Antigravity stand-in can deny tool calls).

### WS-12: Antigravity App fallback re-read line

#### Scope

- Flow 3: `formatCompactionSentence` in `.bkit/core/engine/commands/workflow/compaction-advice.ts` adds the fixed message, read from the part through the existing `advisoryHook` loader, as the line to send after `/compact` in the `recommend-once` sentence at `steps finish` (D11, D15, Success criterion 3 fallback).
- Its `docs/observability.md` or `providers.md` § Per-surface compaction behaviour line, where the recommendation is described.

#### Requires

[WS-2]

#### Rationale

Domain boundary: an engine-side change to the owner-facing recommendation, separate from any hook. It ships whatever WS-10 finds, because the App's owner runs `/compact` by hand.

## Suggested Plans

### P-1: Re-read message on Claude, Codex and OpenCode

#### Deliverable

The fixed-message live check, then the extended fixed post-compaction message delivered on Claude, Codex and OpenCode, with merge-on-write hook state, the state-write skip under Grok, the OpenCode 2.x read-guard reset, the re-read size warning, the off switch, and the matching `providers.md` text. It also carries the owner's approval of every protected edit for all three plans.

#### Covers

[WS-1, WS-13, WS-2, WS-3, WS-4, WS-5, WS-7]

#### Requires

[]

### P-2: Re-read message on Cursor

#### Deliverable

The Cursor live checks, then the new Cursor `bkit-rules.cjs` driver with its `preCompact` and `postToolUse` registrations, shipped by install and upgrade and covered by the `bkit check` drift gate, delivering the fixed message with the next tool result on each Cursor surface where the live check proves it, with `providers.md` naming the versions and any "no route" fallback.

#### Covers

[WS-8, WS-9]

#### Requires

[P-1]

### P-3: Re-read message on Antigravity

#### Deliverable

The Antigravity `CHECKPOINT` stand-in inside the read guard's process (claim-then-deny-once, read-log reset, fail-open, off switch) on Antigravity CLI, and on the App where the live check proves it, plus the App fallback line in the steps-finish compaction recommendation, with `providers.md` naming the versions and the limits.

#### Covers

[WS-10, WS-11, WS-12]

#### Requires

[P-1]
