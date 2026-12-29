# Build Plan Review Reminders Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

The plan template defines three `👤 ✅ Human Confirmation` boxes (`Acceptance Scenario`, `Breaking Changes & Naming Review`, and `Open Questions & Assumptions`) and states in `🔒 Gate 1: Prerequisites Check` that a human must tick all three. Today no engine code checks them, `.bkit/core/workflows/bkit-build.md` never inspects them, and converted plans from issue text or free-form `.md` plans omit those sections altogether. As a result, features build and ship without the owner knowing a plan was never reviewed, and a box ticked by an agent or by hand with no recorded owner answer looks identical to an owner review.

Owner decisions `909-unticked-plan-boxes-asked-at-decision-pause` (27 November 2026) and `909-plan-review-reminders-not-a-stop` (10 December 2026) settle the approach: never block any workflow or unattended loop on a plan review, and instead surface non-invasive, engine-verified reminders across build, ship, `bkit tips`, `bkit stats`, and the upcoming `bkit-manage` wave report.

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

- **WHEN** build finishes Step 4 (`Plan Convert`) with a plan on disk **→ THEN** `bkit plans summary` composes a ~15-line plan summary comment (with `"not in this plan"` for missing sections, up to two `[check this first]` items, and the one-line review command) and build posts it on the issue before any code is written.
- **WHEN** the plan has no recorded `decision-answer` row with `by: owner` and an owner is present in a live session **→ THEN** build asks once at its existing Decision Pause (`From: plan`, `point: build.plan`), naming the `[check this first]` points directly, and continues on `Accept`.
- **WHEN** the plan has no recorded `decision-answer` row with `by: owner` and nobody is present (headless or `ask: false`) **→ THEN** `bkit decisions apply --by=headless` records `Accept (assumed)` and build continues immediately without stopping.
- **IF** a plan's confirmation boxes are ticked `[x]` by hand or by an agent with no `decision-answer` row carrying `by: owner` **→ THEN** the engine treats the plan as unreviewed, holds `build-summary.md` at `CONCERNS` leading with `"Built from a plan you haven't reviewed"`, and lists it under `## Decisions Taken Without You`.
- **WHEN** the owner runs the one-line review command from the issue comment (or confirms the item at ship's Confirm Assumed Items) **→ THEN** the engine appends a `decision-answer` row with `by: owner`, clearing the plan from `bkit decisions pending`, `bkit plans unreviewed`, and `bkit tips`.
- **WHEN** any workflow closes or `bkit stats` runs **→ THEN** `bkit tips` displays the count of plans waiting for the owner's review (omitted when 0) and `bkit stats` prints the `"built without your review: N of M"` trend from build outcome rows.

### Concrete Example

**Setup:** An owner triggers an unattended `/bkit-build #909` run (for example under GitHub Actions or `bkit-manage`) on a plan whose three human-confirmation boxes are unticked and whose `Open Questions & Assumptions` marks one assumption with `[check this first]`.

**Steps:**

1. Build completes Step 4 (`Plan Convert`) and runs `bkit plans summary` before any code is written → System prepares a ~15-line summary comment listing the narrative, success criteria, breaking changes, assumptions, the `[check this first]` assumption, and the one command `bkit decisions apply --by=owner --file="docs/plans/202612/logs/909-build-ignores-plan/build-decision-1-1.md" --answer=Q1=A`, and posts it to issue `#909`.
2. Build checks review state and enters Decision Pause (`From: plan`, `point: build.plan`) in headless mode → System records `Accept (assumed)` (`by: "headless"`, `assumed: true`) in `status.jsonl` and proceeds to Step 5 and Step 7 without waiting.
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
| `ASK_POINTS` includes `build.plan` with default `ask: true` and `max: 1` | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| `resolveDecisionTarget` maps build decision route `plan` to `build-plan-current` | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 1 |
| `bkit decisions route` accepts a settled `From: plan` pause and routes to Step 5 `build-plan-current` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| `extractPlanSummary` renders narrative, success criteria, breaking changes, assumptions, up to two `[check this first]` markers, and the one-line review command within ~15 lines | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 2 |
| `extractPlanSummary` prints `"not in this plan"` for missing sections on converted plans and states when no risky assumptions are marked | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 2 |
| `pendingPlanReviews` counts built plans lacking an owner `decision-answer` row and ignores hand-ticked `[x]` boxes | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 2 |
| `bkit plans unreviewed` emits `count` and per-plan review commands in machine-readable output | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 2 |
| `hasOwnerPlanReview` returns `false` when plan checkboxes are `[x]` without a `by: owner` `decision-answer` row | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 2 |
| `hasOwnerPlanReview` returns `true` when an owner `decision-answer` row supersedes an earlier headless `Accept (assumed)` row | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 2 |
| `buildSummary` holds build verdict at `CONCERNS` and leads with `"Built from a plan you haven't reviewed"` when no owner plan-review row exists | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 3 |
| `buildSummary` allows build verdict `PASS` when an owner `decision-answer` row confirms the plan review | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 3 |
| `buildSummary` lists an unreviewed plan under `## Decisions Taken Without You` even when plan checkboxes are ticked `[x]` | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 3 |
| `bkit workflows summary` marks a build from an unreviewed plan as `CONCERNS` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `tipsText` prints the pending plan-review count when unreviewed plans exist and omits it when count is zero | Unit | `.bkit/core/engine/checks/tips/index.test.ts` | 4 |
| `computePlanReviewStats` counts builds with `build.planReviewed === false` out of total builds recording `planReviewed` | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 4 |
| `renderStatsMarkdown` renders the `"built without your review: N of M"` trend line | Unit | `.bkit/core/engine/commands/stats.test.ts` | 4 |
| `bkit workflows close` records `build.planReviewed: false` on build outcome rows when the plan review was assumed and `true` when owner-reviewed | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| Real CLI `bkit plans summary` on a converted plan with missing sections emits `"not in this plan"` and the review command | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 5 |
| Real CLI headless `PLAN_REVIEW` pause records `Accept (assumed)`, appears in `bkit decisions pending` and `bkit tips`, and clears from both after `bkit decisions apply --by=owner` | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 5 |
| Real CLI `bkit workflows summary` holds at `CONCERNS` when plan checkboxes are hand-ticked without an owner `decision-answer` row | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 5 |
| Plan template Gate 1 wording states boxes record owner review and do not stop the build | Unit | `.bkit/core/engine/audits/templates/template-shape.test.ts` | 6 |
| `bkit-build.md` wires `plans summary` and `PLAN_REVIEW` Decision Pause matching `WORKFLOW_STEPS` and `DECISION_ROUTES` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**New CLI verbs, config keys, and telemetry fields (additive, non-breaking):**

- `bkit plans summary` and `bkit plans unreviewed` — new subcommands under the existing `bkit plans` noun (`.bkit/core/engine/commands/workflow/plans.ts`).
- `build.plan` — new ask-point key in `ASK_POINTS` / `bkit.workflows.build.plan` (default `{ ask: true, max: 1 }`) in `.bkit/core/engine/shared/settings.ts`.
- `From: plan` / `Question: PLAN_REVIEW` — new Decision Pause header values accepted by `bkit decisions route` (`.bkit/core/engine/commands/workflow/decisions.ts` and `step-table.ts`).
- `OutcomePayload.build.planReviewed` — optional boolean field on `.bkit/stats.jsonl` build `outcome` rows (`.bkit/core/engine/ledgers/telemetry.ts`).
- `[check this first]` — inline marker written by plan generators/converters on up to two assumptions or naming entries in a plan.

**Behaviour change:**

- A build from an unreviewed plan no longer returns `Verdict: PASS` in `build-summary.md`; it now returns `Verdict: CONCERNS` leading with `"Built from a plan you haven't reviewed"`. Existing builds already on disk are unaffected unless `bkit workflows summary` is re-run on them.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** The milestone manager workflow (`bkit-manage`) is not yet implemented in the repository; only its design document exists (`docs/plans/202611/260-milestone-orchestrator-autonomous-design.md`). This plan exposes the pending plan-review count through a machine-readable CLI command (`bkit plans unreviewed`) and updates the `#260` design document so the wave report reads it when built → If `bkit-manage` already lives in an unmerged branch with a different expected CLI contract, the wave-report integration will need a follow-up adapter.
- **Assumption:** Running `bkit decisions apply --by=owner --file="<decision-file>" --answer=Q1=A` after a headless build already recorded `Accept (assumed)` supersedes the earlier assumed row in the status fold without needing a separate `--reason-file` → If any downstream reader checks only the first `decision-answer` row instead of the last-appended fold winner, an owner confirmation run from the issue comment would not clear the assumed state.
- **Assumption:** Editing `.bkit/core/workflows/bkit-build.md`, `.bkit/core/prompts/bkit-plan-generate.md`, `.bkit/core/prompts/bkit-plan-update.md`, and `.bkit/core/prompts/bkit-build-plan-convert.md` stays within the word-count ceiling enforced by `agent-text-ceiling.test.ts` (or keeps edits word-neutral where needed) → If net word growth trips the ceiling, the build must tighten surrounding prose or request an owner-approved ceiling update.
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

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **Smallest alternative — Option C (three-line template wording change):** Drop or weaken the three "ticked by a human" Gate 1 lines in `.bkit/core/docs/templates/bkit-plan.md` so the template matches current unenforced behaviour. Leaves out the plan summary comment, `[check this first]` questions, honest `CONCERNS` verdict, ship confirmation, and running count across `bkit tips`, `bkit stats`, and `bkit-manage`. Gives up the owner sign-off promise entirely. **Not taken** — rejected by the owner on 21 November 2026 and superseded by owner decision `909-plan-review-reminders-not-a-stop` (`Decision order` step 2).
2. **Hard stop before build, at ship merge, or at release:** Refuse to start build, merge at ship, or cut a release until the owner ticks/confirms the plan. **Not taken** — rejected by owner decision `909-plan-review-reminders-not-a-stop` (`Decision order` step 1 and step 2), because stopping build or ship jams unattended `bkit-manage` local loops and stopping at release is too late for the review to matter.
3. **Separate plan-review ledger file and bespoke confirmation CLI vs reusing `build-decision-*.md` and `status.jsonl` `decision-answer` rows:** A separate ledger and CLI would duplicate pause folding, owner-only guardrails, and Ship's Confirm Assumed Items integration. **Taken: reuse `build-decision-{RUN}-{N}.md` + `decision-answer` rows (`From: plan`, `point: build.plan`)** (`Decision order` step 5, reinforced by goals `One home per fact` and `Engine over agents`, recorded as `909-plan-review-uses-decision-pause-rows`).
4. **Future phase recommendation:** Once `#260` (`/bkit-manage`) lands, wire its wave report to consume `bkit plans unreviewed --json` directly, and revisit Q1 (`#1210` post-review plan revisions) if edited plans need automatic re-review invalidation (`Decision order` step 5).

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| A session-start reminder is not part of this issue. | `Exempt` — explicitly excluded by issue `#909` § Constraints and non-goals (`docs/deferrals.jsonl` key `909-session-start-plan-review-reminder`). | Future issue if workflow-close tips and stats prove insufficient. |
| `Manual Verification` boxes stay advisory and are out of scope. | `Exempt` — explicitly excluded by issue `#909` § Constraints and non-goals (`docs/deferrals.jsonl` key `909-manual-verification-boxes-advisory`). | Remains advisory by design in `docs/templates/bkit-plan.md` § Manual Verification. |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| `bkit-build.md` Decision Pause step 5 fails to append an owner Accept to `docs/decisions.jsonl` because `build-decision` is not a registered step for `status invocation` | `docs/failures.jsonl` (`bkit-build-owner-accept-decision-row-unwritable`) | `.bkit/core/workflows/bkit-build.md` § Decision Pause, `.bkit/core/engine/commands/workflow/decisions.ts` | Keep separate — pre-existing bug on `build-decision` ledger appends; track in its own fix issue so `#909` stays focused on plan review reminders. |
| `bkit-build.md` lone `--fix-task` line reads as passing `--by=owner` on a headless `Fix now` | `docs/failures.jsonl` (`bkit-build-lone-fix-task-flag-reads-as-owner-stamp`) | `.bkit/core/workflows/bkit-build.md` § Decision Pause, `.bkit/core/engine/commands/workflow/decisions.ts` | Keep separate — unrelated to `PLAN_REVIEW` pauses (which never produce `Fix now` tasks). |
| Wire `/bkit-manage` wave report directly to `bkit plans unreviewed` | `#260` (`docs/plans/202611/260-milestone-orchestrator-autonomous-design.md`) | `bkit plans unreviewed` CLI surface | Keep deferred to `#260` implementation — `/bkit-manage` does not exist in the codebase yet; this plan ships the engine CLI and documents it in the `#260` design doc. |

## Security & Privacy

- [ ] **New API Route** — Not applicable (CLI-only, no HTTP routes).
- [ ] **New DB Table/Column** — Not applicable (no database).
- [ ] **Role-Gated Mutation** — Existing guardrail `decisions-apply-owner` in `.bkit/core/hooks/guardrails-tiers.js` already prevents agents from invoking `bkit decisions apply --by=owner` without owner authority; review state comes solely from `decision-answer` rows with `by: owner` (`.agents/rules.md` § Threat model).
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
| capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` § Register | covered | None — no new capability marker or bypass introduced. |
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
| Plan-review ask-point config (`build.plan`) | `.bkit/core/engine/shared/settings.ts` | `git grep -n "ASK_POINTS" .bkit/core/engine/`, read `settings.ts:87-111` | `settings.ts` — owns `ASK_POINTS` and `CONFIG_DEFAULTS.asks` for all workflow ask points | EXTEND | Add `"build.plan"` to `ASK_POINTS` with default `{ ask: true, max: 1 }` so `bkit counters max --point=build.plan` works identically to other pauses. |
| Decision Pause routing for `From: plan` | `.bkit/core/engine/commands/workflow/step-table.ts` | `git grep -n "resolveDecisionTarget" .bkit/core/engine/`, read `step-table.ts:240-292` | `step-table.ts` — owns `DECISION_ROUTES` mapping decision routes to build steps | EXTEND | Add `plan: "build-plan-current"` under `DECISION_ROUTES.build.routes`. |
| Decision Pause CLI (`From: plan`, `apply --by=owner/headless`, `pending`) | `.bkit/core/engine/commands/workflow/decisions.ts` | Read `decisions.ts:184-186, 1050-1676` | `decisions.ts` — owns `ROUTE_FROMS`, `decisions apply`, `decisions route`, `decisions pending` | EXTEND | Add `"plan"` to `ROUTE_FROMS` so `From: plan` pauses route through the existing Decision Pause and `decisions pending` machinery. |
| Authoritative owner plan-review check (`hasOwnerPlanReview`) | `.bkit/core/engine/commands/workflow/open-decision.ts` | Read `open-decision.ts:1-200` | `open-decision.ts` — canonical pure reader of decision files and `status.jsonl` `decision-answer` rows, imported by `decisions.ts`, `summary.ts`, `workflows.ts` | EXTEND | Add `hasOwnerPlanReview` here so `summary.ts`, `workflows.ts`, `plans.ts`, and `tips.ts` share one owner-review predicate with no import cycles. |
| Plan summary builder and pending review listing (`bkit plans summary`, `bkit plans unreviewed`) | `.bkit/core/engine/commands/workflow/plans.ts` | Read `plans.ts:1-257`, `docs/capabilities.md` | `plans.ts` — owns `bkit plans` CLI noun and plan markdown section parsing | EXTEND | Add `extractPlanSummary`, `pendingPlanReviews`, and the `summary` and `unreviewed` verbs under `plansCommand`. |
| Build summary honest `CONCERNS` verdict and `Decisions Taken Without You` entry | `.bkit/core/engine/commands/workflow/summary.ts` | Read `summary.ts:550-905` | `summary.ts` — owns `buildSummary`, `CONCERNS` reasons, and `## Decisions Taken Without You` | EXTEND | Check `hasOwnerPlanReview`; hold unreviewed builds at `CONCERNS` leading with `"Built from a plan you haven't reviewed"` and list under `## Decisions Taken Without You`. |
| Workflow summary/close wiring and outcome `build.planReviewed` | `.bkit/core/engine/commands/workflow/workflows.ts` | Read `workflows.ts:1635-1660, 2320-2370` | `workflows.ts` — invokes `buildSummary` and writes `outcome` rows at `workflows close` | EXTEND | Pass plan-review state to `buildSummary` and record `planReviewed` on build `outcome` rows. |
| Outcome telemetry schema (`build.planReviewed`) | `.bkit/core/engine/ledgers/telemetry.ts` | Read `telemetry.ts:615-710` | `telemetry.ts` — owns `BuildBlock`, `OutcomePayload`, and schema validation | EXTEND | Add optional `planReviewed?: boolean` to `BuildBlock` and validate it as optional boolean. |
| Workflow-close running count in `bkit tips` | `.bkit/core/engine/commands/tips.ts` | Read `tips.ts:1-28`, `checks/tips/index.ts:1-60` | `tips.ts` — owns `tipsText`, already prepends `disk.ts` notes outside the setup-tip cap | EXTEND | Prepend the pending plan-review count line from `pendingPlanReviews(tipsBase(cwd))` when count > 0. |
| `bkit stats` unreviewed build trend | `.bkit/core/engine/commands/analysis.ts`, `.bkit/core/engine/commands/stats.ts` | Read `analysis.ts:135-160`, `stats.ts:80-140` | `analysis.ts` (`RunFigures`) and `stats.ts` (`renderStatsMarkdown`) — own all stats computations and markdown rendering | EXTEND | Add `computePlanReviewStats` in `analysis.ts` and render `"built without your review: N of M"` in `stats.ts`. |
| Plan template Gate 1 wording and prompt `[check this first]` guidance | `.bkit/core/docs/templates/bkit-plan.md`, `.bkit/core/prompts/bkit-plan-generate.md`, `.bkit/core/prompts/bkit-plan-update.md`, `.bkit/core/prompts/bkit-build-plan-convert.md` | Read all four source files | Existing canonical template and prompt sources | EXTEND | Update Gate 1 wording and instruct plan writers/converters to mark up to two riskiest assumptions or names with `[check this first]`. |
| Build and ship workflow wiring | `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-ship.md` | Read `bkit-build.md:180-320, 560-600`, `bkit-ship.md:375-410` | Existing canonical workflow sources | EXTEND | Wire `bkit plans summary` + issue comment + `PLAN_REVIEW` Decision Pause into `bkit-build.md`; confirm `bkit-ship.md` Confirm Assumed Items covers unreviewed plans. |

## Architecture & Component Changes

All changes extend existing modules inside `.bkit/core/engine/`, `.bkit/core/workflows/`, `.bkit/core/prompts/`, and `.bkit/core/docs/templates/`. No new source files or dependencies are added.

**Ledger rows:** `909-plan-review-uses-decision-pause-rows`, `909-session-start-plan-review-reminder`, `909-manual-verification-boxes-advisory`

### Database Migrations

None — bkit has no database (`docs/data-schema.md` § Functions).

### Engine — Decision Pause & Plan Review State

#### [MODIFY] `.bkit/core/engine/shared/settings.ts`

- **Existence Check:** File exists (458 lines).
- Add `"build.plan"` to `ASK_POINTS` and add its default `{ ask: true, max: 1 }` to `CONFIG_DEFAULTS.asks`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/step-table.ts`

- **Existence Check:** File exists (470 lines).
- Add `plan: "build-plan-current"` to `DECISION_ROUTES.build.routes` so a settled `From: plan` Decision Pause routes deterministically to Step 5.

#### [MODIFY] `.bkit/core/engine/commands/workflow/decisions.ts`

- **Existence Check:** File exists (1676 lines).
- Add `"plan"` to `ROUTE_FROMS` and route settled `From: plan` pauses to `"plan"` (`build-plan-current`). Verify `decisions apply --by=owner --answer=Q1=A` clears an earlier headless `Accept (assumed)` row in the status fold.

#### [MODIFY] `.bkit/core/engine/commands/workflow/open-decision.ts`

- **Existence Check:** File exists (1196 lines).
- Export `hasOwnerPlanReview(read, statusRel, decisionFiles)` which returns `true` only when a `From: plan` / `Question: PLAN_REVIEW` decision file's folded `Q1` answer has `by === "owner"` and `assumed === false` (ignoring `[x]` checkboxes in the plan file).

#### [MODIFY] `.bkit/core/engine/commands/workflow/plans.ts`

- **Existence Check:** File exists (257 lines).
- Export `extractPlanSummary(planText, opts)` to parse `Narrative`, `Success Criteria`, `Breaking Changes & Naming Review`, `Open Questions & Assumptions`, and up to two `[check this first]` lines, filling missing sections with `"not in this plan"`, noting when no risky assumptions are marked, and appending the one-line `bkit decisions apply --by=owner ... --answer=Q1=A` command (~15 lines total).
- Export `pendingPlanReviews(root)` to scan `docs/plans/*/logs/*/status.jsonl` and return every built/active plan lacking an owner `decision-answer` row (`{ fid, month, plan, decisionFile, command }`), resilient to malformed lines.
- Add `plans summary` (writes comment file via `commentFileOf` and emits `comment`, `commentFile`, `reviewed`, `checkFirst`) and `plans unreviewed` (emits `count`, `plans`) verbs to `plansCommand`.

### Engine — Build Summary, Tips, Stats & Telemetry

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** File exists (1101 lines).
- Accept optional `planReviewed?: boolean` on `SummaryInput` (for `workflow === "build"`). When `planReviewed === false`, prepend `"Built from a plan you haven't reviewed"` to `concerns` (so verdict is at most `CONCERNS`, never `PASS`), and ensure `## Decisions Taken Without You` lists the unreviewed plan (via its `build.plan` choice row, with a fallback line if no choice row exists).

#### [MODIFY] `.bkit/core/engine/ledgers/telemetry.ts`

- **Existence Check:** File exists (2629 lines).
- Add optional `planReviewed?: boolean` to `BuildBlock` and validate it when present.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** File exists (3352 lines).
- In `workflows summary`, compute `planReviewed` via `hasOwnerPlanReview` for `workflow === "build"` and pass it to `buildSummary`.
- In `workflows close`, populate `build.planReviewed` on the build `outcome` row.

#### [MODIFY] `.bkit/core/engine/commands/tips.ts`

- **Existence Check:** File exists (28 lines).
- In `tipsText`, resolve `base = tipsBase(cwd)` and, when `pendingPlanReviews(base).length > 0`, prepend a plain-English reminder line (e.g. `Plans waiting for your review: N — run \`bkit plans unreviewed\` to see them.`) outside the setup-tip cap. Never crashes on malformed status files.

#### [MODIFY] `.bkit/core/engine/commands/analysis.ts` and `.bkit/core/engine/commands/stats.ts`

- **Existence Check:** Both files exist (`analysis.ts` 867 lines, `stats.ts` 299 lines).
- Add `computePlanReviewStats(rows)` in `analysis.ts` (counting build outcome rows where `build?.planReviewed === false` vs total build outcome rows where `typeof build?.planReviewed === "boolean"`) and include `planReview` in `RunFigures`.
- In `stats.ts` `runFigureSections`, render a `### Plan review` section showing `"built without your review: N of M"` when `M > 0`.

### Templates, Prompts, Workflows & Host Mirrors

#### [MODIFY] `.bkit/core/docs/templates/bkit-plan.md`

- **Existence Check:** File exists (385 lines).
- Update `🔒 Gate 1: Prerequisites Check` lines 179–181 so they state that the boxes record the owner's review, do not stop the build, and that only a recorded owner `decision-answer` row counts as reviewed.

#### [MODIFY] `.bkit/core/prompts/bkit-plan-generate.md`, `.bkit/core/prompts/bkit-plan-update.md`, `.bkit/core/prompts/bkit-build-plan-convert.md`

- **Existence Check:** All three files exist.
- Instruct `bkit-plan-generate` and `bkit-build-plan-convert` to mark up to two riskiest assumptions or names with `[check this first]` (and promote up to two `Dropped` items from a newer revision comment per Q2 default A), and instruct `bkit-plan-update` to preserve existing `[check this first]` markers.

#### [MODIFY] `.bkit/core/workflows/bkit-build.md` and `.bkit/core/workflows/bkit-ship.md`

- **Existence Check:** Both files exist.
- In `bkit-build.md`, after Step 4 (`Plan Convert`) produces a valid plan and before Step 5/7: run `bkit plans summary`, post the prepared comment via `bkit issues comment --post` (skipped when `ISSUE_ID` is empty), and if `reviewed` is `false`, enter **Decision Pause** with `PAUSE_QUESTION = PLAN_REVIEW`, `From: plan`, `PAUSE_POINT = build.plan`, naming the `[check this first]` points directly. Headless runs take `Accept (assumed)` and continue immediately.
- In `bkit-ship.md` § `Confirm Assumed Items`, ensure wording covers unreviewed plans alongside other assumed items while keeping ship non-blocking.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None — all changes extend existing commands, templates, prompts, and workflows without replacing any artifact.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Already appended `909-plan-review-uses-decision-pause-rows` during planning. |
| `docs/deferrals.jsonl` | Already appended `909-session-start-plan-review-reminder` and `909-manual-verification-boxes-advisory` during planning. |
| `.bkit/core/.bkit/cli.md` | Document `bkit plans summary` and `bkit plans unreviewed` flags, outputs, and exit codes. |
| `.bkit/core/.bkit/workflows.md` | Update build Step 4 / Decision Pause and ship Confirm Assumed Items entries for plan review reminders. |
| `.bkit/core/.bkit/jsonl.md` | Document optional `build.planReviewed` on `outcome` rows and `From: plan` / `point: "build.plan"` on `decision-answer` rows. |
| `docs/data-schema.md` | Document `build.planReviewed` and `build.plan` review state under § Checkout records. |
| `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` | Note that the `bkit-manage` wave report reads pending plan-review counts from `bkit plans unreviewed`. |

## Rollback Strategy

Code-only — `git revert` sufficient. All schema additions (`OutcomePayload.build.planReviewed`, `point: "build.plan"`, `From: plan`) are strictly additive and ignored by older readers.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Engine plan-review state, summary, verdict, tips, stats, and CLI integration

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add `build.plan` ask point and `From: plan` Decision Pause routing
  - **READ:** `docs/architecture.md`: package boundaries and engine file placement
  - **READ:** `docs/testing.md`: unit test tier and naming conventions
  - **UPDATE:** `ASK_POINTS` in `.bkit/core/engine/shared/settings.ts`: add `"build.plan"` and default `{ ask: true, max: 1 }` in `CONFIG_DEFAULTS`
  - **UPDATE:** `DECISION_ROUTES` in `.bkit/core/engine/commands/workflow/step-table.ts`: map build route `plan` to `build-plan-current`
  - **UPDATE:** `ROUTE_FROMS` in `.bkit/core/engine/commands/workflow/decisions.ts`: accept `From: plan` and route settled `From: plan` pauses to `plan` (`build-plan-current`)
  - **DONE WHEN:** `ASK_POINTS` contains `build.plan`, `resolveDecisionTarget("build", "plan", undefined)` returns `build-plan-current`, `bkit decisions route` routes a settled `From: plan` pause to Step 5, and all three unit tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/settings.test.ts` `includes build.plan in ASK_POINTS with ask true by default` fails on `build.plan` being absent from `ASK_POINTS` and `readBkitConfig` asks
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `resolves build decision route plan to build-plan-current` fails on `resolveDecisionTarget` returning undefined for route `plan`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `routes a settled From: plan pause to build-plan-current` fails on `decisions route` rejecting `From: plan` with usage exit 2

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Add owner plan-review predicate, plan summary builder, and `bkit plans summary` / `bkit plans unreviewed`
  - **READ:** `docs/security.md`: CLI input validation and untrusted plan text handling
  - **READ:** `docs/testing.md`: unit test tier and naming conventions
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.ts`: export `hasOwnerPlanReview` checking folded `From: plan` / `Question: PLAN_REVIEW` `decision-answer` rows for `by === "owner"` and `assumed === false`, ignoring `[x]` checkboxes in the plan file
  - **UPDATE:** `plansCommand` in `.bkit/core/engine/commands/workflow/plans.ts`: export `extractPlanSummary` (~15-line comment with `"not in this plan"` for missing sections, up to two `[check this first]` items or explicit none-marked line, and one-line `bkit decisions apply --by=owner` command), export `pendingPlanReviews`, and add `summary` and `unreviewed` CLI verbs
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `hasOwnerPlanReview`, `extractPlanSummary`, `pendingPlanReviews`, `bkit plans summary`, and `bkit plans unreviewed` are implemented and all six unit tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `extractPlanSummary renders narrative, criteria, breaking changes, assumptions, up to two check-this-first markers, and review command` fails on `extractPlanSummary` being unimplemented or missing the review command
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `extractPlanSummary prints not in this plan for missing sections and notes when no risky assumptions are marked` fails on missing sections being silently omitted instead of printing "not in this plan"
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `pendingPlanReviews counts built plans without an owner decision-answer row and ignores hand-ticked boxes` fails on `pendingPlanReviews` missing or counting ticked boxes as reviewed
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `bkit plans unreviewed prints count and per-plan review commands` fails on `plans unreviewed` verb being unknown
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `hasOwnerPlanReview returns false for ticked plan boxes with no owner decision-answer row` fails on `hasOwnerPlanReview` not existing or trusting checkboxes
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `hasOwnerPlanReview returns true after owner records a decision-answer row even if an earlier headless row was assumed` fails on an earlier assumed row not being superseded by a later owner row

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Hold unreviewed builds at `CONCERNS` in `build-summary.md` and record `build.planReviewed` on build outcome rows
  - **READ:** `docs/data-schema.md`: checkout JSONL records and `.bkit/stats.jsonl` outcome rows
  - **READ:** `docs/testing.md`: unit test tier and naming conventions
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: accept `planReviewed?: boolean` on `SummaryInput`; when `false` for `workflow === "build"`, lead verdict reasons with `"Built from a plan you haven't reviewed"`, hold verdict at `CONCERNS`, and list the unreviewed plan under `## Decisions Taken Without You`
  - **UPDATE:** `BuildBlock` in `.bkit/core/engine/ledgers/telemetry.ts`: add optional `planReviewed?: boolean` and validate it on outcome rows
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: pass `hasOwnerPlanReview` result into `buildSummary` at `workflows summary` and write `build.planReviewed` at `workflows close`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** unreviewed builds produce `Verdict: CONCERNS` leading with `"Built from a plan you haven't reviewed"` and record `build.planReviewed` on outcome rows, owner-reviewed builds can still reach `PASS`, and all five unit tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `holds build verdict at CONCERNS and leads with Built from a plan you haven't reviewed when no owner answer exists` fails on `buildSummary` returning `PASS` without "Built from a plan you haven't reviewed"
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `allows build verdict PASS when owner recorded a plan review decision-answer row` fails on `buildSummary` not accepting `planReviewed: true`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `lists unreviewed plan under Decisions Taken Without You even when boxes in the plan are ticked` fails on `## Decisions Taken Without You` printing `None` for an unreviewed build
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows summary marks a build from an unreviewed plan as CONCERNS` fails on `workflows summary` returning `PASS` for a build with no owner plan-review row
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows close records build planReviewed false when assumed and true when owner reviewed` fails on build outcome rows omitting `build.planReviewed`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Surface pending plan reviews in `bkit tips` and unreviewed build trend in `bkit stats`
  - **READ:** `docs/testing.md`: unit test tier and naming conventions
  - **UPDATE:** `tipsText` in `.bkit/core/engine/commands/tips.ts`: prepend the pending plan-review count line from `pendingPlanReviews(tipsBase(cwd))` when count > 0, outside the setup-tip cap
  - **UPDATE:** `RunFigures` in `.bkit/core/engine/commands/analysis.ts`: add `computePlanReviewStats` counting unreviewed builds out of total builds recording `build.planReviewed`
  - **UPDATE:** `renderStatsMarkdown` in `.bkit/core/engine/commands/stats.ts`: render `"built without your review: N of M"` under `### Plan review`
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `tipsText` shows the running count whenever unreviewed plans exist and omits it at 0, `bkit stats` renders `"built without your review: N of M"`, and all three unit tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/index.test.ts` `tipsText prints pending plan review count when unreviewed plans exist and omits it when count is zero` fails on `tipsText` omitting the pending plan-review count line
    - `.bkit/core/engine/commands/analysis.test.ts` `computePlanReviewStats counts unreviewed builds out of total builds recording planReviewed` fails on `computePlanReviewStats` not being exported or returning wrong counts
    - `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown renders built without your review N of M trend` fails on rendered stats markdown omitting "built without your review:"

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Add end-to-end CLI integration tests for plan summary, headless-to-owner review confirmation, ship pending, tips, and summary verdict
  - **READ:** `docs/testing.md`: integration test tier and temporary consumer fixture helpers
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: add three CLI integration tests invoking the real CLI on temporary checkouts
  - **DEPENDS ON:** 4
  - **DONE WHEN:** all three real-CLI integration tests pass via `pnpm bkit:test:file .bkit/core/engine/commands/workflow/workflows.integration.test.ts`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `bkit plans summary on a converted plan with missing sections emits not in this plan and review command` fails on the CLI rejecting `plans summary` or omitting "not in this plan"
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply` fails on headless `From: plan` pause not appearing in `decisions pending` / `tips` or not clearing after `decisions apply --by=owner`
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row` fails on `workflows summary` returning `PASS` for a hand-ticked plan with no owner row

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Plan template, prompts, workflows, documentation, and rendered mirrors

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Update plan template Gate 1 wording and plan-writer prompts for `[check this first]` markers
  - **READ:** `docs/testing.md`: rule-pinning vs prose-pinning guard guidelines
  - **UPDATE:** `.bkit/core/docs/templates/bkit-plan.md`: update `🔒 Gate 1: Prerequisites Check` so the three confirmation items state that boxes record owner review, do not stop the build, and only a recorded owner `decision-answer` row counts as reviewed
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-generate.md`: instruct the plan writer to mark up to two riskiest assumptions or names with `[check this first]`
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: instruct the editor to preserve `[check this first]` markers
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-convert.md`: instruct the converter to mark up to two riskiest assumptions or names with `[check this first]` (promoting up to two `Dropped` items from a newer revision comment)
  - **DONE WHEN:** template Gate 1 wording matches non-blocking reminder behaviour, all three prompts carry `[check this first]` guidance within the agent-text ceiling, and `template-shape.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/template-shape.test.ts` `plan template Gate 1 states confirmation boxes record owner review and do not stop the build` fails on Gate 1 still describing the boxes as hard human-tick prerequisites

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Wire plan summary comment and `PLAN_REVIEW` Decision Pause into `bkit-build.md`, confirm `bkit-ship.md`, and update `.bkit/core/.bkit/workflows.md`
  - **READ:** `docs/architecture.md`: canonical workflow sources vs rendered host mirrors
  - **READ:** `docs/testing.md`: workflow-shape audit tests
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: after Step 4 (`Plan Convert`) and before Step 5/7, call `bkit plans summary`, post the comment via `bkit issues comment --post` when `ISSUE_ID` is non-empty, and when `reviewed` is `false` enter **Decision Pause** (`PAUSE_QUESTION = PLAN_REVIEW`, `From: plan`, `PAUSE_POINT = build.plan`) naming `[check this first]` points; headless records `Accept (assumed)` and continues without waiting
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: ensure § `Confirm Assumed Items` wording covers unreviewed plans alongside other assumed items while merging either way
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document build Step 4 plan summary / `PLAN_REVIEW` Decision Pause and ship Confirm Assumed Items coverage
  - **DEPENDS ON:** 1, 2, 6
  - **DONE WHEN:** `bkit-build.md` wires `plans summary` and `PLAN_REVIEW` Decision Pause, `bkit-ship.md` and `.bkit/core/.bkit/workflows.md` match, and `workflow-shape.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build wires plans summary and PLAN_REVIEW Decision Pause matching step-table routes` fails on `bkit-build.md` lacking `plans summary` or `PLAN_REVIEW` pause wiring

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Sync CLI catalog and update schema and `#260` design documentation
  - **READ:** `docs/data-schema.md`: checkout records schema conventions
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate command catalog via `pnpm cli:sync` so `bkit plans summary` and `bkit plans unreviewed` appear
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: document optional `build.planReviewed` on `outcome` rows and `From: plan` / `point: "build.plan"` on `decision-answer` rows
  - **UPDATE:** `docs/data-schema.md`: document `build.planReviewed` and `build.plan` review state under § Checkout records
  - **UPDATE:** `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md`: note that the `bkit-manage` wave report reads pending plan-review counts from `bkit plans unreviewed`
  - **DEPENDS ON:** 2, 3, 7
  - **DONE WHEN:** `cli.md`, `jsonl.md`, `docs/data-schema.md`, and `#260` design doc reflect the new commands and fields, and `pnpm bkit:gate:static` passes prose, table, and contract checks
  - **TEST FIRST:** n/a — documentation-only update; CLI and schema contracts are verified by unit tests in Tasks 1-4 and static doc-sync checks

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Rebuild `dist/`, re-render all host mirrors, and run scratch-consumer dogfood verification
  - **READ:** `docs/architecture.md`: consumer integration model and host mirror locations
  - **READ:** `docs/technology.md`: build output (`dist/`) and `bkit:check:dist`
  - **UPDATE:** `dist/cli.js`: compile engine outputs under `dist/` via `pnpm build`
  - **UPDATE:** `.bkit/cli.md`: re-render installed `.bkit/` catalogs and host mirrors (`.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/`) via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/workflows.md`: re-render via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/jsonl.md`: re-render via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.agents/plugins/bkit/agents/bkit-plan-generate.md`: re-render rendered host prompts via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `docs/templates/bkit-plan.md`: re-render via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DEPENDS ON:** 5, 6, 7, 8
  - **DONE WHEN:** `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, `node dist/cli.js check`, `pnpm bkit:gate:static-unit-integration`, and a fresh scratch-consumer `node dist/cli.js install --claude --cursor --codex --antigravity --opencode=anthropic` dogfood run all succeed with zero drift
  - **TEST FIRST:** n/a — generated build output and rendered host mirrors; verified by `bkit check`, full local gate suite, and dogfood run

<!-- bkit:task 9 end -->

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
- [ ] **Unit Suite:** `pnpm test:coverage:unit` passes with all new unit tests in Tasks 1–4 and 6–7 green.
- [ ] **Integration Suite:** `pnpm test:integration` passes with the three new CLI integration tests in `workflows.integration.test.ts` green.
- [ ] **Compiled Output & Host Mirrors:** `pnpm build` followed by `pnpm tsx .bkit/core/engine/cli.ts upgrade` leaves `bkit:check:dist` and `bkit check` clean across all five hosts.
- [ ] **Build Configuration:** All new tests use `*.test.ts` and `*.integration.test.ts` suffixes excluded from production `dist/` output by `tsconfig.json`.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Run `pnpm build && node dist/cli.js install --claude --cursor --codex --antigravity --opencode=anthropic` in a fresh scratch consumer under `tmp/`, inspect the rendered `bkit-build` workflow and `docs/templates/bkit-plan.md` across hosts, and run `node dist/cli.js plans summary` and `node dist/cli.js plans unreviewed` against a sample plan with and without `[check this first]` markers.
- [ ] **Step 2:** Verify in the scratch consumer that a headless `PLAN_REVIEW` pause surfaces in `bkit decisions pending`, `bkit tips`, and `bkit workflows summary` (`Verdict: CONCERNS`), and clears from `decisions pending` and `tips` after running the printed `bkit decisions apply --by=owner ... --answer=Q1=A` command.
