## Owner answers

### Q1

**Open (spike, unsettled): Does the Cursor IDE chat behave like the Cursor CLI?** The spike tested only the Cursor CLI, because the IDE chat needs a person at the Cursor window. On the CLI, no local file held the chat's size, and a follow-up `/summarize` from a `stop` hook reached the model as plain text. Even if the IDE ran that follow-up as a real command, a hook could act only after the agent loop that crossed the window ends, and the hook's token numbers are per-loop sums, not the chat's size (`design-spike.md` claims 5 and 6).
- A) Ship Cursor as a documented limitation, and add the IDE probe to #690's recheck list — no code and no hook; Cursor IDE chats run to Cursor's own threshold.
- B) Run the IDE probe before the build, and add an after-the-loop driver if the IDE runs the follow-up as a command and some hook input carries the chat's true size — meets the owner's 9 December wish in the IDE only, at the cost of a new hook. The driver would splice the shared once-state part `.bkit/core/hooks/session-rules-advisory.js` through `BKIT_PART` instead of new temp-state code, write its state before returning the follow-up and send nothing when that write fails, log one stderr line when it fires, carry a named and documented kill switch, and record Cursor's own follow-up limit.
- Recommended: A, because Grill Q2 already settles what bkit does when no supported route exists, and the spike found no hook input that carries the chat's size at the window, so B would still lack a trigger point.
- Default if unanswered: A.

Answer: ok

Decision: 1198-cursor-compaction-documented-limitation

### Q2

**Open (spike, unsettled): Does the Antigravity IDE (pre-2.0) expose the chat and its size the way the App does?** The spike could not open an IDE conversation without the GUI, and the App's and the IDE's conversations share one data folder, so the 25 matched conversations cannot tell them apart (`design-spike.md` claim 8). The engine keys on what the shell exports, so it recommends once if the IDE exports the conversation id and data folder, and does nothing otherwise; only the `providers.md` row is at stake.
- A) Ship with the IDE row marked "unverified: acts like the App when its shell exports `ANTIGRAVITY_CONVERSATION_ID`", and add the GUI probe to #690's recheck list — no wait; one doc row may be wrong until checked.
- B) Run the GUI probe (`spike/chat-probe.mjs` across two turns) before the build and record the measured row — a correct row from the start, but the build waits on a person at the IDE.
- Recommended: A, because the engine behaves correctly either way and fails open, so the only risk is a doc row (`design-spike.md` § Unsettled: risk low).
- Default if unanswered: A.

Answer: ok

Decision: none

### Q3

**Owner to confirm: leaving Antigravity subagents and swarm workers out.** Grill Q5 says to recommend "on every host where the context size is visible". A worker's transcript is readable on disk, but bkit does not know the worker's conversation id (that discovery belongs to #1046), workers never run step verbs, and only a user can run `/compact`. The design treats workers as a documented limitation.
- A) Documented limitation — no code; workers can still run long.
- B) Record-only: a hook in each worker notes the crossing and the engine copies it into the status log and comment — the owner sees which workers ran long, but cannot act on a running worker, and it adds a hook path.
- C) Discover child conversations from the orchestrator (#1046) and report their sizes at each step — the fullest picture, plan-sized work.
- Recommended: A, because a recommendation no one can act on adds cost and no saving (Decision order step 1, correctness; Grill Q1).
- Default if unanswered: A.

Answer: ok

Decision: 1198-antigravity-workers-compaction-out-of-scope

### Q4

**Open: Should bkit also check the size in the middle of a step?** The check sees a chat only at `steps finish`. A long step can carry the chat from below the window to ~512k before the next check.
- A) `steps finish` only now; the close-time counts measure how often a crossing goes unadvised, and `bkit stats` flags the mid-step question for a decision when more than one in five crossing chats went unadvised across the last 20 runs on `recommend-once` hosts — fewest moving parts, may be late inside long steps.
- B) Add an Antigravity hook check now — catches the crossing within the step, but each first crossing holds one tool call (one extra full-context request, about 300k tokens) and adds a second parser and temp state.
- Recommended: A. No Decision order step decides (step 7): step 5 splits (B is faster, A is cheaper to run and maintain) and goal **Fewer tokens** needs the measurement to pick a side.
- Default if unanswered: A.

Answer: ok

Decision: 1198-compaction-advice-at-steps-finish-only

### Q5

**Open: Should a compacted chat get a second recommendation in the same run?** If the owner compacts and the chat regrows past the window, the strict "once per chat per run" rule stays silent.
- A) Once per chat per run — matches Grill Q5's "once"; needs no extra state.
- B) Re-arm after a later measurement reads below the window — covers very long runs; needs the check to remember the last below-window reading, which is new state.
- Recommended: A, by Decision order step 2 (Grill Q5).
- Default if unanswered: A.

Answer: ok

Decision: 1198-compaction-advice-once-per-chat-per-run

### Q6

**Open: Should the setup tip also fire when the consumer's own setting differs from `bkit.autoCompactWindow`?** Today the `compaction-window` tip fires only when the Claude or Codex setting is missing.
- A) Missing only — no change; a consumer's settings can silently differ from the one number.
- B) Missing or different — the tip points at the mismatch and names both values; still a tip, so decision `549-compaction-threshold-is-a-tip-not-shipped` holds. It may nag a consumer who chose a different main-session value on purpose, who can silence it through `bkit.advisories.ignore`.
- Recommended: B, by Decision order step 6, goal **One home per fact**: the owner's outcome is one number for every host.
- Default if unanswered: B.

Answer: ok

Decision: 1198-compaction-tip-flags-mismatch

### Q7

**Owner to confirm: the two repo-only release agents.** `.claude/agents/utility-new-release.md` and `.claude/agents/utility-pre-release-check.md` are hand-authored and outside the render path.
- A) Keep the literal and add a test that it equals the configured value — no new render path.
- B) Drop the line — those agents run to the main window.
- C) Bring them into the render path — no literal at all, but a new render path for repo-only files.
- Recommended: A, by Decision order step 2 (decision `668-subagent-autocompact-window-300k` keeps them carrying the window).
- Default if unanswered: A.

Answer: do nothing, not part of bkit, not part of scope

Decision: 1198-release-agents-out-of-scope

