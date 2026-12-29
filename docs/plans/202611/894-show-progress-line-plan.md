<!-- bkit:anchor
baseSha: c12808aa7d4c89d9098f54d17f5a12bc6c56ba54
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: PASS
<!-- verdict:end -->

# Show a Progress Line When Each Step Starts Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

Every `/bkit-*` workflow shows the engine's `progressLine` only when a numbered step **finishes** (`.bkit/workflows.md` § Progress Lines). The long steps (`plan-generate`, `build-plan-tasks`, `ship-deferred-sweep`, `build-run-tests`, `build-challenge`) therefore start in silence: the owner cannot see which step runs, which group it serves or which retry it is until it ends. The orchestrator cannot print while a subagent runs, so the line has to come before the step's work begins.

Goals:

- Add a read-only engine verb, `bkit steps start`, that works out a step's **start** line from `status.jsonl` and the plan, reusing the done-line code (`runProgress`, `stepProgress`), and writes no step row.
- Run it at the head of every numbered step's work in design, plan, build, debug and ship, with the group and attempt each looped step already passes to its finish; `/bkit-auto` forwards the lines through both the shared `workflow-narrate` clause and an explicit Step 2 — Dispatch forwarding/pass-through line.
- Show the build group's Step 7 start line on every group entry, including a resumed one.
- On a resumed run, show the resumed step's start line right after `bkit workflows start`, so the owner sees the real % at once and not a run that looks back at 0%.
- Mark a passing `build-group-gate` line as the end of its group.
- Keep the docs that describe progress lines current in the same change (`.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `.bkit/instructions.md`, `CHANGELOG.md`).

Constraints: the engine stays stack-agnostic; workflow edits go to `.bkit/core/workflows/*.md` and reach the host mirrors only through `pnpm tsx .bkit/core/engine/cli.ts upgrade`; `dist/` is rebuilt in the same change as the engine edits.

**Related Issues:**

- #825 — Show a progress bar line after every workflow step (CLOSED)
- #1004 — Workflows: one start command for Step 1 of every workflow (OPEN; lands first: `bkit workflows start` then opens or resumes the run in Step 1, for all five workflows, and prints `resumed` and `resume.number`) — https://github.com/cbartens/bkit/issues/1004
- #979 — Debug: fix attempts never reset when a later run starts (CLOSED; debug attempts count within the active run) — https://github.com/cbartens/bkit/issues/979
- #945 — Print a show-this instruction with every progress line (OPEN; the owner's 4 December request for the real % on a resume came from there and is built here) — https://github.com/cbartens/bkit/issues/945
- #911 — Ship: a failed merge never reaches the diagnose and fix steps (CLOSED; Ship now has 12 steps with only Step 10 looped)
- #849 — Keep local dev synchronized after workflow close (OPEN; not a blocker per `894-built-on-current-steps-not-blocked-by-849` — if `#849` builds first, Ship drops from 12 to 11 steps by retiring Step 11 Update Local Dev and renumbering Close Workflow to Step 11; `step-table.ts` derives step totals cleanly either way)

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

Since #825, every `/bkit-*` workflow shows a progress line when a numbered step **finishes**. Long steps therefore start in silence: the owner doesn't see which step is running or why the wait is long until it's over.

### Success Criteria

- In all five step-listed workflows (design, plan, build, debug, ship), each numbered step that does work shows the engine's start line word for word before its work begins. `/bkit-auto` forwards those lines.
- The start line's % equals the % of the done line before it, and is never above the done line after it.
- In build, every task group shows a start line with `Group {g} of {G}` before Step 7 runs, and a passing group gate shows `Group {g} of {G} done`.
- A step re-entered by a retry loop, in any workflow, shows `Attempt {a} of {max}` in its start line.
- Start lines are worked out from `status.jsonl` and the plan alone and never write a status row, so a resumed run shows the same line it would have shown without the stop. That line shows right after Step 1's `workflows start`, and no lower % shows before the resumed step begins.

### Process Sketch

- **WHEN** a numbered step's work is about to begin **→ THEN** the orchestrator runs that step's `Start:` block and shows `Progress: {bar} {pct}% · Starting Step {n}/{steps} {title}` word for word, with the % of the done line shown just before it.
- **WHEN** a build task group begins Step 7, fresh or resumed **→ THEN** the start line carries `Group {g} of {G}` before the long `build-plan-tasks` wait; **WHEN** that group's gate passes **→ THEN** its done line ends `Group {g} of {G} done`.
- **WHEN** a retry loop re-enters a step (build verify / challenge / tests, debug fix / soak, ship merge) **→ THEN** its start line shows the lower % of that earlier step and `Attempt {a} of {max}`.
- **IF** a step is skipped, is a Decision Pause, an owner pause or unnumbered bookkeeping **→ THEN** no start line shows; a skipped step still prints its done line as today.
- **IF** `workflows start` prints `resumed: true` **→ THEN** the orchestrator shows the start line of Step `resume.number` right after it, and shows no other progress line until that step begins.
- **IF** the run stops and resumes **→ THEN** the resumed step shows its start line once, worked out again from `status.jsonl`, identical to the line an unstopped run shows.
- **IF** the run is headless or in the cloud, or the screen is 375px wide **→ THEN** the line prints without waiting, and its `Progress: {bar} {pct}%` part stays within 25 characters so it never wraps.

### Concrete Example

**Setup:** The owner runs `/bkit-build #894` on a plan with three task groups. Group 1 is done and its group gate passed, so the last line shown was `Progress: ████░░░░░░ 36% · Step 8/16 Plan Verify · Group 1 of 3 done`. Build's total is `6 + 3·3 + 7 = 22` units.

**Steps:**

1. The orchestrator briefs group 2 at Step 7 sub-step 1 → it runs `"{BKIT}" steps start --file="{STATUS}" --workflow=build --number=7 --group=2` → the engine prints `progressLine: Progress: ████░░░░░░ 36% · Starting Step 7/16 Plan Execute · Group 2 of 3` and appends no step row.
2. The orchestrator shows that line word for word → the `@bkit-build-plan-tests` and `@bkit-build-plan-tasks` subagents run for 20 minutes while the owner already sees which group is in flight.
3. Step 8's verify returns FAIL, Step 9 fixes the gaps (`Progress: ██████░░░░ 55% · Step 9/16 Plan Gaps Remediate · Group 2 of 3`), and the run goes back to Step 8 → the Step 8 start line reads `Progress: █████░░░░░ 45% · Starting Step 8/16 Plan Verify · Group 2 of 3 · Attempt 2 of 3`, lower than the Step 9 done line before it.
4. The second verify passes and the group gate passes → the gate's done line reads `Progress: █████░░░░░ 50% · Step 8/16 Plan Verify · Attempt 2 of 3 · Group 2 of 3 done`. Group 3 starts → `Progress: █████░░░░░ 50% · Starting Step 7/16 Plan Execute · Group 3 of 3`.
5. The session stops while group 3's tasks run, and the owner resumes → Step 1's `workflows start` prints `resumed: true`, `resume.number: 7` and `resume.group: 3`, and the orchestrator shows `Progress: █████░░░░░ 50% · Starting Step 7/16 Plan Execute · Group 3 of 3` right away. Steps 1-2 finish without a line of their own; the orchestrator then runs Step 7's start block before the sub-step it enters, and the engine, passing over group 3's own Step 7 rows, prints `Progress: █████░░░░░ 50% · Starting Step 7/16 Plan Execute · Group 3 of 3` again.

**Outcome:** Every wait starts with a line naming the step, the group and the attempt, and no start line ever shows a higher % than the done line that follows it.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| First step of a workflow | Start line shows 0% and an empty bar |
| Step skipped (e.g. Plan Convert when the plan is already in task-block form, ship Step 4 on Path A) | No start line; the done line still prints as today |
| Decision Pause, owner pause, unnumbered bookkeeping | No start line |
| Build before Step 4, so no plan yet | G counts as 1, as for done lines |
| Group gate that fails or goes to gaps remediation | No `done` suffix; the done suffix appears only on the passing gate |
| Retry loop that goes back to an earlier step | That step's start line shows the lower % and the attempt |
| Resume after a stop | The resumed step shows its start line when it begins, worked out again from `status.jsonl` |
| Steps 1-2 repeating on a resumed run | Step 1's 0% start line prints first, because nothing is known yet; right after `workflows start` prints `resumed: true`, the resumed step's line shows the real %. The remaining lines of Steps 1-2 are not shown, because they would drop back to a low % |
| Headless / cloud run | Start lines print; nothing waits on them |
| Start line on a 375px-wide phone | The `Progress: {bar} {pct}%` part never wraps, as for done lines |
| Step that follows a conditional step which did not run (build Step 10 after the last group, build Step 15 after passing tests, ship Step 5 on Path A) | The start % is the last finished position's %, not the skipped position's; the following done line takes the jump |
| Step re-entered mid-way after a resume or a handover, with some of its own rows already written (build Step 7 after `build-plan-tests`) | The engine passes over the step's own trailing rows (same number and group), so the line equals the one the step showed when it first began |
| Gate-only positions that write no row (Step 1 in every workflow, ship Steps 3 and 9) | Counted as finished once the run is past them, so the next start line equals their gate done line |
| Step 1 starts before `repo info` has run | The block runs through the `{BKIT}` lookup expression and prints 0% with no `--file` |
| `--number` outside the workflow's step table, `--step` the table places at another number, an unknown workflow, or a non-integer `--group` / `--attempt` | Exit 2, no `progressLine`, nothing written |
| `--step` naming a row outside the step table (`build-decision`, `build-tests-red`) | Exit 0 with no `progressLine`, the rule `steps finish` follows for those rows |
| Unreadable `status.jsonl` or an invalid plan | The same exit codes the done line uses (`EXIT_NO_STATUS`, usage for an invalid plan); no line |
| `/bkit-auto` delegating to a workflow | Auto shows the delegated workflow's start lines as it shows its done lines |
| Last build group (no group gate runs) | No `done` suffix; Step 10's start line marks the end of the loop |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Start line for a flat workflow uses the units finished before the step, with `Starting Step` wording | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 1 |
| Start line for the first step is 0% with an empty bar | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 1 |
| Build start line inside group 2 of 3 shows `Group 2 of 3` and the % before Step 7 of that group | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 1 |
| Start line on attempt 2 of a looped point shows `Attempt 2 of {max}` for each of build, debug and ship | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 1 |
| Start line's `Progress: {bar} {pct}%` part stays within 25 characters at every position of every workflow | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 1 |
| Start line after a conditional step that did not run (build Step 10 after the last group, build Step 15 after passing tests, ship Step 5 on Path A) shows the last finished position's %, not the skipped position's | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 1 |
| Start line of a step a retry loop goes back to shows the lower % (build Step 8 after a Step 9 done line, build Step 4 after a Step 8 convert retry) | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 1 |
| Passing group gate line ends `Group {g} of {G} done`; a failing one does not | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 2 |
| A passing group gate on attempt 2 ends exactly `· Attempt 2 of {max} · Group {g} of {G} done` and names `Group {g} of {G}` once | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 2 |
| The last build group's Step 8 done line, with no group gate after it, carries no `done` suffix | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 2 |
| Start command prints `progressLine` and writes no status row | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| Start command rejects an unknown step and prints no line for skipped or unnumbered steps | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| Start line's attempt equals the attempt the step's following done line records, at each looped point (build verify, challenge round and tests; debug tests, remediate and soak; ship merge) | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| An explicit `--attempt` / `--attempt-of` wins over the completion-time values `stepProgress` applies (debug remediation count, saved soak count, saved challenge round) | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| After a gate-only position that writes no row (Step 1, ship Steps 3 and 9), the next start line's % equals that position's gate done line | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| A build start line before Step 4, with no plan yet, counts `G` as 1 | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| An unreadable `status.jsonl` exits `EXIT_NO_STATUS` (3) with no line | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| An invalid plan exits with the usage code, names the plan and prints no line | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| A resumed build run shows the same start line for the resumed step as the same run before the stop, and a group start line equals the passing gate line before it, in a real git worktree | Integration | `.bkit/core/engine/commands/workflow/progress.integration.test.ts` | 3 |
| Step 1's start line, with no `--file` and no status file, prints 0% | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| Start command refuses an unknown workflow, a `--step` the table places at another number, both `--attempt` and `--attempt-of`, a non-integer `--group` / `--attempt`, and neither `--number` nor `--step`, each with exit 2, a message naming the bad input, no `progressLine` and nothing written | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| The start-line narration and `/bkit-auto` Step 2 — Dispatch forwarding contract survive every host render (Claude, Cursor, Codex, Antigravity, OpenCode) | Unit | `.bkit/core/engine/render/hosts.test.ts` | 5 |
| The **Resume:** line of all five step-listed workflows shows the start line of Step `resume.number` right after `workflows start` prints `resumed: true`, and no other progress line before that step begins | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| Each design and plan numbered step section runs `steps start` with its own `--workflow` and `--number`, after any skip line and before its first subagent or completion | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| The plan workflow's completeness contract requires each step's `steps start` call: a journal with the step's done call but no start call reports a hole for that call, and one with both reports none | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 5 |
| Each debug and ship numbered step section runs `steps start` after any skip/route lead and before its first subagent or completion, and only the looped steps (debug Steps 3, 6, 7, 8; ship Step 10 only) pass the attempt their done line shows | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| Each build numbered step section runs `steps start` after any skip line (inside the work sub-step for Steps 4, 5 and 11, with a route-decided skip finish outside the rule) and before its first subagent or completion, with `--group={GROUP}` on Steps 7-9 and Step 7's only start call in sub-step 2 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| Every numbered step section in the five workflow files shows the start line before its work, and build's group-start blocks no longer discard their output | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| A two-group build journal, with Step 7 entered once per group (one fresh entry, one resumed) and one start call per entry, reports zero start-call holes for Step 7 (and reports a missing-call hole when an entry omits `steps start`) | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 7 |

The engine cannot tell that a step was skipped: the "skipped" half of the row "Start command rejects an unknown step and prints no line for skipped or unnumbered steps" is covered by where each `Start:` block sits (the placement rows of Tasks 5-7), so no engine test detects skips. Under settled Option A (`894-start-block-per-numbered-step`), the issue row's "no longer discard their output" is met by the group start call that runs before the `build-group-start` write, not by removing that write's `>/dev/null`.

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

<!-- prettier-ignore -->
| Item | Kind | Detail |
| --- | --- | --- |
| `bkit steps start` | New verb (name) | Read-only; flags `--workflow --number --step --group --attempt --attempt-of --file`; output key `progressLine`. Listed in `.bkit/cli.md` as `by hand`. |
| `Starting Step {n}/{steps} {title}` | New output wording | The start line's text after the bar and %; the `Progress: {bar} {pct}%` prefix is unchanged. |
| `· Group {g} of {G} done` | Changed output | Replaces `· Group {g} of {G}` on a passing `build-group-gate` done line and moves after any `· Attempt` suffix. Not breaking for scripts: `progressLine` is display text, and no reader parses it (`grep -rn "progressLine"` over `.bkit/core/engine` finds only writers and tests). |
| `Start:` | New workflow step label | Unnumbered lead in each numbered step, beside `Route:` and `Finish:`. |
| `workflow-narrate` clause | Changed shared text | Old wording moves to `retired` (unless the new text starts with it); `pnpm instructions:sync` rewrites all six workflow carriers. |
| `workflow-resume` clause | Changed shared text | The **Resume:** bullet of all five step-listed workflows (design, plan, build, debug, ship — `carriers: workflow all except bkit-auto`) gains the start-block rule and the line shown right after a resumed `workflows start`; old wording moves to `retired` (unless the new text starts with it); `pnpm instructions:sync` rewrites all five carriers. |
| Completeness contract (`.bkit/core/engine/checks/status-holes.ts`) | Changed required calls | Each `"{BKIT}" steps start` line in a step section becomes a required call of that step's visit, as every `"{BKIT}"` call is; a call above the journal window (Step 1's, which runs before `workflows start`) is matched when journaled, never required. A closed run keeps its stored completeness row. An unclosed run that spans the upgrade is recomputed against the new workflow text by `readCompleteness`, `previousRunWarning` and `pnpm bkit:audit:status`, and reports each start call it never made as a hole (settled Option A; version-gated completeness is deferred under `894-completeness-contract-version-gating`). |

No status row, flag or exit code of an existing verb changes; the completeness contract's required calls change as the row above says. No migration: consumers receive the new workflow text and engine through `bkit upgrade`.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

### Settled Decisions (Option A defaults & owner rulings)

No unresolved open questions remain. All five plan-time questions are settled on Option A per the owner's 2026-11-10 readiness sign-off ("build can run on the defaults"), 2026-11-17 decisions (release-note approval of `· Group {g} of {G} done`, unblocking from `#849`, and `894-start-block-per-numbered-step`), and 2026-12-01 refresh ruling (`849-refresh-plan-fold-publish-dev-advice`):

<!-- prettier-ignore -->
| Topic | Settled Choice | Decision / Source |
| --- | --- | --- |
| Read-only start verb & step key | **Option A:** `bkit steps start` keyed on `--number` (plus optional `--step`, `--group`, `--attempt` / `--attempt-of`, `--file`), reusing `stepProgress`. `--fid` and `--month` are not needed: once #1004 has landed, every workflow holds `{STATUS}` from Step 1. | `894-steps-start-read-only-verb`; 2026-11-10 owner sign-off |
| Start % after a skipped or gate-only step | **Option A:** **finished-before, capped by position** — the smaller of the step's positional start and the last finished position's done % (with Step 1 and row-less positions counted as finished once passed); forward flow equals the prior done line and a retry loop back shows the lower %. | `894-start-percent-finished-before`; 2026-11-10 owner sign-off |
| Passing group-gate suffix | **Option A:** `· Group {g} of {G} done`, replacing `· Group {g} of {G}` and placed last after any `· Attempt {a} of {max}` (approved for release notes). | `894-group-gate-done-suffix`; 2026-11-17 owner decision |
| Build group-start output | **Option A:** run `steps start --number=7 --group={GROUP}` on every group entry in Step 7 sub-step 2, ahead of the once-per-group `steps done --step=build-group-start … >/dev/null` bookkeeping write (which keeps `>/dev/null`). | `894-start-block-per-numbered-step`; 2026-11-10 & 2026-11-17 owner decisions |
| Completeness check (`status-holes.ts`) | **Option A:** `steps start` calls inside the journal window stay required like every `"{BKIT}"` call; version-gated completeness for runs spanning the upgrade stays out of scope (`894-completeness-contract-version-gating`). | `894-start-block-per-numbered-step`; 2026-11-10 & 2026-11-17 owner decisions |
| Ship step list & `#849` sequencing | **Target current 12-step Ship** (post-`#911`: only Step 10 `ship-merge-pr` is looped; Steps 11–12 are Update Local Dev and Close Workflow, unlooped). `#894` does not wait for `#849`; if `#849` builds first, Ship drops from 12 to 11 steps and `step-table.ts` derives totals cleanly either way. | `894-built-on-current-steps-not-blocked-by-849` (2026-11-17); `849-refresh-plan-fold-publish-dev-advice` (2026-12-01) |

### Assumptions

- **Assumption [check this first]:** #1004 lands before this plan is built, so Step 1 of all five workflows opens or resumes the run through `bkit workflows start` and holds `{STATUS}`, `resumed` and `resume` from its output → if it has not landed, Step 2 has no `{STATUS}` to pass and the line after a resume has nothing to read its step from.
- **Assumption:** The line shown right after a resume names the step and the group but no attempt, because the attempt source of some steps is only known inside the step; the step's own start line adds it → if the owner wants the attempt at once, the **Resume:** line needs a per-step attempt source.
- **Assumption:** "Never write a status row" means no `step-done` (or any other step) row; the CLI's ordinary `engine-call` journal row for each `steps start` call still lands in `status.jsonl`, as it does for `steps gate` → if the owner means no row of any kind, the verb must opt out of the journal, and the Tier-3 status-holes sweep (`.bkit/core/engine/checks/status-holes.ts`) would then report every start call as missing evidence.
- **Assumption:** Build Step 7's only start call is the one in sub-step 2, because `GROUP` is unset before `context brief --next` runs, and a null `GROUP` routes to Step 10; a resume into Step 7 runs that call once when sub-step 2 runs, not a second time before it → if the resume entered Step 7 past sub-step 2, the group's start line would not show on that resume.
- **Assumption:** Each looped step's start call passes the attempt its own done line records: build Step 8 `--attempt-of=build-plan-verify:next`, Step 9 `build-plan-verify:current`, Step 11 `--attempt={CHALLENGE_ROUND}` (in sub-step 2 once sub-step 1 has resolved `CHALLENGE_ROUND` and cleared any `CHALLENGE_DONE` skip), Step 12 `build-run-tests:next`, Steps 13-14 `build-run-tests:current`; debug Step 3 `debug-run-tests:next`, Step 6 `debug-run-tests:current`, Step 7 `debug-failure-remediate:next`, Step 8 `debug-failure-soak:next`; ship **Step 10 only** `ship-merge-pr:next` (post-`#911`, Ship Steps 11–12 are Update Local Dev and Close Workflow and are not looped; if `#849` lands first, Step 11 retires and Close Workflow becomes Step 11, still unlooped) → if a finish changes its attempt source later, its start line shows a different attempt from its done line until the start call is updated.
- **Assumption:** In start mode an explicit `--attempt` / `--attempt-of` wins over the completion-time overrides in `stepProgress` (debug remediation count, saved soak count, saved challenge round), because at a step's start the saved fields still hold the previous round → if the overrides were applied, the start line of debug soak and build challenge would show the previous attempt.
- **Assumption:** A step that decides to skip itself through a route (build Steps 4, 5 and 11; ship Step 5) places its `Start:` block at the head of the work sub-step the route enters (after ship Step 5 sub-step 1's reuse-skip check); a step behind a `**Skip if**` / `**Run only if**` line (or a pre-work redirect such as ship Step 9's `RECONCILE_REQUIRED` lead and build Step 8's `Run § Pending takeovers first.` lead) places it after that line → if a step skips in a way the plan did not list, it shows a start line on its skip route until the shape test's skip rule is widened.
- **Assumption:** Renumbering sub-steps is avoided: the `Start:` block is an unnumbered lead before sub-step 1 (or a lead inside the work sub-step), so no `sub-step N` route reference changes → if a step's first sub-step must hold the call, its route references move and the matching `.bkit/instructions.md` local entries need rewriting (knowledge row `renumbering-a-workflow-leaves-instructions-md-local-entries-stale`).
- **Assumption:** The `CHANGELOG.md` entry goes in a new top block for the next version, because `## [6.2.0]` is released → if the owner keeps an open block elsewhere, the entry moves there.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Approach | Why rejected or chosen |
| --- | --- |
| **Chosen:** a read-only `bkit steps start` verb, one `Start:` block per numbered step | Deterministic output from the same code as the done line; every call inside the journal window is journaled and required, so the status-holes sweep can see a skipped start call (pinned by the `status-holes.test.ts` cases of Tasks 5 and 7; settled Option A); the shape test can hold every step to it. |
| Header-only instruction ("before each step, run `steps start`") with no per-step block | Fewer edits, but the orchestrator must compute `--number`, `--group` and the attempt itself, the shape test has nothing to check per step, and the sweep has no required call to miss. |
| Return the next step's start line from the previous step's `steps finish` | The engine does not know the route: the next step depends on verdicts and loop budgets decided after the finish (build Step 8 → 7, 9 or 10). |
| Let the orchestrator write the line in prose | Loses the exact bar, rounding and attempt budget; the #825 decision keeps progress engine-derived. |
| Positional-only start % (`(n - 1)` units) | Simpler, but jumps above the last shown line after a skipped conditional step, breaking the confirmed "equals the done line before it" criterion (Settled Decisions). |
| Persist a progress high-water mark | Rejected by #825: goes stale when groups are added and hides retries. |

**Future phase:** duration weighting and a live status bar stay out of scope (`Out of Scope`); a per-task line inside Plan Execute (`894-per-task-progress-line`) was closed as not wanted by the owner.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| A line per plan task inside Plan Execute (`Task {t} of {T}`) | No Success Criterion, scenario or matrix row needs it; closed as not wanted by the owner (progress stops at step and task-group level) | Issue § Out of Scope (`docs/deferrals.jsonl` `894-per-task-progress-line`, CLOSED) |
| Weighting the % by how long steps take | Changes accuracy, not how often lines appear; the criteria fix the % to the existing unit count | Issue § Out of Scope; timing design (`825-duration-weighted-progress`) |
| A live bar in a status line or app UI | The criteria ask for chat lines only | Issue § Out of Scope; separate surface design (`825-live-status-bar-ui`) |
| Judging a run's completeness by the workflow version it started on | No Success Criterion, scenario or matrix row needs it; the plan states how runs spanning the upgrade are judged instead (Breaking Changes) | A completeness-checker change of its own that stamps the contract or workflow version on each run (`docs/deferrals.jsonl` `894-completeness-contract-version-gating`) |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Keep local `dev` level with `origin/dev` after every landing | #849 (open), `docs/plans/202611/849-keep-local-dev-plan.md` | Retires Ship Step 11 (Update Local Dev) and renumbers Close Workflow to Step 11; edits `bkit-ship.md`, `step-table.ts` and `bkit-ship.none.txt` | Keep separate (`894-built-on-current-steps-not-blocked-by-849`). If `#849` builds first, Ship drops from 12 to 11 steps — `step-table.ts` derives step totals cleanly either way, and Task 6 writes `Start:` blocks on the 11 remaining Ship steps. |
| Owner Stop writes the full handover in debug, build and ship | #913 (open) | Touches the Failure Path / handover sections of build, debug and ship; those sections carry no `Start:` block | Keep separate; no shared lines expected. |
| Show every choice made without asking in each workflow's summary | #902 (planned) | Summary steps (design 10, plan 7, build 15, debug 10, ship 6) gain a `Start:` block here | Keep separate; re-check the Summary step leads if `#902` lands first. |

## Security & Privacy

- [ ] **New API Route** — not applicable: no route.
- [ ] **New DB Table/Column** — not applicable: no database.
- [ ] **Role-Gated Mutation** — not applicable: the verb mutates nothing.
- [x] **User Input** — the verb's flags are validated in its own handler (`positiveInt`, the `WORKFLOW_STEPS` lookup, `derivedCounter`'s spec check), never only by the workflow text.
- [ ] **PII** — not applicable: the line holds step numbers, titles, group and attempt counts only.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable.

None — no new routes, DB writes, secrets, or user input beyond the validated CLI flags above (`docs/security.md`: the untrusted-content model is unchanged, since the line is built from first-party `status.jsonl` and plan files).

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no package is added or removed; `package.json` and `pnpm-lock.yaml` stay as they are.
- [ ] **Dependency Versions:** no dependency is added or removed, and this plan uses no API newer than the installed versions on `dev` (`c12808aa7`, bkit 6.2.0). Original plan-time `pnpm bkit:deps:outdated` check (2026-11-10) found dev-only lag only.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`; every capability extends `runProgress`, `stepProgress`, `stepsCommand`, the shared `workflow-narrate` / `workflow-resume` clauses, `bkit-auto.md` Dispatch or `workflow-shape.test.ts`.
- [ ] **User Context:** every file the runbook names exists and was re-verified against `c12808aa7`; all five plan-time questions are settled on Option A (2026-11-10, 2026-11-17, 2026-12-01 owner decisions).
- [ ] **Project Context:** read `docs/decisions.jsonl` (`825-progress-derived-from-current-step-and-plan`, `894-start-block-per-numbered-step`, `894-built-on-current-steps-not-blocked-by-849`, `849-refresh-plan-fold-publish-dev-advice`), `docs/deferrals.jsonl` (`825-duration-weighted-progress`, `825-live-status-bar-ui`, `894-completeness-contract-version-gating`; `894-per-task-progress-line` CLOSED), `docs/knowledge.jsonl` (`renumbering-a-workflow-leaves-instructions-md-local-entries-stale`, `instructions-store-clause-text-and-local-entries-need-hand-edits`, `wording-retired-prefix-of-new-text-and-loose-list-items`, `capability-register-drift-reached-dev-through-warn-only-pre-push`, `capability-register-pr-gate-checks-the-merge-ref`), and `docs/failures.jsonl` (`status-holes-shared-row-key-splits-build-step-7` and `status-holes-tasks-tick-between-two-finish-lines`, both now CLOSED on `dev`).
- [ ] **Testing & Quality:** tiers follow `docs/testing.md` § Which tier does a behaviour need? and § Tiers: pure line arithmetic is Unit (`step-table.test.ts`); in-process command runs against a real temp git repo are Unit (boundary: real temp git repo) in `steps.test.ts`; the multi-module resume flow in a real worktree is Integration (`progress.integration.test.ts`); shipped workflow text is checked by Unit tests in `.bkit/core/engine/audits/workflows/`. No mocks at the `status.jsonl` boundary.
- [ ] **Prerequisite Plans:** [#1004 — Workflows: one start command for Step 1 of every workflow](https://github.com/cbartens/bkit/issues/1004) lands first (the issue's blocked-by list). `#825` shipped in 6.1.0; `#895` and `#911` have landed on `dev`. `#849` is not a blocker (`894-built-on-current-steps-not-blocked-by-849`): if `#849` lands first, Ship drops from 12 to 11 steps and `step-table.ts` derives totals cleanly either way (see `Suggested Scope Expansion`).

### Conditional

- [ ] **Secrets & Env Vars:** not applicable — no new credential or env var.
- [ ] **Schema State:** not applicable — no database; `status.jsonl` rows are read only (`.bkit/jsonl.md`), and no row shape changes.
- [ ] **Architecture & UI:** no new file and no UI; the new verb sits in `.bkit/core/engine/commands/workflow/steps.ts` beside `finish` / `gate`, as `docs/architecture.md` places engine verbs.
- [ ] **Observability:** the start verb logs only through `ctx.log` with the `[bkit-steps]` tag on a usage error, like `steps gate`; its `engine-call` journal row follows `.bkit/core/engine/ledgers/journal.ts`. No new log names.
- [ ] **Notifications:** not applicable — no alert or toast.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Data Schema Integration

No database. The feature reads the workflow run log (`status.jsonl`, contract in `.bkit/core/engine/ledgers/status.ts` and `.bkit/jsonl.md`) and the plan's task-group markers; it writes no step row and changes no row shape.

### Data Schema Usage

- **Input (Read):** `status.jsonl` `step-done` rows of the active run (`step`, `status`, `group`, `attempt`, `verdict`, saved limit and grant fields read by `savedPointLimit`); `docs/plans/{YYYYMM}/{FID}-plan.md` `<!-- bkit:group N start -->` markers (through `planFiles` and `parsePlanBlocks`).
- **Output (Write):** none for the start verb beyond the CLI's ordinary `engine-call` journal row; the group-gate suffix changes only the printed `progressLine`, never a row.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Start-line arithmetic (finished-before %, `Starting Step` wording, group and attempt suffixes) | `.bkit/core/engine/commands/workflow/step-table.ts` | Serena `find_symbol runProgress` (body read); `grep -rn "Starting Step\|steps start"` over `.bkit/core`, `.bkit/*.md`, `docs/*.md` (no hit); `docs/capabilities.md` has no progress row | `runProgress` — renders done lines from position, groups, attempt and max; missing a start mode and a finished-before input | EXTEND | Add `start` and `after` inputs; the bar, rounding, group and attempt suffixes stay shared. |
| Passing group-gate end marker | `.bkit/core/engine/commands/workflow/step-table.ts`, `.bkit/core/engine/commands/workflow/steps.ts` | `grep -n "build-group-gate"` over `steps.ts`, `step-table.ts`, `bkit-build.md`; read `stepProgress` | `runProgress` group suffix; `stepProgress` builds its input from the row | EXTEND | `runProgress` gains a `groupDone` input; `stepProgress` sets it for a `DONE` `build-group-gate` row with verdict `PASS`. |
| Gather start inputs from the run (last finished position, groups, attempt, limit) | `.bkit/core/engine/commands/workflow/steps.ts` | Read `stepProgress`, `progressPoint`, `derivedCounter`, `steps gate --progress-number` handling; `grep -n "derivedCounter\|savedPointLimit\|allRunsDoneSteps"` | `stepProgress` — reads runs, plan groups, saved limits, attempts; used by `finish`, `done`, `gate` | EXTEND | Add a start mode to `stepProgress` that finds the last finished position and lets an explicit attempt win; no second reader. |
| Read-only start command | `.bkit/core/engine/commands/workflow/steps.ts` | Read `stepsCommand.verbs` (`done`, `finish`, `verdict`, `gate`, `stub`); `grep -n "verb:\|verbs:"` in `commands/workflow/status.ts` (`route`, `resume`) | `steps gate --progress-number` — renders a line, but only after gate checks and only for a completion; `status route` / `status resume` — read-only, answer other questions | EXTEND | Add a `start` verb to `stepsCommand`, reusing `FILE_FLAG`, `WORKFLOW_FLAG`, `GROUP_FLAG`, `positiveInt`, `derivedCounter` and the gate's `--fid` / `--month` file resolution. |
| Narration rule for start lines on every host | `.bkit/instructions.md`, `.bkit/core/workflows/bkit-auto.md` | Read § `workflow-narrate` (line 2619), `bkit-auto.md` Step 2 — Dispatch sub-step 3 (lines 162-163), and `hosts.ts` (`applyT2`, `applyAntigravityToolRewrites`) | `workflow-narrate` clause (all six workflows) + `bkit-auto.md` Step 2 sub-step 3 forwarding pattern (`## Documentation Warnings` line 163) | EXTEND | Edit the clause's `text` block, move the old wording to `retired` unless the new text starts with it, run `pnpm instructions:sync`, and add an explicit `progressLine` forwarding/pass-through line to `bkit-auto.md` Step 2 sub-step 3 (reconciling `#964` finding L8). |
| Resume rule naming the start block | `.bkit/instructions.md` | Read § `workflow-resume` (line 3097, `carriers: workflow all except bkit-auto`); verified all five phase workflows carry the shared clause | `workflow-resume` clause (design, plan, build, debug, ship) | EXTEND | Edit the clause's `text` block and sync all five carriers through `pnpm instructions:sync`. |
| Completeness check of start calls | `.bkit/core/engine/checks/status-holes.test.ts` | Read `requiredCalls`, `sectionCalls`, `branchLines` and `deriveContract` in `.bkit/core/engine/checks/status-holes.ts` (journal window: calls above `workflows start` are never required); `grep -n "deriveContract"` over `status-holes.test.ts` | `deriveContract` on the source workflow md; the existing journal-replay cases | EXTEND | New cases replay journals against the derived plan and build contracts; `status-holes.ts` stays as it is under settled Option A. |
| Per-step start call in each workflow | `.bkit/core/workflows/bkit-{design,plan,build,debug,ship}.md` | `grep -n "^## \|^### "` per workflow; read build Steps 4-8, plan Steps 1-4, ship Steps 3-4 | Each step's existing `Finish:` block pattern | EXTEND | Add a `Start:` block mirroring `Finish:`. |
| Workflow text check | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Read its imports and `resume` / `promoted parsers` describes; `grep -rn "stepSections"` | `stepSections` from `.bkit/core/engine/checks/status-holes.ts`, `WORKFLOW_STEPS`, `commandLines` | EXTEND | New `describe` block over the same parsers. |
| Host-parity check | `.bkit/core/engine/render/hosts.test.ts` | `grep -rln "progressLine\|Narrate"` over engine tests; read `workflow progress narration` describe | `preserves the progress contract across hosts` | EXTEND | Add start-line assertions to the same rendered-host loop. |

No `NEW` rows: every capability extends an existing file.

## Architecture & Component Changes

Engine first (line arithmetic, then the verb), then the shipped workflow text, then the docs. No new file.

**Ledger rows:** `894-steps-start-read-only-verb`, `894-start-percent-finished-before`, `894-group-gate-done-suffix`, `894-start-block-per-numbered-step`, `894-built-on-current-steps-not-blocked-by-849`, `849-refresh-plan-fold-publish-dev-advice`, `894-per-task-progress-line`, `825-duration-weighted-progress`, `825-live-status-bar-ui`, `894-completeness-contract-version-gating`

### Database Migrations

None — no database.

### Engine

#### [MODIFY] `.bkit/core/engine/commands/workflow/step-table.ts`

- **Existence Check:** exists; `runProgress` at lines 259-291, `WORKFLOW_STEPS.ship` (12 steps) at lines 158-195, `WORKFLOW_STEPS.build` (16 steps) at lines 57-132.
- `runProgress` gains three optional inputs:
  - `start?: true` — render the start line: `Progress: {bar} {pct}% · Starting Step {n}/{steps} {title}`, then `· Group {g} of {G}` for build Steps 7-9, then `· Attempt {a}[ of {max}]` when `attempt > 1`.
  - `after?: { number: number; group?: number }` — the last finished position; in start mode the % is the smaller of `round(100 · (position − 1) / total)` and that position's done %, with the same 99% cap and ten-cell rounding. With no `after` the start % is positional (so Step 1 is 0%).
  - `groupDone?: true` — in done mode, replace `· Group {g} of {G}` with a final `· Group {g} of {G} done` after any attempt suffix.
- The done-mode output for every existing input stays byte-identical. Step totals derive directly from `WORKFLOW_STEPS[workflow]` (so if `#849` later reduces Ship from 12 to 11 steps, `runProgress` reflects it with no formula change).

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** exists; `progressPoint` at line 616 (ship `"ship.merge"` matches `["ship-merge-pr"]` only at line 629), `stepProgress` at line 634, `derivedCounter` at line 1076, `stepsCommand` at line 2239, `gate` verb at line 2591.
- `stepProgress(cwd, r, number?, mode?)`:
  - Done mode (today's callers): sets `groupDone` when `r.step === "build-group-gate"`, `r.status !== "FAILED"` and `r.verdict === "PASS"`.
  - Start mode: reads the active run; finds the last `DONE` row whose step the table numbers, passing over trailing rows of the same number and group; counts Step 1 and table positions with no `step` key as finished once the starting number is above them; passes the result as `after`; takes the attempt from the explicit value only; resolves the loop point from `--step` or the number's first table key; reads `max` with `savedPointLimit` as today.
- New `start` verb on `stepsCommand` (`use: "by-hand"`, since it writes no run state):
  - Flags: `--workflow` (required), `--number`, `--step`, `--group`, `--attempt` (`n` or `next`, `next` needs `--step`), `--attempt-of` (`<step>:<next|current|count>[:all]`, through `derivedCounter`), `--file` (optional: with none, only Step 1's line prints, at 0%).
  - Validation, in the handler: `--number` or `--step` required; unknown workflow, a `--number` outside `WORKFLOW_STEPS`, a `--step` the table places at another number, both `--attempt` and `--attempt-of`, a non-integer `--group` / `--attempt` → exit 2 with no line. A `--step` outside the table → exit 0 and no `progressLine`.
  - Output: `progressLine` (absent when no line applies). Exit codes: `EXIT_NO_STATUS` for an unreadable `status.jsonl`, usage for an invalid plan, as `stepProgress` throws them.
  - Writes no row and makes no commit.
- `dist/` rebuilt with `pnpm build` in the same change.

### Workflows

#### [MODIFY] `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md`

- **Existence Check:** all exist; numbered step sections match `WORKFLOW_STEPS` (pinned by `workflow-shape.test.ts` § resume).
- Each numbered step gains an unnumbered `Start:` lead with one block, e.g. plan Step 3 (before its `status invocation` lead):
  ```bash
  "{BKIT}" steps start --file="{STATUS}" --workflow=plan --number=3
  ```
  - Step 1: before `repo info`, with no `--file` (the `{BKIT}` lookup expression applies until `repo info` runs).
  - Step 2 onwards passes `--file="{STATUS}"`, which every workflow holds from Step 1's `workflows start` (#1004).
  - After a `**Skip if**` / `**Run only if**` line (and after pre-work leads: build Step 8's `Run § Pending takeovers first.`, ship Step 9's `RECONCILE_REQUIRED` redirect, ship Step 11's `**Run only if** state = MERGED.`); inside the work sub-step for route-decided skips (build Step 4 sub-step 2, build Step 5 sub-step 3, build Step 11 sub-step 2 once sub-step 1 resolves `CHALLENGE_ROUND` and clears any `CHALLENGE_DONE` skip, and ship Step 5 sub-step 2 after sub-step 1's reuse-skip check). A route-decided skip finish before that sub-step (build Step 5 sub-step 2) sits outside the placement rule. In `bkit-build.md` **Open decision** step 3 (`from = challenge`, lines 61-65), which invokes Step 11 sub-steps 2 and 5 to restore open challenge tasks during a Decision Pause resume, clarify that it runs `challenge gate` only (skipping `Start:` so a Decision Pause never emits a Step 11 start line).
  - Looped steps pass the attempt sources listed in Open Questions & Assumptions (in Ship, **Step 10 only** — Steps 11–12 are unlooped after `#911`); build Steps 7-9 pass `--group={GROUP}`.
  - No `Start:` block passes `--step=`: the loop point comes from `--attempt-of`, and `STEP_KEY_RE` in `.bkit/core/engine/checks/status-holes.ts` (line 190) would otherwise read the flag as a row key of the section.
  - Ship Steps 3 and 9 pass `--number` only (no `--step`).
- Build Step 7 sub-step 2 runs `steps start --number=7 --group={GROUP}` on every group entry, before the `status route` read and the once-per-group `steps done --step=build-group-start … >/dev/null` write, which stays. This is Step 7's only start call: no lead block sits before sub-step 1, because `GROUP` is unset until `context brief --next` runs and a null `GROUP` routes to Step 10.
- The **Resume:** header line of all five step-listed workflows (design, plan, build, debug, ship — `workflow-resume` now covers `workflow all except bkit-auto`) takes the new `workflow-resume` clause text through `pnpm instructions:sync`. The new rule: the resumed step's start call runs once, before the sub-step the resume enters, or when its sub-step runs where the call sits inside a sub-step (build Steps 4, 5, 7 and 11; ship Step 5). It is added to the wording #1004 gives the line, together with the resume line: when Step 1's `workflows start` prints `resumed: true`, run `"{BKIT}" steps start --file="{STATUS}" --workflow={{workflow}} --number={resume.number}` straight after it (with `--group={resume.group}` when that is set), show its line, and show no other progress line until that step begins.
- The header **Narrate** line takes the new `workflow-narrate` clause text through `pnpm instructions:sync`.
- Each `"{BKIT}" steps start` line becomes a required call in the completeness contract `deriveContract` derives (Breaking Changes; settled Option A). `status-holes.ts` is not edited.

#### [MODIFY] `.bkit/core/workflows/bkit-auto.md`

- **Existence Check:** exists; line 15 carries `workflow-narrate`; Step 2 — Dispatch sub-step 3 (lines 162-163) delegates to the phase skill and carries the existing `## Documentation Warnings` forwarding line.
- Reconciling `#964` finding **L8** (2026-11-16 cross-check): `bkit-auto` hands off before any numbered workflow step runs, so its header **Narrate** bullet (line 15) alone cannot fire before dispatch. On Claude Code, Codex, OpenCode and Antigravity (`hosts.ts:595-606`), Step 2 sub-step 3 executes the delegated phase skill in the same session, so the phase skill runs its own `Start:` blocks and `workflow-narrate` clause directly; on Cursor (`hosts.ts:392-394`, `applyT2`), `` `Skill` tool `` rewrites to `` `Task` tool `` (child delegation), where output must be forwarded verbatim.
- Update both:
  1. Line 15 (**Narrate**): synced via `pnpm instructions:sync`.
  2. **Step 2 — Dispatch sub-step 3** (right beside line 163's `## Documentation Warnings` forwarding line): add an explicit narration/forwarding line stating that the dispatched phase skill owns its own `Start:` and done `progressLine` narration in-session, and where the host returns delegated output instead of handing over the session, forward every printed `progressLine` word for word without suppressing or summarising it.

### Instruction store and docs

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** exists; `### workflow-narrate` at line 2619; `### workflow-resume` at line 3097 (`carriers: workflow all except bkit-auto`); `### header-bullets` at line 9983; `## Local Instructions` at line 10231 (`### Shared lines` at line 10242, `#### bkit-auto` at line 10274, `#### bkit-debug` at line 10669).
- `workflow-narrate`: new `text` wording that keeps every current phrase (`progressLine`, `word for word`, `plain text outside code blocks`, `Headless`) and adds the start-line rule; the current text moves into its `retired` block, unless the new text starts with the current text (then `pnpm instructions:sync` would expand the retired text again on every run).
- `workflow-resume` (line 3097): new `text` wording with the start-call rule and the line after a resume synced to all five phase workflows (design, plan, build, debug, ship); the current text moves into its `retired` block under the same prefix exception.
- `## Local Instructions`: a `Start:` entry under `### Shared lines` (one-word step label, like `Finish:`), the new Step 2 — Dispatch forwarding line under `#### bkit-auto`, and the changed lines of each workflow (build Step 4 / 5 / 11 work sub-steps, build Step 7 sub-step 2, any adjusted lead lines).
- § `header-bullets` (line 9983) is a generated copy of `.bkit/core/.bkit/workflows.md` § Header bullets; `pnpm instructions:sync` rewrites it after Task 8 edits that table.

#### [MODIFY] `.bkit/core/.bkit/cli.md`

- **Existence Check:** exists; **Progress output** paragraph at line 43; generated region (`<!-- cli:start -->` .. `<!-- cli:end -->`) at lines 55-421.
- **Progress output** names `steps start` and its read-only contract; the `steps start` verb row comes from `pnpm cli:sync`.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`

- **Existence Check:** exists; **Narrate** row at line 236, **Resume** row at line 244; `### Progress Lines` at line 708 (already updated to 12-step Ship `Step 10/12 Merge Gate + Merge PR` at line 714); `## Authoring Checklist for New / Refined Workflows` at line 1942.
- § Progress Lines: start lines (wording, finished-before %, group, attempt, skipped and unnumbered steps, resume), and the group-done suffix; the **Narrate** and **Resume** rows of the § Header bullets table (lines 236 and 244); one checklist item: each numbered step that does work carries a `Start:` block.

#### [MODIFY] `docs/capabilities.md`

- **Existence Check:** exists; `step-table` node at line 297 (`15 symbols · 1 files`), `steps` node at line 298 (`90 symbols · 1 files`), `steps -> lib` edge at line 354.
- Regenerated by `pnpm bkit:graph:refresh`, which reads the staged tree, after the engine edits of Tasks 1-4 are staged; `pnpm bkit:graph:check` then passes.

#### [MODIFY] `CHANGELOG.md`

- **Existence Check:** exists; newest block `## [6.2.0] — 2026-11-17` is released.
- One `### Added` entry in a new top block for the next version.

### Tests

#### [MODIFY] `.bkit/core/engine/commands/workflow/step-table.test.ts`, `steps.test.ts`, `progress.integration.test.ts`, `.bkit/core/engine/render/hosts.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/checks/status-holes.test.ts`

- **Existence Check:** all exist.
- New cases per the `Derived Test Matrix`; `workflow-shape.test.ts` gains a `describe("start lines")` block using `stepSections` and `WORKFLOW_STEPS`; `status-holes.test.ts` gains journal-replay cases on the derived plan and build contracts.

#### [MODIFY] `.bkit/core/engine/render/__snapshots__/bkit-{design,plan,build,debug,ship}.none.txt`

- **Existence Check:** all five exist; `.bkit/core/engine/render/trackers.test.ts` § `none render baselines` compares each `substituteWorkflow(source, "none")` output against them byte for byte (`toMatchFileSnapshot`).
- Regenerated with `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u` after the diff is reviewed, by each task that changes its workflow's text. `pnpm instructions:sync` and `bkit upgrade` do not rewrite them. A regenerated baseline is never a `TEST FIRST` test.

### Mirrors

- `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders `.claude/`, `.cursor/`, `.opencode/`, `.codex/`, `.agents/` (including `.agents/skills/*/SKILL.md` and `.agents/plugins/bkit/skills/*/SKILL.md`), `.bkit/cli.md` and `.bkit/workflows.md` once, at the end.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None. The start verb adds a line and replaces no artifact; the group-start bookkeeping write keeps its role (it records `GROUP_BASE` for Step 8), and the done lines stay.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` (installed as `.bkit/workflows.md`) | § Progress Lines: start lines, finished-before %, group start on every entry, resume, skipped and unnumbered steps, group-done suffix; **Narrate** and **Resume** rows of § Header bullets; § Authoring Checklist item for the `Start:` block. Index rule: same change as the workflow edits. |
| `.bkit/core/.bkit/cli.md` (installed as `.bkit/cli.md`) | **Progress output** paragraph names `steps start`; generated verb row via `pnpm cli:sync`. |
| `.bkit/instructions.md` | `workflow-narrate` and `workflow-resume` text and `retired`; `## Local Instructions` entries for `Start:` and every changed workflow line; the generated `header-bullets` copy re-synced. |
| `docs/capabilities.md` | Step-table and `steps` symbol and edge counts, regenerated by `pnpm bkit:graph:refresh` from the staged tree. |
| `CHANGELOG.md` | `### Added` entry for start lines and the group-done suffix. |
| `docs/testing.md` | None — no new test file or pattern; the new cases sit in existing files the § Key test files list already covers. |
| `docs/decisions.jsonl` | Four rows written at plan time plus two subsequent owner rulings (see **Ledger rows**). |
| `docs/knowledge.jsonl` | None at plan time; build agents add a row only for a gotcha they meet. |
| `docs/architecture.md` | None — no new component or file. |
| `docs/technology.md` | None. |
| `docs/data-schema.md` | None — no database. |
| `docs/design.md` | None — no UI. |
| `docs/observability.md` | None — no new log name; the journal row is existing behaviour. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None | No database change. |
| **Code** | `git revert {COMMIT}` of the feature merge, then `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` | The revert restores the workflow text, the clause and `dist/` together; consumers get it with their next `bkit upgrade`. |
| **Risk window** | A consumer whose installed workflows call `steps start` while its engine predates the verb | Workflows and engine ship in one package version, so `bkit upgrade` installs both together; the window exists only for a hand-mixed install. |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

Build order: line arithmetic and the read-only verb (Group 1: Tasks 1-4), then the workflow text, docs and mirrors (Group 2: Tasks 5-8). The issue's six tasks are renumbered: issue Task 3 is split into Task 3 (the verb and its start mode) and Task 4 (its no-file mode and input checks), issue Task 4 is split by workflow into Tasks 5-7, issue Task 5 lands in Task 7, and issue Task 6 becomes Task 8. Tasks 1-4 are packed into Group 1 (4 tasks, 24 tests) to satisfy the adjacent-group packing rule (`#1129`). Integration shape (advice only): one PR for all tasks is fine.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Engine works out and prints start lines and group-end lines

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Work out a start line for any numbered step, including its group and attempt
  - **UPDATE:** `runProgress` in `.bkit/core/engine/commands/workflow/step-table.ts`: add a start mode (`start`, `after` inputs) that counts the units finished before the step, takes the smaller of that and the `after` position's done %, and words the line `Starting Step {n}/{steps} {title}` with the existing group and attempt suffixes
  - **UPDATE:** `.bkit/core/engine/commands/workflow/step-table.test.ts`: new cases in `describe("workflow progress")`
  - **READ:** `.bkit/workflows.md`: § Progress Lines for the done-line formulas the start line mirrors
  - **DONE WHEN:** the seven step-table tests in the matrix pass, and every existing `workflow progress` case still passes unchanged (done-mode output byte-identical)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `runProgress start flat` fails on a missing start mode, the line lacking "Starting Step"
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `runProgress start first step` fails on a missing start mode, the first step not showing "░░░░░░░░░░ 0%"
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `runProgress start build group` fails on a missing start mode, the group 2 line showing the done % instead of the % before Step 7
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `runProgress start attempt` fails on a missing start mode, no start line carrying both "Attempt 2 of" and the `Starting Step` wording with the finished-before % for build, debug and ship, so a done-mode line reused for the start fails it
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `runProgress start bar width` fails on a missing start mode, some position's line lacking "Starting Step" or its `Progress: {bar} {pct}%` part exceeding 25 characters
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `runProgress start after a skipped conditional step` fails on a missing start mode or `after` input, the build Step 10, build Step 15 or ship Step 5 start line showing its positional % instead of the last finished position's %
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `runProgress start loop back takes the lower %` fails on a missing start mode, the build Step 8 start line after a Step 9 done line not showing the lower % of the Concrete Example (45%), or the build Step 4 start line after a Step 8 convert retry showing a % above Step 4's positional start

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Mark a passing group gate's line as the end of its group
  - **UPDATE:** `runProgress` in `.bkit/core/engine/commands/workflow/step-table.ts`: a `groupDone` input that replaces `· Group {g} of {G}` with a last `· Group {g} of {G} done`, after any attempt suffix
  - **UPDATE:** `stepProgress` in `.bkit/core/engine/commands/workflow/steps.ts`: set `groupDone` when the row is a `DONE` `build-group-gate` with verdict `PASS`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: new case in `describe("progress command output")`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** a passing gate line ends with the done suffix and a failing one does not, both asserted in `group gate pass prints group done`; the suffix sits last, after any attempt suffix, and names the group once; the last group's Step 8 done line carries no `done` suffix; the two tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `group gate pass prints group done` fails on a missing suffix "Group 1 of 2 done" on the passing gate line
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `group done suffix sits last, names the group once and skips the last group` fails on a passing gate on attempt 2 not ending exactly `· Attempt 2 of {max} · Group 1 of 2 done`, on `Group 1 of 2` appearing twice, or on the last group's Step 8 done line carrying a `done` suffix

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Add a read-only engine command that prints a step's start line without writing a row
  - **UPDATE:** `stepsCommand` in `.bkit/core/engine/commands/workflow/steps.ts`: new `start` verb (`use: "by-hand"`) taking `--workflow` `--number` `--step` `--group` `--attempt` `--attempt-of` `--file`, writing no row; it reads the status file from `--file` only and checks only the step-table lookup (a `--number` outside the table → exit 2; a `--step` outside the table → exit 0 and no `progressLine`); Task 4 adds the no-file mode and the other input checks
  - **UPDATE:** `stepProgress` in `.bkit/core/engine/commands/workflow/steps.ts`: start mode that finds the last finished position (passing over the step's own trailing rows, counting Step 1 and row-less positions as finished once passed), counts `G` as 1 with no plan, lets an explicit attempt win, and reuses plan groups, `progressPoint` and `savedPointLimit`; `EXIT_NO_STATUS` and the invalid-plan usage exit pass through as `stepProgress` throws them
  - **READ:** `derivedCounter` in `.bkit/core/engine/commands/workflow/steps.ts`: the `<step>:<next|current|count>[:all]` spec `--attempt-of` resolves through
  - **READ:** `.bkit/core/engine/ledgers/journal.ts`: the `engine-call` row each CLI call already writes
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: the generated `steps start` verb row through `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: new cases in `describe("progress command output")`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/progress.integration.test.ts`: new case in `describe("workflow progress command wiring")`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** the command prints `progressLine`, leaves `status.jsonl` unchanged apart from its `engine-call` journal row, and refuses unknown steps with exit 2; the nine tests below pass; `pnpm exec tsx .bkit/core/engine/tools/cli-doc.ts` exits 0; `pnpm build` succeeds with `dist/` in the same change
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `start prints progressLine without writing a row` fails on a missing verb, no line containing "Starting Step" being printed
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `start rejects unknown and skips unnumbered steps` fails on a missing verb, a `--number` outside the step table not exiting 2 with a message naming the number, or a `--step` outside the step table (`build-decision`) not exiting 0 with no `progressLine`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `start attempt matches the following done line` fails on a missing verb, the start line's attempt differing from the attempt the following `steps finish` line records at any looped point, including debug remediate (`--attempt-of=debug-run-tests:current` finish, whose done line shows the remediation count of the active run via `stepProgress`), debug soak (`--count-field=soakAttempt=debug-failure-soak:next` finish) and the build challenge round (`--field=round={CHALLENGE_ROUND}` finish)
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `start explicit attempt wins over saved fields` fails on a missing verb, the debug soak or build challenge start line showing the previous attempt held in the saved soak count or saved challenge round instead of the passed one
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `start after a row-less gate position` fails on a missing verb, the ship Step 4 or Step 10 start line after row-less ship Steps 3 and 9 showing a % other than their gate done line's
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `start before a plan exists counts one group` fails on a missing verb, a build Step 3 start line with no plan file not using `G` = 1
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `start exits 3 on an unreadable status file` fails on a missing verb, the exit code differing from `EXIT_NO_STATUS` (3) or a `progressLine` being printed
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `start refuses an invalid plan` fails on a missing verb, the usage refusal not naming the invalid plan file, or a `progressLine` being printed
    - `.bkit/core/engine/commands/workflow/progress.integration.test.ts` `start line is the same after a resume` fails on a missing verb, the resumed Step 7 start line differing from the line before the stop or from the passing gate's % before it

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Print Step 1's line without `--file` and refuse bad start input
  - **UPDATE:** `stepsCommand` in `.bkit/core/engine/commands/workflow/steps.ts`: the `start` verb gains a no-file mode for Step 1 that prints 0%; its handler refuses an unknown workflow, a `--step` the table places at another number, both `--attempt` and `--attempt-of`, a non-integer `--group` / `--attempt` (through `positiveInt`) and neither `--number` nor `--step`, each with exit 2, a message naming the bad input, no `progressLine` and nothing written
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: **Progress output** paragraph names `steps start` and its read-only contract; the verb row re-synced through `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: new cases in `describe("progress command output")`
  - **DEPENDS ON:** 3
  - **DONE WHEN:** the six tests below pass; `pnpm cli:sync` has written the verb row and `pnpm exec tsx .bkit/core/engine/tools/cli-doc.ts` exits 0; `pnpm build` succeeds with `dist/` in the same change
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `start with no file prints 0%` fails on the verb refusing a Step 1 call with no `--file`, or the line not showing "░░░░░░░░░░ 0%"
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `start refuses an unknown workflow` fails on an exit other than 2, a message not naming the workflow, or a `progressLine` being printed
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `start refuses a step placed at another number` fails on an exit other than 2, a message not naming the `--step` and its table number, or a `progressLine` being printed
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `start refuses both attempt flags` fails on an exit other than 2, a message not naming `--attempt` and `--attempt-of`, or a `progressLine` being printed
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `start refuses a non-integer group or attempt` fails on an exit other than 2, a message not naming the flag, or a `progressLine` being printed
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `start refuses a call with neither number nor step` fails on an exit other than 2, a message not naming `--number` / `--step`, or a `progressLine` being printed

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Every workflow shows the start lines, docs and mirrors

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Show the start line in every host, at every numbered step of design and plan, and via `/bkit-auto` dispatch
  - **UPDATE:** `.bkit/instructions.md`: § `workflow-narrate` clause, adding the start-line rule without removing any current phrase, the old wording moved to `retired` unless the new text starts with it
  - **UPDATE:** `.bkit/instructions.md`: § `workflow-resume` clause (`carriers: workflow all except bkit-auto`, covering all five step-listed workflows including `bkit-debug`), adding the start-call rule (the resumed step's start call runs once, before the sub-step the resume enters, or when its sub-step runs where the call sits inside a sub-step) and the line right after a resumed `workflows start` (the start line of Step `resume.number`, then no other progress line until that step begins), on top of the wording #1004 gives the clause, the old wording moved to `retired` unless the new text starts with it
  - **UPDATE:** `.bkit/instructions.md`: a `Start:` entry under `## Local Instructions` § Shared lines; the Step 2 — Dispatch forwarding line under `#### bkit-auto`; local entries for the changed design and plan lines
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: a `Start:` block in each numbered step (Step 1 with no `--file`, Steps 7, 11 and 12 after their **Run only if** / **Skip if** lines); the **Narrate** and **Resume:** lines through `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: a `Start:` block in each numbered step (Step 3 ahead of its `status invocation` lead, Step 8 after its **Run only if** line); the **Narrate** and **Resume:** lines through `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the **Narrate** and **Resume:** lines through `pnpm instructions:sync` only (its `Start:` blocks land in Task 7)
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the **Narrate** and **Resume:** lines through `pnpm instructions:sync` only (its `Start:` blocks land in Task 6)
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the **Narrate** and **Resume:** lines through `pnpm instructions:sync` only (its `Start:` blocks land in Task 6; debug now carries the shared `workflow-resume` clause)
  - **UPDATE:** `.bkit/core/workflows/bkit-auto.md`: the **Narrate** line through `pnpm instructions:sync`, AND a host-agnostic forwarding/pass-through line in Step 2 — Dispatch sub-step 3 (beside the `## Documentation Warnings` forwarding line, reconciling `#964` finding L8) stating that the dispatched phase skill owns its own `Start:` and done `progressLine` narration in-session, and where the host returns delegated output instead of handing over the session, forward every printed `progressLine` word for word without suppressing or summarising it
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: regenerated with `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u` after its diff is reviewed
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: regenerated the same way
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: regenerated the same way (synced Narrate and Resume lines)
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: regenerated the same way (synced Narrate and Resume lines)
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: regenerated the same way (synced Narrate and Resume lines)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: new `describe("start lines")` block that walks each workflow's numbered step sections with `stepSections` and `WORKFLOW_STEPS`
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: start-line and `/bkit-auto` Step 2 — Dispatch forwarding case in `describe("workflow progress narration")`
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: a journal-replay case on the derived plan contract
  - **READ:** `stepSections` in `.bkit/core/engine/checks/status-holes.ts`: how a workflow file is split into step sections
  - **READ:** `deriveContract` in `.bkit/core/engine/checks/status-holes.ts`: required calls, branch calls and the journal window
  - **DEPENDS ON:** 3, 4
  - **DONE WHEN:** the five tests below pass; the instructions sync check (`pnpm exec tsx .bkit/core/engine/tools/instructions.ts`) reports no drift and a second `pnpm instructions:sync` prints nothing; `instructions.test.ts`, `instructions-coverage.test.ts` and `status-holes.test.ts` pass; the five none-render baselines are regenerated and `.bkit/core/engine/render/trackers.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `start lines > design: every numbered step shows a start line` fails on steps with no start call, or a start block above its **Run only if** / **Skip if** line or after the step's first subagent or completion
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `start lines > plan: every numbered step shows a start line` fails on steps with no start call, or a start block above its skip line or after the step's first subagent or completion
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `start lines > a resumed run shows its real percent right after workflows start` fails on a **Resume:** line in design, plan, build, debug or ship with no `steps start` call on `resume.number` tied to `resumed: true`, or with no rule that holds back other progress lines until that step begins
    - `.bkit/core/engine/render/hosts.test.ts` `preserves the start-line contract across hosts` fails on a rendered Narrate line with no start-line rule (asserting the new rule's own phrase, not the "step start" text today's Narrate line already holds) or on rendered `bkit-auto` lacking the Step 2 — Dispatch `progressLine` forwarding/pass-through line across Claude, Cursor, Codex, Antigravity and OpenCode
    - `.bkit/core/engine/checks/status-holes.test.ts` `plan contract requires each step's start call` fails on the derived plan contract holding no `steps start` call, so a journal with plan Step 3's done call and no start call reports no hole for it

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Show the start line at every numbered step of debug and ship, with their loop attempts
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: a `Start:` block in each numbered step after its **Run only if** line, Steps 3, 6, 7 and 8 passing the attempt sources listed in Open Questions & Assumptions (debug's shared **Resume:** line was already synced in Task 5)
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: a `Start:` block in each of the 12 numbered steps — Steps 3 and 9 with `--number` only (Step 9 after its `RECONCILE_REQUIRED` redirect line), Step 4 after its **Run only if** Path B line, Step 5 at the head of sub-step 2 (after sub-step 1's reuse-skip check, so a reused sweep skips straight to Step 6 without a start line), **Step 10 only** passing `--attempt-of=ship-merge-pr:next` (the sole looped ship step after `#911`), Step 11 (Update Local Dev) after its `**Run only if** state = MERGED.` line without an attempt flag, and Step 12 (Close Workflow) without an attempt flag (if `#849` lands first, Ship has 11 steps with Update Local Dev retired and Close Workflow at `--number=11`; `step-table.ts` derives totals cleanly either way)
  - **UPDATE:** `.bkit/instructions.md`: `## Local Instructions` entries for any changed debug and ship lines (including ship Step 5 sub-step 2)
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: regenerated with `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u` after its diff is reviewed
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: regenerated the same way
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: debug and ship cases in `describe("start lines")`
  - **DEPENDS ON:** 5
  - **DONE WHEN:** the workflow-shape test passes and the instructions sync check reports no drift; `instructions-coverage.test.ts` and `status-holes.test.ts` pass; the debug and ship none-render baselines are regenerated and `.bkit/core/engine/render/trackers.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `start lines > debug: every numbered step shows a start line` fails on steps with no start call, a start block above its **Run only if** line or after the step's first subagent or completion, or a looped step's start call (Steps 3, 6, 7, 8) with no attempt source
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `start lines > ship: every numbered step shows a start line` fails on steps with no start call, a start block above ship Step 4's or Step 11's **Run only if** line (or above Step 5 sub-step 1's reuse-skip check or Step 9's `RECONCILE_REQUIRED` redirect) or after a step's first subagent or completion, on Step 10 lacking `--attempt-of=ship-merge-pr:next`, or on unlooped Steps 11-12 carrying a `ship-merge-pr` attempt flag

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Show a start line at every numbered build step and each time a build task group starts
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: a `Start:` block in each numbered step (Steps 4, 5 and 11 inside their work sub-steps — Step 4 sub-step 2, Step 5 sub-step 3, Step 11 sub-step 2 once sub-step 1 resolves `CHALLENGE_ROUND` and clears any `CHALLENGE_DONE` skip, with **Open decision** step 3 at lines 61-65 noting that its `from = challenge` task-restore path runs only `challenge gate` and skips `Start:` so a Decision Pause resume never emits a Step 11 start line; Step 8 after `Run § Pending takeovers first.`; Steps 8-9 with `--group={GROUP}`; Steps 8, 9, 11-14 with the attempt sources listed in Open Questions & Assumptions); Step 7's only start call is in sub-step 2, which runs `steps start --number=7 --group={GROUP}` on every group entry, before the `status route` read and the once-per-group `build-group-start` write, so the group's line is shown instead of lost
  - **UPDATE:** `.bkit/instructions.md`: `## Local Instructions` entries for the changed build lines (Step 4, 5 and 11 work sub-steps, Step 7 sub-step 2, and **Open decision** step 3 if updated)
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: regenerated with `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u` after its diff is reviewed
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: build cases in `describe("start lines")`
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: a two-group build journal-replay case
  - **DEPENDS ON:** 5
  - **DONE WHEN:** a build with 2+ groups shows `Group {g} of {G}` before each group's Step 7 work (Step 7 sub-step 2 runs the group start call ahead of the `build-group-start` write, asserted by the test below, and the Task 3 integration test passes); the workflow-shape test passes and the instructions sync check reports no drift; `instructions-coverage.test.ts` and `status-holes.test.ts` pass; the build none-render baseline is regenerated and `.bkit/core/engine/render/trackers.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `start lines > build: every numbered step shows a start line` fails on steps with no start call, a start block above its skip/takeover lead or after the step's first subagent or completion (a route-decided skip finish such as Step 5 sub-step 2 sits outside the rule), a Step 7-9 start call with no `--group`, or a Step 7 start call outside sub-step 2
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `start lines > build group start shows its start line` fails while Step 7 sub-step 2 runs no `steps start --number=7 --group={GROUP}` before the `build-group-start` write, so the group-start output is lost
    - `.bkit/core/engine/checks/status-holes.test.ts` `two-group build charges one start call per Step 7 entry` fails on the derived build contract holding no Step 7 `steps start` call, on a complete two-group journal (one fresh entry, one resumed, one start call per entry) reporting a false Step 7 start-call hole, or on a journal omitting a Step 7 start call reporting no hole for it

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Update the docs that describe progress lines, the capability register and the mirrors
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Progress Lines (start lines, finished-before %, group start on every entry, resume, skipped and unnumbered steps, group-done suffix), the **Narrate** and **Resume** rows of the § Header bullets table, and an Authoring Checklist item for the `Start:` block
  - **UPDATE:** `.bkit/instructions.md`: the generated `header-bullets` copy of § Header bullets, through `pnpm instructions:sync`
  - **UPDATE:** `docs/capabilities.md`: regenerated by `pnpm bkit:graph:refresh` after the engine edits of Tasks 1-4 are staged
  - **UPDATE:** `CHANGELOG.md`: `### Added` entry in a new top block for the next version
  - **DEPENDS ON:** 6, 7
  - **DONE WHEN:** § Progress Lines quotes `Starting Step {n}/{steps} {title}` and `· Group {g} of {G} done` word for word and `pnpm bkit:lint:prose` passes; after `pnpm instructions:sync`, `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0, a second `pnpm instructions:sync` prints nothing and `instructions.test.ts` passes; `docs/capabilities.md` lands in the same change as the engine edits and `pnpm bkit:graph:check` passes; `pnpm tsx .bkit/core/engine/cli.ts upgrade` has refreshed the host mirrors, `.bkit/workflows.md` and `.bkit/cli.md`, and `pnpm tsx .bkit/core/engine/cli.ts check` reports no drift
  - **TEST FIRST:** n/a — docs, a generated register and mirror regeneration, no behaviour change

<!-- bkit:task 8 end -->

<!-- bkit:group 2 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, and the full suite passes.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `pnpm tsx .bkit/core/engine/cli.ts check` pass.
- [ ] **Test Synchronization:** no E2E suite exists for workflow text; the existing `workflow progress` (`step-table.test.ts`), `progress command output` (`steps.test.ts`), `workflow progress command wiring` (`progress.integration.test.ts`) and `workflow progress narration` (`hosts.test.ts`) cases still pass, proving done lines are unchanged.
- [ ] **Build Configuration:** `tsconfig.json` `exclude` keeps `**/*.test.ts` out of `dist/`; `pnpm build` output holds no test file.
- [ ] **Unit (`.bkit/core/engine/commands/workflow/step-table.test.ts`, `steps.test.ts`):** start-mode arithmetic, the group-done suffix and the `steps start` verb (Tasks 1-4); command cases run against a real temp git repo, no `status.jsonl` mock.
- [ ] **Integration (`.bkit/core/engine/commands/workflow/progress.integration.test.ts`):** the resume flow in a real git worktree (Task 3).
- [ ] **Unit (`.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/render/hosts.test.ts`, `.bkit/core/engine/checks/status-holes.test.ts`):** `Start:` blocks and their placement in all five workflows, the narration rule and `/bkit-auto` Step 2 — Dispatch forwarding across hosts, and the completeness contract's start calls (Tasks 5-7).
- [ ] **Instruction store:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and `pnpm exec tsx .bkit/core/engine/tools/cli-doc.ts` exit 0; a second `pnpm instructions:sync` prints nothing; `instructions.test.ts`, `instructions-coverage.test.ts` and `status-holes.test.ts` pass.
- [ ] **None-render baselines:** `.bkit/core/engine/render/trackers.test.ts` passes against the five regenerated `__snapshots__/bkit-*.none.txt` files.
- [ ] **Capability register and prose:** `pnpm bkit:graph:check` and `pnpm bkit:lint:prose` pass.
- [ ] **Dogfood:** `pnpm build`, then `node dist/cli.js install` (or `upgrade`) on a fresh scratch consumer; the rendered `.claude/` workflow copies, Codex workflow skills under `.agents/skills/`, and Antigravity plugin skills under `.agents/plugins/bkit/skills/` carry the `Start:` blocks and the new **Narrate** and **Resume:** lines, and `node dist/cli.js steps start --workflow=plan --number=1` prints a 0% `Starting Step 1/8` line there.
- [ ] **Apply local migrations:** not applicable — no database.
- [ ] **Run all tests:** `pnpm test` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Run `/bkit-plan` on a small issue and check that every numbered step shows a `Starting Step {n}/{steps}` line before its work, with the % of the done line before it.
- [ ] **Step 2:** Run `/bkit-build` on a plan with 2+ task groups and check that each group's Step 7 start line shows `Group {g} of {G}` before the `build-plan-tasks` wait, and that each passing group gate's line ends `Group {g} of {G} done`.
- [ ] **Step 3:** Stop a build during Step 7 of group 2, resume it, and check that the same line shows right after `workflows start` and again when Step 7 begins, with no lower % between them.
- [ ] **Step 4:** Against a run whose Step 8 verify failed once, run `bkit steps start --file={STATUS} --workflow=build --number=8 --group=2 --attempt-of=build-plan-verify:next` and check that the line shows `Attempt 2 of {max}`, and that `status.jsonl` gained only an `engine-call` row.
- [ ] **Step 5:** Run `/bkit-auto` on an issue and check that it shows the delegated workflow's start lines word for word.
