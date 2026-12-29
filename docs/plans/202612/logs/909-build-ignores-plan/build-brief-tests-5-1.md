# Brief: group 5 — Challenge round 2 findings (tests)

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
- Group 3: Challenge round 1 findings — done
  - TASK 9: `bkit decisions route` routes a `From: plan` pause answered `B) Stop` forward to Step 5 (`build-plan-current`) instead of refusing — done
  - TASK 10: `bkit decisions pending` and ship's `buildSummary` still report an earlier build run's assumed `PLAN_REVIEW` pause as unconfirmed after the owner confirms the latest `PLAN_REVIEW` pause — done
  - TASK 11: Unvalidated `fid` directories and unescaped double-quoted paths inject shell commands and break Markdown spans in owner review commands — done
  - TASK 12: Denylist decision check and OR header match in `hasOwnerPlanReview` certify non-`Accept` owner rejections and mismatched pauses as owner-reviewed plans — done
  - TASK 13: Running the cross-worktree review command printed by `bkit plans unreviewed` from the main checkout writes a worktree-escaped or host-local `file` path into the worktree's tracked `status.jsonl` — done
- Group 4: Challenge round 1 findings — done
  - TASK 14: `extractPlanSummary` matches headings and `[check this first]` tags inside fenced code blocks, HTML comments, and inline code spans, and leaks raw `###` subheadings into summary bullets — done
  - TASK 15: `buildSummary` still prints `"Needs your confirmation: ship asks."` under `## Decisions Taken Without You` in `build-summary.md` after the owner confirms an assumed `build.plan` review before summary runs — done
  - TASK 16: Whole-file exclusion of `isPlanReviewHeader` pauses in `buildSummary` suppresses `Q2+` and mismatched-header accepted or assumed findings from `build-summary.md` — done
  - TASK 17: Worktree review command from `bkit plans unreviewed` and absolute `--decision-file` in `bkit plans summary` leak host filesystem paths into tracked `status.jsonl` and public issue comments — done
- Group 5: Challenge round 2 findings — this group
  - TASK 18: Owner answering `Stop` (`--answer=Q1=B`) after a headless `PLAN_REVIEW` `Accept (assumed)` clears `assumed` without setting `rejected`, causing `bkit decisions pending` to drop the unreviewed plan, `ship-summary.md` to pass with `"Confirmed by you at ship."`, and `build-summary.md` to print `"Confirmed by you."` alongside `CONCERNS` `"Built from a plan you haven't reviewed"` — open
  - TASK 19: `buildSummary` prints `"Not confirmed at ship."` / `"Needs your confirmation: ship asks."` for earlier suppressed `PLAN_REVIEW` choice rows in multi-run features even when a later `PLAN_REVIEW` pause was owner-confirmed (`Verdict: PASS`) or deferred at ship — open
  - TASK 20: `buildSummary` passes empty `statusRel` (`""`) to `suppressedPlanReviewFiles`, causing `hasOwnerPlanReview` to call `read("")` and throw `EISDIR` on standard filesystem `ReadText` callbacks — open
  - TASK 21: `bkit plans summary` leaks raw absolute host paths or broken subdirectory-relative `..` paths into public issue comments when `--decision-file` targets an external git worktree, an uncreated log directory under a symlinked checkout, or a relative path from a subdirectory — open
  - TASK 22: `pendingPlanReviews` lets an older unreviewed `PLAN_REVIEW` pause in the main checkout shadow a newer unreviewed `PLAN_REVIEW` pause in an active worktree, directing the owner to mutate the wrong checkout's `status.jsonl` — open
- Group 6: Challenge round 2 findings — next
  - TASK 23: Out-of-repo, `..`-traversing, and uncreated-parent symlinked `--decision-file` paths leak host filesystem paths into public issue comments via `bkit plans summary` — open
  - TASK 24: `stateAtBuild` reports an owner's `Stop`, `Reject`, or other non-`Accept` answer on an assumed `build.*` pause as `"Confirmed by you."` in `build-summary.md` — open
  - TASK 25: `routeProblem` denylist routes non-`Accept` and `--reject`-marked `From: plan` pauses forward to Step 5 (`build-plan-current`) instead of refusing — open

## The work

<!-- bkit:task 18 start -->
- [ ] **TASK 18:** Owner answering `Stop` (`--answer=Q1=B`) after a headless `PLAN_REVIEW` `Accept (assumed)` clears `assumed` without setting `rejected`, causing `bkit decisions pending` to drop the unreviewed plan, `ship-summary.md` to pass with `"Confirmed by you at ship."`, and `build-summary.md` to print `"Confirmed by you."` alongside `CONCERNS` `"Built from a plan you haven't reviewed"`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/summary.ts:440` · **Round:** 2
  - **DONE WHEN:** `stateAtBuild` (`.bkit/core/engine/commands/workflow/summary.ts:440`) and `stateAtShip` (`.bkit/core/engine/commands/workflow/summary.ts:419`) report `"Confirmed by you."` / `"Confirmed by you at ship."` only when the folded owner answer actually accepts the item (`/^Accept(?:$|[ \t]+—)/.test(item.decision)` and `!item.deferred`), reporting non-`Accept` owner answers such as `Stop` honestly instead of claiming confirmation; and `decisions apply --by=owner --answer=Q{n}={letter}` (`.bkit/core/engine/commands/workflow/decisions.ts:1215-1225`) preserves `assumed: true, rejected: true` when a non-`Accept` `Stop` answer overrides an already-`assumed` item (or `decisions pending` and `summary.ts` `unconfirmedItems` continue surfacing assumed items whose owner answer is not `Accept`) so `/bkit-ship` still prompts/defers the unconfirmed `PLAN_REVIEW` and never emits `Verdict: PASS` (`.bkit/core/.bkit/workflows.md` § Confirm Assumed Items, `.bkit/core/.bkit/jsonl.md`, `docs/data-schema.md`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `stateAtBuild and stateAtShip do not claim owner confirmation when owner answered Stop over an assumed PLAN_REVIEW` fails on `summary.ts:440` and `summary.ts:419` printing `"Confirmed by you."` / `"Confirmed by you at ship."` (and `ship` returning `Verdict: PASS`) when Q1's folded owner answer is `"Stop — the owner's choice (owner, 2026-12-16)"`.
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop` fails on `decisions.ts:1216` clearing `assumed` without `rejected` so `decisions pending` returns `count: 0` and `--defer` writes no `needs-decision` deferral.
<!-- bkit:task 18 end -->

<!-- bkit:task 19 start -->
- [ ] **TASK 19:** `buildSummary` prints `"Not confirmed at ship."` / `"Needs your confirmation: ship asks."` for earlier suppressed `PLAN_REVIEW` choice rows in multi-run features even when a later `PLAN_REVIEW` pause was owner-confirmed (`Verdict: PASS`) or deferred at ship
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/summary.ts:470` · **Round:** 2
  - **DONE WHEN:** `buildSummary` passes plan-review suppression / confirmation state (`suppressedPlan` / `hasOwnerPlanReview` or the superseding latest `PLAN_REVIEW` pause) into `choiceLine` / `stateAtShip` / `stateAtBuild` (`.bkit/core/engine/commands/workflow/summary.ts:408-475, 694-697, 804`) so earlier suppressed `build.plan` choice rows never print `"Not confirmed at ship."` alongside `Verdict: PASS` (or omit deferral status when the latest `PLAN_REVIEW` was deferred at ship) and never print `"Needs your confirmation: ship asks."` in `build-summary.md` once a later `PLAN_REVIEW` pause has an owner review (`.bkit/core/.bkit/workflows.md` § Confirm Assumed Items).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `ship summary does not print Not confirmed at ship for an earlier suppressed PLAN_REVIEW choice row when a later PLAN_REVIEW is owner-confirmed` fails on `summary.ts:470` and `summary.ts:804` printing `"Not confirmed at ship."` under `## Decisions Taken Without You` on a `Verdict: PASS` ship summary when `featureRows` carries Run 1's headless `build.plan` row (`build-decision-1-1.md`) and Run 2 (`build-decision-2-1.md`) is owner-confirmed.
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `build summary does not print ship asks for an earlier assumed PLAN_REVIEW choice row when a later PLAN_REVIEW pause is owner-confirmed` fails on `summary.ts:473` and `summary.ts:441` printing `"Needs your confirmation: ship asks."` when `planReviewed` is `true` via a later `PLAN_REVIEW` pause.
<!-- bkit:task 19 end -->

<!-- bkit:task 20 start -->
- [ ] **TASK 20:** `buildSummary` passes empty `statusRel` (`""`) to `suppressedPlanReviewFiles`, causing `hasOwnerPlanReview` to call `read("")` and throw `EISDIR` on standard filesystem `ReadText` callbacks
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1195` · **Round:** 2
  - **DONE WHEN:** `hasOwnerPlanReview` (`.bkit/core/engine/commands/workflow/open-decision.ts:1194-1196`) skips `read(statusRel)` when `statusRel === ""` (`(statusRel !== "" ? read(statusRel) : null) ?? read(target)`), so `buildSummary({ workflow: "ship", ... })` (`.bkit/core/engine/commands/workflow/summary.ts:696`), `suppressedPlanReviewFiles(read, "", files)`, and `hasOwnerPlanReview(read, "", files)` never invoke `read("")` and never throw `EISDIR` against standard `fs.existsSync` / `fs.readFileSync` `ReadText` callbacks (`docs/data-schema.md`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `suppressedPlanReviewFiles and hasOwnerPlanReview do not call read with empty string when statusRel is empty` fails with `EISDIR` when called with `statusRel = ""` (matching `summary.ts:696`) and a disk-backed `ReadText` callback (`fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null`).
<!-- bkit:task 20 end -->

<!-- bkit:task 21 start -->
- [ ] **TASK 21:** `bkit plans summary` leaks raw absolute host paths or broken subdirectory-relative `..` paths into public issue comments when `--decision-file` targets an external git worktree, an uncreated log directory under a symlinked checkout, or a relative path from a subdirectory
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:731` · **Round:** 2
  - **DONE WHEN:** `plans summary` (`.bkit/core/engine/commands/workflow/plans.ts:728-744`) canonicalizes `decisionAbs` by resolving its nearest existing ancestor with `fs.realpathSync` (matching `canonicalPath` in `.bkit/core/engine/commands/workflow/tracker.ts:1985`), resolves the target's checkout root via `checkoutOf` / `git rev-parse --show-toplevel` on that ancestor (falling back to `ctx.cwd`), and normalizes both absolute and subdirectory-relative (`..`) `--decision-file` paths to checkout-relative POSIX paths so public issue comments never leak raw host paths or broken relative paths (`docs/security.md`, `.bkit/core/.bkit/cli.md`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary normalizes external worktree, symlinked uncreated logDir, and subdirectory-relative --decision-file paths to repo-relative` fails on `plans.ts:731-743` leaking the raw absolute host path for an external worktree or symlinked uncreated log directory and emitting `../docs/plans/...` when invoked from a subdirectory.
<!-- bkit:task 21 end -->

<!-- bkit:task 22 start -->
- [ ] **TASK 22:** `pendingPlanReviews` lets an older unreviewed `PLAN_REVIEW` pause in the main checkout shadow a newer unreviewed `PLAN_REVIEW` pause in an active worktree, directing the owner to mutate the wrong checkout's `status.jsonl`
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:594` · **Round:** 2
  - **DONE WHEN:** `pendingPlanReviews` (`.bkit/core/engine/commands/workflow/plans.ts:594-607`) replaces an existing pending entry for the same `(month, fid)` key when a later scanned worktree holds a strictly newer counted `PLAN_REVIEW` pause by `decisionSortKey` (`(run, decision)`), so `bkit plans unreviewed` emits the active worktree's latest decision file and command rather than mutating a stale pause on the main checkout (`.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/workflows.md`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `pendingPlanReviews prefers a worktree's newer unreviewed PLAN_REVIEW pause over an older pause in the main checkout` fails on `plans.ts:594` skipping the worktree's `build-decision-2-1.md` because `pendingByKey.has(key)` already holds the main checkout's `build-decision-1-1.md`.
<!-- bkit:task 22 end -->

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
| refuses to route a From: plan pause answered Stop | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 10 |
| ship summary does not flag an earlier assumed PLAN_REVIEW pause when a later PLAN_REVIEW pause is owner-confirmed | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 10 |
| pendingPlanReviews skips non-slug fid directories and safely quotes shell metacharacters in worktree command paths | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 11 |
| extractPlanSummary safely quotes shell metacharacters and markdown backticks in decisionFile | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 11 |
| hasOwnerPlanReview returns false when owner picks a non-Accept option on Q1 | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 12 |
| hasOwnerPlanReview returns false for mismatched headers such as From verify with Question PLAN_REVIEW | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 12 |
| extractPlanSummary ignores headings and check-this-first tags inside fenced code blocks, HTML comments, and inline code spans, and skips nested subheadings | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 14 |
| does not claim ship asks for confirmation in build summary once owner confirmed an assumed build.plan review | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 15 |
| buildSummary preserves Q2 assumed or accepted items on a PLAN_REVIEW decision file | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 16 |
| decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 17 |
| bkit plans summary normalizes an absolute --decision-file path to repo-relative in the summary comment | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 17 |
| stateAtBuild and stateAtShip do not claim owner confirmation when owner answered Stop over an assumed PLAN_REVIEW | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 18 |
| decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 18 |
| ship summary does not print Not confirmed at ship for an earlier suppressed PLAN_REVIEW choice row when a later PLAN_REVIEW is owner-confirmed | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 19 |
| build summary does not print ship asks for an earlier assumed PLAN_REVIEW choice row when a later PLAN_REVIEW pause is owner-confirmed | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 19 |
| suppressedPlanReviewFiles and hasOwnerPlanReview do not call read with empty string when statusRel is empty | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 20 |
| plans summary normalizes external worktree, symlinked uncreated logDir, and subdirectory-relative --decision-file paths to repo-relative | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 21 |
| pendingPlanReviews prefers a worktree's newer unreviewed PLAN_REVIEW pause over an older pause in the main checkout | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 22 |
| bkit plans summary rejects out-of-repo or traversal --decision-file paths and normalizes uncreated-parent symlinked paths | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 23 |
| stateAtBuild does not report Confirmed by you when owner answers Stop on an assumed build.plan pause | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 24 |
| refuses to route a From: plan pause answered Reject or marked rejected | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 25 |
