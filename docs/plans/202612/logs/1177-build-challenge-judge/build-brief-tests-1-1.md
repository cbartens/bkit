# Brief: group 1 — Goal mark and out-of-goal deferrals in the engine (tests)

Plan: Build Challenge: Judge Each Finding Against the Plan's Goal Implementation Plan

## Why and what

### Context & Goals

The build challenge step (`.bkit/core/workflows/bkit-build.md` Step 11) runs `@bkit-build-challenge-1` (bugs) and `@bkit-build-challenge-2` (security) on a finished build. `bkit challenge merge` (`.bkit/core/engine/commands/workflow/challenge.ts`) writes every `CRITICAL` / `HIGH` / `MEDIUM` finding into the plan as a task and every `LOW` finding as a `low-severity` deferral row. Both reviewers already read the plan, with its goal sections, but neither prompt tells them to judge a finding against that goal, and the engine cannot tell an in-goal finding from an out-of-goal one. From 27 October to 5 December 2026 the step added 399 tasks to 523 planned ones, 61 of 333 in the largest-growth plans defending against a threat the issue never named, on 50 owner answers.

Goals:

- The reviewers mark each finding in goal or out of goal, judged against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`.
- The engine sorts the findings by that mark: in-goal findings become tasks as today; out-of-goal findings become `out-of-goal` deferral rows and a list in the build summary, never tasks.
- From round 2 on, the engine compares the rounds' in-goal counts with `loopTrend` (`.bkit/core/engine/commands/workflow/counters.ts`) and routes a `stuck` or `worse` trend to the owner's Decision Pause before the round's tasks are built.
- The no-plan conversion route writes the issue's goal sections into the plan it creates, so the reviewers have them on both routes.

Not changed, per the issue: the security reviewer's "as an attacker would" wording stays (owner, 6 December 2026); the bkit-only `Threat model` rule already landed in `d437ec4c5`; the round limit `bkit.workflows.build.challenge.maxAttempts` stays at 2.

**Related Issues:**

- #1177 — Build challenge: judge each finding against the plan's goal (OPEN) — https://github.com/cbartens/bkit/issues/1177
- #883 — Validate findings and make review converge (OPEN) — https://github.com/cbartens/bkit/issues/883
- #1143 — Guard: refuse once instead of asking; manager reviews retries (CLOSED) — https://github.com/cbartens/bkit/issues/1143
- #1169 — Cut hardening that only stops deliberate bypass (OPEN) — https://github.com/cbartens/bkit/issues/1169
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage (OPEN) — https://github.com/cbartens/bkit/issues/260
- #1077 — Manage: v6.3 milestone (OPEN) — https://github.com/cbartens/bkit/issues/1077

---

### Narrative

**Outcome:** each challenge finding is judged against the plan's goal. A finding inside the goal is built as today. A finding outside the goal is written down for the owner, not built. When round 2's in-goal findings do not fall below round 1's, the run stops for the owner first.

### Success Criteria

From the issue, word for word:

1. Both challenge prompts tell the reviewer to judge each finding against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`, and to mark it in its task block as in goal or out of goal. A crash or data loss that can happen by accident always counts as in goal.
2. An out-of-goal finding never becomes a plan task. It is recorded, with its evidence, where the owner sees it (route: Open Questions, question 2). No finding is dropped.
3. After round 2, the engine compares the in-goal finding counts of round 1 and round 2 the way `loopTrend` (`.bkit/core/engine/commands/workflow/counters.ts`) judges fix loops. **If** the trend is `stuck` or `worse` → the run pauses for the owner before round 2's tasks are built. There is no fixed share-of-plan limit (owner, 6 December 2026).
4. A security finding whose attacker the plan does not name counts as in goal, and is built, only when it is `HIGH` or `CRITICAL`. At `MEDIUM` it is out of goal and takes criterion 2's route. (`LOW` findings are deferred already.)
5. The engine does the sorting, counting and the pause decision from the reports' marks. The orchestrator does not count by hand. Under the `Engine over agents` goal in `.agents/rules.md`, anything with one right answer belongs in a `bkit` command.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| #883 Part A: a shared finding format across build, plan, design and audit reviews, the confidence field, independent confirmation of findings and the measured trial | No Success Criterion needs it: the goal mark lives in the two challenge prompts and the merge. Declared in #1177 § Out of Scope. Deferral `1177-oos-883-part-a-shared-finding-format`. | #883 |
| A goal judgement in the other review agents (design review, plan review, scope check, deferred sweep, debug diagnosis; holistic build verify as a watch item), including any other reviewer that writes task-block findings through `parseFindings` and could later carry the `**Goal:**` mark | None of them turns findings into tasks the way the challenge step does, and Success Criteria 1-5 name the challenge step only; this plan limits the mark to the two build-challenge prompts. Declared in #1177 § Out of Scope. Deferral `1177-oos-goal-judgement-other-review-agents`. | A follow-up issue once drift is measured in holistic build verify |
| A size check on challenge round 1 | Success Criteria 3 sets the trend as the stop rule and says there is no fixed limit; the owner's answer to question 1 defers a size check until round 1 is re-measured. Deferral `1177-oos-round-one-size-check`. | A follow-up after the re-measurement |
| Settling a conflict on `scripts/gate/bkit-text-ceiling.json` between this build and a parallel v6.3 build that also changes the prompt and workflow word totals (#1169 starts after this build under #1077's run order) | No Success Criterion or test matrix row needs it: Q6 A keeps this build's totals unchanged, and decisions `1028-challenge-ceiling-merge-conflict` and `1028-word-ceiling-record-conflicts-are-settled-by-hand` settle any record conflict by hand at landing. Deferral `1177-oos-text-ceiling-record-conflicts-parallel-branches`. | Landing, under the 1028 decisions; the follow-up issue that holds the merge rule |
| Counting out-of-goal findings in the `outcome` row's `build.challenge.findings` (`buildBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts` counts appended tasks and `LOW` rows only) | No Success Criterion needs it: Success Criteria 2 asks for the row and the summary line the owner sees, and both exist without it. The owner's planned re-measurement of round-1 growth may want these counts in `bkit stats`. Deferral `1177-oos-run-facts-out-of-goal-counts`. | A follow-up issue, or the re-measurement after this lands, counting them under their own label |
| Fixing location-keyed deferral keys that duplicate when a finding's line moves, for both `lowDeferralKey` and the new `outOfGoalDeferralKey` | No Success Criterion needs it: the new key follows the existing `{fid}-challenge-low-{slug}` shape, and the duplicate on a moved line is the open defect #1047 already tracks. Deferral `1177-oos-location-keyed-deferral-keys-1047`. | #1047, noting that both key shapes are fixed together |

## Where it fits

- Group 1: Goal mark and out-of-goal deferrals in the engine — this group
  - TASK 1: Add the `out-of-goal` deferral reason and keep such rows `Exempt` in triage — open
  - TASK 2: Read each finding's `**Goal:**` mark and resolve it with `findingGoal` — open
  - TASK 3: Route out-of-goal findings to deferral rows in `bkit challenge merge` — open
- Group 2: The goal snapshot, the round-trend pause and the build summary — next
  - TASK 4: Store each finding's resolved goal in the `challengeFindings` snapshot — open
  - TASK 5: Pause the challenge loop when the in-goal count does not fall between rounds — open
  - TASK 6: Report out-of-goal findings as deferred in the build summary — open
- Group 3: Reviewer prompts, Step 11 wiring, plan conversion and the rebuild — later
  - TASK 7: Ask both challenge reviewers to mark each finding's goal — open
  - TASK 8: Wire the trend and the in-goal overflow locations into Step 11 and the Decision Pause — open
  - TASK 9: Carry the issue's goal sections into a converted plan — open
  - TASK 10: Rebuild the engine, regenerate the mirrors and the module register, and record the change — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add the `out-of-goal` deferral reason and keep such rows `Exempt` in triage
  - **READ:** `docs/testing.md`: § Unit, § Which tier does a behaviour need?
  - **READ:** `.bkit/core/.bkit/jsonl.md`: § Deferral Reason, § Ledgers & Writers
  - **READ:** `.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Docs, § Doc Templates, § Before You Save
  - **READ:** `.bkit/instructions.md`: the lines `pnpm instructions:show --file bkit-audit-deferrals.md` prints, before editing the template's sentences
  - **UPDATE:** `DeferralReason` in `.bkit/core/engine/ledgers/telemetry.ts`: adds `"out-of-goal"`, with its doc comment naming `bkit challenge merge` as its only writer
  - **UPDATE:** `DEFERRAL_REASONS` in `.bkit/core/engine/ledgers/telemetry.ts`: adds `"out-of-goal"`; the `deferral` writers comment names it
  - **UPDATE:** `.bkit/core/engine/commands/workflow/ledgers.ts`: the triage loop marks a `reason: "out-of-goal"` row whose `by.step` is `build-challenge` `Exempt` beside the `low-severity` branch and skips the four tests (Q2 A); any other `out-of-goal` row is judged by the four tests
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.test.ts`: the test `DEFERRAL_REASONS is exactly the four justifications, low-severity and the adjudicator verdict` is renamed and asserts `out-of-goal` too
  - **UPDATE:** `.bkit/core/engine/commands/workflow/ledgers.test.ts`: one triage test beside `triage keeps a low-severity deferral exempt`; each fixture makes all four tests hold (an existing in-scope path, a reason other than `hard-blocked` / `needs-decision`, and no `Out of Scope` declaration), because triage already reports a row `Exempt` when any test fails
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: § Deferral Reason gains the `out-of-goal` row, and the deferral rule line and the "four tests never apply" line name it; § Ledgers & Writers names `out-of-goal` under the build orchestrator's deferral entry
  - **UPDATE:** `.bkit/core/docs/templates/bkit-audit-deferrals.md`: the `reason` defect row lists `out-of-goal`; Step 6's reason table gains the `out-of-goal` row
  - **DONE WHEN:** `DEFERRAL_REASONS.has("out-of-goal")` is true, `bkit ledgers append` accepts an `out-of-goal` deferral row, `ledgers triage` reports such a row from `build-challenge` `Exempt` and judges one from another step, and both tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `DEFERRAL_REASONS is exactly the four justifications, the two challenge reasons and the adjudicator verdict` fails on the reason set lacking `out-of-goal`
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `triage keeps an out-of-goal deferral exempt` fails on the `out-of-goal` row from `build-challenge`, with all four tests holding, being judged by the four tests and reported `unjustified`; the same test asserts that a hand-written `out-of-goal` row from another step, with all four tests holding, is still reported `unjustified` (a separate test of that half would pass before the change, so it cannot be recorded red)

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Read each finding's `**Goal:**` mark and resolve it with `findingGoal`
  - **READ:** `docs/testing.md`: § Unit
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection (the reports are agent-written input; the mark is a closed set)
  - **UPDATE:** `META` in `.bkit/core/engine/commands/workflow/challenge.ts`: matches `Goal`
  - **UPDATE:** `Finding` in `.bkit/core/engine/commands/workflow/challenge.ts`: gains `goal?: GoalMark`; `export type GoalMark = "in" | "out" | "unnamed-attacker"` sits beside it
  - **UPDATE:** `parseFindings` in `.bkit/core/engine/commands/workflow/challenge.ts`: reads `**Goal:**`; absent → no `goal`; any other value → `CommandError(EXIT_OLD_FORMAT, "{source}: finding TASK {n} has a **Goal:** other than in|out|unnamed-attacker")`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.ts`: new `export function findingGoal(f: Pick<Finding, "severity" | "goal">): "in" | "out"` — `CRITICAL` or `HIGH` → `in` (Q3 A); `unnamed-attacker` → `in` at `HIGH`, `out` at `MEDIUM` and `LOW`; `out` → `out` (reachable only at `MEDIUM` and `LOW`); `in` or absent → `in` (Q1 A)
  - **UPDATE:** `mergeFindings` in `.bkit/core/engine/commands/workflow/challenge.ts`: keeps the stronger mark at one location, `in` (or absent) > `unnamed-attacker` > `out`, beside the `fixable` rule
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.test.ts`: the six `challenge.test.ts` tests below
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: the `steps finish` test below; in `bkit-build.md` Step 11, `steps finish` (its header-count check at `steps.ts:1494-1499`) reads the reports before the merge does, so it is the path that meets an out-of-set mark first
  - **DONE WHEN:** `findingGoal` is exported with the signature above, `parseFindings` exits 22 on an out-of-set mark, `steps finish` re-asks such a report as an incomplete task block, and the seven tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `parseFindings reads each finding's Goal mark` fails on the parsed finding carrying no `goal`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `refuses a finding whose Goal is not in, out or unnamed-attacker` fails on the report being accepted instead of refused with "has a **Goal:** other than"
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `findingGoal builds an unnamed-attacker finding at HIGH and defers it at MEDIUM` fails on both severities resolving to the same goal
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `findingGoal keeps a HIGH or CRITICAL finding in goal whatever its mark` fails on a `HIGH` or `CRITICAL` finding marked `out` resolving `out`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `findingGoal reads a finding with no Goal mark as in goal` fails on an unmarked finding resolving `out`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `merging two reports at one location keeps in goal over out` fails on the merged finding keeping the `out` mark; the fixture passes the `out` report first at the same severity, because `mergeFindings` keeps the earlier finding on equal severity, so the test fails today
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish re-asks a build-challenge report whose Goal mark is out of set` fails on today's check accepting the report instead of re-asking it as an incomplete task block

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Route out-of-goal findings to deferral rows in `bkit challenge merge`
  - **READ:** `docs/testing.md`: § Integration, § Where tests live
  - **READ:** `docs/architecture.md`: § File placement (the new integration test sits beside the engine code)
  - **READ:** `.bkit/core/engine/commands/workflow/progress.integration.test.ts`: the `runCommand` with `COMMANDS` pattern
  - **UPDATE:** `lowDeferralKey` in `.bkit/core/engine/commands/workflow/challenge.ts`: unchanged; new `outOfGoalDeferralKey(fid, location)` beside it, keyed `{fid}-challenge-out-of-goal-{slug}`
  - **UPDATE:** `challengeCommand` in `.bkit/core/engine/commands/workflow/challenge.ts`: the `merge` verb makes tasks from in-goal non-`LOW` findings only, reports an open plan task again when an out-of-goal non-`LOW` finding sits at its location and severity (no deferral row for it), appends the deferral rows (both reasons, known keys skipped) before the overflow check (Q5 A), prints `outOfGoal`, `unmarked` and, with `overflow`, the in-goal `overflowLocations`; the verb summary names the out-of-goal route; the `ctx.log` line counts `LOW` and out-of-goal rows apart instead of "`{n}` LOW deferral row(s) written"
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.ts`: new `challengeDeferrals(fid, findings)` (the `EXTEND` of `lowDeferrals` in `Reuse Inventory`) writes `LOW` findings as `low-severity` rows as today and other out-of-goal findings as `reason: "out-of-goal"` rows with the finding's `severity`, the location, title, `DONE WHEN` and `TEST FIRST` tests in `description`, the `DONE WHEN` as `remediation`, and `by: { workflow: "build", step: "build-challenge" }`
  - **DELETE:** `lowDeferrals` in `.bkit/core/engine/commands/workflow/challenge.ts`: replaced by `challengeDeferrals`; its only caller is the `merge` verb
  - **CREATE:** `.bkit/core/engine/commands/workflow/challenge.integration.test.ts`: `Reuse Inventory` `NEW` row, reason (a); runs `challenge merge` and `ledgers triage` through `runCommand` with `COMMANDS` in a temporary git checkout
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.test.ts`: the nine unit tests below, including the existing overflow test `routes more findings than one round may add to pause and writes nothing` (`challenge.test.ts:759`), whose title and its `deferred: 0` and empty-ledger assertions (`:781`, `:786`) change because the overflow return now writes the round's `LOW` row; the existing `LOW finding becomes a deferral row` and `deferred counts the rows written` tests keep passing
  - **UPDATE:** `docs/testing.md`: § Key test files gains a `challenge.integration.test.ts` row; the `challenge.test.ts` row's "overflow → `pause` writing nothing" becomes "overflow → `pause` writing only the deferral rows", and it names the goal cases
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated with `pnpm cli:sync`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `lowDeferrals` no longer exists, `challengeDeferrals` writes both reasons, an out-of-goal `MEDIUM` finding yields a deferral row and no plan task, `pnpm cli:sync` leaves no diff on a second run, and the ten tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `an out-of-goal MEDIUM finding becomes an out-of-goal deferral row, not a task` fails on the finding being written into the plan as a task block
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `a MEDIUM unnamed-attacker finding is deferred and a HIGH one becomes a task` fails on both findings becoming tasks
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `a re-run with the same reports writes no second out-of-goal row` fails on the merge writing no `out-of-goal` row at all: the test asserts exactly one `out-of-goal` row with the finding's `key` after two runs, and today's merge writes none
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `a report with no Goal marks merges every finding as in goal and prints unmarked` fails on the output carrying no `unmarked` count
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `more in-goal findings than one merge adds write the deferral rows and print the in-goal overflowLocations` fails on the overflow return writing no deferral row and printing no `overflowLocations`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `a round whose findings are all out of goal routes none` fails on the route being `fix`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `routes more findings than one round may add to pause and writes only the deferral rows` fails on the overflow return writing no `LOW` row and printing `deferred: 0` — an existing test (`routes more findings than one round may add to pause and writes nothing`) whose title and assertions this task changes
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `a LOW finding marked out or unnamed-attacker becomes a low-severity row` fails on the output carrying no `outOfGoal: 0` beside the `low-severity` row; it covers both marks at `LOW`, so a reason-order slip that writes either as `out-of-goal` turns it red
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `an out-of-goal finding at an open task's location reports the task again and writes no deferral row` fails on the output carrying no `outOfGoal: 0` beside the reopened task
    - `.bkit/core/engine/commands/workflow/challenge.integration.test.ts` `an out-of-goal row passes the ledger check and triage keeps it Exempt` fails on the merge writing no `out-of-goal` row: the test first asserts the real merge appended the row to `docs/deferrals.jsonl`, then that the real ledger check accepted it and `ledgers triage` reports it `Exempt`

<!-- bkit:task 3 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The closed deferral reason set holds `out-of-goal` beside `low-severity` | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| Deferral triage keeps an `out-of-goal` row `Exempt` only when `build-challenge` wrote it, and judges a hand-written one from another step by the four tests | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 1 |
| The merge reads each finding's `**Goal:**` mark | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 2 |
| The merge refuses a `**Goal:**` value outside the closed set (exit 22) | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 2 |
| `unnamed-attacker` resolves in goal at `HIGH` and out of goal at `MEDIUM` | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 2 |
| A `HIGH` or `CRITICAL` finding stays in goal whatever its mark | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 2 |
| A finding with no mark reads as in goal | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 2 |
| Two reports at one location keep `in` over `out` | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 2 |
| `steps finish` re-asks a `build-challenge` report whose `**Goal:**` mark is out of set | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 2 |
| An out-of-goal `MEDIUM` finding becomes an `out-of-goal` deferral row, not a task | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 3 |
| A `MEDIUM` `unnamed-attacker` finding is deferred and a `HIGH` one becomes a task | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 3 |
| A `LOW` finding marked `out` or `unnamed-attacker` becomes a `low-severity` row, not an `out-of-goal` one | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 3 |
| An out-of-goal finding at an open task's location and severity reports the task again and writes no deferral row | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 3 |
| A re-run leaves exactly one `out-of-goal` row per finding | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 3 |
| Reports with no marks merge as in goal and print `unmarked` | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 3 |
| An overflow merge writes the deferral rows and prints only in-goal `overflowLocations` | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 3 |
| A round whose findings are all out of goal routes `none` | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 3 |
| An `out-of-goal` row passes the real ledger check and triage keeps it `Exempt` | Integration | `.bkit/core/engine/commands/workflow/challenge.integration.test.ts` | 3 |
| `steps finish` stores each finding's resolved goal in the `challengeFindings` snapshot | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| Round 2 with an equal in-goal count routes `pause`, `trend: stuck` | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 5 |
| Round 2 with a higher in-goal count routes `pause`, `trend: worse` | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 5 |
| Round 2 with a lower in-goal count routes `fix`, `trend: closing` | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 5 |
| Round 2 with no round-1 snapshot prints `trend: unknown` and routes as before | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 5 |
| The trend drops accepted locations from both rounds' counts | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 5 |
| Round 1 prints `trend: first-round` and never pauses on it | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 5 |
| Round 3 compares its in-goal count with the first recorded round, not with round 2 | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 5 |
| A re-run of the round-2 merge on the same reports prints the same route and trend | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 5 |
| A round-2 overflow merge prints `trend` and `inGoalCounts` | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 5 |
| Real `steps finish` rows from two rounds drive the round-2 merge to pause on a stuck trend | Integration | `.bkit/core/engine/commands/workflow/challenge.integration.test.ts` | 5 |
