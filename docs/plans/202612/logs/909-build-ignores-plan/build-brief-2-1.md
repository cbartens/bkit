# Brief: group 2 — `build.plan` ask point, `From: plan` routing, template/prompts, workflows, CLI integration, docs, and rendered mirrors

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
- Group 2: `build.plan` ask point, `From: plan` routing, template/prompts, workflows, CLI integration, docs, and rendered mirrors — this group
  - TASK 4: Add `build.plan` ask point and `From: plan` Decision Pause routing, update affected tests, and sync `cli.md` — open
  - TASK 5: Update plan template Gate 1 wording, plan-writer prompts for `[check this first]` markers, and `.bkit/instructions.md` — open
  - TASK 6: Wire `PLAN_REVIEW` pause and summary comment into `bkit-build.md`, confirm `bkit-ship.md`, update `workflows.md`, `.bkit/instructions.md`, and render snapshots — open
  - TASK 7: Add end-to-end CLI integration tests for plan summary, headless-to-owner confirmation, worktree discovery, tips, and summary verdict — open
  - TASK 8: Update schema and `#260` design docs, refresh `docs/capabilities.md`, rebuild `dist/`, re-render all host mirrors, and run scratch-consumer dogfood verification — open

## The work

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

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Add owner plan-review predicate, `PLAN_REVIEW` resume safety, plan summary/unreviewed CLI, and sync `cli.md` — `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/plans.ts`, `.bkit/core/.bkit/cli.md`
- TASK 2 (group 1, done): Hold unreviewed builds at `CONCERNS` in `build-summary.md` and record/validate `build.planReviewed` on build outcome rows — `.bkit/core/engine/commands/workflow/summary.ts`, `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/workflow/workflows.test.ts`
- TASK 3 (group 1, done): Surface pending plan reviews in `bkit tips` (across worktrees) and unreviewed build trend in `bkit stats` — `.bkit/core/engine/commands/tips.ts`, `.bkit/core/engine/commands/analysis.ts`, `.bkit/core/engine/commands/stats.ts`

Reuse Inventory rows left out: 5; Architecture entries left out: 6 — read them in docs/plans/202612/909-build-ignores-plan-plan.md § Reuse Inventory and § Architecture & Component Changes.
