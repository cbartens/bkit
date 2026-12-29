Verdict: CONCERNS

<!-- verdict:end -->

# Design Review

Lens: Operability — failure modes, observability, on-call ergonomics.

## Failure-Mode Enumeration

"On-call" here is the repo owner or maintainer reading the run's `status.jsonl`, the tracker progress comment, `bkit check` and `bkit stats` (`docs/observability.md` § Scope: bkit has no server-side log drain or pager). Blast radius is per consumer repo, per run, or per host.

<!-- prettier-ignore -->
| ID | Component or flow | What fails | How it is detected in the design | Blast radius |
| --- | --- | --- | --- | --- |
| F1 | Setting (`settings.ts`) | `bkit.autoCompactWindow` is not an integer or is outside 100,000-1,000,000 | `invalidAutoCompactWindow` advisory at preflight; default `300000` stays in force | One repo; runs unaffected |
| F2 | Render and `bkit check` | Value changed in `package.json`, upgrade not run | `bkit check` reports ~40 `.claude/agents/bkit-*.md` as drift | One repo; agents keep the old window until upgrade |
| F3 | Claude agent renderer | Renderer writes a wrong or empty value, or skips an agent file | The rewritten `hosts.test.ts` assertion; nothing at run time | Every Claude `bkit-*` subagent in the repo, silent |
| F4 | Size reader (Antigravity transcript) | Path moves, a field is renamed, the last record is larger than the read budget, the host is mid-append, or the line is flushed a turn late | Nothing live. Only the close-time `windowCrossedUnadvised` flag, which uses the same parser | Every Antigravity App orchestrator chat on that host version, in every consumer repo |
| F5 | Advice row write (status log) | Append fails; the row lands after the step commit as an unstaged change on tracked `status.jsonl`; the row lands while a rebase is paused | Not specified | One run; with a paused rebase, `git rebase --continue` refuses and an unattended run stops |
| F6 | Delivery of the sentence (progress line and step comment) | The orchestrator does not show the line; the verb posts no comment; the post fails; the comment was already posted before the check ran | Not specified. The row says "advised" in every case | The one run's record of the crossing (Grill Q7), and in an unattended run the only witness |
| F7 | Host table lookup | The table is keyed by surface (App, IDE, CLI, subagent, swarm) but `hostChat` returns only `claude-code` or `antigravity`, so the engine cannot pick a row | The doc-to-code parity test compares table and `providers.md`, not table and engine input | Wrong advice or silence on a host, undetected |
| F8 | Crossing inside one long step | The chat passes the window between two step verbs | Close compares peak with window and sets `windowCrossedUnadvised`; `bkit stats` counts it | One chat; tokens burnt until the next verb |
| F9 | Close signal | `byAgent.orchestrator.peak` is one maximum across all the run's chats, so "no advice row for that chat" has no chat to point at | Not specified | One run's telemetry |
| F10 | Cursor driver (only if the spike passes) | Once-state not written, so each `stop` event re-fires a follow-up and every re-fire is a full-context request | Per-conversation temp state and "its own kill switch"; no log line or cap named | One conversation, cost multiplies per loop |
| F11 | Docs table and code table | They drift apart | Parity test fails CI | The repo; caught before release |
| F12 | Hand-authored `utility-*.md` literal | It diverges from the configured value | A test holds them equal | The bkit repo only |

## Observability Coverage

Correlation is sound: the advice row carries `session` (the chat fingerprint that `chatFingerprint` makes), so it joins to the run's `session` rows, the close context block and the feature's `status.jsonl` (feature ID, workflow, run number). The design stores numbers and the fingerprint only, never transcript text, which fits `docs/security.md` § Untrusted Content and the `docs/observability.md` rule against logging PII. Its fail-open posture matches the rule "Observability never blocks business logic".

<!-- prettier-ignore -->
| ID | Structured log with `[Context]` prefix | Metric or counter | Correlation | Verdict |
| --- | --- | --- | --- | --- |
| F1 | Yes, the preflight advisory names the value and range | None needed | Repo | Covered |
| F2 | Yes, `bkit check` drift lines | None needed | Per file | Covered; see O6 |
| F3 | No run-time log | The test only | Per file | Acceptable: a test, not a runtime signal, is the right home |
| F4 | None. Flow 2 "returns nothing", edge case "passes exactly as before" | None. The only counter (`windowCrossedUnadvised`) shares the reader's parser | Chat fingerprint exists, unused for failures | GAP, C2 |
| F5 | None for the write; reads only | None | Row key exists | GAP, C1 |
| F6 | None | None | The sentence has no "delivered" marker | GAP, C1 |
| F7 | None | None | None | GAP, O3 |
| F8 | None at the step | Yes, `windowCrossedUnadvised` | Run | Covered, but has no reader or threshold (O4) |
| F9 | None | Yes, but not per chat | Run | O5 |
| F10 | None named | None named | Conversation | O8 (conditional on the spike) |
| F11, F12 | CI test output | n/a | n/a | Covered |

## On-Call Ergonomics

- **`invalidAutoCompactWindow` advisory.** The payload names the bad value and the accepted range (Flow 1, step 4). Recovery is a human edit of `package.json`, safe to repeat. It does not page: the default stays in force. `.agents/rules.md` § Repo Authoring (Advisories self-contained) asks the action text to carry the fix inline, so it should name the key path (`package.json` → `bkit.autoCompactWindow`) and the default now in force. Fine as designed once it does.
- **`bkit check` drift after a number change.** Recovery is automatic and safe to repeat (`bkit upgrade`). The noise is the problem: ~40 drift lines with no hint that one edit caused them (O6). It blocks a consumer's CI until upgrade, which is the intended enforcement.
- **The recommendation sentence.** The sentence carries its own runbook: size, window, the command (`/compact`, or `/summarize` on Cursor) and "the workflow carries on". It fires once per chat per run, so it cannot storm; parallel runs each fire at most once. Recovery is a human judgement, which fits Grill Q5. In an unattended run the same sentence lands in a tracker comment nobody may read in time, and "when you can" is wrong for a headless chat; it works as a record only if the step is visible (O10).
- **`windowCrossedUnadvised` in `bkit stats`.** It is a count, not an alert. The design says hooks follow "if it is frequent" but names no threshold, no reader and no cadence (O4). As written, nobody is told when the measurement says the design was wrong.
- **Reader failure.** No alert exists, and no log line either (C2). On-call learns about it from a Gemini quota bill, which is what the issue was filed to stop.
- **Cursor driver.** No kill-switch name, no log line, no cap on re-fires (O8).

## Operational Dependencies

New burdens the design adds. None is a blocker.

- A `compaction-advice` status row type and a `windowCrossedUnadvised` context field: documented in `docs/data-schema.md` and `.bkit/core/.bkit/jsonl.md`, with the names set by #1193 before build. `docs/observability.md` § Signals and § Log Format are not in the design's doc list and need a row each (O2).
- A per-host compaction table in `.bkit/core/.bkit/providers.md` § Context compaction plus a parity test. Someone must re-verify each host's row whenever Antigravity, Cursor or opencode ships a change; no automated canary exists (out of scope, below).
- A fixture test for the Antigravity transcript format. It guards the parser against our own edits, not against an upstream format change (C2).
- A `bkit stats` line for unadvised crossings, which needs a named reader and threshold (O4).
- An `invalidAutoCompactWindow` advisory in the preflight catalogue.
- A one-time ~40-file re-render on first upgrade, and a `bkit check` drift step whenever the owner changes the number.
- Spike results recorded in `providers.md` and #690; the Cursor driver, its kill switch and its hook state, only if the spike passes.
- A test pinning `.claude/agents/utility-*.md` to the configured value.

## Verdict Reasoning

`CONCERNS`. The approach is operable in this stack: it adds no server, pager or hook runtime, it fails open, it records numbers and a fingerprint only, and it joins to the run's existing `status.jsonl`. Both gaps below sit inside the design's own flow and are fixed by writing down an order of operations and one more signal; neither needs a different approach.

- C1: the recommendation's write-and-deliver path runs in a different order from the step verbs, and nothing records whether the sentence reached anyone. The feature's headline output (criterion 2, Grill Q7) can fail silently while the status row says it succeeded.
- C2: the sole detector for a broken size reader is built on the reader's own parser, so the failure it exists to catch is invisible to it. The design names this as its top risk and its mitigation does not cover it.

Not `PASS` because both are CRITICAL by the lens rule: a failure mode of the feature's core with no log, no counter and no independent detector. Not `FAIL` because the monitoring stack (status log, tracker comment, `bkit check`, `bkit stats`) can carry the fixes with no new infrastructure.

Open-question format check: all seven open questions and owner confirmations carry lettered options on separate lines, a `Recommended` and a `Default if unanswered`. The Cursor question's `Recommended` is an ordering (A, B, C by what the spike proves) rather than one letter; that reads as intended and is not raised.

## CRITICAL

- **C1. The recommendation's write-and-deliver path does not match how the step verbs run, and delivery is not recorded.**
  - Order conflict. Flow 2 runs the check after the step row is written and then appends the sentence to "the step comment it builds". In `steps finish` the comment is built (`.bkit/core/engine/commands/workflow/steps.ts:2164`) and, with `--post`, posted (`:2192`) before `writeStepRow` (`:2203`), and `progressLine` is computed inside `writeStepRow` (`:902`). A check that runs after the row cannot change a comment the same verb already posted. `steps gate` (`:2785-2830`) writes no row and builds no comment today, so the design also turns a check verb into a writer.
  - No delivery state. "A verb that posts nothing leaves the line for the next posted step comment in the run" has no state behind it. The advice row's fields (`type`, `workflow`, `at`, `platform`, `session`, `size`, `window`) hold no delivered marker, and the once-per-chat rule blocks a second firing, so a later comment builder has nothing telling it to include the line. A failed post is logged as `[bkit-tracker] comment preparation unavailable; continuing workflow` and the run goes on (`.bkit/core/engine/commands/workflow/tracker.ts:2131-2137`), so the line is lost while the row says "advised". An unattended run has no other witness.
  - Row write hazards. `recordChat` appends its `session` row with a raw `appendFileSync` (`workflows.ts:263`), which the next step commit picks up. The same append after a step commit leaves tracked `status.jsonl` with an unstaged change. The engine already guards this: `rebasePaused` (`.bkit/core/engine/ledgers/journal.ts:55`) exists because such a row makes `git rebase --continue` refuse, and `docs/observability.md` § `[bkit-telemetry]` records the rule for `engine-call` rows. The design neither uses it nor says who commits the row. Under `Runs finish unattended`, a stop at a paused rebase is a defect.
  - Needed in the design: (a) one stated order in Flow 2 (for example, run the check before the comment is built, write the row inside the same step commit, skip the write while `rebasePaused`); (b) a readable delivered state, so a pending line is carried into the next comment that is actually posted and a failed post leaves it pending; (c) one `[bkit-workflows]` stderr line when a pending line could not be delivered; (d) the steps gate case named (either it writes the row, with its commit rule, or it only reports).

- **C2. A broken size reader is invisible, and the close-time signal shares its parser.**
  - The live reader reuses the `plannerCalls` line parser (Architecture 5), and close compares the same parser's peak with the window (Architecture 7). `plannerCalls` reads each token count through a helper that returns `0` for a missing or renamed field (`.bkit/core/engine/commands/workflow/run-facts.ts:431-432`), so a renamed field yields context `0`, not an error. The close block returns nothing when no call is found (`run-facts.ts:498-500`), so a moved transcript path looks like a run that never used Antigravity. In both cases the live check reads "small" or "none", close reads "small" or "none", and `windowCrossedUnadvised` stays false. The design's own Risk (undocumented transcript format) says close "breaks at the same time and shows in `bkit stats`"; what shows is an absence.
  - The design specifies no log line, counter or row for "unreadable": Flow 2 step 4 and the edge case both return silence. On-call finds out from the quota bill, which is the issue's original problem, at the scale of every Antigravity consumer on one host version.
  - Needed in the design: an independent liveness signal. When the transcript file exists and has bytes but no `PLANNER_RESPONSE` record parses, or every parsed record carries zero tokens, the chat counts as unreadable. Emit one bounded `[bkit-workflows]` stderr line per chat per run with a reason (`missing`, `unparseable`, `no-tokens`, `oversize-record`), record an `unreadable` count in the close context block next to `windowCrossedUnadvised`, and have `bkit stats` print advised, unadvised and unreadable together. Keep the fixture test for the reader, and say plainly in the Risks section that it guards our edits, not the host's format.

## OPTIONAL

- **O1. Fail open on the write as well, and give the check an off switch.** The design says a read failure "returns no size". It does not say a throw in the write, the row append or the comment edit leaves the verb unchanged. These verbs run in every workflow of every consumer, and a throw after the step commit makes the orchestrator see a failed step and retry it. State that the whole advice call is wrapped (log, return nothing), and name a kill switch in the style of `BKIT_ENGINE_JOURNAL=off` (`docs/observability.md` § `[bkit-telemetry]`), so a bad release can be turned off without another release.
- **O2. Name the log prefix and register the signals.** The advice check lives in `workflows.ts`, so by `docs/observability.md` § Log Format it reuses `[bkit-workflows]`; a new prefix needs a new module or noun. The design's doc list omits `docs/observability.md`; add a § Signals row for the advice row and the unadvised/unreadable counts, and the grep patterns under § Log Format. Its own rule: update when a signal changes.
- **O3. Key the host table by what the engine can observe.** The table is keyed by surface (App, IDE, CLI, subagent, swarm). `hostChat` (`run-facts.ts:343-354`) returns `claude-code` or `antigravity` only, and nothing in the design says how the engine tells the App from the CLI or IDE. State the rule (for example: `AGY_CLI_AUTO_COMPACT_OVERRIDE` set means native, otherwise `recommend-once`), and let the parity test cover the engine's lookup, not only the doc table.
- **O4. Give the measurement a reader and a threshold.** "Hooks follow if it is frequent" needs a number (for example the share of Antigravity runs with an unadvised crossing over the last N runs) and a place it is read (a `bkit stats` line), or the mid-step decision never gets made.
- **O5. Define the close comparison per chat.** `byAgent.orchestrator.peak` is one maximum over every chat in the run (`run-facts.ts:495-500`), so "no advice row for that chat" cannot be evaluated from it. Say whether close compares per chat fingerprint or flags the run when any crossing chat lacks a row.
- **O6. Say what caused a wall of drift.** After one `package.json` edit, `bkit check` lists ~40 files. Add one summary line, for example `[bkit-check] bkit.autoCompactWindow changed: run bkit upgrade`, so on-call does not read forty lines to find the cause.
- **O7. State how the `compaction-window` tip is silenced.** Option B ("missing or different") will nag a consumer who chose another main-session value on purpose. Tips are silenceable through `bkit.advisories.ignore` unless marked `silenceable: false` (`.bkit/core/engine/checks/tips/catalogue.ts:83-84`); say the tip stays silenceable and that the "different" text names both values.
- **O8. If the Cursor driver is built, require these in the spike's pass criteria.** The state file is written before the follow-up message is returned, and a failed state write means no follow-up (fail closed); the driver logs one stderr line when it fires; the kill switch has a name and is documented; the host's own follow-up limit, if any, is recorded. Each re-fire is a full-context request at 300k or more, so a missing once-state is a cost loop, not noise.
- **O9. Name the checks behind "no literal copy remains".** Criterion 1 says no `300000` copy remains in shipped sources but names no test. Add one that fails when a shipped prompt source contains `autoCompactWindow`, and keep the non-Claude "drops the key" assertions (`.bkit/core/engine/render/hosts.test.ts:1161-1185`), so a pasted line cannot reach `.agents/plugins/bkit/agents/*.md` once the "dropped" comments in `hosts.ts` go.
- **O10. Make the sentence read as a record too.** The same sentence lands in an unattended run's tracker comment, where "run /compact in this chat when you can" has no reader. Add the step number to it, or word it so it is true read later, for example "Context was 312,480 tokens, over the 300,000 window, at step 4. Run /compact in this chat if you are present."

## OUT OF SCOPE

- A canary that detects an upstream Antigravity transcript-format change before a run does (a scheduled probe against a live install). C2's liveness signal catches it on the first affected run; a canary would catch it earlier and needs host access this repo does not have.
- Size monitoring for Antigravity subagents and swarm workers: already a recorded deferral in the design (#1046).
- Reading the live size on Codex, opencode and Cursor without a named chat variable: the design settles these by spike or lookup; no operability work until a source exists.
- Any pager, hosted dashboard or log drain for these signals: `docs/observability.md` § Scope says bkit runs none.
