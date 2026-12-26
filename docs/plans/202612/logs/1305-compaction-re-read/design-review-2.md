Verdict: CONCERNS

<!-- verdict:end -->

# Design Review

Lens: Operability — failure modes, observability, on-call ergonomics.

## Failure-Mode Enumeration

"On-call" here is the maintainer plus the agent in the affected chat. The blast radius is almost always one chat or one run, because the record is keyed by chat id. Every degraded outcome falls back to today's rules-only line, so none of these loses data. The question is which ones fail without anyone noticing, and which ones cost a chat its progress.

<!-- prettier-ignore -->
| # | Component or flow | What fails | How on-call detects it | Blast radius |
| --- | --- | --- | --- | --- |
| F1 | Flow 1 start: engine cannot confirm the chat | No record written; chat gets rules only after a compaction | `rereadRecord: skipped` in the start output only (D20). The `session` row in `status.jsonl` shows `platform: unknown` or no chat fingerprint | One chat, silent degrade |
| F2 | Flow 1 start: state dir untrusted, full or read-only | Same as F1 | Same as F1, plus `[bkit-telemetry] host records not read` from `readHostHooks` when the dir fails its checks | One chat |
| F3 | Flow 1 step 3: path holds a `"`, `\`, backtick or control character | Fixed sentence is stored as `compactAdvice` and the output says `written` | Nothing: the status reads `written` while the text is the fallback | One run, silent degrade |
| F4 | Engine and hook write at once | Torn file reads as damaged (fixed sentence); or a hook merge that read first drops `run` | Read-back at `workflows start` catches only a loss at that moment. A later loss is not caught | One chat, silent degrade |
| F5 | A hook write that does not keep the run keys: an installed host driver older than the engine, or a future regression | Run record wiped on the next hook write | Parity test (build time only). At run time nothing, because `workflows start` read the file back before the old hook wrote | Every chat on the stale host driver |
| F6 | 24h clean-up (`rulesAdvisoryGc`, `session-rules-advisory.js:130`) | File deleted while the run is still active; refresh at `steps finish` cannot recreate it (Flow 3 refreshes only when the record already names the run) | Nothing | One run, silent degrade for the rest of the run |
| F7 | Run abandoned without `workflows close` or `fail` | Record keeps naming a run the chat has left; a later compaction in that chat says "follow" the old workflow | Nothing; ages out at 24h | One chat, wrong instruction |
| F8 | Flow 4 clear at close and fail | A state file cannot be rewritten or parsed; record stays and names a closed run | Not specified: no log line, no close-summary entry | One chat per leftover file |
| F9 | Claude and Cursor shell reader (`preflight-rules.sh`) under `set -euo pipefail` | A fault in the new bash reader exits non-zero. On Cursor `sessionStart` is `failClosed: true`, so the chat cannot start | Visible (the session is refused) but only after release; no stated test | Every Cursor chat in the repo after upgrade |
| F10 | Codex and OpenCode JS delivery | Existing `try/catch` falls back to the fixed text | Chat log only | One chat |
| F11 | Antigravity stand-in on `PreToolUse` | False positive size drop, or an acknowledge write that fails after the deny: the next call is denied again | User report only | Every tool call of one chat until context regrows past the stored size |
| F12 | Cursor re-arm route (`preCompact` then `preToolUse`) | Message never delivered if `CURSOR_CONVERSATION_ID` is not set in agent shells (Risks already says so) | `rereadRecord: skipped` | All Cursor chats |
| F13 | Re-read cost (D8, Q2) | The three files plus the summary refill the window; Claude ends an agent that refills 3 times in a row (`Autocompact is thrashing`, `providers.md` § Context compaction Floor) | User report; #1301 (open) would count compactions | One run, which dies mid-step |
| F14 | A host release changes a payload field or event | A verified route stops delivering without any error | User report only | All chats on that host |

## Observability Coverage

bkit is a CLI and hook tool, so "metric" means a row in `status.jsonl` or `.bkit/stats.jsonl`, "log" means a `[bkit-<noun>]` line on stderr (`docs/observability.md` § Log Format), and "correlation id" means the feature id, run number and chat fingerprint already on the `session` row.

<!-- prettier-ignore -->
| # | Structured log with `[Context]` prefix | Counter or row | Correlation | Gap |
| --- | --- | --- | --- | --- |
| F1, F2 | Partial: `ctx.log` carries `[bkit-telemetry]` for a refused record. The `skipped` reason is stdout only | None | `session` row | `rereadRecord` never reaches `status.jsonl` or `bkit stats`, so nobody can see how often it is `skipped` (O1) |
| F3 | None | None | None | Status says `written` for a fallback (O1) |
| F4, F5 | None | None | None | Loss after start is unobservable (O2, O4) |
| F6 | None | None | None | Silent (O2) |
| F7 | None | None | None | Silent (O3) |
| F8 | None specified | None | None | Design names no prefix or output for a clear failure (O3) |
| F9 | None specified | n/a | n/a | No fail-open invariant stated for the shell reader (C1) |
| F10 | None | None | Chat log | Acceptable: fail-open and degrades to the fixed text |
| F11 | None specified | None | `conversationId` | No order, off switch or fail-open stated for the deny path (C2) |
| F12 | `rereadRecord: skipped` | None | None | See F1 |
| F13 | None | None | None | Neither the estimated re-read size nor the window is shown anywhere (C3) |
| F14 | None | None | None | One-time live check recorded in `providers.md`, nothing afterwards (O4) |

**Risks & Open Questions coverage.** The design lists F1 (unconfirmed chat), F4 (races), the Cursor chat-id gap (F12), the token cost (F13, as a cost and not as a failure) and the four live checks. It has no entry for F3, F5-F9, F11 or F14. All four open questions have lettered options on separate lines, a lettered `Recommended` and a `Default if unanswered`, so none is raised for format.

## On-Call Ergonomics

The design adds no pager-style alert. The signals a maintainer or agent can meet are listed below.

<!-- prettier-ignore -->
| Signal | Runbook obvious from the payload? | Recovery | Noise tuning |
| --- | --- | --- | --- |
| `rereadRecord: { status: "skipped", reason }` in the `workflows start` output | No. The reason is free text, the workflow files say nothing about the field, and the agent that sees it has no instruction | Human judgement: nothing in the design says whether to re-run `workflows start` (a resumed start rewrites the record, so it is probably idempotent) or to carry on | Fires once per start, so no storm. It also fires on every Cursor start if `CURSOR_CONVERSATION_ID` is unset |
| `rereadRecord: written` while the text is the fixed sentence (F3) | Not applicable: the status hides the fallback | None possible, because nobody knows | Hidden by design |
| `[bkit-telemetry] host record ... not read` (existing line, reused) | Partly: it names the file and the error | Automatic: next hook write replaces the file | Already used today |
| Fixed-sentence message in the chat after a compaction | Yes for the agent: the sentence tells it to read the workflow file and input itself | Agent-driven, depends on the summary still naming the run | Not noisy |
| Antigravity deny-once advisory (stand-in) | Yes: the existing `AG_RETRY_SUFFIX` tells the agent to repeat the call | Idempotent when the retry store works. When it does not, nothing stops a second deny | Needs a debounce and an off switch (C2); today's `BKIT_READGUARD=off` and `BKIT_COMPACTION_ADVICE=off` are the precedent |
| Cursor chat refused at `sessionStart` (F9) | No: Cursor shows a hook failure, not the cause | Human: revert or `bkit upgrade` to a fixed release | Not tunable once shipped; prevent it in the design (C1) |
| `bkit check` drift on the five rendered hook blocks | Yes: the existing mirror gate names the file | Automatic: `bkit upgrade` | Existing; the new Cursor `bkit-rules.cjs` must join it |
| Missing path in the re-read (a removed worktree) | Yes: the agent's read fails where it can see it | Agent-driven | Ages out after 24h (O3 proposes an earlier cap) |

## Operational Dependencies

New burdens the design adds. None is a blocker on its own.

- **No new dashboard and no new pager alert.** The design keeps to OS-temp state, `status.jsonl` and stderr.
- **Live re-verification per host release.** Flow 6 proves Cursor, Antigravity, Codex and Claude routes once, on a named version. Each later release of those hosts can break a route silently, so someone must repeat the check and update `providers.md`. The design names the Antigravity recheck only. See O4.
- **`docs/observability.md` § Signals** needs a row for `rereadRecord` and the `[bkit-...]` diagnostics the design adds ("Update when: a signal changes"). The design lists no `docs/observability.md` edit.
- **`providers.md` § Rules-read advisory, § ReadGuard and § Context compaction (Floor)** need the new routes, versions, fallbacks and the re-read size floor (C3).
- **A parity test across every write path** for the state file (four JS writes, the shell write, the engine writer, the clear) and a bash-reader test under `set -euo pipefail` (C1). These are the real guard for the "every writer keeps the run keys" invariant.
- **A router-table-versus-map test** (D19) so the host-to-workflow-file map cannot drift from `router.md` § Step 4.
- **`bkit check` drift coverage** for the new Cursor `bkit-rules.cjs` driver and its `hooks.json` entries, if they ship.
- **A kill switch to document** (C2): one env variable that turns the wider message and the Antigravity stand-in off, listed beside `BKIT_READGUARD=off` and `BKIT_COMPACTION_ADVICE=off`.
- **Owner plan-time approvals** for the sensitive-file edits (Risks, Q7): an existing burden, now larger by about eleven protected edits.

## Verdict Reasoning

CONCERNS. The design is operable in outline. Its failure paths are fail-open and degrade to the rules-only line that ships today, the blast radius is one chat, the writer is single and the three reader outcomes are stated. Nothing here needs a new pipeline, dashboard or pager.

Three gaps still need design text before the plan starts, because each can cost a chat its progress and none has a stated guard or a signal:

- **C1.** The new bash reader runs inside `set -euo pipefail`, and Cursor registers that hook `failClosed: true`, so a reader fault refuses the session.
- **C2.** The Antigravity stand-in can deny tool calls on every call of a chat, and the design fixes no acknowledge order, no fail-open rule and no off switch.
- **C3.** The whole-file re-read is measured at up to about 106k tokens for a build chat, against an allowed window floor of 100,000 and a documented kill on repeated refills. The design shows no size, no cap and no signal.

All three are fixed by stating requirements and adding one field or one switch, not by changing the architecture, so the verdict is not FAIL. The optional items (O1-O6) mostly concern silent loss of the record and the lack of any run-time signal that a route has stopped working.

## CRITICAL

- **C1. The shell reader has no stated fail-open rule, and on Cursor a fault in it refuses the session.** D2 puts the `compactAdvice` reader in `preflight-rules.sh`, which both the Claude and Cursor drivers splice in under `set -euo pipefail`. Cursor registers `sessionStart` with `failClosed: true`, so any non-zero exit in the new compaction branch blocks the chat from starting. Claude treats a non-zero exit as non-blocking, so there the same fault drops the advisory instead. Today only `bkit_record_host` is wrapped (`bkit_record_host 2>/dev/null || true`). The new read of a file that a second writer can tear (F4), truncate at 4096 bytes or leave unreadable is in the main flow. State in the design that the reader is a function called with `|| true`, that every failure (open error, directory in place of the file, NUL or control byte, truncation, a failed pattern match) falls to the rules line plus the fixed sentence and exit 0, and that a test runs the part under `set -euo pipefail` on both drivers against each damaged file shape and asserts exit 0 and one valid JSON document. Add the shell reader to Risks (it has no entry today).
  **Location:** `design-v1-draft.md` § Architecture (component table, `preflight-rules.sh` row), D2 and Data Model "reader has three outcomes"; code `.bkit/core/.cursor/hooks/bkit-preflight.sh:24`, `.bkit/shared/.cursor/hooks.json:5`, `.bkit/core/.claude/hooks/bkit-preflight.sh:26`
  **Confidence:** likely
  **Evidence:** `set -euo pipefail` at the lines above; `"failClosed": true` on `sessionStart` in `.bkit/shared/.cursor/hooks.json`; the Cursor driver comment "never exits non-zero because .cursor/hooks.json runs this hook failClosed: true"; `bkit_record_host 2>/dev/null || true` is the only guarded call in `.bkit/core/hooks/preflight-rules.sh`.

- **C2. The Antigravity stand-in can block tool calls, and the design fixes no acknowledge order, no fail-open rule, no debounce and no off switch.** Flow 2 says deny once, reset the read guard, then clear `compactPending` and store `agSize`. Each hook call is its own process (comment in `adviseOnceDelivery`), so if the acknowledge write fails after the deny, the next call sees the same drop and is denied again, and every new call signature needs its own retry until the context grows past the stored size. The existing rules path avoids this by consuming the state first (`rulesReadAdviceOnce` runs before `adviseOnce`). Specify: acknowledge before the deny, and when the acknowledge write fails, allow and drop the message (a lost reminder is cheaper than a blocked chat); a missing or unreadable `agSize` reads as no drop; a drop counts only when the new size is below the stored size by a stated margin; the same drop never fires twice before the size has risen above the stored value; and one documented off switch that turns off the stand-in and the wider message, listed with `BKIT_READGUARD=off` and `BKIT_COMPACTION_ADVICE=off` in `providers.md`. Add the false-positive case (a size drop with no compaction) to Risks. Open question 3 settles whether the stand-in is built, not how it fails.
  **Location:** `design-v1-draft.md` Flow 2 (Antigravity bullet), D11, Open question 3; code `.bkit/core/hooks/antigravity-hook.js` (`adviseOnceDelivery`), `.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs`
  **Confidence:** likely
  **Evidence:** `adviseOnceDelivery` comment: "each call is its own process, so a deny it cannot record would block every retry"; `bkitAntigravityRules` calls `rulesReadAdviceOnce` (state consumed) and only then `adviseOnce`; `readAntigravityContextSize` returns `PLANNER_RESPONSE` `input_tokens + cache_read_tokens` with no notion of a prior size.

- **C3. The whole-file re-read has no size shown, no bound and no signal, and it can exceed the window floor bkit allows.** D8 and the Trade-offs name the cost as "about 32k tokens" for `bkit-build.md` plus an input file of unstated size, and defer counting to #1301 (open). Measured on this repo's own logs: `build-input-*.md` has a median of 44,926 bytes, a p90 of 154,838 and a maximum of 249,327 (158 files); `ship-input-*.md` has a median of 166,685 (24 files). With `bkit-build.md` at 127,710 bytes and `.agents/rules.md` at 45,042, a p90 build chat re-reads about 82k tokens and the largest about 106k, on top of the summary. `bkit.providers.autoCompactWindow` accepts 100,000 upward, and `providers.md` § Context compaction Floor says Claude ends an agent whose context refills to the limit within 3 turns of a summary, 3 times in a row. The design cannot tell the owner when a run is heading there. Add: the engine already holds both byte sizes and reads `autoCompactWindow` in `compaction-advice.ts`, so have `rereadRecord` carry the estimated re-read tokens and the window, warn on stderr at `workflows start` and `steps finish` (`[bkit-workflows]`, `[bkit-steps]`) when the estimate passes a stated share of the window, and write the floor into `providers.md` § Context compaction. Add one open question for the owner:
    - A) Keep the whole file always; detect and warn only (the signal above) — keeps Q2, a small window can still thrash.
    - B) Over the share, name the files but ask for the workflow file whole and the input's header and current-step sections — avoids thrash, pulls the deferred partial read forward for oversize runs.
    - C) Over the share, drop the input file from the message — smallest, but loses the run's saved input.
    - Recommended: A — `Decision order` step 6, goal **Runs finish unattended**: a visible warning lets the owner raise the window or accept the cost without losing Q2's no-skipped-step guarantee. Default if unanswered: A.
  **Location:** `design-v1-draft.md` D8, Trade-offs "Whole-file re-read with line counts", Risks "Token cost per compaction (Q2)"
  **Confidence:** likely
  **Evidence:** the sizes are measured; the thrash is read from the documented floor, not observed. Sizes from `docs/plans/**/{build,ship}-input-*.md` and `.claude/commands/bkit-build.md` (127,710 bytes); `.bkit/core/.bkit/providers.md` § Context compaction (`autoCompactWindow` range 100,000-1,000,000, **Floor**).

## OPTIONAL

- **O1. `rereadRecord` is a lone stdout field: give it closed reason codes, a durable row and an `observability.md` entry.** D20 emits `rereadRecord` from `workflows start` only. Three problems: (a) Flow 1 step 3 stores the fixed sentence and still reports `written`, so a degraded record looks healthy; (b) `reason` is free text, so it cannot be counted; (c) nothing lands in `status.jsonl`, so `bkit workflows summary` and `bkit stats` cannot show how often a chat gets only the rules line (the likely Cursor outcome if `CURSOR_CONVERSATION_ID` is unset). Report `written`, `written-fallback` or `skipped` with a closed reason list (`no-confirmed-chat`, `untrusted-state-dir`, `write-failed`, `readback-mismatch`, `unsafe-path`, `oversize`). Put the same value on the existing `session` row that `recordChat` already appends, log the failures as `[bkit-workflows]` on stderr, and add the row to `docs/observability.md` § Signals. Tell the workflow files what an agent does on `skipped` (the design should say whether re-running `workflows start` is safe).
  **Location:** `design-v1-draft.md` D20, Flow 1 steps 3-4
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/workflows.ts:3250` (`recordChat`, then `ctx.emit`); `recordChat` row shape (`type: "session"`, `platform`, `session`); `docs/observability.md` § Signals and § Log Format.

- **O2. The 24h clean-up can delete an active run's record, and Flow 3 cannot put it back.** D7 says a run that waits on the owner for over 24h keeps its record once it moves again. `rulesAdvisoryGc` deletes any state file whose modification time is older than 24h, and it runs from every JS hook write (`session-rules-advisory.js:160, 179, 212, 219`) in any chat of the same user, so a weekend wait is enough. Flow 3 refreshes only "when the chat's record names this run", so once the file is gone it stays gone for the rest of the run, and `hostChat` can no longer confirm the chat either (it needs the hook's `host` record). The design also says "confirmed id only", but `hostChat` returns an id from its ancestry and single-variable paths without saying whether a record confirmed it (`run-facts.ts:857`, `:862`), so the plan needs a flag. Decide: should the `steps finish` refresh rewrite the record from the host's own chat-id variable when the file is missing, and how does the engine tell the two cases apart.
  **Location:** `design-v1-draft.md` D7, Flow 3, Flow 1 step 1
  **Confidence:** likely
  **Evidence:** `.bkit/core/hooks/session-rules-advisory.js:130-146` (24h `mtimeMs` cut-off), `.bkit/core/engine/commands/workflow/run-facts.ts:831-863`.

- **O3. Bound a leftover record, and log a failed clear.** (a) A run abandoned without `workflows close` or `fail` leaves a record that tells a later compaction in the same chat to "follow" the old workflow, for up to 24h after the last refresh (F7). `at` is rewritten by every hook write, so it cannot serve as the run's age; store a separate `run.at` (set at start and refresh) and have the reader fall back to the fixed sentence when it is older than a stated limit (for example 12h). (b) The state dir is per user, not per repo, and clear-by-run matches `{workflow, fid, run}` only; add the run's checkout path to `run` so a clear can never touch another checkout's record. (c) Name a stderr prefix and a close-summary line for a state file the clear could not rewrite (F8), so a leftover is visible at close.
  **Location:** `design-v1-draft.md` Flow 4, D6, Data Model `run`
  **Confidence:** possible
  **Evidence:** `rulesAdvisoryStateDir` (`session-rules-advisory.js:23`, `os.tmpdir()` plus uid, no repo in the path); Key Edge Cases "Worktree removed after `branches land`".

- **O4. Add one run-time signal that a verified route still works, and cover the old-driver case.** Flow 6 proves each route once, on a named version, and the design asks for an Antigravity recheck per release only. After that, a Cursor, Claude or Codex release that renames `source`, `compact` or an event ends the delivery with no error (F14). Also, the engine loads the composer from the package's `session-rules-advisory.js` (`advisoryHook` in `run-facts.ts:744`), but a consumer's installed host drivers are re-rendered only by `bkit upgrade`; an older installed driver replaces the whole file on its next write, and `workflows start` reports `written` because its read-back runs first (F5). Two cheap steps: have the hooks merge a `delivered` count on each delivery that `steps finish` copies to `status.jsonl` (the file is already rewritten there), and state that `bkit check` flags a stale rendered driver for all five hosts, new Cursor driver included. D20 rejected `lastAdvice` because it adds a write to the shell path; a count merged only on the JS hosts and read back at `steps finish` avoids that, and the Claude and Cursor routes could rely on the drift check alone. At minimum, add the per-host recheck to the release checklist the design already implies for Antigravity.
  **Location:** `design-v1-draft.md` Flow 6, D20, Trade-offs "Antigravity stand-in"
  **Confidence:** possible
  **Evidence:** `.bkit/core/engine/commands/workflow/run-facts.ts:744-762`; Delivery per host table (live checks only).

- **O5. State the failure policy and per-call cost of the new registrations.** (a) Antigravity: "stat-gated" does not help, because the transcript grows on every step, so each matched `PreToolUse` call starts a `node` process and reads a 256 KiB tail (`TAIL_READ_BUDGET`). Three `PreToolUse` hooks already run on `view_file`, `read_file` and `run_command`. Name the matcher the stand-in registers under (one that does not add a fourth process to every read), and record the measured added latency in the live check. (b) Cursor: the shipped `hooks.json` marks guardrails and `sessionStart` `failClosed` and leaves guard hooks fail-open; say the new `preCompact` and `preToolUse` entries for `bkit-rules.cjs` are not `failClosed`, so a driver error cannot block tool calls. (c) The Claude and Cursor reader is a second writer to the temp dir; confirm it never leaves a `.host.XXXXXX` temp file behind on failure (`bkit_record_host` removes it today).
  **Location:** `design-v1-draft.md` Delivery per host table, Open question 3 (B), Sensitive-file list (Cursor and Antigravity entries)
  **Confidence:** likely
  **Evidence:** `.bkit/shared/.agents/plugins/bkit/hooks.json` (three `PreToolUse` groups); `.bkit/core/engine/shared/chats.ts:109` (`TAIL_READ_BUDGET`); `.bkit/shared/.cursor/hooks.json`.

- **O6. Cap the stored message's byte length.** The reader returns at most 4096 bytes and the merge path `JSON.parse`s that text (`session-rules-advisory.js:204-207`), so a file that grows past the cap reads as damaged and is also unparseable for every later hook merge. Flow 1 step 3 checks characters only. Add a byte budget (compose, measure, fall back to the fixed sentence when over about 3000), and a test with a very long worktree path.
  **Location:** `design-v1-draft.md` Flow 1 step 3, Data Model
  **Confidence:** possible
  **Evidence:** `readRulesStateFile` (`session-rules-advisory.js:73-96`, 4096-byte buffer).

## OUT OF SCOPE

- **Counting compactions and warning on too many** (#1301). C3 asks only for a size estimate at start and refresh, not a compaction counter.
- **Automated cross-host canary.** No CI job can drive five hosts through a real compaction. O4 proposes a delivered count and a release-checklist item instead; a live canary is future work.
- **Partial re-read from the current step.** Already deferred as `1305-reread-from-current-step`; C3 option B would only borrow it for oversize runs if the owner picks it.
- **`/bkit-manage` re-read line** (#1073) and the stale `docs/security.md:22` "Cursor runs no bkit hook today" line, which the design already names and leaves to the owner-answer guard.
