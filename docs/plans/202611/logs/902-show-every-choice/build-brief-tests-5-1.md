# Brief: group 5 — Challenge round 1 findings (tests)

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
- Group 3: Wired path, docs and generated files — done
  - TASK 8: Run the exact workflow lines through the built CLI under `GITHUB_ACTION` — done
  - TASK 9: Update the workflow contract and the testing doc — done
  - TASK 10: Regenerate the mirrors, the built CLI and the capability register — done
- Group 4: Planned tests the build took over — done
  - TASK 11: Take over `every ask point records the choice it takes without asking > bkit-debug.md records an ask-off Loop Question choice before it narrates` from TASK 6 — done
  - TASK 12: Take over `every ask point records the choice it takes without asking > bkit-debug.md records on the would-have-asked branch and never on a routine continue` from TASK 6 — done
  - TASK 13: Take over `every ask point records the choice it takes without asking > bkit-debug.md records the choice when the progress read fails` from TASK 6 — done
- Group 5: Challenge round 1 findings — this group
  - TASK 14: An unattended build that takes a Fix now and then records its fix task lists that one choice twice under `## Decisions Taken Without You`, in the build summary and again in ship's roll-up — open
  - TASK 15: Ship's roll-up tells the owner "Confirmed by you at ship." for a build assumed accept that nobody confirmed, whenever the decision file's fold counts no answer for the item — open
  - TASK 16: An unattended debug run that holds `LOOP_ARTIFACT` as the absolute path a file search returns stops at a choice it was meant to take alone, because `decisions record` refuses an absolute `--artifact` with exit 2 — open

## The work

<!-- bkit:task 14 start -->
- [ ] **TASK 14:** An unattended build that takes a Fix now and then records its fix task lists that one choice twice under `## Decisions Taken Without You`, in the build summary and again in ship's roll-up
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/summary.ts:515` · **Round:** 1
  - **DONE WHEN:** `choiceRowsOf` dedupes on the plan's fields (workflow, point, artifact or file, `q` with question, and chose) instead of `JSON.stringify` of the whole row. The `--fix-task`-alone copy (`decisions.ts:966-971`, which `bkit-build.md:288-291` runs for every headless Fix now) keeps every field but `at` and adds `fixTask`, so it collapses into its headless row and `.bkit/core/.bkit/workflows.md:1048` ("written once") holds. Two choices that differ in `q` or artifact still list as two lines.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > lists a headless Fix now once after its fix task is recorded` fails on two section lines for one choice (two rows that differ only by `at` and `fixTask`)
<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->
- [ ] **TASK 15:** Ship's roll-up tells the owner "Confirmed by you at ship." for a build assumed accept that nobody confirmed, whenever the decision file's fold counts no answer for the item
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/summary.ts:532` · **Round:** 1
  - **DONE WHEN:** `stateAtShip` returns "Confirmed by you at ship." only when the folded answer is the owner's (`by` = `owner`, `assumed` false). An item the fold leaves undecided reads `state unknown (...)` instead. Undecided means `decision` = null, for example because `checkProblem` refuses the file so `settles` is false (`open-decision.ts:246`), or because no answer row follows the first counts row (`open-decision.ts:285`); `foldDecision` then resets every item to `assumed: false`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > ship reports state unknown, not confirmed, for an assumed accept no answer row settles` fails on the line ending "Confirmed by you at ship."
<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->
- [ ] **TASK 16:** An unattended debug run that holds `LOOP_ARTIFACT` as the absolute path a file search returns stops at a choice it was meant to take alone, because `decisions record` refuses an absolute `--artifact` with exit 2
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-debug.md:146` · **Round:** 1
  - **DONE WHEN:** `bkit-debug.md:146` names `LOOP_ARTIFACT` as the repo-relative `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` path, as the plan's `LOOP_ARTIFACT` definition (plan line 542) does. The build dropped that prefix. Without it, an absolute path exits 2 at `decisions.ts:677` and the block's `|| exit 1` (`bkit-debug.md:158`) fails with no routing branch. A bare basename is accepted and recorded as a path that does not exist at the repo top.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `every ask point records the choice it takes without asking > bkit-debug.md holds LOOP_ARTIFACT as a docs/plans/{YYYYMM}/logs/{FID}/ path` fails on line 146 naming only the bare glob
<!-- bkit:task 16 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Every workflow summary has `## Decisions Taken Without You` right after `## Verdict` | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 4 |
| Each row's line names the point, the choice, the reason, `ask:false` or `headless`, and the file; confirmation items say so | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 4 |
| An automatic `Fix now` or `Try again` leaves the verdict alone; assumed grill answers make a design CONCERNS | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 4 |
| Build's assumed accepts leave `## Risks and Action Items` and are listed once | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 4 |
| A status file with no `auto-decision` rows still gets a summary, with legacy assumed accepts or `None` | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 4 |
| The ship summary lists the earlier design, build and debug runs' rows with each assumed accept's state at ship | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 5 |
| Ship's unconfirmed assumed items sit in the section, with no `## Ship Completed with Assumed Items` heading, and rolled-up rows leave the ship verdict alone | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 5 |
| A rolled-up build row whose decision file is gone renders `state unknown ({artifact} not found)` | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 5 |
| The headless build Decision Pause passes its ask point to `decisions apply` | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 6 |
| The debug Loop Question records an ask-off choice before it narrates, and a routine continue records nothing | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 6 |
| The debug Loop Question with `ask` false records `progress could not be read` when the progress read fails | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 6 |
| The design grill records its assumed answers only when nobody was asked | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 7 |
| Every ask point has a record, or goes only to the Failure Path; a new ask point with neither fails | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 7 |
| Take over every ask point records the choice it takes without asking > bkit-debug.md records an ask-off Loop Question choice before it narrates from TASK 6 | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 11 |
| Take over every ask point records the choice it takes without asking > bkit-debug.md records on the would-have-asked branch and never on a routine continue from TASK 6 | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 12 |
| Take over every ask point records the choice it takes without asking > bkit-debug.md records the choice when the progress read fails from TASK 6 | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 13 |
| buildSummary > lists a headless Fix now once after its fix task is recorded | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 14 |
| buildSummary > ship reports state unknown, not confirmed, for an assumed accept no answer row settles | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 15 |
| every ask point records the choice it takes without asking > bkit-debug.md holds LOOP_ARTIFACT as a docs/plans/{YYYYMM}/logs/{FID}/ path | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 16 |

## Deviations

Plan currency FAILED (see docs/plans/202611/logs/902-show-every-choice/build-plan-current.md); the plan is NOT revised and you must not revise it. Follow the findings where the plan names old equivalents:
- Intent is ONE record per choice: reuse the existing `decision-answer` rows from #958 (decisions.ts apply --by=headless, appendRow ~:253, :673). Add NO second `auto-decision` row type.
- Use `ENGINE_ROW_TYPES` (ledgers/status.ts) instead of the planned `OWN_VERB_TYPES` map, `appendLocked` for the locked append, the 8 `ASK_POINTS` (incl. build.holistic), and `decisionItems(read, rel)` in summary.ts instead of `parseDecisionItems`. Ship confirm/reject/defer are `decision-answer` rows; the owner's reason uses `--reason-file`.
- A planned test that already passes and cannot go red: follow the tests step's own route for it; do not invent one.
- Group 1 landed (read its logs build-plan-tasks-1-log.md and build-plan-verify-1-2.md): `decisions record` (--file status.jsonl, --point, --question, --chose, --reason, --artifact, --from-grill) and `decisions apply --by=headless --point=...` write `decision-answer` rows with point/question/chose/reason/why/runtime/artifact/assumed. Headless rows carry `question` = item title with `q` beside it. The group 2 summary renderer must read these shapes as they are. `.bkit/core/workflows/bkit-build.md` still calls headless apply without --point: Task 6 adds `--point={PAUSE_POINT}`. Workflow word ceilings (prompts 79598, workflows 56692) must be matched or lowered, never raised.
- If a task has nothing left to build because #958 already did it, or the engine refuses with no route, STOP and report the exact state in your log.
