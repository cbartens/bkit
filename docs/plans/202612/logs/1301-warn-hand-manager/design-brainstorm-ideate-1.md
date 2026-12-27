# Design Brainstorm & Ideas

Lens: Pragmatic — existing code, minimal new infrastructure, fastest to ship.

**Shared by every approach** (settled by the owner's answers, so not a point of difference):

- **Build order:** #1073 (one `bkit-manage.md` source), then #1366 (`bkit-utility-manage-handover`), then this issue.
- **Count source:** the host's saved chat, read by a bkit command (Q1). The approaches differ in how much the command decides and stores.
- **Settings:** one new block, seeded by `SEEDED_BKIT_DEFAULTS` (`.bkit/core/engine/install/modules/core.ts:652`). `addMissingKeys` adds it to existing repos on upgrade, so no migration is needed.

  ```json
  "manage": {
    "comments": "compaction: limits on how often the manager's chat may be summarised; stop: true = warn, then stand down, false = warn only; warnAt / stopAt: number of compactions, stopAt must be above warnAt. Read .bkit/providers.md § Context compaction.",
    "compaction": { "stop": true, "warnAt": 10, "stopAt": 15 }
  }
  ```

- **Stand-down, keep-the-workers form:** the same stop steps and handover prompt as #1366, with these differences:

<!-- prettier-ignore -->
  | Step | Full stop (#1366) | Keep the workers (this issue) |
  | --- | --- | --- |
  | Workers | Finish, commit, report, close | Left running. On a host that cannot keep them: finish the step, commit, close (Q6) |
  | `active` file | Removed | **Kept.** `bkit decisions answers` honours a manager's answer only while the marker lists the FID (decision `1300-manager-answers-honoured-only-in-bound-runs`), so removing it would break live workers |
  | Handover file | `{RUN_DIR}/handover-{N}.md` | The same |
  | Parent comment | Reason, open-question links, restart line | The same |
  | Restart | `/bkit-manage {PARENT}` starts new workers | The restart line says to reuse the listed workers |

- **Changes to #1366's contract:** `handover.md` becomes `handover-{N}.md`; the full post on the parent becomes a short comment (Q7); `Workers` gains the host chat ID; the prompt takes the form (`full` or `keep-workers`) and the reason as inputs.
- **Prompt line to replace:** `One manager: Keep this chat and its model for the whole run, including after compaction.` (`.claude/commands/manage.md:53`).

## Approach A — Stateless `bkit context compactions` verb that returns the verdict ⭐ Recommended

One new verb under the existing `context` noun finds its own chat, counts that chat's compactions, compares the count with the settings and prints the verdict (`ok`, `warn`, `stop` or `unreadable`) with the owner's message ready to send; the manager prompt only acts on it. Decided by `Decision order` step 6, goal `Engine over agents`: the count, the comparison and the window note each have one right answer.

- **Complexity:** `LOW`. One verb, one settings reader with its validity check, and short prompt edits.
- **How it works:**
  - `hostChat` (`run-facts.ts:831`) names the host and chat. `listChatsSync` with `run.chat` finds the entry (`chats.ts:1937`). The verb counts `kind: "compaction"` records of the member whose id is the calling chat, so helper chats are left out.
  - `warn` applies at `count >= warnAt`, and `stop` at `count >= stopAt` when `stop` is `true`. `>=` matters because a check can be missed.
  - `--stop-at={N}` carries the owner's raised limit (Q10). The manager keeps it in the notes and passes it.
  - The message includes the count, both limits and the window note agreed on 21 December 2026 (measured at 300000, this repo's configured `autoCompactWindow`, hand over sooner or later).
  - `unreadable` gives its reason and a non-zero exit code. It never prints 0. The manager then counts in its notes.
  - Two call sites: the after-compaction recovery step, and before starting or briefing a worker. The second catches a recovery that the manager skipped, which is the failure this issue is about.
- **Extensibility:** another limit is another field in the block. #1235 (worker chats) can reuse the verb if a worker's chat ID is passed. A new host needs only a reader in `chats.ts`.
- **Risk:** the manager forgets to call the verb. The second call site reduces this but does not remove it. The next risk is a wrong count on one host (see `Per-host position`).
- **Maintenance:** low. The verb has no state, and the host file formats are already maintained for `bkit workflows close`.
- **Reuse vs new:**
  - Reused: `hostChat`, `listChatsSync`, the five chat readers, the `invalidAskSettings` + `bkit check` advisory pattern (`checks/before/repo.ts`), `SEEDED_BKIT_DEFAULTS`, the manager notes' "alerts sent" list, the existing alert route, and #1366's prompt.
  - New: one verb, one settings reader, one prompt paragraph and per-host lines in § Host tools and `.bkit/providers.md` § Context compaction.

## Approach B — Count-only verb, limits compared in the prompt

The verb prints only the number (or `unreadable`), and the `bkit-manage` text reads the settings, compares, words the warning and decides.

- **Complexity:** `LOW`. The least engine code of the three.
- **Extensibility:** weaker. Each new rule (raised limit, warn-only, window note) becomes more prompt text on every host.
- **Risk:** the chat that is losing detail does the comparison and remembers the limits. That is the failure this issue exists to remove. A bad setting such as `stopAt` below `warnAt` is also left to the model.
- **Maintenance:** medium. The limits logic and window note sit in text that is sent on every turn, against `Fewer tokens`.
- **Reuse vs new:** the same reuse as A. The verb is smaller, and the prompt is longer.

## Approach C — Verb that also stores the run's compaction state

Approach A, plus a small engine-owned file in the run folder (`{RUN_DIR}/compaction.json`) that records the warning sent, the raised limit and each reading, so the command itself enforces "warn once" and Q10.

- **Complexity:** `MEDIUM`. It needs a writer, a schema, a reset rule for a new chat and tests for stale files.
- **Extensibility:** good. It gives #1352 a base if a `bkit manage` family is approved, and a history of readings beside any later slip.
- **Risk:** a second home for facts the manager notes already hold (`alerts sent`, owner decisions). The two can disagree after a handover, and a stale file can mute the first warning of a new chat.
- **Maintenance:** medium. It adds one more run-state file to keep in step with the notes, the handover and #1352's outcome.
- **Reuse vs new:** A's reuse, plus a new state file with its own lifecycle. The readings can be had more cheaply by having the manager log each result in its notes.

## Per-host position

What the design must state per host. `Trial` means nobody has shown it yet, so the design should name it as a spike and use the fallback until then.

<!-- prettier-ignore -->
| Host | Count | Keeps workers across a manager replacement |
| --- | --- | --- |
| Claude desktop | Readable (`compact_boundary` rows) | Expected through `/clear`. Trial, including whether `/clear` starts a new chat ID, which is what resets the count |
| Claude CLI | Readable | Trial `/clear` with teammates running. Exiting loses every worker (§ Host tools). Fallback: finish the step, then restart |
| Codex | Readable (`compacted` / `context_compacted`) | Desktop: a new chat takes the workers over by thread ID. Trial on the archive step. CLI: fallback |
| OpenCode | Readable (`compaction` rows) | Fallback until trialled |
| Cursor | **Not proven.** `listCursor` rebuilds the chat from its latest saved state, so older summaries may already be gone and the count may stay low. Treat as `unreadable` until a trial shows it rises past 1 | Fallback until trialled |
| Antigravity | `unreadable`: the reader records no compaction. The manager counts its own recoveries in the notes. The App does not compact by itself, so the limits will rarely be reached there, and `.bkit/providers.md` should say so | Fallback until trialled |

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Approach A: the verb returns count, verdict and message, and stores nothing | B (count only); C (stored state) | Step 6, `Engine over agents`, against B. Step 5 (fewest moving parts) and `One home per fact` against C |
| Put the verb under the existing `context` noun | A new `bkit manage` noun; `counters`, which reads only `status.jsonl` | Step 2: #1352 has not decided on a `manage` family, and this leaves it open. The owner's Q1 answer overrides "no new CLI" in decision `1073-bkit-manage-non-step-workflow-on-existing-commands` for this one verb |
| Do not count in the after-compaction hook | Add the count to the hook's message | Step 2: Q1 chose the saved chat files, and decision `1305-compaction-message-stays-fixed-text` keeps run values out of that message |
| Keys `bkit.workflows.manage.compaction` = `{ stop, warnAt, stopAt }` | `mode: "warn"` / `"stop"`; `maxWarn` / `maxStop`; reuse of `ask` | Step 2: a boolean plus limits matches the neighbouring blocks. `ask` is avoided because neither value asks a question |
| Invalid settings use the defaults, with a `bkit check` advisory and a line in the verb's output | Strict error, as `readEscalateSetting` does | Goal `Runs finish unattended`: a typo should not stop a run, and 10 / 15 still protects it. There is never a silent "no limit" |
| `active` stays in the keep-the-workers form and is removed only on a full stop | Remove it on every stop, as #1366 Task 2 says | Step 1: removing it makes manager answers to live workers invalid |
| The fresh manager finds the newest `{RUN_DIR}/handover-{N}.md` from `{PARENT}`, and the restart line names the file as well | A new `Parent:` form that accepts a file path | Step 5: `{RUN_DIR}` already follows from `{PARENT}`, so no new input form is needed |
| Prompt check at two points: recovery and before starting or briefing a worker | Recovery only; a hook that blocks new workers | Recovery alone fails when the manager skips it. A blocking hook is more than an honest slip needs (`Agents mean well`), and can follow if real runs still miss the stop |
| **For the owner to confirm:** #1366's file name, public post and `active` step change as listed above | Leave #1366 as written and convert its output here | Q7 is newer than #1366's text. Changing #1366 before it is built avoids building the same step twice |
