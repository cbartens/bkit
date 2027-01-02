Verdict: CONCERNS
Spike: true

<!-- verdict:end -->

# Design Review

Lens: Buildability — prior art, stack feasibility, library fit, integration risk.

## Prior Art Search

The capability map (`docs/capabilities.md`) has no row for counting compactions or for a manager handover. Text search over the engine, prompts and workflows found the candidates below. "Measured" means a read-only count on this machine on 27 December 2026, with no chat text printed.

- **Find the calling chat.**
  - Exists: `hostChat` (`.bkit/core/engine/commands/workflow/run-facts.ts:831`), in use by `steps.ts` and `workflows.ts`.
  - Fit: it covers all five hosts and nested shells. It trusts the id in the environment, which is wrong after one kind of Claude restart (see `CRITICAL`).
  - Recommendation: `EXTEND-EXISTING`. The command calls it, and `context.ts` already imports `steps.ts`, which uses it, so no new import cycle arises.
- **Count one chat's compactions while it runs.**
  - Exists: the marker tests in `.bkit/core/engine/shared/chats.ts` (Claude `:816`, Codex `:998` and `:1028`, OpenCode `:1205`, Cursor `:1319` and `:1362`) and the two live size readers (`:1987`, `:2062`).
  - Fit by host:
    - Claude: proven. 342 local transcripts hold markers, and none mixes its own markers with another chat's, so one chat is one file.
    - Codex: proven, up to 20 in one chat. All 290 chats with a compaction hold only `compacted` rows and no `context_compacted` event, so the count has to keep using the higher of the two, as `:1062` does.
    - OpenCode: proven, up to 4 in one chat.
    - Antigravity: proven on the App as well as the CLI (see `CRITICAL`).
    - Cursor: unproven. All 97 readable chats count 0.
  - Recommendation: `EXTEND-EXISTING`, as the design says.
- **A counter built into the host.**
  - Exists: none found. Claude Code offers `PreCompact` and `PostCompact` hooks and a `SessionStart` source `compact` ([hooks](https://code.claude.com/docs/en/hooks.md)), but the visible part of that page names no counter. A web search found only open requests for one.
  - Recommendation: `BUILD-CUSTOM` on the readers above. Hooks were ruled out by the owner's Q1 answer.
- **Compare with limits and word the message.**
  - Exists: `.bkit/core/engine/commands/workflow/compaction-advice.ts`, a leaf module that owns the per-host policy.
  - Recommendation: `EXTEND-EXISTING`. It has to stay free of workflow-command imports (decision `1240-compaction-advice-engine-module`), and the design keeps it so.
- **Settings.**
  - Exists: `SEEDED_BKIT_DEFAULTS` (`install/modules/core.ts:652`), `addMissingKeys`, `readBkitConfig` and the two `detectInvalid…Settings` advisories.
  - Recommendation: `EXTEND-EXISTING`. A missing block is added on upgrade, so no migration is needed.
- **Handover, stop steps and takeover.**
  - Exists: #1366 (specified, not built) for the prompt, the section list and five short stop steps. The `manage` prompt's § Watch and recover context step 5 covers recovery.
  - Fit: covers the writing and the full form. The gap is the keep-the-workers form.
  - Recommendation: `EXTEND-EXISTING`, with the reuse caveat under `CRITICAL` about where the text goes.
- **Common practice.** Practitioner advice is to write a short handover and open a new chat once a chat gets large ([example](https://flaviocopes.com/context-degradation.md)). The one web search made here found no vendor source that gives a compaction count, which matches the issue's own research. The approach is standard, and the numbers are the owner's judgement.

## Stack Feasibility

The engine half can be built today with the approved stack: TypeScript, Node 24 and no new package. The workflow half cannot be built yet, because its files do not exist.

- **Engine half (reader, verdict, settings, command):** every piece extends a module that is on `dev`. A read of this session's own chat by id took 88 ms, against 2.6 s to list all 811 Claude chats, so opening one chat by id is the right choice.
- **Line-by-line reading is needed.** The largest local Claude transcript is 470 MB, and Node's longest string is 536,870,888 characters. A whole-file read is close to failing, and today's readers turn that failure into no records.
- **Compressed Codex files:** the reader also has to stream `.jsonl.zst` files. 2,587 local Codex files are compressed. `zlib.createZstdDecompress` exists in the pinned Node.
- **Exit code:** a command's own codes must be 3 to 79 (`.bkit/core/engine/commands/lib.ts:61`), so `unreadable` fits.
- **Permissions:** no host needs a new allow rule. The rendered settings only deny `bkit manage end` and ask for `decisions apply --by=owner`. The trial "runs without a prompt on every host" can be one line in the other trials.
- **Workflow half:** `.bkit/core/workflows/bkit-manage.md` and `bkit-utility-manage-handover` are not on `dev`. The chain is #1287 (in build), then #1073 (planned), then #1366 (specified), then this issue. The owner accepted that order (Q4).
- **Word ceiling:** the agent-read text is exactly at its ceiling, with no room to spare. Every added word in the workflow or the prompt needs an approved raise.

## Library / API Evaluation

No library is added, so package footprint and licence do not change. The runtime dependency list stays at `cross-spawn`. The APIs below are what the design relies on.

<!-- prettier-ignore -->
| API | Maturity | Footprint | Types | Note |
| --- | --- | --- | --- | --- |
| `node:readline` and `node:fs` streams | Stable, built in | None | Yes | `readline` is already imported in `install/uninstall.ts:27`, for prompts. |
| `node:zlib` `createZstdDecompress` | Built in; present in the pinned Node 24.22.0 | None | Yes | Needed for compressed Codex chats. |
| `node:sqlite` through `withDbSync` | Built in, already used | A temporary copy of the whole database per read | Yes | The local OpenCode database is 4.2 GB, and opening it through the engine took 7.8 s. |
| Claude transcript `compact_boundary` | Internal format, not documented as a contract | None | Hand-written guards | Steady across all local files. |
| Codex rollout `compacted` | Internal format | None | Hand-written guards | The second marker, `context_compacted`, no longer appears in any local file. |
| Antigravity transcript `CHECKPOINT` | Internal format; the [compact page](https://antigravity.google/docs/commands/compact.md) describes the checkpoint | None | Hand-written guards | Present on the App and the CLI. |
| Cursor `isSummary` marker | Internal format | A temporary copy of a 1.2 GB database | Hand-written guards | No local chat holds one. |
| `CLAUDE_CODE_SESSION_ID` | [Documented](https://code.claude.com/docs/en/env-vars.md) | None | n/a | "is updated on `/clear`". It may be wrong after `--continue` (see `CRITICAL`). |

## Integration Risk

- **Engine: low.** The command is read-only and new. The one shared file with real reach is `shared/chats.ts`, which also feeds the closing telemetry and the harvest scripts. Moving each marker test into a shared helper has to leave those counts unchanged, and the existing reader tests cover that.
- **Settings: low.** One added block. `bkit check` gains one advisory.
- **Manager workflow: medium.** The change reaches every managed run on five hosts, because it replaces "keep this chat for the whole run". A wrong stop costs an idle night and restarts workers on most hosts. A missed stop returns to today's behaviour.
- **#1366: medium.** The design changes an issue that is marked ready (`next:build`): the file name, what is posted, when `active` goes and which workers close. If somebody builds #1366 first, those steps are written twice and full handovers go public until this issue lands. The design's open question 1 covers this, and its recommendation (A) is right by step 5.
- **`active` marker: low.** Keeping it through a manager change matches decision `1300-manager-answers-honoured-only-in-bound-runs`.
- **Host trials: medium.** Four manager-change trials decide how much of the takeover text is ever used. The design ships the safe form first, so a failed trial blocks nothing.
- **Monorepo:** not applicable. bkit publishes one package.
- **Necessity check:** no design part was found that serves no criterion or guards an unreachable case. `carry on` and the window note have no criterion of their own, but the owner decided both (Q10 and 21 December 2026).

## PoC Approach

1. **Count:** write a throwaway script that takes a host and a chat id, opens that one chat, streams it and prints the count or a reason. Run it on a known Claude chat (68 compactions), a Codex chat (20), an OpenCode chat (4) and an Antigravity App chat (11), and compare each result with the closing telemetry's reader.
2. **Verdict:** feed counts 9, 10, 14, 15 and 21 through the comparison in both modes. Include a repeated recovery check, a restart without a compaction and a mark from another chat.
3. **Reset:** in a throwaway Claude desktop chat with one running side session, type `/clear`, then check that the chat id changed, the count is 0, and the side session still reports back.
4. **Resume:** exit a Claude CLI chat that has a compaction, start it again with `claude --continue`, and check which id the shell sees.

Steps 1 and 2 need no host. Steps 3 and 4 decide the Claude wording. The other hosts start with the finish-the-step form, so their trials can follow later.

## Unknowns & Blockers

**Need a live run:**

- **Claude CLI after `--continue`:** whether the shell sees the resumed chat's id or the start-up id. The documentation says it "may" be the start-up id.
- **Claude desktop `/clear`:** whether the chat id changes there as documented for Claude Code, and whether side sessions still wake the cleared chat.
- **Claude CLI `/clear` with teammates:** the [agent teams page](https://code.claude.com/docs/en/agent-teams.md) says `/clear` acts on the lead's conversation, and that a team's name comes from the session id. It does not say what happens to running teammates.
- **Codex desktop:** whether a new chat can wait on workers that another chat created.
- **Cursor:** whether the summary marker appears at all, and whether a second summary replaces the first.

**Blockers for the workflow half:**

- #1073 and #1366 have to land first, and #1073 waits for #1287.

**Settled by this review, no trial needed:**

- One compaction in the Antigravity App. The App writes `CHECKPOINT` records.

## Verdict Reasoning

`CONCERNS`. The design can be built with the current stack and no new package, it reuses the right modules, and no capability is wrongly marked `NEW`. The minimal proof fits in the word limit, so there is no size caveat.

Four caveats need a change to the design first, and each has a small fix:

1. The count can drift too high through the after-compaction flag.
2. The count can be lost when a Claude chat is resumed.
3. The Antigravity App facts are wrong, in a way that makes the build smaller.
4. The one-off stand-down and takeover text sits in the file that is sent on every turn, against an owner decision recorded in #1366.

No `FAIL` condition holds: the unbuilt blockers are an order that the owner chose, not a limit of the stack.

## CRITICAL

- **The after-compaction flag can push a correct count too high, and it stays there.** `--after-compaction` adds 1 to the mark even when the host's count is readable and right. The recovery step also runs after a restart, with no compaction, and it can run twice for one compaction. Each time, the mark becomes one higher than the host's count, the command switches to `source: notes`, and every later check keeps the gap. The manager then warns and stops early, and tells the owner that the host's record cannot be trusted. This puts the notes above the engine's count, against Q1 and the goal `Engine over agents`. Fix (step 1): let a readable host count win. Use the added 1 only when the host's count is unreadable, when it is 0 straight after a compaction, or on a host listed as not cumulative (Cursor until its trial). Pass the flag only after a compaction, never after a restart.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:169`, `:186-190`, `:210`
  **Confidence:** likely
  **Evidence:** Design § The mark, second bullet. `.claude/commands/manage.md:313`: "After compaction or a restart, recover before you act on any message". #1073's plan keeps that section.
- **Resuming a Claude chat can lose the count.** The design relies on the shell's chat id and cites only its `/clear` behaviour. The same documentation entry says that on `--continue`, or `--resume` without an id, the shell "may receive the initial startup ID instead". The command would then look for another chat's file, and also throw away the mark, because the mark's fingerprint no longer matches. A manager at 14 compactions would be told once that the count is unreadable and would start again at 1, so it could run another 15. Fix (step 1): never drop a mark from another chat silently. Return its own reason, and let the manager compare the id with the newest `Taken over:` line. A real takeover starts at 0. A resumed chat keeps the mark's count as the lowest count. Add the case to `Key Edge Cases` and the trials.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:168`, `:171`, `:267`
  **Confidence:** likely
  **Evidence:** https://code.claude.com/docs/en/env-vars.md, entry `CLAUDE_CODE_SESSION_ID`. `ownChatId` (`.bkit/core/engine/commands/workflow/run-facts.ts:813`) reads that variable only.
- **The Antigravity App does compact by itself, and it records each one.** The design says that the App's record is unproven, that the App rarely compacts by itself, and that the limits seldom apply there. The App's own data folder holds 214 `CHECKPOINT` records in 161 chats from 29 November to 27 December 2026. At every one, the chat fell from at least 482,000 tokens (median 510,000) to at most 53,000 (median 26,000). Two chats reached 11, past the warning limit. Fix (step 3): list the App as counted from the saved chat, drop the App trial, and correct the reason in deferral `1301-context-size-limit-for-rare-compaction-hosts`. State in the window note that each App compaction covers far more work than the 300000-token window the limits were measured at. The IDE has too little data (2 records in 1 chat) and can keep the mark as its fallback.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:67`, `:79`, `:265`, `:355`
  **Confidence:** proven
  **Evidence:** Read-only count over `~/.gemini/antigravity/brain/*/.system_generated/logs/transcript.jsonl`, comparing the `PLANNER_RESPONSE` size before and after each record. The [compact page](https://antigravity.google/docs/commands/compact.md) says "Antigravity automatically compacts older turns when a conversation approaches the model's context limit."
- **Reuse caveat: the stand-down and takeover text belongs with #1366's prompt, not in the manager workflow.** The design puts the keep-the-workers form (7 steps and the rules after standing down) and the takeover order (7 steps) in `bkit-manage.md`, which is sent on every turn. On 27 December 2026 the owner decided in #1366 to keep the full procedure out of the `manage` text for that reason, and Q3 as narrowed adds this form to #1366's procedure. Both parts run once per handover. Fix (step 2, and the goal `Fewer tokens`): keep in the workflow only the two check points, the verdict actions and the short stop steps that only the manager can do. Have `bkit-utility-manage-handover` write the takeover order into the handover's `Restart` section, where the fresh manager reads it once. If the design keeps the text in the workflow, it has to put that departure to the owner.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:115`, `:222-250`
  **Confidence:** likely
  **Evidence:** #1366 § Narrative, "Decided by the owner on 27 December 2026". `docs/plans/202612/logs/1301-warn-hand-manager/design-input-1.md:417`.

## OPTIONAL

- **Name the word ceilings as a build step.** The ceiling check passes only when the word count equals the ceiling, so the workflow and prompt text of this issue needs a raise that the owner approves. The design's § Docs and permissions does not mention it. The `bkit-manage` header also has to stay under 20,000 characters, so the check belongs in the recovery section, with at most a few words in the header.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:280`
  **Confidence:** proven
  **Evidence:** `scripts/gate/bkit-text-ceiling.mjs:7`; `pnpm bkit:text:ceiling check` prints the three totals at their ceilings. #1073's plan § Workflow source.
- **Make the takeover a branch of the workflow's first step.** #1073's Step 1 writes the owner's starting message and the default settings at the top of the manager notes. A restart line that names a handover would run the same step. Say that a takeover keeps the existing notes and `active` file, and takes its settings from the handover.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:244-245`
  **Confidence:** likely
  **Evidence:** `docs/plans/202612/1073-prepare-install-across-plan.md` § Workflow source, `Step 1 — Start Workflow`.
- **Correct the text above the new settings.** The `bkit.workflows` comment in every consumer's `package.json` says that limits "are fixed when a run starts". This command reads its limits on every call. Say so in the new block's comment.
  **Location:** `.bkit/core/engine/install/modules/core.ts:682`
  **Confidence:** proven
  **Evidence:** Design § Settings, last bullet.
- **State the real cost of an OpenCode check.** Opening the local 4.2 GB database took 7.8 s, because each read copies it first. That is acceptable twice per worker start, and the design accepts it without a figure. The one-chat count itself uses an existing index and takes under 1 ms.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:359`
  **Confidence:** proven
  **Evidence:** Timed `openDbSync` from `dist/shared/chats.js`; index `session_message_session_type_seq_idx`.
- **List Cursor as unproven, not only as possibly stuck at 1.** None of the 97 readable local Cursor chats holds a summary marker, so nobody has seen the marker work on real data here. Start Cursor on the notes count until its trial.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:264`
  **Confidence:** proven
  **Evidence:** `readChatSync` over all local Cursor chats: 97 chats, 0 compactions.
- **Define the mark's separator.** A chat fingerprint already contains a colon (`fp:` plus 12 characters), so `{chat fingerprint}:{count}:{limit}` has four parts, not three. Pick another separator or state the parsing rule.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:166`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/shared/chats.ts:156-160`.
- **Add two facts to open question 2 (the command name).** `bkit manage end` is already a reserved name that every host's rules refuse, and #1355 (`bkit manage watch`, ready to build) is in the same release. Neither blocks `bkit manage compactions`. The recommendation, `bkit context compactions`, still holds by step 2 while #1352 is open.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:369`
  **Confidence:** proven
  **Evidence:** `.bkit/core/hooks/guardrails-deny.js:62`; `.claude/settings.json:239`.
- **Name the blocker in #1366 itself.** The design wants #1073 built first, but #1366 has no blocked-by line and allows building against the five `manage` files. Include the line in the update that open question 1 proposes.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:125`
  **Confidence:** proven
  **Evidence:** #1366 § Tasks, Task 2.
- **Close the older deferral.** `1305-compaction-count-warning` is open and says that this issue builds the count. List it, so that the build closes it.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:62`
  **Confidence:** proven
  **Evidence:** `docs/deferrals.jsonl:948`.

## OUT OF SCOPE

- **`.bkit/core/.bkit/providers.md` describes the App wrongly.** § Context compaction says that several App chats reached about 512k "without compacting" and that the threshold is unknown. The App compacts at about 500,000 tokens. #690 owns that text.
- **#1305 can use the same finding.** Its App half waits on whether the App writes a `CHECKPOINT` record. It does.
