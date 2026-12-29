## Session Prompt — this run's, newer than everything below

/bkit-design 1301

## Issue description — oldest

Filed on the owner's go, 2026-12-21, during the run on [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094). Related work with a similar intent: [#1235 — Let the manager replace a worker chat after repeated compaction](https://github.com/cbartens/bkit/issues/1235). That issue covers worker chats. This one covers the manager chat itself, which nothing covers today.

### Problem

A `/bkit-manage` manager chat runs for many hours. Each time it fills up, the host compacts it (summarises it to free up room). The summary loses detail, and the manager rebuilds from its journal and memory. After several rounds of this, the manager starts skipping rules it knows.

Seen on the v6.4 run, 2026-12-21 (AEST), after several compactions of the manager chat:

- The manager answered the Step 4 plan review (`ask:build.plan`) for two builds, [#1288 — OpenCode v2 plugins miss read path, repo cwd and compaction](https://github.com/cbartens/bkit/issues/1288) and [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046). That point is Group 4, owner only (`.bkit/core/.bkit/workflows.md:1135`). The manager caught it later, held both builds and asked the owner to confirm.
- It passed on a challenge finding as MEDIUM without applying the `Threat model` rule (`.agents/rules.md:231`). The owner then approved a change on [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234) that grew the settings from 240 to 2,016 ask rows per host.

Both rules were in the manager's prompt and rules file. It knew them and skipped them. The owner had no signal that the chat had been compacted many times. Nothing counted the compactions, so the run's journal does not say how many there were before the slips.

The current manager prompt says the opposite of what is wanted here: "**One manager:** Keep this chat and its manager model (§ Host tools) throughout the run, including after compaction." ([#260 manager prompt](https://github.com/cbartens/bkit/issues/260#issuecomment-7882354907), settings list).

### Outcome

1. Once the manager chat has been compacted a set number of times, a warning reaches the human, asking them to start a new manager chat from a handover.
2. Possibly: past a higher limit, the manager stops by itself at a safe point and writes a handover, and a fresh manager chat resumes from it.

### Success criteria

- At the warning limit, the human sees a message in the manager chat naming the count and asking for a new manager chat. The message is aimed at the human, not only at the model.
- If the stop is adopted: at the stop limit, the manager starts no new work, writes a handover on the parent issue, and ends its turn with the handover link and the exact line to start the next chat with.
- A fresh manager chat started from that handover resumes the run without asking the owner again for decisions already recorded, and without skipping or repeating a workflow step.
- Running workers keep going while the manager is replaced. Their locks and decision files are not touched.
- Every host has a stated way to count the manager's compactions, or a line saying it has none and what the fallback is.

### Constraints and non-goals

- One issue for all hosts. Host differences go in the manager prompt's § Host tools and `.bkit/providers.md` § Context compaction.
- Dropping "keep this chat throughout the run" changes how a managed run works, so the design goes to the owner (`.agents/rules.md` § Major changes).
- Not in scope:
  - Worker chats: [#1235 — Let the manager replace a worker chat after repeated compaction](https://github.com/cbartens/bkit/issues/1235).
  - Compaction thresholds and host settings: [#690 — Determine context window and compaction options by host](https://github.com/cbartens/bkit/issues/690).
  - The manager being able to record an answer at all for an owner-only point: [#1300 — A manager's answer can only be recorded as headless or owner](https://github.com/cbartens/bkit/issues/1300).

### What already exists

Building blocks, so this extends what is there instead of adding a parallel system (`.agents/rules.md` § Improve over duplicate):

**Hooks that see a compaction as it happens.** Every one of them only reminds the model to re-read `.agents/rules.md`. None counts.

<!-- prettier-ignore -->
| Host | Signal bkit already handles | Where |
| --- | --- | --- |
| Claude Code | `SessionStart` with `"source": "compact"` prints "Your context was just summarised" | `.bkit/core/hooks/preflight-rules.sh:9-15`, rendered into `.claude/hooks/bkit-preflight.sh:87-93`; registered at `.claude/settings.json:285-297`. `PreCompact` runs only the read guard (`.claude/settings.json:328-336`). |
| Codex | `SessionStart` with `source === "compact"` | `.bkit/core/hooks/session-rules-advisory.js:12-13,152-165`, rendered into `.codex/hooks/bkit-rules.cjs:192`; `PreCompact` runs the read guard (`.bkit/core/engine/install/manifest.ts:474-475`) |
| OpenCode | 1.x `session.compacted`, 2.x `session.compaction.ended` | `.opencode/plugin/bkit-rules.js:5,276`; `.bkit/core/engine/install/write.ts:1077-1078`. The 2.x path is part of open bug [#1288](https://github.com/cbartens/bkit/issues/1288). |
| Cursor | `sessionStart` runs the same preflight (`.cursor/hooks/bkit-preflight.sh:86`); `preCompact` runs only the read guard (`.cursor/hooks.json`) | Whether Cursor sends `source: compact` is not verified. |
| Antigravity | None. `SessionStart` gives only the once-per-chat read reminder | `.agents/plugins/bkit/hooks/bkit-rules.cjs:616-619` |

**The per-chat state those hooks keep** holds a time and a pending flag, not a count: `{ at, compactPending }` (`.bkit/core/hooks/session-rules-advisory.js:172-177`).

**Counting after the fact.** The chat readers count compactions per chat from the host's saved transcript: Claude `compact_boundary` rows (`.bkit/core/engine/shared/chats.ts:796-798`), Codex (`chats.ts:1042`), OpenCode (`chats.ts:1171`) and Cursor (`chats.ts:1285`, `chats.ts:1328`). Antigravity has none; bkit reads only its context size (`readAntigravityContextSize`, `chats.ts:1953`). The counts reach `bkit workflows close` telemetry as `compactions` (`.bkit/core/engine/ledgers/telemetry.ts:675`), so they are only seen once a workflow ends.

**Live compaction advice for workflows.** `bkit steps finish` recommends `/compact` once per chat on hosts that do not compact by themselves (`.bkit/core/engine/commands/workflow/compaction-advice.ts:199-203`; `.bkit/core/.bkit/providers.md:714` § Per-surface compaction behaviour). The manager runs no step verbs, so it never gets this advice.

**Manager run state.** `<git-common>/bkit-outbox/manage/{PARENT}/active` lists the run's child FIDs, and `isManagedRun` checks only that it exists (`.bkit/core/engine/commands/lib.ts:1224-1240`). Guard hooks on every host already append to that run's `inbox.jsonl` (`.bkit/core/hooks/guardrails-retry.js:44-79`), which is a working hook-to-manager route. Nothing records which chat is the manager. The `manage-permission` status row is named only in docs (`.bkit/core/.bkit/workflows.md:1082`); no engine code writes it. The manager's own journal is `{RUN_DIR}/journal.md`, kept by the prompt, not the engine.

**Handovers.** The manager prompt already defines a full parent handover for quota exhaustion: run folder, branches, SHAs, workers, next steps, gates, blockers, pending owner decisions, queued work, quota and reset ([#260 manager prompt](https://github.com/cbartens/bkit/issues/260#issuecomment-7882354907), § Quota step 5). § Watch and recover context step 4 lists what a checkpoint holds, and its `Parent:` setting already accepts a handover URL. `bkit workflows handover` is for a failed workflow run, not the manager (`.bkit/core/.bkit/cli.md:429`). The `handoff` skill offered in some Claude sessions is not part of this repo, so it does not reach the other hosts.

### Decisions already made

- The owner wants the warning (2026-12-21, in chat). Whether the manager also stops by itself is open.
- The manager may already start and archive worker sessions without asking the owner ([#260 manager prompt](https://github.com/cbartens/bkit/issues/260#issuecomment-7882354907), § Route and start workers).
- Nothing below is decided.

### Open questions

- **Limits:** after how many compactions to warn, and after how many to stop. No recommendation yet, because nothing recorded how many compactions came before the v6.4 slips. For comparison, #1235 recommends 3 for workers.
- **Which chat is the manager:** a hook sees every chat in the checkout, workers included. Options: the manager writes its own chat id into `<git-common>/bkit-outbox/manage/{PARENT}/` at start, or the manager counts its own recoveries in its journal. The second relies on the chat that is losing detail.
- **Counting on each host:** a hook count on Claude Code, Codex, OpenCode and possibly Cursor; Antigravity has no compaction event, so either a context-size reading or a prompt-side count.
- **Reaching the human:** most hook output goes to the model, not the person. Options per host: a message the host shows the user, the manager's own chat text, the parent status comment, or the push alert the manager already sends when a run needs the owner.
- **Stop or warn only:** if the manager stops, when is it safe? Recommended starting point: start no new work, as quota drain does (§ Quota step 5), then stop once no landing or push the manager runs itself is in flight. Workers keep running.
- **Handover contents:** reuse the § Quota handover list and the § Watch and recover context checkpoint list, or define one shared list for both.
- **Who starts the fresh chat:** the human, from the paste-ready line in the handover, or the manager itself where the host lets it start sessions.

### Smallest fix

A prompt-only rule: the manager appends a numbered line to its journal at each post-compaction recovery. At the warning count it tells the owner in chat and on the parent status comment to start a new manager chat. At the stop count it writes the § Quota handover and stands down. It leaves out a hook-based count and any engine change, and gives up reliability: the count is kept by the same chat that is losing detail.

### How it was found

Seen on a real run: the v6.4 manager on [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094), 2026-12-21 (AEST).

### References

- [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260), [manager prompt comment 7882354907](https://github.com/cbartens/bkit/issues/260#issuecomment-7882354907)
- [#1235 — Let the manager replace a worker chat after repeated compaction](https://github.com/cbartens/bkit/issues/1235)
- [#1073 — `/bkit-manage` with PR landing](https://github.com/cbartens/bkit/issues/1073)
- [#1240 — Once-per-chat compaction recommendation and signal (1198)](https://github.com/cbartens/bkit/issues/1240)
- [#690 — Determine context window and compaction options by host](https://github.com/cbartens/bkit/issues/690)
- [#1300 — A manager's answer can only be recorded as headless or owner](https://github.com/cbartens/bkit/issues/1300)
- `.bkit/workflows.md` § Managed-run ask-point authority
- `.bkit/providers.md` § Context compaction

## Issue comment — posted 2026-12-20T23:52:15.000Z

21 December 2026 · Research: when to start a new chat

Asked by the owner, 2026-12-21: is there a published recommendation on when to start a new chat instead of carrying on through compaction?

### Short answer

No one publishes a compaction count. Anthropic, OpenAI and the 2026 research all say compaction makes the model worse, and none says "start a new chat after N compactions". The 3 recommended for workers in [#1235 — Let the manager replace a worker chat after repeated compaction](https://github.com/cbartens/bkit/issues/1235) has no recorded reason either. Whatever limits this issue picks are our own judgement, and the design should say so.

### Anthropic

- Claude Code's guidance is task-based, not count-based: a new task gets a new session ([session management and 1M context](https://claude.com/blog/using-claude-code-session-management-and-1m-context); [best practices](https://code.claude.com/docs/en/best-practices): `/clear` between unrelated tasks).
- The same article says the model is "at its least intelligent point when compacting", because the chat is at its fullest. A summary goes badly when the model cannot predict where the work is heading. A manager juggling several builds is that case.
- The best-practices page also appears to say: after two failed corrections, clear and restart. That line was read only from a summarised part of the page, so it is not verified.
- [Harness design for long-running apps](https://www.anthropic.com/engineering/harness-design-long-running-apps) (March 2026) replaced compaction with a fresh agent plus a structured handover, because for Sonnet 4.5 "compaction alone wasn't sufficient". With Opus 4.5 the author dropped the resets and ran one continuous session with automatic compaction. Neither that post nor [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) (November 2025) gives a trigger in tokens, percentage or compaction count. The handover in the 2025 post is a progress file, git commits and a feature list whose pass flags are the only thing agents may change.

### OpenAI Codex

- From October 2025 ([openai/codex#6052](https://github.com/openai/codex/pull/6052)) Codex showed a warning after every compaction: "Long conversations and multiple compactions can cause the model to be less accurate. Start a new conversation when possible to keep conversations small and targeted." It fired on each compaction, not at a count.
- Codex removed it on 2026-10-19 ([openai/codex#55355](https://github.com/openai/codex/pull/55355)). The PR gives no reason. On `main` as of 2026-12-20 the text is left only in a test file (`codex-rs/exec/tests/event_processor_with_json_output.rs:1298`).

### Research (mostly unreviewed preprints, 2026)

- **ARCBench** ([arXiv 2611.03223](https://arxiv.org/pdf/2611.03223), figures as reported by [Unite.AI](https://www.unite.ai/ai-agents-can-remember-rules-and-still-break-them-after-compression/)): when a rule survived the summary intact, runs still broke it 21.1% of the time, against 8.1% with the full chat. The authors: rule retention "is not a sufficient proxy for compliance". This is the v6.4 symptom: the manager knew both rules and skipped them. It also means bkit's current fix, a hook telling the model to re-read `.agents/rules.md` after compaction, cannot be relied on alone.
- **Governance Decay** ([arXiv 2606.22528](https://arxiv.org/pdf/2606.22528), as reported by Unite.AI): across seven models, rule violations went from 0% before compaction to 30% after.
- **LangWatch** ([Finding the optimal context window](https://langwatch.ai/research/finding-the-optimal-context-window), one person's agents, 873 compactions): in the five steps after a compaction the human stepped in 41.9% of the time, against 17.7% normally, and the rate was still high 120 steps later. It does not split the first compaction from later ones. Its only threshold is in tokens (roughly 200k to 450k by task type), not compactions.
- **TRACE** ([arXiv 2608.06503](https://arxiv.org/html/2608.06503v1), AppWorld tasks): repeated compaction lowers reliability across runs, more so on longer tasks. It measures how far the context was squeezed, not how many compactions happened.
- None of these tests the number of compactions on its own. ARCBench says it did not test repeated compaction.

### What this means for this issue

- The evidence says the damage starts at the **first** compaction and does not wear off. The count measures how long the chat has run on summaries, not the point where it starts going wrong. That argues for a low warning limit.
- Suggested limits, as a judgement the sources do not back: warn the human after the 1st compaction, since a warning is cheap and the human decides. Hand over at the next safe point after the 2nd. That is lower than #1235's 3 for workers, because the manager holds the owner-only gates. If the two issues share one number, as #1235's comment asks, the lower one fits the manager.
- Whatever limits are chosen, count from the start of the next run, so it records how many compactions came before any slip. That is the data this issue says is missing.
- Anthropic's pattern (fresh agent plus a structured handover file) matches the § Quota handover the manager prompt already has, which supports reusing it rather than defining a new list.

## Issue comment — posted 2026-12-21T00:02:54.000Z

21 December 2026 · How often manager chats were compacted

This replaces the limits suggested in the [research comment](https://github.com/cbartens/bkit/issues/1301#issuecomment-7897040401). Warning after the 1st compaction is too soon. Every manager chat compacts almost as soon as it starts: in 7 of the 9 chats below, the first compaction came 9 to 18 minutes in, because the manager's start-up reading already fills most of the room. A warning at 1 would fire on every chat before any real work.

### Counts

Counted from the Claude Code transcripts (`compact_boundary` rows), one row per manager chat. Desktop "Side chat" files are left out: they copy the manager chat they open from, compactions included. The first Launch chat is split across two files that share one compaction and is counted once.

<!-- prettier-ignore -->
| Run | Chat | Compactions | Elapsed | Typical gap between compactions |
| --- | --- | --- | --- | --- |
| v6.3 (orchestrator brief, before the manager prompt) | `3d46e2c1` | 68 | ~75h | 0.7h |
| v6.3, [#1077 — Manage: v6.3 milestone](https://github.com/cbartens/bkit/issues/1077) | `9534fd9f` | 12 | ~54h | 3.5h |
| v6.3, #1077 | `f380e279` | 24 | ~55h | 1.3h |
| v6.4, [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) | `181f35f4` | 24 | ~99h | 2.0h |
| v6.4, #1094 | `92551d8b` | 23 | ~65h | 1.5h |
| Launch, a consumer run | `3c627ea0` + `6f6d6047` | 25 | ~43h | 0.9h |
| Launch, a consumer run | `dc60f3f3` | 28 | ~80h | 0.9h |
| Launch, a consumer run | `c59c8c23` | 25 | ~82h | 1.9h |
| Launch, a consumer run | `e6bc8067` | 11 | ~23h | 1.6h |

- **Average:** 26.7 compactions per manager chat, median 24. Without the v6.3 orchestrator chat, which predates the manager prompt: 21.5.
- **Pace:** about one compaction every 1.5 hours of manager activity. Every compaction fired at about 267k tokens.
- **Only Claude Code chats are counted.** No Codex or Antigravity manager runs are in the table.

### When the v6.4 slips happened

Both were in `92551d8b`, which started fresh on 2026-12-18, 2.7 days before them:

- The MEDIUM on [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234) was passed on without the `Threat model` rule after compaction **21** (2026-12-20 11:41 UTC).
- The owner-only plan reviews for [#1288 — OpenCode v2 plugins miss read path, repo cwd and compaction](https://github.com/cbartens/bkit/issues/1288) and [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046) were answered after compactions **21 and 22** (22:02 to 22:26 UTC).
- The manager caught both itself after compaction 22 (23:24 UTC).

This is one run with slips, so it does not show a safe count. It shows only that slips had appeared by 21. Earlier slips may have gone unnoticed: these two were seen because they hit owner-only points.

### Suggested limits

A judgement sized from the counts above, not from any source:

- **Warn the human at 10 compactions.** That is about 15 hours of manager work at the usual pace, roughly one long day. Every chat in the table would have reached it.
- **Hand over at the next safe point after 15.** That is well short of the 21 where slips showed up. 7 of the 9 chats would have been replaced about once mid-run.
- **The count holds only while compaction fires at the same size (~267k tokens).** If [#690 — Determine context window and compaction options by host](https://github.com/cbartens/bkit/issues/690) or [#1198 — Use one compaction threshold for Cursor, Antigravity and other hosts](https://github.com/cbartens/bkit/issues/1198) changes the threshold, the limits need re-scaling. A limit stated as tokens used since the chat started (count × threshold) would survive that change.

## Issue comment — posted 2026-12-21T00:16:37.000Z

21 December 2026 · One handover format for the manager

An answer to the open question **Handover contents**, from a talk with the owner. Nothing here is decided yet. With more manager handovers coming (this issue makes them routine), they need one fixed shape and one fixed place.

### What happens today

Manager handovers are sometimes a long parent comment and sometimes a `.md` file in the run folder, with no fixed name or layout.

- The Launch run on a consumer run left 10 handover `.md` files plus a `handover.json` in `tmp/manage-1737/`. Their names follow no pattern (`handover-1219.md`, `handover-codex-stop.md`, `handover-20261217-stop.md`, `handover-followup-1777.md` …), they run from 2 KB to 20 KB, and the five I opened use at least three different layouts.
- On the latest owner pause, the host's automatic approval check refused to post the full handover comment, because it held internal workflow detail and earlier test evidence. The manager posted a shorter comment and pointed to the local file instead. Whether the full comment goes through is luck.
- The prompt has two separate lists of what a handover holds: § Quota step 5 (run folder, branches, SHAs, workers, next steps, gates, blockers, pending owner decisions, queued work, quota and reset) and § Watch and recover context step 4 (the checkpoint list). Neither is a template, so each manager writes its own.

### Proposal

1. **One template in the manager prompt**, used for every stop: compaction limit (this issue), quota drain, owner pause and end of run. It merges the § Quota step 5 and § Watch and recover context step 4 lists into one, and ends with the exact line to start the next manager chat with.
2. **One file per handover with a fixed name** in the run folder: `{RUN_DIR}/handover-{N}.md`, numbered upward. § Set up the run step 4 already says "Latest handover wins", so the highest number is the current one.
3. **A short pointer comment on the parent**: why the manager stopped, the compaction count or quota reading that caused it, the open owner questions as links, the local file path, and the restart line. No worker IDs, test evidence or internal workflow detail, so the approval check has nothing to refuse.
4. **`Parent:` also accepts that local file path**, not only an issue or handover URL.

### Why not the existing handover prompt

`@bkit-debug-abort-handover` is built for one failed workflow run: it traces a failure from symptom to root cause, lists attempts and rot signals, and appends rows to `docs/failures.jsonl`. A manager handover needs almost none of that and a lot it lacks: worker chats and their IDs, worktrees, branches and SHAs, what landed, open owner questions, the queue, holds, quota and reset. Stretching one prompt over both makes both worse.

What carries over from workflow handovers is the delivery: a fixed-name file plus a tracker comment. One difference: the workflow `### Workflow Handover` comment repeats the whole file (`.bkit/core/.bkit/workflows.md:569-571`). The manager's comment should only point to it, for the reason above.

### Why the run folder, not a committed log folder

`docs/plans/{YYYYMM}/logs/{FID}/` is committed and lands on `dev`. For a manager handover that is wrong twice:

- **It publishes later what the approval check refused now.** bkit is a public repo. Worker chat IDs, local paths and test evidence would reach GitHub on the next push.
- **A link to it goes nowhere under `Publish: local`.** Nothing is pushed, so a GitHub link to the file is a 404.

The reader of a manager handover is the next manager chat on the same machine. `{RUN_DIR}` (`tmp/manage-{PARENT}/`, gitignored, § Set up the run step 4) already exists for this. It needs a fixed filename and template, not a new folder.

The cost: the file lives only on this machine. It is lost if `tmp/` is cleaned, and it cannot be read from a phone. The pointer comment covers the phone case, because it carries the open questions and the restart line.

### Open

- Whether the manager writes the handover itself or hands the journal and live state to a fresh subagent that writes it. A fresh subagent has not been through the compactions this issue is about, so it may write the more reliable one.

## Issue comment — posted 2026-12-21T00:19:54.000Z

21 December 2026 · Limits agreed, and why they are tied to the 300k window

### Decided

- Owner, 2026-12-21, in chat: warn the human at **10** compactions and hand over at the next safe point after **15**, agreed for now ([counts comment](https://github.com/cbartens/bkit/issues/1301#issuecomment-7897196904)).
- Both limits hold at a compaction window of **300000** tokens. Both repos now set it explicitly in `package.json` (`bkit.autoCompactWindow: 300000`) instead of relying on the default: cbartens/bkit `36fd28bc7`, a consumer (on `dev`, not pushed). `bkit check` passes in both, and `.claude/settings.json` and `.codex/config.toml` already rendered 300000.
- If `bkit.autoCompactWindow` changes, the limits are measured again. They are not scaled by a formula (see below for why).

### Size of a chat before and after compaction

Measured across all 1,422 compactions in the Claude Code transcripts for both repos (2026-10-27 to 2026-12-21):

- **All of them ran at the 300k window.** They fired at about 267k. No chat ran at another window, so a different window cannot be tested from this data.
- **The size after compaction barely changes.** Manager chats come back at about 140k (most between 120k and 150k). Compactions that fired at about 216k came back at about 124k, so a 51k difference before shrinks to about 12k after.
- **Most of that is fixed start-up cost.** A new chat in these repos already uses about 108k on its first model call (159 chats since 2026-12-01; most between 103k and 113k): system prompt, tool lists, skills, rules and memory. This is why manager chats compact within minutes of starting. The summary and recent material kept after a compaction add about 32k on top.
- **Each cycle covers about 127k of new work** (267k minus 140k), less than half the window.

### Why a fixed count does not carry over to another window

At a 600k window, a chat that still comes back at about 140k would hold about 427k of work per cycle instead of 127k, 3.4 times as much. That work would still have to fit into the same ~32k summary, so each compaction would drop more. A count of 10 would then mean more work and lossier summaries before the human is warned.

A fixed count would stay right only if the slips come from the number of summaries alone, whatever each one drops. The data cannot separate the two: one window size, and one run with slips. So the design should name the window the limits were measured at, rather than pick a scaling formula.

## Issue comment — posted 2026-12-21T00:22:09.000Z

21 December 2026 · What the warning says about the compaction window

### Decided

- Owner, 2026-12-21, in chat: the printed warning itself states that the limits were measured at a 300k compaction window, names this repo's window, and says whether to hand over sooner or later. This replaces leaving that only in the design.
- Owner, 2026-12-21, in chat: the window the warning names is the configured `bkit.autoCompactWindow` from `package.json`, not the size the chat actually compacted at. It is the one value bkit writes for every host, and this issue must work on all hosts.

### How the window note reads

- **Configured window above 300000:** each compaction covers more work and drops more of it, so hand over sooner than the count suggests.
- **Configured window below 300000:** each compaction covers less work, so the human can wait longer, but no measurement says how much longer. The warning says so.
- **Within about 10% of 300000:** no extra note. The measured spread at 300000 (compactions fired from about 216k to 267k) is normal variation.
- The warning says "configured window", so it does not imply the size was measured.

Suggested wording, aimed at the human:

> **This manager chat has been compacted 10 times.** Start a new manager chat from a handover before it reaches 15. Paste this to start it: `<line>`
> These limits were measured with a configured compaction window of 300000 tokens. This repo's configured window is **600000**, so each compaction here covers more work and loses more of it. Hand over sooner than the count suggests.

For a smaller window, the last sentence becomes: "…so each compaction here covers less work. You can wait longer than the count suggests, but no measurement says how much longer."

### Where the configured value is not the real compaction size

The warning still names the configured value in these cases. Each needs a line in the manager prompt's § Host tools and `.bkit/providers.md` § Context compaction:

- **Antigravity App and IDE:** no compaction setting, so the configured value does not reach them. The warning says the configured window does not apply on this host.
- **Codex:** never compacts later than 90% of the model's window (`.bkit/core/.bkit/providers.md:702`), so a configured value above that is never reached.
- **Claude Code:** a personal `CLAUDE_CODE_AUTO_COMPACT_WINDOW` overrides the repo setting, and the warning cannot see it.

## Issue comment — posted 2026-12-21T00:27:19.000Z

Related: [#1304 — Keep manager rules through compaction and trim its prompt](https://github.com/cbartens/bkit/issues/1304) moves the manager rules that must not slip into a new `### Manager Rules` section of `.agents/rules.md`. The after-compaction hook from [#947 — After compaction, agents skip re-reading the rules file](https://github.com/cbartens/bkit/issues/947) already makes agents re-read that file, so those rules come back after every compaction on Claude, Codex and OpenCode ([#1305 — Re-read the rules after compaction on Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1305) covers the other two).

For the hand-over in this issue: a fresh manager chat should resume from `manage state`, "the briefing and the due list" that [#1073 — `/bkit-manage` with PR landing](https://github.com/cbartens/bkit/issues/1073) builds in WS-2. That command rebuilds run state from the run's records, so no separate recovery prompt is needed.

## Issue comment — posted 2026-12-21T00:50:20.000Z

21 December 2026 · Keep the worker chats when the manager chat is replaced

### Decided

- Owner, 2026-12-21, in chat: when a manager hands over, only the manager chat is archived. The worker chats stay open and the new manager takes them over, instead of every chat being stopped, archived and started again. Fresh chats are only for new workflows and independent reviews. Workers are still archived after a verified landing, as today.

**Why:** a fresh worker has to set up again, re-read its issue and rebuild what the old chat already knew, and may ask the owner again for approvals already given. Seen on a consumer's run on Codex desktop, 2026-12-21: at an owner pause the manager stopped 10 worker chats at a safe point (all idle, worktrees and uncommitted changes kept) and wrote a local handover. That handover already listed each worker chat's link and state, so a new manager could pick them up. The owner asked whether the new manager could simply reuse them, and the manager recommended exactly that, with this restart line:

> Read the latest handover. Reuse all existing worker chats and worktrees, directing them to report back to this new manager chat. Create fresh chats only for new workflows and independent reviews. Archive workers after verified landing.

### What this adds to the issue

Alongside the existing success criterion "Running workers keep going while the manager is replaced":

- **The old manager archives only its own chat.** It stops no worker, archives none and removes no worktree as part of a handover.
- **The handover file lists every open worker:** host chat ID or link, issue and phase, current step, worktree path, branch and last SHA, and what it is waiting on. This belongs in the one handover template from the [handover format comment](https://github.com/cbartens/bkit/issues/1301#issuecomment-7897424314). The short pointer comment on the parent still leaves chat IDs out.
- **The new manager's first round** messages each listed worker with the new manager's own chat ID, so later reports come to it, checks each worker's state against the handover, and starts watching them. It replaces a listed worker only if the chat is gone or meets the existing replacement test (§ Route and start workers step 6: a host safeguard ended it, it was superseded, or it has waited on the owner for several hours).
- **The restart line in the handover says it in words**, like the quote above, so a new manager does not default to starting fresh workers.

### Not checked yet, per host

- **Codex desktop:** `send_message_to_thread` takes a chat ID, so messaging an existing worker works; the example run relies on this. Not tested: whether `wait_threads` in the new manager picks up threads that another manager chat created.
- **Claude desktop:** `SendMessage` to a `local_…` ID reaches any local session, so messaging works. But the app wakes a chat automatically only when a session *that chat started* ends its turn. A worker started by the old manager will not wake the new one on its own. So the new manager has to cover adopted workers with its own background watcher, and the takeover message has to tell each worker to `SendMessage` the new manager when it stops. Also not checked: whether archiving the old manager chat stops or archives the sessions it started. The app has a `detach_session` call that may be needed first. This has to be tried before the prompt says "archive the manager chat".
- **Antigravity desktop:** workers are members of the manager's own `/swarm`. Whether a new manager chat can reach another manager's swarm members is not known. If it cannot, Antigravity keeps today's behaviour (fresh workers started from the branch files), and § Host tools says so.

## Issue comment — posted 2026-12-21T01:10:28.000Z

21 December 2026 · On Claude desktop, hand over with /clear, not a new chat

This updates the [comment on keeping worker chats](https://github.com/cbartens/bkit/issues/1301#issuecomment-7898005672). Its Claude desktop section listed two unchecked points. Both are now answered, and the answer changes the handover on that host.

### Decided

- Owner, 2026-12-21, in chat: on Claude desktop, the compaction handover tells the owner to type `/clear` in the manager chat, not to archive it and start a new one.
- Owner, 2026-12-21, in chat: the handover message includes the exact restart line, ready to copy and paste as the first message after `/clear`.

Suggested wording for the human, on Claude desktop:

> **This manager chat has been compacted 15 times and has stopped at a safe point.** The handover is in `{RUN_DIR}/handover-{N}.md`. Type `/clear` in this chat (do not archive it), then paste this as your first message:
> `<restart line>`

On other hosts the message keeps the new-chat form from the earlier comments, with the same restart line.

### Why /clear on Claude desktop

From the app's own tool descriptions (`clear_session`, `archive_session`, `detach_session`), read 2026-12-21:

- **A cleared chat is the same session.** Only the conversation starts over. The folder, model, permissions and settings stay. So the workers the manager started remain its workers, and the app still wakes it when one of them finishes a turn. That removes the gap in the earlier comment: no takeover message and no extra watcher are needed for workers.
- **A `/clear` the owner types leaves background commands running**, so the manager's watchers keep going across it.
- **"Undo clear"** brings the old conversation back if the restart goes wrong.
- **Archiving the manager through the tool takes the workers with it.** `archive_session` also archives side sessions that share the session's folder or have finished. bkit starts workers with `use_worktree: false`, so they share the main checkout: in practice, all of them. The tool has no "just the manager" choice. The app's own archive button asks the owner "just the manager or all". So:
  - The manager never archives itself through the tool.
  - Where a manager chat is archived by hand, the owner picks "just the manager".
- **`detach_session` is no way out.** It stops a worker from being archived with the manager, but then no chat gets woken when that worker finishes a turn.

### Limits

- **The handover file is still needed.** The cleared chat starts with nothing, so the restart line points at the handover file and the new conversation rebuilds from it.
- **The owner types `/clear`, not the manager.** The manager could clear itself with `clear_session` (`session_id: "self"`). But that call refuses a session serving a Remote Control client, and the manager keeps Remote Control on for push alerts. The call also stops the session's background commands, which a typed `/clear` does not.
- **The compaction count starts again at zero after a clear.** Otherwise the warning fires at once. Claude Code's `SessionStart` hook reports `source: "clear"`, so a hook count can reset there. Not checked: whether the desktop app starts a new transcript file on a clear, which matters for counting from transcripts (`.bkit/core/engine/shared/chats.ts:796-798`).
- **Not yet tried on a real manager.** That worker links survive a clear follows from it staying the same session, but the app's text does not say so outright. One test run settles it before the prompt relies on it.
- **Other hosts not checked.** Whether Codex or Antigravity can clear a chat in place is unknown. Where a host cannot, it hands over to a new manager chat that reuses the existing workers, as in the earlier comment. § Host tools and `.bkit/providers.md` § Context compaction state which form each host uses.

## Issue comment — posted 2026-12-21T01:14:07.000Z

21 December 2026 · One handover rule for every host: replace only the manager's conversation

Follows the [/clear comment](https://github.com/cbartens/bkit/issues/1301#issuecomment-7898351991). Checked on the owner's ask, 2026-12-21: which other hosts can clear a chat in place, so that it becomes the standard handover wherever possible.

### Decided

- Owner, 2026-12-21, in chat: the standard handover on every host replaces only the manager's conversation. Workers are never archived or restarted as part of a handover. Each host uses the method below that keeps its workers.

### Per host

<!-- prettier-ignore -->
| Host | Clear in place? | What was found | Standard handover |
| --- | --- | --- | --- |
| Claude desktop | Yes, `/clear` | The cleared chat is the same session, so its workers stay its own and still wake it ([/clear comment](https://github.com/cbartens/bkit/issues/1301#issuecomment-7898351991)). | The owner types `/clear` in the manager chat, then pastes the restart line. |
| Codex desktop | No | In the Codex source, `/clear` ("clear the terminal and start a new chat") and `/new` ("start a new chat during a conversation") both start a new chat (`codex-rs/tui/src/slash_command.rs`). But nothing is lost: `create_thread` gives a worker no parent link, so it is a separate task, and `send_message_to_thread` and `wait_threads` take any task ID. The only check found is that a chat cannot wait on itself (`codex-rs/tui/src/dynamic_tools.rs`). | A new manager chat takes over the workers listed in the handover: it messages each one and waits on them. The consumer run that prompted this did the same. |
| Antigravity desktop | Not documented | The [/swarm page](https://antigravity.google/docs/swarm) says the chat where `/swarm` runs "becomes the swarm's coordinator". It says nothing on clearing that chat, another chat taking over a swarm, or what happens to workers when the coordinator ends. The owner can open a worker's chat and type to it directly. | Unknown until tested. Until then: fresh workers started from their branch files, as today. |

OpenCode and Cursor have no manager column in the manager prompt's § Host tools. For the record: OpenCode's [TUI docs](https://opencode.ai/docs/tui/) list only `/new`, which starts a separate session. Cursor's slash-command page now redirects to another vendor's docs, so it was not read.

### Not yet checked

- **Codex archive:** `set_thread_archived` archives "a Codex task and its descendants" and refuses to archive the calling chat. Workers are not descendants as far as the source shows, so archiving the old manager by hand should leave them alone. Not tested.
- **Codex desktop code:** the source read is the open-source terminal app. The desktop app uses the same tool names (the source matches both `codex_app` and `codex_tui`), but its own code was not read.
- **Antigravity trigger:** the Antigravity app never compacts by itself. Chats reached about 512k tokens without compacting (`.bkit/core/.bkit/providers.md:708`), so a count of 10 or 15 compactions would rarely fire there. Its trigger has to be context size, already listed under **Counting on each host** in the issue body.
- **Live tests needed before the prompt relies on them:** a Claude desktop `/clear` with running workers, a Codex manager chat adopting workers from an archived one, and an Antigravity chat taking over an existing swarm.

### Sources

- [openai/codex `slash_command.rs`](https://github.com/openai/codex/blob/main/codex-rs/tui/src/slash_command.rs), [`dynamic_tools.rs`](https://github.com/openai/codex/blob/main/codex-rs/tui/src/dynamic_tools.rs)
- [Antigravity — Swarm (/swarm)](https://antigravity.google/docs/swarm)
- [OpenCode — TUI](https://opencode.ai/docs/tui/)

## Issue comment — posted 2026-12-23T02:35:08.000Z

This issue now sits under [#1347 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/1347). [#260 — Create and refine the bkit-manage prompt](https://github.com/cbartens/bkit/issues/260) now covers only the manual prompt, revisions and feedback from real runs. This issue’s scope and dependencies are unchanged.

## Issue comment — posted 2026-12-23T02:52:18.000Z

**Preserve the [existing handover decision](https://github.com/cbartens/bkit/issues/1301#issuecomment-7898413042).** Only the manager's conversation changes. The resumed top-level chat must run `bkit-manage` and reconnect to the same healthy workers. Never promote a teammate or restart workers as a shortcut.

[Claude's team lead is fixed](https://code.claude.com/docs/en/agent-teams#limitations), and exit plus resume can stop in-process teammates. Test a manager reset separately from process exit in [#1351 — Trial Claude CLI Agent Teams with bkit-manage after quota refresh](https://github.com/cbartens/bkit/issues/1351). If the native route cannot preserve workers, keep the existing handover method and record that limitation.

[#1348 — Compare native agent teams with separate worker chats](https://github.com/cbartens/bkit/issues/1348#issuecomment-7976939932) · The top-level chat runs `bkit-manage` and leads any native team. Where native support falls short, weigh the benefit of closing the gap now against the cost of building and maintaining a bkit extension.

## Issue comment — posted 2026-12-23T23:51:47.000Z

### 24 December 2026 · Scope after the #1341 consolidation

Keep healthy workers running during manager handover. Carry forward outstanding decisions from #1342 and alert history from #1343 so a restart cannot repeat a question or wake the wrong worker. #1235 handles worker replacement and #1304 preserves standing instructions.

[Combined scope and overlap review on #1347](https://github.com/cbartens/bkit/issues/1347#issuecomment-8013564539)

## Grill decisions — the owner's answers in this run, the newest text

Settled = the human's answer; the design follows it and flags any departure for the human to confirm. Assumed = unconfirmed default; override only with a stated reason. Open = unknown; the design states how it resolves each.

### Settled

- Q1 Smallest version (counting): A) Small bkit command — the manager runs a bkit command that reads the compaction count for its own chat from the host's saved chat files. Not a prompt-only count.
- Q2 Warn or also stop: A) Warn, then stand down — a first limit warns the owner; at a second limit the manager starts nothing new, stops the whole run at a safe point (Q14), has the handover written and ends its turn. The part of the option that kept running workers going is replaced by Q14.
- Q3 One stand-down procedure: A) One shared procedure and one handover layout for every stop, **narrowed by Q13 and Q14** — #1366 owns both, outside the `manage` prompts, and there is only one form: stop the whole run. This issue adds the compaction limit as one more reason to stop.
- Q4 Build order: A) After #1073 — build once #1073 (Prepare and install /bkit-manage across all five hosts) has landed, so the rules are written once in the single workflow source, not in the five hand-kept `manage` files it deletes.
- Q5 Limits: B) Warn at 10, stop at 15 — plain counts, and the default values of the settings in Q12. This confirms the owner's decision of 21 December 2026; the question overlooked it and offered a rescaled 7 and 11, which that decision had already ruled out (no scaling formula). The owner's other decisions of 21 December 2026 on the warning text were not asked about here and still stand: the warning says the limits were measured at a 300000-token compaction window, names this repo's configured window (`bkit.providers.autoCompactWindow`, now 400000) and says whether to hand over sooner or later. A design that wants another reference window puts it to the owner as an open question.
- Q6 Workers on hosts where they belong to the manager's chat: **replaced by Q14.** Every host now behaves the same: workers are closed at a handover.
- Q7 Where the handover goes: A) Private file + short comment — the full handover is a numbered file in the run folder; the parent issue gets a short comment with the reason for stopping, links to open questions and the restart line. This is newer than #1366, whose plan writes `handover.md` and posts it in full on the parent, so the design states what changes there.
- Q8 Who writes the handover: **replaced by Q13.** The owner first picked "manager writes, helper checks", without being told about #1366. What stays is the reason: two parties cover the handover, so that a chat summarised many times is not trusted alone.
- Q9 Alert for the warning: A) Chat message + one alert — one notification through the manager's existing alert route at the warning, with no repeats. The stand-down follows the existing alert rule for a run that waits on the owner.
- Q10 Overruling the stop: A) Carry on, with a new limit — when the owner says to carry on in the same chat, the manager continues, raises the stop limit by 5 (to 20) unless the owner names another number, and records the decision in its notes.
- Q12 Configuration (the owner's own words, in chat, 27 December 2026: "how about we use config similar to what we have for other items in package.json as in warn only or warn and stop and what compact counts are warn and stop?"): the mode (warn only, or warn and stop) and the two counts are settings in `package.json`, shaped like the existing `bkit.workflows.<workflow>` blocks with a `comments` line. Defaults: warn and stop, 10 and 15. The design picks the key names.
- Q13 Dedicated handover prompt (the owner's own words, in chat, 27 December 2026: "Also there is issue to create dedicated manager handover prompt so we should incorporate that no?"): yes. This issue uses the `bkit-utility-manage-handover` prompt of #1366 (Write the manager's handover with its own utility prompt, `next:build`) and defines no second handover writer or section list. The fresh helper gathers the facts, checks them against Git and writes the file; the manager supplies what only its chat knows, and checks the file before it stops. The owner then confirmed how (own words, in chat, 27 December 2026: "keep 1366 separate and build it first"): #1366 stays its own issue and is built before this one.
- Q14 A handover stops everything (the owner's own words, in chat, 27 December 2026, answering whether to change #1366 so that workers keep running: "No when a handover is written we shut down all workers and archive them so a new start can happen cleanly on any host given / clear etc is only supported on Claude so handover means stop all and we start again fresh"): at every handover, the compaction limit included, the manager stops every worker at a safe point, archives or closes them all, and a fresh manager chat starts new workers on whichever host the owner picks. This replaces the owner's decisions of 21 December 2026 to keep worker chats running through a handover, to hand over with `/clear` on Claude desktop, and to replace only the manager's conversation. No keep-the-workers form, worker takeover, per-host handover method or `/clear` step is part of this design. #1366 is not changed for this, because it already closes every worker and removes the `active` file.

### Assumed, not confirmed

- Q11 Draft acceptance scenario: the design assumes A) Yes, the draft becomes the design's starting point (the owner skipped this question, which is not an acceptance) — step 2: the draft follows the owner's answers to Q1-Q10, Q12-Q14 and the decisions of 21 December 2026 that still stand.

### Open

- Q15 Where the handover is posted: Q7 (private file in the run folder, short comment on the parent) and #1366 as written (the whole handover posted on the parent) disagree. The owner's answer in Q14 settled what happens to the workers and did not mention the posting. The design follows Q7, states the smallest change that gives it, and lists the choice as an open question for the owner. It does not assume that #1366's text changes.

### Draft Acceptance Scenario

> **DRAFT only:** not reviewed by a human; built from the issue and the defaults. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.

#### Narrative

The owner leaves a managed run working for days. When the manager's chat has been summarised so often that it may start skipping rules, it tells the owner. If it goes on too long, it stops the whole run at a safe point, workers included. The owner pastes one line into a new chat, on any host, and a fresh manager carries on with the same work, without asking the owner anything twice.

#### Success Criteria

1. After the 10th compaction the owner gets one message in the manager chat, plus one alert, that names the count and asks for a fresh manager.
2. After the 15th, the manager starts nothing new, gets a checked handover from the dedicated handover prompt and ends its turn with the exact line to restart with. In warn-only mode it repeats no stop and carries on.
3. The fresh manager resumes from the handover. It asks no question the owner already answered, and skips or repeats no workflow step.
4. At a handover every worker finishes and commits its current step and is closed and archived. The fresh manager, on the same host or another one, starts new workers that resume from the branches.
5. The mode and both counts are settings in `package.json`. Every stop (compaction limit, quota, a long wait on the owner, or the owner's own "stop") uses the same handover prompt and layout, and every host states how it counts, or what it does instead.

#### Key Edge Cases

- The limit is reached while the manager is landing or pushing: it finishes that first.
- A worker is waiting on a question when the run stops: the question is saved in the handover before the worker is closed, and the fresh manager asks or answers it once.
- The count cannot be read: the manager says so and falls back to counting in its notes. It never treats "unreadable" as zero.
- A fresh manager chat starts: its count starts at zero.
- The manager finds a gap or mistake in the helper's handover: it is corrected before the manager stops.
- The settings are missing or make no sense (stop at or below warn): the defaults or a clear error apply, never a silent "no limit".
- The owner tells the manager to carry on past the stop: it continues, with the stop limit raised by 5 unless the owner names another number.

#### Process Sketch

- WHEN the manager recovers from a compaction → THEN it reads its count from bkit.
- WHEN the count reaches the warn setting (10) → THEN the owner is warned once and the run carries on.
- WHEN the count reaches the stop setting (15) and the mode is warn and stop → THEN no new work starts, any landing or push in progress finishes, and each worker is stopped at a safe point, closed and archived.
- WHEN the manager is at a safe point → THEN the handover prompt runs in a fresh helper and writes the file, the manager checks it, and a short comment goes on the parent issue.
- WHEN the owner opens a new chat on any host and pastes the restart line → THEN the fresh manager reads the handover, starts new workers from the branches and carries on.
- WHEN the owner says "stop" → THEN the same stop steps and handover prompt run.
