Verdict: FAIL
Failures: 1
<!-- verdict:end -->

# Design Summary

## Verdict

FAIL

- design-spike FAIL
- design-apply-review CONCERNS
- design-organise CONCERNS
- 7 grill answer(s) assumed without the owner
- 6 deferral(s) from this run remain open

## Decisions Taken Without You

- design.grill Q1 How exact the reminder is: the design assumes A) Name the exact files — `bkit workflows start` writes the workflow, run and feature into the chat's existing per-session state file, and the compaction hook builds the message from it; a chat running no workflow gets the rules line only (ask:false, LOCAL): the fixed sentence fails exactly when the summary has lost the run; step 2 supports it, the state file and `hostChat` (`.bkit/core/engine/commands/workflow/run-facts.ts:778`) already exist (Improve over duplicate).. Decided by step 6, goal: Runs finish unattended. Needs your confirmation at the plan's Acceptance Scenario box. (`docs/plans/202612/logs/1305-compaction-re-read/design-grill-1.md`)
- design.grill Q2 How much of the workflow file to re-read: the design assumes A) The whole file; the design must say how a host whose read tool stops at about 60,000 characters reads the whole file, for example in bounded pages until the end (ask:false, LOCAL): this run's owner directs a full re-read of the manager prompt after every compaction, and decision `never-recommend-word-neutral-filler-trimming` points toward complete text; step 6, goal Quality code out (above Fewer tokens), a partial read can miss a loop-back step.. Decided by step 2. Needs your confirmation at the plan's Acceptance Scenario box. (`docs/plans/202612/logs/1305-compaction-re-read/design-grill-1.md`)
- design.grill Q3 Antigravity, which has no compaction hook: the design assumes A) Build a stand-in where a live check proves a reliable signal on a named Antigravity version, else record "no route" with the version and the fallback; the stand-in uses no new storage beyond the existing state file and hook, and delivers the message at most once per compaction (ask:false, LOCAL): fill the gap where feasible.. Decided by step 6, goal: Build on the host. Needs your confirmation at the plan's Acceptance Scenario box. (`docs/plans/202612/logs/1305-compaction-re-read/design-grill-1.md`)
- design.grill Q4 When the run record cannot be read: the design assumes A) The rules line plus the fixed sentence "if you are running a /bkit-* workflow, re-read its workflow file and input file too" (ask:false, LOCAL): an unreadable record is no proof that no run exists, so saying nothing about the run would be incorrect; goal Runs finish unattended agrees.. Decided by step 1. Needs your confirmation at the plan's Acceptance Scenario box. (`docs/plans/202612/logs/1305-compaction-re-read/design-grill-1.md`)
- design.grill Q5 Subagents: the design assumes A) Leave subagents on today's rules-only behaviour; a Codex subagent must never be told its parent's run, and where the host gives no subagent marker the limit is documented in `providers.md` (ask:false, LOCAL): Scope discipline, the Outcome names the chat that runs the workflow.. Decided by step 1. Needs your confirmation at the plan's Acceptance Scenario box. (`docs/plans/202612/logs/1305-compaction-re-read/design-grill-1.md`)
- design.grill Q6 Resumed sessions: the design assumes A) Only a resume that loads a summary (reported as a compaction, or shown summarised by the spike) gets the wider message; a resume that restores the full history gets today's startup line (ask:false, LOCAL): the read is lost only when a summary replaces the history; the spike checks each host's resume behaviour live.. Decided by step 3. Needs your confirmation at the plan's Acceptance Scenario box. (`docs/plans/202612/logs/1305-compaction-re-read/design-grill-1.md`)
- design.grill Q7 Draft acceptance scenario: the design assumes A) Yes — the draft becomes the design's starting point, with one addition: the changes to agent hooks and guards (the read guard, the per-chat state writes and the compaction hooks) are `Sensitive files`, so the design lists each as an exact protected edit for the owner to approve at plan time (`Sensitive-file changes`), naming them without deciding them (ask:false, LOCAL): every part is drawn from the issue text, Q1-Q6 and facts read from the repo.. Decided by step 3. Needs your confirmation at the plan's Acceptance Scenario box. (`docs/plans/202612/logs/1305-compaction-re-read/design-grill-1.md`)
- design.questions Open question 2 — what does a Codex chat get, given that Codex hooks inside a subagent report the parent's session id?: settled as B) Codex main chats get the exact files once build Task 0 shows that a subagent's compaction fires no `SessionStart`; until then, and if it does fire, every Codex chat gets the fixed sentence (option A). — The live evidence decides: the spike settled that a Codex subagent carries its own agent_id on tool calls but left its own compaction event unsettled, so the outcome follows Task 0's live check, keeps the assumed no-parent-run guarantee on every outcome, and needs no driver migration.; evidence docs/plans/202612/logs/1305-compaction-re-read/design-spike.md:33 (settled, LOCAL). Decided by step 3. Answer after close to override. (`docs/plans/202612/logs/1305-compaction-re-read/design-settled-1.md`)
- design.questions Open question 3 — how should the Antigravity stand-in detect a compaction?: settled as A) Use only the `CHECKPOINT` record, reading the transcript bytes appended since the last call. — The spike proved on Antigravity CLI agy 1.6.4 that the transcript gains a CHECKPOINT record after both a manual and an automatic compaction, and that a deny-once stand-in on it makes the agent re-read the files to their last line; the size-drop backup adds a 256 KiB tail read and an unproven false-drop risk.; evidence docs/plans/202612/logs/1305-compaction-re-read/design-spike.md:26 (settled, LOCAL). Decided by step 3. Answer after close to override. (`docs/plans/202612/logs/1305-compaction-re-read/design-settled-1.md`)
- design.questions Open question 4 — should `/bkit-auto` be named too?: settled as A) Accept the gap; the record names the dispatched phase's run only. — Option B adds a flag to the start contract and a second message path to cover a handful of lines of bkit-auto.md, so A has fewer moving parts with no loss on usability, speed or cost for the phase runs.; evidence docs/plans/202612/logs/1305-compaction-re-read/design-v3-organised.md:341 (settled, LOCAL). Decided by step 5. Answer after close to override. (`docs/plans/202612/logs/1305-compaction-re-read/design-settled-1.md`)
- design.questions Open question 5 — what happens when the re-read is too large for the chat's window?: settled as A) Keep the whole files always, and only warn when the estimate passes 40% of the window. — Options B and C bring back a partial read that can skip a step the run still needs, which the whole-file answer exists to prevent; the warning leaves the window size to the owner without losing any step.; evidence goal:Runs finish unattended (settled, LOCAL). Decided by step 6, goal: Runs finish unattended. Answer after close to override. (`docs/plans/202612/logs/1305-compaction-re-read/design-settled-1.md`)
- design.questions Open question 6 — does the Cursor route proven on the Cursor CLI also work in the Cursor IDE?: settled as A) Ship the CLI-proven route for both surfaces, check the IDE in build Task 0, and record "no route" with the fallback in providers.md for the IDE if it fails. — The route costs nothing where it does not fire, and Task 0 settles the IDE before any claim about it ships, so the weaker surface gets the message wherever it works.; evidence goal:Build on the host (settled, LOCAL). Decided by step 6, goal: Build on the host. Answer after close to override. (`docs/plans/202612/logs/1305-compaction-re-read/design-settled-1.md`)
- design.questions Open question 7 — does the Antigravity App write the same `CHECKPOINT` record as the CLI?: settled as A) Use the stand-in on the App where build Task 0 finds the record, else rely on the fallback line in the steps-finish recommendation. — The assumed Antigravity answer fills the gap wherever a live check proves a signal, and one more live check is the only cost.; evidence goal:Build on the host (settled, LOCAL). Decided by step 6, goal: Build on the host. Answer after close to override. (`docs/plans/202612/logs/1305-compaction-re-read/design-settled-1.md`)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| design-start-workflow | - | - | 1 | - |
| design-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1305-compaction-re-read/design-input-1.md` |
| design-grill | - | - | 1 | `docs/plans/202612/logs/1305-compaction-re-read/design-grill-1.md`, `docs/plans/202612/logs/1305-compaction-re-read/design-input-1.md` |
| design-brainstorm-ideate | - | - | 1 | `docs/plans/202612/logs/1305-compaction-re-read/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/1305-compaction-re-read/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/1305-compaction-re-read/design-brainstorm-ideate-3.md` |
| design-generate | - | - | 1 | `docs/plans/202612/logs/1305-compaction-re-read/design-v1-draft.md` |
| design-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1305-compaction-re-read/design-review-1.md`, `docs/plans/202612/logs/1305-compaction-re-read/design-review-2.md` |
| design-spike | FAIL | - | 1 | `docs/plans/202612/logs/1305-compaction-re-read/design-spike.md` |
| design-apply-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1305-compaction-re-read/design-v2-reviewed.md` |
| design-organise | CONCERNS | - | 1 | `docs/plans/202612/logs/1305-compaction-re-read/design-v3-organised.md` |

## Resolved Findings

None

## Reassessed Findings

- design-review CONCERNS, remaining findings assessed by design-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| design-start-workflow | - | - | - |
| design-worktree-setup | - | - | `docs/plans/202612/logs/1305-compaction-re-read/design-input-1.md` |
| design-grill | - | 1 | `docs/plans/202612/logs/1305-compaction-re-read/design-grill-1.md`, `docs/plans/202612/logs/1305-compaction-re-read/design-input-1.md` |
| design-brainstorm-ideate | - | 1 | `docs/plans/202612/logs/1305-compaction-re-read/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/1305-compaction-re-read/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/1305-compaction-re-read/design-brainstorm-ideate-3.md` |
| design-generate | - | 1 | `docs/plans/202612/logs/1305-compaction-re-read/design-v1-draft.md` |
| design-review | CONCERNS | 1 | `docs/plans/202612/logs/1305-compaction-re-read/design-review-1.md`, `docs/plans/202612/logs/1305-compaction-re-read/design-review-2.md` |
| design-spike | FAIL | 1 | `docs/plans/202612/logs/1305-compaction-re-read/design-spike.md` |
| design-apply-review | CONCERNS | 1 | `docs/plans/202612/logs/1305-compaction-re-read/design-v2-reviewed.md` |
| design-organise | CONCERNS | 1 | `docs/plans/202612/logs/1305-compaction-re-read/design-v3-organised.md` |

## Suggested Plans

### P-1: Re-read message on Claude, Codex and OpenCode

Covers: WS-1 (Owner decisions and protected-edit approvals), WS-2 (Shared JS hook part (`session-rules-advisory.js`) with Codex and OpenCode delivery), WS-3 (Shell part (`preflight-rules.sh`) and Claude delivery), WS-4 (Engine writer, refresh, clear and diagnostics), WS-5 (OpenCode 2.x read-guard reset), WS-6 (Codex subagent outcome), WS-7 (Core host docs, mirrors and live verification)
Requires: []

### P-2: Re-read message on Cursor

Covers: WS-8 (Cursor live checks), WS-9 (Cursor delivery driver and registration)
Requires: [P-1]

### P-3: Re-read message on Antigravity

Covers: WS-10 (Antigravity App live check), WS-11 (Antigravity stand-in and read-guard reset), WS-12 (Antigravity App fallback re-read line)
Requires: [P-1]


## Open Questions

- **Open question 1 — may the after-compaction message carry run-specific text?** An earlier owner decision says the rules reminder is one fixed sentence that never carries issue or user text (decision `700-session-start-rules-read-advisory`). This design puts the run's file paths, its feature id, its run number and two line counts into the message, all built and checked by the engine, never copied from issue or user text (D3).
  - A) Allow engine-checked values only — the agent gets its exact files even when the summary lost the run; the reminder is no longer fixed text.
  - B) Keep the fixed text and use only the fixed sentence — nothing new in the message, but the agent must work out its run from the summary, which is the failure this issue exists for.
  - Recommended: A — `Decision order` step 6, goal **Runs finish unattended**; step 2 keeps decision 700 for everything except engine-checked values.
  - Default if unanswered: A, with the departure named again in the plan's `Sensitive-file changes` entry for `session-rules-advisory.js`.
- **Settled question 2 (assumption) — what does a Codex chat get, given that Codex hooks inside a subagent report the parent's session id?** Codex main chats get the exact files once build Task 0 (Flow 6.5) shows that a subagent's own compaction fires no `SessionStart`. Until then, and if it does fire, every Codex chat gets the fixed sentence. No Codex driver changes and no driver migration.
  - Step: 3. The spike settled that a Codex subagent carries its own `agent_id` on tool calls (spike C17) but left its own compaction event unsettled (spike C18), so the outcome follows Task 0's live check and keeps Q5's guarantee on every outcome.
  - Evidence: `docs/plans/202612/logs/1305-compaction-re-read/design-spike.md:33`.
  - An owner answer overrides it.
- **Settled question 3 (assumption) — how should the Antigravity stand-in detect a compaction?** Use only the transcript's `CHECKPOINT` record, reading the transcript bytes appended since the last call. No context-size backup signal.
  - Step: 3. On Antigravity CLI `agy` 1.6.4 the transcript gains a `CHECKPOINT` record after both a manual and an automatic compaction (spike C11), and a deny-once stand-in on it made the agent re-read the files to their last line (spike C15). The size-drop backup adds a 256 KiB tail read and an unproven false-drop risk.
  - Evidence: `docs/plans/202612/logs/1305-compaction-re-read/design-spike.md:26`.
  - An owner answer overrides it.
- **Settled question 4 (assumption) — should `/bkit-auto` be named too?** No. The record names only the dispatched phase's run, and the gap between dispatch and that phase's `workflows start`, and after its close, is accepted. `workflows start` gains no `bkit-auto` flag.
  - Step: 5. A flag on the start contract and a second message path would cover only a handful of lines of `bkit-auto.md` (141 lines), so accepting the gap has fewer moving parts with no loss on usability, speed or cost.
  - Evidence: `docs/plans/202612/logs/1305-compaction-re-read/design-settled-1.md:13-17`.
  - An owner answer overrides it.
- **Settled question 5 (assumption) — what happens when the re-read is too large for the chat's window?** The message always names the whole files, and the engine only warns when the estimate passes 40% of the window (D26). No partial read and no dropped input file for oversize runs.
  - Step: 6, goal **Runs finish unattended**. A partial read or a dropped input can skip a step the run still needs, which the whole-file answer (Q2) exists to prevent; the warning leaves the window size to the owner.
  - Evidence: goal **Runs finish unattended**.
  - An owner answer overrides it.
- **Settled question 6 (assumption) — does the Cursor route proven on the Cursor CLI also work in the Cursor IDE?** Ship the CLI-proven route for both surfaces, check the IDE in build Task 0 (Flow 6.1), and record "no route" with the fallback in `providers.md` for the IDE if the check fails.
  - Step: 6, goal **Build on the host**. The route costs nothing where it does not fire, and Task 0 settles the IDE before any claim about it ships.
  - Evidence: goal **Build on the host**.
  - An owner answer overrides it.
- **Settled question 7 (assumption) — does the Antigravity App write the same `CHECKPOINT` record as the CLI?** Use the stand-in on the App where build Task 0 (Flow 6.3) finds the record, else rely on the fallback line in the steps-finish recommendation.
  - Step: 6, goal **Build on the host**. The stand-in fills the gap wherever a live check proves a signal, and one more live check is the only cost.
  - Evidence: goal **Build on the host**.
  - An owner answer overrides it.
- **Every grill answer is the manager's, not the owner's.** Q1-Q7 were answered by the manager of the managed run on #1094 (`by: manager`). The design follows each one as assumed; the owner has confirmed none of them, and D13-D16 change the manager-accepted draft.
- **Live checks still decide three surfaces (Flow 6).** The spike settled the CLI routes on all five hosts (spike C2-C8, C11-C15, C17, C19, C20). The Cursor IDE (Settled question 6), the Antigravity App (Settled question 7) and a Codex subagent's own compaction (Settled question 2) need sessions the spike could not create. Grok Build runs Cursor's hooks only with `cursor_hook_entries` on (`providers.md` § ReadGuard, Gaps); the spike enabled it per run with `GROK_CURSOR_HOOK_ENTRIES=1`.
- **A chat the engine cannot confirm gets rules only.** `hostChat` confirms a chat only when the host's chat-id variable matches a hook record. On the Cursor CLI, agent shells set `CURSOR_CONVERSATION_ID` to the chat id (spike C8); on the Cursor IDE it is unverified, and build Task 0 checks it (Settled question 6). Where it is not set, Cursor never gets the exact message, whatever its delivery route, and `rereadRecord` shows `skipped` with `no-confirmed-chat`.
- **Writes can race.** The hook writer rewrites in place (`O_TRUNC`), so a reader can see a torn file (it reads as damaged and gets the fixed sentence), and a hook merge that read before the engine's write can drop the run. `workflows start` reads its record back, and every `steps finish` rewrites it (Flow 3); the plan decides whether the JS writer moves to write-then-rename, as the shell writer already does.
- **A fault in the shell reader can refuse a Cursor session.** The reader runs under `set -euo pipefail` in a hook Cursor registers `failClosed: true`; on Claude the same fault skips the tracker guard. D24 makes it fail-open and requires the Bats test under `/bin/bash` against every damaged file shape.
- **The Antigravity stand-in can deny tool calls.** A false `CHECKPOINT` match, a claim that does not land, or parallel first calls could deny more than once. D25 claims before it denies, allows on any failure, and `BKIT_COMPACT_REREAD=off` turns it off.
- **A host release can stop a route without any error.** A renamed event, field or `source` value ends delivery silently. The chat statistics' `compactionRulesRereads` shows the drop, and `providers.md` carries each route's per-release recheck (D30).
- **Old installed drivers.** A consumer whose drivers predate this change replaces the whole state file on its next hook write, after `workflows start` has read its record back. The result is the rules-only message, which is safe, and the next `steps finish` rewrites the record; `bkit check` reports the stale driver.
- **Token cost per compaction (Q2).** About 32k tokens for `bkit-build.md`, plus the input file, which embeds the plan, design and audits (`workflows.ts:3054-3076`): about 54k tokens for a median build chat, 82k at p90 and 106k at most (D26, Settled question 5). Counting compactions stays with #1301.
- **Contract change.** `workflows start` output and its `session` row gain `rereadRecord`; `workflows close` and `fail` output gain `rereadClear`. Per `Contract changes`, the plan greps `.bkit/core/workflows/`, `.bkit/core/prompts/` and `.bkit/core/docs/templates/` for readers of the start and close output and traces the resume, no-plan convert, per-group and remediation paths. `docs/data-schema.md` and `docs/observability.md` § Signals gain the fields.
- **Doc drift found while designing.** In scope (Success criterion 5): `providers.md` § Rules-read advisory, Dedup scope, says Claude and Cursor's `SessionStart` hooks hold no state on disk, which `bkit_record_host` contradicts; and § ReadGuard says OpenCode 2.0 plugins get no event subscription, while `bkit-rules.js` subscribes on 2.6.5. Outside this design: `docs/security.md:22` still says "Cursor runs no bkit hook today", stale since #1289 closed. That line belongs to the owner-answer guard, so it is proposed here, not fixed.
- **Sensitive-file changes for the owner to approve at plan time (Q7), named, not decided:**
  - `.bkit/core/hooks/session-rules-advisory.js`: the composer, the fixed-sentence constant, merge-on-write in the four writes, the three-outcome reader with its `runAt` check, the `compactedAt` merge on re-arm, and the off switch.
  - `.bkit/core/hooks/preflight-rules.sh`: the fixed-sentence constant, the fail-open `compactAdvice` reader with its brace and `runAt` checks, the `agent_id` check, the Claude-compat-under-Grok skip, the off switch, and the host write that runs only when no readable record exists.
  - `.bkit/core/hooks/antigravity-hook.js`: the `CHECKPOINT` stand-in, its claim and its fail-open deny-once.
  - `.bkit/core/hooks/readguard-engine.js`: the reset when the state file's `compactedAt` is newer than the log, reading the state file through `session-rules-advisory.js`, which the OpenCode read guard's managed block then splices. The Claude, Codex and Cursor read-guard blocks stay byte-identical for `readguard-parity.integration.test.ts`.
  - `.bkit/core/.codex/hooks/bkit-rules.cjs`: no driver change (Settled question 2); the part it splices carries the stored-text return.
  - `.bkit/core/.opencode/plugin/bkit-rules.js` and `.bkit/core/.opencode/plugin/bkit-readguard.js`: no driver change; the parts they splice carry the stored-text return and the `compactedAt` reset.
  - `.bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs`: its managed block splices `session-rules-advisory.js` and calls the stand-in. No `hooks.json` registration changes.
  - New `.bkit/core/.cursor/hooks/bkit-rules.cjs` and `.bkit/shared/.cursor/hooks.json` `preCompact` and `postToolUse` entries, neither registered `failClosed`; plus the install manifest and render entries that ship the new driver and the `bkit check` drift coverage for it.
  - `.bkit/core/.claude/hooks/bkit-preflight.sh` and `.bkit/core/.cursor/hooks/bkit-preflight.sh`, only if the splice of the shell part needs a change.
  - The engine's per-chat state writes: `run-facts.ts` (`advisoryHook` exposing the writer and the composer; `hostChat` gaining `confirmed`), `workflows.ts` (start, close, fail) and `steps.ts` (refresh).
- **Untrusted input.** No embedded directives were seen in the parts of `related-issues.md` read for this design.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-design #1305
```
