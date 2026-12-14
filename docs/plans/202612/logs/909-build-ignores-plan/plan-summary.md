Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 5 deferral(s) from this run remain open

## Decisions Taken Without You

- `909-plan-review-uses-decision-pause-rows`. Decided by step 5.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/909-build-ignores-plan/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/909-build-ignores-plan/plan-v1-draft.md`, `docs/plans/202612/logs/909-build-ignores-plan/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/909-build-ignores-plan/related-deferrals.md`, `docs/plans/202612/logs/909-build-ignores-plan/related-failures.md`, `docs/plans/202612/logs/909-build-ignores-plan/plan-related-issues.md` |
| plan-review | CONCERNS | 17 | 1 | `docs/plans/202612/logs/909-build-ignores-plan/plan-review-1.md`, `docs/plans/202612/logs/909-build-ignores-plan/plan-review-2.md`, `docs/plans/202612/logs/909-build-ignores-plan/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/909-build-ignores-plan/plan-v2-reviewed.md`, `docs/plans/202612/logs/909-build-ignores-plan/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/909-build-ignores-plan/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/909-build-ignores-plan/plan-v1-draft.md`, `docs/plans/202612/logs/909-build-ignores-plan/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/909-build-ignores-plan/related-deferrals.md`, `docs/plans/202612/logs/909-build-ignores-plan/related-failures.md`, `docs/plans/202612/logs/909-build-ignores-plan/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/909-build-ignores-plan/plan-review-1.md`, `docs/plans/202612/logs/909-build-ignores-plan/plan-review-2.md`, `docs/plans/202612/logs/909-build-ignores-plan/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/909-build-ignores-plan/plan-v2-reviewed.md`, `docs/plans/202612/logs/909-build-ignores-plan/plan-update-check.md` |

## Acceptance Scenario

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

## Open Questions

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
  - Default if unanswered: the plan assumes A
- **Q2 — Surfacing a revision comment's Dropped list:** When an agent posts a plan-revision change comment with a `Dropped` list, should the plan summary call out those dropped items as "check this first" points? → Owner resolves at Gate 1 (or accepts the default).
  - A) Have the plan converter (`bkit-build-plan-convert`) promote up to two items from a newer revision comment's `Dropped` list into `[check this first]` markers when it updates the plan — reuses the single marker mechanism across all plan sources with no comment-parsing code in the summary builder.
  - B) Have the engine's summary builder parse issue-comment JSON directly to extract `### Dropped` lists — works even if conversion did not run, but couples a pure plan reader to tracker comment formats.
  - Recommended: A) Have the plan converter promote `Dropped` items into `[check this first]` markers — step 5: reuses one marker contract with fewer moving parts.
  - Default if unanswered: the plan assumes A
- **Q3 — Default ask setting for plan review (`build.plan`):** Earlier owner decision `1136-non-grill-ask-defaults-false` set all seven existing non-grill ask points to default to not asking (`ask: false`), while `#909` owner decisions (`909-unticked-plan-boxes-asked-at-decision-pause` and `909-plan-review-reminders-not-a-stop`) say attended builds ask the owner once about an unreviewed plan and unattended runs record assumed acceptance. Should new installs default `build.plan` to asking in attended sessions (`ask: true`) as an explicit carve-out alongside `design.grill`, or follow the `ask: false` default? → Owner resolves at Gate 1 (or accepts the default).
  - A) Default `build.plan` to `ask: true` (max 1) as an explicit carve-out from `1136-non-grill-ask-defaults-false` — matches `#909` Success Criterion #2 so attended builds ask the owner once about `[check this first]` points while headless/unattended runs still record `Accept (assumed)` without waiting; `bkit install` / `bkit upgrade` seeds `plan: { ask: true, maxAttempts: 1 }` under `bkit.workflows.build` in `package.json`.
  - B) Default `build.plan` to `ask: false` (max 1) following `1136-non-grill-ask-defaults-false` — keeps `design.grill` as the only `ask: true` default, but attended builds would silently record `Accept (assumed)` unless a consumer opts in via `package.json`.
  - Recommended: A) Default `build.plan` to `ask: true` (max 1) — step 2: follows the newer, more specific `#909` owner decisions (`909-unticked-plan-boxes-asked-at-decision-pause` and `909-plan-review-reminders-not-a-stop`) that require attended builds to ask once.
  - Default if unanswered: the plan assumes A

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #909
```

Or, to address the reasons first: `/bkit-plan #909`
