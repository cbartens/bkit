<!-- bkit:anchor
baseSha: ae6295328e940884fb0cffe3a0e4f59657a289e5
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Design: Warn and hand over a manager whose chat was compacted too often

## Related Issues

**Built first (blockers):**

- #1073 — Prepare and install /bkit-manage across all five hosts (open) — https://github.com/cbartens/bkit/issues/1073
- #1366 — Write the manager's handover with its own utility prompt (open) — https://github.com/cbartens/bkit/issues/1366

This issue waits for both. #1366 delivers the handover process that this design uses (§ 6). #1366 does not wait for #1073: it edits the five `manage` files, or their shared source if #1073 has landed. **If** #1366 lands first → Task 5 of #1073's plan compares each `manage` file with its `bkit-manage` copy before it deletes the file, which carries the stop steps over.

**Related:**

- #1347 — Feature: Coordinate milestone workstreams with /bkit-manage (open) — https://github.com/cbartens/bkit/issues/1347
- #1305 — After compaction, re-read rules, workflow and input on all hosts (open) — https://github.com/cbartens/bkit/issues/1305
- #1355 — Wake the manager when a worker stalls, on all five hosts (open) — https://github.com/cbartens/bkit/issues/1355
- #1352 — Assess whether bkit needs a manage CLI command family (open) — https://github.com/cbartens/bkit/issues/1352
- #1348 — Compare native agent teams with separate worker chats (open) — https://github.com/cbartens/bkit/issues/1348
- #1351 — Trial Claude CLI Agent Teams with bkit-manage after quota refresh (closed) — https://github.com/cbartens/bkit/issues/1351
- #1235 — Let the manager replace a worker chat after repeated compaction (closed) — https://github.com/cbartens/bkit/issues/1235
- #1304 — Keep manager rules through compaction and trim its prompt (closed) — https://github.com/cbartens/bkit/issues/1304
- #1300 — A manager's answer can only be recorded as headless or owner (closed) — https://github.com/cbartens/bkit/issues/1300
- #1343 — Suppress repeat owner alerts for unchanged blockers (closed) — https://github.com/cbartens/bkit/issues/1343
- #1240 — Once-per-chat compaction recommendation and signal (1198) (closed) — https://github.com/cbartens/bkit/issues/1240
- #690 — Determine context window and compaction options by host (open) — https://github.com/cbartens/bkit/issues/690

## Acceptance Scenario

Draft, built from the newest `Draft Acceptance Scenario` in `design-grill-1.md`, which the owner has not reviewed. Each changed part has a row in `Decisions`.

### Narrative

The owner leaves a managed run working for days. When the manager's chat has been summarised so often that it may start skipping rules, it tells the owner. If it goes on too long, it stops the whole run at a safe point, workers included. The owner pastes one line into a new chat, on any host, and a fresh manager carries on with the same work without asking the owner anything twice.

### Success Criteria

1. At 10 compactions the owner gets one message in the manager chat and one alert. They name the count, the limits and how to hand over now.
2. At 15 the manager starts nothing new, stops the run, gets a checked handover from the dedicated handover prompt, and ends its turn with the exact line to restart with. In warn-only mode it gives the one warning and carries on.
3. The fresh manager resumes from the handover. It asks no question the owner already answered, and skips or repeats no workflow step.
4. At every handover each worker commits its work at a safe point and is closed. The fresh manager, on the same host or another one, starts new workers that resume from the branches.
5. The mode and both counts are settings in `package.json`. Every host either has its compactions counted from its saved chat or says that the count comes from the manager's notes. An unreadable count is never reported as zero.

### Key Edge Cases

- **Stop during a landing or push:** the manager finishes the landing or push already running, and starts no other.
- **A worker waits on a question when the run stops:** the question is saved before the worker is closed, and the fresh manager asks or answers it once.
- **The count cannot be read:** the manager's own count is used, and the manager says so once.
- **A check was missed and the count jumps past both limits:** the manager goes straight to the stop. Its message covers the warning too.
- **The owner says to carry on past the stop:** the manager continues in the same chat with a higher stop limit. A fresh chat goes back to the configured limit.
- **A compaction or restart interrupts the stop:** the manager finishes the stop. It does not start work again or write a second handover.
- **A part of the stop fails or hangs:** the owner gets an alert that names it.
- **The handover cannot be posted on the parent:** the final message says so. It still gives the restart line, and names the handover file on this computer.
- **The restart line is pasted on another computer:** the fresh manager starts from the posted handover. It names the work that was never pushed, and does not do it again.
- **The restart line is pasted twice on one computer:** the second manager stops and asks before it touches anything.
- **The helper's handover has a gap or a mistake:** it is corrected before anything is posted.
- **The settings make no sense (stop at or below warn):** both defaults apply and the owner is told. There is never a silent "no limit".

### Process Sketch

- WHEN the manager recovers from a compaction, or is about to start a worker → THEN bkit tells it the count and `ok`, `warn` or `stop`.
- WHEN the count reaches 10 → THEN the owner is warned once, and the run carries on.
- WHEN the owner replies `hand over` or `stop`, or the count reaches 15 in warn-and-stop mode → THEN no new work starts, any landing or push already running finishes, and each worker is stopped at a safe point and closed.
- WHEN the workers are closed → THEN a fresh helper writes the handover, the manager checks it, bkit commits the file without a push and posts all of it on the parent, and the manager ends its turn with the restart line.
- WHEN the owner opens a new chat on any host and pastes the line → THEN the fresh manager reads the handover, starts new workers from the branches and carries on.
- WHEN the owner replies `carry on` instead → THEN the same chat continues, with the stop limit raised to 20.

## Out of Scope

- **A second trigger from the after-compaction hook.** The owner chose a command the manager runs (Q1), and decision `1305-compaction-message-stays-fixed-text` keeps run values out of the hook's message. Revisit if real runs show the check being skipped. Deferral `1301-hook-pushed-compaction-verdict`.
- **bkit refusing new work past the stop limit.** Opening a worker chat is a host tool call that bkit cannot refuse, and a wrong count would hold up every worker. Deferral `1301-engine-gate-past-stop-limit`.
- **Counting a worker's compactions.** This is worker replacement (#1235), which the manager handles today with a limit of 3. Deferral `1301-worker-compaction-count`.
- **A limit based on chat size.** The owner chose plain compaction counts (Q5), and no data supports a size limit. The Antigravity App compacts by itself, at about 500,000 tokens. Deferral `1301-context-size-limit-for-rare-compaction-hosts`.
- **Compaction thresholds and host settings.** #690 owns them, and the text on the App's threshold in `.bkit/providers.md` § Context compaction.
- **The stop steps, the closing of workers, and the handover process that workflows and managed runs share.** #1366 builds them, the changes to the workflow handover included. This design adds a reason to stop and the small changes under `Components / Flows` § 6.
- **Keeping workers through a handover.** The owner decided against it (Q14).
- **Other `bkit manage` commands.** #1352 is assessing them.

**Closed by this build:** the older open deferral `1305-compaction-count-warning`, which leaves the count and the warning to this issue.

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| Find the calling chat | `hostChat` (`.bkit/core/engine/commands/workflow/run-facts.ts:831`) | `EXTEND` | Used as it is. It names the host and chat id from the shell, and handles a host started inside another host's shell. |
| Read one chat's compaction count while the chat runs | The live readers `readAntigravityContextSize` and `readOpencodeContextSize` (`.bkit/core/engine/shared/chats.ts:1987`, `:2062`), and the per-host compaction markers in the same file (`:816`, `:998-1062`, `:1205`, `:1317-1364`) | `EXTEND` | A sibling live reader with the same `{ok, reason}` result. It shares each host's file lookup and marker test with the closing telemetry, so that one fix repairs both. |
| Count Antigravity compactions | `agyTranscriptRecords` (`chats.ts:1613`), which ignores them today | `EXTEND` | The transcript holds a `CHECKPOINT` record after each compaction, proven on the CLI (`agy` 1.6.4, decision `1305-d11-antigravity-checkpoint-standin`) and in the App's saved chats (214 records in 161 chats, `design-spike.md` C1). |
| Compare the count with the limits and word the message | `.bkit/core/engine/commands/workflow/compaction-advice.ts` (per-host policy, `formatCompactionSentence`) | `EXTEND` | This module already owns compaction policy and advice, and takes the chat as input, so it stays out of the import cycle. |
| Command that returns the verdict | `bkit context` (`commands/workflow/context.ts`), `bkit counters max` | `EXTEND` | A new verb on an existing noun. `counters` reads only `status.jsonl`, which a manager does not have. The owner chose the name (`Decisions`). |
| Mode and limits in `package.json` | `SEEDED_BKIT_DEFAULTS` (`install/modules/core.ts:652`), `readBkitConfig` (`shared/settings.ts:484`), `invalidAskSettings` with `detectInvalidAskSettings` (`checks/before/repo.ts:246`) | `EXTEND` | One more block in the same shape. Missing keys are added on upgrade, so no migration is needed. |
| Write, check, commit and post the handover | `bkit-utility-manage-handover` and `bkit workflows handover` for a managed run (#1366, not built yet) | `EXTEND` | Q13. There is no second writer, section list or posting route. |
| Stop the run | The stop steps #1366 adds to the manager workflow | `EXTEND` | One form for every stop (Q3, Q14). The compaction limit is one more reason to run them. |
| Resume from a handover | § Set up the run step 4 ("The latest handover wins") and § Watch and recover context step 5 in the `manage` prompt, moved into `bkit-manage.md` by #1073, and the `Restart` section of #1366's handover | `EXTEND` | Three lines join the `Restart` section, which the fresh manager reads once. The set-up sentence says what counts as a handover (§ 5). |
| Notice a stop that hangs | The 25-minute watchdog in § Watch and recover context step 1, and #1366's 30-minute limit for a worker that does not report | `EXTEND` | Used as they are. #1366 stops the timers only in its last step. |
| Notice a second manager | The run's `active` marker, which set-up creates and #1366's last stop step removes | `EXTEND` | Its presence already says that a manager on this computer has the run. |
| Alert the owner | § Reports and finish step 5 of the `manage` prompt | `EXTEND` | Used as it is (Q9). |

No row is `NEW`.

## Architecture

**Principle:** the engine counts, compares and words the message, because each has one right answer (goal `Engine over agents`). The manager acts on the verdict. The engine stores nothing.

```text
host's saved chat ──> live count reader (shared/chats.ts)
                              │
package.json settings ──> verdict + message (compaction-advice.ts) ──> bkit context compactions
                              ▲                                               │
manager notes: last `mark` ───┘                                               ▼
                                                              bkit-manage workflow acts:
                                                              ok → carry on
                                                              warn → chat message + one alert
                                                              stop → #1366's stop steps
                                                                       │
                                               bkit-utility-manage-handover (#1366)
                                                                       │
                                          docs/plans/{YYYYMM}/logs/{FID}/manage-handover.md
                                                                       │
                                          bkit workflows handover (#1366):
                                          check → local commit → whole text on the parent
                                                                       │
                                          fresh manager chat, any host, new workers
```

**Boundaries:**

- **Command:** read-only. It reads only the calling chat's saved files. It prints no chat text, chat id or path, only the chat's existing one-way fingerprint (`chatFingerprint`, `chats.ts:160`).
- **Workflow:** `.bkit/core/workflows/bkit-manage.md` (created by #1073) holds the check points, the action for each verdict and the `carry on` rule. It already holds #1366's five short stop steps, because only the manager can message and close workers. This issue adds to them only the stop record and the failure alert (§ 4). The full stop procedure and the restart order stay out of it (the owner's decision in #1366).
- **Handover:** #1366 owns the prompt, its sections, the file, the check, the commit and the comment (§ 6). This issue adds the restart instructions to the handover's `Restart` section, which is read once.
- **`active` marker:** its meaning does not change. It exists while a manager on this computer has the run, and #1366's last stop step removes it.

**Security:**

- The chat id comes from the environment, so it is checked against `SESSION_ID` before it is used in a path or query, as the existing live readers do.
- The handover is posted in full. Only secrets and what the repository's own rules keep out are left out. In this repository that is consumer names (`docs/security.md` § Public repo content, `.agents/rules.md` § Repo Authoring, **Consumer names**).
- Anyone can comment on a public issue, and a handover steers a whole run. A comment therefore counts as a handover only when an account that bkit posts with in this repository wrote it (§ 5).

**Build order:** #1366 and #1073, in either order, then this issue. The engine half (reader, verdict, settings, command) touches no file of theirs, but it ships in the same build, because nothing calls it before the workflow half exists.

## Data Model

### Settings (`package.json`)

```json
"workflows": {
  "manage": {
    "comments": "compaction: limits on how often the manager's chat may be summarised, because each summary loses detail; read at every check, so not fixed when a run starts; stop: true = warn, then stop the run with a handover, false = warn only; warnAt / stopAt: number of compactions, stopAt above warnAt. Read .bkit/providers.md § Context compaction.",
    "compaction": { "stop": true, "warnAt": 10, "stopAt": 15 }
  }
}
```

- `warnAt` and `stopAt` are whole numbers of 1 or more, and `stopAt` is above `warnAt`.
- **If** either count is invalid, or the pair is in the wrong order → both defaults apply. A pair that is half default could still be wrong.
- **If** `stop` is not true or false → `true` applies.
- In each invalid case, `bkit check` shows an advisory and the command's message says that the defaults are in use.
- The command reads the settings on every call, so a change by the owner takes effect at the next check. The shared comment above all `bkit.workflows` blocks says that limits "are fixed when a run starts" (`install/modules/core.ts:682`), so this block's own comment states the difference.

### Command result

`bkit context compactions [--mark=<value>] [--after-compaction] [--stop-at=<n>]`

<!-- prettier-ignore -->
| Field | Meaning |
| --- | --- |
| `verdict` | `ok`, `warn`, `stop` or `unreadable` |
| `count` | Compactions of this chat, or `null` when unreadable |
| `source` | `host` (saved chat), `notes` (the manager's last mark) or `null` |
| `reason` | Why the host count was not used, or that a mark from another chat was ignored, or `null` |
| `warnAt`, `stopAt`, `stop` | The limits and mode applied, a raised limit included |
| `carryOnAt` | The stop limit to use if the owner says `carry on` |
| `message` | Text for the owner's chat. Filled for `warn`, `stop` and `unreadable`, for a count from the notes and for invalid settings. Else `null` |
| `alert` | Text for the push alert at `warn`, under 200 characters. Else `null` |
| `note` | One line for the manager notes: verdict, count, source, reason and `mark={mark}` |

Exit codes: 0 for `ok`, `warn` and `stop`. `unreadable` has its own code from the 3 to 79 range (`commands/lib.ts`), so that it can never be read as `ok`. A `--stop-at` at or below the current count is a usage error that names the count.

**Failure record:** every result that is not a clean host count also prints one line on stderr, `[bkit-context] compactions: {verdict} count={n} source={source} reason={reason} chat={fingerprint or none}`. The manager appends `note` to its timed notes at every check, and the wave report counts the checks that did not use the host's count.

### The mark

`mark` is `{chat fingerprint}/{count}/{raised stop limit, or empty}`, for example `fp:0123456789ab/14/20`. The separator is `/`, because a fingerprint already contains a colon. The mark is the only thing carried between calls, and `--mark` takes the one in the newest `note`.

**It belongs to one chat.** The command ignores a mark whose fingerprint is not the calling chat's, and says so in `reason`. A fresh chat therefore starts at its own count and the configured limits, even if it passes the old mark. **If** the host gives no chat id → the fingerprint is `nochat`, and the count comes from the notes.

**Which count is used:** a readable host count wins, even when the mark is higher.

<!-- prettier-ignore -->
| Host count | With `--after-compaction` | Without it |
| --- | --- | --- |
| 1 or more | Host count | Host count |
| 0 | Mark's count plus 1, `source: notes` | Mark's count when it is 1 or more, `source: notes`. Else 0 from the host |
| Unreadable, or no chat id | Mark's count plus 1, `source: notes` | Mark's count, `source: notes`. Without a mark: `unreadable` |
| Cursor (listed by name until its marker is proven) | Mark's count plus 1, `source: notes` | As the row above |

- A missing mark counts as 0 in the `plus 1` cells.
- An `unreadable` result returns a mark with the count 0, so the next call counts on from there with `source: notes`, and the owner has been told.
- **Losing the mark is safe where the host's count is readable.** Only a raised limit falls back to the configured one. Where the count comes from the notes, the manager uses the newest `note` line that it still has.
- **In a notes count, a repeated recovery check adds 1 too many.** The stop then comes early, never late.

### Files

<!-- prettier-ignore -->
| File | Change |
| --- | --- |
| `docs/plans/{YYYYMM}/logs/{FID}/manage-handover.md` in the main checkout | No change to the file that #1366 delivers. `{FID}` is the parent's. Each stop overwrites the file. Git and the comments keep the earlier handovers. |
| `{RUN_DIR}/notes.md` | Gains the `note` lines, and the lines `Stopping: {time} · {chat fingerprint} · {reason}`, `Stopped: {time} · {chat fingerprint} · {comment link, or "not posted" and the file's path}` and `Managing: {time} · {chat fingerprint} · stop limit {n}`. `{time}` is in UTC, so that it compares with the time of a file. |
| `{RUN_DIR}/active` | No change. |

No database, ledger or `status.jsonl` change.

## Components / Flows

### 1. Live count reader (`shared/chats.ts`)

- Opens the one chat that the id names, not every chat on the machine.
- **Codex:** one chat can span several files, and only the first carries the chat's id in its file name.
  - Find every file whose first line holds the chat's id in `session_meta.id`.
  - Order them by `history_base.end_ordinal_exclusive`, leave out the rows that a later file replaces, and add up the `compacted` rows. The current rule stays that the higher of `compacted` and `context_compacted` counts (`chats.ts:1062`).
  - The closing telemetry uses the same lookup. Today it keeps only the biggest file, and read 6 for a chat with 18 compactions (`design-spike.md` C2).
  - **Cost:** about 4 seconds here, because the first line of all 3,684 local files is read.
- **OpenCode:** a forked chat counts with the compactions it copied from the first chat, because its model works from that copied summary. The closing telemetry keeps counting only what happened since the fork.
  - **Cost:** 7.65 seconds here, because each read first copies the 4.2 GB database. The count itself takes 0.18 ms.
- **Cursor:** the count comes from the notes, by name. None of the 97 readable local chats holds a summary marker, so nobody has seen the marker work. A passed trial removes the name, and can follow at any time (`Risks & Open Questions`, Cursor).
- Counts the main chat only, never its subagents.
- Reads Claude and Codex files line by line, compressed Codex files (`.jsonl.zst`) included, so that a very large file cannot turn into a count of 0. Today's whole-file readers return no records when the read fails (`chats.ts:220-251`).
- Returns 0 only when the chat was found and held at least one record. Otherwise it returns a reason.
- Counts automatic and manual (`/compact`) compactions alike, because both replace detail with a summary.

### 2. Verdict and message (`compaction-advice.ts`)

- `count >= stopAt` with `stop: true` → `stop`. Else `count >= warnAt` → `warn`. Else `ok`. The test is "at or above", because a check can be missed.
- `carryOnAt` = the higher of the current stop limit and the current count, plus 5.
- The message names the count and limits, says what the owner can reply (`hand over`, or `carry on` at the stop), and adds the window note the owner decided on 21 December 2026:
  - The limits were measured at a configured compaction window of 300000 tokens.
  - This repo's configured window (`bkit.providers.autoCompactWindow`), and whether to hand over sooner or later. There is no note within about 10% of 300000.
  - On a host that does not use the configured window (`compactionStateFor` is not `native`), it says that the host compacts at its own size. The Antigravity App does so at about 500,000 tokens, so there it says to hand over sooner. Where the size is unknown, it says that it cannot tell which way to adjust.
- In warn-only mode the message and the alert say that the run does not stop by itself.
- `alert` opens with `Waiting on you:`, as the existing alert rule asks.

Example at the warning, in a repo with the default window:

> **This manager chat has been compacted 10 times.** Each time it loses some detail, and it stops the run by itself at 15. Reply `hand over` to stop the run now and continue with a fresh manager, or leave it running.
> These limits were measured with a configured compaction window of 300000 tokens. This repo's configured window is **400000**, so each compaction here covers more work and loses more of it. Hand over sooner than the count suggests.

Its alert:

> Waiting on you: this manager chat was compacted 10 times and stops the run at 15. Reply `hand over` there for a fresh manager, or leave it running.

### 3. When the manager runs the check (`bkit-manage.md`)

- **At set-up**, where the manager creates `active`. The result gives it the chat's fingerprint and first mark, and it writes its `Managing:` line there. Every manager chat does this, whether or not it starts from a handover.
- **After every compaction**, as the last action of the existing recovery step (rules file, workflow file, manager notes, then the check), with `--after-compaction`. The recovery step also runs after a restart. The flag stays off then, because nothing was compacted.
- **Before it starts or briefs a worker.** The count only grows, so this catches a recovery check that was skipped.
- It appends the returned `note` to the manager notes each time.
- The line "**One manager:** Keep this chat and its model for the whole run, including after compaction." becomes: keep this chat and its model until the run ends, the check says `stop` or the owner says `hand over`.

What it does with the result:

- **Any `message`** → send it in the chat, once per verdict. A count from the notes is explained only once in a chat. The manager notes record what was sent, as they do for alerts today, so a message that failed to send is sent again.
- `ok` → carry on.
- `warn` → send `alert` once through the existing alert route.
- `stop` → always send the message, then run the stop steps (§ 4).
- `unreadable` → carry on. The next check counts from the notes.
- **Any other exit** (a crash, or a call the host refused) → note the exit code, add 1 to the last noted count after each compaction, and act on that number with the configured limits. Tell the owner once.

### 4. Stopping the run

A `stop` verdict and the owner's `hand over` run the stop steps that #1366 adds to the workflow for every other stop. #1366 already covers these parts, and this design does not repeat them:

- what each worker does before it is closed, and the 30-minute limit for one that does not report
- questions that exist only in a worker's chat
- a helper that cannot run
- the check, the commit and the posting of the handover, with the fallback when the engine cannot reach the tracker
- the removal of `active`, the timers and the final message

The compaction stop lets only the landing or push that is already running finish. Queued landings wait for the fresh manager.

**An interrupted stop.** The manager writes a `Stopping:` line in its notes before the first stop step, and a `Stopped:` line after the final message. Each line names the chat by the fingerprint in its newest mark. Recovery already reads the tail of the notes. It looks at the newest of the `Stopping:`, `Stopped:` and `Managing:` lines:

- **`Managing:` by this chat** → work normally.
- **`Stopping:` by this chat** → start nothing new, and continue at the first stop step whose result is missing:
  - **Workers:** done when they are closed.
  - **Handover file:** done when `manage-handover.md` is newer than the line and passes `--check` (§ 6). An older file belongs to an earlier stop. An older or incomplete file is written again.
  - **Commit and post:** run the handover verb again. It commits only a changed file, and does not post a text again that is among the parent's last five comments. **If** the notes record a refusal → do not post again.
- **`Stopped:` by this chat** → do nothing except record an answer the owner gives where its question lives, or carry on (below).
- **A line by another chat** → another manager has the run. Do nothing, and tell the owner.

**A stop that stalls.** Three things stop it from being silent:

- The `stop` message goes to the owner's chat before the first stop step.
- The 25-minute watchdog keeps running until #1366's last stop step.
- **If** a stop step fails, or is still open when the watchdog fires (for a worker: after its 30 minutes, when it still cannot be closed) → send one alert that names the step, then go on with the next step that can run.

**A post that is refused or fails.** A host has refused to post a full handover before (`design-input-1.md:197`).

- The handover is not shortened for it.
- **If** a host refuses the command or the post → the manager records it in its notes and does not get around the refusal another way.
- **If** the handover is still not on the parent, or the parent is a milestone, which has no comments → the final message says so and names the file. The restart line then works only on this computer, until the commit with the file is pushed.

**Carry on (Q10).** When the owner says `carry on` during or after the stop:

1. **If** this chat has written `Stopped:` and `active` exists again → say that another manager has the run, and stop here.
2. Create `active` again if it is gone, and write a `Managing:` line with the new stop limit.
3. Run the check with `--stop-at` (`carryOnAt`, or the owner's number) and the newest mark.
4. Keep the workers that are still open, and start new ones from the branches of the closed ones.

### 5. Restarting with a fresh manager

The restart line has the form of a workflow's resume line. It is the last line of the handover, and the final message repeats it beside the link to the comment:

> Stopped by the compaction limit. `/bkit-manage 1094` resumes from this handover (on Codex: `$bkit-manage 1094`).

The line needs no link, because set-up reads the parent and finds the handover there. The file is written before its comment has a link.

**Which handover counts.** The set-up sentence "The latest handover wins" becomes: the newest complete manager handover on the parent wins, even over one that the owner names.

- It is a comment with the title `# Managed Run Handover`, written by an account that bkit posts with in this repository. Anyone can comment on a public issue, and a handover tells a manager what to do next, so a text by someone else must not steer the run.
- The newest one wins because an old link would bring back an old state.
- **If** the newest `Stopped:` line in `notes.md` says "not posted" → the file that it names wins.

The comment opens with a `###### bkit:generated` line. That line hides it only from workflows that prepare their own input with `bkit issues text`. The manager reads the parent through the tracker MCP, which returns every comment, so it finds the handover.

The handover's `Restart` section opens with three lines for the fresh manager. They sit there because they are read once, not on every turn:

1. **If** `active` exists → another manager may have this run. Ask the owner, and change nothing until they answer. **Else** → create `active` before anything else, then follow set-up.
2. **If** `notes.md` exists → keep it and append to it. Take the run settings from `Run`, not from the defaults. A compaction `note` or alert recorded before this handover belongs to the old chat, so do not pass its mark.
3. **If** a commit under `Unpushed` is missing from this checkout → ask the owner to push it from the first computer, and start no work until it is there. **If** only a worker's branch, its SHA or its listed uncommitted files are missing → name them to the owner, leave that issue alone and carry on with the rest.

**If** the newest handover is missing or cut short → the fresh manager tells the owner, and works from the newest complete one, else from `notes.md`, the tracker and the branches, as the existing recovery step does.

The first line is what stops two managers on one computer: the first fresh manager creates `active`, so a second paste finds it. A paste after `carry on` finds it too.

**On another computer.** The comment carries the handover there, but not these:

- branches and `dev` commits that were never pushed, and uncommitted files
- the run folder: `notes.md`, the alert history and the full text of a question that the handover only lists
- `active`, so a manager that still runs on the first computer is not noticed

The third line above covers the first item. To move a whole run, the owner has the branches pushed before the restart. The stop steps push nothing, as #1366 says.

### 6. What #1366 delivers, and what this issue adds

**#1366 delivers one handover process for workflows and managed runs**, and this issue uses it as it is:

- the file `docs/plans/{YYYYMM}/logs/{FID}/manage-handover.md`, committed locally and not pushed
- `bkit workflows handover` with the value `manage`: `--check` says whether a handover is complete, and `--post` commits it, posts all of it on the parent and never posts the same text twice
- the two handover prompts with the same rules, opening and ending. The last section is `Restart`, and its last line is the restart line.
- a final message with the link to the comment and the restart line
- the test that fails when the two handovers drift apart

**This issue adds only these changes**, in `bkit-manage.md` and `bkit-utility-manage-handover`:

<!-- prettier-ignore -->
| Change | Where | Why |
| --- | --- | --- |
| Write `Stopping:` first and `Stopped:` last, and alert when a step fails or hangs | The stop steps | § 4 |
| Open `Restart` with the three lines of § 5 | Prompt | § 5 |
| Say which handover counts | Set-up, "The latest handover wins" | § 5 |

### 7. Per host

A handover works the same way on every host: close every worker, post the handover on the parent, then paste the restart line into a new chat. No host needs its own handover method. Another host on the same computer finds everything. Another computer finds only what was posted or pushed (§ 5). The table goes in `.bkit/providers.md` § Context compaction.

<!-- prettier-ignore -->
| Host | How it counts | Shown from inside a live chat | Not yet tested |
| --- | --- | --- | --- |
| Claude CLI | Saved chat, `compact_boundary` | Yes. A new id starts at 0. `--continue` and `--resume` keep the id and the count. | None |
| Claude desktop | Same | No probe result | The count from its shell |
| Codex CLI | Saved chat, `compacted` rows across all files of the chat | Yes. A new chat starts at 0. | None |
| Codex desktop | Same | No. Its saved chats count correctly from outside. | The count from its shell |
| OpenCode | Saved chat, `compaction` rows | Yes. A new chat starts at 0. | None |
| Antigravity CLI | Saved chat, `CHECKPOINT` records | The id and the count, yes. A new chat starts at 0. | bkit's own chat lookup (`hostChat`) |
| Antigravity App | Same. It compacts by itself, and two chats reached 11. | No. Its saved chats count correctly from outside. | The count from its shell |
| Antigravity IDE | Same, with 2 records in 1 chat as the only data | No | The count from its shell |
| Cursor | Manager notes | No. The probe needs a login. | The summary marker. A later trial can test it (`Risks & Open Questions`, Cursor). |

**Reaching bkit on Antigravity:** its shell can read its own saved chat, but nothing outside the workspace. The manager's workspace is the main checkout, so it calls that checkout's own `node_modules/.bin/bkit`. A bkit on `PATH` from outside the workspace cannot be relied on there.

**Closing workers:** § Host tools of each host says how, and #1366 uses it. Claude desktop and Codex desktop can archive a worker. The Codex CLI, OpenCode and Antigravity only stop it. On Cursor no agent tool is confirmed, so the owner closes each worker, and the final message names them. A worker that reported has committed by then and starts nothing new.

### 8. Docs, permissions and word limits

- **Docs:** `.bkit/core/.bkit/cli.md` (the verb), `providers.md` § Context compaction (counting, limits, the table above), `workflows.md` (manager entry), `docs/observability.md` (the `[bkit-context]` line).
- **Permissions:** the command must run without a prompt on every host, because a refused check would look like a skipped one. No host needs a new allow rule today (`design-review-1.md`).
- **Word limits:** `pnpm bkit:text:ceiling check` passes only when the word count equals its ceiling, and no room is left. The build therefore has a step in which the owner approves the raise in chat. The workflow's header also stays under 20,000 characters, so the check goes in the recovery section.
- **Record for tuning:** the wave report states the count at each warning, stop and `carry on`. The 10 and 15 rest on one run, and this is the missing data.

### 9. Checks

<!-- prettier-ignore -->
| What | How |
| --- | --- |
| Codex chat in one, two and three files, with replaced rows, in the live reader and the closing telemetry | Unit, on fixtures |
| Missing, empty, half-written, unreadable, compressed and very large chat files: a count or a reason, never a false 0 | Unit, on fixtures |
| Forked OpenCode chat: the live count includes the copied compactions | Unit |
| Every cell of the count table, a repeated recovery check, a restart with no compaction, a foreign mark and `nochat`. The `0 without the flag` cell was not part of the spike. | Unit |
| Verdicts at 9, 10, 14, 15 and 21 in both modes, `carry on` at 15 and 21, invalid settings, and the alert's length | Unit |
| The count from a live shell on Claude desktop, Codex desktop, the Antigravity App and the IDE, and the command running without a prompt on every host | By hand, in throwaway chats |
| One full stop and restart from the posted comment on one host, with an older `manage-handover.md` from an earlier stop, an interruption between writing and posting the handover, and a second paste of the restart line | By hand, on a throwaway run |
| A stop whose handover is not posted, restarted from the file. A restart from the comment in a second clone, which stands for another computer, with one branch and one `dev` commit not pushed | By hand, on a throwaway run |

#1366 tests the shared handover process itself, and holds the check that the two handovers stay the same.

## Decisions

"Step" is the `Decision order` step that decided.

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| The engine returns the count, the verdict and the owner's message | Print only the number and compare in the workflow text; count in the notes only | Step 6, `Engine over agents`: the comparison has one right answer, and the chat that is losing detail should not make it. Q1 ruled out the notes-only count. |
| No stored state. One engine-written `note` line in the manager notes carries the last count and a raised limit | A state file in the run folder (brainstorms 1 C and 2 A); loose notes entries that the manager words itself (brainstorms 1 A and 3 A) | Step 5, fewest moving parts: no file to create, reset or clean up. The same line is the record of a failed count. The fingerprint in the mark keeps a raised limit out of the next chat. |
| **A handover stops everything (Q14).** Every worker is closed, and a fresh manager on any host starts new ones from the branches | Keep the workers and replace only the manager's conversation, with `/clear` on Claude desktop | Step 2: the owner's newer answer. It replaces the owner's decisions of 21 December 2026 ([keep the worker chats](https://github.com/cbartens/bkit/issues/1301#issuecomment-7898005672), [`/clear` on Claude desktop](https://github.com/cbartens/bkit/issues/1301#issuecomment-7898351991), and one rule for every host in the comment after it). |
| **#1366 stays a separate issue and is built first (Q13)** | Merge it into this issue | Step 2: the owner's answer. |
| **The whole handover is posted on the parent, as #1366 says.** Decision `1301-whole-handover-posted-on-parent-issue` | A private numbered file with a short comment, changed in this issue or built into #1366 from the start | Step 2: the owner's answer of 28 December 2026 (`design-answers-1.md`). It replaces the owner's Q7 answer. |
| **The manager's handover and the workflow handover work the same way, and #1366 builds that from the start.** Both have a file in Git and a comment that carries all of it. This issue only uses the result (§ 6). Decision `1301-manager-and-workflow-handover-work-the-same-way` | Match the content only, and keep the manager's file in the private run folder without a link; build the alignment in this issue | Step 2: the owner's answers of 28 December 2026 (`design-answers-1.md`, and "update 1366 so both handovers are aligned from the start"). |
| The restart line is `/bkit-manage {PARENT}` without a link | A line that names the posted comment | Step 2: a workflow's resume line has the same form. Set-up finds the newest handover by itself, and the final message gives the link beside the line. |
| **The command is `bkit context compactions`.** Decision `1301-compaction-verdict-command-is-bkit-context-compactions` | `bkit manage compactions` | Step 2: the owner's answer of 28 December 2026 (`design-answers-1.md`). It leaves the question of a `bkit manage` family to #1352. |
| An interrupted stop knows its own handover by the time in the `Stopping:` line and by #1366's `--check` | Numbered files; a marker inside the handover | Step 5, fewest moving parts: the line and the check are needed anyway, and #1366's verb does not post the same text twice. |
| The newest complete handover wins, and a comment counts only from an account that bkit posts with in this repository | Always the handover that the owner names; the newest comment by anyone | Step 1: anyone can comment on a public issue, and a text by someone else must not steer a run. An old link must not bring back an old state. |
| Work that is missing on another computer is named to the owner, and never done again there | Push every branch at each stop | Step 2: #1366 starts no push during a stop. |
| A readable host count wins over the mark. The added 1 applies only where the host's count is unreadable, is 0 after a compaction, or belongs to Cursor | The mark as the lowest possible count | Step 3: the spike disproved the other rule (`design-spike.md` C3). It warned at 9 real compactions and stopped at 14. |
| Codex files are found by `session_meta.id`, in the live reader and the closing telemetry | One file by its name; the biggest file | Step 3: the spike disproved both (C2). They read 10 and 6 for a chat with 18. |
| A forked OpenCode chat counts the compactions it copied | Count only since the fork, as the telemetry does | Step 6, `Quality code out`: the model works from the copied summary, so its detail is already lost. This is a judgement, not a probe result. |
| The manager notes decide whether a message was already sent | The mark decides, and the command fills `message` only once | Step 2: the existing alert rule records each alert and retries a failed one. A warning lost between the check and the alert is sent again. |
| No extra step for `claude --continue` and `--resume` | A separate reason, and a comparison of chat ids | Step 3: the chat id and the count stayed the same in both cases on the CLI (C7). |
| A failed count goes to stderr, the manager notes and the wave report | A friction row as well | Step 5: the owner is told in chat at the same moment, and the command stays read-only. |
| Three lines in the manager notes mark a stop, and `active` shows that a manager has the run | A lock file for the manager; a `Taken over:` line; editing the parent comment | Step 5: both files exist already. The lines let an interrupted stop continue, and `active` stops a second manager. |
| The limits are checked after a compaction and before a worker starts. The check at set-up only names the chat | Recovery only; before every decision; a hook | Step 5. Recovery alone fails when it is skipped, and the count changes only at a compaction. Step 2 rules out the hook (Q1, `1305-compaction-message-stays-fixed-text`). |
| A new verb, although #1073 says "existing commands only" | No command | Step 2: Q1 is the owner's newer answer. It replaces that part of `1073-bkit-manage-non-step-workflow-on-existing-commands` for this one verb. |
| Settings at `bkit.workflows.manage.compaction` with `stop`, `warnAt`, `stopAt` | A `mode` string; a top-level `bkit.manage` block; `ask` | Step 2: Q12 asks for the shape of the neighbouring blocks, whose switches are booleans. `ask` would be wrong, because neither value asks a question. |
| Invalid settings use both defaults, with an advisory | Refuse to run, as `escalate` does | Step 6, `Runs finish unattended`: a typo must not stop a run, and 10 and 15 still protect it. |
| The window note keeps 300000 as its reference | Compare with today's default of 400000 (brainstorm 3) | Step 2: the owner decided the note on 21 December 2026, and the counts were measured at 300000. A default install therefore sees "hand over sooner", which is true. |
| Restart instructions go in the handover's `Restart` section, and the stop steps stay #1366's | Write both into the manager workflow | Step 2: the owner decided in #1366 to keep the full procedure out of the `manage` text, because that text is sent on every turn. |
| "Safe point" means the landing or push already running, and no other | Finish all queued landings | Step 1: with three builds landing in turn, the stop could be put off for hours, against Q2. |
| Antigravity gets no size-based limit | Trigger on chat size | Step 2: Q5 chose plain counts. |
| **Changed from the draft:** the warning tells the owner to reply `hand over` | Give a restart line at the warning, as the suggested wording of 21 December 2026 does | Step 1: no handover exists yet at the warning, so a restart line would point to nothing. |
| **Changed from the draft:** the warn-only wording in Success Criterion 2 | "Repeats no stop and carries on" | Step 1: warn-only mode has no stop to repeat. |
| **Changed from the draft:** Success Criterion 5 covers the count rule and drops the list of stops | Keep the list | Step 2: the other stops belong to #1366, and "never zero" is the promise that protects the owner. |
| **Changed from the draft:** new edge cases (missed check, interrupted stop, stalled stop, handover not posted, another computer, two managers), and `carry on` in the process sketch | Leave them out | Step 1: each one breaks a success criterion if it is not handled. |
| **Changed from the draft:** a worker "commits its work at a safe point" in Success Criterion 4 | "Finishes and commits its current step" | Step 2: #1366 lets the running command finish and closes a worker after 30 minutes without a report. A whole step can take hours. |
| **Extends Q10:** a raised limit is at least 5 above the current count | Always the old limit plus 5 | Step 2: the owner's answer of 28 December 2026 (`design-answers-1.md`, which gives no decision key). At a count of 21, "15 + 5 = 20" would stop again at once. At 15 the result is the owner's 20. |
| Cursor stays on the notes count for now, and this build does not wait for a Cursor login | The owner logs in before the build, and two summaries in one chat are tested | Step 3: the spike found that Cursor has to use the notes count until its summary marker is proven (`design-spike.md:346`), so the design is the same with or without a login now. |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| **Stateless verdict command, asked at fixed points** (all three brainstorms) | `KEPT` | The selected approach. The least to build and maintain, it works the same way on five hosts, and it follows Q1. |
| **Small per-chat record in the run folder** (1 C, 2 A) | `MERGED` | Its two benefits, one warning per chat and a raised limit that ends with its chat, move into the manager notes. The file itself is dropped. |
| **Premortem mitigations** (3) | `MERGED` | Layered onto the selected approach: proof of a read, one chat by id, at-or-above limits, bounded safe point, a noted stop, check before posting. |
| **Count-only command** (1 B) | `REJECTED` | The comparison, settings check and window note would sit in text that is sent on every turn, and be done by the chat that is losing detail. |
| **Host hooks push the verdict** (2 B, 3 C) | `REJECTED` | Reverses Q1 and `1305-compaction-message-stays-fixed-text`. It would run in every chat and still not cover every host. Deferred as a second trigger. |
| **Engine refuses work past the limit** (2 B, 3 B) | `REJECTED` | It cannot stop the manager from opening a worker chat, and a wrong count would hold up every worker. Deferred. |
| **Disposable manager, fresh context every round** (2 C) | `REJECTED` | Replaces the manager workflow, contradicts Q2, Q5 and Q12, and pays about 108k start-up tokens each round. |

## Trade-offs Accepted

**Stateless verdict command:**

- **Gain:** nothing to reset or clean up, one reader per host shared with the closing telemetry, and the same answer when a person runs the command by hand.
- **Sacrifice:** the manager can still forget to run it. The second check point lowers that risk but does not remove it, as a hook might on some hosts.

**One line in the notes instead of a state file:**

- **Gain:** no new file with its own lifecycle, and a stale mark is ignored by itself.
- **Sacrifice:** the manager has to copy one line. If it loses the line, a raised limit may lapse.

**A readable host count always wins:**

- **Gain:** a repeated check or a restart no longer pushes a correct count up.
- **Sacrifice:** a host count that stops rising above 0 is no longer noticed. Cursor is listed by name for that reason.

**Every handover closes the workers (Q14):**

- **Gain:** one procedure on every host, no per-host trials, and the fresh manager can run on another host.
- **Sacrifice:** each worker pays its set-up again, and repeats the part of a step that it had not committed.

**The whole handover on the parent:**

- **Gain:** the owner can read the handover on a phone, and a fresh manager can start from it on another computer.
- **Sacrifice:** internal details of the run, such as branch names, the queue and quota readings, become public where the parent is public. A host may also refuse the post.

**A stop that waits for the owner (Q2):**

- **Gain:** a chat that has lost a lot of detail makes no more decisions.
- **Sacrifice:** if the stop comes overnight, nothing moves until the owner pastes the restart line. Warn-only mode is there for an owner who prefers the other risk.

## Risks & Open Questions

**Risks and assumptions:**

- **Acceptance scenario:** the owner skipped the question about the draft (Q11), so it is assumed, not confirmed. The plan's confirmation step has to cover it.
- **Major change:** ending "keep this chat for the whole run" changes how a managed run works. The owner chose it in Q2, and approves the wording with this design.
- **The fresh chat starts at 0:** a new chat has a new id, so its count starts at 0 and an old mark is ignored. The spike showed this on the four CLIs it could run (`design-spike.md` C6, C12).
- **Still untested:** the count from a live shell on Claude desktop, Codex desktop, the Antigravity App and the IDE. **If** one of them gives no chat id or cannot read its files → that host counts from the notes and says so.
- **Antigravity App:** each of its compactions covers far more work than the 300000-token window the limits were measured at, so 10 may come late there. The message says to hand over sooner.
- **Host formats change:** if a host renames its compaction record, a new chat's count stays 0. The command then counts from the notes and gives the reason, and the fix is in one reader. If the rename happens in the middle of a chat, the count stops rising and nobody is told.
- **The count is not proof:** 10 and 15 come from one run with slips, at a smaller window. The wave report collects the data to judge them again.
- **An interrupted stop:** the `Stopping:` line lets the manager finish it. **If** the manager's chat dies for good in the middle → `active` stays, and a new chat asks the owner before it takes the run.
- **A stalled stop:** the watchdog and the failure alert cover it while the manager's chat is alive. A host prompt that waits for the owner still holds the chat, as it does today.
- **Two managers:** `active` stops the second one on the same computer. Two pastes in the same minute could still both find it missing, and a manager on another computer never sees it. The same holds for `carry on` in the old chat after a restart on another computer. This is accepted, because the owner pastes the line by hand.
- **Another computer:** unpushed branches and commits, uncommitted files and the run folder do not travel with the comment (§ 5). The fresh manager names missing work and does not redo it, so that work waits for a push from the first computer.
- **A refused post:** the host that refused a full handover did so because of internal workflow detail and test evidence (`design-input-1.md:197`). The handover is still posted in full, so a refusal can happen again. The final message then names the file, and the run can only restart on this computer until the commit with the file is pushed.
- **A host that gives no chat id:** the count comes from the notes, and one chat cannot be told from another. The `Restart` section therefore tells the fresh manager not to pass an old mark.
- **Slow checks:** a check took about 4 seconds on Codex and 7.65 seconds on OpenCode here, and grows with the number and size of saved chats. It runs only at set-up, after a compaction and before a worker starts, so this is accepted.
- **Cursor:** will the owner log in to the Cursor command line so that its counter can be tested? Settled: Cursor stays on the notes count for now, and nothing waits for a login.
  - **Step:** 3. Cursor has to use the notes count until its summary marker is proven, so the design is the same whether or not the owner logs in now.
  - **Evidence:** `docs/plans/202612/logs/1301-warn-hand-manager/design-spike.md:346`.
  - **Accepted risk:** if the manager forgets to note a compaction, the warning and the stop come late on Cursor.
  - **Later trial:** it can follow at any time. The owner runs the real Cursor CLI by its full path with `login`, because the plain `cursor-agent` command on this Mac now starts Grok Build. Then two summaries are tested in one chat. A pass only removes Cursor's name from the list of hosts that count from the notes. Deferral `1301-cursor-summary-marker-trial`.
  - An owner answer overrides it.

**Open questions:**

None. `Decisions` records the owner's answers of 28 December 2026.

## Review Findings

Disposition of the 25 findings in `design-review-open.md`: 21 applied, 2 resolved by removal, 2 rejected.

<!-- prettier-ignore -->
| Finding | Disposition | Where, or why not |
| --- | --- | --- |
| D1-1 | Applied | § The mark: a readable host count wins (spike C3) |
| D1-2 | Rejected | It did not reproduce. `--continue` and `--resume` keep the id and the count on the CLI (spike C7), and the sentence it cites is about MCP servers, not the shell. |
| D1-3 | Applied | § 7 Per host, `Out of Scope`, `Reuse & Prior Art` |
| D1-4 | Applied | `Boundaries`, § 4, § 5. The stop steps stay #1366's, and the restart lines go in the handover. |
| D1-5 | Applied | § 8, Word limits |
| D1-6 | Applied | § 5, line 2 of the `Restart` section |
| D1-7 | Applied | `Settings`: the block's own comment states the difference |
| D1-8 | Applied | § 1, and the risk "Slow checks" |
| D1-9 | Applied | § 1, § 7, and the assumption "Cursor" in `Risks & Open Questions` |
| D1-10 | Applied | § The mark: the separator is `/` |
| D1-11 | Applied | `Decisions`: the command name |
| D1-12 | Rejected | #1366 does not wait for #1073. The owner wants it built first, and its task for the `manage` prompts covers both orders. |
| D1-13 | Applied | `Out of Scope`: this build closes the row |
| D1-14 | Applied | § 4, An interrupted stop |
| D1-15 | Applied | § 4, A stop that stalls. #1366's 30-minute limit covers the workers. |
| D1-16 | Applied | § 5, `active` and the `Restart` section |
| D1-17 | Applied | § Command result, Failure record; § 3, Any other exit; § The mark, `nochat`. No friction row, for the reason in `Decisions`. |
| D1-18 | Applied | § The mark, and § 3: no flag after a restart |
| D1-19 | Applied | § 3: the message comes with every `warn`, and the notes decide whether to send it |
| D1-20 | Resolved by removal (Q14) | Every worker is closed, so no late report arrives. The stopped chat still records an owner's answer (§ 4). |
| D1-21 | Resolved by removal (Q14) | No worker is kept between the stop and the restart |
| D1-22 | Applied | § 2, `alert`. The opening round already says when no alert can reach the owner. |
| D1-23 | Applied | § 5: a missing or cut-short comment or file, and the notes that keep the alert history |
| D1-24 | Applied | § 1 for Codex chats in several files. An ignored mark is named in `reason`. |
| D1-25 | Applied | `Risks & Open Questions` |

## Suggested Workstreams

### WS-1: Live compaction count reader

#### Scope

- Add the live reader in `.bkit/core/engine/shared/chats.ts` beside `readAntigravityContextSize` and `readOpencodeContextSize`, with the same `{ok, reason}` result (§ 1, `Reuse & Prior Art`). It opens the one chat that the id names, and checks the id against `SESSION_ID` before it is used in a path or query.
- Share each host's file lookup and marker test with the closing telemetry, so that one fix repairs both.
- **Claude:** `compact_boundary` records. **Antigravity:** `CHECKPOINT` records, which `agyTranscriptRecords` ignores today.
- **Codex:** find every file by `session_meta.id`, order them by `history_base.end_ordinal_exclusive`, leave out replaced rows and add up the `compacted` rows. The closing telemetry changes to the same lookup.
- **OpenCode:** a forked chat counts the compactions it copied. The closing telemetry keeps counting only since the fork.
- **Cursor:** listed by name as not countable, so its count comes from the notes. A passed later trial removes the name.
- Read Claude and Codex files line by line, `.jsonl.zst` included. Return 0 only for a chat that was found and held at least one record, else a reason.
- Count the main chat only, and count automatic and manual compactions alike.
- Unit tests: rows 1 to 3 of § 9.

#### Requires

[]

#### Rationale

This is data access in one file, with the most evidence from the spike behind it (C1, C2, C4). It knows nothing about limits or marks, so fixtures test it alone. The telemetry repair belongs here, because both use the same lookup.

### WS-2: Settings for the mode and the limits

#### Scope

- Add `bkit.workflows.manage` with its `comments` text and `compaction: { stop, warnAt, stopAt }` to `SEEDED_BKIT_DEFAULTS` (`install/modules/core.ts`), with `true`, 10 and 15 (`Data Model` § Settings). Missing keys are added on upgrade, with no migration.
- Read and check the block in `readBkitConfig` (`shared/settings.ts`): both default counts for an invalid count or a wrong order, and `true` for an invalid `stop`. The result says when defaults replaced a value, so that WS-3 can put it in the message.
- Add the `bkit check` advisory in `checks/before/repo.ts`, in the pattern of `invalidAskSettings` and `detectInvalidAskSettings`, with the fix inline.
- The block's own comment says that the limits are read at every check, unlike the other `bkit.workflows` limits.
- Unit tests for the defaults, each invalid case, the advisory and the keys added on upgrade.

#### Requires

[]

#### Rationale

Settings, install defaults and preflight advisories are one domain with an existing pattern, separate from chat files and from the manager's text.

### WS-3: Verdict, owner message and command

#### Scope

- In `commands/workflow/compaction-advice.ts`: the verdict, `carryOnAt`, `message` with the window note, and `alert` under 200 characters (§ 2), including the warn-only wording and the wording for a host that compacts at its own size.
- The mark and the count table: the `/` format, a foreign mark, `nochat`, and Cursor on the notes count (`Data Model` § The mark).
- The verb `bkit context compactions [--mark] [--after-compaction] [--stop-at]` in `commands/workflow/context.ts`. It finds the chat through `hostChat`, prints the result fields and stores nothing.
- Exit codes: 0 for `ok`, `warn` and `stop`, an own code for `unreadable`, and a usage error for a `--stop-at` at or below the count.
- The failure record on stderr with the `[bkit-context]` prefix. No chat text, chat id or path in any output, only `chatFingerprint`.
- `carry on` raises the stop limit to at least 5 above the current count (§ 2, `carryOnAt`).
- Unit tests: rows 4 and 5 of § 9.

#### Requires

[WS-1, WS-2]

#### Rationale

This is the whole contract between the engine and the manager: one verdict, one message and one note line. It joins the count from WS-1 with the limits from WS-2, and the manager's text can be written once its fields are fixed.

### WS-4: Manager workflow and handover prompt

#### Scope

- Edits only `.bkit/core/workflows/bkit-manage.md` (from #1073) and `.bkit/core/prompts/bkit-utility-manage-handover.md` (from #1366). Both must have landed first.
- **Check points (§ 3):** at set-up with the `Managing:` line, after every compaction as the last recovery action, and before a worker is started or briefed. Append `note` each time.
- **Reaction (§ 3):** each verdict, any other exit, one message per verdict, and `alert` through the existing alert route. The "One manager" line gets its new wording.
- **Stop (§ 4):** a `stop` verdict and the owner's `hand over` run #1366's stop steps. Only a landing or push already running finishes. Add the `Stopping:` and `Stopped:` lines, the recovery rule for an interrupted stop and the alert for a stalled one.
- **Carry on (§ 4):** the four steps, including the check for a second manager.
- **Handover (§ 6):** #1366 delivers the file, the check, the local commit, the comment and the final message. This workstream changes none of them, and does not edit the workflow handover.
- **Per host (§ 7):** on Antigravity the manager calls the main checkout's own `node_modules/.bin/bkit`. On Cursor the final message names the workers that the owner has to close.
- **Restart (§ 5):** the three lines that open the handover's `Restart` section, the set-up rule for which handover counts, and the rule for a missing or cut-short handover.
- **Wave report:** the count at each warning, stop and `carry on`, and the number of checks that did not use the host's count.
- Keep the workflow's header under 20,000 characters, and the text the same on all hosts.
- Register changed shared wording in `.bkit/instructions.md` where the authoring rules ask for it.

#### Requires

[WS-3]

#### Rationale

The check points, the stop, `carry on` and the restart write and read the same three note lines, the same `active` marker and mostly the same file. An edit to one changes what the others must say, so they are one unit. The unit is a set of changes on top of #1366, and § 6 is its limit.

### WS-5: Docs, host checks and landing records

#### Scope

- **Docs (§ 8):** `.bkit/core/.bkit/cli.md`, `providers.md` § Context compaction with the per-host table of § 7, `workflows.md` and `docs/observability.md`.
- **Host checks by hand (§ 7, row 6 of § 9):** the count from a live shell on Claude desktop, Codex desktop, the Antigravity App and the IDE, `hostChat` on the Antigravity CLI, and the command running without a prompt on every host. **If** a host fails → it counts from the notes, and its table row says so.
- **Full trial by hand (rows 7 and 8 of § 9):** on a throwaway run, one stop and restart from the posted comment with an interruption and a second paste of the restart line, one handover that is not posted and is restarted from the file, and one restart in a second clone.
- **Cursor trial:** not part of this build, and nothing waits for it. The per-host table says that Cursor counts from the notes. A trial can follow at any time, with the real Cursor CLI called by its full path, and a pass only removes Cursor's name from WS-1's list.
- **Word limits:** one step in which the owner approves the raised counts in chat, after the text of WS-4 and the docs is final.
- **Records:** close deferral `1305-compaction-count-warning`, record the decisions of this design, including the one that replaces part of `1073-bkit-manage-non-step-workflow-on-existing-commands`, and add the `CHANGELOG.md` line.
- **Landing:** build `dist/`, refresh the installed copies, and check a packed install.

#### Requires

[WS-3, WS-4]

#### Rationale

These steps need the finished command and the finished text. The per-host table can only state what the host checks showed, so the docs and the checks belong together.

## Suggested Plans

### P-1: Warn at 10 compactions and hand over at 15

#### Deliverable

A managed run on any of the five hosts warns the owner when the manager's chat reaches the warning limit, and at the stop limit stops itself with a checked handover and a restart line that works in a new chat on any host. It ships the live count reader with the repaired Codex telemetry, the settings in `package.json`, the verdict command, the manager text, the `Restart` lines of the handover, the docs and the host checks. The handover process itself comes from #1366. The engine half and the workflow half ship in the same build, because nothing calls the command before the workflow text exists.

The plan starts after two external issues have landed: #1366 and #1073. They are separate issues, not plans of this design, so they are not in `Requires`. The plan's confirmation step covers the acceptance scenario, which the owner has not confirmed (Q11).

#### Covers

[WS-1, WS-2, WS-3, WS-4, WS-5]

#### Requires

[]
