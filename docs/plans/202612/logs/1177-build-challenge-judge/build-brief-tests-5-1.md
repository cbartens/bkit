# Brief: group 5 — Challenge round 2 findings (tests)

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
- Group 2: The goal snapshot, the round-trend pause and the build summary — done
  - TASK 4: Store each finding's resolved goal in the `challengeFindings` snapshot — done
  - TASK 5: Pause the challenge loop when the in-goal count does not fall between rounds — done
  - TASK 6: Report out-of-goal findings as deferred in the build summary — done
- Group 3: Reviewer prompts, Step 11 wiring, plan conversion and the rebuild — done
  - TASK 7: Ask both challenge reviewers to mark each finding's goal — done
  - TASK 8: Wire the trend and the in-goal overflow locations into Step 11 and the Decision Pause — done
  - TASK 9: Carry the issue's goal sections into a converted plan — done
  - TASK 10: Rebuild the engine, regenerate the mirrors and the module register, and record the change — done
  - TASK 11: Restore the security reviewer's remaining OWASP Top 10 vector line — done
- Group 4: Challenge round 1 findings — done
  - TASK 12: Round 1 sized small runs only challenge-2; round 2 sized large runs both reviewers, so the in-goal count jumps and `roundTrend` reads `worse` and pauses the run for the owner although no finding regressed — done
  - TASK 13: On an unattended run, a fixable HIGH or CRITICAL security finding (say an IDOR) that round 1 built and round 2 still reports trips the new stuck-trend pause, the orchestrator recommends Accept to end the loop, `decisions apply --by=headless` records `Accept (assumed)`, and ship merges the hole unfixed with only a `needs-decision` deferral; before this diff the engine routed every fixable finding to `fix`. — done
  - TASK 14: A MEDIUM security finding marked `unnamed-attacker` (say a missing rate limit or CSRF token on a consumer's login route) merges unfixed, and its exploit scenario, file and line are committed in `docs/deferrals.jsonl` and in the build summary, so anyone reading the repo is told where the unfixed hole is. — accepted by owner — done
  - TASK 15: The security reviewer no longer lists missing schema validation, so a consumer endpoint that accepts an unvalidated request body (mass assignment, an unchecked enum or id reaching a query) ships without a finding, because the reviewer works through the listed vectors. — done
- Group 5: Challenge round 2 findings — this group
  - TASK 16: A reviewer quotes the goal token in a finding's TEST FIRST or DONE WHEN text, and `challenge merge` either refuses the whole report (exit 22) or lets the prose override the meta line's goal mark, so a MEDIUM in-goal finding is deferred instead of built — open
  - TASK 17: A build-challenge out-of-goal deferral gets a routine same-key update from plan-update, plan-apply-review or a utility deferral update, and `ledgers triage` at ship then judges it, writes an `unjustified` row and sends the out-of-goal finding back as unfinished work — open

## The work

<!-- bkit:task 16 start -->
- [ ] **TASK 16:** A reviewer quotes the goal token in a finding's TEST FIRST or DONE WHEN text, and `challenge merge` either refuses the whole report (exit 22) or lets the prose override the meta line's goal mark, so a MEDIUM in-goal finding is deferred instead of built
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/challenge.ts:115` · **Round:** 2
  - **DONE WHEN:** `parseFindings` reads the severity, class, fixable, location, round and goal fields only from the block's meta line (the line after the TASK title), so a field token quoted anywhere in the DONE WHEN or TEST FIRST text never sets or overrides a field and never triggers the "other than in|out|unnamed-attacker" refusal. Today `metaFields` scans every line of `block.text` (markers, DONE WHEN and TEST FIRST included, per `plan-blocks.ts:98`) and the last hit wins, and the diff adds `Goal` to `META` at `challenge.ts:112`. Round 1 of this run shows the trigger is an honest one: its TASK 2 TEST FIRST (commit f58f93c33, line 28) quoted the bold Goal token twice in backticks. Parsed by this diff's code, that block yields a goal value of "in" with a trailing backtick and ")." attached, and the merge refuses the report.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `a goal token quoted in backticks in a finding's TEST FIRST text does not refuse the report` fails on the merge exiting 22 with "other than in|out|unnamed-attacker" (fixture: one MEDIUM `finding()` with `goal: "in"` and a `tests` entry ending in the bold Goal token followed by out, wrapped in backticks; expect exit 0 and one appended task)
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `a goal token in a finding's TEST FIRST prose does not override the meta line's mark` fails on the finding being written as an out-of-goal deferral row instead of an appended plan task (fixture: one MEDIUM `finding()` with `goal: "in"` and a `tests` entry containing the bold Goal token followed by out, with no backticks; expect one appended task and no out-of-goal deferral row)
<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->
- [ ] **TASK 17:** A build-challenge out-of-goal deferral gets a routine same-key update from plan-update, plan-apply-review or a utility deferral update, and `ledgers triage` at ship then judges it, writes an `unjustified` row and sends the out-of-goal finding back as unfinished work
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:2988` · **Round:** 2
  - **DONE WHEN:** the out-of-goal exemption in `triageDeferrals` keys on something every same-key update carries, such as the challenge key shape built by `outOfGoalDeferralKey` (or the writer of the key's first row), not on `by.step` of the latest row. Per `.bkit/jsonl.md` § Who Wrote It, `by` names the writer of each row, and `featureDeferrals` keeps only the latest row per key, so today the exemption holds only until another step appends a non-closing row for that key. `docs/deferrals.jsonl` already has 8 non-closing same-key updates by a different step, 3 of them on build-challenge rows (the `1102-`, `1006-` and `1052-` challenge-low keys, later written by `utility:bkit-utility-update-deferrals`, `plan-apply-review` and `plan-update`). After the fix, a challenge out-of-goal row stays Exempt after such an update, and a hand-written out-of-goal row under another key is still judged (plan Q2 A).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `triage keeps an out-of-goal row exempt after a same-key update by another step` fails on the row landing in the `Lazy` bucket and an `unjustified` row being appended (fixture: `triageRepo` with `deferral({ key: "701-challenge-out-of-goal-challenge", reason: "out-of-goal", by: { workflow: "build", step: "build-challenge" } })`, then the same key with `ts: 1793000000002`, `by: { workflow: "utility", step: "bkit-utility-update-deferrals" }` and a new `remediation`, all four tests holding; expect the bucket `Exempt`, no test results and `written` 0)
<!-- bkit:task 17 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Deferral triage keeps an `out-of-goal` row `Exempt` only when `build-challenge` wrote it, and judges a hand-written one from another step by the four tests | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 1 |
| The merge reads each finding's `**Goal:**` mark | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 2 |
| The merge refuses a `**Goal:**` value outside the closed set (exit 22) | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 2 |
| `unnamed-attacker` resolves in goal at `HIGH` and out of goal at `MEDIUM` | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 2 |
| A `HIGH` or `CRITICAL` finding stays in goal whatever its mark | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 2 |
| A finding with no mark reads as in goal | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 2 |
| Two reports at one location keep `in` over `out` | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 2 |
| An out-of-goal `MEDIUM` finding becomes an `out-of-goal` deferral row, not a task | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 3 |
| A `MEDIUM` `unnamed-attacker` finding is deferred and a `HIGH` one becomes a task | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 3 |
| A `LOW` finding marked `out` or `unnamed-attacker` becomes a `low-severity` row, not an `out-of-goal` one | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 3 |
| An out-of-goal finding at an open task's location and severity reports the task again and writes no deferral row | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 3 |
| A re-run leaves exactly one `out-of-goal` row per finding | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 3 |
| Reports with no marks merge as in goal and print `unmarked` | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 3 |
| An overflow merge writes the deferral rows and prints only in-goal `overflowLocations` | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 3 |
| A round whose findings are all out of goal routes `none` | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 3 |
| Round 2 with an equal in-goal count routes `pause`, `trend: stuck` | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 5 |
| Round 2 with a higher in-goal count routes `pause`, `trend: worse` | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 5 |
| Round 2 with a lower in-goal count routes `fix`, `trend: closing` | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 5 |
| Round 2 with no round-1 snapshot prints `trend: unknown` and routes as before | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 5 |
| The trend drops accepted locations from both rounds' counts | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 5 |
| Round 1 prints `trend: first-round` and never pauses on it | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 5 |
| Round 3 compares its in-goal count with the first recorded round, not with round 2 | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 5 |
| A re-run of the round-2 merge on the same reports prints the same route and trend | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 5 |
| A round-2 overflow merge prints `trend` and `inGoalCounts` | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 5 |
| round 2 with a reviewer round 1 did not run reads trend unknown | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 12 |
| a MEDIUM unnamed-attacker finding never merges deferred with route none and no owner decision | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 14 |
| a goal token quoted in backticks in a finding's TEST FIRST text does not refuse the report | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 16 |
| a goal token in a finding's TEST FIRST prose does not override the meta line's mark | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 16 |
| triage keeps an out-of-goal row exempt after a same-key update by another step | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 17 |
