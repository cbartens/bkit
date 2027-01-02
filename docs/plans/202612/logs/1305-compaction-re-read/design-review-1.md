Verdict: CONCERNS
Spike: true

<!-- verdict:end -->

# Design Review

Lens: Buildability — prior art, stack feasibility, library fit, integration risk.

## Prior Art Search

`docs/capabilities.md` has no row for the rules-read advisory, the per-chat state file or `hostChat`. Text search over `.bkit/core/hooks/`, `.bkit/core/engine/` and the host folders confirmed each candidate below. Host docs were fetched on 2026-12-26.

<!-- prettier-ignore -->
| Capability | What exists | Fit | Recommendation |
| --- | --- | --- | --- |
| Per-chat run record | `.bkit/core/hooks/session-rules-advisory.js` state dir (`rulesAdvisoryFile` :34, `readRulesStateFile` :73, `writeRulesStateFile` :98), shipped on all five hosts; the shell writer `bkit_record_host` (`preflight-rules.sh:23-44`). | Covers storage, trust checks and the 24h clean-up. Four JS writes and the shell write replace the whole file today, so merge-on-write is needed (D4 is right). A second in-repo candidate is `guardContext` (`.bkit/core/hooks/guardrails-context.js:131`): it already tells a `/bkit-*` workflow from a chat, reads the FID from the `.worktrees/{FID}` path and the workflow from the `.lock` line. It is keyed by checkout, not chat, it runs `git` in a child process, and it cannot pick one run when several in-place runs share the main checkout. | `EXTEND-EXISTING` the state file, as designed. Name `guardContext` and its gap in the Reuse table (OPTIONAL). |
| Engine writes, refreshes, clears | `advisoryHook` (`run-facts.ts:744`) loads the part in a `vm` context and exposes four read-side functions (`AdvisoryHook`, :733). `hostChat` (:831), `recordChat` (`workflows.ts:277`, called at :3250), the `steps finish` `hostChat` call (`steps.ts:2335`). | `vm` load covers the writer and the composer with no new loader. Two gaps: `AdvisoryHook` must add the writer and the composer, and `hostChat` returns an id from ancestry (:853-858) or from a single set variable (:859-863) with no hook confirmation and no flag that says which path was taken. | `EXTEND-EXISTING`. The plan adds a `confirmed` result (OPTIONAL finding). |
| Message composer and constants | `RULES_COMPACT_ADVISORY` (`session-rules-advisory.js:12`), `BKIT_RULES_COMPACT_ADVISORY` (`preflight-rules.sh:11`), kept equal by `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts:351`. | Full fit. | `EXTEND-EXISTING`. |
| Host to installed workflow file | `.bkit/core/.bkit/router.md` § Step 4 table; only `ANTIGRAVITY_SKILLS_DIR` (`.bkit/core/engine/install/modules/antigravity.ts:57`) exists as a constant. No engine map of all five. | Nothing covers more than one host. | `BUILD-CUSTOM` a small exported map plus the router-table test (D19). |
| Claude delivery | `preflight-rules.sh` `"source":"compact"` branch, inside the `bkit:start` block of `.bkit/core/.claude/hooks/bkit-preflight.sh`. Claude also documents a `PostCompact` event, which is not needed: the `SessionStart` route already works. | Full fit. | `EXTEND-EXISTING`. |
| Codex delivery | `rulesCompactAdvice` in the part, called by the driver at `.bkit/core/.codex/hooks/bkit-rules.cjs:58-62`. Codex docs: "Subagent hooks use the parent session id"; `agent_id` is documented only on `SubagentStart`, `SubagentStop`, `PreModelRequest` and `PostModelRequest`. | The stored-text return fits inside the block. A subagent check that needs payload fields does not: the driver passes only `session_id`. | `EXTEND-EXISTING`; a marker check is in-block only if it reads the hook's env. |
| OpenCode delivery | Re-armed branch of `rulesReadAdviceOnce` (`session-rules-advisory.js:209-213`); the 2.x stream already lives in the `bkit-rules.js` driver. | Full fit, no driver change. | `EXTEND-EXISTING`. |
| Cursor delivery | `.cursor/hooks/bkit-preflight.sh` (sessionStart, `failClosed: true`); `preCompact` already registered for `bkit-readguard.cjs` (`.bkit/shared/.cursor/hooks.json:29`). Official hooks page: sessionStart is "Called when a new composer conversation is created" with no `source` field; `preCompact` outputs only `user_message`; `preToolUse` outputs `permission`, `user_message`, `agent_message` (on deny) and `updated_input`; `additional_context` exists only on `postToolUse` / `postToolUseFailure`. A user report on the Cursor forum (2026-05-01) says "there was no SessionStart hook fired after preCompact". | No in-repo driver loads the JS part on Cursor, so a new `bkit-rules.cjs` is justified, and it is an adaptation of the Codex / OpenCode driver plus the existing re-arm functions, not new logic. The delivery channel D10 names is not one the docs list (CRITICAL). | `ADAPT` the Codex driver template; deliver by `preToolUse` deny-once with `agent_message`, or by `postToolUse` `additional_context`. |
| Antigravity compaction signal | `readAntigravityContextSize` (`.bkit/core/engine/shared/chats.ts:1987`, 256 KiB tail read, engine TypeScript). Antigravity hooks page lists `SessionStart`, `PreToolUse`, `PostToolUse`, `PreInvocation`, `PostInvocation`, `Stop` and no compaction event. `PreInvocation` input carries `initialNumSteps` ("The number of steps currently in the trajectory.") and can return `injectSteps`; `rootConversationId` marks a subagent's top-level conversation. Decision `antigravity-advisories-deny-once` (`docs/decisions.jsonl:71`, bkit 5.1.0) rejected `PreInvocation` because "a PreInvocation entry stops all hooks firing" on the build tested then. | The transcript parser fits but has to move out of TypeScript into a `vm`-loaded part. `PreInvocation` would avoid that move and the refused call, but a recorded earlier decision stands against it until a live recheck on the current version overturns it. | `ADAPT`, gated on the live check (Q3). Add the `PreInvocation` recheck to Flow 6.2 (OPTIONAL). |
| Read-guard resets | `resetReadLog` (`.bkit/core/hooks/readguard-engine.js:189`); OpenCode 1.x reset in the `bkit-readguard.js` driver (:94-100). | OpenCode 2.x needs a `subscribe` call in `setup(ctx)` (`bkit-readguard.js:117-119`), which sits in the consumer-owned driver below `// bkit:end` (:71). | `EXTEND-EXISTING`, with the upgrade path below. |
| Delivering driver changes on upgrade | `RETIRED_DRIVER_HASHES` (`.bkit/core/engine/install/write.ts:1194`) and `EDITED_DRIVER_FIXES` (:1250), with `docs/migrations.md` rows 21-27 as precedent. | Full fit for any edit outside the managed blocks. The design does not name it (CRITICAL). | `USE-AS-IS`, as an owner-confirmed migration. |
| Antigravity App fallback line | `formatCompactionSentence` (`compaction-advice.ts:56`), `recommend-once` at `steps finish`. | Full fit. | `EXTEND-EXISTING`. |
| Record diagnostics | `workflows start` `ctx.emit` (`workflows.ts:3254`). | Full fit. | `EXTEND-EXISTING`. |

No ecosystem library solves this: each host's hook contract is the only route, and the community pattern is the same `SessionStart` `compact` re-injection bkit already uses on Claude and Codex.

## Stack Feasibility

Buildable with the approved stack (`docs/technology.md` § Stack): the TypeScript engine, plain-JS hook parts spliced by `renderParts`, bash hooks, Vitest and Bats. No new runtime, dependency or storage is needed. Constraints the plan must carry:

- **Parts stay plain declarations.** `session-rules-advisory.js` must hold no `export` or `import` (its header, lines 5-7), and the engine reaches the new writer and composer only through the `advisoryHook` `vm` loader (`run-facts.ts:744-760`). The `vm` context passes `fs`, `os`, `path`, `Buffer`, `process`, `Set`, `JSON` and `Error`; `Date` is a built-in of every context, and `typeof RULES_HOST` reads as `"undefined"` there without throwing, so the existing part runs as is.
- **The shell part stays free of `python3` and `node`** (decision `700-session-start-rules-read-advisory`). It also runs under `set -euo pipefail` in a hook that Cursor registers `failClosed: true` (`.bkit/shared/.cursor/hooks.json:5`, `.bkit/core/.cursor/hooks/bkit-preflight.sh:24`), so any non-zero status in the new reader blocks a Cursor session. It must run as a function called with `|| true`, as `bkit_record_host` is, and stay bash 3.2-safe for macOS `/bin/bash`.
- **Behaviour changes belong inside the managed blocks.** Text outside `bkit:start` / `bkit:end` is consumer-owned and reaches existing installs only through a retired-driver hash (`write.ts:1194`).
- **Host channels are fixed by each host's docs:** Cursor `preToolUse` has no `additional_context`; Antigravity `PreToolUse` delivers text only as a deny `reason` (decision `antigravity-advisories-deny-once`), while `SessionStart` `injectSteps` is live-verified on `agy` 1.5.19 (`bkit-rules.cjs` header).
- **Repo gates:** `pnpm build && git add dist/` after engine edits, `bkit upgrade` to re-render the mirrors, the hook parity tests (`readguard-parity.integration.test.ts:907`, `session-rules-advisory.integration.test.ts`), and a dogfood run from a packed tarball (`Verify before complete`).

Feasible as designed for Claude, Codex and OpenCode. Cursor is feasible once its channel matches the docs. Antigravity is feasible only on a signal the spike proves.

## Library / API Evaluation

No third-party library is added, so package size and licence do not change. The APIs the design relies on:

<!-- prettier-ignore -->
| API | Maturity | Footprint | Types | Licence |
| --- | --- | --- | --- | --- |
| Node `fs`, `os`, `path`, `vm` | Stable built-ins, already used by `advisoryHook` | None added | Engine side typed through the `AdvisoryHook` interface (`run-facts.ts:733`), which must grow the writer and composer signatures; the part itself is untyped JS | Node's |
| Bash `[[ =~ ]]`, `BASH_REMATCH`, `${v:0:n}` | Bash 3.2+, already used in `preflight-rules.sh` | None | n/a | n/a |
| Claude `SessionStart` `source: "compact"` | Documented (matcher values `startup`, `resume`, `clear`, `compact`, `fork`) and in use | One hook run per compaction | n/a | n/a |
| Codex `SessionStart` `source: "compact"` | Documented, in use; Codex also documents `PostCompact` | Same | n/a | n/a |
| OpenCode 2.x `ctx.event.subscribe({ types })` | Live-verified on 2.6.5 (`providers.md` § Rules-read advisory) | Background stream per plugin | n/a | n/a |
| Cursor / Grok Build hooks | `preCompact` observational, outputs only `user_message`; `preToolUse` deny with `agent_message`; `postToolUse` `additional_context`; sessionStart only on a new conversation | One `node` start per matched tool call for the new driver | n/a | n/a |
| Antigravity hooks | No compaction event; `PreToolUse` deny reason; `PreInvocation` `initialNumSteps` and `injectSteps` documented, but recorded as stopping all hooks on 5.1.0's tested build | One more `node` start per tool call for the stand-in; a 256 KiB read when the size signal is used | n/a | n/a |

## Integration Risk

**Systems touched:**

- Engine: `run-facts.ts` (`advisoryHook`, `hostChat`, a reader for `run` at clear), `workflows.ts` (start, close, fail), `steps.ts` (refresh), `compaction-advice.ts`, a new install-side host map with its router test, the install manifest and render entries for a new Cursor driver, and `write.ts` `RETIRED_DRIVER_HASHES` for any driver edit.
- Hook parts: `session-rules-advisory.js`, `preflight-rules.sh`, `readguard-engine.js`, and possibly a new Antigravity transcript part.
- Host files: every host's rules hook; the OpenCode and Antigravity read guards; `.bkit/shared/.cursor/hooks.json` and `.bkit/shared/.agents/plugins/bkit/hooks.json`.
- Docs: `.bkit/core/.bkit/providers.md`, `docs/migrations.md`.

**Blast radius:**

- **Every chat on every host.** The changed parts run at every session start and compaction, and on Cursor and Antigravity the new stand-ins run on tool calls too.
- **Cursor sessions can be blocked outright.** The shell part runs inside a `failClosed: true` hook under `set -e`, so a reader that exits non-zero refuses the session.
- **Claude's tracker guard can be skipped.** The same error in `bkit-preflight.sh` stops the script before `preflight-tracker.sh`, so the tracker guard never runs for that session. The EXIT trap still writes the document.
- **Version skew between the npm package and a stale `bkit upgrade` degrades safely.** An old hook rewrites the file without `run`, which gives the rules-only message. An old engine writes no `run`, with the same result.
- **The shared state dir couples hosts.** Any JS hook's 24h clean-up (`session-rules-advisory.js:130-145`) deletes records that Claude and Cursor chats own, because they share one per-user dir.
- **Driver edits do not reach existing consumers.** Without a retired-driver hash, an edit outside the markers stays in new installs and bkit's own render. bkit's own Tier-2 mirrors need a hand sync for text outside the markers.

**Monorepo fit:** not applicable. bkit is one package (`docs/technology.md` § Not used, Monorepo task orchestrator).

## PoC Approach

Work in a scratch consumer installed from a packed tarball. Take one host at a time, edit the rendered hooks by hand and commit nothing.

1. Write a state file by hand, `{at, host, run, compactAdvice}`, keyed by the chat id that the host's startup hook recorded.
2. Claude: make the compact branch of the rendered `bkit-preflight.sh` print `compactAdvice`. Run `/compact`, then check that the agent reads `.claude/commands/bkit-build.md` to line 1,533.
3. Codex and OpenCode: do the same through `rulesCompactAdvice` and the re-armed `rulesReadAdviceOnce` branch.
4. Cursor and Grok Build: log every hook payload. Run `/summarize` and let one compaction happen automatically. Check whether `sessionStart` re-fires, whether a `preToolUse` deny `agent_message` or a `postToolUse` `additional_context` reaches the model, and whether agent shells set `CURSOR_CONVERSATION_ID`.
5. Antigravity CLI and App: log `PreToolUse` payloads and the transcript size around `/compact` and across normal turns. Try one `PreInvocation` entry and check whether the other hooks still fire.
6. Codex and Claude subagents: log the compact payload and the env.

Pass: one message per compaction on every proven route, and none without a compaction.

## Unknowns & Blockers

Each item below can be settled only by running a live host (the design's Flow 6, with additions):

1. **Cursor:** whether `sessionStart` re-fires after `/summarize` or after an automatic compaction. The docs and a 2026-05-01 forum report both say it does not. Also check:
   - what `preCompact` carries as the chat id;
   - whether a `preToolUse` deny `agent_message` or a `postToolUse` `additional_context` reaches the model;
   - whether agent shells set `CURSOR_CONVERSATION_ID`, without which `hostChat` never confirms a Cursor chat.
2. **Cursor in a repo that also installs Claude:** whether Cursor also runs `.claude/settings.json` `SessionStart` and `PreCompact` hooks (`providers.md:589` says its read-guard note comes from the Claude hook there). That would mean a doubled message, or a `claude-code` record keyed by Cursor's `session_id`.
3. **Antigravity CLI and App, with the versions named:**
   - a compaction record in `transcript.jsonl` or the payload;
   - a reliable drop in `PLANNER_RESPONSE` size after `/compact`, and no drop across normal turns;
   - whether a `PreInvocation` entry still stops all hooks (decision `antigravity-advisories-deny-once`), and whether `initialNumSteps` drops after `/compact`.
4. **Codex:** whether a subagent's hook process sees its own `CODEX_THREAD_ID` or another marker. The docs say subagent hooks carry the parent's `session_id`.
5. **Claude:** whether a subagent's compaction fires `SessionStart` at all, and whether it carries `agent_id`.
6. **Every host:** whether a resume loads a summary or the full history (Q6), and whether a whole re-read of a 1,533-line workflow file reaches the last line with each host's read tool.
7. **macOS `/bin/bash` 3.2:** whether the bounded reader works under it (a Bats run under `/bin/bash`).

No blocker stops the Claude, Codex and OpenCode parts from being planned now. The Cursor and Antigravity routes stay gated on items 1-3.

## Verdict Reasoning

`CONCERNS`. The design can be built with the approved stack. Every part it reuses exists at the cited lines, and the Claude, Codex and OpenCode routes need no new storage, dependency or runtime. No design part fails the necessity test: each one serves a Success Criteria row or is a safeguard. The PoC fits in 200 words.

Two caveats must be addressed before the plan:

- **Upgrade path for driver edits.** Edits outside the managed blocks need an owner-confirmed retired-driver migration, or must move inside the blocks.
- **Cursor delivery channel.** The fallback names an output field that Cursor's official `preToolUse` contract does not have.

Neither is a `FAIL` condition, because each has a documented in-stack fix. The Cursor and Antigravity routes still depend on live checks that only a spike can settle.

## CRITICAL

- **Driver edits outside the managed blocks do not reach existing installs.** D12 puts the OpenCode 2.x read-guard reset in `setup(ctx)` of `.bkit/core/.opencode/plugin/bkit-readguard.js:117-119`, which sits below `// bkit:end` (:71) in the consumer-owned driver. A Codex subagent check that needs payload fields would also change a driver: `.bkit/core/.codex/hooks/bkit-rules.cjs:58-62` passes only `session_id`. `bkit upgrade` rewrites a driver only when its hash is in `RETIRED_DRIVER_HASHES` (`.bkit/core/engine/install/write.ts:1194`), so these edits would reach new installs only. The design never names this and says drivers stay as they are (§ Architecture, Host drivers row). Fix it one of two ways (`Decision order` step 1, rule `bkit migrations`):
  - Keep each behaviour change inside the managed block. For example, the read guard's block could read a compaction marker from the rules state file.
  - Or list each driver edit as a migration for the owner to confirm. That means a retired-driver hash, an `EDITED_DRIVER_FIXES` entry (:1250), a `docs/migrations.md` row and a fixture test, the same as rows 25-27, with the count of files it rewrites in this repo. Also plan the hand sync of bkit's own Tier-2 mirrors.
  **Location:** design § Decisions D12, D17; § Architecture, Host drivers row; § Risks & Open Questions, Sensitive-file changes
  **Confidence:** likely
  **Evidence:** `.bkit/core/.opencode/plugin/bkit-readguard.js:71`, `:115-126`; `.bkit/core/engine/install/write.ts:1180`, `:1194-1242`; `docs/migrations.md:25-27`
- **The Cursor fallback delivers through an output field that Cursor's `preToolUse` hook does not have.** D10, Flow 2 and the delivery table send `additional_context` on an allow from `preToolUse`. The official hooks page lists only `permission`, `user_message`, `agent_message` ("message sent to agent when denied") and `updated_input` for `preToolUse`, and gives `additional_context` only to `postToolUse` ("Extra context injected into the conversation after the tool result"). The same page describes `sessionStart` as "Called when a new composer conversation is created", with no `source` field, so the primary re-fire route is unlikely and the fallback becomes the main route. Fix it as follows (`Decision order` step 3):
  - Keep the `preCompact` re-arm.
  - Deliver by a `preToolUse` deny-once with the message as `agent_message`. That meets SC2's "before the next tool call" and follows Cursor's existing deny mode (`providers.md:515`) and the Antigravity pattern.
  - Or deliver by `postToolUse` `additional_context`, and reword SC2 to "with the next tool result", as on OpenCode.
  - Update Flow 6.1 and the Cursor Sensitive-files entry to the chosen event.
  - Recommended: deny-once, because only it meets SC2 as written.
  **Location:** design § Decisions D10; § Architecture, Delivery per host, Cursor row; § Components / Flows, Flow 2 and Flow 6.1; § Risks & Open Questions, Sensitive-file changes (Cursor entry)
  **Confidence:** likely
  **Evidence:** https://docs.grok.com/build/agents-window/hooks (the target of `cursor.com/docs/hooks`, fetched 2026-12-26); `.bkit/core/.bkit/providers.md:530` already records `preToolUse` `additional_context` as unverified; https://forum.cursor.com/t/sessionstart-hook-should-fire-after-compact/158873 (user report, 2026-05-01)

## OPTIONAL

- **Flow 3 should rewrite the record for the confirmed chat at every `steps finish` of the active run.** Today it rewrites only when the record already names the run, and that leaves holes:
  - The 24h clean-up (`rulesAdvisoryGc`, `session-rules-advisory.js:130-145`) runs from every JS hook over the shared dir.
  - Claude rewrites its file only at `SessionStart`, as `{at, host}`.
  - So after an owner wait of over 24h, the record comes back without `run`, the conditional refresh never restores it, and the next compaction gets the rules-only message. That is the case D7 says is covered.
  - An unconditional write also heals a `rereadRecord: skipped` start and a hook merge that lost the run in a race.
  **Location:** design § Components / Flows, Flow 3; § Decisions D7
  **Confidence:** likely
  **Evidence:** `.bkit/core/hooks/session-rules-advisory.js:130-145`; `.bkit/core/hooks/preflight-rules.sh:39-40`
- **`hostChat` cannot report whether its chat id is confirmed.** It also returns an id from the nearest host process (`run-facts.ts:853-858`) or from a single set variable (`:859-863`), with no hook record behind it. The writer's "confirmed id only" rule therefore needs a `confirmed` flag or a separate helper. Also state that a write error (for example a sandbox that refuses the temp dir) reports `rereadRecord: skipped` and never fails `workflows start`.
  **Location:** design § Architecture, Engine writer row; § Components / Flows, Flow 1
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/run-facts.ts:831-865`
- **The shell reader must be fail-open under `set -euo pipefail`.** It also runs inside a Cursor hook registered `failClosed: true`, so one non-zero status refuses the whole Cursor session. On Claude, the same error stops the script before the tracker guard. A bare `IFS= read -r -d '' x < file` returns 1 at end of file, which `set -e` turns into an exit. Fix:
  - Run the reader as a function called with `|| true`, as `bkit_record_host` is.
  - Keep it bash 3.2-safe for macOS `/bin/bash`.
  - Add a Bats case run under `/bin/bash`.
  **Location:** design § Architecture, Hook part `preflight-rules.sh` row
  **Confidence:** likely
  **Evidence:** `.bkit/shared/.cursor/hooks.json:5`; `.bkit/core/.cursor/hooks/bkit-preflight.sh:24`; `.bkit/core/.claude/hooks/bkit-preflight.sh:26`; `.bkit/core/hooks/preflight-rules.sh:45`
- **Antigravity: recheck the host's `PreInvocation` event before moving the transcript parser.** The hooks page documents `PreInvocation` ("Fires before the model is called"), with `initialNumSteps` as input and `injectSteps` as output. A drop in `initialNumSteps` would be a cheaper signal than a 256 KiB tail read. It needs no parser move into a hook part, and it delivers before the model call with no refused call. Decision `antigravity-advisories-deny-once` (bkit 5.1.0) says "a PreInvocation entry stops all hooks firing", so it stands unless a live recheck on the named current version overturns it. Since then `SessionStart` `injectSteps` has been verified on `agy` 1.5.19. Name the decision in D11 and add the recheck to Flow 6.2. Also name `rootConversationId` as Antigravity's documented subagent marker.
  **Location:** design § Decisions D11; § Components / Flows, Flow 6.2; § Reuse & Prior Art, Antigravity row
  **Confidence:** possible
  **Evidence:** https://antigravity.google/docs/hooks (fetched 2026-12-26); `docs/decisions.jsonl:71`; `.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs:4-7`
- **The size-drop check needs a false-positive test.** Flow 6.2 asks whether the size drops after `/compact`, but not whether it ever drops without one. The size is `input_tokens + cache_read_tokens` (`chats.ts:1984`), so a turn whose cached tokens are counted under another field could read as a drop. A false drop sends a full re-read (about 32k tokens for `bkit-build.md`) with no compaction, which breaks SC3's "at most once per compaction". Add "no drop across normal turns" to the live check.
  **Location:** design § Components / Flows, Flow 6.2; § Decisions D11
  **Confidence:** possible
  **Evidence:** `.bkit/core/engine/shared/chats.ts:1984-2050`
- **Say how the Antigravity stand-in reaches the read guard's log.** The stand-in runs in `bkit-rules.cjs`, but `resetReadLog` (`readguard-engine.js:189`) is part of another hook process. Name which route the plan takes:
  - the rules hook splices `readguard-engine.js`, plus `shell-lex.js`, which `readguard-engine.js` calls;
  - or the read guard reads the same signal from the state file.
  **Location:** design § Decisions D12; § Components / Flows, Flow 2 (Antigravity)
  **Confidence:** likely
  **Evidence:** `.bkit/core/hooks/readguard-engine.js:43`, `:189-199`; `.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs:44-46`
- **Name `guardContext` in Reuse & Prior Art.** `guardContext` (`guardrails-context.js:131`) already tells a `/bkit-*` workflow from a chat, reads the FID from the worktree path, and reads the workflow from the `.lock` line. It is keyed by checkout, not chat. It runs `git` in a child process. It cannot pick one run when several in-place runs share the main checkout. The per-chat record still wins, but the table should list `guardContext` with that gap.
  **Location:** design § Reuse & Prior Art, Per-chat run record row
  **Confidence:** likely
  **Evidence:** `.bkit/core/hooks/guardrails-context.js:86-116`, `:131-159`
- **Add Cursor-with-Claude to Flow 6.1.** `providers.md:589` says that in a repo that also installs Claude, Cursor shows the read-guard note from the `.claude/settings.json` hook. So Cursor may also run Claude's `SessionStart` preflight and its `PreCompact` read-guard entry. Check whether that doubles the message or writes a `claude-code` record keyed by Cursor's `session_id`.
  **Location:** design § Components / Flows, Flow 6.1
  **Confidence:** possible
  **Evidence:** `.bkit/core/.bkit/providers.md:589`

## OUT OF SCOPE

- **On Windows, the JS and shell state dirs differ.** The JS dir drops the uid suffix when `process.getuid` is missing (`session-rules-advisory.js:20`), and the shell dir always adds `-$(id -u)` (`preflight-rules.sh:30`). So a Claude chat there is never confirmed and gets the rules-only message. This is pre-existing, the failure is safe, and it belongs to the host-record work.
  **Location:** `.bkit/core/hooks/session-rules-advisory.js:20`
  **Confidence:** likely
  **Evidence:** `.bkit/core/hooks/session-rules-advisory.js:19-22`; `.bkit/core/hooks/preflight-rules.sh:29-30`
- **`.bkit/instructions.md` § Hook Text does not catalogue the rules-read advisory sentences.** The section covers only GateGuard, ReadGuard and Guardrails messages (line 22). The new composer text and fixed sentence widen that gap. It predates this design.
  **Location:** `.bkit/instructions.md:22`
  **Confidence:** likely
  **Evidence:** `.bkit/instructions.md:22`, `:9758`
