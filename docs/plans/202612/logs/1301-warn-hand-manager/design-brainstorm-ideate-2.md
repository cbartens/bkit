# Design Brainstorm & Ideas

Lens: Optimal trade-off — best long-term shape, legacy constraints set aside.

## Approach A — Engine verdict the manager pulls (stateless count, one command) ⭐ Recommended

`Decision order` step 2: the owner's Q1, Q2, Q5, Q12 and Q13 answers stand, and no fetched source overturns them. Goal: `Engine over agents`. Step 1 drops nothing from this approach.

A new command (working name `bkit manage compactions {PARENT}`) answers in one short line everything that has one right answer. The manager only acts on the answer.

- **Which chat:** its own. The command runs in the manager's shell, so `hostChat` (`.bkit/core/engine/commands/workflow/run-facts.ts:831`) already names the host and chat id. Nobody has to register a manager chat.
- **Count:** read from the host's saved chat file through the readers in `.bkit/core/engine/shared/chats.ts`. No counter is stored. Count the main chat only, never subagent files (`readChatSync` returns them apart, `chats.ts:1949-1954`). Open that one file by id, not through `listChats`, which lists every chat on the machine.
- **Verdict:** `ok`, `warn`, `stop` or `unknown`, against `package.json` settings read on each call. Proposed shape: `bkit.workflows.manage.compaction: { "stop": true, "warnAt": 10, "stopAt": 15 }`, plus the block's `comments` line. `stop: false` is warn-only. A missing block gives the defaults. `stopAt <= warnAt` gives the defaults and a printed line saying so.
- **Small per-chat record** in the run folder under the git common directory: whether the alert was already asked for, the owner's raised stop limit (Q10), and a starting count for a clear that keeps the same file. A new chat id means a new record.
- **Warning text:** printed by the command, including the compaction-window note the owner decided on 21 December 2026 (limits measured at 300000, this repo's configured window, hand over sooner or later).
- **When the manager calls it:** in the after-compaction header step that #1073 already plans (`docs/plans/202612/1073-prepare-install-across-plan.md:151`), and at the start of each round, so one missed recovery is caught at the next.
- **Stand-down:** the command only says `stop`. The procedure is the shared one from #1366 (`bkit-utility-manage-handover`) with the keep-the-workers form added. Host differences (`/clear`, new chat, or finish-step-then-restart) stay in the host blocks of the single `manage` workflow source.

Trade-offs:

- `Complexity`: `MEDIUM`.
- Extensibility: the verdict is the one seam. A token-based measure instead of a count (#690, #1198), a context-size reading for Antigravity, or worker chats can all go behind it without changing the workflow text.
- Risk: the manager is the chat losing detail, and it can skip the call. A second risk is silent: if a host renames its compaction marker, the file still parses and the count reads 0. Guard: the after-compaction call says it follows a compaction, and a count of 0 then returns `unknown`, never `ok`.
- Maintenance: four private chat-file formats, already maintained for `bkit workflows close` telemetry. One new verb, one settings block, one `providers.md` table row per host.
- Friction vs ideal: waits on #1073 (Q4) and #1366 (Q13). Touches `cli.ts`, a new command module, `shared/chats.ts`, `shared/settings.ts` (defaults and validation), the settings seeding in `install/modules/core.ts`, shell permissions for the new verb on every host, `.bkit/providers.md` § Context compaction, the CLI doc, and the `manage` source. No verb under `bkit manage` exists today, and `bkit manage end` is already denied by a guard (`.bkit/core/hooks/guardrails-deny.js:63-68`), so the allow rule must name the new verb only. No migration. Changes to #1366's plan: a numbered private handover file and a short parent comment replace posting `handover.md` in full (Q7).

## Approach B — Host hooks push the verdict, and the engine blocks new starts

The host's compaction hook runs the same count and puts the verdict in front of the manager (and, where the host allows, a message straight to the person). Past the stop limit the engine refuses new workflow starts for that run.

- `Complexity`: `HIGH`.
- Extensibility: a new host needs a hook route before it gets any warning. Once routes exist, other live limits (quota, context size) could use them.
- Risk: partial cover that looks complete. Claude Code and Codex send a post-compaction event, OpenCode 1.x does, OpenCode 2.x is open bug #1288, and `.bkit/core/.bkit/providers.md:448` records no verified route on Cursor or Antigravity. Those hosts still need Approach A's pull, so there are two mechanisms. A hook also fires in worker chats, so the manager has to register its chat id first.
- Maintenance: five hook drivers plus their parity tests, on host events that change between releases. The refusal adds a stored stood-down flag that carry-on and the fresh manager must both clear.
- Friction vs ideal: departs from Q1 (the owner chose a command the manager runs), so it needs the owner's yes. Touches every host hook, the install manifest and `bkit workflows start`. The refusal covers only starts that go through bkit: opening a worker chat is a host tool call, and a running worker's next workflow would be refused too unless the gate tells them apart.

What it does better: the warning no longer depends on the degraded chat remembering (goal `Checks over instructions`). A Claude-only direct message to the person (the hook field `systemMessage`, not verified in this run) is the one part worth revisiting later if real runs show Approach A's call being skipped.

## Approach C — Disposable manager (no long-lived chat, so nothing to count)

All run state lives in the engine, every round starts a fresh model context from it, and the compaction limit disappears.

- `Complexity`: `HIGH`.
- Extensibility: best of the three in theory. Model, window and host changes stop mattering, because no chat lives long enough to be summarised.
- Risk: what only the chat knows (a promise to a worker, a half-made judgement) is lost on every round unless the engine stores it. On hosts where workers belong to the manager's chat, each rotation closes them (Q6).
- Maintenance: a run-state store and a supervisor that wakes the model on host events, per host. That is bkit rebuilding what hosts are building.
- Friction vs ideal: replaces the manager workflow rather than extending it. It contradicts the warn-and-stop answers (Q2, Q5, Q12), the 21 December keep-the-workers decision and #1073's "no new CLI" shape, so step 1 sends it to the human instead of this issue. Token cost is a doubt too: a new chat in these repos already uses about 108k before doing any work (issue comment of 21 December 2026), paid again on every rotation.

The hype check cuts both ways. The issue's research found fresh-context-plus-handover helped one model (Sonnet 4.5) and was dropped for the next (Opus 4.5), so rebuilding the manager around rotation now would bet on a limit that is moving.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Recommend A: an engine command returns count and verdict, and the manager acts on it | B (hooks push, engine refuses starts); C (disposable manager); prompt-only count in the manager's notes | Step 2: Q1 and Q2 stand. Goal `Engine over agents`. B adds a second route that still misses Cursor and Antigravity; C departs from owner decisions (step 1); the notes count was rejected in Q1 |
| No stored counter: the count is read from the chat file each time | A hook or manager-kept counter | Step 5 (fewest moving parts): a new chat reads 0 by itself, and there is nothing to drift or reset |
| The command identifies the manager chat from its own environment | The manager writes its chat id into the run folder; a hook guesses | Step 3: `hostChat` already does this (`run-facts.ts:831`). It settles the issue's "which chat is the manager" question |
| Alert-already-sent and raised stop limit live in a per-chat record in the run folder, and the override also goes in the notes (Q10) | Notes only | Goal `Engine over agents`: "warn once" has one right answer and must survive the compactions that damage the notes' reader |
| Settings under `bkit.workflows.manage.compaction`, with a boolean `stop` beside `warnAt` and `stopAt` | A `mode` string; a top-level `bkit.manage` block | Step 2: Q12 asks for the `bkit.workflows.<workflow>` shape, whose switches are booleans (`ask`). The design picks the final names |
| `unknown` is a verdict of its own, and a 0 right after a compaction is `unknown` | Report 0 when nothing is found | The draft edge case: unreadable is never zero. The manager then counts in its notes and says so |
| Antigravity: report `unknown` with the reason and fall back to the notes | Trigger on context size (`readAntigravityContextSize`, `chats.ts:1987`) | Step 7, open with this recommendation: no source gives a size limit, and the App and IDE never compact by themselves. The design states that this host has no automatic limit |
| No engine refusal of new starts in this issue | Stood-down flag that `bkit workflows start` checks | Step 5: it cannot stop the manager opening a worker chat, so it adds state without closing the gap. Revisit if a run shows the stop being skipped |

For the human to confirm in the design:

- **Window note against Q5:** this repo's configured window is 400000 (`package.json`), so the 21 December warning text will say "hand over sooner than the count suggests" at the 10 and 15 that the owner picked knowing the window had grown. The grill answers do not mention the note, so it still counts. Recommended: keep it.
- **Not tried yet, so the design must not assume them:** whether Claude desktop `/clear` starts a new chat file (it decides whether the starting count in the per-chat record is needed); whether `OPENCODE_SESSION_ID` and `CURSOR_CONVERSATION_ID` in the manager's shell match the ids the chat readers use; whether each host's sandbox lets the command read its chat files; whether workers survive a `/clear`.
