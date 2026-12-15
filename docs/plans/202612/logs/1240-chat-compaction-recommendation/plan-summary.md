Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 1 deferral(s) from this run remain open

## Decisions Taken Without You

- `1240-compaction-advice-engine-module`. Decided by step 1.
- `1240-live-context-readers-in-shared-chats`. Decided by step 5.
- `1240-compaction-host-table-and-doc-parity`. Decided by step 6, goal: Checks over instructions.
- `1240-close-compaction-counts-and-stats-flag`. Decided by step 6, goal: Fewer tokens.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-v1-draft.md`, `docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1240-chat-compaction-recommendation/related-deferrals.md`, `docs/plans/202612/logs/1240-chat-compaction-recommendation/related-failures.md`, `docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-related-issues.md` |
| plan-review | CONCERNS | 16 | 1 | `docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-review-1.md`, `docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-review-2.md`, `docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-v2-reviewed.md`, `docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-v1-draft.md`, `docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1240-chat-compaction-recommendation/related-deferrals.md`, `docs/plans/202612/logs/1240-chat-compaction-recommendation/related-failures.md`, `docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-review-1.md`, `docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-review-2.md`, `docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-v2-reviewed.md`, `docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

I set one number, `bkit.autoCompactWindow` in `package.json`, or leave the `300000` default, and run upgrade: every bkit subagent file and setup tip that states a compaction window now states my number, and hosts with their own automatic setting use it from there. When a bkit workflow runs in a chat whose host cannot compact at that size but whose size bkit can read (an Antigravity App or Antigravity CLI orchestrator chat without `AGY_CLI_AUTO_COMPACT_OVERRIDE`, or an opencode chat), the next finished step's progress line tells me once to run `/compact` and the workflow keeps going; the same note lands in the issue's progress comment and the status log, attended or not. Where bkit cannot read a chat's size (Cursor, whose local files hold no token count), nothing happens, and `.bkit/core/.bkit/providers.md` § Context compaction says so for that host.

### Success Criteria

Parent design Criterion 1 (setting, rendered frontmatter, tip, drift) was delivered by P-1 (#1239, `33c50001c`). Criteria 1–5 below are verbatim Criteria 2–6 of `docs/plans/202612/1198-use-one-compaction-design.md` covering WS-4, WS-5, WS-6, and WS-7:

1. On a host in the "recommend once" state, the first `bkit steps finish` that finds the chat at or above the window gives exactly one recommendation: one advice status row committed with that step, one sentence on the progress line, and one line in that step's progress comment. If that step posts no comment or its post fails, the line stays pending and the next `steps finish` whose comment is posted carries it. The run continues without a pause. Below the window bkit does nothing. `steps done` and `steps gate` never check. Attended and unattended runs behave the same.
2. In Cursor, bkit adds no automatic `/summarize` and gives no recommendation: the spike showed that no local file holds a Cursor chat's token count and that a `stop` hook's follow-up `/summarize` reaches the model as plain text (`design-spike.md` claims 3 and 4). Criterion 4's documented limitation applies (Grill Q2).
3. An explicit environment variable still wins over the `package.json` value (decision `549-compaction-threshold-is-a-tip-not-shipped`): with `AGY_CLI_AUTO_COMPACT_OVERRIDE` set, bkit gives no recommendation; Claude Code and Codex chats never get one; `CLAUDE_CODE_AUTO_COMPACT_WINDOW` still beats the rendered frontmatter.
4. `.bkit/core/.bkit/providers.md` § Context compaction states for each host which case applies (native setting, recommend once, documented limitation), the size source where one exists, and why; a test fails when that table and the engine's host table disagree, and the same test feeds the engine's lookup each host's observable inputs (`hostChat` platform and the override variable) and checks the state it returns.
5. `bkit workflows close` reports, per run, how many chats were advised, how many crossed the window with no advice, and how many had an unreadable size, and `bkit stats` prints the three counts together.

### Process Sketch

- **WHEN** an Antigravity App, Antigravity CLI (without `AGY_CLI_AUTO_COMPACT_OVERRIDE`), or OpenCode orchestrator chat is at or above `bkit.autoCompactWindow` at `bkit steps finish` **→ THEN** bkit appends one `/compact` recommendation sentence to `progressLine` and the built step comment, commits one `compaction-advice` (`result: "advised"`) row with that step, and the workflow continues without pausing.
- **WHEN** a later `bkit steps finish` runs in the same chat within the same run (still over the window or after compacting and growing again) **→ THEN** bkit emits no second recommendation and writes no second `advised` row.
- **IF** the firing `bkit steps finish` has no `--post` or its comment post fails **→ THEN** the `advised` row records `posted: false`, the next posted `steps finish` carries the sentence in its comment and writes a `delivered` row (without repeating `progressLine`), and if still undelivered at `bkit workflows close`, close writes one `[bkit-workflows]` stderr line naming the step and chat fingerprint.
- **IF** `BKIT_COMPACTION_ADVICE=off`, the repo has a paused rebase, `hostChat` names no chat, or the host is `native` (Claude Code, Codex, Antigravity CLI with `AGY_CLI_AUTO_COMPACT_OVERRIDE`) or `limitation` (Cursor, subagents, workers) **→ THEN** `bkit steps finish` writes no row and appends no sentence; `steps done` and `steps gate` never check.
- **IF** the transcript or OpenCode database is missing, unparseable, lacks numeric token fields, or ends with a record larger than 256 KiB **→ THEN** `steps finish` leaves its exit code and commit unchanged, writes one `[bkit-steps]` stderr line and one `unreadable` status row per chat per run with the named reason, and `workflows close` counts the chat in `sizeUnreadable`.
- **IF** an unexpected error is thrown inside the compaction advice check **→ THEN** the fail-open wrapper catches it, logs one `[bkit-steps]` stderr line, and leaves the step verb's result, exit code, and commit unchanged.
- **WHEN** `bkit workflows close` finishes a run on a `recommend-once` host **→ THEN** it evaluates each named chat fingerprint's peak against `bkit.autoCompactWindow`, writes `windowCrossedAdvised`, `windowCrossedUnadvised`, and `sizeUnreadable` to `outcome.context`, and `bkit stats` prints all three counts together and flags the mid-step hook question when `windowCrossedUnadvised` exceeds one in five crossing chats across the last 20 `recommend-once` runs.

### Concrete Example

**Setup:** A maintainer runs `/bkit-plan` in an Antigravity App orchestrator chat (`ANTIGRAVITY_CONVERSATION_ID=conv-42`, `ANTIGRAVITY_APP_DATA_DIR=<dir>`, `AGY_CLI_AUTO_COMPACT_OVERRIDE` unset) in a repository whose `package.json` sets `bkit.autoCompactWindow` to `300000` (default). The chat's `transcript.jsonl` records a latest `PLANNER_RESPONSE` with `input_tokens: 12480` and `cache_read_tokens: 300000` (total `312,480`).

**Steps:**

1. Orchestrator runs `bkit steps finish --workflow=plan --step=plan-review --number=4 --title="Plan review" --post ...` → `prepareCompactionAdvice` reads the 256 KiB tail of `transcript.jsonl` (`312,480 >= 300,000`), appends `Step 4: context was 312,480 tokens, over the 300,000-token window. If you are present, run /compact in this chat; the workflow carries on.` to the built step comment, posts it to the issue, appends a `compaction-advice` row (`result: "advised"`, `size: 312480`, `window: 300000`, `posted: true`) before `writeStepRow` so the step commit carries it, and appends the same sentence to `progressLine`.
2. Orchestrator continues to Step 5 and runs `bkit steps finish` in the same chat (now at `340,000` tokens) → `prepareCompactionAdvice` sees the existing `advised` row with `posted: true` for this chat fingerprint and returns nothing; Step 5's comment, `progressLine`, and status log contain no second recommendation.
3. Orchestrator finishes the run and runs `bkit workflows close` → close records `outcome.context` with `host: "antigravity"`, `windowCrossedAdvised: 1`, `windowCrossedUnadvised: 0`, `sizeUnreadable: 0`, and `bkit stats` prints `Advised: 1`, `Unadvised: 0`, `Unreadable: 0`.

**Outcome:** The maintainer sees one `/compact` recommendation on Step 4's progress line and tracker comment without pausing the run, gets no repeated nag on later steps, and `bkit stats` tracks advised, unadvised, and unreadable chats across runs.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A chat already past the window at its first check gets one recommendation, not one per step; ignoring it does not bring it back within the run. | Only the first `steps finish` at or above `window` writes `result: "advised"` and appends to `progressLine`; later steps see the existing `advised` row for that chat fingerprint in the active run and do nothing (no re-arm, decision `1198-compaction-advice-once-per-chat-per-run`). |
| A chat that crosses the window in the middle of a long step (a build group's execute step) is caught only at the next `steps finish`. `bkit workflows close` compares each named chat's peak with the window and counts a crossing that got no recommendation, so the gap is visible in `bkit stats`. | Close tracks the peak per chat fingerprint; any `recommend-once` chat whose peak reached `window` without an `advised` row increments `windowCrossedUnadvised`. When `unadvised * 5 > advised + unadvised` across the last 20 `recommend-once` runs, `bkit stats` flags the mid-step hook question for an owner decision. |
| Parallel workers and runs: each check measures only the chat whose shell ran the step verb (`hostChat`). Antigravity subagents and swarm workers never run step verbs, so they get no recommendation (documented limitation). | `compactionStateFor` evaluates only the calling shell's `hostChat`; workers are documented as `limitation` in `.bkit/core/.bkit/providers.md` § Context compaction. |
| The size source is missing, unparseable, carries no token fields, or its last record is larger than the 256 KiB read budget → "unreadable": the step verb's result is unchanged and the run never fails, the engine writes one `[bkit-steps]` stderr line and one unreadable status row per chat per run with the reason (`missing`, `unparseable`, `no-tokens`, `oversize-record`), and close counts the chat as unreadable. | Live readers return `{ ok: false, reason }` (never `0` for missing fields); `steps finish` logs `[bkit-steps] compaction advice: size unreadable for <platform> chat <fingerprint> (<reason>)` and appends one `result: "unreadable"` row per chat per run; `workflows close` increments `sizeUnreadable` and still emits `outcome.context` (with `byAgent: {}` if no model calls were readable). |
| The step that fires posts no comment, or its post fails → the advice row records the line as not delivered, and the next `steps finish` whose comment is posted carries it. If the run closes with the line still undelivered, close writes one `[bkit-workflows]` stderr line naming it. | `advised` row stores `posted: false`; the next `steps finish` with a comment carries the sentence in its comment (without repeating `progressLine`) and writes `result: "delivered"` only when `tracker.done === true`. At close, any `advised` row with `posted: false` and no later `delivered` row emits `[bkit-workflows] compaction advice: undelivered recommendation from step <step> for chat <fingerprint>`. |
| The rebase of the run's repo is paused (its git dir holds `rebase-merge` or `rebase-apply`) → the check writes no row and returns no line, so `git rebase --continue` finds no unstaged change in the tracked `status.jsonl`. | `prepareCompactionAdvice` checks `rebasePaused(cwd)` before reading or writing anything and returns `null`. |
| An opencode reading is the last completed model call, one call behind the call in flight (`design-spike.md` claim 9). | `readOpencodeContextSize` reads the latest `assistant` row in `session_message` (ordered `seq desc`) carrying numeric `tokens.input`; documented in `providers.md`. |
| A host launched from a Claude Code shell inherits `CLAUDE_CODE_SESSION_ID`, so `hostChat` names it `claude-code` and the check skips it as native (`design-spike.md` § Design Impact). The limitation is documented in `providers.md`. | `compactionStateFor("claude-code", ...)` returns `"native"`; documented in `providers.md` § Context compaction. |
| An invalid `bkit.autoCompactWindow` (not an integer, outside 100,000-1,000,000) → the default `300000` is used and an advisory names the bad value, the key path and the default in force; install and runs never fail on it. | Already enforced by `readBkitConfig` (P-1 #1239, `33c50001c`); `compaction-advice.ts` and `workflows.ts` read `readBkitConfig(cwd).autoCompactWindow` and never re-parse `package.json`. |
| Where the host's own automatic setting is active (Claude Code, Codex, Antigravity CLI with its override set), bkit adds no recommendation. | `compactionStateFor` returns `"native"` for `claude-code`, `codex`, and `antigravity` with non-empty `AGY_CLI_AUTO_COMPACT_OVERRIDE`, so `steps finish` returns `null` and close omits `recommend-once` counts for `native` chats. |
| Invalid or path-traversal chat id (e.g. `../etc`, spaces, empty) in env vars | Rejected by `SESSION_ID` (`^[0-9A-Za-z][0-9A-Za-z_-]*$`) before any file path or SQLite query is constructed; readers return `{ ok: false, reason: "missing" }` and never touch the filesystem. |
| Negative, non-finite, or overflowing token fields in transcript or SQLite row | Shared token parsers reject negative, `NaN`, `Infinity`, or non-safe-integer sums as `no-tokens` (never `0` or `Infinity`). |
| Unexpected throw inside compaction advice (I/O error, corrupt status log, callback error) | Fail-open wrapper in `compaction-advice.ts` catches any throw, logs `[bkit-steps] compaction advice error (fail-open): <message>`, and leaves `steps finish` exit code, comment, and commit intact. |
| `BKIT_COMPACTION_ADVICE=off` kill switch vs any other value or unset | `"off"` disables the check completely; any other value (e.g. `""`, `"on"`, `"1"`) or unset leaves the check active. |
| Manual `bkit status row --type=compaction-advice` attempt | Refused because `"compaction-advice"` is registered in `ENGINE_ROW_TYPES` in `.bkit/core/engine/ledgers/status.ts`, and `.bkit/core/engine/commands/workflow/status.ts` emits a refusal naming `steps finish` as the owning verb. |
| Multiple chats in one run (e.g. resumed run across two Antigravity chats where chat A was advised and chat B crossed unadvised) | Per-fingerprint tracking in `workflows close` records `windowCrossedAdvised: 1`, `windowCrossedUnadvised: 1`; advising chat A never masks chat B's crossing. |
| `steps done` or `steps gate` invoked on a `recommend-once` host above the window | Neither verb calls `compaction-advice.ts`; no advice sentence or `compaction-advice` row is produced. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** Antigravity App and Antigravity CLI export `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` to `run_command` subprocesses and write `PLANNER_RESPONSE` JSONL lines carrying `input_tokens` and `cache_read_tokens` to `<ANTIGRAVITY_APP_DATA_DIR>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` → if Antigravity changes the env var, path, or token field names, live checks will either skip (no chat named) or emit `unreadable` rows and `[bkit-steps]` stderr lines, surfacing in `sizeUnreadable` at close.
- **Assumption:** OpenCode exports `OPENCODE_SESSION_ID` to shell subprocesses and stores completed assistant turns with `tokens.input` and `tokens.cache.read` in `~/.local/share/opencode/opencode.db` (`session_v2` and `session_message` tables), and its TUI accepts `/compact` (alias `/summarize`, verified from OpenCode TUI docs and installed `opencode v2.1.4`) → if OpenCode changes its database schema or removes `/compact`, live checks will report `unreadable` or suggest the wrong slash command until updated.
- **Assumption:** No workflow or prompt file under `.bkit/core/workflows/*.md` or `.bkit/core/prompts/*.md` is edited by this plan (recommendation delivery rides the existing `progressLine` and step comment output of `bkit steps finish`), so the word-neutral instruction ceiling (`1180-word-neutral-instruction-budget`, `scripts/gate/bkit-text-ceiling.json`) stays at 0 word delta → if an unexpected workflow prose edit is introduced during build, `agent-text-ceiling.test.ts` will fail.
- **Q1 — Counting a chat that was unreadable on an earlier step and later advised:** If a chat temporarily fails to report its context size on an earlier step and then succeeds and triggers a compaction recommendation on a later step of the same run, should the end-of-run summary count that chat as both advised and unreadable, or only as advised? (Telemetry fields: `windowCrossedAdvised` and `sizeUnreadable` in `outcome.context`, written by `bkit workflows close` and reported by `bkit stats`.) → Owner resolves at Gate 1 confirmation.
  - A) Count the chat in both totals (`windowCrossedAdvised` and `sizeUnreadable`) — keeps intermittent size-reader failures visible in reports so upstream format changes are never masked, while advised and unadvised crossings stay mutually exclusive; the trade-off is that the three totals can sum to more than the number of distinct chats when one chat recovers mid-run.
  - B) Count the chat only as advised (`windowCrossedAdvised` overrides `sizeUnreadable`) — keeps all three totals mutually exclusive so they never exceed the distinct chat count, at the cost of hiding transient size-reader failures whenever a later step succeeds.
  - Recommended: A) Count the chat in both totals (`windowCrossedAdvised` and `sizeUnreadable`) — Step 6 (goal **Fewer tokens**) and the design's silent-reader-failure mitigation (premortem C2) prioritize exposing intermittent reader breakages rather than hiding them.
  - Default if unanswered: the plan assumes A.
- **Q2 — Posting the `#690` host-compaction recheck comment (WS-7, Grill Q6):** The design requires posting the per-host lookup table, spike results, and open Cursor IDE and Antigravity IDE (pre-2.0) probe list onto issue `#690`, but the code-writing build subagent has no GitHub comment tool (only the workflow orchestrator or the owner can post comments to another issue). Should the final build task draft the exact comment text in a run artifact so the workflow orchestrator posts it automatically before closing the run, or should the owner post it manually after merge? (Artifact path if A: `docs/plans/202612/logs/1240-chat-compaction-recommendation/690-recheck-comment.md`.) → Owner resolves at Gate 1 confirmation.
  - A) Draft the `#690` recheck comment in the final build task so the workflow orchestrator posts it before closing the run — completes the full WS-7 design requirement automatically within the run without relying on an advisory post-merge checklist; the trade-off is adding one drafted log artifact and one cross-issue comment call during close.
  - B) Leave posting the `#690` recheck comment as a manual post-merge step for the owner and record that build-boundary exclusion in `Out of Scope` — keeps the build and ship runs strictly scoped to `#1240` with no cross-issue write, at the risk of the recheck update being skipped because manual verification is advisory only.
  - Recommended: A) Draft the `#690` recheck comment in the final build task so the workflow orchestrator posts it before closing the run — Step 6 (goal **Runs finish unattended**) and **Finish over deferrals** keep in-scope design work complete inside the workflow run instead of parking it in an optional checklist.
  - Default if unanswered: the plan assumes A.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1240
```

Or, to address the reasons first: `/bkit-plan #1240`
