Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Design Summary

## Verdict

CONCERNS

- design-spike: unsettled claims remain
- 7 deferral(s) from this run remain open

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| design-start-workflow | - | - | 2 | - |
| design-worktree-setup | - | - | 2 | `docs/plans/202612/logs/1198-use-one-compaction/design-input-1.md` |
| design-grill | - | - | 1 | `docs/plans/202612/logs/1198-use-one-compaction/design-grill-1.md`, `docs/plans/202612/logs/1198-use-one-compaction/design-input-1.md` |
| design-brainstorm-ideate | - | - | 1 | `docs/plans/202612/logs/1198-use-one-compaction/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/1198-use-one-compaction/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/1198-use-one-compaction/design-brainstorm-ideate-3.md` |
| design-generate | - | - | 1 | `docs/plans/202612/logs/1198-use-one-compaction/design-v1-draft.md` |
| design-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1198-use-one-compaction/design-review-1.md`, `docs/plans/202612/logs/1198-use-one-compaction/design-review-2.md` |
| design-spike | FAIL | - | 1 | `docs/plans/202612/logs/1198-use-one-compaction/design-spike.md` |
| design-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1198-use-one-compaction/design-v2-reviewed.md` |
| design-organise | PASS | - | 1 | `docs/plans/202612/logs/1198-use-one-compaction/design-v3-organised.md` |

## Resolved Findings

- design-review CONCERNS, resolved by design-apply-review

## Reassessed Findings

- design-spike: design impact addressed by design-apply-review; unsettled claims remain

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| design-start-workflow | - | - | - |
| design-worktree-setup | - | - | `docs/plans/202612/logs/1198-use-one-compaction/design-input-1.md` |
| design-start-workflow | - | - | - |
| design-worktree-setup | - | - | `docs/plans/202612/logs/1198-use-one-compaction/design-input-1.md` |
| design-grill | - | 1 | `docs/plans/202612/logs/1198-use-one-compaction/design-grill-1.md`, `docs/plans/202612/logs/1198-use-one-compaction/design-input-1.md` |
| design-brainstorm-ideate | - | 1 | `docs/plans/202612/logs/1198-use-one-compaction/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/1198-use-one-compaction/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/1198-use-one-compaction/design-brainstorm-ideate-3.md` |
| design-generate | - | 1 | `docs/plans/202612/logs/1198-use-one-compaction/design-v1-draft.md` |
| design-review | CONCERNS | 1 | `docs/plans/202612/logs/1198-use-one-compaction/design-review-1.md`, `docs/plans/202612/logs/1198-use-one-compaction/design-review-2.md` |
| design-spike | FAIL | 1 | `docs/plans/202612/logs/1198-use-one-compaction/design-spike.md` |
| design-apply-review | PASS | 1 | `docs/plans/202612/logs/1198-use-one-compaction/design-v2-reviewed.md` |
| design-organise | PASS | 1 | `docs/plans/202612/logs/1198-use-one-compaction/design-v3-organised.md` |

## Suggested Plans

### P-1: One configurable compaction window

Covers: WS-1 (Window setting and validation), WS-2 (Rendered window in Claude subagent frontmatter), WS-3 (Compaction-window setup tip and setting docs)
Requires: []

### P-2: Once-per-chat compaction recommendation and close-time signal

Covers: WS-4 (Chat naming and live size readers), WS-5 (Once-per-chat advice check at `steps finish`), WS-6 (Close-time counts and stats), WS-7 (Per-host compaction table, parity test and host verification)
Requires: [P-1]


## Open Questions

- **Open (spike, unsettled): Does the Cursor IDE chat behave like the Cursor CLI?** The spike tested only the Cursor CLI, because the IDE chat needs a person at the Cursor window. On the CLI, no local file held the chat's size, and a follow-up `/summarize` from a `stop` hook reached the model as plain text. Even if the IDE ran that follow-up as a real command, a hook could act only after the agent loop that crossed the window ends, and the hook's token numbers are per-loop sums, not the chat's size (`design-spike.md` claims 5 and 6).
  - A) Ship Cursor as a documented limitation, and add the IDE probe to #690's recheck list — no code and no hook; Cursor IDE chats run to Cursor's own threshold.
  - B) Run the IDE probe before the build, and add an after-the-loop driver if the IDE runs the follow-up as a command and some hook input carries the chat's true size — meets the owner's 9 December wish in the IDE only, at the cost of a new hook. The driver would splice the shared once-state part `.bkit/core/hooks/session-rules-advisory.js` through `BKIT_PART` instead of new temp-state code, write its state before returning the follow-up and send nothing when that write fails, log one stderr line when it fires, carry a named and documented kill switch, and record Cursor's own follow-up limit.
  - Recommended: A, because Grill Q2 already settles what bkit does when no supported route exists, and the spike found no hook input that carries the chat's size at the window, so B would still lack a trigger point.
  - Default if unanswered: A.
- **Open (spike, unsettled): Does the Antigravity IDE (pre-2.0) expose the chat and its size the way the App does?** The spike could not open an IDE conversation without the GUI, and the App's and the IDE's conversations share one data folder, so the 25 matched conversations cannot tell them apart (`design-spike.md` claim 8). The engine keys on what the shell exports, so it recommends once if the IDE exports the conversation id and data folder, and does nothing otherwise; only the `providers.md` row is at stake.
  - A) Ship with the IDE row marked "unverified: acts like the App when its shell exports `ANTIGRAVITY_CONVERSATION_ID`", and add the GUI probe to #690's recheck list — no wait; one doc row may be wrong until checked.
  - B) Run the GUI probe (`spike/chat-probe.mjs` across two turns) before the build and record the measured row — a correct row from the start, but the build waits on a person at the IDE.
  - Recommended: A, because the engine behaves correctly either way and fails open, so the only risk is a doc row (`design-spike.md` § Unsettled: risk low).
  - Default if unanswered: A.
- **Owner to confirm: leaving Antigravity subagents and swarm workers out.** Grill Q5 says to recommend "on every host where the context size is visible". A worker's transcript is readable on disk, but bkit does not know the worker's conversation id (that discovery belongs to #1046), workers never run step verbs, and only a user can run `/compact`. The design treats workers as a documented limitation.
  - A) Documented limitation — no code; workers can still run long.
  - B) Record-only: a hook in each worker notes the crossing and the engine copies it into the status log and comment — the owner sees which workers ran long, but cannot act on a running worker, and it adds a hook path.
  - C) Discover child conversations from the orchestrator (#1046) and report their sizes at each step — the fullest picture, plan-sized work.
  - Recommended: A, because a recommendation no one can act on adds cost and no saving (Decision order step 1, correctness; Grill Q1).
  - Default if unanswered: A.
- **Open: Should bkit also check the size in the middle of a step?** The check sees a chat only at `steps finish`. A long step can carry the chat from below the window to ~512k before the next check.
  - A) `steps finish` only now; the close-time counts measure how often a crossing goes unadvised, and `bkit stats` flags the mid-step question for a decision when more than one in five crossing chats went unadvised across the last 20 runs on `recommend-once` hosts — fewest moving parts, may be late inside long steps.
  - B) Add an Antigravity hook check now — catches the crossing within the step, but each first crossing holds one tool call (one extra full-context request, about 300k tokens) and adds a second parser and temp state.
  - Recommended: A. No Decision order step decides (step 7): step 5 splits (B is faster, A is cheaper to run and maintain) and goal **Fewer tokens** needs the measurement to pick a side.
  - Default if unanswered: A.
- **Open: Should a compacted chat get a second recommendation in the same run?** If the owner compacts and the chat regrows past the window, the strict "once per chat per run" rule stays silent.
  - A) Once per chat per run — matches Grill Q5's "once"; needs no extra state.
  - B) Re-arm after a later measurement reads below the window — covers very long runs; needs the check to remember the last below-window reading, which is new state.
  - Recommended: A, by Decision order step 2 (Grill Q5).
  - Default if unanswered: A.
- **Open: Should the setup tip also fire when the consumer's own setting differs from `bkit.autoCompactWindow`?** Today the `compaction-window` tip fires only when the Claude or Codex setting is missing.
  - A) Missing only — no change; a consumer's settings can silently differ from the one number.
  - B) Missing or different — the tip points at the mismatch and names both values; still a tip, so decision `549-compaction-threshold-is-a-tip-not-shipped` holds. It may nag a consumer who chose a different main-session value on purpose, who can silence it through `bkit.advisories.ignore`.
  - Recommended: B, by Decision order step 6, goal **One home per fact**: the owner's outcome is one number for every host.
  - Default if unanswered: B.
- **Owner to confirm: the two repo-only release agents.** `.claude/agents/utility-new-release.md` and `.claude/agents/utility-pre-release-check.md` are hand-authored and outside the render path.
  - A) Keep the literal and add a test that it equals the configured value — no new render path.
  - B) Drop the line — those agents run to the main window.
  - C) Bring them into the render path — no literal at all, but a new render path for repo-only files.
  - Recommended: A, by Decision order step 2 (decision `668-subagent-autocompact-window-300k` keeps them carrying the window).
  - Default if unanswered: A.
- **Risk: the Antigravity transcript and opencode database formats are undocumented.** A path, table or field change would otherwise make the reader silent, and chats would climb toward ~512k with no warning. Mitigation: the reader returns a named unreadable reason instead of `0` or nothing, which gives one `[bkit-steps]` stderr line per chat per run, an unreadable row and a close-time unreadable count in `bkit stats`. The fixture tests for both readers guard bkit's own edits to the parser; they do not detect an upstream format change, which the unreadable signal catches on the first affected run.
- **Risk: the value takes effect only after upgrade.** Mitigated by `bkit check` drift on the rendered frontmatter and its one-line cause.
- **Risk: one integer means different things per host.** Codex never compacts later than 90% of the model window, and any window above a model's size means the model's size. `providers.md` states this beside the setting.
- **Risk: a step verb on a very large transcript.** The tail read has a fixed 256 KiB budget, so cost stays constant; a final record larger than the budget gives the `oversize-record` reason, which the unreadable signal reports.
- **Risk: the check runs inside every `steps finish` of every run.** A throw or a mis-ordered write would break step commits or the rollback in `writeStepRow`. Mitigated by the wrapped, fail-open call, the stated order before `writeStepRow`, the `rebasePaused` skip, and the `BKIT_COMPACTION_ADVICE=off` kill switch.
- **Risk: opencode's compact command name is unverified.** The spike read opencode's size but did not confirm that `/compact` is the command an opencode user types (`design-spike.md` § Design Impact). The plan checks opencode's own docs or TUI before the sentence is fixed, and `providers.md` records the command per host.
- **Risk: `run-facts.ts` fails when imported on its own.** The spike's probe hit `ReferenceError: Cannot access 'EXIT_COMMIT' before initialization` when it loaded `run-facts.js` without `registry.js` first (`design-spike.md` § Method). Tests for the new module import it the way `steps.ts` does.
- **Risk: provider parity.** `.agents/rules.md` § Repo Authoring requires verifying each host; the hosts where nothing happens are verified as doing nothing and recorded as such, not assumed.
- **Assumption: the step verbs run in the orchestrator chat with the chat named in the shell.** On Antigravity, `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` are set in both the App and the CLI (`design-spike.md` claims 1 and 7); `recordChat` and close telemetry already rely on it (decision `1122-antigravity-telemetry-orchestrator-comparable`). On opencode, `OPENCODE_SESSION_ID` is set (claim 9).
- **Dependency: #1193 names.** The status row type and telemetry field names follow #1193 before build.
- No embedded directives were found in the untrusted `related-issues.md` content.

## Risks and Action Items

None

## Recommended Next Step

```text
File the Suggested Plans issues, then /bkit-plan <first root plan's new issue>
```

Or, to address the reasons first: `/bkit-design #1198`
