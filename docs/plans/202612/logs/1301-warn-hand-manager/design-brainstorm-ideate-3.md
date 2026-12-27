# Design Brainstorm & Ideas

Lens: Risk premortem — failure modes, scale, time, handover.

All approaches build on the settled answers Q1-Q10, Q12 and Q13 in `design-input-1.md`: a bkit command counts from the host's saved chat files, warn at 10 and stop at 15, settings in `package.json`, one handover prompt (#1366), built after #1073. They differ in what still works when the summarised chat forgets something. Risks that hold for all three, including two conflicts with #1366 as written, are in `Cross-Approach Risks`.

## Approach A — Stateless count, asked again at fixed points ("the chat forgets, the next check catches it") ⭐ Recommended

A read-only command recounts the calling chat's compactions from its saved file every time and prints one verdict (`ok`, `warn`, `stop` or `unreadable`). The manager runs it after each compaction and before each worker start. No new state file exists, because the only two things to remember (warning sent, raised limit) already have a home in the manager notes and the run settings.

**Decided by:** `Decision order` step 6, goal **Runs finish unattended**. A and B tie on **Quality code out**: the owner-only answers behind the v6.4 slips are now refused by the engine itself (decisions `1300-manager-answers-checked-per-option`, `engine-lets-the-manager-answer-the-plan-review`), so B's extra gate has no proven slip left to stop. B can also refuse on a wrong count, which parks every worker.

**Premortems**

<!-- prettier-ignore -->
| Premortem | What breaks | Observability | Recovery |
| --- | --- | --- | --- |
| 10x scale | The longest chats are the ones most likely to be misread. `readBytes` / `textBytes` / `jsonLines` (`.bkit/core/engine/shared/chats.ts:220-251`) load the whole file into one string and return `[]` when that fails or the file is missing, so a naive count prints **0**, the most reassuring wrong answer. `listChatsSync` also lists every chat on the machine, and the OpenCode and Cursor readers copy the whole database for each read. | The command prints the reason next to `unreadable`. `unreadFiles()` (`chats.ts:204`) already counts files that exist but could not be read; missing files are silent and need their own check. | The manager says the count is unreadable and counts in its notes (draft edge case). Blast radius: one chat's count, no worker. |
| 6 months later | A host renames its compaction record and the count freezes at 0 without an error. The 10 / 15 limits go stale when `bkit.providers.autoCompactWindow` changes. Host claims age: the issue says Antigravity has no signal, but #1305's spike found a `CHECKPOINT` record on `agy` 1.6.4 (decision `1305-d11-antigravity-checkpoint-standin`). | `bkit workflows close` stores the same `compactions` field, so `bkit stats` shows a host dropping to 0. | Fix the one reader; the command and close telemetry share it. Re-run the per-host live check on each pinned host release, as #1305 plans for its routes. |
| On-call at 3am | The owner wakes to "stopped at 15" and does not know whether work was lost, or why a cleared chat stopped again at once. | One alert plus the parent comment: count, limit, reason, open questions, restart line. The command can be re-run by hand and gives the same answer, since it holds no state. | Paste the restart line, or reply "carry on" (Q10). |
| Author leaves | Tribal knowledge: why 10 and 15, why only the main chat is counted, why `active` stays during a handover. | The reason sits in the setting's `comments` line and in `.bkit/providers.md` § Context compaction. | A new maintainer changes `package.json`, not code. |

**Risk-mitigation guidance to layer on**

- **Never print a count without proof of a read.** `0` is valid only when the chat's own file was found and held at least one record. Missing file, unknown host, no chat id, read error or decompression error -> `unreadable` with the reason. Test each one.
- **Read as a stream, by chat id.** Open the one file the id names (Claude, Codex) or query the one session (OpenCode) instead of listing every chat. Count line by line, so file size cannot turn into 0.
- **Count the main chat only** (`members[0]`), never its subagents. Resolve the chat through `hostChat` (`run-facts.ts:831`), which already handles a host started inside another host's shell.
- **Verdict by `>=`, not `==`.** A count that jumps from 9 to 16 between checks goes straight to `stop`, with the warning folded into that message.
- **Two trigger points, both in the workflow text.** First: the existing after-compaction recovery line (#1073 header, backed by #1305's fixed message). Second: before every worker start. A missed first check is caught by the second, because the count only grows. Do not add it to every decision: the count changes only at a compaction.
- **Both forgotten facts fail safe.** Losing "warning sent" repeats one alert. Losing the raised limit stops at 15 instead of 20. Neither runs past a limit, which is why no state file is needed.
- **A raised limit belongs to one chat.** Keep it as a run setting, but leave it out of what a fresh manager restores, or the next chat silently starts at 20.
- **Raise from the count, not only from the limit.** If the owner's "carry on" arrives at 21, "15 + 5 = 20" stops again at once. Use the higher of the current limit and the current count, plus 5. This extends Q10's wording, so the owner confirms it.

## Approach B — Engine gate with a run-state file ("the chat ignores the stop, the engine refuses")

The command writes a small state file beside `active` (chat fingerprint, warned, limit, stood down), and past the stop limit the manager's own commands, such as `bkit decisions apply --by=manager`, refuse until a fresh chat or an owner-raised limit clears it.

**Premortems**

<!-- prettier-ignore -->
| Premortem | What breaks | Observability | Recovery |
| --- | --- | --- | --- |
| 10x scale | One misread blocks answers for every worker in the run. Two managers on two parents each need their own file, and a write race needs a lock or an atomic rename. | Refusals show as their own exit code in each worker's report. | Raise the limit, or delete the file by hand. |
| 6 months later | The state file is a new contract between the engine, the workflow text and the hooks. Each new manager command must remember to call the gate, and one that does not is a silent hole. | A test listing gated commands, kept by hand. | Extend the list. |
| On-call at 3am | The manager is refused mid-landing, so the stop comes at an unsafe point, against Q2's "safe point". Or a fresh chat is refused because the old file still says "stood down". | Exit code and file content; the owner must know the file exists. | Edit or delete private state at 3am, the worst recovery of the three. |
| Author leaves | The rule for when the file is reset (clear, new chat, resume, raised limit) is known only to its author. | None beyond the code. | Re-derive it from the tests. |

**Risk-mitigation guidance to layer on**

- Gate only what starts new work or records a manager answer. Never gate a landing or push already in progress, or the handover itself.
- `unreadable` never refuses; only a proven count over the limit does.
- Key the file by chat fingerprint, so a fresh chat is never bound by the old chat's row.
- **Worth taking into A now:** a durable `Stood down: {time}` line at the top of the manager notes. A late worker report can wake the old chat, and that line is what stops it from acting beside the new manager.

## Approach C — Hook-pushed verdict ("the chat never asks, the host tells it")

The after-compaction hook counts and puts the verdict into the message the chat receives, so the trigger does not depend on the chat remembering to ask.

**Needs the owner to reverse two decisions, so it is not selectable as it stands** (`Decision order` step 1): Q1 settled that the manager runs a command, and `1305-compaction-message-stays-fixed-text` settled that the after-compaction message carries no run-specific value. It is listed because it is the only approach that removes A's main weakness, a forgotten check.

**Premortems**

<!-- prettier-ignore -->
| Premortem | What breaks | Observability | Recovery |
| --- | --- | --- | --- |
| 10x scale | The hook runs for every chat in the checkout, workers and subagents included, and must work out which one is the manager. Reading a very large chat file inside a hook delays or times out the host. | Hook failures are fail-open, so a timeout looks like "no warning". | Turn it off with an environment variable. |
| 6 months later | Five delivery routes, two still unproven when #1305 was designed (Cursor after a compaction, Antigravity App), each able to break with a host release. | Per-release live checks on five hosts. | Fall back to A's command on the broken host. |
| On-call at 3am | No alert arrived, and nothing shows whether the hook ran, failed or found no manager. | Weak: a hook has no output the owner sees. | Run A's command by hand, so A must exist anyway. |
| Author leaves | Hook parts inlined into host drivers are the hardest code here to change safely. | Parity tests. | Slow. |

**Risk-mitigation guidance to layer on**

- Build A first. C is only a second trigger for the same command.
- Revisit it only on evidence: `bkit stats` already records compactions followed by a rules re-read (`compactionRulesRereads`). A low rate for manager chats would show that the after-compaction line is being skipped.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Recommend A: stateless count, re-asked at fixed points | B: engine gate with a state file. C: hook-pushed verdict | Step 6, **Runs finish unattended**: a wrong count warns or stops one chat and never parks the workers. C is out at step 1. |
| `unreadable` is its own verdict and never prints as 0 | Treat a missing file as 0, as the telemetry readers do | Step 1: 0 would be incorrect. The draft edge case says the same. |
| No new state file; notes and run settings hold "warned" and the raised limit | A `manager.json` beside `active` | Step 2: the notes already record alerts sent, and a setting change already goes to the notes (`.claude/commands/manage.md:58`, `:483`). Losing either fails safe. |
| A keep-the-workers stand-down leaves `active` in place | Remove `active` at every stop, as `manage.md:507` and #1366 Task 2 say today | Step 1: removing it breaks running workers (see `Cross-Approach Risks`, first row). |
| Count Antigravity CLI from `CHECKPOINT` records; App and IDE fall back to a notes count until proven | Treat all of Antigravity as having no signal, as the issue body says | Step 3: #1305's spike proved the record on `agy` 1.6.4. The App is an open live check there. |
| Invalid settings (`stopAt` <= `warnAt`, or not a whole number >= 1) use both defaults, and the command and `bkit check` say so | Fail loudly like `escalate`; default each key alone | Step 2: `invalidAskSettings` sets the default-plus-advisory pattern, and a pair must be defaulted together or a mixed pair can still be wrong. |
| Left open, step 7: the command's name. Recommended: `bkit manage compactions` | `bkit counters compactions` | #1352 has not settled a `bkit manage` family, and `bkit manage watch` is already proposed as its first member. |

## Cross-Approach Risks

<!-- prettier-ignore -->
| Risk | What goes wrong | Guidance for the design |
| --- | --- | --- |
| **`active` removed while workers run** (highest) | `manage.md:507` and #1366 Task 2 remove `active` at every stop. In the keep-the-workers form that makes `isManagedRun` / `managedRunFor` (`.bkit/core/engine/commands/lib.ts:1225`, `:1255`) false for live workers: a failing workflow no longer hands off to the manager, manager answers already recorded read back as null (`1300-manager-answers-honoured-only-in-bound-runs`), and the guard's managed-run refusal of `--by=owner` switches off. | State it in the shared procedure: keep `active` when workers stay, remove it only in the close-everything form. Its cost: if nobody restarts, the marker stays, and the owner's other chats keep managed-run guard behaviour. Say so in the stand-down message. |
| **#1366 differs from Q7 and from keep-the-workers** | #1366 closes every worker, writes `handover.md` and posts it in full on the parent. Q7 wants a numbered private file and a short comment. Built as written, the public repo gets the full text. | List the exact changes to #1366 (form, file name, comment) and settle them before either is built. #1301 depends on both #1366 and #1073. |
| **Restart loop** | If a cleared Claude desktop chat keeps its id and its transcript file, the count is still 15 after `/clear` and the fresh manager stands down at once. The issue lists this as unchecked. | Make one live `/clear` trial a gate before the workflow text relies on it. Only if the count survives: the fresh manager records a starting count and the verdict uses the difference. Do not build that first. |
| **Two managers at once** | On hosts that open a new chat, workers still hold the old manager's address, and a late report wakes it. It then answers, lands or starts work beside the new one. | The old chat checks for the `Stood down:` line on every wake and only points to the new chat. The new manager messages each worker its own address before anything else. |
| **Old watchers survive `/clear`** | A typed `/clear` leaves background commands running, so they wake a chat that does not know them, beside the new manager's own watchers. | List running watchers in the handover. The fresh manager stops or adopts each one first. |
| **"Safe point" never arrives** | With three builds landing in turn, "finish landings first" can be extended for hours past 15. | Bound it: finish only the landing or push already running at the moment of the stop, and start no other. |
| **Window note is out of date** | The 21 December wording says the limits were measured at 300000 and tells anyone above that to hand over sooner. The default is now 400000, so every default install would get that note, against Q5, where the owner kept 10 and 15 knowing chats compact at about 368k. The key is also now `bkit.providers.autoCompactWindow`. | Compare against 400000 instead, so a default install shows no note. This changes an owner decision, so the owner confirms it. |
| **Workers on hosts that cannot keep them** | A closed CLI worker leaves its lock, which frees itself only after up to 30 idle minutes (`manage.md:88`, `:285`). A fresh manager that restarts it at once is refused. | Put each lock and its last step time in the handover. The fresh manager starts with unlocked work. Hosts not yet tested use Q6's finish-step-then-restart form, never an assumed "workers survive". |
| **Cursor count may stick at 1** | The reader counts summary messages in the chat's current state (`chats.ts:1317-1364`, `:1456-1494`). If Cursor drops the older summary at each new one, the count never reaches 10. Not verified. | Check it live with two compactions. If it sticks, Cursor uses the notes count and `.bkit/providers.md` says so. |
| **Antigravity App may never reach 10** | It has no automatic threshold bkit can set, and chats reached about 512k tokens without compacting. | Say that the limit rarely fires there and that the existing `/compact` advice is the fallback. Do not invent a token-based limit without data. |
| **Handover written from a bad memory** | Facts known only to the old chat can be wrong and cannot be checked against Git. | Order: helper writes, manager corrects, then the comment goes out. A comment posted first points to an unchecked file. The restart line names the exact file number, never "the latest". |
| **Private detail in the public comment** | An absolute handover path shows the owner's home folder name. | Use the file name or a path relative to the main checkout (`outboxRel`, `lib.ts:1283`) in the comment and restart line. |
| **Stopped overnight** | At the stop, workers finish their step and then wait, possibly for hours. The owner accepted this in Q2. | Alert once at the stop, then follow the existing whole-run-waits rule. Record the idle time in the wave report, so the limits can be judged on data. |
| **Limits rest on one run** | 10 and 15 come from one run with slips, at a smaller window. | Record the count at each warning, stop and "carry on" in the wave report. That is the data the issue says is missing. |
