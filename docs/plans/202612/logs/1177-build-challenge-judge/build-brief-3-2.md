# Brief: group 3 — Reviewer prompts, Step 11 wiring, plan conversion and the rebuild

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
- Group 3: Reviewer prompts, Step 11 wiring, plan conversion and the rebuild — this group
  - TASK 7: Ask both challenge reviewers to mark each finding's goal — done
  - TASK 8: Wire the trend and the in-goal overflow locations into Step 11 and the Decision Pause — done
  - TASK 9: Carry the issue's goal sections into a converted plan — done
  - TASK 10: Rebuild the engine, regenerate the mirrors and the module register, and record the change — done
  - TASK 11: Restore the security reviewer's remaining OWASP Top 10 vector line — open

## The work

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Restore the security reviewer's remaining OWASP Top 10 vector line
  - **READ:** `.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Before You Save
  - **READ:** `.bkit/instructions.md`: the lines `pnpm instructions:show --file bkit-build-challenge-2.md` prints (or `grep` the `#### bkit-build-challenge-2` local entries)
  - **READ:** `docs/plans/202612/logs/1177-build-challenge-judge/build-plan-verify-3-2.md`: § Identified Gaps Log
  - **UPDATE:** `.bkit/core/prompts/bkit-build-challenge-2.md`: Process step 6 names the vector line "The rest of the OWASP Top 10." again, so the reviewer still checks cryptographic failures, security misconfiguration, insecure design and integrity and logging failures; under Q6 A, it cuts as many words as the line adds, from wording that narrows no vector and drops no field
  - **UPDATE:** `.bkit/instructions.md`: the `#### bkit-build-challenge-2` local entry for the restored line and for each reworded line, added by hand; then `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (report only), then `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the test below, beside `each challenge prompt's Output format task block parses with a Goal mark`
  - **UPDATE:** `.claude/agents/bkit-build-challenge-2.md`: re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`, run once
  - **UPDATE:** `.cursor/agents/bkit-build-challenge-2.md`: re-rendered by the same `upgrade` run
  - **UPDATE:** `.opencode/agents/bkit-build-challenge-2.md`: re-rendered by the same `upgrade` run
  - **UPDATE:** `.codex/agents/bkit-build-challenge-2.toml`: re-rendered by the same `upgrade` run
  - **UPDATE:** `.agents/plugins/bkit/agents/bkit-build-challenge-2.md`: re-rendered by the same `upgrade` run
  - **DEPENDS ON:** 7
  - **DONE WHEN:** step 6 of `.bkit/core/prompts/bkit-build-challenge-2.md` names "The rest of the OWASP Top 10.", `pnpm instructions:sync` leaves no diff on a second run, `.bkit/core/engine/tools/instructions.test.ts` and `.bkit/core/engine/tools/instructions-coverage.test.ts` pass, `pnpm bkit:text:ceiling check` passes with `scripts/gate/bkit-text-ceiling.json` unchanged (Q6 A), `node dist/cli.js check` reports no mirror drift, and the test below passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the security challenge prompt still checks the rest of the OWASP Top 10` fails on Process step 6 of `bkit-build-challenge-2.md` naming no "The rest of the OWASP Top 10." vector line

<!-- bkit:task 11 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Static checks on prompt and workflow wiring | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | `git grep -ln "bkit-build-challenge" -- '*.test.ts'` | `workflow-shape.test.ts` already asserts Step 11's wiring (`build challenge runs the size gate first`) | EXTEND | Add the three wiring tests there. |

### Architecture entries

#### [MODIFY] `.bkit/core/prompts/bkit-build-challenge-1.md` and `.bkit/core/prompts/bkit-build-challenge-2.md`

- **Existence Check:** both read in full this session.
- Step 7's field list gains `goal` with the same wording in both prompts: judge the finding against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`, and mark it `in` or `out`; a crash or data loss that can happen by accident is always `in`. `-2` adds a local line: a finding whose attacker the plan does not name is `unnamed-attacker`; the engine builds it at `HIGH` and above and defers it at `MEDIUM`.
- The Output format meta line gains `· **Goal:** {in|out}` in `-1` and `· **Goal:** {in|out|unnamed-attacker}` in `-2`.
- The two sentences both prompts carry word for word are clauses in `.bkit/instructions.md` § Clauses (`challenge-field-goal`, `challenge-goal-accident`), added before `pnpm instructions:sync`; the `unnamed-attacker` sentence is a local line, and it and any other new or reworded line the coverage check tracks get entries under `#### bkit-build-challenge-1` and `#### bkit-build-challenge-2`.
- Under Q6 A, each prompt cuts as many words as it adds, so the prompts folder's word total stays at `scripts/gate/bkit-text-ceiling.json`.
