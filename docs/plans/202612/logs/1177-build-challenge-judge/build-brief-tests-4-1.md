# Brief: group 4 — Challenge round 1 findings (tests)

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
- Group 4: Challenge round 1 findings — this group
  - TASK 12: Round 1 sized small runs only challenge-2; round 2 sized large runs both reviewers, so the in-goal count jumps and `roundTrend` reads `worse` and pauses the run for the owner although no finding regressed — open
  - TASK 13: On an unattended run, a fixable HIGH or CRITICAL security finding (say an IDOR) that round 1 built and round 2 still reports trips the new stuck-trend pause, the orchestrator recommends Accept to end the loop, `decisions apply --by=headless` records `Accept (assumed)`, and ship merges the hole unfixed with only a `needs-decision` deferral; before this diff the engine routed every fixable finding to `fix`. — open
  - TASK 14: A MEDIUM security finding marked `unnamed-attacker` (say a missing rate limit or CSRF token on a consumer's login route) merges unfixed, and its exploit scenario, file and line are committed in `docs/deferrals.jsonl` and in the build summary, so anyone reading the repo is told where the unfixed hole is. — accepted by owner — done
  - TASK 15: The security reviewer no longer lists missing schema validation, so a consumer endpoint that accepts an unvalidated request body (mass assignment, an unchecked enum or id reaching a query) ships without a finding, because the reviewer works through the listed vectors. — open

## The work

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** Round 1 sized small runs only challenge-2; round 2 sized large runs both reviewers, so the in-goal count jumps and `roundTrend` reads `worse` and pauses the run for the owner although no finding regressed
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/challenge.ts:536` · **Round:** 1
  - **DONE WHEN:** `roundTrend` compares only rounds with the same reviewer set: when the first-round `step-done` row's `artifacts` differ from this merge's `--report` paths it returns `unknown` and logs why (or it counts only the reports both rounds share), so a reviewer-set change never routes `pause`, per decision `912-loop-trend-compares-same-scope-rounds`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `round 2 with a reviewer round 1 did not run reads trend unknown` fails on the merge printing `trend: worse` and `route: pause` (fixture: a `workflow-started` build row, a round-1 `step-done` `build-challenge` row with `artifacts: [build-challenge-2.md]` and a one-entry in-goal `challengeFindings` snapshot; the round-2 merge passes `--report` for both build-challenge-1.md and build-challenge-2.md, each with one in-goal HIGH finding at a distinct location).

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** On an unattended run, a fixable HIGH or CRITICAL security finding (say an IDOR) that round 1 built and round 2 still reports trips the new stuck-trend pause, the orchestrator recommends Accept to end the loop, `decisions apply --by=headless` records `Accept (assumed)`, and ship merges the hole unfixed with only a `needs-decision` deferral; before this diff the engine routed every fixable finding to `fix`.
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:218` · **Round:** 1
  - **DONE WHEN:** the trend-pause rule in the Decision Pause `CHALLENGE` items (`.bkit/core/workflows/bkit-build.md:218`, with the option line at :222) writes `Recommended: B) Fix now` for every task whose block's severity is `CRITICAL` or `HIGH`, leaving `Accept` for those tasks only to an owner's answer. A headless trend pause therefore spends the remaining `bkit.workflows.build.challenge` rounds on them instead of writing `Accept (assumed)`, and the round limit (`CHALLENGE_MAX`) still bounds the loop. The `.bkit/instructions.md` entry matches, `scripts/gate/bkit-text-ceiling.json` is unchanged (the words are cut elsewhere, as Q6 A requires), and the mirrors are re-rendered with no `bkit check` drift. The plan's assumption at `docs/plans/202612/1177-build-challenge-judge-plan.md:257` covers only "stop growing at round 2" and does not weigh this security effect; `docs/security.md` has no rule that allows an always-in-goal security finding to merge on an assumed answer.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a challenge trend pause recommends Fix now for every CRITICAL or HIGH task` fails on the `CHALLENGE` items block (lines 216-222) giving trend items only "a recommendation per finding", with no rule naming `CRITICAL` or `HIGH`, so the recommendation for an always-in-goal finding is left to the orchestrator's judgement.

<!-- bkit:task 13 end -->

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** The security reviewer no longer lists missing schema validation, so a consumer endpoint that accepts an unvalidated request body (mass assignment, an unchecked enum or id reaching a query) ships without a finding, because the reviewer works through the listed vectors.
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-challenge-2.md:71` · **Round:** 1
  - **DONE WHEN:** step 6's Input validation line in `.bkit/core/prompts/bkit-build-challenge-2.md` names missing schema validation again, its copy in `.bkit/instructions.md` (line 11512) matches. Two more cuts in the same file are restored under this task, unless the fix log judges one unchanged in meaning and says so (manager, 2026-12-07): (a) the Findings Log placeholder says "a Bash heredoc `>>`" again where it now says "append with Bash `echo >>`"; (b) the `class: mechanical` line's hardcoded-secret example says "to move into an env var" again, and `.bkit/core/.bkit/authoring.md:149`, which quotes that line word for word, matches it. The words for all three come from `.bkit/core/prompts/bkit-build-challenge-2.md` itself, the prompts word total in `scripts/gate/bkit-text-ceiling.json` is unchanged (the words are cut from wording that drops no vector, as Q6 A requires), `pnpm bkit:text:ceiling check` and `instructions-coverage.test.ts` pass, and the mirrors are re-rendered with no `bkit check` drift. `docs/security.md` § Input validation (line 59) makes validating every input before use the project's rule, which the reviewer's list no longer asks about.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the security challenge prompt still checks missing schema validation` fails on step 6's Input validation line (line 71) naming no "missing schema validation".

<!-- bkit:task 15 end -->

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
| Each challenge prompt's Output format task block parses with a `**Goal:**` mark | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| Step 11 holds the merge's `trend`, `inGoalCounts` and `overflowLocations` for the Decision Pause | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |
| The Decision Pause writes one item per challenge task naming the in-goal counts on a `stuck` or `worse` trend | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |
| Plan conversion creates every goal section the challenge reviewers judge against | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 9 |
| The security challenge prompt still checks the rest of the OWASP Top 10 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 11 |
| round 2 with a reviewer round 1 did not run reads trend unknown | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 12 |
| a challenge trend pause recommends Fix now for every CRITICAL or HIGH task | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 13 |
| a MEDIUM unnamed-attacker finding never merges deferred with route none and no owner decision | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 14 |
| the security challenge prompt still checks missing schema validation | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 15 |
