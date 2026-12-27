## Grill decisions — the owner's answers in this run, the newest text

Settled = the human's answer; the design follows it and flags any departure for the human to confirm. Assumed = unconfirmed default; override only with a stated reason. Open = unknown; the design states how it resolves each.

### Settled

- Q1 Smallest version (counting): A) Small bkit command — the manager runs a bkit command that reads the compaction count for its own chat from the host's saved chat files. Not a prompt-only count.
- Q2 Warn or also stop: A) Warn, then stand down — a first limit warns the owner; at a second limit the manager starts nothing new, stops the whole run at a safe point (Q14), has the handover written and ends its turn. The part of the option that kept running workers going is replaced by Q14.
- Q3 One stand-down procedure: A) One shared procedure and one handover layout for every stop, **narrowed by Q13 and Q14** — #1366 owns both, outside the `manage` prompts, and there is only one form: stop the whole run. This issue adds the compaction limit as one more reason to stop.
- Q4 Build order: A) After #1073 — build once #1073 (Prepare and install /bkit-manage across all five hosts) has landed, so the rules are written once in the single workflow source, not in the five hand-kept `manage` files it deletes.
- Q5 Limits: B) Warn at 10, stop at 15 — plain counts, and the default values of the settings in Q12. This confirms the owner's decision of 21 December 2026; the question overlooked it and offered a rescaled 7 and 11, which that decision had already ruled out (no scaling formula). The owner's other decisions of 21 December 2026 on the warning text were not asked about here and still stand: the warning says the limits were measured at a 300000-token compaction window, names this repo's configured window (`bkit.providers.autoCompactWindow`, now 400000) and says whether to hand over sooner or later. A design that wants another reference window puts it to the owner as an open question.
- Q6 Workers on hosts where they belong to the manager's chat: **replaced by Q14.** Every host now behaves the same: workers are closed at a handover.
- Q7 Where the handover goes: A) Private file + short comment — the full handover is a numbered file in the run folder; the parent issue gets a short comment with the reason for stopping, links to open questions and the restart line. This is newer than #1366, whose plan writes `handover.md` and posts it in full on the parent, so the design states what changes there.
- Q8 Who writes the handover: **replaced by Q13.** The owner first picked "manager writes, helper checks", without being told about #1366. What stays is the reason: two parties cover the handover, so that a chat summarised many times is not trusted alone.
- Q9 Alert for the warning: A) Chat message + one alert — one notification through the manager's existing alert route at the warning, with no repeats. The stand-down follows the existing alert rule for a run that waits on the owner.
- Q10 Overruling the stop: A) Carry on, with a new limit — when the owner says to carry on in the same chat, the manager continues, raises the stop limit by 5 (to 20) unless the owner names another number, and records the decision in its notes.
- Q12 Configuration (the owner's own words, in chat, 27 December 2026: "how about we use config similar to what we have for other items in package.json as in warn only or warn and stop and what compact counts are warn and stop?"): the mode (warn only, or warn and stop) and the two counts are settings in `package.json`, shaped like the existing `bkit.workflows.<workflow>` blocks with a `comments` line. Defaults: warn and stop, 10 and 15. The design picks the key names.
- Q13 Dedicated handover prompt (the owner's own words, in chat, 27 December 2026: "Also there is issue to create dedicated manager handover prompt so we should incorporate that no?"): yes. This issue uses the `bkit-utility-manage-handover` prompt of #1366 (Write the manager's handover with its own utility prompt, `next:build`) and defines no second handover writer or section list. The fresh helper gathers the facts, checks them against Git and writes the file; the manager supplies what only its chat knows, and checks the file before it stops. The owner then confirmed how (own words, in chat, 27 December 2026: "keep 1366 separate and build it first"): #1366 stays its own issue and is built before this one.
- Q14 A handover stops everything (the owner's own words, in chat, 27 December 2026, answering whether to change #1366 so that workers keep running: "No when a handover is written we shut down all workers and archive them so a new start can happen cleanly on any host given / clear etc is only supported on Claude so handover means stop all and we start again fresh"): at every handover, the compaction limit included, the manager stops every worker at a safe point, archives or closes them all, and a fresh manager chat starts new workers on whichever host the owner picks. This replaces the owner's decisions of 21 December 2026 to keep worker chats running through a handover, to hand over with `/clear` on Claude desktop, and to replace only the manager's conversation. No keep-the-workers form, worker takeover, per-host handover method or `/clear` step is part of this design. #1366 is not changed for this, because it already closes every worker and removes the `active` file.

### Assumed, not confirmed

- Q11 Draft acceptance scenario: the design assumes A) Yes, the draft becomes the design's starting point (the owner skipped this question, which is not an acceptance) — step 2: the draft follows the owner's answers to Q1-Q10, Q12-Q14 and the decisions of 21 December 2026 that still stand.

### Open

- Q15 Where the handover is posted: Q7 (private file in the run folder, short comment on the parent) and #1366 as written (the whole handover posted on the parent) disagree. The owner's answer in Q14 settled what happens to the workers and did not mention the posting. The design follows Q7, states the smallest change that gives it, and lists the choice as an open question for the owner. It does not assume that #1366's text changes.

### Draft Acceptance Scenario

> **DRAFT only:** not reviewed by a human; built from the issue and the defaults. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.

#### Narrative

The owner leaves a managed run working for days. When the manager's chat has been summarised so often that it may start skipping rules, it tells the owner. If it goes on too long, it stops the whole run at a safe point, workers included. The owner pastes one line into a new chat, on any host, and a fresh manager carries on with the same work, without asking the owner anything twice.

#### Success Criteria

1. After the 10th compaction the owner gets one message in the manager chat, plus one alert, that names the count and asks for a fresh manager.
2. After the 15th, the manager starts nothing new, gets a checked handover from the dedicated handover prompt and ends its turn with the exact line to restart with. In warn-only mode it repeats no stop and carries on.
3. The fresh manager resumes from the handover. It asks no question the owner already answered, and skips or repeats no workflow step.
4. At a handover every worker finishes and commits its current step and is closed and archived. The fresh manager, on the same host or another one, starts new workers that resume from the branches.
5. The mode and both counts are settings in `package.json`. Every stop (compaction limit, quota, a long wait on the owner, or the owner's own "stop") uses the same handover prompt and layout, and every host states how it counts, or what it does instead.

#### Key Edge Cases

- The limit is reached while the manager is landing or pushing: it finishes that first.
- A worker is waiting on a question when the run stops: the question is saved in the handover before the worker is closed, and the fresh manager asks or answers it once.
- The count cannot be read: the manager says so and falls back to counting in its notes. It never treats "unreadable" as zero.
- A fresh manager chat starts: its count starts at zero.
- The manager finds a gap or mistake in the helper's handover: it is corrected before the manager stops.
- The settings are missing or make no sense (stop at or below warn): the defaults or a clear error apply, never a silent "no limit".
- The owner tells the manager to carry on past the stop: it continues, with the stop limit raised by 5 unless the owner names another number.

#### Process Sketch

- WHEN the manager recovers from a compaction → THEN it reads its count from bkit.
- WHEN the count reaches the warn setting (10) → THEN the owner is warned once and the run carries on.
- WHEN the count reaches the stop setting (15) and the mode is warn and stop → THEN no new work starts, any landing or push in progress finishes, and each worker is stopped at a safe point, closed and archived.
- WHEN the manager is at a safe point → THEN the handover prompt runs in a fresh helper and writes the file, the manager checks it, and a short comment goes on the parent issue.
- WHEN the owner opens a new chat on any host and pastes the restart line → THEN the fresh manager reads the handover, starts new workers from the branches and carries on.
- WHEN the owner says "stop" → THEN the same stop steps and handover prompt run.
