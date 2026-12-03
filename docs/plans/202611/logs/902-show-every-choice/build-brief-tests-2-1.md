# Brief: group 2 — One summary section; every ask point writes the record (tests)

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
- Group 2: One summary section; every ask point writes the record — this group
  - TASK 4: Render `## Decisions Taken Without You` from the run's own rows — open
  - TASK 5: Roll up the feature's earlier rows at ship; remove the old ship heading — open
  - TASK 6: Build and debug write the record — open
  - TASK 7: Design records its assumed grill answers; every ask point is classified — open
- Group 3: Wired path, docs and generated files — next
  - TASK 8: Run the exact workflow lines through the built CLI under `GITHUB_ACTION` — open
  - TASK 9: Update the workflow contract and the testing doc — open
  - TASK 10: Regenerate the mirrors, the built CLI and the capability register — open

## The work

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Render `## Decisions Taken Without You` from the run's own rows
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: the section after the Verdict block in all five workflows, `None` when empty; the line shape, dedupe and legacy decision-file lines per `Architecture & Component Changes`; the design grill concern; remove the `- Assumed, not confirmed:` Risks items (`[DELETE]`)
  - **READ:** `SummaryInput` in `.bkit/core/engine/commands/workflow/summary.ts`: `rows` carries the run's `auto-decision` rows
  - **READ:** `NEXT_STEP` in `.bkit/core/engine/commands/workflow/summary.ts`: design CONCERNS still names `/bkit-plan`
  - **READ:** `.bkit/core/engine/commands/workflow/summary.test.ts`: no existing case asserts `- Assumed, not confirmed:` under Risks; `counts a lettered Accept decision as accepted at the Decision Pause` (line 831) keeps passing unchanged
  - **DEPENDS ON:** 1, 3
  - **DONE WHEN:** the ten tests below and every existing `summary.test.ts` case pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > puts Decisions Taken Without You right after the Verdict block in every workflow` fails on "## Decisions Taken Without You" missing, or sitting after `## Steps`, in any of the five workflows
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > reads None when the run took no choice without the owner` fails on the section being left out instead of reading `None`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > renders a build row with its point, choice, reason, why, runtime and file` fails on a line without "taken as A) Accept" and its decision file
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > marks a build row that needs confirmation` fails on an assumed accept's line lacking "Needs your confirmation: ship asks."
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > renders a grill row as the design assumes` fails on a grill line lacking "the design assumes" and the Acceptance Scenario box, or carrying the row's ` — recommended answer; nobody was asked` reason, so it differs from the Concrete Example step 1 line
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > lists automatic Fix now and Try again rows and keeps the verdict PASS` fails on a build with only those rows missing its "taken as B) Fix now" or "taken as B) Try again" line, or reading CONCERNS instead of PASS
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > makes a design CONCERNS for assumed grill answers` fails on the design verdict staying PASS without "grill answer(s) assumed without the owner"
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > lists build's assumed accepts once, not under Risks and Action Items` fails on "Assumed, not confirmed:" still listed under `## Risks and Action Items`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > lists legacy assumed accepts when no row covers them` fails on a run with no `auto-decision` rows reading `None` while its decision file holds an `Accept (assumed)`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > lists a union-merged duplicate row once` fails on two identical rows giving two lines

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Roll up the feature's earlier rows at ship; remove the old ship heading
  - **UPDATE:** `SummaryInput` in `.bkit/core/engine/commands/workflow/summary.ts`: optional `featureRows`
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: each earlier row rendered before ship's own, a build `needsConfirm` row with its state at ship (`read` + `parseDecisionItems`), unconfirmed legacy items in the section; ship verdict rule unchanged
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: remove the `## Ship Completed with Assumed Items` block (`[DELETE]` in `Architecture & Component Changes`); its items move into the section
  - **UPDATE:** `summaryVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: for `--workflow=ship`, pass `featureRows` = the design, build and debug `auto-decision` events
  - **READ:** `.bkit/core/engine/commands/workflow/summary.test.ts`: no existing case asserts `## Ship Completed with Assumed Items` (the heading appears only at `summary.ts:496`), so the new tests below are the first to cover the block
  - **READ:** `.bkit/core/engine/commands/workflow/decisions.ts`: the decision-file lines the engine writes for a confirmed, rejected and deferred item (lines 527, 531 and 583); the state-at-ship fixtures are built from these lines, or by running `decisions apply --by=owner` / `decisions pending --defer`, in #895's layout, never hand-typed
  - **DEPENDS ON:** 3, 4
  - **DONE WHEN:** the six tests below and every existing `summary.test.ts` and `workflows.test.ts` case pass; `rg -n 'Ship Completed with Assumed Items' .bkit/core/engine` finds no match outside tests that assert its absence
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > ship lists the feature's earlier design, build and debug rows` fails on a ship summary without the earlier "design.grill" and `debug.fix` lines
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > ship gives each rolled-up assumed accept its state at ship` fails on a confirmed item lacking "Confirmed by you at ship." or a deferred one lacking its needs-decision wording
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > ship lists unconfirmed items in the section with no separate heading` fails on "## Ship Completed with Assumed Items" still rendered
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > lists a rolled-up grill row and keeps a PASS ship at PASS` fails on the ship summary missing the rolled-up "the design assumes" line, or on that row turning a PASS ship into CONCERNS
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > ship renders state unknown for a rolled-up build row whose decision file is gone` fails on `buildSummary` throwing, or on the line lacking "state unknown (" and the missing artifact path
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows summary > ship reads the auto-decision rows of earlier runs in the status file` fails on the ship summary file listing only ship's own rows

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Build and debug write the record
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Decision Pause step 3's apply line gains `--point={PAUSE_POINT}`; the Decision Pause gate line names the record
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the Loop Question reads `counters progress` once, before the `LOOP_ASK` = false branch (`Architecture & Component Changes` § `bkit-debug.md`); with `ask` false it runs `decisions record` before its narration when the question would have asked (`LOOP_LIMIT` held, a stuck or worse trend, or a failed read); a routine continue writes nothing; `--artifact` is `LOOP_ARTIFACT`; the gate gains its line
  - **READ:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: lines 1905-1916 pin the single `counters progress` line and the routine-continue line, which the one-read layout keeps
  - **UPDATE:** `.bkit/instructions.md`: hand-edit the local entries of the edited lines (the debug Loop Question entries near lines 10086 and 10088, the build gate entry near line 9883)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: a `describe` for ask-point records
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: regenerated with `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: regenerated by the same run
  - **DEPENDS ON:** 1, 3
  - **DONE WHEN:** the four tests below pass; `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` passes unchanged; `pnpm tsx .bkit/core/engine/tools/instructions.ts` (the no-flag check) reports no drift; `.bkit/core/engine/render/trackers.test.ts` and `.bkit/core/engine/tools/instructions.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `every ask point records the choice it takes without asking > bkit-build.md passes its ask point to decisions apply --by=headless` fails on the apply line lacking "--point={PAUSE_POINT}"
    - `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `every ask point records the choice it takes without asking > bkit-debug.md records an ask-off Loop Question choice before it narrates` fails on the `LOOP_ASK` = false branch narrating "taken without asking" with no `decisions record --point=debug.{LOOP_POINT}` line before it
    - `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `every ask point records the choice it takes without asking > bkit-debug.md records on the would-have-asked branch and never on a routine continue` fails on the record line missing from the `LOOP_ASK` = false branch after the routine-continue line, or on a record line sitting in the routine-continue branch where the trend is neither stuck nor worse
    - `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `every ask point records the choice it takes without asking > bkit-debug.md records the choice when the progress read fails` fails on the exit-non-zero, `LOOP_ASK` = false arm going to the Failure Path or narrating with no `decisions record` line whose reason is "progress could not be read"

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Design records its assumed grill answers; every ask point is classified
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: Grill step 5 runs `decisions record --from-grill` after the grill file is written, in a fence nested under the existing `- **If** nobody was asked →` bullet (line 312), so the completeness contract reads it as a branch call; the grill gate gains its line
  - **UPDATE:** `.bkit/instructions.md`: hand-edit the local entries of the edited grill lines (near lines 10251-10253)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: the per-point classification table over `ASK_POINTS`, with `ship.merge` as failure-path-only
  - **UPDATE:** `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: two guards, outside `TEST FIRST` because each passes as soon as it is written: `classifies every ASK_POINTS entry` (with a `RED-PROOF:` case that runs the check over a synthetic point list holding one unclassified point and asserts `has no record classification`, as `question-option-format.test.ts:433-501` does), and `ship.merge goes only to the Failure Path` (every `MERGE_ASK` = false branch of `bkit-ship.md` ends in **Failure Path**, and no `taken without asking` narration is left)
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: a case over the shipped `bkit-design.md`
  - **READ:** `.bkit/core/workflows/bkit-ship.md`: no `taken without asking` narration is left once #911 has landed
  - **READ:** `deriveContract` in `.bkit/core/engine/checks/status-holes.ts`: a `"{BKIT}"` call in a `Step N` section is a required call unless it sits on a branch arm
  - **READ:** `branchLines` in `.bkit/core/engine/checks/status-holes.ts`: a line under a `- **If**` / `**Else**` bullet is a branch line
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: regenerated with `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`
  - **DEPENDS ON:** 2, 6
  - **DONE WHEN:** Precondition: `dev` holds #911 (`Pre-Flight` § Prerequisite Plans) before this task starts. The three tests below and both guards pass; the instructions no-flag check reports no drift; `trackers.test.ts` and `instructions.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `every ask point records the choice it takes without asking > bkit-design.md records its assumed grill answers only when nobody was asked` fails on Grill step 5 lacking "--from-grill", or on the fence not sitting under the `- **If** nobody was asked →` bullet
    - `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `every ask point records the choice it takes without asking > finds the record line of every classified point (not vacuous)` fails on a classified point whose workflow holds no matching record line (today `design.grill`, whose `decisions record --from-grill=` line is missing)
    - `.bkit/core/engine/checks/status-holes.test.ts` `source derivation > puts the design grill record call on a branch arm` fails on `deriveContract` over the shipped `bkit-design.md` finding no `decisions record` call, or giving it "branch: false", so a design run that asked the owner would read holey

<!-- bkit:task 7 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Add `bkit decisions record`; refuse the type in `status row`; skip it in step minutes — `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts`, `scripts/harvest/bkit-harvest.mjs`, `.bkit/core/.bkit/cli.md`
- TASK 2 (group 1, done): Add `decisions record --from-grill` — `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/.bkit/cli.md`
- TASK 3 (group 1, done): `decisions apply --by=headless` takes `--point` and writes one row per settled item — `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/commands/workflow/decisions.test.ts`, `.bkit/core/.bkit/cli.md`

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
| `bkit workflows summary --workflow=ship` reads the `auto-decision` rows of earlier runs in the status file | Unit (boundary: real temp git repo) | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| The headless build Decision Pause passes its ask point to `decisions apply` | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 6 |
| The debug Loop Question records an ask-off choice before it narrates, and a routine continue records nothing | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 6 |
| The debug Loop Question with `ask` false records `progress could not be read` when the progress read fails | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 6 |
| The design grill records its assumed answers only when nobody was asked | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 7 |
| The completeness contract derived from `bkit-design.md` puts the `decisions record` call on a branch arm, so a design run that asked the owner is not holey | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 7 |
| Every ask point has a record, or goes only to the Failure Path; a new ask point with neither fails | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 7 |

## Deviations

Plan currency FAILED (see docs/plans/202611/logs/902-show-every-choice/build-plan-current.md); the plan is NOT revised and you must not revise it. Follow the findings where the plan names old equivalents:
- Intent is ONE record per choice: reuse the existing `decision-answer` rows from #958 (decisions.ts apply --by=headless, appendRow ~:253, :673). Add NO second `auto-decision` row type.
- Use `ENGINE_ROW_TYPES` (ledgers/status.ts) instead of the planned `OWN_VERB_TYPES` map, `appendLocked` for the locked append, the 8 `ASK_POINTS` (incl. build.holistic), and `decisionItems(read, rel)` in summary.ts instead of `parseDecisionItems`. Ship confirm/reject/defer are `decision-answer` rows; the owner's reason uses `--reason-file`.
- A planned test that already passes and cannot go red: follow the tests step's own route for it; do not invent one.
- Group 1 landed (read its logs build-plan-tasks-1-log.md and build-plan-verify-1-2.md): `decisions record` (--file status.jsonl, --point, --question, --chose, --reason, --artifact, --from-grill) and `decisions apply --by=headless --point=...` write `decision-answer` rows with point/question/chose/reason/why/runtime/artifact/assumed. Headless rows carry `question` = item title with `q` beside it. The group 2 summary renderer must read these shapes as they are. `.bkit/core/workflows/bkit-build.md` still calls headless apply without --point: Task 6 adds `--point={PAUSE_POINT}`. Workflow word ceilings (prompts 79598, workflows 56692) must be matched or lowered, never raised.
- If a task has nothing left to build because #958 already did it, or the engine refuses with no route, STOP and report the exact state in your log.
