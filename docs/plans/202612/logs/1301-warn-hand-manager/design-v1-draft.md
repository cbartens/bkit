# Design: Warn and hand over a manager whose chat was compacted too often

## Related Issues

**Built first (blockers):**

- #1073 — Prepare and install /bkit-manage across all five hosts (open) — https://github.com/cbartens/bkit/issues/1073
- #1366 — Write the manager's handover with its own utility prompt (open) — https://github.com/cbartens/bkit/issues/1366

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

Draft, built from the input's `Draft Acceptance Scenario`, which the owner has not reviewed. Each changed part has a row in `Decisions`.

### Narrative

The owner leaves a managed run working for days. When the manager's chat has been summarised so often that it may start skipping rules, it tells the owner. If it goes on too long, it stands down at a safe point. The owner pastes one line, and a fresh manager carries on with the same work without asking the owner anything twice.

### Success Criteria

1. At 10 compactions the owner gets one message in the manager chat and one alert. They name the count, both limits and how to hand over now.
2. At 15 the manager starts nothing new, gets a checked handover from the dedicated handover prompt, and ends its turn with the exact line to restart with. In warn-only mode it gives the one warning and carries on.
3. The fresh manager resumes from the handover. It asks no question the owner already answered, and skips or repeats no workflow step.
4. Workers keep running through the handover on every host proven to allow it. Elsewhere each one finishes and commits its current step, and a new worker resumes from the branch.
5. The mode and both counts are settings in `package.json`. Every host either has its compactions counted from its saved chat or says that the count comes from the manager's notes. An unreadable count is never reported as zero.

### Key Edge Cases

- **Stop during a landing or push:** the manager finishes the landing or push already running, and starts no other.
- **A worker asks a question after the stop:** the question waits in its decision file, and the fresh manager picks it up. Answers already recorded stay valid.
- **The count cannot be read, or did not rise after a compaction:** the manager's own count is used, and the manager says so once.
- **A check was missed and the count jumps past both limits:** the manager goes straight to the stop. Its message covers the warning too.
- **The owner says to carry on past the stop:** the manager continues in the same chat with a higher stop limit. A fresh chat goes back to the configured limit.
- **A late worker report wakes the old chat after the stop:** it acts on nothing and points to the handover, so that two managers never run side by side.
- **The helper's handover has a gap or a mistake:** it is corrected before anything is posted.
- **The settings make no sense (stop at or below warn):** both defaults apply and the owner is told. There is never a silent "no limit".

### Process Sketch

- WHEN the manager recovers from a compaction, or is about to start a worker → THEN bkit tells it the count and `ok`, `warn` or `stop`.
- WHEN the count reaches 10 → THEN the owner is warned once, and the run carries on.
- WHEN the owner replies `hand over`, or the count reaches 15 in warn-and-stop mode → THEN no new work starts, and any landing or push already running finishes.
- WHEN the manager is at a safe point → THEN a fresh helper writes the handover, the manager checks it, a short comment goes on the parent, and the manager ends its turn with the restart line.
- WHEN the owner clears the chat (or opens a new one) and pastes the line → THEN the fresh manager reads the handover, reconnects to the workers and carries on.
- WHEN the owner replies `carry on` instead → THEN the same chat continues, with the stop limit raised to 20.
- WHEN the owner says `stop` → THEN the same handover prompt runs in its full form, and the workers are closed too.

## Out of Scope

- **A second trigger from the after-compaction hook.** The owner chose a command the manager runs (Q1), and decision `1305-compaction-message-stays-fixed-text` keeps run values out of the hook's message. Revisit if real runs show the check being skipped. Deferral `1301-hook-pushed-compaction-verdict`.
- **bkit refusing new work past the stop limit.** Opening a worker chat is a host tool call that bkit cannot refuse, and a wrong count would hold up every worker. Deferral `1301-engine-gate-past-stop-limit`.
- **Counting a worker's compactions.** This is worker replacement (#1235), which the manager handles today with a limit of 3. Deferral `1301-worker-compaction-count`.
- **A limit based on chat size for hosts that rarely compact by themselves (Antigravity App and IDE).** The owner chose plain compaction counts (Q5), and no data supports a size limit. Deferral `1301-context-size-limit-for-rare-compaction-hosts`.
- **Compaction thresholds and host settings.** #690 owns them.
- **The full stand-down (workers closed), its handover section list and its trigger rules.** #1366 owns them. This design adds only the keep-the-workers form.
- **Other `bkit manage` commands.** #1352 is assessing them.

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| Find the calling chat | `hostChat` (`.bkit/core/engine/commands/workflow/run-facts.ts:831`) | `EXTEND` | Used as it is. It names the host and chat id from the shell, and handles a host started inside another host's shell. |
| Read one chat's compaction count while the chat runs | The live readers `readAntigravityContextSize` and `readOpencodeContextSize` (`.bkit/core/engine/shared/chats.ts:1987`, `:2062`), and the per-host compaction markers in the same file (`:816`, `:998-1062`, `:1205`, `:1317-1364`) | `EXTEND` | A sibling live reader with the same `{ok, reason}` result. It shares each host's marker test with the closing telemetry, so that one fix repairs both. |
| Count Antigravity compactions | `agyTranscriptRecords` (`chats.ts:1613`), which ignores them today | `EXTEND` | The transcript holds a `CHECKPOINT` record after each compaction, proven on `agy` 1.6.4 (decision `1305-d11-antigravity-checkpoint-standin`). |
| Compare the count with the limits and word the message | `.bkit/core/engine/commands/workflow/compaction-advice.ts` (per-host policy, `formatCompactionSentence`) | `EXTEND` | This module already owns compaction policy and advice, and takes the chat as input, so it stays out of the import cycle. |
| Command that returns the verdict | `bkit context` (`commands/workflow/context.ts`), `bkit counters max` | `EXTEND` | A new verb on an existing noun. `counters` reads only `status.jsonl`, which a manager does not have. Name: open question 2. |
| Mode and limits in `package.json` | `SEEDED_BKIT_DEFAULTS` (`install/modules/core.ts:652`), `readBkitConfig` (`shared/settings.ts:484`), `invalidAskSettings` with `detectInvalidAskSettings` (`checks/before/repo.ts:246`) | `EXTEND` | One more block in the same shape. Missing keys are added on upgrade, so no migration is needed. |
| Write the handover | `bkit-utility-manage-handover` (#1366, not built yet) | `EXTEND` | Q13. It gains a second form. There is no second writer or section list. |
| Stand-down steps | The stop steps #1366 adds to the manager workflow | `EXTEND` | The same steps in two forms (Q3). |
| Resume from a handover | § Watch and recover context step 5, § Set up the run step 4 ("The latest handover wins") and § Route and start workers step 11 in the `manage` prompt, moved into `bkit-manage.md` by #1073 | `EXTEND` | Adds the takeover order. Restarted workers follow the existing worker replacement rule. |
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
                                                              stop → keep-the-workers stand-down
                                                                       │
                                               bkit-utility-manage-handover (#1366)
                                                                       │
                                          {RUN_DIR}/handover-{N}.md + short parent comment
                                                                       │
                                                       fresh manager takes over
```

**Boundaries:**

- **Command:** read-only. It reads only the calling chat's saved file. It prints no chat text, chat id or path, only the chat's existing one-way fingerprint (`chatFingerprint`, `chats.ts:160`).
- **Workflow:** `.bkit/core/workflows/bkit-manage.md` (created by #1073) holds two short call sites, the keep-the-workers form and the takeover order. Host differences stay in its `bkit:host` blocks.
- **Handover prompt:** #1366 owns the section list and the checks against Git.
- **`active` marker:** its meaning does not change. It stays while any worker of the run is alive, and goes only when the run ends or is stopped in full.

**Security:**

- The chat id comes from the environment, so it is checked against `SESSION_ID` before it is used in a path or query, as the existing live readers do.
- The full handover stays in the private run folder. The parent comment is public, so it holds no chat ids, absolute paths, test evidence or internal workflow detail. A possible security weakness appears as `told privately` (`.agents/rules.md` § Manager Rules).
- The restart line uses a path relative to the main checkout (`outboxRel`, `commands/lib.ts:1283`), so it does not show the owner's home folder name.

**Build order:** #1073, then #1366 with the changes listed under `Components / Flows`, then this issue.

## Data Model

### Settings (`package.json`)

```json
"workflows": {
  "manage": {
    "comments": "compaction: limits on how often the manager's chat may be summarised, because each summary loses detail; stop: true = warn, then stand down with a handover, false = warn only; warnAt / stopAt: number of compactions, stopAt above warnAt. Read .bkit/providers.md § Context compaction.",
    "compaction": { "stop": true, "warnAt": 10, "stopAt": 15 }
  }
}
```

- `warnAt` and `stopAt` are whole numbers of 1 or more, and `stopAt` is above `warnAt`.
- **If** either count is invalid, or the pair is in the wrong order → both defaults apply. A pair that is half default could still be wrong.
- **If** `stop` is not true or false → `true` applies.
- In each invalid case, `bkit check` shows an advisory and the command's message says that the defaults are in use.
- The command reads the settings on every call, so a change by the owner takes effect at the next check.

### Command result

`bkit context compactions [--mark=<value>] [--after-compaction] [--stop-at=<n>]`

<!-- prettier-ignore -->
| Field | Meaning |
| --- | --- |
| `verdict` | `ok`, `warn`, `stop` or `unreadable` |
| `count` | Compactions of this chat, or `null` when unreadable |
| `source` | `host` (saved chat), `notes` (the manager's last mark) or `null` |
| `reason` | Why the host count was not used, or `null` |
| `warnAt`, `stopAt`, `stop` | The limits and mode applied, a raised limit included |
| `carryOnAt` | The stop limit to use if the owner says `carry on` |
| `message` | Text for the owner, or `null` when there is nothing new to say |
| `mark` | One short token to keep in the manager notes and pass back on the next call |

Exit codes: 0 for `ok`, `warn` and `stop`. `unreadable` has its own code, so that it can never be read as `ok`. A `--stop-at` at or below the current count is a usage error that names the count.

### The mark

`mark` is `{chat fingerprint}:{count}:{raised stop limit, if any}`. It is the only thing carried between calls. It lives in the manager notes, beside the alerts already recorded there.

- **It belongs to one chat.** The command ignores a mark whose fingerprint is not the calling chat's. A fresh chat therefore starts at its own count and the configured limits, even if it passes the old mark.
- **It gives a lowest possible count.** The lowest count is the mark's count, plus 1 with `--after-compaction`. **If** the host's count is missing or below that → the command uses this lowest count, with `source: notes` and the reason.
- **It makes the warning come once.** `message` is filled for `warn` only when the mark's count was below `warnAt`.
- **Losing it is safe where the host's count is readable.** The warning may repeat once, and a raised limit falls back to the configured one. Neither lets the chat run past a limit. Where only the mark carries the count, losing it restarts the count at 1, so the manager also records each count in its timed notes and rebuilds the mark from the newest one.

### Files in the run folder

<!-- prettier-ignore -->
| File | Change |
| --- | --- |
| `{RUN_DIR}/handover-{N}.md` | Replaces the single `handover.md` of #1366. `N` counts up, and the highest number is the current one. |
| `{RUN_DIR}/notes.md` | Gains the newest `mark`, and the lines `Stood down: {time} · {chat fingerprint} · handover-{N}.md` and `Taken over: {time} · {chat fingerprint}`. |
| `{RUN_DIR}/active` | Kept in the keep-the-workers form. Removed in the full form, as #1366 says. |

No database, ledger or `status.jsonl` change.

## Components / Flows

### 1. Live count reader (`shared/chats.ts`)

- Opens the one chat that the id names, not every chat on the machine.
- Counts the main chat only, never its subagents.
- Reads Claude and Codex files line by line, so that a very large file cannot turn into a count of 0. Today's whole-file readers return no records when the read fails (`chats.ts:220-251`).
- Returns 0 only when the chat was found and held at least one record. Otherwise it returns a reason.
- Counts automatic and manual (`/compact`) compactions alike, because both replace detail with a summary.

### 2. Verdict and message (`compaction-advice.ts`)

- `count >= stopAt` with `stop: true` → `stop`. Else `count >= warnAt` → `warn`. Else `ok`. The test is "at or above", because a check can be missed.
- `carryOnAt` = the higher of the current stop limit and the current count, plus 5.
- The message names the count and limits, says what the owner can reply (`hand over`, or `carry on` at the stop), and adds the window note the owner decided on 21 December 2026:
  - The limits were measured at a configured compaction window of 300000 tokens.
  - This repo's configured window (`bkit.providers.autoCompactWindow`), and whether to hand over sooner or later. There is no note within about 10% of 300000.
  - On a host that does not use the configured window (`compactionStateFor` is not `native`), it says so instead.

Example at the warning, in a repo with the default window:

> **This manager chat has been compacted 10 times.** Each time it loses some detail, and it stands down by itself at 15. Reply `hand over` to switch to a fresh manager now, or leave it running.
> These limits were measured with a configured compaction window of 300000 tokens. This repo's configured window is **400000**, so each compaction here covers more work and loses more of it. Hand over sooner than the count suggests.

### 3. When the manager runs the check (`bkit-manage.md`)

- **After every compaction**, as the last action of the existing recovery step (rules file, workflow file, manager notes, then the check), with `--after-compaction`.
- **Before it starts or briefs a worker.** The count only grows, so this catches a recovery check that was skipped.
- It saves the returned `mark` each time.
- The line "**One manager:** Keep this chat and its model for the whole run, including after compaction." becomes: keep this chat and its model until the run ends, the check says `stop` or the owner says `hand over`.

What it does with each verdict:

- `ok` → carry on.
- `warn` with a message → send the message in the chat, plus one alert through the existing alert route. Record the alert, and never repeat it.
- `stop` → the stand-down below.
- `unreadable` (no host count and no mark) → tell the owner once that the count cannot be read, and run the check again with `--after-compaction` at the next compaction. From then on the mark carries the count.

### 4. Stand-down, keep-the-workers form

Triggered by `stop` or by the owner's `hand over`.

1. Start no new worker, landing, push or question round. Finish only the landing or push that is already running.
2. **If** the host cannot keep workers across a manager change (table below) → tell each worker to finish and commit its current step, check its report against Git, and close it. **Else** → leave the workers alone.
3. Run `@bkit-utility-manage-handover` in a fresh helper with the form, the reason, the exact path `{RUN_DIR}/handover-{N}.md` and the facts only this chat knows, such as promises to workers and unwritten owner answers.
4. Check the file and have gaps corrected. Post only after that.
5. Post the short parent comment: why the manager stopped, the count, links to the open questions, the handover's file name and the restart line.
6. Write the `Stood down:` line in the manager notes. Keep `active`.
7. Send one alert, and end the turn with the restart line and the host's way of using it. Repeats follow the existing alert rule: none while a worker still moves, then at most three more, an hour apart, once the whole run waits on the owner.

**After standing down**, the old chat checks the notes whenever something wakes it. It answers no worker, lands nothing and starts nothing. It may send the remaining alerts only while there is no `Taken over:` line. **If** the owner says `carry on` before a fresh manager has taken over → it removes the `Stood down:` line, runs the check with `--stop-at` (`carryOnAt`, or the owner's number), records the decision in the notes and continues.

### 5. Takeover by the fresh manager

Restart line, with the host's own command form:

> `/bkit-manage 1094 Take over from .git/bkit-outbox/manage/1094/handover-3.md. Keep its worker chats and worktrees. Start fresh chats only for new workflows and independent reviews.`

In the restart form the second sentence says instead that the workers were closed and resume from their branches.

1. Read the rules, the workflow, the named handover and the tail of the manager notes. Write the `Taken over:` line.
2. Restore the run settings and recorded decisions. Do not repeat the opening round, or a question the owner has answered.
3. On hosts where a new chat takes over, message each worker the new manager's address before anything else.
4. Stop or adopt each watcher and timer that the handover lists. A typed `/clear` leaves background commands running.
5. Compare each worker's live state with the handover, and replace a worker only by the existing replacement rule.
6. Answer the questions that waited, from recorded decisions first. Then carry on with the queue.
7. Where workers were closed, start with those whose lock is free. A closed worker's lock can take up to 30 idle minutes to free itself, and is never deleted.

### 6. Per host

`Trial` means that nobody has shown it yet. Until a trial passes, the host uses Q6's form: finish the step, then restart. The trial results go in `.bkit/providers.md` § Context compaction.

<!-- prettier-ignore -->
| Host | How it counts | Manager change |
| --- | --- | --- |
| Claude desktop | Saved chat, `compact_boundary` | The owner types `/clear`, then pastes the line. Workers should stay with the session. **Trial.** |
| Claude CLI | Same | `/clear` with teammates running is a **trial**. Exiting loses every worker, as #1351 observed and the [agent teams page](https://code.claude.com/docs/en/agent-teams#limitations) states. |
| Codex desktop | Saved chat, `compacted` / `context_compacted` | A new chat takes over the workers by task id. **Trial**, including closing the old chat. |
| Codex CLI | Same | Finish the step, then restart. |
| OpenCode | Saved chat, `compaction` rows | Finish the step, then restart. |
| Cursor | Saved chat. The count may stick at 1 if Cursor drops older summaries (not verified). The mark then takes over. | Finish the step, then restart. |
| Antigravity | `CHECKPOINT` records, proven on the CLI (`agy` 1.6.4). In the App and IDE the mark takes over if no record appears. They rarely compact by themselves, so the limits seldom apply there. | Finish the step, then restart. |

**Reset of the count after `/clear`:** Claude Code documents that `/clear` starts a new session ([commands](https://code.claude.com/docs/en/commands), [interactive mode](https://code.claude.com/docs/en/interactive-mode)) and that `CLAUDE_CODE_SESSION_ID` in the shell changes with it ([environment variables](https://code.claude.com/docs/en/env-vars)). A cleared chat therefore reads a new file and starts at 0. The desktop trial must confirm the same there.

### 7. Changes to #1366

Settled before #1366 is built (open question 1):

- The caller passes the exact file path, the form (`full` or `keep-workers`) and the reason. The file is `handover-{N}.md`.
- The manager posts the short comment, not the whole file (Q7). This also applies to the quota handover.
- `Workers` adds the host chat id or link, the current step, what the worker waits on and the time of its last lock step.
- `Run` adds the compaction count and limits. `Restart` adds running watchers and timers, and the restart line for the form.
- `active` is removed only in the full form.
- The manager checks and corrects the file before it posts.

### 8. Docs and permissions

- **Docs:** `.bkit/core/.bkit/cli.md` (the verb), `providers.md` § Context compaction (counting, trials, limits), `workflows.md` (manager entry, and `active` through a manager change), `prompts.md` (the prompt's inputs).
- **Permissions:** the command must run without a prompt on every host, because a refused check would look like a skipped one.
- **Record for tuning:** the wave report states the count at each warning, stop and `carry on`. The 10 and 15 rest on one run, and this is the missing data.

## Decisions

"Step" is the `Decision order` step that decided.

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| The engine returns the count, the verdict and the owner's message | Print only the number and compare in the workflow text; count in the notes only | Step 6, `Engine over agents`: the comparison has one right answer, and the chat that is losing detail should not make it. Q1 ruled out the notes-only count. |
| No stored state. One engine-written `mark` in the manager notes carries the last count and a raised limit | A state file in the run folder (brainstorms 1 C and 2 A); loose notes entries that the manager words itself (brainstorms 1 A and 3 A) | Step 5, fewest moving parts: no file to create, reset or clean up. The fingerprint in the mark gives what the file was for: one warning per chat, and no raised limit leaking into the next chat. |
| The count falls back to the mark when the host's count is missing or did not rise | Always `unreadable`; report 0 | Step 1: 0 would be wrong. This one rule also covers a renamed host record and Cursor's possible stuck count, with no per-host switch. |
| Two check points: after a compaction, and before a worker starts | Recovery only; before every decision; a hook | Step 5. Recovery alone fails when it is skipped, and the count changes only at a compaction. Step 2 rules out the hook (Q1, `1305-compaction-message-stays-fixed-text`). |
| A new verb, although #1073 says "existing commands only" | No command | Step 2: Q1 is the owner's newer answer. It replaces that part of `1073-bkit-manage-non-step-workflow-on-existing-commands` for this one verb. |
| Settings at `bkit.workflows.manage.compaction` with `stop`, `warnAt`, `stopAt` | A `mode` string; a top-level `bkit.manage` block; `ask` | Step 2: Q12 asks for the shape of the neighbouring blocks, whose switches are booleans. `ask` would be wrong, because neither value asks a question. |
| Invalid settings use both defaults, with an advisory | Refuse to run, as `escalate` does | Step 6, `Runs finish unattended`: a typo must not stop a run, and 10 and 15 still protect it. |
| The window note keeps 300000 as its reference | Compare with today's default of 400000 (brainstorm 3) | Step 2: the owner decided the note on 21 December 2026, and the counts were measured at 300000. A default install therefore sees "hand over sooner", which is true. |
| `active` stays in the keep-the-workers form | Remove it at every stop, as today's prompt and #1366 say | Step 1: without it, bkit no longer honours manager answers for the live workers (`1300-manager-answers-honoured-only-in-bound-runs`), and a failing worker no longer hands over to a manager. |
| Compaction and `hand over` use the keep-the-workers form. Quota, the 6-hour wait and the owner's `stop` use the full form | One form for all | Step 2: Q3 and the owner's decision of 21 December 2026. |
| **Extends Q6:** a host keeps its workers only after a trial shows it. Until then the step is finished and the worker restarted, on Claude desktop and Codex desktop too | Assume that workers survive there, as the decision of 21 December 2026 does | Step 6, `Quality code out`: Q6 gives the safe form, and no controlled test has shown the other one. Open question 4. |
| The old chat writes `Stood down:` and acts on nothing afterwards | Rely on the owner to close it | Step 1: a late report would otherwise wake a second manager. |
| "Safe point" means the landing or push already running, and no other | Finish all queued landings | Step 1: with three builds landing in turn, the stop could be put off for hours, against Q2. |
| Antigravity gets no size-based limit | Trigger on chat size | Step 2: Q5 chose plain counts. |
| **Changed from the draft:** the warning tells the owner to reply `hand over` | Give a restart line at the warning, as the suggested wording of 21 December 2026 does | Step 1: no handover exists yet at the warning, so a restart line would point to nothing. |
| **Changed from the draft:** the warn-only wording in Success Criterion 2 | "Repeats no stop and carries on" | Step 1: warn-only mode has no stop to repeat. |
| **Changed from the draft:** Success Criterion 5 covers the count rule and drops the list of stops | Keep the list | Step 2: the other stops belong to #1366, and "never zero" is the promise that protects the owner. |
| **Changed from the draft:** new edge cases (missed check, two managers, count that does not rise), and `carry on` in the process sketch | Leave them out | Step 1: each one breaks a success criterion if it is not handled. |
| **Extends Q10:** a raised limit is at least 5 above the current count | Always the old limit plus 5 | Step 1: at a count of 21, "15 + 5 = 20" would stop again at once. At 15 the result is the owner's 20. Open question 3. |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| **Stateless verdict command, asked at fixed points** (all three brainstorms) | `KEPT` | The selected approach. The least to build and maintain, it works the same way on five hosts, and it follows Q1. |
| **Small per-chat record in the run folder** (1 C, 2 A) | `MERGED` | Its two benefits, one warning per chat and a raised limit that ends with its chat, move into the `mark`. The file itself is dropped. |
| **Premortem mitigations** (3) | `MERGED` | Layered onto the selected approach: proof of a read, one chat by id, at-or-above limits, `active` kept, bounded safe point, `Stood down:` line, watchers and locks in the handover, check before posting. |
| **Count-only command** (1 B) | `REJECTED` | The comparison, settings check and window note would sit in text that is sent on every turn, and be done by the chat that is losing detail. |
| **Host hooks push the verdict** (2 B, 3 C) | `REJECTED` | Reverses Q1 and `1305-compaction-message-stays-fixed-text`. It would run in every chat and still not cover every host. Deferred as a second trigger. |
| **Engine refuses work past the limit** (2 B, 3 B) | `REJECTED` | It cannot stop the manager from opening a worker chat, and a wrong count would hold up every worker. Deferred. |
| **Disposable manager, fresh context every round** (2 C) | `REJECTED` | Replaces the manager workflow, contradicts Q2, Q5 and Q12, and pays about 108k start-up tokens each round. |

## Trade-offs Accepted

**Stateless verdict command:**

- **Gain:** nothing to reset or clean up, one reader per host shared with the closing telemetry, and the same answer when a person runs the command by hand.
- **Sacrifice:** the manager can still forget to run it. The second check point lowers that risk but does not remove it, as a hook might on some hosts.

**One mark in the notes instead of a state file:**

- **Gain:** no new file with its own lifecycle, and a stale mark is ignored by itself.
- **Sacrifice:** the manager has to copy one token. If it loses the token, a warning may repeat, or a raised limit may lapse.

**Keep the workers, proven per host:**

- **Gain:** no healthy worker is thrown away on a guess, and every host has a form that works from the first release.
- **Sacrifice:** until the trials pass, most hosts restart their workers at a handover, which costs their set-up again.

**A stop that waits for the owner (Q2):**

- **Gain:** a chat that has lost a lot of detail makes no more decisions.
- **Sacrifice:** if the stop comes overnight, workers reach their next question and wait there.

## Risks & Open Questions

**Risks and assumptions:**

- **Acceptance scenario:** the owner skipped the question about the draft (Q11), so it is assumed, not confirmed. The plan's confirmation step has to cover it.
- **Major change:** ending "keep this chat for the whole run" changes how a managed run works. The owner chose it in Q2, and approves the wording with this design.
- **Restart loop:** if a cleared Claude desktop chat kept its id, the count would still be 15 and the fresh manager would stop at once. The documentation says the id changes. The desktop trial must pass before the workflow tells the owner to use `/clear` there. **If** it fails → that host opens a new chat and uses the finish-the-step form.
- **Trials needed:** Claude desktop `/clear` with workers running, Claude CLI `/clear` with teammates, Codex desktop takeover by a new chat, two compactions in one Cursor chat, one compaction in the Antigravity App, and the command running without a prompt on every host. Use throwaway runs, never active builds.
- **Host formats change:** if a host renames its compaction record, its count falls behind the mark. The command then reports `source: notes` with the reason, and the fix is in one reader.
- **The count is not proof:** 10 and 15 come from one run with slips, at a smaller window. The wave report collects the data to judge them again.
- **`active` left behind:** if nobody restarts after a stop, the marker stays, and the owner's other chats in that repo keep the managed-run rules. The stand-down message says so.
- **OpenCode reads are slow on large stores:** the reader copies the whole database for each read, as the existing size reader does. The check runs only after a compaction and before a worker starts, so this is accepted.

**Open questions:**

1. **Should the handover issue (#1366) be changed before anyone builds it?** #1366 is ready to build. As written, it closes every worker, posts the whole handover publicly on the parent issue and removes the marker that running workers depend on. You have since chosen a private file with a short comment (Q7) and running workers (21 December). The changes are listed under `Components / Flows` § 7.
   - A) Update #1366 now, before it is built — each step is built once, and the full handover is never posted publicly. It changes the text of an issue that is already marked ready.
   - B) Build #1366 as written, and change it in this issue — #1366 can start today. The same steps are written twice, and until then full handovers go on the public parent issue.
   - C) Merge #1366 into this issue — one build. Every other kind of stop then waits for this issue too.
   - **Recommended:** A — step 5: nothing is built twice, and Q7 applies from the first handover.
   - **Default if unanswered:** A.
2. **What should the new command be called?** It tells a chat how often it has been summarised, and whether that is too often. bkit has no `bkit manage` commands today. #1355 proposes the first one, and #1352 is still deciding whether there should be a family.
   - A) `bkit context compactions` — sits with an existing group, and decides nothing for #1352. The group is mostly about context files, so the fit is loose.
   - B) `bkit manage compactions` — says who it is for, and fits if #1355 lands first. It starts or grows a family that is not yet decided.
   - **Recommended:** A — step 2: #1352 has not decided on a family, and A leaves that open.
   - **Default if unanswered:** A.
3. **How far should "carry on" raise the stop limit if the chat is already well past it?** You chose to raise the limit by 5, from 15 to 20. If you reply when the count is already 21, a limit of 20 would stop the chat again at once.
   - A) At least 5 more from where the chat is now — 15 becomes 20 as you chose, and a chat at 21 gets 26. A late reply allows a higher total.
   - B) Always the old limit plus 5 — keeps the total lower. A late "carry on" may do nothing, and you would have to name a number.
   - **Recommended:** A — step 1: under B, your instruction to carry on would not be carried out.
   - **Default if unanswered:** A.
4. **What should happen to workers on Claude desktop and Codex desktop if nobody has yet tested that they survive a manager change?** You decided on 21 December that a handover never restarts workers, and in Q6 allowed a restart only on hosts that cannot keep them. This design also uses the restart on these two until a trial passes, so it goes a little further than Q6.
   - A) Finish the step and restart until the trial passes, then keep the workers — nothing is lost on a guess. If the trials slip, workers restart where that may not have been needed.
   - B) Keep the workers on these two from the start — matches 21 December at once. If the guess is wrong, a worker is left with no manager, or an old and a new worker touch the same branch.
   - **Recommended:** A — step 6, goal `Quality code out`: a restarted worker resumes from its branch, but a lost one can leave work half done.
   - **Default if unanswered:** A, with both trials done as part of the build.
