# Brief: group 2 — The goal snapshot, the round-trend pause and the build summary (tests)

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

- Group 1: Goal mark and out-of-goal deferrals in the engine — done
  - TASK 1: Add the `out-of-goal` deferral reason and keep such rows `Exempt` in triage — done
  - TASK 2: Read each finding's `**Goal:**` mark and resolve it with `findingGoal` — done
  - TASK 3: Route out-of-goal findings to deferral rows in `bkit challenge merge` — done
- Group 2: The goal snapshot, the round-trend pause and the build summary — this group
  - TASK 4: Store each finding's resolved goal in the `challengeFindings` snapshot — open
  - TASK 5: Pause the challenge loop when the in-goal count does not fall between rounds — open
  - TASK 6: Report out-of-goal findings as deferred in the build summary — open
- Group 3: Reviewer prompts, Step 11 wiring, plan conversion and the rebuild — next
  - TASK 7: Ask both challenge reviewers to mark each finding's goal — open
  - TASK 8: Wire the trend and the in-goal overflow locations into Step 11 and the Decision Pause — open
  - TASK 9: Carry the issue's goal sections into a converted plan — open
  - TASK 10: Rebuild the engine, regenerate the mirrors and the module register, and record the change — open

## The work

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Store each finding's resolved goal in the `challengeFindings` snapshot
  - **READ:** `docs/testing.md`: § Unit
  - **READ:** `.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Docs, § Before You Save (for the `.bkit/core/.bkit/workflows.md` edit)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: the `build-challenge` snapshot block in `steps finish` adds `goal: findingGoal(f)` to each `challengeFindings` entry
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: the new test below, and the existing `preserves challenge findings in the event when a later round overwrites the report` test expects `goal` on each entry
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `step-done` row's snapshot shape reads `{severity, location, title, goal}`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** a `build-challenge` `step-done` row's `challengeFindings` entries each carry `goal: "in" | "out"`, and both tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `records each challenge finding's goal in the step row's snapshot` fails on the snapshot entries carrying no `goal`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `preserves challenge findings in the event when a later round overwrites the report` fails on the stored entries lacking the expected `goal` — an existing test whose assertion this task changes

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Pause the challenge loop when the in-goal count does not fall between rounds
  - **READ:** `docs/testing.md`: § Unit, § Integration
  - **UPDATE:** `loopTrend` in `.bkit/core/engine/commands/workflow/counters.ts`: the parameter widens to `Array<Pick<Step, "failures">>`; the body and its callers stay the same
  - **READ:** `activeRunStart` in `.bkit/core/engine/commands/workflow/counters.ts`: finds the active build run's `workflow-started` row, and returns undefined with no `status.jsonl` (reused unchanged)
  - **READ:** `runStatusRows` in `.bkit/core/engine/commands/workflow/run-facts.ts`: slices a run's rows from its start row on, in `at` order (reused unchanged; the new import edge `challenge.ts` → `run-facts.ts`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.ts`: new `export function snapshotFindings(value: unknown)`, the `challengeFindings` shape check moved from `challengeResolution`, accepting an optional `goal` of `in` / `out`; an entry with no `goal` resolves as `findingGoal({ severity })`, which is in goal
  - **UPDATE:** `challengeResolution` in `.bkit/core/engine/commands/workflow/summary-findings.ts`: calls `snapshotFindings` instead of its inline shape check (`summary-findings.ts:104-117`); its existing tests keep passing
  - **UPDATE:** `challengeCommand` in `.bkit/core/engine/commands/workflow/challenge.ts`: from round 2, reads the run's rows with `activeRunStart` and `runStatusRows`, reads the first recorded round's `challengeFindings` through `snapshotFindings`, counts its in-goal, non-`LOW`, non-accepted findings and this merge's by the same rule, calls `loopTrend([{ failures: first }, { failures: now }], null)`, prints `trend` and `inGoalCounts` (ASCII, `{first}->{now}`), and routes `pause` when the trend is `stuck` or `worse` and `fixTasks` is not empty; an overflow merge prints `trend` and `inGoalCounts` too; round 1 prints `first-round`; a missing `status.jsonl` or a missing or non-array snapshot prints `unknown`, routes as before and logs why
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.test.ts`: the nine unit tests below; their status-row fixtures match what `steps finish` writes (`type: "step-done"`, `step: "build-challenge"`, a numeric `round`, as in `progress.integration.test.ts:652`, and `challengeFindings` entries shaped like `steps.ts:1860-1876` plus task 4's `goal`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.integration.test.ts`: the integration test below
  - **UPDATE:** `docs/testing.md`: § Key test files, the `challenge.test.ts` row names the trend cases, and the `challenge.integration.test.ts` row names the two-round pause
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated with `pnpm cli:sync` for the new output keys
  - **DEPENDS ON:** 2, 3, 4
  - **DONE WHEN:** a round-2 merge whose in-goal count is not below round 1's prints `route: pause` with `trend: stuck` or `worse`, a lower count prints `route: fix` with `trend: closing`, `counters.test.ts`, `decisions.test.ts` and `summary-findings.test.ts` still pass unchanged, the existing round-2 merge tests in `challenge.test.ts` that write no `status.jsonl` (`:506`, `:525`, `:543`, `:859`) pass unchanged, and the ten tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `round 2 with as many in-goal findings as round 1 routes pause with trend stuck` fails on the route being `fix` with no `trend`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `round 2 with more in-goal findings than round 1 routes pause with trend worse` fails on the route being `fix` with no `trend`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `round 2 with fewer in-goal findings than round 1 routes fix with trend closing` fails on the output carrying no `trend: closing`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `no round-1 snapshot prints trend unknown and routes as before` fails on the output carrying no `trend: unknown`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `the trend drops accepted locations from both rounds' counts` fails on an accepted location being counted into `inGoalCounts`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `round 1 prints trend first-round and never pauses on it` fails on the output carrying no `trend: first-round`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `round 3 compares its in-goal count with the first recorded round` fails on the output carrying no `trend: closing` for rounds counting 3, 1 and 2 (against round 2 the same counts would read `worse`)
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `re-running the round-2 merge on the same reports prints the same route and trend` fails on the second run printing no `trend`, or a different route or trend than the first
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `a round-2 overflow merge prints trend and inGoalCounts` fails on the overflow output carrying no `trend` or `inGoalCounts`
    - `.bkit/core/engine/commands/workflow/challenge.integration.test.ts` `steps finish rows from two rounds drive the round-2 merge to pause on a stuck trend` fails on the round-2 merge routing `fix`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Report out-of-goal findings as deferred in the build summary
  - **READ:** `docs/testing.md`: § Unit
  - **READ:** `.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Docs, § Before You Save (for the `.bkit/core/.bkit/workflows.md` edit)
  - **UPDATE:** `challengeResolution` in `.bkit/core/engine/commands/workflow/summary-findings.ts`: takes each finding's goal from the snapshot's `goal` through `snapshotFindings` (an entry with no `goal` reads as `findingGoal({ severity })`), or from `findingGoal` on re-parsed reports; an out-of-goal non-`LOW` finding with an open `outOfGoalDeferralKey` row → concern `{label}, out of goal — deferred`; with a closed row → resolved `{label}, resolved by closed deferral`
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: the `## Challenge` block prints each `build-challenge` deferral by its `reason` — `LOW, {deferred|closed}: …` as today, or `Out of goal, {severity}, {deferred|closed}: {key} — {description}`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary-findings.test.ts`: two tests in `challenge resolution evidence`; one takes the snapshot path, the other the re-parsed-report path (`summary-findings.ts:120-133`, a `build-challenge` row with no `challengeFindings`) with a `**Goal:** out` mark, so the `findingGoal` fallback runs
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: one `## Challenge` section test
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the summary resolution table's `Build challenge finding` row names the out-of-goal deferral route
  - **DEPENDS ON:** 1, 2, 3, 4, 5
  - **DONE WHEN:** the build summary lists an out-of-goal finding as deferred with its key, never as unresolved, and the three tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary-findings.test.ts` `labels an out-of-goal finding as deferred, not unresolved` fails on the finding being reported as an unresolved concern with no "out of goal — deferred" label; this test takes the re-parsed-report path
    - `.bkit/core/engine/commands/workflow/summary-findings.test.ts` `resolves an out-of-goal finding whose deferral row is closed` fails on the finding staying a concern after its row closed; this test takes the snapshot path, with an entry carrying `goal: "out"`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `the Challenge section lists out-of-goal deferrals apart from LOW ones` fails on the out-of-goal row printing as "LOW, deferred"

<!-- bkit:task 6 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Add the `out-of-goal` deferral reason and keep such rows `Exempt` in triage — `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/workflow/ledgers.ts`, `.bkit/core/engine/ledgers/telemetry.test.ts`, `.bkit/core/engine/commands/workflow/ledgers.test.ts`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/docs/templates/bkit-audit-deferrals.md`
- TASK 2 (group 1, done): Read each finding's `**Goal:**` mark and resolve it with `findingGoal` — `.bkit/core/engine/commands/workflow/challenge.ts`, `.bkit/core/engine/commands/workflow/challenge.test.ts`, `.bkit/core/engine/commands/workflow/steps.test.ts`
- TASK 3 (group 1, done): Route out-of-goal findings to deferral rows in `bkit challenge merge` — `.bkit/core/engine/commands/workflow/challenge.integration.test.ts`, `.bkit/core/engine/commands/workflow/challenge.ts`, `.bkit/core/engine/commands/workflow/challenge.test.ts`, `docs/testing.md`, `.bkit/core/.bkit/cli.md`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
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
| The summary labels an out-of-goal finding as deferred, not unresolved | Unit | `.bkit/core/engine/commands/workflow/summary-findings.test.ts` | 6 |
| The summary resolves an out-of-goal finding whose deferral row is closed | Unit | `.bkit/core/engine/commands/workflow/summary-findings.test.ts` | 6 |
| The build summary's `## Challenge` section lists out-of-goal deferrals apart from `LOW` ones | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 6 |

### Planned tests that already exist

- TASK 4 `.bkit/core/engine/commands/workflow/steps.test.ts` `preserves challenge findings in the event when a later round overwrites the report` — exists at `.bkit/core/engine/commands/workflow/steps.test.ts:1733`; update that test in place: add expectations, never remove or loosen one
