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
  - TASK 7: Ask both challenge reviewers to mark each finding's goal — open
  - TASK 8: Wire the trend and the in-goal overflow locations into Step 11 and the Decision Pause — open
  - TASK 9: Carry the issue's goal sections into a converted plan — open
  - TASK 10: Rebuild the engine, regenerate the mirrors and the module register, and record the change — open

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Ask both challenge reviewers to mark each finding's goal
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection
  - **READ:** `.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Before You Save
  - **READ:** `.bkit/instructions.md`: the lines `pnpm instructions:show --file bkit-build-challenge-1.md` and `--file bkit-build-challenge-2.md` print (or `grep` the `#### bkit-build-challenge-1` / `#### bkit-build-challenge-2` local entries and the `challenge-*` clauses)
  - **UPDATE:** `.bkit/instructions.md`: new clauses `challenge-field-goal` and `challenge-goal-accident` in § Clauses, each carried word for word by both prompts, added before any sync; the `unnamed-attacker` sentence goes in the `#### bkit-build-challenge-2` local entry, not § Clauses, because a clause needs at least two carrying prompts (`SHARED_MIN.prompt` in `.bkit/core/engine/tools/instructions.ts`); every other new or reworded prompt line the coverage check tracks gets its local entry by hand; then `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (report only), then `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-challenge-1.md`: step 7's field list gains `goal` (`in` or `out`), judged against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`, with an accidental crash or data loss always `in`, worded exactly as in `-2`; the Output format meta line gains `· **Goal:** {in|out}`; under Q6 A, it cuts as many words as it adds
  - **UPDATE:** `.bkit/core/prompts/bkit-build-challenge-2.md`: the same two sentences, plus a local line for `unnamed-attacker`, a finding whose attacker the plan does not name (built at `HIGH` and above, deferred at `MEDIUM`); the meta line gains `· **Goal:** {in|out|unnamed-attacker}`; under Q6 A, it cuts as many words as it adds
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the test below; it fills each prompt's Output format template before parsing: `{N}` → `1`, each `{a|b|…}` choice placeholder → its last option (so `Severity` → `LOW`, `Fixable` → `false`, `Goal` → `out` in `-1` and `unnamed-attacker` in `-2`), `{file}:{line}` → a file the test writes and line `1`, and every other `{…}` → fixed text; it then asserts the parsed finding's `goal` equals that last `Goal` option
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the `bkit-build-challenge-1` row names the `Goal` field
  - **DEPENDS ON:** 2
  - **DONE WHEN:** each prompt's Output format task block, filled as above, parses through `parseFindings` with a `goal`, `pnpm instructions:sync` leaves no diff on a second run, `.bkit/core/engine/tools/instructions.test.ts` and `.bkit/core/engine/tools/instructions-coverage.test.ts` pass, `pnpm bkit:text:ceiling check` passes with `scripts/gate/bkit-text-ceiling.json` unchanged (Q6 A), and the test below passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `each challenge prompt's Output format task block parses with a Goal mark` fails on the filled example finding carrying no `goal`

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Wire the trend and the in-goal overflow locations into Step 11 and the Decision Pause
  - **READ:** `.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Before You Save
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Step 11 sub-step 5 names the out-of-goal deferral route and holds `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`; the Decision Pause for `PAUSE_QUESTION` = `CHALLENGE` takes overflow items from `CHALLENGE_OVERFLOW_LOCATIONS`, and when `CHALLENGE_TREND` is `stuck` or `worse` writes one item per task of `CHALLENGE_TASKS` naming the counts, where `Fix now` with no direction keeps the task as written
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the resume path's "Open decision" step 3 (`bkit-build.md:61-65`), which re-runs Step 11 sub-steps 2 and 5, holds `CHALLENGE_TREND`, `CHALLENGE_IN_GOAL_COUNTS` and `CHALLENGE_OVERFLOW_LOCATIONS` beside `CHALLENGE_TASKS` before the `questions` = 0 rewrite (`:67-70`) writes items
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: under Q6 A, cuts as many words as task 8's lines add, so the workflows folder's word total stays at `scripts/gate/bkit-text-ceiling.json`
  - **READ:** `.bkit/instructions.md`: the lines `pnpm instructions:show --file bkit-build.md` prints (or `grep` the `#### bkit-build` local entries)
  - **UPDATE:** `.bkit/instructions.md`: the `#### bkit-build` local entries for every new and reworded line, added by hand (including the line beside the overflow rule the entries copy); then `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (report only), then `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the two tests below, beside `build challenge runs the size gate first`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the Step 11 row names the goal mark, the out-of-goal rows, the trend pause and the in-goal overflow items
  - **DEPENDS ON:** 3, 5
  - **DONE WHEN:** Step 11 and the resume path hold the three values, the Decision Pause reads them, `.bkit/core/engine/tools/instructions-coverage.test.ts` passes, `pnpm bkit:text:ceiling check` passes with `scripts/gate/bkit-text-ceiling.json` unchanged (Q6 A), and both tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build challenge holds the merge's trend and overflow locations for the Decision Pause` fails on Step 11 holding no `CHALLENGE_TREND` or `CHALLENGE_OVERFLOW_LOCATIONS`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the challenge Decision Pause asks about each task on a stuck or worse trend` fails on the Decision Pause for `PAUSE_QUESTION` = `CHALLENGE` having no rule that writes one item per `CHALLENGE_TASKS` task naming `CHALLENGE_IN_GOAL_COUNTS` when `CHALLENGE_TREND` is `stuck` or `worse`

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Carry the issue's goal sections into a converted plan
  - **READ:** `.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Before You Save
  - **READ:** `.bkit/instructions.md`: the lines `pnpm instructions:show --file bkit-build-plan-convert.md` prints (or `grep` the `#### bkit-build-plan-convert` local entries)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-convert.md`: Process step 3 creates `## Narrative`, `## Success Criteria` and `## Out of Scope`, copied word for word from the inputs when they carry them (Q4 A); under Q6 A, it cuts as many words as it adds
  - **UPDATE:** `.bkit/instructions.md`: the `#### bkit-build-plan-convert` local entries for the reworded step 3 line (the `**Else** →` line the entries copy) and any new line, added by hand; then `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (report only), then `pnpm instructions:sync`
  - **UPDATE:** `BRIEF_SECTIONS` in `.bkit/core/engine/commands/workflow/context.ts`: exported, value unchanged, so the test imports the list
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the test below, importing `BRIEF_SECTIONS`
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the `bkit-build-plan-convert` row names the goal sections it creates
  - **DONE WHEN:** `BRIEF_SECTIONS` is exported from `context.ts`, the conversion prompt's step 3 names every section in it, `.bkit/core/engine/tools/instructions-coverage.test.ts` passes, `pnpm bkit:text:ceiling check` passes with `scripts/gate/bkit-text-ceiling.json` unchanged (Q6 A), and the test below passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan conversion creates every goal section the challenge reviewers judge against` fails on step 3 naming only `## Context & Goals`

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Rebuild the engine, regenerate the mirrors and the module register, and record the change
  - **READ:** `docs/architecture.md`: § File placement
  - **READ:** `docs/knowledge.jsonl`: row `bkit-generate-graph-refresh-reads-index-not-worktree` (why the register is rebuilt from the working tree here)
  - **UPDATE:** `dist/cli.js`: rebuilt with `pnpm build`; the step's own commit carries `dist/`, because a build step runs no `git add`. Each earlier code step's `pnpm bkit:generate` already rebuilt `dist/`, ran `cli:sync` and `instructions:sync` and re-rendered the mirrors, so this task's own additions are the register, the `CHANGELOG.md` entry and the final checks
  - **UPDATE:** `.claude/agents/bkit-build-challenge-1.md`: re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`, run once, with the `bkit-build-challenge-2`, `bkit-build-plan-convert` and `commands/bkit-build.md` mirrors beside it
  - **UPDATE:** `.cursor/agents/bkit-build-challenge-1.md`: re-rendered by the same `upgrade` run, with the same sibling mirrors
  - **UPDATE:** `.opencode/agents/bkit-build-challenge-1.md`: re-rendered by the same `upgrade` run, with the same sibling mirrors
  - **UPDATE:** `.codex/agents/bkit-build-challenge-1.toml`: re-rendered by the same `upgrade` run, with the same sibling mirrors
  - **UPDATE:** `.agents/plugins/bkit/agents/bkit-build-challenge-1.md`: re-rendered by the same `upgrade` run, with the same sibling mirrors
  - **UPDATE:** `.bkit/jsonl.md`: re-rendered by the same `upgrade` run, with `.bkit/workflows.md`, `.bkit/prompts.md` and `.bkit/cli.md`
  - **UPDATE:** `docs/templates/bkit-audit-deferrals.md`: re-rendered by the same `upgrade` run
  - **UPDATE:** `docs/capabilities.md`: `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`, which read the working tree, then `pnpm bkit:graph:check`; `pnpm bkit:graph:refresh` is not used, because it builds from the git index, which a build step cannot stage, and would write a stale register
  - **UPDATE:** `CHANGELOG.md`: `## [Unreleased]` → `### Changed` gains one entry for the goal mark, the out-of-goal deferral route and the round-trend pause
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6, 7, 8, 9
  - **DONE WHEN:** `dist/cli.js` holds `findingGoal`, `node dist/cli.js help` exits 0 (no import cycle from the new `challenge.ts` → `run-facts.ts` edge), `bkit check` reports no mirror drift, `pnpm bkit:graph:check` passes, and `CHANGELOG.md` `## [Unreleased]` names the change
  - **TEST FIRST:** n/a — rebuild, mirror regeneration, module register and changelog only; no behaviour change

<!-- bkit:task 10 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Add the `out-of-goal` deferral reason and keep such rows `Exempt` in triage — `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/workflow/ledgers.ts`, `.bkit/core/engine/ledgers/telemetry.test.ts`, `.bkit/core/engine/commands/workflow/ledgers.test.ts`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/docs/templates/bkit-audit-deferrals.md`
- TASK 2 (group 1, done): Read each finding's `**Goal:**` mark and resolve it with `findingGoal` — `.bkit/core/engine/commands/workflow/challenge.ts`, `.bkit/core/engine/commands/workflow/challenge.test.ts`, `.bkit/core/engine/commands/workflow/steps.test.ts`
- TASK 3 (group 1, done): Route out-of-goal findings to deferral rows in `bkit challenge merge` — `.bkit/core/engine/commands/workflow/challenge.integration.test.ts`, `.bkit/core/engine/commands/workflow/challenge.ts`, `.bkit/core/engine/commands/workflow/challenge.test.ts`, `docs/testing.md`, `.bkit/core/.bkit/cli.md`
- TASK 4 (group 2, done): Store each finding's resolved goal in the `challengeFindings` snapshot — `.bkit/core/engine/commands/workflow/steps.ts`, `.bkit/core/engine/commands/workflow/steps.test.ts`, `.bkit/core/.bkit/workflows.md`
- TASK 5 (group 2, done): Pause the challenge loop when the in-goal count does not fall between rounds — `.bkit/core/engine/commands/workflow/counters.ts`, `.bkit/core/engine/commands/workflow/challenge.ts`, `.bkit/core/engine/commands/workflow/summary-findings.ts`, `.bkit/core/engine/commands/workflow/challenge.test.ts`, `.bkit/core/engine/commands/workflow/challenge.integration.test.ts`, `docs/testing.md`, `.bkit/core/.bkit/cli.md`
- TASK 6 (group 2, done): Report out-of-goal findings as deferred in the build summary — `.bkit/core/engine/commands/workflow/summary-findings.ts`, `.bkit/core/engine/commands/workflow/summary.ts`, `.bkit/core/engine/commands/workflow/summary-findings.test.ts`, `.bkit/core/engine/commands/workflow/summary.test.ts`, `.bkit/core/.bkit/workflows.md`

Reuse Inventory rows left out: 5; Architecture entries left out: 4 — read them in docs/plans/202612/1177-build-challenge-judge-plan.md § Reuse Inventory and § Architecture & Component Changes.
