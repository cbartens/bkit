## Session Prompt — this run's, newer than everything below

/bkit-build #909 publish=false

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

## Issue comment — posted 2026-12-14T11:44:20.000Z

Plan landed on local `dev` as `54548ec49` (`docs/plans/202612/909-build-ignores-plan-plan.md`; 2 groups / 8 tasks / 29 `TEST FIRST` tests; `bkit tests plan-check` 0 problems). 3 open questions (Q1–Q3, all recommended Option A) + 3 standard `👤 ✅ Human Confirmation` boxes remain for owner confirmation before `/bkit-build #909`.

## Issue comment — posted 2026-12-14T21:47:14.000Z

2026-12-15 · Owner confirmed Q1=A, Q2=A, Q3=A (recorded in `docs/decisions.jsonl` as `909-plan-review-q1-q3-defaults-confirmed`) and ticked all three `👤 ✅ Human Confirmation` boxes in `docs/plans/202612/909-build-ignores-plan-plan.md`. Ready for `/bkit-build #909`.

## Plan — docs/plans/202612/909-build-ignores-plan-plan.md — last committed 2026-12-14T21:47:07.000Z

<!-- bkit:anchor
baseSha: f3baf962dd2f3dccfc9e338aa8836f9290817380
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Build Plan Review Reminders Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

The plan template defines three `👤 ✅ Human Confirmation` boxes (`Acceptance Scenario`, `Breaking Changes & Naming Review`, and `Open Questions & Assumptions`) and states in `🔒 Gate 1: Prerequisites Check` that a human must tick all three. Today no engine code checks them, `.bkit/core/workflows/bkit-build.md` never inspects them, and converted plans from issue text or free-form `.md` plans omit those sections altogether. As a result, features build and ship without the owner knowing a plan was never reviewed, and a box ticked by an agent or by hand with no recorded owner answer looks identical to an owner review.

Owner decisions `909-unticked-plan-boxes-asked-at-decision-pause` (27 November 2026) and `909-plan-review-reminders-not-a-stop` (10 December 2026) settle the approach: never block any workflow or unattended loop on a plan review, and instead surface non-invasive, engine-verified reminders across build, ship, `bkit tips`, `bkit stats`, and the upcoming `bkit-manage` wave report. Note that `.bkit/core/prompts/bkit-build-plan-tasks.md:31, 41` already forbids build task agents from editing the plan file or ticking plan confirmation boxes, so no edit is needed there. Setting `build.plan` to default `{ ask: true, max: 1 }` is an explicit carve-out from owner decision `1136-non-grill-ask-defaults-false` (which defaults the seven existing non-grill ask points to `ask: false` while keeping `design.grill` at `ask: true`), driven by the `#909` owner decisions requiring attended builds to ask once; `Q3` below asks the owner to confirm this default.

**Related Issues:**

- `#260 — Feature: Coordinate milestone workstreams with /bkit-manage (open) — https://github.com/cbartens/bkit/issues/260`
- `#1001 — Build: the engine routes the Decision Pause answer (closed) — https://github.com/cbartens/bkit/issues/1001`
- `#1082 — Area: Independent review, verification and recovery (open) — https://github.com/cbartens/bkit/issues/1082`
- `#1172 — Word agent instructions as what to do, not how a cheat would act (closed) — https://github.com/cbartens/bkit/issues/1172`
- `#1210 — Plan revisions: edit in place, then post a change comment (closed) — https://github.com/cbartens/bkit/issues/1210`

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

Build never stops for a plan review. Every report says plainly which plans the owner has not reviewed, reviewing one takes a minute, and a plan counts as reviewed only when the run has a recorded owner answer for it.

### Success Criteria

1. **Plan summary with specific review points on the issue:** Once the plan exists and before any code is written, build posts one comment of about 15 lines stating what the feature does, what "done" means, renames and breaking changes, assumptions, up to two `[check this first]` points marked by the plan writer (or an explicit line that none are marked), `"not in this plan"` for any missing section (including converted issue-text or `.md` plans), and the one command that records the owner's review.
2. **Non-blocking attended and unattended review flow:** Attended build asks once at its existing Decision Pause, naming the `[check this first]` points directly; unattended runs (`bkit-manage`, GitHub Actions, `ask: false`) record `Accept (assumed)` and continue without waiting; ship's Confirm Assumed Items lists an unreviewed plan alongside other assumed items and merges either way.
3. **Engine-verified review state and honest build verdict:** Review state comes solely from `decision-answer` rows with `by: owner` (a ticked `[x]` box without such a row counts as unreviewed); a build from an unreviewed plan never gets a clean `PASS` — `build-summary.md` leads with `"Built from a plan you haven't reviewed"`, holds verdict at `CONCERNS`, and lists the unreviewed plan under `## Decisions Taken Without You`.
4. **One running count across reports:** The engine exposes the count of plans waiting for the owner's review to `bkit tips` at every workflow close, to `bkit stats` as a trend (`"built without your review: N of M"`), and to a machine-readable CLI command (`bkit plans unreviewed`) for the `bkit-manage` wave report, with zero push notifications.
5. **Template and cross-host parity:** The plan template's Gate 1 wording states that the boxes record the owner's review and do not stop the build, and the rendered workflows, prompts, and CLI behave identically on all five supported hosts (Claude Code, Cursor, Codex, Antigravity, OpenCode).

### Process Sketch

- **WHEN** build finishes Step 4 (`Plan Convert`, after `steps finish --step=build-plan-convert`) with a plan on disk **→ THEN** when the plan has no recorded owner review, build first creates the `PLAN_REVIEW` Decision Pause file (`build-decision-{RUN}-{DECISION}.md`) and records its `decision-counts` row, then `bkit plans summary` composes an unstamped ~15-line plan summary comment (with `"not in this plan"` for missing sections, up to two `[check this first]` items, and the one-line review command naming that exact decision file) and build posts it on the issue via `bkit issues comment --post --purpose=attention` before any code is written.
- **WHEN** the plan has no recorded `decision-answer` row with `by: owner` and an owner is present in a live session **→ THEN** build asks once at its existing Decision Pause (`From: plan`, `point: build.plan`), naming the `[check this first]` points directly, and continues on `Accept`.
- **WHEN** the plan has no recorded `decision-answer` row with `by: owner` and nobody is present (headless or `ask: false`) **→ THEN** `bkit decisions apply --by=headless` records `Accept (assumed)` and build continues immediately without stopping.
- **IF** a plan's confirmation boxes are ticked `[x]` by hand or by an agent with no `decision-answer` row carrying `by: owner` **→ THEN** the engine treats the plan as unreviewed, holds `build-summary.md` at `CONCERNS` leading with `"Built from a plan you haven't reviewed"`, and lists it under `## Decisions Taken Without You`.
- **WHEN** the owner runs the one-line review command from the issue comment (or confirms the item at ship's Confirm Assumed Items) **→ THEN** the engine appends a `decision-answer` row with `by: owner`, clearing the plan from `bkit decisions pending`, `bkit plans unreviewed`, and `bkit tips`.
- **WHEN** any workflow closes or `bkit stats` runs **→ THEN** `bkit tips` displays the count of plans waiting for the owner's review (omitted when 0) and `bkit stats` prints the `"built without your review: N of M"` trend from build outcome rows.

### Concrete Example

**Setup:** An owner triggers an unattended `/bkit-build #909` run (for example under GitHub Actions or `bkit-manage`) on a plan whose three human-confirmation boxes are unticked and whose `Open Questions & Assumptions` marks one assumption with `[check this first]`.

**Steps:**

1. Build finishes Step 4 (`steps finish --step=build-plan-convert`) and sees the plan has no owner review → System derives `{DECISION}` (`bkit counters max --point=build.plan`), writes `docs/plans/202612/logs/909-build-ignores-plan/build-decision-1-1.md` (`From: plan`, `Question: PLAN_REVIEW`) and records `decision-counts`, then runs `bkit plans summary --decision-file="docs/plans/202612/logs/909-build-ignores-plan/build-decision-1-1.md"` to prepare an unstamped ~15-line summary listing the narrative, success criteria, breaking changes, assumptions, the `[check this first]` assumption, and the one command `bkit decisions apply --by=owner --file="docs/plans/202612/logs/909-build-ignores-plan/build-decision-1-1.md" --answer=Q1=A`, and posts it to issue `#909` via `bkit issues comment --post --purpose=attention`.
2. Build resolves the `PLAN_REVIEW` Decision Pause (`From: plan`, `point: build.plan`) in headless mode → System records `Accept (assumed)` (`by: "headless"`, `assumed: true`) in `status.jsonl` and proceeds to Step 5 and Step 7 without waiting.
3. Build finishes all tasks with all tests green and runs `bkit workflows summary` → System writes `build-summary.md` with `Verdict: CONCERNS`, leading with `"Built from a plan you haven't reviewed"`, and lists the assumed plan review under `## Decisions Taken Without You`.
4. Build closes and appends its outcome row with `build.planReviewed: false` → `bkit tips` at workflow close shows `1 plan waiting for your review` and `bkit stats` updates `"built without your review: 1 of 1"`.
5. Owner reads the 15-line issue comment and runs the printed `bkit decisions apply --by=owner ... --answer=Q1=A` command (or confirms it during `/bkit-ship` Confirm Assumed Items) → System appends a `decision-answer` row with `by: "owner"`, removing the plan from `bkit decisions pending`, `bkit plans unreviewed`, and `bkit tips`.

**Outcome:** No workflow stopped or waited for the review; every report surfaced the unreviewed plan accurately from engine state; one command recorded the owner's review and cleared the pending count.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Plan converted from issue text or free-form `.md` plan lacks `Breaking Changes & Naming Review` or `Open Questions & Assumptions` | `bkit plans summary` includes every required topic and prints `"not in this plan"` for each missing section; never omits a topic silently. |
| Plan marks zero `[check this first]` items | Summary prints `"Check this first: this plan names no risky assumptions."` and the Decision Pause question names the plan's narrative/outcome without fabricating risk points. |
| Plan marks more than two `[check this first]` items | `bkit plans summary` caps output at the first two marked items so the summary stays concise (~15 lines). |
| Plan has all three `👤 ✅ Human Confirmation` boxes ticked `[x]` by hand or by an agent, with no `decision-answer` row carrying `by: owner` | Engine treats the plan as unreviewed (`hasOwnerPlanReview` returns `false`), holds build verdict at `CONCERNS`, and counts it in `bkit plans unreviewed` and `bkit tips`. |
| Owner runs the printed `bkit decisions apply --by=owner ... --answer=Q1=A` command after a headless build already recorded `Accept (assumed)` | The newer `by: owner` row wins the fold in `decisionItems`, clearing `assumed` so `hasOwnerPlanReview` returns `true`, `bkit decisions pending` drops it, and `bkit tips` decrements the count. |
| Issue-less build (`ISSUE_ID` empty) | Build skips posting the issue comment (per `No issue` contract) and still runs the `PLAN_REVIEW` Decision Pause, honest `CONCERNS` verdict, `bkit tips`, and `bkit stats`. |
| Build resumes after a `From: plan` Decision Pause is settled | `bkit decisions route` resolves `From: plan` to Step 5 (`build-plan-current`), so resume never loops back to the plan review pause. |
| Ship runs in headless mode with an unreviewed plan | `bkit decisions pending` lists the unreviewed plan; headless ship defers unconfirmed items as `needs-decision` and merges anyway without blocking. |
| Zero plans are waiting for review | `bkit tips` omits the plan-review reminder line completely; `bkit plans unreviewed` prints `count: 0` and an empty `plans` list. |
| Existing `status.jsonl` beside a decision file is malformed | `bkit plans unreviewed` and `hasOwnerPlanReview` handle malformed lines cleanly without crashing `bkit tips` (tips remain advisory and exit 0). |
| Legacy build outcome rows in `.bkit/stats.jsonl` lack `build.planReviewed` | `bkit stats` counts only build outcome rows that carry `build.planReviewed` in its `"built without your review: N of M"` denominator (or reports no recorded rows when `M = 0`). |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `extractPlanSummary` renders narrative, success criteria, breaking changes, assumptions, up to two `[check this first]` markers (capping >2, scanning full text), and the one-line review command within ~15 lines | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 1 |
| `extractPlanSummary` prints `"not in this plan"` for missing sections on converted plans and states when no risky assumptions are marked | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 1 |
| `pendingPlanReviews` counts built plans with a `From: plan` / `PLAN_REVIEW` pause lacking an owner `decision-answer` row across main checkout and active worktrees, ignores hand-ticked `[x]` boxes and pre-`#909` logs | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 1 |
| `bkit plans unreviewed` emits `count` and per-plan owner-runnable review commands in machine-readable output | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 1 |
| `pendingPlanReviews` tolerates malformed `status.jsonl` lines without throwing | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 1 |
| `hasOwnerPlanReview` returns `false` when plan checkboxes are `[x]` without a `by: owner` `decision-answer` row and tolerates malformed `status.jsonl` lines | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| `hasOwnerPlanReview` returns `true` when an owner `decision-answer` row (from build or ship) supersedes an earlier headless `Accept (assumed)` row | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| `buildSummary` holds build verdict at `CONCERNS` and leads with `"Built from a plan you haven't reviewed"` when no owner plan-review row exists (without duplicating generic `assumed` concern) | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 2 |
| `buildSummary` allows build verdict `PASS` when a real `From: plan` `build-decision` artifact has an owner `decision-answer` row | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 2 |
| `buildSummary` lists an unreviewed plan under `## Decisions Taken Without You` even when plan checkboxes are ticked `[x]` | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 2 |
| `bkit workflows summary` marks a build from an unreviewed plan as `CONCERNS` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `bkit workflows close` records `build.planReviewed: false` on build outcome rows when the plan review was assumed and `true` when owner-reviewed | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `validate` in `telemetry.ts` accepts boolean `build.planReviewed`, rejects non-boolean values, and accepts legacy rows omitting `planReviewed` | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 2 |
| `tipsText` prints the pending plan-review count outside the setup-tip cap alongside disk-prune notes when unreviewed plans exist and omits it when count is zero | Unit | `.bkit/core/engine/checks/tips/index.test.ts` | 3 |
| `tipsText` merges worktree and main-checkout pending plan reviews deduplicated by `(month, fid)`, handles `tipsBase(cwd) === null`, and tolerates malformed `status.jsonl` | Unit | `.bkit/core/engine/checks/tips/index.test.ts` | 3 |
| `computePlanReviewStats` counts builds with `build.planReviewed === false` out of total builds recording `planReviewed` and excludes legacy rows omitting `planReviewed` | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 3 |
| `renderStatsMarkdown` renders `"built without your review: N of M"` when `M > 0` and omits `### Plan review` when `M === 0` | Unit | `.bkit/core/engine/commands/stats.test.ts` | 3 |
| `ASK_POINTS` includes `build.plan` with default `ask: true` and `max: 1` | Unit | `.bkit/core/engine/shared/settings.test.ts` | 4 |
| `resolveDecisionTarget` maps build decision route `plan` to `build-plan-current` | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 4 |
| `bkit decisions route` accepts a settled `From: plan` pause and routes to Step 5 `build-plan-current` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| `bkit decisions pending --defer` defers an unconfirmed `From: plan` assumed accept as `needs-decision` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| Plan template Gate 1 wording states boxes record owner review and do not stop the build | Unit | `.bkit/core/engine/audits/templates/template-shape.test.ts` | 5 |
| `bkit-plan-generate.md`, `bkit-plan-update.md`, and `bkit-build-plan-convert.md` carry `[check this first]` marker guidance | Unit | `.bkit/core/engine/audits/templates/template-shape.test.ts` | 5 |
| `bkit-build.md` wires `plans summary` and `PLAN_REVIEW` Decision Pause matching `WORKFLOW_STEPS` and `DECISION_ROUTES` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| `bkit-ship.md` Confirm Assumed Items covers unreviewed plans alongside other assumed items | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| Real CLI `bkit plans summary` on a converted plan with missing sections emits `"not in this plan"` and the review command | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 7 |
| Real CLI headless `PLAN_REVIEW` pause records `Accept (assumed)`, appears in `bkit decisions pending` and `bkit tips`, and clears from both after `bkit decisions apply --by=owner` | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 7 |
| Real CLI `bkit workflows summary` holds at `CONCERNS` when plan checkboxes are hand-ticked without an owner `decision-answer` row | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 7 |
| Real CLI worktree build pending plan review surfaces in `bkit tips` and `bkit plans unreviewed` from main checkout and clears after owner `decisions apply --by=owner` | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 7 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2026-12-15)_

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**New CLI verbs, config keys, and telemetry fields (additive, non-breaking):**

- `bkit plans summary` and `bkit plans unreviewed` — new subcommands under the existing `bkit plans` noun (`.bkit/core/engine/commands/workflow/plans.ts`).
- `build.plan` — new ask-point key in `ASK_POINTS` / `bkit.workflows.build.plan` (default `{ ask: true, max: 1 }`) in `.bkit/core/engine/shared/settings.ts`. This is an explicit carve-out from owner decision `1136-non-grill-ask-defaults-false` (which defaults the seven existing non-grill ask points to `ask: false`), driven by `#909` owner decisions `909-unticked-plan-boxes-asked-at-decision-pause` and `909-plan-review-reminders-not-a-stop` (see `Q3`). Because `askBlocks()` in `.bkit/core/engine/install/modules/core.ts:655-663` seeds every `ASK_POINTS` entry into `package.json`, `bkit install` / `bkit upgrade` will seed `bkit.workflows.build.plan: { ask: true, maxAttempts: 1 }` on missing keys.
- `From: plan` / `Question: PLAN_REVIEW` — new Decision Pause header values accepted by `bkit decisions route` (`.bkit/core/engine/commands/workflow/decisions.ts` and `step-table.ts`).
- `OutcomePayload.build.planReviewed` — optional boolean field on `.bkit/stats.jsonl` build `outcome` rows (`.bkit/core/engine/ledgers/telemetry.ts`).
- `[check this first]` — inline marker written by plan generators/converters on up to two assumptions or naming entries in a plan.

**Behaviour change:**

- A build from an unreviewed plan no longer returns `Verdict: PASS` in `build-summary.md`; it now returns `Verdict: CONCERNS` leading with `"Built from a plan you haven't reviewed"`. Existing builds already on disk are unaffected unless `bkit workflows summary` is re-run on them.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above. _(Confirmed by owner on 2026-12-15)_

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** The milestone manager workflow (`bkit-manage`) is not yet implemented in the repository; only its design document exists (`docs/plans/202611/260-milestone-orchestrator-autonomous-design.md`). This plan exposes the pending plan-review count through a machine-readable CLI command (`bkit plans unreviewed`) and updates the `#260` design document so the wave report reads it when built → If `bkit-manage` already lives in an unmerged branch with a different expected CLI contract, the wave-report integration will need a follow-up adapter.
- **Assumption:** Running `bkit decisions apply --by=owner --file="<decision-file>" --answer=Q1=A` after a headless build already recorded `Accept (assumed)` supersedes the earlier assumed row in the status fold without needing a separate `--reason-file` → If any downstream reader checks only the first `decision-answer` row instead of the last-appended fold winner, an owner confirmation run from the issue comment would not clear the assumed state.
- **Assumption:** Editing `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-ship.md`, `.bkit/core/prompts/bkit-plan-generate.md`, `.bkit/core/prompts/bkit-plan-update.md`, and `.bkit/core/prompts/bkit-build-plan-convert.md` stays word-neutral against the exact-equality word-count ceiling enforced by `scripts/gate/bkit-text-ceiling.mjs check` and `agent-text-ceiling.test.ts` (`prompts: 84102`, `workflows: 56337`, which fails on both net growth and net shrinkage) → If edits change the net word count in either direction, the build must balance surrounding prose in the same category or request an owner-approved ceiling update.
- **Q1 — Agent-revised plans:** When an agent edits a plan in place and posts a change comment describing what changed, should that revision reset the plan back to unreviewed until the owner records a fresh review? → Owner resolves at Gate 1 (or accepts the default).
  - A) Keep the first owner review valid in this change, and handle revision-triggered re-review in a follow-up — keeps the engine simple because build itself edits the plan file (task ticks, challenge groups, takeover groups), at the cost of not automatically flagging a post-review edit.
  - B) Record a hash of the non-runbook plan sections on the owner's `decision-answer` row and mark the plan unreviewed whenever those sections change — catches post-review edits automatically, but adds a canonical section-hashing layer and extra edge cases across resumptions.
  - Recommended: A) Keep the first owner review valid in this change — step 5: fewest moving parts once built, avoiding brittle plan-diff invalidation while build mutates the same file.
  - **Owner decision (2026-12-15):** A — keep the first owner review valid in this change (`909-plan-review-q1-q3-defaults-confirmed`).
  - Default if unanswered: the plan assumes A
- **Q2 — Surfacing a revision comment's Dropped list:** When an agent posts a plan-revision change comment with a `Dropped` list, should the plan summary call out those dropped items as "check this first" points? → Owner resolves at Gate 1 (or accepts the default).
  - A) Have the plan converter (`bkit-build-plan-convert`) promote up to two items from a newer revision comment's `Dropped` list into `[check this first]` markers when it updates the plan — reuses the single marker mechanism across all plan sources with no comment-parsing code in the summary builder.
  - B) Have the engine's summary builder parse issue-comment JSON directly to extract `### Dropped` lists — works even if conversion did not run, but couples a pure plan reader to tracker comment formats.
  - Recommended: A) Have the plan converter promote `Dropped` items into `[check this first]` markers — step 5: reuses one marker contract with fewer moving parts.
  - **Owner decision (2026-12-15):** A — plan converter promotes `Dropped` items into `[check this first]` markers (`909-plan-review-q1-q3-defaults-confirmed`).
  - Default if unanswered: the plan assumes A
- **Q3 — Default ask setting for plan review (`build.plan`):** Earlier owner decision `1136-non-grill-ask-defaults-false` set all seven existing non-grill ask points to default to not asking (`ask: false`), while `#909` owner decisions (`909-unticked-plan-boxes-asked-at-decision-pause` and `909-plan-review-reminders-not-a-stop`) say attended builds ask the owner once about an unreviewed plan and unattended runs record assumed acceptance. Should new installs default `build.plan` to asking in attended sessions (`ask: true`) as an explicit carve-out alongside `design.grill`, or follow the `ask: false` default? → Owner resolves at Gate 1 (or accepts the default).
  - A) Default `build.plan` to `ask: true` (max 1) as an explicit carve-out from `1136-non-grill-ask-defaults-false` — matches `#909` Success Criterion #2 so attended builds ask the owner once about `[check this first]` points while headless/unattended runs still record `Accept (assumed)` without waiting; `bkit install` / `bkit upgrade` seeds `plan: { ask: true, maxAttempts: 1 }` under `bkit.workflows.build` in `package.json`.
  - B) Default `build.plan` to `ask: false` (max 1) following `1136-non-grill-ask-defaults-false` — keeps `design.grill` as the only `ask: true` default, but attended builds would silently record `Accept (assumed)` unless a consumer opts in via `package.json`.
  - Recommended: A) Default `build.plan` to `ask: true` (max 1) — step 2: follows the newer, more specific `#909` owner decisions (`909-unticked-plan-boxes-asked-at-decision-pause` and `909-plan-review-reminders-not-a-stop`) that require attended builds to ask once.
  - **Owner decision (2026-12-15):** A — default `build.plan` to `ask: true` (`max: 1`) carve-out (`909-plan-review-q1-q3-defaults-confirmed`).
  - Default if unanswered: the plan assumes A

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2026-12-15)_

---

## Alternative Approaches & Recommendations

1. **Smallest alternative — Option C (three-line template wording change):** Drop or weaken the three "ticked by a human" Gate 1 lines in `.bkit/core/docs/templates/bkit-plan.md` so the template matches current unenforced behaviour. Leaves out the plan summary comment, `[check this first]` questions, honest `CONCERNS` verdict, ship confirmation, and running count across `bkit tips`, `bkit stats`, and `bkit-manage`. Gives up the owner sign-off promise entirely. **Not taken** — rejected by the owner on 21 November 2026 and superseded by owner decision `909-plan-review-reminders-not-a-stop` (`Decision order` step 2).
2. **Hard stop before build, at ship merge, or at release:** Refuse to start build, merge at ship, or cut a release until the owner ticks/confirms the plan. **Not taken** — rejected by owner decision `909-plan-review-reminders-not-a-stop` (`Decision order` step 1 and step 2), because stopping build or ship jams unattended `bkit-manage` local loops and stopping at release is too late for the review to matter.
3. **Separate plan-review ledger file and bespoke confirmation CLI vs reusing `build-decision-*.md` and `status.jsonl` `decision-answer` rows:** A separate ledger and CLI would duplicate pause folding, owner-only guardrails, and Ship's Confirm Assumed Items integration. **Taken: reuse `build-decision-{RUN}-{N}.md` + `decision-answer` rows (`From: plan`, `point: build.plan`)** (`Decision order` step 5, reinforced by goals `One home per fact` and `Engine over agents`, recorded as `909-plan-review-uses-decision-pause-rows`).
4. **Future phase recommendation:** Once `#260` (`/bkit-manage`) lands, wire its wave report to consume `bkit plans unreviewed` (using bkit's structured output / global `--json` flag) directly, and revisit Q1 (`#1210` post-review plan revisions) if edited plans need automatic re-review invalidation (`Decision order` step 5).

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| A session-start reminder is not part of this issue. | `Exempt` — explicitly excluded by issue `#909` § Constraints and non-goals (`docs/deferrals.jsonl` key `909-session-start-plan-review-reminder`). | Future issue if workflow-close tips and stats prove insufficient. |
| `Manual Verification` boxes stay advisory and are out of scope. | `Exempt` — explicitly excluded by issue `#909` § Constraints and non-goals (`docs/deferrals.jsonl` key `909-manual-verification-boxes-advisory`). | Remains advisory by design in `docs/templates/bkit-plan.md` § Manual Verification. |
| Automatic re-review invalidation via section hashing when an agent edits a plan in place (`Q1` option B) and engine-side parsing of tracker revision-comment `### Dropped` lists (`Q2` option B). | `Exempt` — outside `#909`'s baseline scope unless the owner explicitly chooses option B at Gate 1 (`docs/deferrals.jsonl` key `909-post-review-plan-revision-hashing-and-comment-parsing`). | Dedicated follow-up issue if `#1210` in-place plan revisions require automatic re-review invalidation. |
| Live `/bkit-manage` wave-report implementation (owned by `#260`). | `Exempt` — hard-blocked until `#260` implements `/bkit-manage` (`docs/deferrals.jsonl` key `909-bkit-manage-wave-report-wiring`). | `#260 — Feature: Coordinate milestone workstreams with /bkit-manage`. |
| One-time owner passes enforcing `bkit decisions apply --by=owner` in direct interactive chat sessions (owned by `#1164`). | `Exempt` — plan-sized cross-workflow pass enforcement owned by `#1164` (`docs/deferrals.jsonl` key `909-owner-pass-for-direct-chat-decisions-apply`). | `#1164 — Feature: one-time owner passes for confirm-only actions in workflows`. |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| `bkit-build.md` Decision Pause step 5 fails to append an owner Accept to `docs/decisions.jsonl` because `build-decision` is not a registered step for `status invocation` | `docs/failures.jsonl` (`bkit-build-owner-accept-decision-row-unwritable`) | `.bkit/core/workflows/bkit-build.md` § Decision Pause, `.bkit/core/engine/commands/workflow/decisions.ts` | Keep separate — pre-existing bug on `build-decision` ledger appends; track in its own fix issue so `#909` stays focused on plan review reminders. |
| `bkit-build.md` lone `--fix-task` line reads as passing `--by=owner` on a headless `Fix now` | `docs/failures.jsonl` (`bkit-build-lone-fix-task-flag-reads-as-owner-stamp`) | `.bkit/core/workflows/bkit-build.md` § Decision Pause, `.bkit/core/engine/commands/workflow/decisions.ts` | Keep separate — unrelated to `PLAN_REVIEW` pauses (which never produce `Fix now` tasks). |
| Wire `/bkit-manage` wave report directly to `bkit plans unreviewed` | `#260` (`docs/plans/202611/260-milestone-orchestrator-autonomous-design.md`) | `bkit plans unreviewed` CLI surface | Keep deferred to `#260` implementation — `/bkit-manage` does not exist in the codebase yet; this plan ships the engine CLI and documents it in the `#260` design doc. |
| `#1155 — Ask the owner before changing CI and other sensitive project files` | Open issue (`#1155`) | `bkit-plan.md` confirmation boxes, `bkit-plan-generate.md`, `bkit-plan-update.md`, `bkit-build-plan-convert.md`, `bkit-build.md` § Decision Pause (depends on `#909`) | Keep separate; coordinate landing order and shared word-count ceilings. |
| `#1164 — Feature: one-time owner passes for confirm-only actions in workflows` | Open issue (`#1164`) | `bkit decisions apply --by=owner` in `decisions.ts`, plan Gate 1 ticks, `bkit-ship.md` Confirm Assumed Items | Keep separate; `#1164` owns pass-based enforcement after `#1153`. |
| `#913 — Owner Stop writes the full handover in debug, build and ship` | Open issue (`#913`) | `bkit-build.md` § Decision Pause Stop steps, `bkit-ship.md`, `.bkit/core/.bkit/workflows.md`, `render/__snapshots__/` | Keep separate; coordinate landing order on shared workflow and snapshot files. |
| `#1227 — Verify Fix now in a new group leaves the gapped task open` | Open issue (`#1227`) | `bkit-build.md` § Decision Pause, `bkit decisions route` in `decisions.ts` | Keep separate; coordinate landing order on `bkit-build.md` and `decisions.ts`. |
| `#1216 — Holistic fix that edits only the plan counts as no progress` | Open issue (`#1216`) | `bkit-build.md` workflow and word-count ceiling | Keep separate; unrelated holistic no-progress check. |
| `#907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels` | Open issue (`#907`) | `bkit-build.md`, `decisions.ts`, `.bkit/core/.bkit/workflows.md` | Keep separate; independently planned. |

## Security & Privacy

- [ ] **New API Route** — Not applicable (CLI-only, no HTTP routes).
- [ ] **New DB Table/Column** — Not applicable (no database).
- [ ] **Role-Gated Mutation** — Existing guardrail `decisions-apply-owner` in `.bkit/core/hooks/guardrails-tiers.js:207-217, 1346-1353` hard-denies `bkit decisions apply --by=owner` when `guard.mode === "managed"` (`bkit-manage`) and uses `tier: "allow"` in direct interactive chats (which rely on workflow rules and `Agents mean well`; pass-based hardening for direct chats is tracked in `#1164`). Review state comes solely from `decision-answer` rows with `by: owner` (`.agents/rules.md` § Threat model).
- [x] **User Input** — New CLI flags on `bkit plans summary` and `bkit plans unreviewed` validate required paths/flags through `CommandError(EXIT.USAGE, ...)`, and `OutcomePayload.build.planReviewed` is schema-validated as boolean in `.bkit/core/engine/ledgers/telemetry.ts`. Plan text extracted into the issue summary comment is treated as untrusted data (`docs/security.md` § Untrusted Content & Prompt Injection) and never executed or interpolated into a shell command.
- [ ] **PII** — Not applicable (no personal data added; only repo-relative plan paths, FIDs, and boolean review status).
- [ ] **Redirect URL** — Not applicable.
- [ ] **Webhook** — Not applicable.
- [ ] **New Secret/Env Var** — Not applicable.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** `package.json` and `pnpm-lock.yaml` are in sync; no new packages are added.
- [x] **Dependency Versions:** Checked via `pnpm bkit:deps:outdated` (Node `v24.22.0`, pnpm `10.34.9`, git `2.56.0`). Minor/major updates exist (`vitest` 5.1.0→5.1.2, `oxlint` 1.92.0→1.96.0, `prettier` 3.9.10→3.10.2, `cross-spawn` 7.1.2→8.0.0, `vite` 6.4.5→8.4.1); none block this plan.
- [x] **Existing-Solution Search (reuse over duplicate):** In-repo searches recorded in `Reuse Inventory` below; all capabilities extend existing modules.
- [x] **User Context:** Access to all required files confirmed; open points from the 2026-12-11 comment recorded in `Open Questions & Assumptions`.
- [x] **Project Context:** Read `docs/decisions.jsonl` (`909-unticked-plan-boxes-asked-at-decision-pause`, `909-plan-review-reminders-not-a-stop`), `docs/knowledge.jsonl`, `docs/deferrals.jsonl`, and `docs/failures.jsonl`.
- [x] **Project Documents:** Assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md`, `docs/data-schema.md`, and `docs/capabilities.md` via `.agents/docs.md`; recorded in `Documentation Consultation`.
- [x] **Prerequisite Plans:** None (`#1001 — Build: the engine routes the Decision Pause answer` is already landed in `.bkit/core/engine/commands/workflow/decisions.ts`).

### Conditional

- [ ] **Secrets & Env Vars:** Not applicable — no new secrets, tokens, or env vars.
- [x] **Schema State:** Confirmed against `docs/data-schema.md` (checkout JSONL records only; no database).
- [x] **Architecture & UI:** Topology checked against `docs/architecture.md`; no UI changes (`docs/design.md` not applicable).
- [ ] **Observability:** Not applicable — no new log drains, spans, or alert tiers; telemetry extends existing `.bkit/stats.jsonl` build outcome rows.
- [ ] **Deployments & Setup:** Not applicable — no CI workflow, release path, or local-setup changes.
- [ ] **Notifications:** Not applicable — constraints forbid push notifications for plan review reminders.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § Consumer Integration Model, § File placement | covered | None. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. |
| security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Input validation, § Workflow comment ownership, § Untrusted Content & Prompt Injection | covered | None. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, § A guard asserts the rule, not the sentence that explains it | covered | None. |
| data-schema | `docs/data-schema.md` | yes | `docs/data-schema.md` § Checkout records, § Private outbox records | covered | Update `docs/data-schema.md` and `.bkit/core/.bkit/jsonl.md` in Task 8 for `build.planReviewed` and `From: plan` / `point: "build.plan"`. |
| capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` § Register | covered | Refresh `docs/capabilities.md` in Task 8 (after staging new exports/imports, since `bkit:graph:refresh` reads the git index) and verify `pnpm bkit:graph:check` passes. |
| observability | `docs/observability.md` | no — no new log streams, spans, or error-tracker alerts; only an additive `build.planReviewed` boolean on existing `.bkit/stats.jsonl` outcome rows | none | covered | None. |
| deployments | `docs/deployments.md` | no — no CI workflow, branch protection, or release-path changes | none | covered | None. |
| design | `docs/design.md` | no — CLI and markdown workflow changes only, no UI | none | covered | None. |
| setup | `docs/setup.md` | no — no local setup or dependency changes | none | covered | None. |
| noise | `docs/noise.md` | no — no alert or log-level downgrades | none | covered | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit stores workflow state in checkout JSONL files (`status.jsonl` and `.bkit/stats.jsonl`) rather than a database (`docs/data-schema.md` § Overview). This feature reuses existing `decision-answer` rows in `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` and adds one optional boolean field to build `outcome` rows in `.bkit/stats.jsonl`.

### Data Schema Usage

- **Input (Read):** `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`decision-answer` rows: `type`, `by`, `assumed`, `point`, `file`, `q`, `workflow`, `at`), `docs/plans/{YYYYMM}/{FID}-plan.md` (plan sections and `[check this first]` markers), `.bkit/stats.jsonl` (`outcome` rows: `by.workflow`, `build.planReviewed`).
- **Output (Write):** `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`decision-answer` rows for `From: plan` / `point: "build.plan"`), `.bkit/stats.jsonl` (`outcome` row `build.planReviewed`).

### Data Schema Changes

- **ADD:** `OutcomePayload.build.planReviewed` (optional `boolean` on `.bkit/stats.jsonl` build `outcome` rows in `.bkit/core/engine/ledgers/telemetry.ts`; omitted on legacy rows).
- **EXTEND:** `decision-answer` rows in `status.jsonl` accept `point: "build.plan"` (from `ASK_POINTS` in `.bkit/core/engine/shared/settings.ts`) and decision files accept `From: plan` (in `.bkit/core/engine/commands/workflow/decisions.ts`).

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Plan-review ask-point config (`build.plan`) | `.bkit/core/engine/shared/settings.ts` | `git grep -n "ASK_POINTS" .bkit/core/engine/`, read `settings.ts:87-111`, `core.ts:655-663` | `settings.ts` — owns `ASK_POINTS` and `CONFIG_DEFAULTS.asks` for all workflow ask points (`askBlocks()` in `core.ts` seeds them into `package.json`) | EXTEND | Add `"build.plan"` to `ASK_POINTS` with default `{ ask: true, max: 1 }` (explicit carve-out from `1136-non-grill-ask-defaults-false`, confirmed via `Q3`) so `bkit counters max --point=build.plan` works identically to other pauses. |
| Decision Pause routing for `From: plan` | `.bkit/core/engine/commands/workflow/step-table.ts` | `git grep -n "resolveDecisionTarget" .bkit/core/engine/`, read `step-table.ts:240-292` | `step-table.ts` — owns `DECISION_ROUTES` mapping decision routes to build steps | EXTEND | Add `plan: "build-plan-current"` under `DECISION_ROUTES.build.routes`. |
| Decision Pause CLI (`From: plan`, `apply --by=owner/headless`, `pending`) | `.bkit/core/engine/commands/workflow/decisions.ts` | Read `decisions.ts:184-186, 1050-1676` | `decisions.ts` — owns `ROUTE_FROMS`, `decisions apply`, `decisions route`, `decisions pending` | EXTEND | Add `"plan"` to `ROUTE_FROMS` so `From: plan` pauses route through the existing Decision Pause and `decisions pending` machinery. |
| Authoritative owner plan-review check (`hasOwnerPlanReview`) and crash-resume count list | `.bkit/core/engine/commands/workflow/open-decision.ts` | Read `open-decision.ts:1-200, 1055-1075` | `open-decision.ts` — canonical pure reader of decision files and `status.jsonl` `decision-answer` rows, imported by `decisions.ts`, `summary.ts`, `workflows.ts` | EXTEND | Add `hasOwnerPlanReview` (reading `decisionItems(read, rel)` without restricting to `"build"` so ship confirmations count) and add `"PLAN_REVIEW"` to `BARE_COUNT_QUESTIONS` so `unwrittenPause` never skips interrupted `PLAN_REVIEW` pauses. |
| Plan summary builder and pending review listing (`bkit plans summary`, `bkit plans unreviewed`) | `.bkit/core/engine/commands/workflow/plans.ts` | Read `plans.ts:1-257`, `docs/capabilities.md` | `plans.ts` — owns `bkit plans` CLI noun and plan markdown section parsing | EXTEND | Add `extractPlanSummary` (unstamped body file, full-text `[check this first]` scan capped at 2), `pendingPlanReviews` (main checkout + active worktrees, `From: plan` / `PLAN_REVIEW` logs only), and the `summary` and `unreviewed` verbs under `plansCommand`. |
| Build summary honest `CONCERNS` verdict and `Decisions Taken Without You` entry | `.bkit/core/engine/commands/workflow/summary.ts` | Read `summary.ts:550-905` | `summary.ts` — owns `buildSummary`, `CONCERNS` reasons, and `## Decisions Taken Without You` | EXTEND | Check `hasOwnerPlanReview`, exclude `From: plan` / `PLAN_REVIEW` from generic `acceptItems` (`accepted` / `assumed`) so owner-reviewed builds reach `PASS` and unreviewed builds avoid duplicate concerns, hold unreviewed builds at `CONCERNS` leading with `"Built from a plan you haven't reviewed"`, and list under `## Decisions Taken Without You`. |
| Workflow summary/close wiring and outcome `build.planReviewed` | `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts` | Read `workflows.ts:1635-1660, 2320-2370`, `run-facts.ts:237-308` | `workflows.ts` invokes `buildSummary` and delegates `outcomeRow.build` to `buildBlock` in `run-facts.ts` | EXTEND | Pass plan-review state to `buildSummary` in `workflows.ts` and populate `planReviewed` in `buildBlock` (`run-facts.ts`). |
| Outcome telemetry schema (`build.planReviewed`) | `.bkit/core/engine/ledgers/telemetry.ts` | Read `telemetry.ts:615-710, 1375-1388, 1892-1965` | `telemetry.ts` — owns `BuildBlock`, `OutcomePayload`, `normalize`, and `validate` | EXTEND | Add optional `planReviewed?: boolean` to `BuildBlock`, preserve it through `normalize`, and add `e["build"]` boolean validation in `validate()`. |
| Workflow-close running count in `bkit tips` | `.bkit/core/engine/commands/tips.ts` | Read `tips.ts:1-28`, `checks/tips/index.ts:1-60` | `tips.ts` — owns `tipsText`, already prepends `disk.ts` notes outside the setup-tip cap | EXTEND | Prepend the pending plan-review count line by merging `pendingPlanReviews(base)` and `pendingPlanReviews(cwd)` (deduplicated by `(month, fid)`, handling `base === null`) when count > 0. |
| `bkit stats` unreviewed build trend | `.bkit/core/engine/commands/analysis.ts`, `.bkit/core/engine/commands/stats.ts` | Read `analysis.ts:135-160`, `stats.ts:80-140` | `analysis.ts` (`RunFigures`) and `stats.ts` (`renderStatsMarkdown`) — own all stats computations and markdown rendering | EXTEND | Add `computePlanReviewStats` in `analysis.ts` and render `"built without your review: N of M"` in `stats.ts` (omitted when `M === 0`). |
| Plan template Gate 1 wording and prompt `[check this first]` guidance | `.bkit/core/docs/templates/bkit-plan.md`, `.bkit/core/prompts/bkit-plan-generate.md`, `.bkit/core/prompts/bkit-plan-update.md`, `.bkit/core/prompts/bkit-build-plan-convert.md` | Read all four source files (plus verified `bkit-build-plan-tasks.md:31, 41` already forbids ticking boxes) | Existing canonical template and prompt sources | EXTEND | Update Gate 1 wording (lowercase, no forbidden uppercase keywords) and instruct plan writers/converters to mark up to two riskiest assumptions or names with `[check this first]`. |
| Build and ship workflow wiring | `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-ship.md` | Read `bkit-build.md:180-320, 560-600`, `bkit-ship.md:375-410` | Existing canonical workflow sources | EXTEND | Wire `PLAN_REVIEW` pause creation (with literal `--point=build.plan` in a bash fence) + `bkit plans summary` + `bkit issues comment --post --purpose=attention` into `bkit-build.md`; confirm `bkit-ship.md` Confirm Assumed Items covers unreviewed plans. |

## Architecture & Component Changes

All changes extend existing modules inside `.bkit/core/engine/`, `.bkit/core/workflows/`, `.bkit/core/prompts/`, and `.bkit/core/docs/templates/`. No new source files or dependencies are added.

**Ledger rows:** `909-plan-review-uses-decision-pause-rows`, `909-session-start-plan-review-reminder`, `909-manual-verification-boxes-advisory`, `909-post-review-plan-revision-hashing-and-comment-parsing`, `909-bkit-manage-wave-report-wiring`, `909-owner-pass-for-direct-chat-decisions-apply`

### Database Migrations

None — bkit has no database (`docs/data-schema.md` § Functions).

### Engine — Decision Pause & Plan Review State

#### [MODIFY] `.bkit/core/engine/shared/settings.ts`

- **Existence Check:** File exists (458 lines).
- Add `"build.plan"` to `ASK_POINTS` and add its default `{ ask: true, max: 1 }` to `CONFIG_DEFAULTS.asks` (explicit carve-out from `1136-non-grill-ask-defaults-false`, confirmed via `Q3`; `askBlocks()` in `.bkit/core/engine/install/modules/core.ts:655-663` automatically seeds `bkit.workflows.build.plan: { ask: true, maxAttempts: 1 }` into `package.json` on missing keys).

#### [MODIFY] `.bkit/core/engine/commands/workflow/step-table.ts`

- **Existence Check:** File exists (470 lines).
- Add `plan: "build-plan-current"` to `DECISION_ROUTES.build.routes` so a settled `From: plan` Decision Pause routes deterministically to Step 5.

#### [MODIFY] `.bkit/core/engine/commands/workflow/decisions.ts`

- **Existence Check:** File exists (1676 lines).
- Add `"plan"` to `ROUTE_FROMS` and route settled `From: plan` pauses to `"plan"` (`build-plan-current`). Verify `decisions apply --by=owner --answer=Q1=A` clears an earlier headless `Accept (assumed)` row in the status fold.

#### [MODIFY] `.bkit/core/engine/commands/workflow/open-decision.ts`

- **Existence Check:** File exists (1196 lines).
- Add `"PLAN_REVIEW"` to `BARE_COUNT_QUESTIONS` (`:1058`) so `unwrittenPause` never skips an interrupted `PLAN_REVIEW` pause on resume.
- Export `hasOwnerPlanReview(read, statusRel, decisionFiles)` which reads `decisionItems(read, rel)` without restricting `answersOf` to `"build"` (so owner confirmations recorded at `/bkit-ship` with `workflow: "ship"` also count), returns `true` only when a `From: plan` / `Question: PLAN_REVIEW` decision file's folded `Q1` answer has `by === "owner"` and `assumed === false` (ignoring `[x]` checkboxes in the plan file), and tolerates malformed `status.jsonl` lines without throwing.

#### [MODIFY] `.bkit/core/engine/commands/workflow/plans.ts`

- **Existence Check:** File exists (257 lines).
- Export `extractPlanSummary(planText, opts)` to parse `Narrative`, `Success Criteria`, `Breaking Changes & Naming Review`, `Open Questions & Assumptions`, and scan the full plan text for up to two `[check this first]` lines (capping >2), filling missing sections with `"not in this plan"`, noting when no risky assumptions are marked, and appending the one-line `bkit decisions apply --by=owner --file="<decisionFile>" --answer=Q1=A` command (omitted when already owner-reviewed) within ~15 lines.
- Export `pendingPlanReviews(root)` to scan `docs/plans/*/logs/*/status.jsonl` across the given root (and active git worktrees when scanning from the main checkout, deduplicated by `(month, fid)`), including only features whose logs contain a `From: plan` / `Question: PLAN_REVIEW` decision file whose folded `Q1` lacks `by === "owner"` or remains `assumed` (excluding pre-`#909` historical logs, design/plan-only logs, and bare test fixtures), resilient to malformed lines, and emitting an owner-runnable `command` (including worktree-resolved path when unmerged).
- Add `plans summary` (accepts `--plan`, `--status`, optional `--decision-file`; writes an **unstamped** markdown body file via `commentFileOf` without `GENERATED_MARKER` so `bkit issues comment --post --purpose=attention` wraps it once, and emits `comment`, `commentFile`, `reviewed`, `checkFirst`) and `plans unreviewed` (emits `count`, `plans`) verbs to `plansCommand`.

### Engine — Build Summary, Tips, Stats & Telemetry

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** File exists (1101 lines).
- Accept optional `planReviewed?: boolean` on `SummaryInput` (for `workflow === "build"`). Exclude `From: plan` / `Question: PLAN_REVIEW` items from generic `acceptItems` (`accepted` and `assumed` counts in `summary.ts:770-794`) so an owner-accepted `PLAN_REVIEW` pause can reach `Verdict: PASS` and an unreviewed build does not emit duplicate `CONCERNS` entries. When `planReviewed === false`, prepend `"Built from a plan you haven't reviewed"` to `concerns` (holding verdict at `CONCERNS`, never `PASS`), and ensure `## Decisions Taken Without You` lists the unreviewed plan (via its `build.plan` choice row, with a fallback line if no choice row exists).

#### [MODIFY] `.bkit/core/engine/ledgers/telemetry.ts`

- **Existence Check:** File exists (2629 lines).
- Add optional `planReviewed?: boolean` to `BuildBlock`, preserve it through `normalize()` (`:1375-1388`), and add an explicit `e["build"]` validation check in `validate()` (`:1892-1965`) accepting boolean `planReviewed`, rejecting non-boolean values, and accepting legacy rows omitting it.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts` and `.bkit/core/engine/commands/workflow/run-facts.ts`

- **Existence Check:** Both files exist (`workflows.ts` 3352 lines, `run-facts.ts` 340+ lines).
- In `workflows.ts` `workflows summary`, compute `planReviewed` via `hasOwnerPlanReview` for `workflow === "build"` and pass it to `buildSummary`.
- In `run-facts.ts` `buildBlock()` (`:237-308`, called by `workflows.ts:1653` at `workflows close`), populate `planReviewed` on the build `outcome` row.

#### [MODIFY] `.bkit/core/engine/commands/tips.ts`

- **Existence Check:** File exists (28 lines).
- In `tipsText`, resolve `base = tipsBase(cwd)`, merge `pendingPlanReviews(base)` (when `base !== null`) and `pendingPlanReviews(cwd)` (when `cwd !== base`), deduplicated by `(month, fid)`, and when `count > 0`, prepend a plain-English reminder line (e.g. `Plans waiting for your review: N — run \`bkit plans unreviewed\` to see them.`) outside the setup-tip cap alongside disk-prune notes. Never crashes on malformed status files or `base === null`.

#### [MODIFY] `.bkit/core/engine/commands/analysis.ts` and `.bkit/core/engine/commands/stats.ts`

- **Existence Check:** Both files exist (`analysis.ts` 867 lines, `stats.ts` 299 lines).
- Add `computePlanReviewStats(rows)` in `analysis.ts` (counting build outcome rows where `build?.planReviewed === false` vs total build outcome rows where `typeof build?.planReviewed === "boolean"`) and include `planReview` in `RunFigures`.
- In `stats.ts` `runFigureSections`, render a `### Plan review` section showing `"built without your review: N of M"` when `M > 0`.

### Templates, Prompts, Workflows & Host Mirrors

#### [MODIFY] `.bkit/core/docs/templates/bkit-plan.md`

- **Existence Check:** File exists (385 lines).
- Update `🔒 Gate 1: Prerequisites Check` lines 179–181 so they state (in lowercase, avoiding `NEVER`/`ALWAYS`/`MUST`/`ONLY` per `template-shape.test.ts:67, 172-177`) that the boxes record the owner's review, do not stop the build, and that only a recorded owner `decision-answer` row counts as reviewed.

#### [MODIFY] `.bkit/core/prompts/bkit-plan-generate.md`, `.bkit/core/prompts/bkit-plan-update.md`, `.bkit/core/prompts/bkit-build-plan-convert.md`

- **Existence Check:** All three files exist.
- Instruct `bkit-plan-generate` and `bkit-build-plan-convert` to mark up to two riskiest assumptions or names with `[check this first]` (and promote up to two `Dropped` items from a newer revision comment per Q2 default A; for converted plans lacking review sections, place `[check this first]` markers inline on the relevant task/context bullet while keeping missing sections absent so `extractPlanSummary` prints `"not in this plan"`), and instruct `bkit-plan-update` to preserve existing `[check this first]` markers. Keep `.bkit/instructions.md` synced and total prompt words equal to the exact-equality word-count ceiling.

#### [MODIFY] `.bkit/core/workflows/bkit-build.md` and `.bkit/core/workflows/bkit-ship.md`

- **Existence Check:** Both files exist.
- In `bkit-build.md`, after Step 4's `steps finish --step=build-plan-convert` (with `PAUSE_STEP = 4`, preserving `workflow-shape.test.ts:1319` or updating it alongside, and keeping `conditionLines(pause) < 72` per `workflow-shape.test.ts:3576`):
  - If the plan has no recorded owner review: invoke a fenced bash command carrying literal `--point=build.plan` (`bkit counters max --point=build.plan`, satisfying `counter-prose-audit.test.ts:240-251`), derive `{DECISION}`, write `build-decision-{RUN}-{DECISION}.md` (`From: plan`, `Question: PLAN_REVIEW`) and run `bkit decisions counts`, then run `bkit plans summary --plan="{PLAN_FILE}" --status="{STATUS}" --decision-file="{DECISION_FILE}"` to produce the unstamped summary body, post it via `bkit issues comment --post --purpose=attention --workflow=build --step-number=4 --step-title="Plan Summary" --file="{STATUS}" --issue="{ISSUE_ID}" --body-file="{PLAN_SUMMARY_FILE}"` (skipped when `ISSUE_ID` is empty, with `tracker.done = false` MCP fallback), and resolve the Decision Pause (attended asks once naming `[check this first]` points; headless runs `bkit decisions apply --by=headless` and continues immediately).
  - If already owner-reviewed: run `bkit plans summary`, post the comment when `ISSUE_ID` is non-empty, and continue straight to Step 5.
  - In § Decision Pause: extend `From:` to `{verify|holistic|challenge|tests|summary|plan}`, define `PAUSE_QUESTION = PLAN_REVIEW` item composition (`A) Accept` / `B) Stop`, `Recommended: A) Accept — step 5: ...` naming `[check this first]` points directly), and explicitly exclude `From: plan` from Decision Pause step 5's `bkit ledgers append --ledger=decisions` (`status invocation --workflow=build --step={FROM_STEP}`) call.
- In `bkit-ship.md` § `Confirm Assumed Items`, ensure wording covers unreviewed plans alongside other assumed items while keeping ship non-blocking. Keep `.bkit/instructions.md` synced, refresh `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` and `bkit-ship.none.txt`, and keep total workflow words equal to the exact-equality word-count ceiling.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None — all changes extend existing commands, templates, prompts, and workflows without replacing any artifact.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Already appended `909-plan-review-uses-decision-pause-rows` during planning. |
| `docs/deferrals.jsonl` | Appended `909-session-start-plan-review-reminder`, `909-manual-verification-boxes-advisory`, `909-post-review-plan-revision-hashing-and-comment-parsing`, `909-bkit-manage-wave-report-wiring`, and `909-owner-pass-for-direct-chat-decisions-apply` during planning. |
| `.bkit/core/.bkit/cli.md` | Regenerate via `pnpm cli:sync` in Task 1 (new `plans` verbs) and Task 4 (`ASK_POINTS` / `counters` help strings). |
| `.bkit/core/.bkit/workflows.md` | Update build Step 4 / Decision Pause and ship Confirm Assumed Items entries for plan review reminders. |
| `.bkit/core/.bkit/jsonl.md` | Document optional `build.planReviewed` on `outcome` rows and `From: plan` / `point: "build.plan"` on `decision-answer` rows. |
| `.bkit/instructions.md` | Update mirrored standing lines for `bkit-plan.md`, the three plan prompts, `bkit-build.md`, and `bkit-ship.md`, then run `pnpm instructions:sync`. |
| `docs/data-schema.md` | Document `build.planReviewed` and `build.plan` review state under § Checkout records. |
| `docs/capabilities.md` | Refresh via `pnpm bkit:graph:refresh` (after staging new exports/imports) and verify `pnpm bkit:graph:check` passes in Task 8. |
| `package.json` | Seed `bkit.workflows.build.plan` via `bkit upgrade` in Task 8. |
| `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` | Note that the `bkit-manage` wave report reads pending plan-review counts from `bkit plans unreviewed` (structured output / global `--json`). |

## Rollback Strategy

Code-only — `git revert` sufficient. All schema additions (`OutcomePayload.build.planReviewed`, `point: "build.plan"`, `From: plan`) are strictly additive and ignored by older readers.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Plan-review predicate, plan summary/unreviewed CLI, honest build verdict, telemetry, tips, and stats

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add owner plan-review predicate, `PLAN_REVIEW` resume safety, plan summary/unreviewed CLI, and sync `cli.md`
  - **READ:** `docs/security.md`: CLI input validation and untrusted plan text handling
  - **READ:** `docs/testing.md`: unit test tier and naming conventions
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.ts`: add `"PLAN_REVIEW"` to `BARE_COUNT_QUESTIONS` (`:1058`), and export `hasOwnerPlanReview` reading `decisionItems(read, rel)` without restricting `answersOf` to `"build"` (so ship confirmations count), returning `true` only when a `From: plan` / `Question: PLAN_REVIEW` `decision-answer` row has `by === "owner"` and `assumed === false`, ignoring `[x]` checkboxes in the plan file, and tolerating malformed `status.jsonl` lines
  - **UPDATE:** `plansCommand` in `.bkit/core/engine/commands/workflow/plans.ts`: export `extractPlanSummary` (scans full plan text for up to two `[check this first]` markers capping >2, prints `"not in this plan"` for missing sections, notes when no risky assumptions are marked, appends the one-line `bkit decisions apply --by=owner` command when unreviewed, stays ~15 lines), export `pendingPlanReviews` (scans main checkout and active worktrees deduplicated by `(month, fid)`, includes only logs with a `From: plan` / `PLAN_REVIEW` decision file lacking an owner `decision-answer` row so pre-`#909` and bare logs are excluded, emits owner-runnable commands, tolerates malformed `status.jsonl`), and add `summary` (accepts `--plan`, `--status`, optional `--decision-file`; writes an unstamped body file via `commentFileOf` without `GENERATED_MARKER`) and `unreviewed` CLI verbs
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate via `pnpm cli:sync` so `cli-doc.test.ts` stays green with the new `plans` verbs
  - **DONE WHEN:** `hasOwnerPlanReview`, `"PLAN_REVIEW"` in `BARE_COUNT_QUESTIONS`, `extractPlanSummary`, `pendingPlanReviews`, `bkit plans summary`, and `bkit plans unreviewed` are implemented, `.bkit/core/.bkit/cli.md` is synced (`cli-doc.test.ts` passes), and all seven unit tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `extractPlanSummary renders narrative, criteria, breaking changes, assumptions, up to two check-this-first markers, and review command` fails on `extractPlanSummary` being unimplemented, not capping >2 markers or scanning full text, or missing the review command
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `extractPlanSummary prints not in this plan for missing sections and notes when no risky assumptions are marked` fails on missing sections being silently omitted instead of printing "not in this plan"
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `pendingPlanReviews counts built plans without an owner decision-answer row across worktrees and ignores hand-ticked boxes and legacy logs` fails on `pendingPlanReviews` missing, counting ticked boxes or pre-909 logs, or missing active worktrees
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `bkit plans unreviewed prints count and per-plan owner-runnable review commands` fails on `plans unreviewed` verb being unknown
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `pendingPlanReviews tolerates malformed status.jsonl lines without throwing` fails on malformed JSONL lines throwing an unhandled parse error
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `hasOwnerPlanReview returns false for ticked plan boxes with no owner decision-answer row and tolerates malformed status.jsonl` fails on `hasOwnerPlanReview` not existing, trusting checkboxes, or throwing on malformed lines
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `hasOwnerPlanReview returns true after owner records a decision-answer row from build or ship even if an earlier headless row was assumed` fails on an earlier assumed row not being superseded by a later owner row or ship-workflow answers being ignored

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Hold unreviewed builds at `CONCERNS` in `build-summary.md` and record/validate `build.planReviewed` on build outcome rows
  - **READ:** `docs/data-schema.md`: checkout JSONL records and `.bkit/stats.jsonl` outcome rows
  - **READ:** `docs/testing.md`: unit test tier and naming conventions
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: accept `planReviewed?: boolean` on `SummaryInput`; exclude `From: plan` / `Question: PLAN_REVIEW` from generic `acceptItems` (`accepted` and `assumed` in `summary.ts:770-794`) so owner-accepted plans reach `PASS` and unreviewed builds avoid duplicate concerns; when `false` for `workflow === "build"`, lead verdict reasons with `"Built from a plan you haven't reviewed"`, hold verdict at `CONCERNS`, and list the unreviewed plan under `## Decisions Taken Without You`
  - **UPDATE:** `BuildBlock` in `.bkit/core/engine/ledgers/telemetry.ts`: add optional `planReviewed?: boolean`, preserve it in `normalize()` (`:1375-1388`), and add `e["build"]` boolean validation in `validate()` (`:1892-1965`)
  - **UPDATE:** `buildBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: populate `planReviewed` on the build `outcome` row (`:237-308`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: pass `hasOwnerPlanReview` result into `buildSummary` at `workflows summary` (`:2321`) and wire `planReviewed` into `workflows close` (`:1653`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: update existing minimal `PASS` build fixtures (`:5825, 5840, 5940`) for the new `hasOwnerPlanReview` check and isolate `HOME` in the new `workflows close` test
  - **DEPENDS ON:** 1
  - **DONE WHEN:** unreviewed builds produce `Verdict: CONCERNS` leading with `"Built from a plan you haven't reviewed"` and record validated `build.planReviewed` on outcome rows, owner-reviewed builds with a real `From: plan` decision file reach `PASS`, existing `workflows.test.ts` fixtures stay green, and all six unit tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `holds build verdict at CONCERNS and leads with Built from a plan you haven't reviewed when no owner answer exists` fails on `buildSummary` returning `PASS` without "Built from a plan you haven't reviewed" or emitting duplicate assumed concerns
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `allows build verdict PASS when a real From: plan build-decision artifact has an owner decision-answer row` fails on `summary.ts` forcing `CONCERNS` with "item(s) accepted at the Decision Pause" for an owner-accepted `From: plan` pause
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `lists unreviewed plan under Decisions Taken Without You even when boxes in the plan are ticked` fails on `## Decisions Taken Without You` printing `None` for an unreviewed build
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows summary marks a build from an unreviewed plan as CONCERNS` fails on `workflows summary` returning `PASS` for a build with no owner plan-review row
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows close records build planReviewed false when assumed and true when owner reviewed` fails on build outcome rows omitting `build.planReviewed`
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `validate accepts boolean build.planReviewed, rejects non-boolean values, and accepts legacy rows omitting planReviewed` fails on `validate` accepting non-boolean `build.planReviewed`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Surface pending plan reviews in `bkit tips` (across worktrees) and unreviewed build trend in `bkit stats`
  - **READ:** `docs/testing.md`: unit test tier and naming conventions
  - **UPDATE:** `tipsText` in `.bkit/core/engine/commands/tips.ts`: merge `pendingPlanReviews(base)` (when `base = tipsBase(cwd)` is non-null) and `pendingPlanReviews(cwd)` (when `cwd !== base`), deduplicated by `(month, fid)`, and prepend the pending plan-review count line outside the setup-tip cap alongside disk-prune notes when count > 0, never crashing on malformed `status.jsonl` or `base === null`
  - **UPDATE:** `RunFigures` in `.bkit/core/engine/commands/analysis.ts`: add `computePlanReviewStats` counting unreviewed builds out of total builds recording `build.planReviewed` (excluding legacy rows omitting `planReviewed`)
  - **UPDATE:** `renderStatsMarkdown` in `.bkit/core/engine/commands/stats.ts`: render `"built without your review: N of M"` under `### Plan review` when `M > 0`, and omit `### Plan review` when `M === 0`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `tipsText` shows the deduplicated running count across main checkout and worktrees whenever unreviewed plans exist and omits it at 0, `bkit stats` renders `"built without your review: N of M"` (omitted at `M === 0`), and all four unit tests pass (importing `tipsText` from `../../commands/tips` in `checks/tips/index.test.ts`)
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/index.test.ts` `tipsText prints pending plan review count outside setup-tip cap alongside disk-prune notes and omits it at zero` fails on `tipsText` omitting the pending plan-review count line
    - `.bkit/core/engine/checks/tips/index.test.ts` `tipsText merges worktree and main-checkout pending plan reviews and tolerates malformed status.jsonl and null tipsBase` fails on worktree-only pending reviews being missed when `tipsBase(cwd)` points to the main checkout
    - `.bkit/core/engine/commands/analysis.test.ts` `computePlanReviewStats counts unreviewed builds out of total builds recording planReviewed and excludes legacy rows` fails on `computePlanReviewStats` not being exported or miscounting legacy rows
    - `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown renders built without your review N of M trend and omits section when M is zero` fails on rendered stats markdown omitting "built without your review:" or emitting an empty section at `M === 0`

<!-- bkit:task 3 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: `build.plan` ask point, `From: plan` routing, template/prompts, workflows, CLI integration, docs, and rendered mirrors

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Add `build.plan` ask point and `From: plan` Decision Pause routing, update affected tests, and sync `cli.md`
  - **READ:** `docs/architecture.md`: package boundaries and engine file placement
  - **READ:** `docs/testing.md`: unit test tier and naming conventions
  - **UPDATE:** `ASK_POINTS` in `.bkit/core/engine/shared/settings.ts`: add `"build.plan"` and default `{ ask: true, max: 1 }` in `CONFIG_DEFAULTS` (explicit carve-out from `1136-non-grill-ask-defaults-false`, confirmed via `Q3`; `core.ts:655-663` seeds `bkit.workflows.build.plan`)
  - **UPDATE:** `DECISION_ROUTES` in `.bkit/core/engine/commands/workflow/step-table.ts`: map build route `plan` to `build-plan-current`
  - **UPDATE:** `ROUTE_FROMS` in `.bkit/core/engine/commands/workflow/decisions.ts`: accept `From: plan`, route settled `From: plan` pauses to `plan` (`build-plan-current`), and verify `decisions pending --defer` defers unconfirmed `From: plan` assumed accepts as `needs-decision`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate via `pnpm cli:sync` so `counters` help strings and `cli-doc.test.ts` stay green
  - **UPDATE:** `RECORD_LINE` in `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: add `"build.plan"` entry and update assertions (`:120-141, 239-269`)
  - **UPDATE:** `.bkit/core/engine/shared/settings.test.ts`: update existing `ASK_POINTS` / `CONFIG_DEFAULTS` assertions (`:315-341`) for `build.plan`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: update `DEFAULT_MAX` and default-ask assertions (`:453-487`) for `build.plan`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: update `DECISION_ROUTES.build.routes` expected key list (`:3579-3587`) to include `"plan"`
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: update `bkit.workflows.build` seeded defaults assertions (`:1189-1228, 1296-1303`) for `plan: { ask: true, maxAttempts: 1 }`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `ASK_POINTS` contains `build.plan`, `resolveDecisionTarget("build", "plan", undefined)` returns `build-plan-current`, `bkit decisions route` routes a settled `From: plan` pause to Step 5, `decisions pending --defer` defers unconfirmed `From: plan` accepts, all affected existing test suites and `cli-doc.test.ts` are updated, and all four unit tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/settings.test.ts` `includes build.plan in ASK_POINTS with ask true by default` fails on `build.plan` being absent from `ASK_POINTS` and `readBkitConfig` asks
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `resolves build decision route plan to build-plan-current` fails on `resolveDecisionTarget` returning undefined for route `plan`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `routes a settled From: plan pause to build-plan-current` fails on `decisions route` rejecting `From: plan` with usage exit 2
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision` fails on `From: plan` pause not being recognized or deferred as `needs-decision`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Update plan template Gate 1 wording, plan-writer prompts for `[check this first]` markers, and `.bkit/instructions.md`
  - **READ:** `docs/testing.md`: rule-pinning vs prose-pinning guard guidelines
  - **UPDATE:** `.bkit/core/docs/templates/bkit-plan.md`: update `🔒 Gate 1: Prerequisites Check` (`:179-181`) in lowercase (no forbidden uppercase `NEVER`/`ALWAYS`/`MUST`/`ONLY` per `template-shape.test.ts:67, 172-177`) so the three confirmation items state that boxes record owner review, do not stop the build, and only a recorded owner `decision-answer` row counts as reviewed
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-generate.md`: instruct the plan writer to mark up to two riskiest assumptions or names with `[check this first]`
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: instruct the editor to preserve `[check this first]` markers
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-convert.md`: instruct the converter to mark up to two riskiest assumptions or names with `[check this first]` (promoting up to two `Dropped` items from a newer revision comment, and placing markers inline on converted plans lacking review sections while leaving missing sections absent so `extractPlanSummary` prints `"not in this plan"`)
  - **UPDATE:** `.bkit/instructions.md`: update mirrored entries (`:10782, :11413, :11766, :16033-16035`) and run `pnpm instructions:sync`; balance prompt prose so `pnpm bkit:text:ceiling check` passes exact equality
  - **DONE WHEN:** template Gate 1 wording is lowercase and matches non-blocking reminder behaviour, all three prompts carry `[check this first]` guidance, `.bkit/instructions.md` is synced (`instructions.test.ts` and `instructions-coverage.test.ts` pass), `pnpm bkit:text:ceiling check` passes exact equality, and both `template-shape.test.ts` tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/template-shape.test.ts` `plan template Gate 1 states confirmation boxes record owner review and do not stop the build` fails on Gate 1 still describing the boxes as hard human-tick prerequisites
    - `.bkit/core/engine/audits/templates/template-shape.test.ts` `plan-generate, plan-update, and build-plan-convert prompts include [check this first] marker guidance` fails on any of the three prompt files omitting `[check this first]` guidance

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Wire `PLAN_REVIEW` pause and summary comment into `bkit-build.md`, confirm `bkit-ship.md`, update `workflows.md`, `.bkit/instructions.md`, and render snapshots
  - **READ:** `docs/architecture.md`: canonical workflow sources vs rendered host mirrors
  - **READ:** `docs/testing.md`: workflow-shape audit tests
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: after Step 4's `steps finish --step=build-plan-convert` (with `PAUSE_STEP = 4`, keeping `conditionLines(pause) < 72` per `workflow-shape.test.ts:3576` and preserving or updating `workflow-shape.test.ts:1319`): when unreviewed, run a fenced bash command carrying literal `--point=build.plan` (`bkit counters max --point=build.plan`, satisfying `counter-prose-audit.test.ts:240-251`), create `build-decision-{RUN}-{DECISION}.md` (`From: plan`, `Question: PLAN_REVIEW`) and run `bkit decisions counts`, then run `bkit plans summary --plan="{PLAN_FILE}" --status="{STATUS}" --decision-file="{DECISION_FILE}"`, post the unstamped body via `bkit issues comment --post --purpose=attention --workflow=build --step-number=4 --step-title="Plan Summary" --file="{STATUS}" --issue="{ISSUE_ID}" --body-file="{PLAN_SUMMARY_FILE}"` (skipped when `ISSUE_ID` is empty, with `tracker.done = false` MCP fallback), and resolve Decision Pause (naming `[check this first]` points; headless runs `bkit decisions apply --by=headless` and continues). In § Decision Pause, add `plan` to `From:`, specify `PLAN_REVIEW` item composition (`A) Accept` / `B) Stop`, `Recommended: A) Accept — step 5: ...`), and exclude `From: plan` from step 5's `bkit ledgers append --ledger=decisions` (`status invocation --workflow=build --step={FROM_STEP}`) call
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: ensure § `Confirm Assumed Items` wording covers unreviewed plans alongside other assumed items while merging either way
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document build Step 4 plan summary / `PLAN_REVIEW` Decision Pause and ship Confirm Assumed Items coverage
  - **UPDATE:** `.bkit/instructions.md`: update mirrored workflow entries (`:12340, :12478, :15983`) and run `pnpm instructions:sync`; balance workflow prose so `pnpm bkit:text:ceiling check` passes exact equality
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: refresh render snapshot (`vitest run .bkit/core/engine/render -u`) so `render/trackers.test.ts` passes
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: refresh render snapshot (`vitest run .bkit/core/engine/render -u`) so `render/trackers.test.ts` passes
  - **DEPENDS ON:** 1, 4, 5
  - **DONE WHEN:** `bkit-build.md` wires literal `--point=build.plan`, `PLAN_REVIEW` pause creation, `plans summary`, and `issues comment --post --purpose=attention`, `bkit-ship.md` and `.bkit/core/.bkit/workflows.md` match, `.bkit/instructions.md`, render snapshots, `counter-prose-audit.test.ts`, and `pnpm bkit:text:ceiling check` all pass, and both `workflow-shape.test.ts` tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build wires plans summary and PLAN_REVIEW Decision Pause matching step-table routes` fails on `bkit-build.md` lacking `plans summary`, literal `--point=build.plan`, or `PLAN_REVIEW` pause wiring
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-ship Confirm Assumed Items covers unreviewed plans alongside other assumed items` fails on `bkit-ship.md` Confirm Assumed Items not covering unreviewed plans

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Add end-to-end CLI integration tests for plan summary, headless-to-owner confirmation, worktree discovery, tips, and summary verdict
  - **READ:** `docs/testing.md`: integration test tier and temporary consumer fixture helpers
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: add four real-CLI integration tests on temporary checkouts (including a git worktree checkout)
  - **DEPENDS ON:** 1, 2, 3, 4
  - **DONE WHEN:** all four real-CLI integration tests pass via `pnpm bkit:test:file .bkit/core/engine/commands/workflow/workflows.integration.test.ts`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `bkit plans summary on a converted plan with missing sections emits not in this plan and review command` fails on the CLI rejecting `plans summary` or omitting "not in this plan"
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply` fails on headless `From: plan` pause not appearing in `decisions pending` / `tips` or not clearing after `decisions apply --by=owner`
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row` fails on `workflows summary` returning `PASS` for a hand-ticked plan with no owner row
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply` fails on unmerged worktree build reviews being missed by `bkit tips` or `bkit plans unreviewed` from the main checkout

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Update schema and `#260` design docs, refresh `docs/capabilities.md`, rebuild `dist/`, re-render all host mirrors, and run scratch-consumer dogfood verification
  - **READ:** `docs/data-schema.md`: checkout records schema conventions
  - **READ:** `docs/architecture.md`: consumer integration model and host mirror locations
  - **READ:** `docs/technology.md`: build output (`dist/`) and `bkit:check:dist`
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: document optional `build.planReviewed` on `outcome` rows and `From: plan` / `point: "build.plan"` on `decision-answer` rows
  - **UPDATE:** `docs/data-schema.md`: document `build.planReviewed` and `build.plan` review state under § Checkout records
  - **UPDATE:** `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md`: note that the `bkit-manage` wave report reads pending plan-review counts from `bkit plans unreviewed` (structured output / global `--json`)
  - **UPDATE:** `docs/capabilities.md`: refresh capability graph (`pnpm bkit:graph:refresh` after staging new exports/imports, verified via `pnpm bkit:graph:check`)
  - **UPDATE:** `dist/cli.js`: compile engine outputs under `dist/` via `pnpm build`
  - **UPDATE:** `package.json`: seed `bkit.workflows.build.plan` via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/cli.md`: re-render installed `.bkit/` catalogs and host mirrors (`.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/`) via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/workflows.md`: re-render via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/jsonl.md`: re-render via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.agents/plugins/bkit/agents/bkit-plan-generate.md`: re-render rendered host prompts via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `docs/templates/bkit-plan.md`: re-render via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6, 7
  - **DONE WHEN:** `jsonl.md`, `docs/data-schema.md`, `#260` design doc, and `docs/capabilities.md` are updated (`pnpm bkit:graph:check` passes), `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, `node dist/cli.js check`, `pnpm bkit:gate:static-unit-integration`, and a fresh scratch-consumer `node dist/cli.js install --claude --cursor --codex --antigravity --opencode=openrouter` dogfood run all succeed with zero drift
  - **TEST FIRST:** n/a — documentation, generated capability graph, compiled build output, and rendered host mirrors; verified by `bkit:graph:check`, `bkit check`, full local gate suite, and dogfood run

<!-- bkit:task 8 end -->

<!-- bkit:group 2 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `node dist/cli.js check` pass.
- [ ] **Unit Suite:** `pnpm test:coverage:unit` passes with all new unit tests in Tasks 1–6 green.
- [ ] **Integration Suite:** `pnpm test:integration` passes with the four new CLI integration tests in `workflows.integration.test.ts` (Task 7) green.
- [ ] **Compiled Output & Host Mirrors:** `pnpm build` followed by `pnpm tsx .bkit/core/engine/cli.ts upgrade` leaves `bkit:check:dist`, `bkit:graph:check`, and `bkit check` clean across all five hosts.
- [ ] **Build Configuration:** All new tests use `*.test.ts` and `*.integration.test.ts` suffixes excluded from production `dist/` output by `tsconfig.json`.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Run `pnpm build && node dist/cli.js install --claude --cursor --codex --antigravity --opencode=openrouter` in a fresh scratch consumer under `tmp/`, inspect the rendered `bkit-build` workflow and `docs/templates/bkit-plan.md` across hosts, and run `node dist/cli.js plans summary` and `node dist/cli.js plans unreviewed` against a sample plan with and without `[check this first]` markers.
- [ ] **Step 2:** Verify in the scratch consumer that a headless `PLAN_REVIEW` pause surfaces in `bkit decisions pending`, `bkit tips`, and `bkit workflows summary` (`Verdict: CONCERNS`), and clears from `decisions pending` and `tips` after running the printed `bkit decisions apply --by=owner ... --answer=Q1=A` command.
