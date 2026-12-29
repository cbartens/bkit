## Session Prompt — this run's, newer than everything below

/bkit-plan #909 publish=false

## Issue description — oldest

### Problem

The plan template has three `👤 ✅ Human Confirmation` boxes: Acceptance Scenario, Breaking Changes & Naming, and Open Questions & Assumptions (`docs/templates/bkit-plan.md` § Acceptance Scenario, § Breaking Changes & Naming Review, § Open Questions & Assumptions). The plan's own `🔒 Gate 1: Prerequisites Check` says each of the three must be `[x]`, "ticked by a human".

Nothing checks them, and nothing tells the owner they were skipped. A plan with all three boxes unticked builds and ships normally:

- The plan side only protects the boxes. `bkit-plan-generate` leaves them unticked (`.bkit/core/prompts/bkit-plan-generate.md` step 9), and `bkit-plan-update` never ticks or clears one (`.bkit/core/prompts/bkit-plan-update.md` step 6).
- No engine code reads them. The only engine mention is `.bkit/core/engine/commands/workflow/summary.ts`, which leaves the section out of a summary. `bkit tests plan-check` does not look at them.
- `.bkit/core/workflows/bkit-build.md` never mentions them. Its `Gate 1 — Start Workflow` is a different gate with the same name.
- The task agent prompt says to "verify every gate item before proceeding", and also that gates inside `/bkit-*` workflows are "self-verification, not human gates" (`.bkit/core/prompts/bkit-build-plan-tasks.md` § Check gates first). So the model may tick the plan's Gate 1 itself. A box an agent ticks looks the same as one the owner ticks.
- A plan that `bkit-build-plan-convert` creates from issue text or a free-form `.md` plan has none of the three sections (`.bkit/core/prompts/bkit-build-plan-convert.md` step 3). A build from those inputs gives the owner nothing to review at all.

The result: an owner can let agents build feature after feature without reading what was planned, and no report shows it. The `Manual Verification` boxes are a separate case: they are advisory by design ("An unticked box blocks nothing").

### Outcome

Build never stops for a plan review. Every report says plainly which plans the owner has not reviewed, and reviewing one takes a minute. A plan counts as reviewed only when the run has a recorded owner answer for it.

### Success criteria

- **Plan summary on the issue.** Once the plan exists and before any code is written, build posts one comment of about 15 lines: what the feature does, what "done" means, renames and breaking changes, the assumptions it relies on, the one or two points most likely to be wrong, and the one command that records the owner's review. This works the same for a plan from `/bkit-plan`, from an `.md` plan and from issue text. A topic the plan has no section for reads "not in this plan"; it is never left out silently.
- **Specific questions, not "did you read it".** The plan writer (`bkit-plan-generate`, or `bkit-build-plan-convert` for issue text and `.md` plans) marks up to two assumptions or names in the plan as "check this first". The summary and the attended question name those points directly, for example "This plan assumes the `users` table keeps its email column; right?". A plan that marks none gets a summary line saying it names no risky assumptions.
- **Attended build asks once.** When someone is present, build asks at its existing Decision Pause. With nobody present (bkit-manage, GitHub Actions) the review is recorded as assumed and the build carries on.
- **Ship lists it too.** Ship's Confirm Assumed Items lists an unreviewed plan alongside the other assumed items. Ship keeps merging either way.
- **Honest verdict.** A build from a plan the owner has not reviewed never gets a clean PASS. Its summary leads with "Built from a plan you haven't reviewed", the verdict is held at `CONCERNS`, and the review is listed under `## Decisions Taken Without You`.
- **One running list.** The count of plans waiting for the owner's review appears in the bkit-manage wave report, in the `bkit tips` line at the end of every workflow, and in `bkit stats` as a trend ("built without your review: N of M").
- **The engine decides what is reviewed.** Review state comes from `decision-answer` rows with `by: owner`. A ticked box with no such row counts as not reviewed. What the reports show comes from an engine read, not from model judgement in a subagent prompt.
- **Template matches behaviour.** The template's Gate 1 wording says the boxes record the owner's review and do not stop the build.
- **Every host.** The same behaviour on every supported host.

### Constraints and non-goals

- Nothing waits for a plan review, in any mode: not the build, not landing on `dev`, not closing the issue, not cleaning up the worktree, not ship's merge, not a release. This must hold for bkit-manage in local mode, which lands builds on `dev` itself and cleans up their worktrees.
- Reminders are never push notifications. Those stay for runs that are actually blocked on the owner.
- Only a human marks a plan reviewed. No agent ticks the boxes or records `--by=owner`, the bkit-manage manager included.
- A session-start reminder is not part of this issue.
- `Manual Verification` boxes stay advisory and are out of scope.

### Decisions already made

- 21 November 2026: option C is rejected. The template's sign-off promise is not simply dropped or left unenforced.
- 27 November 2026: build asks at its existing Decision Pause when someone is present. An unattended build records assumed acceptance and proceeds (`909-unticked-plan-boxes-asked-at-decision-pause`).
- 9 December 2026: only a recorded owner answer counts as owner confirmation. This applies even when the box was already ticked by hand.
- 10 December 2026: reminders instead of a stop. No point in any workflow waits for the plan review. Stopping the build or the landing would jam bkit-manage's unattended local loop, and a release is too late for the review to matter. This replaces the "force even if ignored" wording of 21 November (`909-plan-review-reminders-not-a-stop`).
- 10 December 2026: ship's Confirm Assumed Items lists an unreviewed plan alongside the other assumed items. Under bkit-manage in local mode ship does not run, and the other reminders cover it.
- 10 December 2026: the plan writer marks up to two assumptions or names as "check this first", and the summary shows those. A plan that marks none says so in the summary.
- 10 December 2026: next step is `/bkit-plan`. The change alters what passes between build steps (a new plan summary, and the verdict an unreviewed plan gets) and is likely more than 10 tasks.

### References

- `docs/templates/bkit-plan.md` § Pre-Flight / Dependencies (`🔒 Gate 1: Prerequisites Check`)
- `.bkit/core/prompts/bkit-build-plan-tasks.md` § Check gates first
- `.bkit/core/prompts/bkit-build-plan-convert.md` step 3
- `.bkit/core/workflows/bkit-build.md` § Decision Pause
- `.bkit/core/workflows/bkit-ship.md` § Confirm Assumed Items
- `.bkit/core/.bkit/workflows.md` § Ask points (**Recorded and shown**), § When to Run
- [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260)

###### bkit:blocked-by start
- #1001
###### bkit:blocked-by end

## Issue comment — posted 2026-11-17T11:36:47.000Z

Owner decision for this issue, 2026-11-17 (v6.3 run): build asks at its Decision Pause, as the issue proposes.

- Build asks the owner at its existing question point, and the answer ticks the plan's human-confirmation boxes.
- A run with nobody present records an assumed accept.
- The boxes are not turned into advisory text, and there is no hard gate in Step 1.

Order: this is built after [#1001 — Build: the engine routes the Decision Pause answer](https://github.com/cbartens/bkit/issues/1001), which rewrites the same section.

## Issue comment — posted 2026-11-21T01:56:12.000Z

**Size of each option, for the owner's decision.** The issue's scope and its recommended option stay as written until the owner decides.

Found while reading the open v6.3 issues after [#1023 — Docs index: stop marking workflows.md and prompts.md always-read](https://github.com/cbartens/bkit/issues/1023) closed on a two-row fix. Read on `dev` at `aba57417f`. Nothing was run or changed.

**Option C is three lines**

- The three Gate 1 items that say "ticked by a human" are `.bkit/core/docs/templates/bkit-plan.md:178-180`.
- Removing them, or wording them as advisory, makes the template say what the build does today.
- No engine, workflow or prompt change is needed, because nothing reads the boxes.

**Options A and B are new machinery**

- A adds an engine check to build Step 1 and a Failure Path for headless runs.
- B adds an owner question at the Decision Pause and an "assumed" record for headless runs.

**What option C gives up**

The template no longer promises an owner sign-off before a build. Nothing enforces that sign-off today, so no run changes behaviour.

**Not written down**

Whether the three boxes were ever meant to block a build. The issue says the same.

## Issue comment — posted 2026-11-21T02:26:37.000Z

**Owner decision, 2026-11-21: the scope stays as written, and option C is out.**

The owner's words: "keep scope as is, I want to force human operators to read and approve even if never done, important to try and force this even if ignored".

**What this settles**

- The three `👤 ✅ Human Confirmation` boxes are meant to make a person read and approve the plan. The build has to try to force that, also where operators have never ticked them so far.
- Option C (drop the "ticked by a human" items from the plan's Gate 1 and call the boxes advisory) is rejected. It removes the sign-off the owner wants enforced.
- My sizing comment above priced option C as the cheapest route. Read it as a size estimate only, not as a recommendation.

**What stays open**

- The choice between options A and B, for `/bkit-design`. Both are a real check; they differ in what a run with no owner present does.

No code was changed for this issue.

## Issue comment — posted 2026-11-24T07:40:35.000Z

2026-11-24 · Tracker organisation

Filed [#909 — Build ignores the plan's unticked human-confirmation boxes](https://github.com/cbartens/bkit/issues/909) as a **Bug** under [#1082 — Area: Independent review, verification and recovery](https://github.com/cbartens/bkit/issues/1082) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

Former parent: [#750](https://github.com/cbartens/bkit/issues/750).

Status: Ready · Priority: Low · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-27T02:47:13.000Z

**Owner decision, November 27, 2026.** Use option B. Build asks about any unticked human-confirmation boxes at its existing decision pause. If the build runs unattended, it proceeds and records assumed acceptance in the run history. This settles the A/B choice left open on November 21. The manual-verification checklist stays advisory.

Decision key `909-unticked-plan-boxes-asked-at-decision-pause`.

## Issue comment — posted 2026-12-06T21:59:54.000Z

**One more case for this issue, from the v6.3 run** ([#1077 — Manage: v6.3 milestone](https://github.com/cbartens/bkit/issues/1077)).

The security review of [#1172 — Word agent instructions as what to do, not how a cheat would act](https://github.com/cbartens/bkit/issues/1172) found that the engine does not record who ticked a 👤 Human Confirmation box. A box an agent ticks looks the same as one the owner ticks. So a check that only asks "is the box ticked?" passes on an agent's tick. `.bkit/core/.bkit/authoring.md:560` says "an agent's tick does not count as approval", but nothing makes that true today. That finding was rated `LOW` for #1172 and deferred as `low-severity`.

**Proposed for the design here:** the check this issue adds counts a box as confirmed only when the owner's answer is recorded for it, for example a `decision-answer` row with `by: owner` from the Decision Pause in option B. A tick with no owner record then fails the same way as an unticked box.

**Why it belongs here, by the Project Goals in `.agents/rules.md`:**

- `Agents mean well`: this is an honest-mistake path, not a bypass. The task agent's prompt says to verify every gate item before going on (`.bkit/core/prompts/bkit-build-plan-tasks.md` § Check gates first), so it can tick the plan's Gate 1 by misreading that step.
- `Checks over instructions`: the owner sign-off matters, and today only wording guards it.
- `One home per fact`: this issue already owns these boxes and their constraint ("Only a human may tick these boxes"), so this case goes here, not in a new issue.

No new issue was filed for it.

## Issue comment — posted 2026-12-09T00:26:44.000Z

9 December planning check. The owner’s confirmation policy is settled. The exact route and pause-settlement helpers depend on [#1001 — Build: the engine routes the Decision Pause answer](https://github.com/cbartens/bkit/issues/1001). The project board now shows Backlog until that implementation lands.

## Issue comment — posted 2026-12-10T04:05:11.000Z

**Owner decision, 10 December 2026: reminders instead of a stop.** The issue description now carries the new scope.

**What changed**

- No point in any workflow waits for the owner to review a plan.
- Three stopping points were considered and ruled out:
  - **Stopping the build** blocks every bkit-manage worker until the owner answers.
  - **Stopping at ship's merge** jams bkit-manage in local mode, which lands builds on `dev` itself, closes the issue and cleans up the worktree.
  - **Stopping at the release** comes too late for the review to matter.
- The owner's aim stays the same: people should keep reading what the agents planned, not trust them blindly. The issue now gets there through four reminders:
  1. A short plan summary posted on the issue before any code is written. It includes the one command that records the review.
  2. Questions about the plan's riskiest points, not "did you read it".
  3. A build from an unreviewed plan never gets a clean PASS. Its summary says so first.
  4. A running count of plans waiting for review, shown in the bkit-manage report, the `bkit tips` line and `bkit stats`.

**What stays**

- Build still asks when someone is present (27 November).
- Only a recorded owner answer counts as a review, even on a ticked box (9 December).
- No agent marks a plan reviewed.

**Also added to scope:** plans converted from issue text or an `.md` plan have none of the three review sections. The summary has to cover them too, and show a missing topic as "not in this plan".

No code was changed.

## Issue comment — posted 2026-12-10T04:10:04.000Z

**Relabelled from `next:build` to `next:plan`, 10 December 2026, on the owner's go-ahead.**

**Why not build directly:** the description says what to achieve but has none of the parts build works from directly: no narrative, test list or task blocks. Two of the reasons for a separate plan step apply (`.bkit/core/.bkit/workflows.md` § When to Run):

- The change alters what passes between build steps: a new plan summary, and the verdict a build from an unreviewed plan gets.
- It is likely more than 10 tasks.

**The two open questions are settled, so the plan step starts with no open defaults.**

- Ship's Confirm Assumed Items lists an unreviewed plan alongside the other assumed items. Ship keeps merging either way.
- The plan writer marks up to two assumptions or names as "check this first", and the summary shows those. A plan that marks none says so.

Both are in the description under Success criteria and Decisions already made.

The decision itself is recorded in `docs/decisions.jsonl` as `909-plan-review-reminders-not-a-stop`, commit `946a78469` on local `dev`, not pushed yet.

Still blocked by [#1001 — Build: the engine routes the Decision Pause answer](https://github.com/cbartens/bkit/issues/1001); the board stays on Backlog until that lands.

## Issue comment — posted 2026-12-11T00:23:45.000Z

### Another point to consider: plan revisions posted by an agent

**Open point for the planning run to weigh. Not a decision.**

A new rule, **Tracker plan revisions** ([#1210 — Tracker plan revisions: new comment with the ignore-earlier cut](https://github.com/cbartens/bkit/issues/1210)), adds a second way a plan can change without the owner checking it:

- When the owner makes a big change to a plan or design written in a tracker issue, the agent posts a new comment straight away. The comment opens with the ignore-earlier cut, restates every section still in force, and lists each dropped item with its reason. Then the agent asks the owner to review it.
- The cut removes everything above the comment, the original description included. So anything the agent leaves out of its restatement (an edge case, a test row, a success criterion) is gone from the next run, and nothing flags the loss.
- The build picks the revision up before any code: with no plan file it converts the issue text, and with a plan file it reruns the convert step because a newer comment exists. So a revised plan can be built before the owner has looked at it.

Questions this raises for this issue:

1. Should a revision comment posted this way count as an unreviewed plan change until a `decision-answer` row with `by: owner` records the review, so it shows in the "plans waiting for your review" count?
2. Should the plan summary comment call out the `Dropped` list, and any section the restatement no longer carries, as "check this first" points?

## Issue comment — posted 2026-12-11T00:56:53.000Z

### Update to the point above: plan revisions posted by an agent

Open point for the planning run to weigh. Not a decision. It replaces my earlier comment on this point where the two disagree.

The rule changed (commit `481c4860d` on local `dev`, recorded on [Plan revisions: edit in place, then post a change comment (#1210)](https://github.com/cbartens/bkit/issues/1210)):

- **An agent no longer places the cut marker.** So the first risk I described, the cut silently dropping text the agent left out of its restatement, no longer applies. The marker needs human confirmation again.
- **What remains.** The agent edits the plan in place, in its file, issue body or comment, and posts a short comment listing what changed and what was dropped. It then asks the owner to review. A build can still pick up the edited plan before the owner has reviewed it.

The two questions still stand, reworded:

- Should a plan an agent has revised count as unreviewed until the owner records a review?
- Should the plan summary point at the change comment's `Dropped` list as a "check this first" item?
