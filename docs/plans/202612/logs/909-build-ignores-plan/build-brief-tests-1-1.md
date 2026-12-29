# Brief: group 1 — Plan-review predicate, plan summary/unreviewed CLI, honest build verdict, telemetry, tips, and stats (tests)

Plan: Build Plan Review Reminders Implementation Plan

## Why and what

### Context

The plan template defines three `👤 ✅ Human Confirmation` boxes (`Acceptance Scenario`, `Breaking Changes & Naming Review`, and `Open Questions & Assumptions`) and states in `🔒 Gate 1: Prerequisites Check` that a human must tick all three. Today no engine code checks them, `.bkit/core/workflows/bkit-build.md` never inspects them, and converted plans from issue text or free-form `.md` plans omit those sections altogether. As a result, features build and ship without the owner knowing a plan was never reviewed, and a box ticked by an agent or by hand with no recorded owner answer looks identical to an owner review.

Owner decisions `909-unticked-plan-boxes-asked-at-decision-pause` (27 November 2026) and `909-plan-review-reminders-not-a-stop` (10 December 2026) settle the approach: never block any workflow or unattended loop on a plan review, and instead surface non-invasive, engine-verified reminders across build, ship, `bkit tips`, `bkit stats`, and the upcoming `bkit-manage` wave report. Note that `.bkit/core/prompts/bkit-build-plan-tasks.md:31, 41` already forbids build task agents from editing the plan file or ticking plan confirmation boxes, so no edit is needed there. Setting `build.plan` to default `{ ask: true, max: 1 }` is an explicit carve-out from owner decision `1136-non-grill-ask-defaults-false` (which defaults the seven existing non-grill ask points to `ask: false` while keeping `design.grill` at `ask: true`), driven by the `#909` owner decisions requiring attended builds to ask once; `Q3` below asks the owner to confirm this default.

**Related Issues:**

- `#260 — Feature: Coordinate milestone workstreams with /bkit-manage (open) — https://github.com/cbartens/bkit/issues/260`
- `#1001 — Build: the engine routes the Decision Pause answer (closed) — https://github.com/cbartens/bkit/issues/1001`
- `#1082 — Area: Independent review, verification and recovery (open) — https://github.com/cbartens/bkit/issues/1082`
- `#1172 — Word agent instructions as what to do, not how a cheat would act (closed) — https://github.com/cbartens/bkit/issues/1172`
- `#1210 — Plan revisions: edit in place, then post a change comment (closed) — https://github.com/cbartens/bkit/issues/1210`

---

### Narrative

Build never stops for a plan review. Every report says plainly which plans the owner has not reviewed, reviewing one takes a minute, and a plan counts as reviewed only when the run has a recorded owner answer for it.

### Success Criteria

1. **Plan summary with specific review points on the issue:** Once the plan exists and before any code is written, build posts one comment of about 15 lines stating what the feature does, what "done" means, renames and breaking changes, assumptions, up to two `[check this first]` points marked by the plan writer (or an explicit line that none are marked), `"not in this plan"` for any missing section (including converted issue-text or `.md` plans), and the one command that records the owner's review.
2. **Non-blocking attended and unattended review flow:** Attended build asks once at its existing Decision Pause, naming the `[check this first]` points directly; unattended runs (`bkit-manage`, GitHub Actions, `ask: false`) record `Accept (assumed)` and continue without waiting; ship's Confirm Assumed Items lists an unreviewed plan alongside other assumed items and merges either way.
3. **Engine-verified review state and honest build verdict:** Review state comes solely from `decision-answer` rows with `by: owner` (a ticked `[x]` box without such a row counts as unreviewed); a build from an unreviewed plan never gets a clean `PASS` — `build-summary.md` leads with `"Built from a plan you haven't reviewed"`, holds verdict at `CONCERNS`, and lists the unreviewed plan under `## Decisions Taken Without You`.
4. **One running count across reports:** The engine exposes the count of plans waiting for the owner's review to `bkit tips` at every workflow close, to `bkit stats` as a trend (`"built without your review: N of M"`), and to a machine-readable CLI command (`bkit plans unreviewed`) for the `bkit-manage` wave report, with zero push notifications.
5. **Template and cross-host parity:** The plan template's Gate 1 wording states that the boxes record the owner's review and do not stop the build, and the rendered workflows, prompts, and CLI behave identically on all five supported hosts (Claude Code, Cursor, Codex, Antigravity, OpenCode).

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| A session-start reminder is not part of this issue. | `Exempt` — explicitly excluded by issue `#909` § Constraints and non-goals (`docs/deferrals.jsonl` key `909-session-start-plan-review-reminder`). | Future issue if workflow-close tips and stats prove insufficient. |
| `Manual Verification` boxes stay advisory and are out of scope. | `Exempt` — explicitly excluded by issue `#909` § Constraints and non-goals (`docs/deferrals.jsonl` key `909-manual-verification-boxes-advisory`). | Remains advisory by design in `docs/templates/bkit-plan.md` § Manual Verification. |
| Automatic re-review invalidation via section hashing when an agent edits a plan in place (`Q1` option B) and engine-side parsing of tracker revision-comment `### Dropped` lists (`Q2` option B). | `Exempt` — outside `#909`'s baseline scope unless the owner explicitly chooses option B at Gate 1 (`docs/deferrals.jsonl` key `909-post-review-plan-revision-hashing-and-comment-parsing`). | Dedicated follow-up issue if `#1210` in-place plan revisions require automatic re-review invalidation. |
| Live `/bkit-manage` wave-report implementation (owned by `#260`). | `Exempt` — hard-blocked until `#260` implements `/bkit-manage` (`docs/deferrals.jsonl` key `909-bkit-manage-wave-report-wiring`). | `#260 — Feature: Coordinate milestone workstreams with /bkit-manage`. |
| One-time owner passes enforcing `bkit decisions apply --by=owner` in direct interactive chat sessions (owned by `#1164`). | `Exempt` — plan-sized cross-workflow pass enforcement owned by `#1164` (`docs/deferrals.jsonl` key `909-owner-pass-for-direct-chat-decisions-apply`). | `#1164 — Feature: one-time owner passes for confirm-only actions in workflows`. |

## Where it fits

- Group 1: Plan-review predicate, plan summary/unreviewed CLI, honest build verdict, telemetry, tips, and stats — this group
  - TASK 1: Add owner plan-review predicate, `PLAN_REVIEW` resume safety, plan summary/unreviewed CLI, and sync `cli.md` — open
  - TASK 2: Hold unreviewed builds at `CONCERNS` in `build-summary.md` and record/validate `build.planReviewed` on build outcome rows — open
  - TASK 3: Surface pending plan reviews in `bkit tips` (across worktrees) and unreviewed build trend in `bkit stats` — open
- Group 2: `build.plan` ask point, `From: plan` routing, template/prompts, workflows, CLI integration, docs, and rendered mirrors — next
  - TASK 4: Add `build.plan` ask point and `From: plan` Decision Pause routing, update affected tests, and sync `cli.md` — open
  - TASK 5: Update plan template Gate 1 wording, plan-writer prompts for `[check this first]` markers, and `.bkit/instructions.md` — open
  - TASK 6: Wire `PLAN_REVIEW` pause and summary comment into `bkit-build.md`, confirm `bkit-ship.md`, update `workflows.md`, `.bkit/instructions.md`, and render snapshots — open
  - TASK 7: Add end-to-end CLI integration tests for plan summary, headless-to-owner confirmation, worktree discovery, tips, and summary verdict — open
  - TASK 8: Update schema and `#260` design docs, refresh `docs/capabilities.md`, rebuild `dist/`, re-render all host mirrors, and run scratch-consumer dogfood verification — open

## The work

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

### Derived Test Matrix rows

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
