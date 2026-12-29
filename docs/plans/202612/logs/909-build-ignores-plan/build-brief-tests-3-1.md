# Brief: group 3 — Challenge round 1 findings (tests)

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

- Group 1: Plan-review predicate, plan summary/unreviewed CLI, honest build verdict, telemetry, tips, and stats — done
  - TASK 1: Add owner plan-review predicate, `PLAN_REVIEW` resume safety, plan summary/unreviewed CLI, and sync `cli.md` — done
  - TASK 2: Hold unreviewed builds at `CONCERNS` in `build-summary.md` and record/validate `build.planReviewed` on build outcome rows — done
  - TASK 3: Surface pending plan reviews in `bkit tips` (across worktrees) and unreviewed build trend in `bkit stats` — done
- Group 2: `build.plan` ask point, `From: plan` routing, template/prompts, workflows, CLI integration, docs, and rendered mirrors — done
  - TASK 4: Add `build.plan` ask point and `From: plan` Decision Pause routing, update affected tests, and sync `cli.md` — done
  - TASK 5: Update plan template Gate 1 wording, plan-writer prompts for `[check this first]` markers, and `.bkit/instructions.md` — done
  - TASK 6: Wire `PLAN_REVIEW` pause and summary comment into `bkit-build.md`, confirm `bkit-ship.md`, update `workflows.md`, `.bkit/instructions.md`, and render snapshots — done
  - TASK 7: Add end-to-end CLI integration tests for plan summary, headless-to-owner confirmation, worktree discovery, tips, and summary verdict — done
  - TASK 8: Update schema and `#260` design docs, refresh `docs/capabilities.md`, rebuild `dist/`, re-render all host mirrors, and run scratch-consumer dogfood verification — done
- Group 3: Challenge round 1 findings — this group
  - TASK 9: `bkit decisions route` routes a `From: plan` pause answered `B) Stop` forward to Step 5 (`build-plan-current`) instead of refusing — open
  - TASK 10: `bkit decisions pending` and ship's `buildSummary` still report an earlier build run's assumed `PLAN_REVIEW` pause as unconfirmed after the owner confirms the latest `PLAN_REVIEW` pause — open
  - TASK 11: Unvalidated `fid` directories and unescaped double-quoted paths inject shell commands and break Markdown spans in owner review commands — open
  - TASK 12: Denylist decision check and OR header match in `hasOwnerPlanReview` certify non-`Accept` owner rejections and mismatched pauses as owner-reviewed plans — open
  - TASK 13: Running the cross-worktree review command printed by `bkit plans unreviewed` from the main checkout writes a worktree-escaped or host-local `file` path into the worktree's tracked `status.jsonl` — open
- Group 4: Challenge round 1 findings — next
  - TASK 14: `extractPlanSummary` matches headings and `[check this first]` tags inside fenced code blocks, HTML comments, and inline code spans, and leaks raw `###` subheadings into summary bullets — open
  - TASK 15: `buildSummary` still prints `"Needs your confirmation: ship asks."` under `## Decisions Taken Without You` in `build-summary.md` after the owner confirms an assumed `build.plan` review before summary runs — open
  - TASK 16: Whole-file exclusion of `isPlanReviewHeader` pauses in `buildSummary` suppresses `Q2+` and mismatched-header accepted or assumed findings from `build-summary.md` — open
  - TASK 17: Worktree review command from `bkit plans unreviewed` and absolute `--decision-file` in `bkit plans summary` leak host filesystem paths into tracked `status.jsonl` and public issue comments — open

## The work

<!-- bkit:task 9 start -->
- [ ] **TASK 9:** `bkit decisions route` routes a `From: plan` pause answered `B) Stop` forward to Step 5 (`build-plan-current`) instead of refusing
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1528` · **Round:** 1
  - **DONE WHEN:** `routeProblem` in `.bkit/core/engine/commands/workflow/open-decision.ts:716` (and therefore `bkit decisions route` at `.bkit/core/engine/commands/workflow/decisions.ts:1528`) refuses with exit 6 (`EXIT_BAD_DECISION`) whenever a folded pause item is answered `Stop` (including `From: plan` `Q1=B`), instead of routing forward to `build-plan-current` (`.bkit/core/.bkit/workflows.md` § Decision Pause).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses to route a From: plan pause answered Stop` fails on `decisions route` returning exit 0 with `route: "plan"` and `step: "build-plan-current"` when `Q1` is answered `B` (`Stop`)
<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->
- [ ] **TASK 10:** `bkit decisions pending` and ship's `buildSummary` still report an earlier build run's assumed `PLAN_REVIEW` pause as unconfirmed after the owner confirms the latest `PLAN_REVIEW` pause
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1653` · **Round:** 1
  - **DONE WHEN:** `bkit decisions pending` (`.bkit/core/engine/commands/workflow/decisions.ts:1653`) and `buildSummary` `unconfirmedItems` (`.bkit/core/engine/commands/workflow/summary.ts:679`) suppress `From: plan` / `Question: PLAN_REVIEW` items whenever `hasOwnerPlanReview` is `true` for the feature's decision files (and emit at most the latest unreviewed `PLAN_REVIEW` pause when unreviewed), matching `bkit plans unreviewed` and `.bkit/core/.bkit/workflows.md` § Confirm Assumed Items so confirming the printed command clears `decisions pending`, `--defer`, and `ship-summary.md`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause` fails on `decisions pending` returning `count: 1` (and `--defer` writing a `needs-decision` deferral) for `build-decision-1-1.md` after `build-decision-2-1.md` is confirmed by the owner
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `ship summary does not flag an earlier assumed PLAN_REVIEW pause when a later PLAN_REVIEW pause is owner-confirmed` fails on `buildSummary` (`workflow: "ship"`) returning `CONCERNS` with `shipped with 1 assumed item(s) the owner did not confirm`
<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->
- [ ] **TASK 11:** Unvalidated `fid` directories and unescaped double-quoted paths inject shell commands and break Markdown spans in owner review commands
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:446` · **Round:** 1
  - **DONE WHEN:** `pendingPlanReviews` (`plans.ts:378, 439, 446`) skips `logs/` directory names that fail `FID_PATTERNS.none` (`docs/security.md` § FID slug allowlist), and both `pendingPlanReviews` and `extractPlanSummary` (`plans.ts:302`) reject control characters/newlines and shell-safely quote `--file` arguments (neutralizing `$()`, backticks, `"`, `\`, and `!`, per `docs/security.md` § Shell Injection) plus use backtick-safe Markdown code spans in `extractPlanSummary` so untrusted branch/PR directory names or worktree/flag paths cannot inject shell commands or break out of the posted issue comment's code span (with takeover updates for any planned test whose expected quote style changes)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `pendingPlanReviews skips non-slug fid directories and safely quotes shell metacharacters in worktree command paths` fails on `pendingPlanReviews` accepting a `logs/909-$(id)` directory and interpolating shell-active characters unescaped inside double quotes in `command`
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `extractPlanSummary safely quotes shell metacharacters and markdown backticks in decisionFile` fails on `extractPlanSummary` interpolating raw `decisionFile` into double quotes inside a single-backtick Markdown code span without escaping shell expansions or backticks
<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->
- [ ] **TASK 12:** Denylist decision check and OR header match in `hasOwnerPlanReview` certify non-`Accept` owner rejections and mismatched pauses as owner-reviewed plans
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1159` · **Round:** 1
  - **DONE WHEN:** `isPlanReviewHeader` (`open-decision.ts:1159`) requires both `header.From === "plan"` and `header.Question === "PLAN_REVIEW"`, and `hasOwnerPlanReview` (`open-decision.ts:1203`) allowlists an explicit acceptance (`/^Accept(?:$|[ \t]+—)/`) with `!q1.deferred` instead of only denying `/^Stop\b/i`, matching `docs/data-schema.md` § Checkout records and `.bkit/core/.bkit/jsonl.md` so an owner answer such as `Reject`/`Revise` or a mismatched-header loop answer (`Decide`/`Try again`) never certifies an unreviewed plan as reviewed
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `hasOwnerPlanReview returns false when owner picks a non-Accept option on Q1` fails on `hasOwnerPlanReview` returning `true` when the owner answers `Q1` with a non-`Stop`, non-`Accept` option such as `Reject`
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `hasOwnerPlanReview returns false for mismatched headers such as From verify with Question PLAN_REVIEW` fails on `isPlanReviewHeader` matching via `||` and certifying a `From: verify` pause with `Question: PLAN_REVIEW` as an owner plan review
<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->
- [ ] **TASK 13:** Running the cross-worktree review command printed by `bkit plans unreviewed` from the main checkout writes a worktree-escaped or host-local `file` path into the worktree's tracked `status.jsonl`
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:356` · **Round:** 1
  - **DONE WHEN:** `appendRow` in `.bkit/core/engine/commands/workflow/decisions.ts:356` resolves the decision file's owning checkout root (via `checkoutOf(file, cwd)` from `open-decision.ts`) and normalizes separators to `/`, so running `bkit plans unreviewed`'s cross-worktree `bkit decisions apply --by=owner --file="<worktree>/docs/plans/..." --answer=Q1=A` command from the main checkout (or outside git) records a checkout-relative `docs/plans/...` path in `status.jsonl` per `docs/data-schema.md` § Checkout records and `docs/security.md` § PII.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl` fails on `decisions apply` writing `.worktrees/909-wt/docs/plans/...` instead of `docs/plans/...` into the worktree's `status.jsonl`
<!-- bkit:task 13 end -->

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
| `bkit decisions route` accepts a settled `From: plan` pause and routes to Step 5 `build-plan-current` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| `bkit decisions pending --defer` defers an unconfirmed `From: plan` assumed accept as `needs-decision` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| Real CLI `bkit plans summary` on a converted plan with missing sections emits `"not in this plan"` and the review command | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 7 |
| Real CLI headless `PLAN_REVIEW` pause records `Accept (assumed)`, appears in `bkit decisions pending` and `bkit tips`, and clears from both after `bkit decisions apply --by=owner` | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 7 |
| Real CLI `bkit workflows summary` holds at `CONCERNS` when plan checkboxes are hand-ticked without an owner `decision-answer` row | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 7 |
| Real CLI worktree build pending plan review surfaces in `bkit tips` and `bkit plans unreviewed` from main checkout and clears after owner `decisions apply --by=owner` | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 7 |
| refuses to route a From: plan pause answered Stop | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 10 |
| ship summary does not flag an earlier assumed PLAN_REVIEW pause when a later PLAN_REVIEW pause is owner-confirmed | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 10 |
| pendingPlanReviews skips non-slug fid directories and safely quotes shell metacharacters in worktree command paths | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 11 |
| extractPlanSummary safely quotes shell metacharacters and markdown backticks in decisionFile | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 11 |
| hasOwnerPlanReview returns false when owner picks a non-Accept option on Q1 | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 12 |
| hasOwnerPlanReview returns false for mismatched headers such as From verify with Question PLAN_REVIEW | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 12 |
| running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 13 |
| extractPlanSummary ignores headings and check-this-first tags inside fenced code blocks, HTML comments, and inline code spans, and skips nested subheadings | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 14 |
| does not claim ship asks for confirmation in build summary once owner confirmed an assumed build.plan review | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 15 |
| buildSummary preserves Q2 assumed or accepted items on a PLAN_REVIEW decision file | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 16 |
| decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 17 |
| bkit plans summary normalizes an absolute --decision-file path to repo-relative in the summary comment | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 17 |
