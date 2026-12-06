# Build Challenge: Judge Each Finding Against the Plan's Goal Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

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

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

From the issue's Narrative, `Outcome` paragraph, word for word:

**Outcome:** each challenge finding is judged against the plan's goal. A finding inside the goal is built as today. A finding outside the goal is written down for the owner, not built. When round 2's in-goal findings do not fall below round 1's, the run stops for the owner first.

### Success Criteria

From the issue, word for word:

1. Both challenge prompts tell the reviewer to judge each finding against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`, and to mark it in its task block as in goal or out of goal. A crash or data loss that can happen by accident always counts as in goal.
2. An out-of-goal finding never becomes a plan task. It is recorded, with its evidence, where the owner sees it (route: Open Questions, question 2). No finding is dropped.
3. After round 2, the engine compares the in-goal finding counts of round 1 and round 2 the way `loopTrend` (`.bkit/core/engine/commands/workflow/counters.ts`) judges fix loops. **If** the trend is `stuck` or `worse` → the run pauses for the owner before round 2's tasks are built. There is no fixed share-of-plan limit (owner, 6 December 2026).
4. A security finding whose attacker the plan does not name counts as in goal, and is built, only when it is `HIGH` or `CRITICAL`. At `MEDIUM` it is out of goal and takes criterion 2's route. (`LOW` findings are deferred already.)
5. The engine does the sorting, counting and the pause decision from the reports' marks. The orchestrator does not count by hand. Under the `Engine over agents` goal in `.agents/rules.md`, anything with one right answer belongs in a `bkit` command.

### Process Sketch

- **WHEN** a reviewer writes a finding **→ THEN** its task block carries `**Goal:** in`, `out` or `unnamed-attacker`, judged against the plan's four goal sections.
- **WHEN** `bkit challenge merge` reads an in-goal `CRITICAL` / `HIGH` / `MEDIUM` finding **→ THEN** it becomes a plan task, as today.
- **WHEN** it reads an out-of-goal `HIGH` / `MEDIUM` finding, or an `unnamed-attacker` one at `MEDIUM` **→ THEN** it becomes one `out-of-goal` row in `docs/deferrals.jsonl` and a line in the build summary's `## Challenge` list, and no task.
- **WHEN** round 2's in-goal count is not below round 1's **→ THEN** the merge prints `route: pause` with `trend: stuck` or `worse`, and the Decision Pause asks about each new task before any is built.
- **IF** round 2's in-goal count is lower **→ THEN** the merge routes `fix`, as today.
- **IF** a report carries no `**Goal:**` mark **→ THEN** its findings are read as in goal and counted under `unmarked`; **IF** the mark holds another value **→ THEN** the merge refuses the report (exit 22) and the reviewer re-runs once.

### Concrete Example

**Setup:** The owner runs `/bkit-build` on a consumer issue whose plan adds a CSV export to the reports page. Its `Out of Scope` names "login hardening". The diff is large, so both reviewers run; `bkit.workflows.build.challenge.maxAttempts` is 2.

**Steps:**

1. Round 1: `@bkit-build-challenge-1` reports a `MEDIUM` crash on an empty report at `src/export.ts:40`, `**Goal:** in`. `@bkit-build-challenge-2` reports a `HIGH` missing tenant check at `src/api/export.ts:12` (`unnamed-attacker`), a `MEDIUM` missing rate limit at `src/api/export.ts:20` (`unnamed-attacker`) and a `MEDIUM` missing CSRF token on the login form at `src/login.ts:88` (`out`) → `bkit challenge merge --round=1` appends 2 tasks (crash, tenant check), writes 2 `out-of-goal` deferral rows (rate limit, CSRF), and prints `route: fix`, `trend: first-round`, `outOfGoal: 2`.
2. Steps 7-10 build and verify the 2 tasks.
3. Round 2: the reviewers report 3 in-goal `MEDIUM` findings at new locations → the merge appends 3 tasks and prints `route: pause`, `trend: worse`, `inGoalCounts: 2 → 3`.
4. The Decision Pause asks one question per new task (`Accept` or `Fix now`) and shows the counts → the owner answers `Fix now` for one and `Accept` for two → Step 7 builds the one task.
5. Step 12 runs the tests, then Step 15 writes the build summary.

**Outcome:** The build summary's `## Challenge` section lists the two out-of-goal findings as `Out of goal, MEDIUM, deferred: {key} — {description}`, each with its location, `DONE WHEN` and test; `docs/deferrals.jsonl` holds both rows with `reason: "out-of-goal"`; the plan gained 5 tasks, not 7, and round 2 waited for the owner.

### Edge Cases

The issue has no Key Edge Cases table; these rows are the plan's.

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A report written before this change, with no `**Goal:**` mark | Every finding is read as in goal (today's behaviour); the merge prints how many were `unmarked` (Q1) |
| A `**Goal:**` value other than `in`, `out` or `unnamed-attacker` | The merge refuses the report with exit 22, naming the field; Step 11's reformat path re-runs the reviewers once |
| A `CRITICAL` finding marked `out` | Read as in goal and built (Q3) |
| `unnamed-attacker` at `HIGH` / at `MEDIUM` / at `LOW` | A task / an `out-of-goal` deferral row / a `low-severity` deferral row |
| A `LOW` finding marked `out` | A `low-severity` row, as today: severity routes `LOW` first |
| Two reviewers report one location, one `in` and one `out` | One finding at the worse severity, in goal (`in` > `unnamed-attacker` > `out`) |
| Round 2's in-goal count equals round 1's | `route: pause`, `trend: stuck` |
| Round 2's in-goal count is lower | `route: fix`, `trend: closing`, as today |
| Round 1's `build-challenge` row has no usable `challengeFindings` snapshot | `trend: unknown`; the route is decided as today, and the merge logs why |
| Every round-2 finding is out of goal or `LOW` | No task; `route: none`, no pause |
| More fresh in-goal findings than one merge adds (overflow) | The deferral rows are still written; `overflowLocations` lists only the in-goal locations for the pause (Q5) |
| The merge re-runs on the same reports | No second deferral row (same `key`), the same route and trend |
| A finding at a location the owner accepted at an earlier pause | Dropped and counted under `dropped`, as today; it counts in neither round's trend |
| A deferral triage meets an `out-of-goal` row | The row stays `Exempt`; the four tests never apply (Q2) |
| An extra round granted by the owner (round 3) | The trend compares the first recorded round with round 3 |
| A plan created by the no-plan conversion | It carries `## Narrative`, `## Success Criteria` and `## Out of Scope` from the issue when the issue has them (Q4) |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md` § Tiers this project has: Static, Unit or Integration. @live (golden), E2E, fresh-DB replay and Smoke are not applicable in this repository.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The closed deferral reason set holds `out-of-goal` beside `low-severity` | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| Deferral triage keeps an `out-of-goal` row `Exempt` | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 1 |
| The merge reads each finding's `**Goal:**` mark | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 2 |
| The merge refuses a `**Goal:**` value outside the closed set (exit 22) | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 2 |
| `unnamed-attacker` resolves in goal at `HIGH` and out of goal at `MEDIUM` | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 2 |
| A `CRITICAL` finding stays in goal whatever its mark | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 2 |
| A finding with no mark reads as in goal | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 2 |
| Two reports at one location keep `in` over `out` | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 2 |
| An out-of-goal `MEDIUM` finding becomes an `out-of-goal` deferral row, not a task | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 3 |
| A `MEDIUM` `unnamed-attacker` finding is deferred and a `HIGH` one becomes a task | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 3 |
| A re-run writes no second `out-of-goal` row | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 3 |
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
| Real `steps finish` rows from two rounds drive the round-2 merge to pause on a stuck trend | Integration | `.bkit/core/engine/commands/workflow/challenge.integration.test.ts` | 5 |
| The summary labels an out-of-goal finding as deferred, not unresolved | Unit | `.bkit/core/engine/commands/workflow/summary-findings.test.ts` | 6 |
| The summary resolves an out-of-goal finding whose deferral row is closed | Unit | `.bkit/core/engine/commands/workflow/summary-findings.test.ts` | 6 |
| The build summary's `## Challenge` section lists out-of-goal deferrals apart from `LOW` ones | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 6 |
| Each challenge prompt's Output format task block parses with a `**Goal:**` mark | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| Step 11 holds the merge's `trend`, `inGoalCounts` and `overflowLocations` for the Decision Pause | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |
| Plan conversion creates every goal section the challenge reviewers judge against | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 9 |
| Shared challenge sentences match `.bkit/instructions.md` § Clauses | Static | `.bkit/core/engine/tools/instructions.test.ts` | 7 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**New names:**

<!-- prettier-ignore -->
| Name | Where | What it is |
| --- | --- | --- |
| `**Goal:**` with values `in`, `out`, `unnamed-attacker` | Challenge task block meta line (`build-challenge-{1,2}.md`) | The reviewer's goal mark; `unnamed-attacker` = a security finding whose attacker the plan does not name |
| `out-of-goal` | `docs/deferrals.jsonl` `reason` closed enum | Why an out-of-goal finding is deferred |
| `{fid}-challenge-out-of-goal-{location slug}` | Deferral `key` | One row per out-of-goal finding, beside `{fid}-challenge-low-{location slug}` |
| `trend`, `inGoalCounts`, `outOfGoal`, `unmarked`, `overflowLocations` | `bkit challenge merge` output keys | Round trend, the two counts, rows written, unmarked findings, in-goal overflow locations |
| `goal` (`in` / `out`) | `status.jsonl` `step-done` `challengeFindings[]` | The resolved goal of each recorded finding |
| `CHALLENGE_TREND`, `CHALLENGE_IN_GOAL_COUNTS`, `CHALLENGE_OVERFLOW_LOCATIONS` | `bkit-build.md` Step 11 variables | Held from the merge for the Decision Pause |
| `findingGoal`, `challengeDeferrals`, `outOfGoalDeferralKey`, `GoalMark` | `.bkit/core/engine/commands/workflow/challenge.ts` | Engine symbols; `challengeDeferrals` replaces `lowDeferrals` |

**Behaviour changes a consumer or a run notices:**

- The challenge task block gains one field. Reports without it are still read: every unmarked finding is in goal (Q1 A). A `**Goal:**` value outside the set is refused with exit 22 and the reviewers re-run once.
- An out-of-goal `MEDIUM` / `HIGH` finding is no longer built; it is a deferral row and a build summary line.
- A round-2 merge whose in-goal count did not fall routes `pause` where it routed `fix` before; headless runs take the pause's recommendations.
- An overflow merge now writes the round's `LOW` and out-of-goal deferral rows before pausing (Q5 A); before, it wrote no `LOW` rows.
- Plans created by the no-plan conversion gain `## Narrative`, `## Success Criteria` and `## Out of Scope` when the issue has them (Q4 A).
- The test `DEFERRAL_REASONS is exactly the four justifications, low-severity and the adjudicator verdict` in `.bkit/core/engine/ledgers/telemetry.test.ts` is renamed to `DEFERRAL_REASONS is exactly the four justifications, the two challenge reasons and the adjudicator verdict`.

No install or upgrade migration: nothing in a consumer's files needs rewriting, because the old report and snapshot shapes are read as before.

**Contract-change trace** (`Contract changes` rule): `grep -l` over `.bkit/core/workflows/`, `.bkit/core/prompts/` and `.bkit/core/docs/templates/` for `challenge merge`, `build-challenge` and `low-severity` hits `bkit-build.md`, both challenge prompts, `bkit-audit-deferrals.md`, and the prompts carrying the `Finish over deferrals` rule (which names `low-severity` only as an agent-writer exception and needs no change, because only the engine writes `out-of-goal`). The resume path (Step 11 sub-steps 2 and 5 re-run into an open pause) recomputes the same trend from the same rows; the no-plan convert path is Q4; the per-group loop builds the round's tasks as today; remediation never reads the goal mark.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

The issue's three questions are answered (owner, 6 December 2026): the pause rule is the goal filter plus the round trend (Success Criteria 3); an out-of-goal finding becomes one deferral row plus a build summary line (Success Criteria 2); an unnamed-attacker security finding is built at `HIGH` and above (Success Criteria 4). The questions below are the decisions the issue left to planning.

- **Q1 — How old reports with no in-goal mark are read:** The issue says reports written before this change must still be read. The question is what such a finding counts as. → The owner, at Gate 1.
  - A) Read every unmarked finding as in goal, so it is built as today, and print how many were unmarked — nothing breaks for a run that was mid-challenge at the upgrade, but an unmarked finding skips the goal filter.
  - B) Refuse the report (exit 22), so Step 11's reformat path makes the reviewer write it again once with marks — every finding gets judged, but an interrupted run pays one more reviewer pass, and the old report itself is not read.
  - Recommended: A) — the issue requires old reports to stay readable, and the updated prompts write the mark on every new report, so unmarked findings only come from runs already in flight; the `unmarked` count makes them visible. In the engine this is `findingGoal` reading an absent `**Goal:**` as `in`.
  - Default if unanswered: the plan assumes A.
- **Q2 — Whether deferral triage may overturn an out-of-goal row:** The deferral rules have four tests that let a reviewer mark a deferral "unjustified" (in-scope work that should have been done). An out-of-goal finding touches files the build changed and has no outside blocker, so the four tests would mark almost every one unjustified and send it back as work. The question is whether those tests apply. → The owner, at Gate 1.
  - A) The four tests never apply to an out-of-goal row, as they never apply to a `LOW` one; triage keeps it `Exempt` — the owner's list stays the place that decides, and the review cannot rebuild the drift this issue removes.
  - B) The tests apply — a reviewer can overturn a mis-marked finding, but nearly every row would come back as unjustified work.
  - Recommended: A) — the goal judgement already happened at the merge and the owner sees every row in the build summary; re-adjudicating it by file overlap reverses Success Criteria 2. In the engine this is the triage branch in `.bkit/core/engine/commands/workflow/ledgers.ts` that keeps `low-severity` rows `Exempt`, extended to `out-of-goal`.
  - Default if unanswered: the plan assumes A.
- **Q3 — Whether a critical finding can be out of goal:** A reviewer could mark a `CRITICAL` finding out of goal. A `CRITICAL` finding already makes the review verdict `FAIL`, and an unbuilt one keeps the build summary at `FAIL`. → The owner, at Gate 1.
  - A) The engine treats every `CRITICAL` finding as in goal, whatever its mark — a known critical defect is never shipped unfixed, at the cost of building the rare critical finding that truly lies outside the issue.
  - B) Honour the mark at every severity — the goal filter is complete, but a critical defect can ship as a deferral row and the summary stays `FAIL`.
  - Recommended: A) — it turns Success Criteria 1's "a crash or data loss by accident always counts as in goal" into an engine check for the worst class, under `Checks over instructions`; `CRITICAL` findings are rare, so the cost is small.
  - Default if unanswered: the plan assumes A.
- **Q4 — How plans from the no-plan conversion get the goal sections:** The issue assumes the plan's `Out of Scope` holds the issue's non-goals on both routes. Planning checked: on the `/bkit-plan` route the plan writer reads the issue and writes `Narrative`, `Success Criteria` and `Out of Scope`; on the conversion route (a build started with no plan) `@bkit-build-plan-convert` writes only `Context & Goals` in 1-3 lines, so the reviewers have no `Narrative`, `Success Criteria` or `Out of Scope` to judge against. → The owner, at Gate 1.
  - A) The conversion copies the issue's `Narrative`, `Success Criteria` and `Out of Scope` into the plan it creates, word for word, when the issue has them — one home for the goal, and the build agents' brief (`BRIEF_SECTIONS` in `.bkit/core/engine/commands/workflow/context.ts`) gains them too.
  - B) Step 11 also hands the reviewers the build input file — no prompt change for conversion, but the goal then lives in two places and each reviewer reads more.
  - C) Leave conversion plans as they are — no change, but on that route the reviewers judge against 1-3 lines of goal only.
  - Recommended: A) — it closes the gap at its source, keeps the plan the one home for the goal, and costs a few lines per converted plan.
  - Default if unanswered: the plan assumes A.
- **Q5 — What an overflow merge writes:** When one merge would add more tasks than four full groups, it writes nothing and pauses. Today that also skips the round's `LOW` deferral rows, so those findings are never recorded. Out-of-goal rows must not be lost the same way. → The owner, at Gate 1.
  - A) Write both kinds of deferral rows (`LOW` and out-of-goal) before the overflow pause, and list only the in-goal locations for the pause — one code path, and no finding of either kind is dropped.
  - B) Write only the out-of-goal rows before the pause and leave `LOW` as today — the change stays narrower, but the existing `LOW` gap stays, and the code splits one write into two paths.
  - Recommended: A) — the deferral write is one step in `challengeCommand`'s `merge` verb; moving it ahead of the overflow return fixes both kinds at once.
  - Default if unanswered: the plan assumes A.

**Assumptions:**

- **Assumption:** The round limit `bkit.workflows.build.challenge.maxAttempts` stays at 2 (owner, 6 December 2026); with an owner-granted extra round the trend compares the first recorded round with the current one, as `loopProgress` compares first and last → if it should compare the two latest rounds instead, a third round is judged against the wrong baseline.
- **Assumption:** A round's in-goal count is its in-goal `CRITICAL` / `HIGH` / `MEDIUM` findings after the location dedupe, minus locations the owner accepted at any pause so far, for both rounds alike → if accepted findings should count, a round-1 finding the owner accepted would make round 2 look better than it is.
- **Assumption:** The trend reads round 1's findings from the `challengeFindings` snapshot `bkit steps finish` stores on the round's `build-challenge` row, and passes `codeChanged` as unknown to `loopTrend`, so a lower count reads `closing` → if a run can reach round 2 without code changing, a lower count would still read as progress.
- **Assumption:** A missing or unreadable round-1 snapshot gives `trend: unknown`, and the merge routes as today → a run resumed across the upgrade may skip the trend pause once.
- **Assumption:** On a trend pause the Decision Pause keeps its existing per-finding recommendation (`Accept` or `Fix now`); headless runs take those recommendations as they do for every pause → if the owner wants headless runs to stop growing at round 2, the recommendation rule needs a change.
- **Assumption:** On the `/bkit-plan` route the plan writer carries the issue's `Out of Scope` items into the plan's `Out of Scope`; no rule states this word for word → if a plan drops an issue non-goal, the reviewers judge against `Narrative` and `Success Criteria` without it (see Suggested Scope Expansion).
- **Assumption:** Out-of-goal deferral rows use `category: "correctness"`, as `lowDeferrals` does → a security finding's row is then filed as correctness, which only changes how the deferrals audit groups it.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Approach | Why rejected |
| --- | --- |
| Prompt only: the reviewers leave out-of-goal findings out of their reports | A left-out finding is lost with no record (Success Criteria 2), and nothing checks the judgement (Success Criteria 5, `Checks over instructions`). |
| The orchestrator sorts and counts findings by hand at Step 11 | Counting has one right answer, so it belongs in `bkit challenge merge` (`Engine over agents`, Success Criteria 5). |
| A fixed share-of-plan limit on challenge tasks | Rejected by the owner on 6 December 2026 in favour of the goal filter plus the round trend. |
| A new `challenge-merge` status row carrying each round's counts | A second home for facts the `build-challenge` row's `challengeFindings` snapshot already holds; the snapshot only needs the resolved goal. |
| Counting earlier rounds from the plan's `**Round:**` stamps | Tasks the owner accepted keep their stamp, and an overflow round writes no task, so the counts would not compare like with like. |
| A `decisions counts --loop=challenge` loop question (`Try again` / `Decide` / `Stop`) | The owner's choice is per finding, which the existing `CHALLENGE` items already offer (`Accept` / `Fix now`); a loop question would add a second, coarser question. |
| Reusing `low-severity` or `scope-declared` for out-of-goal rows | `low-severity` would mislabel `MEDIUM` and `HIGH` findings; `scope-declared` needs a declaration made before the work, which a review finding does not have. |
| Handing the reviewers the build input file instead of fixing conversion (Q4 B) | The goal would live in two places and every reviewer would read more each round. |

**Recommendations for a future phase:**

- After this lands, re-measure round-1 challenge growth (round 1 adds about two thirds of challenge tasks and has no trend); add a size check only if the numbers still call for one (owner, 6 December 2026; `Out of Scope`).
- #883 Part A (a shared finding format across review steps, a confidence field and independent confirmation) can later carry the goal mark to the other reviewers.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| #883 Part A: a shared finding format across build, plan, design and audit reviews, the confidence field, independent confirmation of findings and the measured trial | No Success Criterion needs it: the goal mark lives in the two challenge prompts and the merge. Declared in #1177 § Out of Scope. Deferral `1177-oos-883-part-a-shared-finding-format`. | #883 |
| A goal judgement in the other review agents (design review, plan review, scope check, deferred sweep, debug diagnosis; holistic build verify as a watch item) | None of them turns findings into tasks the way the challenge step does, and Success Criteria 1-5 name the challenge step only. Declared in #1177 § Out of Scope. Deferral `1177-oos-goal-judgement-other-review-agents`. | A follow-up issue once drift is measured in holistic build verify |
| A size check on challenge round 1 | Success Criteria 3 sets the trend as the stop rule and says there is no fixed limit; the owner's answer to question 1 defers a size check until round 1 is re-measured. Deferral `1177-oos-round-one-size-check`. | A follow-up after the re-measurement |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Challenge merge drops a finding that shares a line with another | #1157 (OPEN) | `mergeFindings` location dedupe, which task 2 extends with the goal precedence | Keep separate: it needs a decision on what identifies a finding; the goal precedence works with either identity. |
| A moved finding line creates a duplicate `LOW` deferral | #1047 (OPEN) | Deferral keys by location: `outOfGoalDeferralKey` (task 3) inherits the same weakness as `lowDeferralKey` | Keep deferred; fix both key shapes together under #1047. |
| Out-of-goal findings are missing from the `outcome` row's `build.challenge.findings` counts (`buildBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts` counts appended tasks and `LOW` rows only) | Found while planning | The re-measurement the owner asked for after landing | Needs a decision: fold in if the re-measurement should come from `bkit stats`; otherwise the plans and `docs/deferrals.jsonl` already hold the numbers. |
| The plan writers' `Out of Scope` clause does not say to carry the issue's `Out of Scope` items word for word | Found while planning (Assumption on the `/bkit-plan` route) | The goal sections the challenge reviewers read | Needs a design decision: the clause is shared by the plan prompts. |
| `applyAntigravityToolRewrites` leaves `launch @bkit-build-challenge-2 only` unrewritten on the small-change path | `docs/deferrals.jsonl` `1119-fix-antigravity-skill-challenge-low-bkit-core-engine-render-hosts-ts-618` | Step 11's launch text, which task 8 edits nearby | Keep deferred: task 8 does not change the launch line. |
| Focused-brief mode for `bkit-build-challenge` | `docs/deferrals.jsonl` `pending-bar-155-deferred-focused-brief-mode-for-bkit-build-challe` | What the reviewers read | Keep deferred. |

## Security & Privacy

- [ ] **New API Route** — not applicable: no route.
- [ ] **New DB Table/Column** — not applicable: no database.
- [ ] **Role-Gated Mutation** — not applicable.
- [ ] **User Input** — applies in the engine's sense: the reviewer reports are agent-written files the merge parses. The `**Goal:**` value is checked against its closed set and refused with exit 22 otherwise; deferral rows pass the ledger check (closed `reason` set) before any write.
- [ ] **PII** — not applicable: findings carry code locations and descriptions, and no personal data is added.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable.

Threat note: under `Agents mean well`, the plan adds no guard against a reviewer marking findings out of goal on purpose. An honest mis-mark is visible: every out-of-goal finding is a ledger row and a build summary line the owner reads, and `CRITICAL` findings cannot be marked out (Q3 A).

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no package is added; `package.json` and `pnpm-lock.yaml` stay as they are.
- [ ] **Dependency Versions:** `pnpm bkit:deps:outdated` on 2026-12-06 lists only patch or minor updates (`vitest` 5.1.0 → 5.1.2, `@vitest/coverage-v8` 5.1.0 → 5.1.2, `oxlint` 1.92.0 → 1.95.0, `prettier` 3.9.10 → 3.10.1, `lint-staged`, `oxlint-tsgolint`, `cross-spawn`, `@types/node` 24 → 26, `vite` 6 → 8); none blocks this build. Toolchain: Node v24.16.0 (engines `>=24`), pnpm 10.34.9 (`packageManager` pin), `gh` 2.102.0; `node_modules/.bin/tsx` and `vitest` are present.
- [ ] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [ ] **User Context:** read and write access to the worktree is confirmed; no user information is missing beyond Q1-Q5.
- [ ] **Project Context:** decisions `682-challenge-findings-are-plan-tasks`, `de-16-bar-155-parallel-bkit-build-challenge-pair-reconcile`, `903-fix-now-rewrites-challenge-task-in-place`, `912-loop-trend-compares-same-scope-rounds` and `telemetry-schema-field-semantics` were read; knowledge row `plan-derived-test-matrix-needs-a-task-column` applies to the merge's matrix rows, which this plan leaves unchanged.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through `.agents/docs.md`, and the test strategy follows `docs/testing.md` § Tiers this project has and § Which tier does a behaviour need?. Sources are in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None. Run order: #1077 step 3 has this issue land before the #1169 build starts.

### Conditional

- [ ] **Secrets & Env Vars:** not applicable — no credential or env var is added.
- [ ] **Schema State:** not applicable — no database; the ledger and status-row changes are recorded in `Data Schema Integration`.
- [ ] **Architecture & UI:** every changed file stays where `docs/architecture.md` § File placement puts its kind; one new test file sits beside the engine code. No UI.
- [ ] **Observability:** the merge reports through its existing `ctx.log` line and output keys; no log prefix or telemetry field is added (`docs/observability.md` § Log Format).
- [ ] **Deployments & Setup:** not applicable — no CI, release or local-setup change.
- [ ] **Notifications:** not applicable — no alert or toast.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — engine, prompt and workflow files change | `docs/architecture.md` § File placement | covered | None. Engine code and its tests stay in `.bkit/core/engine/`, prompts and workflows in `.bkit/core/prompts/` and `.bkit/core/workflows/`. |
| technology | `docs/technology.md` | yes — TypeScript engine edits | `docs/technology.md` § Conventions | covered | None. Tests follow the `*.test.ts` / `*.integration.test.ts` naming; mirrors are regenerated, not edited. |
| security | `docs/security.md` | yes — the security reviewer's prompt and the handling of reviewer reports | `docs/security.md` § Untrusted Content & Prompt Injection (heading list read) | partial | Reports are agent-written files the engine parses; the closed `**Goal:**` set is validated (exit 22). No new trust boundary. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Where tests live, § Which tier does a behaviour need?, § Unit, § Integration | covered | None. Engine logic → Unit; the merge through the real ledger check and real status rows → Integration via `runCommand` with `COMMANDS`, as `progress.integration.test.ts` does. |
| data schema | `docs/data-schema.md` | yes — ledger rows and status rows | `docs/data-schema.md` § Checkout records; `.bkit/core/.bkit/jsonl.md` § Deferral Reason, § Ledgers & Writers | covered | `docs/data-schema.md` points to `.bkit/jsonl.md` for ledger fields; the reason value is recorded there (task 1). |
| observability | `docs/observability.md` | no — no log prefix, span or telemetry field is added | none | none | None. |
| deployments | `docs/deployments.md` | no — no release or CI change | none | none | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| setup | `docs/setup.md` | no — no local-setup change | none | none | None. |
| noise | `docs/noise.md` | no — no signal is downgraded | none | none | None. |
| capabilities | `docs/capabilities.md` | yes — generated module register | `docs/capabilities.md` § Architecture — modules (challenge edges) | covered | `challenge.ts` gains an import of `counters.ts`; task 10 runs `pnpm bkit:graph:refresh`. |
| workflow catalog | `.bkit/workflows.md` (source `.bkit/core/.bkit/workflows.md`) | yes — Step 11 and the `step-done` snapshot change | `.bkit/core/.bkit/workflows.md` § `/bkit-build` — 16 steps (Step 11 row), § `status.jsonl` — workflow state SoT (`step-done` row), the summary resolution table's `Build challenge finding` row and its `**History:**` line | covered | Tasks 4, 6 and 8 update it. |
| prompt catalog | `.bkit/prompts.md` (source `.bkit/core/.bkit/prompts.md`) | yes — two challenge prompts and the conversion prompt change | `.bkit/core/.bkit/prompts.md` rows `bkit-build-challenge-1`, `bkit-build-plan-convert` | covered | Tasks 7 and 9 update the rows. |
| ledger format | `.bkit/jsonl.md` (source `.bkit/core/.bkit/jsonl.md`) | yes | § Deferral Reason, § Ledgers & Writers, § Write Idiom | covered | Task 1 adds `out-of-goal`. |
| shared instructions | `.bkit/instructions.md` | yes — challenge prompt sentences are shared clauses | `.bkit/instructions.md` § Clauses `challenge-*`; `#### bkit-build-plan-convert` local lines | covered | Task 7 adds clause entries first, then syncs. `pnpm instructions:show --file bkit-build-challenge-2.md` exited 1 with no message in this session; the clauses were found with `grep` instead. |
| CLI reference | `.bkit/cli.md` (source `.bkit/core/.bkit/cli.md`) | yes — the `merge` verb's summary changes | `.bkit/core/.bkit/cli.md` § `challenge` | covered | Task 3 runs `pnpm cli:sync`. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no database (`docs/data-schema.md` § Overview). The feature reads and writes checkout records: the run's `status.jsonl`, the `build-decision-*.md` files and `docs/deferrals.jsonl`, whose fields `.bkit/jsonl.md` and `.bkit/workflows.md` § `status.jsonl` — workflow state SoT define.

### Data Schema Usage

- **Input (Read):** `status.jsonl` `step-done` rows with `step: "build-challenge"`: `round`, `challengeFindings[]` (`severity`, `location`, `title`, and the new `goal`); the `workflow-started` row that opens the active build run; `build-decision-*.md` `Decision: Accept` items (accepted locations); `docs/deferrals.jsonl` `key` (re-run dedupe) and `status` / `reason` (summary).
- **Output (Write):** `docs/deferrals.jsonl` `deferral` rows with `reason: "out-of-goal"`; `status.jsonl` `step-done` `challengeFindings[].goal`.

### Data Schema Changes

- **ADD:** `step-done.challengeFindings[].goal` (`"in" | "out"`, the resolved goal; absent on rows written before this change, read as `"in"`). Recorded in `.bkit/core/.bkit/workflows.md` (task 4).
- **MODIFY:** `deferral.reason` closed enum gains `out-of-goal`. Recorded in `.bkit/core/.bkit/jsonl.md` § Deferral Reason (task 1).
- **ADD:** deferral `key` shape `{fid}-challenge-out-of-goal-{location slug}`, beside the existing `{fid}-challenge-low-{location slug}`.

No change to `docs/data-schema.md`: it points to `.bkit/jsonl.md` for ledger fields.

## Reuse Inventory

Searches run this session: `git grep -n "lowDeferralKey\|low-severity\|challenge-low"` over `*.ts` and `*.md`; `grep -n loopTrend` and `grep -rln loopTrend` over `.bkit/core/engine/commands`; `git grep -ln challengeFindings -- .bkit/core/engine`; `git grep -ln "Write no task block for a finding"`; `grep -n BRIEF_SECTIONS .bkit/core/engine/commands/workflow/context.ts`; `ls .bkit/core/engine/commands/workflow/`; `grep -n challenge docs/capabilities.md`; `git grep -ln "bkit-build-challenge" -- '*.test.ts'`. Framework built-ins: none apply (plain TypeScript and Markdown). `docs/capabilities.md` lists `challenge.ts` as the owner of the merge.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Read the `**Goal:**` mark from a finding block | `.bkit/core/engine/commands/workflow/challenge.ts` | `grep` of `META` / `metaFields` / `parseFindings` callers | `parseFindings` + `metaFields` read `Severity`, `Class`, `Fixable`, `Location`, `Round`; missing `Goal` | EXTEND | Add `Goal` to `META`, an optional `goal` on `Finding`, and a closed-set check in `parseFindings`. |
| Resolve a finding's goal from mark and severity | `.bkit/core/engine/commands/workflow/challenge.ts` | `grep -rn "goal" .bkit/core/engine/commands/workflow/*.ts` for an existing resolver | None — no goal concept in the engine | EXTEND | Add `findingGoal` to the module that owns findings; `steps.ts`, `summary-findings.ts` and the merge share it. |
| Keep in goal over out when two reports share a location | `.bkit/core/engine/commands/workflow/challenge.ts` | callers of `mergeFindings` (`challenge.ts`, `steps.ts`, `summary-findings.ts`) | `mergeFindings` dedupes by location, worse severity wins, `fixable` ANDed | EXTEND | Add the goal precedence beside the `fixable` rule. |
| Write out-of-goal findings as deferral rows | `.bkit/core/engine/commands/workflow/challenge.ts` | `git grep lowDeferrals\|lowDeferralKey` | `lowDeferrals` + `lowDeferralKey` write `LOW` rows; sole caller is the `merge` verb; `lowDeferralKey` is also read by `summary-findings.ts` | EXTEND | Rename `lowDeferrals` to `challengeDeferrals` (its only caller is the same file) and have it write both reasons; add `outOfGoalDeferralKey` beside `lowDeferralKey`, which keeps its name for its reader. |
| Judge the round trend | `.bkit/core/engine/commands/workflow/counters.ts` | `grep loopTrend` (callers: `counters.ts` `loopProgress`, `counters.test.ts`, `decisions.test.ts`) | `loopTrend(rounds: Step[], codeChanged)` reads only `failures` | EXTEND | Widen the parameter to rows holding `failures` only, so the merge passes counts without a fake `Step`; no caller changes. |
| Earlier rounds' findings | `.bkit/core/engine/commands/workflow/steps.ts` | `git grep -ln challengeFindings` | `steps finish` stores `{severity, location, title}` per finding on the `build-challenge` row | EXTEND | Add the resolved `goal` to each entry. |
| Closed deferral reason `out-of-goal` | `.bkit/core/engine/ledgers/telemetry.ts` | `git grep DEFERRAL_REASONS` | `DeferralReason` + `DEFERRAL_REASONS` validate every deferral append | EXTEND | Add the value and its doc comment. |
| Triage keeps out-of-goal rows `Exempt` | `.bkit/core/engine/commands/workflow/ledgers.ts` | `git grep '"low-severity"'` | The triage loop exempts `low-severity` `LOW` rows | EXTEND | Add the `out-of-goal` branch (Q2 A). |
| List out-of-goal findings in the build summary | `.bkit/core/engine/commands/workflow/summary-findings.ts` | `git grep lowDeferralKey` in summary code | `challengeResolution` resolves `LOW` findings by a closed deferral and reports the rest as concerns | EXTEND | Label an out-of-goal finding `out of goal — deferred`, and resolve it when its row is closed. |
| The `## Challenge` section line per deferral | `.bkit/core/engine/commands/workflow/summary.ts` | `grep -n "## Challenge"` | `buildSummary` prints every `build-challenge` deferral as `LOW, deferred` | EXTEND | Label each row by its `reason`. |
| Reviewer instruction to mark the goal | `.bkit/core/prompts/bkit-build-challenge-1.md` | `git grep -ln "Write no task block for a finding"` | Step 7 field list and the Output format meta line in both prompts; shared sentences live in `.bkit/instructions.md` `challenge-*` clauses | EXTEND | Add the `goal` field bullet and the meta field to both prompts (and `.bkit/core/prompts/bkit-build-challenge-2.md`), as new shared clauses. |
| Pause items for a stuck or worse trend | `.bkit/core/workflows/bkit-build.md` | `grep -n "CHALLENGE_OVERFLOW\|PAUSE_QUESTION\` = \`CHALLENGE"` | Step 11 routes `pause`; the Decision Pause writes `CHALLENGE` items for unfixable tasks or overflow findings | EXTEND | Hold `trend`, `inGoalCounts` and `overflowLocations`; add a trend item rule. |
| Goal sections in converted plans | `.bkit/core/prompts/bkit-build-plan-convert.md` | `grep -n "Out of Scope\|Context & Goals\|Narrative"` in the prompt; `BRIEF_SECTIONS` in `context.ts` | Step 3 creates `## Context & Goals` only | EXTEND | Add `## Narrative`, `## Success Criteria` and `## Out of Scope` from the inputs when present (Q4 A). |
| Static checks on prompt and workflow wiring | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | `git grep -ln "bkit-build-challenge" -- '*.test.ts'` | `workflow-shape.test.ts` already asserts Step 11's wiring (`build challenge runs the size gate first`) | EXTEND | Add the three wiring tests there. |
| Integration test of the merge through real ledger and status rows | `.bkit/core/engine/commands/workflow/challenge.integration.test.ts` | `ls .bkit/core/engine/commands/workflow/*.integration.test.ts` | None — no integration test covers `challenge merge`; `challenge.test.ts` drives the `challenge` noun alone | NEW | Reason (a): the searches find no integration file for the merge; the new file follows `progress.integration.test.ts` (`runCommand` with `COMMANDS`). |

## Architecture & Component Changes

All changes sit in the build challenge step: the engine that merges findings, the status snapshot it reads back, the ledger reason, the summary, the two reviewer prompts, the conversion prompt and Step 11 of the build workflow.
**Ledger rows:** `1177-challenge-goal-mark`, `1177-out-of-goal-deferral-reason`, `1177-challenge-round-trend-pause`, `1177-oos-883-part-a-shared-finding-format`, `1177-oos-goal-judgement-other-review-agents`, `1177-oos-round-one-size-check`

### Database Migrations

None — bkit has no database; no install or upgrade migration is needed, because reports and status rows without the new fields are read as before (Q1 A).

### Engine

#### [MODIFY] `.bkit/core/engine/commands/workflow/challenge.ts`

- **Existence Check:** the file exists (770 lines); `parseFindings`, `mergeFindings`, `lowDeferralKey`, `lowDeferrals`, `metaFields`, `META` and `challengeCommand` were read this session.
- `META` matches `Goal` too. `export type GoalMark = "in" | "out" | "unnamed-attacker"`; `Finding` gains `goal?: GoalMark`.
- `parseFindings` reads `**Goal:**`: absent → no `goal`; a value outside the closed set → `CommandError(EXIT_OLD_FORMAT, "{source}: finding TASK {n} has a **Goal:** other than in|out|unnamed-attacker")`.
- `export function findingGoal(f: Pick<Finding, "severity" | "goal">): "in" | "out"`: `CRITICAL` → `in` (Q3 A); `unnamed-attacker` → `in` at `HIGH`, `out` at `MEDIUM` and `LOW`; `out` → `out`; `in` or absent → `in` (Q1 A).
- `mergeFindings` keeps the stronger mark at one location: `in` (or absent) > `unnamed-attacker` > `out`.
- `lowDeferrals` becomes `challengeDeferrals(fid, findings)`: `LOW` findings → `low-severity` rows as today; other findings whose `findingGoal` is `out` → `reason: "out-of-goal"`, `severity` = the finding's, `key` = `outOfGoalDeferralKey(fid, location)`, `description` naming the location, title, `DONE WHEN` and the `TEST FIRST` tests, `remediation` = the `DONE WHEN`, `source` = the location, `by: { workflow: "build", step: "build-challenge" }`.
- `merge` verb run: tasks come from in-goal non-`LOW` findings only; the deferral rows (both reasons, known keys skipped) are appended before the overflow check (Q5 A); an overflow prints `overflowLocations` (the in-goal fresh locations, comma-separated) and writes nothing to the plan.
- From round 2, a helper reads the active build run's raw rows from `{log}/status.jsonl` (`readStatusRows` from `status.ts`, rows after the last `workflow-started` for `build`), takes the latest `build-challenge` `step-done` row of the first recorded round, and counts its `challengeFindings` that are in goal, not `LOW` and not at an accepted location; the current count uses the same rule on this merge's findings. `loopTrend([{ failures: first }, { failures: now }], null)` gives the trend; round 1 → `first-round`; a missing or non-array snapshot → `unknown`, logged.
- Route: as today, plus `pause` when `trend` is `stuck` or `worse` and `fixTasks` is not empty.
- New output keys: `trend`, `inGoalCounts` (e.g. `2 → 3`, empty in round 1), `outOfGoal` (out-of-goal rows written), `unmarked` (findings with no mark), `overflowLocations` (set only with `overflow`). `deferred` keeps counting every row written. The verb summary names the out-of-goal route; `pnpm cli:sync` regenerates `.bkit/core/.bkit/cli.md`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/counters.ts`

- **Existence Check:** `loopTrend` at line 318, read this session.
- `loopTrend(rounds: Array<Pick<Step, "failures">>, codeChanged)`: the parameter type widens; the body and its callers stay the same.

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** the `build-challenge` snapshot block at lines 1859-1875, read this session.
- Each `challengeFindings` entry gains `goal: findingGoal(f)`.

#### [MODIFY] `.bkit/core/engine/ledgers/telemetry.ts`

- **Existence Check:** `DeferralReason` and `DEFERRAL_REASONS` at lines 348-363, read this session.
- Both gain `out-of-goal`; the doc comment describes it ("an out-of-goal challenge finding at `MEDIUM` or above, written by `bkit challenge merge`; that writer only"). The writers comment for `deferral` names it.

#### [MODIFY] `.bkit/core/engine/commands/workflow/ledgers.ts`

- **Existence Check:** the triage loop at lines 2965-3000, read this session.
- A row with `reason: "out-of-goal"` is `Exempt` and skips the four tests, beside the `low-severity` branch.

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary-findings.ts`

- **Existence Check:** `challengeResolution`, read in full this session.
- Each finding's goal comes from the snapshot's `goal`, or `findingGoal` when it re-parses the reports. An out-of-goal non-`LOW` finding with an open `outOfGoalDeferralKey` row → concern `{label}, out of goal — deferred`; with a closed row → resolved `{label}, resolved by closed deferral`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** `buildSummary`'s `## Challenge` block at lines 930-952, read this session.
- Each `build-challenge` deferral prints by its `reason`: `LOW, {deferred|closed}: …` as today, or `Out of goal, {severity}, {deferred|closed}: {key} — {description}`.

#### [DELETE] `lowDeferrals` in `.bkit/core/engine/commands/workflow/challenge.ts`

- Replaced by `challengeDeferrals` (`Supersession Inventory`); removed in task 3 with its only caller updated.

#### [new] `.bkit/core/engine/commands/workflow/challenge.integration.test.ts`

- **Reuse Check:** `Reuse Inventory` row "Integration test of the merge…", reason (a).
- Runs `steps finish` and `challenge merge` through `runCommand` with `COMMANDS` in a temporary git checkout: the out-of-goal row passes the real ledger check and `ledgers triage` keeps it `Exempt`; two rounds of real `steps finish` rows drive the round-2 merge to `pause`.

### Prompts

#### [MODIFY] `.bkit/core/prompts/bkit-build-challenge-1.md` and `.bkit/core/prompts/bkit-build-challenge-2.md`

- **Existence Check:** both read in full this session.
- Step 7's field list gains `goal` (`in|out`, and in `-2` also `unnamed-attacker`): judge the finding against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`; a crash or data loss that can happen by accident is always `in`. `-2` adds: a finding whose attacker the plan does not name is `unnamed-attacker`; the engine builds it at `HIGH` and above and defers it at `MEDIUM`.
- The Output format meta line gains `· **Goal:** {in|out|unnamed-attacker}`.
- The new sentences are clauses in `.bkit/instructions.md` § Clauses, added before `pnpm instructions:sync`.

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-convert.md`

- **Existence Check:** read this session (Process step 3).
- Step 3's create line adds `## Narrative`, `## Success Criteria` and `## Out of Scope`, copied word for word from the inputs when they carry them (Q4 A).

### Workflow

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** Step 11 (lines 1102-1177) and the Decision Pause (lines 180-360) read this session.
- Step 11 sub-step 5: out-of-goal findings become deferral rows; hold `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
- Decision Pause, `PAUSE_QUESTION` = `CHALLENGE`: overflow items come from `CHALLENGE_OVERFLOW_LOCATIONS`; when `CHALLENGE_TREND` is `stuck` or `worse` → one item per task of `CHALLENGE_TASKS`, each question naming the counts; a `Fix now` with no direction keeps the challenge task as written.
- `.bkit/core/.bkit/workflows.md` (Step 11 row and the `step-done` snapshot shape) follows in the same change.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `lowDeferrals` in `.bkit/core/engine/commands/workflow/challenge.ts` | `challengeDeferrals` in the same file | DELETE | It writes both deferral reasons now; its only caller is the `merge` verb in the same file, so the old export goes in task 3 with no external contract to keep. `lowDeferralKey` stays: `summary-findings.ts` reads it. |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/jsonl.md` | § Deferral Reason: an `out-of-goal` row, the deferral rule line and "the four tests never apply" line name it; § Ledgers & Writers: the build orchestrator's deferral entry names `out-of-goal` through `bkit challenge merge` (task 1). |
| `.bkit/core/docs/templates/bkit-audit-deferrals.md` | The `reason` defect row lists `out-of-goal`; Step 6's reason table gains `out-of-goal` → "Is the finding still outside the plan's goal? The four tests never make it `unjustified`" (task 1). |
| `.bkit/core/.bkit/cli.md` | Regenerated by `pnpm cli:sync` for the `merge` verb's summary (task 3). |
| `.bkit/core/.bkit/workflows.md` | Step 11 row (goal mark, out-of-goal rows, trend pause, overflow rows), the `step-done` snapshot shape `{severity, location, title, goal}`, and the summary resolution table's `Build challenge finding` row (tasks 4, 6, 8). |
| `.bkit/core/.bkit/prompts.md` | `bkit-build-challenge-1` row names the `Goal` field; `bkit-build-plan-convert` row names the goal sections it creates (tasks 7, 9). |
| `.bkit/instructions.md` | New `challenge-field-goal`, `challenge-goal-accident` and `challenge-goal-unnamed-attacker` clauses; `pnpm instructions:sync` refreshes the carriers and local lines (task 7). |
| `CHANGELOG.md` | `## [Unreleased]` → `### Changed`: one entry for the goal filter and the round-trend pause (task 10). |
| `docs/decisions.jsonl` | Rows `1177-challenge-goal-mark`, `1177-out-of-goal-deferral-reason`, `1177-challenge-round-trend-pause`, written with this plan. |
| `docs/capabilities.md` | Regenerated by `pnpm bkit:graph:refresh` when the engine's symbols change (task 10). |
| `docs/knowledge.jsonl` | None. |
| `docs/architecture.md` | None — no topology or placement change. |
| `docs/technology.md` | None. |
| `docs/data-schema.md` | None — it points to `.bkit/jsonl.md` for ledger fields. |
| `docs/design.md` | None. |
| `docs/testing.md` | None — the new integration file follows § Where tests live. |
| `docs/observability.md` | None — no log prefix or telemetry field. |
| `docs/migrations.md` | None — no migration. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None — no database. | — |
| **Code** | `git revert {COMMIT}` of the change, then `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` so `dist/` and the mirrors match. | Deferral rows written with `reason: "out-of-goal"` after the change stay in `docs/deferrals.jsonl`. A revert that drops the enum value would make the ledger check refuse those rows on a later same-`key` append, so a revert keeps `out-of-goal` in `DEFERRAL_REASONS` or closes those rows first. |
| **Risk window** | Runs in flight at the switch. | A run mid-challenge reads its old reports as in goal (Q1 A) and its old snapshot as `trend: unknown`, so it routes as before. |

Code-only — `git revert` sufficient, with the ledger note above.

## Agent Execution Runbook

Build order: the ledger reason first, then the merge engine and its snapshot, then the summary, the prompts and the workflow, then the rebuild. Integration Shape (advice, not a gate): one PR for all ten tasks is fine; Group 1 and Group 2 can also land as two commits.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Goal mark, out-of-goal deferrals and the round-trend pause in the engine

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add the `out-of-goal` deferral reason and keep such rows `Exempt` in triage
  - **READ:** `docs/testing.md`: § Unit, § Which tier does a behaviour need?
  - **READ:** `.bkit/core/.bkit/jsonl.md`: § Deferral Reason, § Ledgers & Writers
  - **UPDATE:** `DeferralReason` in `.bkit/core/engine/ledgers/telemetry.ts`: adds `"out-of-goal"`, with its doc comment naming `bkit challenge merge` as its only writer
  - **UPDATE:** `DEFERRAL_REASONS` in `.bkit/core/engine/ledgers/telemetry.ts`: adds `"out-of-goal"`; the `deferral` writers comment names it
  - **UPDATE:** `.bkit/core/engine/commands/workflow/ledgers.ts`: the triage loop marks a `reason: "out-of-goal"` row `Exempt` beside the `low-severity` branch and skips the four tests (Q2 A)
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.test.ts`: the test `DEFERRAL_REASONS is exactly the four justifications, low-severity and the adjudicator verdict` is renamed and asserts `out-of-goal` too
  - **UPDATE:** `.bkit/core/engine/commands/workflow/ledgers.test.ts`: a triage test beside `triage keeps a low-severity deferral exempt`
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: § Deferral Reason gains the `out-of-goal` row, and the deferral rule line and the "four tests never apply" line name it; § Ledgers & Writers names `out-of-goal` under the build orchestrator's deferral entry
  - **UPDATE:** `.bkit/core/docs/templates/bkit-audit-deferrals.md`: the `reason` defect row lists `out-of-goal`; Step 6's reason table gains the `out-of-goal` row
  - **DONE WHEN:** `DEFERRAL_REASONS.has("out-of-goal")` is true, `bkit ledgers append` accepts an `out-of-goal` deferral row, `ledgers triage` reports such a row `Exempt`, and both tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `DEFERRAL_REASONS is exactly the four justifications, the two challenge reasons and the adjudicator verdict` fails on the reason set lacking `out-of-goal`
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `triage keeps an out-of-goal deferral exempt` fails on the `out-of-goal` row being judged by the four tests and reported `unjustified`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Read each finding's `**Goal:**` mark and resolve it with `findingGoal`
  - **READ:** `docs/testing.md`: § Unit
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection (the reports are agent-written input; the mark is a closed set)
  - **UPDATE:** `META` in `.bkit/core/engine/commands/workflow/challenge.ts`: matches `Goal`
  - **UPDATE:** `Finding` in `.bkit/core/engine/commands/workflow/challenge.ts`: gains `goal?: GoalMark`; `export type GoalMark = "in" | "out" | "unnamed-attacker"` sits beside it
  - **UPDATE:** `parseFindings` in `.bkit/core/engine/commands/workflow/challenge.ts`: reads `**Goal:**`; absent → no `goal`; any other value → `CommandError(EXIT_OLD_FORMAT, "{source}: finding TASK {n} has a **Goal:** other than in|out|unnamed-attacker")`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.ts`: new `export function findingGoal(f: Pick<Finding, "severity" | "goal">): "in" | "out"` — `CRITICAL` → `in` (Q3 A); `unnamed-attacker` → `in` at `HIGH`, `out` at `MEDIUM` and `LOW`; `out` → `out`; `in` or absent → `in` (Q1 A)
  - **UPDATE:** `mergeFindings` in `.bkit/core/engine/commands/workflow/challenge.ts`: keeps the stronger mark at one location, `in` (or absent) > `unnamed-attacker` > `out`, beside the `fixable` rule
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.test.ts`: the six tests below
  - **DONE WHEN:** `findingGoal` is exported with the signature above, `parseFindings` exits 22 on an out-of-set mark, and the six tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `parseFindings reads each finding's Goal mark` fails on the parsed finding carrying no `goal`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `refuses a finding whose Goal is not in, out or unnamed-attacker` fails on the report being accepted instead of refused with "has a **Goal:** other than"
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `findingGoal builds an unnamed-attacker finding at HIGH and defers it at MEDIUM` fails on both severities resolving to the same goal
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `findingGoal keeps a CRITICAL finding in goal whatever its mark` fails on a `CRITICAL` finding marked `out` resolving `out`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `findingGoal reads a finding with no Goal mark as in goal` fails on an unmarked finding resolving `out`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `merging two reports at one location keeps in goal over out` fails on the merged finding keeping the `out` mark

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Route out-of-goal findings to deferral rows in `bkit challenge merge`
  - **READ:** `docs/testing.md`: § Integration, § Where tests live
  - **READ:** `docs/architecture.md`: § File placement (the new integration test sits beside the engine code)
  - **READ:** `.bkit/core/engine/commands/workflow/progress.integration.test.ts`: the `runCommand` with `COMMANDS` pattern
  - **UPDATE:** `lowDeferralKey` in `.bkit/core/engine/commands/workflow/challenge.ts`: unchanged; new `outOfGoalDeferralKey(fid, location)` beside it, keyed `{fid}-challenge-out-of-goal-{slug}`
  - **UPDATE:** `challengeCommand` in `.bkit/core/engine/commands/workflow/challenge.ts`: the `merge` verb makes tasks from in-goal non-`LOW` findings only, appends the deferral rows (both reasons, known keys skipped) before the overflow check (Q5 A), prints `outOfGoal`, `unmarked` and, with `overflow`, the in-goal `overflowLocations`; the verb summary names the out-of-goal route
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.ts`: new `challengeDeferrals(fid, findings)` (the `EXTEND` of `lowDeferrals` in `Reuse Inventory`) writes `LOW` findings as `low-severity` rows as today and other out-of-goal findings as `reason: "out-of-goal"` rows with the finding's `severity`, the location, title, `DONE WHEN` and `TEST FIRST` tests in `description`, the `DONE WHEN` as `remediation`, and `by: { workflow: "build", step: "build-challenge" }`
  - **DELETE:** `lowDeferrals` in `.bkit/core/engine/commands/workflow/challenge.ts`: replaced by `challengeDeferrals`; its only caller is the `merge` verb
  - **CREATE:** `.bkit/core/engine/commands/workflow/challenge.integration.test.ts`: `Reuse Inventory` `NEW` row, reason (a); runs `challenge merge` and `ledgers triage` through `runCommand` with `COMMANDS` in a temporary git checkout
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.test.ts`: the six unit tests below; the existing `LOW finding becomes a deferral row` and `deferred counts the rows written` tests keep passing
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated with `pnpm cli:sync`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `lowDeferrals` no longer exists, `challengeDeferrals` writes both reasons, an out-of-goal `MEDIUM` finding yields a deferral row and no plan task, `pnpm cli:sync` leaves no diff on a second run, and the seven tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `an out-of-goal MEDIUM finding becomes an out-of-goal deferral row, not a task` fails on the finding being written into the plan as a task block
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `a MEDIUM unnamed-attacker finding is deferred and a HIGH one becomes a task` fails on both findings becoming tasks
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `a re-run with the same reports writes no second out-of-goal row` fails on a second row with the same `key` being appended
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `a report with no Goal marks merges every finding as in goal and prints unmarked` fails on the output carrying no `unmarked` count
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `more in-goal findings than one merge adds write the deferral rows and print the in-goal overflowLocations` fails on the overflow return writing no deferral row and printing no `overflowLocations`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `a round whose findings are all out of goal routes none` fails on the route being `fix`
    - `.bkit/core/engine/commands/workflow/challenge.integration.test.ts` `an out-of-goal row passes the ledger check and triage keeps it Exempt` fails on the ledger check refusing the row or triage reporting it `unjustified`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Store each finding's resolved goal in the `challengeFindings` snapshot
  - **READ:** `docs/testing.md`: § Unit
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
  - **READ:** `readStatusRows` in `.bkit/core/engine/commands/workflow/status.ts`: reads the active build run's raw rows
  - **UPDATE:** `challengeCommand` in `.bkit/core/engine/commands/workflow/challenge.ts`: from round 2, counts the first recorded round's in-goal, non-`LOW`, non-accepted `challengeFindings` and this merge's by the same rule, calls `loopTrend([{ failures: first }, { failures: now }], null)`, prints `trend` and `inGoalCounts`, and routes `pause` when the trend is `stuck` or `worse` and `fixTasks` is not empty; round 1 prints `first-round`; a missing or non-array snapshot prints `unknown`, routes as before and logs why
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.test.ts`: the six unit tests below
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.integration.test.ts`: the integration test below
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated with `pnpm cli:sync` for the new output keys
  - **DEPENDS ON:** 3, 4
  - **DONE WHEN:** a round-2 merge whose in-goal count is not below round 1's prints `route: pause` with `trend: stuck` or `worse`, a lower count prints `route: fix` with `trend: closing`, `counters.test.ts` and `decisions.test.ts` still pass unchanged, and the seven tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `round 2 with as many in-goal findings as round 1 routes pause with trend stuck` fails on the route being `fix` with no `trend`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `round 2 with more in-goal findings than round 1 routes pause with trend worse` fails on the route being `fix` with no `trend`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `round 2 with fewer in-goal findings than round 1 routes fix with trend closing` fails on the output carrying no `trend: closing`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `no round-1 snapshot prints trend unknown and routes as before` fails on the output carrying no `trend: unknown`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `the trend drops accepted locations from both rounds' counts` fails on an accepted location being counted into `inGoalCounts`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `round 1 prints trend first-round and never pauses on it` fails on the output carrying no `trend: first-round`
    - `.bkit/core/engine/commands/workflow/challenge.integration.test.ts` `steps finish rows from two rounds drive the round-2 merge to pause on a stuck trend` fails on the round-2 merge routing `fix`

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Summary, reviewer prompts, Step 11 wiring, plan conversion and the rebuild

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Report out-of-goal findings as deferred in the build summary
  - **READ:** `docs/testing.md`: § Unit
  - **UPDATE:** `challengeResolution` in `.bkit/core/engine/commands/workflow/summary-findings.ts`: takes each finding's goal from the snapshot's `goal` (or `findingGoal` on re-parsed reports); an out-of-goal non-`LOW` finding with an open `outOfGoalDeferralKey` row → concern `{label}, out of goal — deferred`; with a closed row → resolved `{label}, resolved by closed deferral`
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: the `## Challenge` block prints each `build-challenge` deferral by its `reason` — `LOW, {deferred|closed}: …` as today, or `Out of goal, {severity}, {deferred|closed}: {key} — {description}`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary-findings.test.ts`: two tests in `challenge resolution evidence`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: one `## Challenge` section test
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the summary resolution table's `Build challenge finding` row names the out-of-goal deferral route
  - **DEPENDS ON:** 1, 4
  - **DONE WHEN:** the build summary lists an out-of-goal finding as deferred with its key, never as unresolved, and the three tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary-findings.test.ts` `labels an out-of-goal finding as deferred, not unresolved` fails on the finding being reported as an unresolved concern with no "out of goal — deferred" label
    - `.bkit/core/engine/commands/workflow/summary-findings.test.ts` `resolves an out-of-goal finding whose deferral row is closed` fails on the finding staying a concern after its row closed
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `the Challenge section lists out-of-goal deferrals apart from LOW ones` fails on the out-of-goal row printing as "LOW, deferred"

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Ask both challenge reviewers to mark each finding's goal
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection
  - **READ:** `.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Before You Save
  - **UPDATE:** `.bkit/instructions.md`: new clauses `challenge-field-goal`, `challenge-goal-accident` and `challenge-goal-unnamed-attacker` in § Clauses, added before any sync; then `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (report only), then `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-challenge-1.md`: step 7's field list gains `goal` (`in|out`), judged against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`, with an accidental crash or data loss always `in`; the Output format meta line gains `· **Goal:** {in|out}`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-challenge-2.md`: the same, plus `unnamed-attacker` for a finding whose attacker the plan does not name (built at `HIGH` and above, deferred at `MEDIUM`); the meta line gains `· **Goal:** {in|out|unnamed-attacker}`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the test below
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the `bkit-build-challenge-1` row names the `Goal` field
  - **DEPENDS ON:** 2
  - **DONE WHEN:** each prompt's Output format task block parses through `parseFindings` with a `goal`, `pnpm instructions:sync` leaves no diff on a second run, `.bkit/core/engine/tools/instructions.test.ts` passes, and the test below passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `each challenge prompt's Output format task block parses with a Goal mark` fails on the parsed example finding carrying no `goal`

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Wire the trend and the in-goal overflow locations into Step 11 and the Decision Pause
  - **READ:** `.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Before You Save
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Step 11 sub-step 5 names the out-of-goal deferral route and holds `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`; the Decision Pause for `PAUSE_QUESTION` = `CHALLENGE` takes overflow items from `CHALLENGE_OVERFLOW_LOCATIONS`, and when `CHALLENGE_TREND` is `stuck` or `worse` writes one item per task of `CHALLENGE_TASKS` naming the counts, where `Fix now` with no direction keeps the task as written
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the test below, beside `build challenge runs the size gate first`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the Step 11 row names the goal mark, the out-of-goal rows, the trend pause and the in-goal overflow items
  - **DEPENDS ON:** 3, 5
  - **DONE WHEN:** Step 11 holds the three values, the Decision Pause reads them, and the test below passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build challenge holds the merge's trend and overflow locations for the Decision Pause` fails on Step 11 holding no `CHALLENGE_TREND` or `CHALLENGE_OVERFLOW_LOCATIONS`

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Carry the issue's goal sections into a converted plan
  - **READ:** `.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Before You Save
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-convert.md`: Process step 3 creates `## Narrative`, `## Success Criteria` and `## Out of Scope`, copied word for word from the inputs when they carry them (Q4 A)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the test below
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the `bkit-build-plan-convert` row names the goal sections it creates
  - **DONE WHEN:** the conversion prompt's step 3 names every section in `BRIEF_SECTIONS`, and the test below passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan conversion creates every goal section the challenge reviewers judge against` fails on step 3 naming only `## Context & Goals`

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Rebuild the engine, regenerate the mirrors and the module register, and record the change
  - **READ:** `docs/architecture.md`: § File placement
  - **UPDATE:** `dist/cli.js`: rebuilt with `pnpm build && git add dist/`, so `dist/` lands in the same commit as the engine edits
  - **UPDATE:** `.claude/agents/bkit-build-challenge-1.md`: re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`, run once, with the `bkit-build-challenge-2`, `bkit-build-plan-convert` and `commands/bkit-build.md` mirrors beside it
  - **UPDATE:** `.cursor/agents/bkit-build-challenge-1.md`: re-rendered by the same `upgrade` run, with the same sibling mirrors
  - **UPDATE:** `.opencode/agents/bkit-build-challenge-1.md`: re-rendered by the same `upgrade` run, with the same sibling mirrors
  - **UPDATE:** `.codex/agents/bkit-build-challenge-1.toml`: re-rendered by the same `upgrade` run, with the same sibling mirrors
  - **UPDATE:** `.agents/plugins/bkit/agents/bkit-build-challenge-1.md`: re-rendered by the same `upgrade` run, with the same sibling mirrors
  - **UPDATE:** `.bkit/jsonl.md`: re-rendered by the same `upgrade` run, with `.bkit/workflows.md`, `.bkit/prompts.md` and `.bkit/cli.md`
  - **UPDATE:** `docs/templates/bkit-audit-deferrals.md`: re-rendered by the same `upgrade` run
  - **UPDATE:** `docs/capabilities.md`: `pnpm bkit:graph:refresh` after the engine edits are staged (it reads the staged files), then `pnpm bkit:graph:check`
  - **UPDATE:** `CHANGELOG.md`: `## [Unreleased]` → `### Changed` gains one entry for the goal mark, the out-of-goal deferral route and the round-trend pause
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6, 7, 8, 9
  - **DONE WHEN:** `dist/cli.js` holds `findingGoal`, `bkit check` reports no mirror drift, `pnpm bkit:graph:check` passes, and `CHANGELOG.md` `## [Unreleased]` names the change
  - **TEST FIRST:** n/a — rebuild, mirror regeneration, module register and changelog only; no behaviour change

<!-- bkit:task 10 end -->

<!-- bkit:group 2 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** the merge's `ctx.log` line names an `unknown` trend's cause; no new log prefix or telemetry field is expected (`docs/observability.md` § Log Format).
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` (the deepest declared local gate that runs Static, Unit and Integration) and `bkit check` pass.
- [ ] **Test Synchronization:** no E2E suite exists in this repository; the existing `challenge.test.ts` merge tests (`LOW finding becomes a deferral row`, `deferred counts the rows written`), `steps.test.ts` (`preserves challenge findings in the event when a later round overwrites the report`), `counters.test.ts`, `decisions.test.ts` and `workflow-shape.test.ts` (`build challenge runs the size gate first`) still pass after tasks 3-5 and 8.
- [ ] **Build Configuration:** test files stay out of `dist/` through the `tsconfig.json` exclude list the repository already uses; the new `challenge.integration.test.ts` matches the excluded `*.test.ts` pattern.
- [ ] **Unit (`.bkit/core/engine/commands/workflow/challenge.test.ts`):** the goal mark, `findingGoal`, the out-of-goal route and the round trend (tasks 2, 3, 5); each test writes its reports, plan and ledgers in its own temporary directory.
- [ ] **Unit (`.bkit/core/engine/ledgers/telemetry.test.ts`, `.bkit/core/engine/commands/workflow/ledgers.test.ts`):** the `out-of-goal` reason and its `Exempt` triage (task 1).
- [ ] **Unit (`.bkit/core/engine/commands/workflow/steps.test.ts`):** the snapshot's `goal` (task 4).
- [ ] **Unit (`.bkit/core/engine/commands/workflow/summary-findings.test.ts`, `.bkit/core/engine/commands/workflow/summary.test.ts`):** the summary labels (task 6).
- [ ] **Unit (`.bkit/core/engine/audits/workflows/workflow-shape.test.ts`):** the prompt, Step 11 and conversion wiring (tasks 7-9).
- [ ] **Integration (`.bkit/core/engine/commands/workflow/challenge.integration.test.ts`):** the merge through the real ledger check, real triage and real `steps finish` rows in a temporary git checkout, cleaned up after each test (tasks 3, 5).
- [ ] **Static (`.bkit/core/engine/tools/instructions.test.ts`, `cli-doc.test.ts`):** the shared clauses and the regenerated CLI reference match their sources (tasks 3, 5, 7).
- [ ] **Apply local migrations:** not applicable — no database and no install migration.
- [ ] **Run all tests:** `pnpm test` and the integration suite inside `pnpm bkit:gate:static-unit-integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Run `pnpm build`, then in a fresh scratch checkout with a plan and two challenge reports (one `**Goal:** out` `MEDIUM` finding, one `**Goal:** in` `HIGH` finding) run `node dist/cli.js challenge merge` with the run's flags; check that the plan gains one task, `docs/deferrals.jsonl` gains one `reason: "out-of-goal"` row, and the output prints `outOfGoal: 1`.
- [ ] **Step 2:** In the same checkout, record round 1 with `node dist/cli.js steps finish`, then merge a round-2 report with as many in-goal findings; check that the output prints `route: pause` and `trend: stuck`.
- [ ] **Step 3:** Run `node dist/cli.js ledgers triage` there and check that the `out-of-goal` row is listed `Exempt`.
