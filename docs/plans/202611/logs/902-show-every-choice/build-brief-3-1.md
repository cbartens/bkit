# Brief: group 3 — Wired path, docs and generated files

Plan: Show Every Choice Taken Without the Owner Implementation Plan

## Why and what

### Context & Goals

When an ask point (`package.json` `bkit.workflows.<workflow>.<point>`) has `"ask": false`, or the run is headless (GitHub Actions, where nobody can answer), the workflow takes a choice on the owner's behalf and carries on. Today the same event ends four different ways:

<!-- prettier-ignore -->
| Where | Choice taken without asking | Written down today | In `{workflow}-summary.md` today |
| --- | --- | --- | --- |
| `/bkit-design` Step 3 Grill (`design.grill`) | Every interview answer: the recommendation | `design-grill-{RUN}.md` `### Assumed, not confirmed` | No |
| `/bkit-build` Decision Pause (`build.verify`, `build.challenge`, `build.tests`) | `Accept`, `Fix now`, the loop's `Try again` / `Decide` / `Stop` | `build-decision-{RUN}-{K}.md` `Decision:` lines (`applyRecommendations`, `.bkit/core/engine/commands/workflow/decisions.ts`) | Only `Accept (assumed)`, under `## Risks and Action Items` |
| `/bkit-debug` Loop Question (`debug.fix`, `debug.soak`) | Another fix or soak attempt when progress is stuck or worse | Chat only (`bkit-debug.md` § Loop Question sub-step 1) | No |
| `/bkit-ship` Confirm Assumed Items (headless) | Merge with build's assumed accepts unconfirmed | One `needs-decision` row each in `docs/deferrals.jsonl` | Yes, `## Ship Completed with Assumed Items` |

The summary file is the run's last message (`workflows close --final-return`) and is posted verbatim as the summary comment (`steps finish --comment-body`, `buildComment` in `.bkit/core/engine/commands/workflow/issues.ts`), so a choice the summary leaves out never reaches the owner.

**Goals:**

- One record per choice: an `auto-decision` row in the run's `status.jsonl`, written only by the engine (`bkit decisions record`, and `bkit decisions apply --by=headless` for build). The build decision file stays the detailed record, and the row points at it.
- One summary section, `## Decisions Taken Without You`, right after `## Verdict` in all five workflow summaries. Build's `- Assumed, not confirmed:` lines and ship's `## Ship Completed with Assumed Items` heading move into it, so nothing is listed twice.
- At ship, the section also lists the auto-decisions of the feature's earlier design, build and debug runs.
- The verdict follows the owner's decision 1: only items that need confirmation (assumed accepts, assumed grill answers) hold a verdict at CONCERNS.
- Each line uses #895's `Default if unanswered:` wording (`taken as A`, `the design assumes A`, `written as a needs-decision deferral`), so the question and the summary line match.
- How each point routes does not change; only what is recorded and shown changes.

**Order with the two related plans:**

- #895 is a declared blocker. It rewrites the decision-file item layout and `parseDecisionItems`, which this plan's summary reads through the same function. Build waits until #895 lands.
- #911 removes ship Steps 11 and 12. On `dev` at this plan's base (`1afb96fd3`), #911 is planned but not built, so `bkit-ship.md:861` still narrates `fix round taken without asking`. This plan builds after #911 and records no ship Step 11 row (Open Question Q1). The order is a precondition of Task 7, not a red test: Task 7's `ship.merge` guard fails in the suite while that narration exists, so the order is also enforced in the codebase.
- Line numbers in this plan are against `1afb96fd3`. #895 and #911 move them, so the build re-points each anchor by symbol, never by renumbering.

**Related Issues:**

- #895 — One question format for every owner question in the workflows (OPEN)
- #860 — Move deterministic bookkeeping and safe recovery into the engine (OPEN)
- #911 — Ship: a failed merge never reaches the diagnose and fix steps (OPEN)
- #836 — Record which host and model ran each workflow (OPEN): it changes `session` rows and host classification in the same `status.jsonl` and `run-facts.ts`; this plan's `why` and `runtime` come from `classifyAt`, which #836 leaves unchanged.

---

### Narrative

Every choice a workflow takes on the owner's behalf, because `ask` is false or the run is headless, is written down once in the same place and listed in one section of that workflow's end summary. The owner can read the final message, or the summary comment on the issue, and see every such choice: what was decided, why it was recommended, and whether it still needs their confirmation.

### Success Criteria

- With every ask point set to `"ask": false`, a run of each of design, build, debug and ship that hits an ask point ends with a `## Decisions Taken Without You` section listing every choice taken at that point.
- No ask point routes past a question without writing a record; a test fails if a new ask point skips it.
- A headless run's issue comment shows the same section as the session's final message.
- The ship summary lists the auto-decisions from all of the feature's earlier runs.
- Runs started before the change (status files with no `auto-decision` rows) still produce a summary.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Listing routine continues (a debug attempt while progress improves, a ship fix round after a `PASS` diagnosis) | They never ask even with `ask` on, so no Success Criterion counts them; the owner declared them not listed (decision 3, issue comment 2026-11-10T06:57:50Z). Deferral `902-routine-continues-not-listed` | Issue § Constraints and non-goals |
| Listing grill answers assumed because the owner stopped the interview | The issue's Outcome covers only choices taken because `ask` is false or the run is headless; the owner was asked. Deferral `902-grill-stop-assumptions-not-listed` | Open Question Q3 |
| How questions are worded when they are asked | Declared not in scope by the issue; #902 only reuses #895's phrases. Deferral `902-question-wording-in-895` | #895 |
| A record for ship Step 11's fix round | The owner's scope change from #911 removes the step, so no Success Criterion needs a ship row once #911 lands (Open Question Q1). The row is `Exempt` only under Q1's answer A: if the owner answers B, Success Criterion 2 needs the record, and it moves into the runbook as a task. Deferral `902-ship-step-11-fix-round-record` | #911 |

## Where it fits

- Group 1: Record each choice in the engine — done
  - TASK 1: Add `bkit decisions record`; refuse the type in `status row`; skip it in step minutes — done
  - TASK 2: Add `decisions record --from-grill` — done
  - TASK 3: `decisions apply --by=headless` takes `--point` and writes one row per settled item — done
- Group 2: One summary section; every ask point writes the record — done
  - TASK 4: Render `## Decisions Taken Without You` from the run's own rows — done
  - TASK 5: Roll up the feature's earlier rows at ship; remove the old ship heading — done
  - TASK 6: Build and debug write the record — done
  - TASK 7: Design records its assumed grill answers; every ask point is classified — done
- Group 3: Wired path, docs and generated files — this group
  - TASK 8: Run the exact workflow lines through the built CLI under `GITHUB_ACTION` — open
  - TASK 9: Update the workflow contract and the testing doc — open
  - TASK 10: Regenerate the mirrors, the built CLI and the capability register — open
- Group 4: Planned tests the build took over — next
  - TASK 11: Take over `every ask point records the choice it takes without asking > bkit-debug.md records an ask-off Loop Question choice before it narrates` from TASK 6 — open
  - TASK 12: Take over `every ask point records the choice it takes without asking > bkit-debug.md records on the would-have-asked branch and never on a routine continue` from TASK 6 — open
  - TASK 13: Take over `every ask point records the choice it takes without asking > bkit-debug.md records the choice when the progress read fails` from TASK 6 — open

## The work

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Run the exact workflow lines through the built CLI under `GITHUB_ACTION`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: a `describe` that takes the build apply line, the debug record line, the design `--from-grill` line, the Summary steps' `workflows summary` and `steps finish --comment-body` lines and ship Step 6 verbatim with `extractStepLine`, and runs them through `dist/cli.js` (`realBkit`) with `BKIT_RUNTIME=GITHUB_ACTION` in a real temp git repo
  - **UPDATE:** `dist/cli.js`: `pnpm build` rebuilds `dist/` from the Groups 1-2 engine edits before these tests run, since `realBkit` runs `dist/cli.js`; `dist/` lands in the same commit as the engine change (`.agents/rules.md` § Engine builds)
  - **DEPENDS ON:** 5, 6, 7
  - **DONE WHEN:** `pnpm build` succeeds and `dist/` is rebuilt; the four tests below pass under `pnpm bkit:test:file .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `choices taken without the owner reach the summary (headless, built CLI) > the build, debug and design lines end in summaries listing every choice` fails on a written summary lacking "## Decisions Taken Without You" or one of the recorded lines
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `choices taken without the owner reach the summary (headless, built CLI) > the comment body and the final message carry the same section` fails on the body the fake `gh` receives differing from the `workflows close --final-return` output in that section
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `choices taken without the owner reach the summary (headless, built CLI) > ship rolls up a design grill assumption and a build assumed accept` fails on the ship summary lacking "the design assumes" or the build item's needs-decision wording
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `choices taken without the owner reach the summary (headless, built CLI) > a status file written before the change still produces a summary` fails on `workflows summary` exiting non-zero, or its section missing, on a status file with no `auto-decision` rows

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Update the workflow contract and the testing doc
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `auto-decision` event row; the § Ask points "Recorded and shown" bullet; the Decision Pause `Accept (assumed)` bullet; the `/bkit-design` Grill row; the `/bkit-ship` Confirm Assumed Items row (`Documentation Updates`)
  - **UPDATE:** `docs/testing.md`: the `commands/workflow/summary.test.ts` row (line 645) and the `ship-verdict.integration.test.ts` row (line 814); a new `owner-wait-rows.test.ts` row
  - **DEPENDS ON:** 5, 7, 8
  - **DONE WHEN:** `.bkit/core/.bkit/workflows.md` holds an `auto-decision` event row and a "Recorded and shown" bullet; `rg -n 'Ship Completed with Assumed Items' .bkit/core/.bkit/workflows.md` finds nothing; `docs/testing.md` names `owner-wait-rows.test.ts`; `pnpm bkit:lint:prose` and `pnpm format:tables:check` pass
  - **TEST FIRST:** n/a — docs only, no behaviour change

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Regenerate the mirrors, the built CLI and the capability register
  - **UPDATE:** `.bkit/workflows.md`: `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders it and the host mirrors
  - **UPDATE:** `dist/cli.js`: `pnpm build` rebuilds `dist/`
  - **UPDATE:** `docs/capabilities.md`: `pnpm bkit:graph:refresh` after the engine edits are staged
  - **DEPENDS ON:** 8, 9
  - **DONE WHEN:** `bkit check` reports no mirror drift; `pnpm bkit:graph:check` passes; `pnpm bkit:gate:static-unit-integration` passes; a dogfood run on a fresh scratch consumer (`pnpm build`, then `node dist/cli.js decisions record …` into a scratch `status.jsonl` and `node dist/cli.js workflows summary --workflow=build …`) writes the `auto-decision` row and a summary whose `## Decisions Taken Without You` lists it (`.agents/rules.md` § Verify before complete)
  - **TEST FIRST:** n/a — generated files only (mirrors, `dist/`, the capability register); regenerating them makes them pass

<!-- bkit:task 10 end -->

### Earlier tasks this group depends on

- TASK 5 (group 2, done): Roll up the feature's earlier rows at ship; remove the old ship heading — `.bkit/core/engine/commands/workflow/summary.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`
- TASK 6 (group 2, done): Build and debug write the record — `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/instructions.md`, `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`, `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`, `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`
- TASK 7 (group 2, done): Design records its assumed grill answers; every ask point is classified — `.bkit/core/workflows/bkit-design.md`, `.bkit/instructions.md`, `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`, `.bkit/core/engine/checks/status-holes.test.ts`, `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Run the wired path through the built CLI | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | `find .bkit/core/engine -name '*.integration.test.ts'`; its `realBkit`, `extractStepLine` and `runStep6` helpers | `ship-verdict.integration.test.ts` — already runs ship Step 6's exact lines (which run `workflows summary`) through `dist/cli.js` | EXTEND | Add a `describe` block that runs the build, debug and design record lines and ship Step 6 |
| Document the row and the section | `.bkit/core/.bkit/workflows.md` | `grep -n 'owner-pause\|Ask points\|Confirm Assumed Items'` | The `status.jsonl` event table and § Ask points | EXTEND | Add the event row and a "Recorded and shown" bullet; edit the Grill and Confirm Assumed Items rows |

### Architecture entries

#### [MODIFY] `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`

- **Existence Check:** the file exists, with `realBkit`, `extractStepLine` and `runStep6`.
- **New `describe` block:**
  1. It runs the exact build apply line, the debug record line, the design `--from-grill` line and ship Step 6 through `dist/cli.js` with `BKIT_RUNTIME=GITHUB_ACTION`.
  2. It asserts the summary section and the comment body.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`

- **Existence Check:** the `status.jsonl` event table (lines 289-301), § Ask points (line 999), the Decision Pause `Accept (assumed)` bullet (line 991), the Grill row (line 913) and the Confirm Assumed Items row (line 1124) exist.
- **Changes:**
  - Add the `auto-decision` event row.
  - Add the "Recorded and shown" bullet to § Ask points.
  - Change the Accept (assumed) bullet's "lists each one" to name the new section.
  - Change the Grill row's "ship does not ask about them" to "listed in the design and ship summaries, never asked".
  - Change the Confirm Assumed Items row's heading to the new section.

#### [MODIFY] `docs/testing.md`

- **Existence Check:** the key-test rows for `commands/workflow/summary.test.ts` (line 645) and `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` (line 814) exist; `owner-wait-rows.test.ts` has no row.
- Extend those two rows with what they now prove, and add an `owner-wait-rows.test.ts` row (Unit (markdown-invariant)) for the per-point record audit.

## Deviations

Plan currency FAILED (see docs/plans/202611/logs/902-show-every-choice/build-plan-current.md); the plan is NOT revised and you must not revise it. Follow the findings where the plan names old equivalents:
- Intent is ONE record per choice: reuse the existing `decision-answer` rows from #958 (decisions.ts apply --by=headless, appendRow ~:253, :673). Add NO second `auto-decision` row type.
- Use `ENGINE_ROW_TYPES` (ledgers/status.ts) instead of the planned `OWN_VERB_TYPES` map, `appendLocked` for the locked append, the 8 `ASK_POINTS` (incl. build.holistic), and `decisionItems(read, rel)` in summary.ts instead of `parseDecisionItems`. Ship confirm/reject/defer are `decision-answer` rows; the owner's reason uses `--reason-file`.
- A planned test that already passes and cannot go red: follow the tests step's own route for it; do not invent one.
- Group 1 landed (read its logs build-plan-tasks-1-log.md and build-plan-verify-1-2.md): `decisions record` (--file status.jsonl, --point, --question, --chose, --reason, --artifact, --from-grill) and `decisions apply --by=headless --point=...` write `decision-answer` rows with point/question/chose/reason/why/runtime/artifact/assumed. Headless rows carry `question` = item title with `q` beside it. The group 2 summary renderer must read these shapes as they are. `.bkit/core/workflows/bkit-build.md` still calls headless apply without --point: Task 6 adds `--point={PAUSE_POINT}`. Workflow word ceilings (prompts 79598, workflows 56692) must be matched or lowered, never raised.
- If a task has nothing left to build because #958 already did it, or the engine refuses with no route, STOP and report the exact state in your log.
