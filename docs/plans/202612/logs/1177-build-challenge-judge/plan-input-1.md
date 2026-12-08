## Session Prompt — this run's, newer than everything below

/bkit-plan #1177 publish=false

## Issue description — oldest

This is the small part of [#883 — Validate findings and make review converge](https://github.com/cbartens/bkit/issues/883), split out on 6 December 2026 so it can land in v6.3 without waiting for #883's shared review format. The evidence is in [#883's comment of 5 December 2026](https://github.com/cbartens/bkit/issues/883), "scope drift from the build challenge step".

### Narrative

The build challenge step runs two reviewers against a finished build: `bkit-build-challenge-1` looks for bugs and `bkit-build-challenge-2` for security problems. `bkit challenge merge` already turns each `LOW` finding into a `docs/deferrals.jsonl` row with reason `low-severity` (`lowDeferrals` in `.bkit/core/engine/commands/workflow/challenge.ts`). Every other finding becomes a plan task, and only a finding marked `architectural` pauses for the owner. That is how the step grows builds past their issue.

**Where the problem really sits.** The reviewers already have the goal. `bkit-build.md` (Step 11, the challenge launch) gives both of them `docs/plans/{YYYYMM}/{FID}-plan.md`, and the plan carries `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`. What is missing is an instruction to use them. Neither prompt tells the reviewer to judge a finding against the goal. The only scope rule is "Write no task block for a finding that an existing plan task or test already covers". Nothing in the engine (`.bkit/core/engine/commands/workflow/challenge.ts`) or the workflow tells an in-goal finding apart from an out-of-goal one, so both become tasks.

**Measured, 27 October to 5 December 2026** (76 plans with challenge-added tasks):

- The challenge step added 399 tasks to 523 planned ones.
- In 47 of those plans it added more than a third of the plan.
- In the 48 plans with the largest growth, 61 of 333 added tasks defend against a threat the issue never named. 33 of those came from the security reviewer.
- 399 added tasks went in on 50 owner answers, so most added work never reached the owner.
- On [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143) the step took a 22-task plan to 64 tasks. The code that [#1169 — Cut hardening that only stops deliberate bypass](https://github.com/cbartens/bkit/issues/1169) now removes was built the same way.

**Outcome:** each challenge finding is judged against the plan's goal. A finding inside the goal is built as today. A finding outside the goal is written down for the owner, not built. When round 2's in-goal findings do not fall below round 1's, the run stops for the owner first.

### Success Criteria

1. Both challenge prompts tell the reviewer to judge each finding against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`, and to mark it in its task block as in goal or out of goal. A crash or data loss that can happen by accident always counts as in goal.
2. An out-of-goal finding never becomes a plan task. It is recorded, with its evidence, where the owner sees it (route: Open Questions, question 2). No finding is dropped.
3. After round 2, the engine compares the in-goal finding counts of round 1 and round 2 the way `loopTrend` (`.bkit/core/engine/commands/workflow/counters.ts`) judges fix loops. **If** the trend is `stuck` or `worse` → the run pauses for the owner before round 2's tasks are built. There is no fixed share-of-plan limit (owner, 6 December 2026).
4. A security finding whose attacker the plan does not name counts as in goal, and is built, only when it is `HIGH` or `CRITICAL`. At `MEDIUM` it is out of goal and takes criterion 2's route. (`LOW` findings are deferred already.)
5. The engine does the sorting, counting and the pause decision from the reports' marks. The orchestrator does not count by hand. Under the `Engine over agents` goal in `.agents/rules.md`, anything with one right answer belongs in a `bkit` command.

### Open Questions & Assumptions

The owner answered these one by one on 6 December 2026, before `/bkit-plan` starts. Each answer is also a dated comment.

1. **Pause rule.** Answered 6 December 2026: goal filter plus the engine's round trend, no fixed number (Success Criteria 3). The trend cannot judge round 1, which adds about two thirds of challenge tasks. After this lands, re-measure round-1 growth; add a size check only if it stays large.
2. **Where an out-of-goal finding goes.** Answered 6 December 2026: one `docs/deferrals.jsonl` row per finding plus a list in the build summary. The merge writes it the way `lowDeferrals` writes `LOW` findings today. The closed reason list in `.bkit/core/.bkit/jsonl.md` § Deferral Reason gains a value for it (for example `out-of-goal`). Planning names it and decides whether § Deferral Reason's four tests apply to it, as they do not to `low-severity`.
3. **A security finding whose attacker the plan does not name.** Answered 6 December 2026: built when `HIGH` or above, out of goal at `MEDIUM` (Success Criteria 4). In bkit's own repo the bkit-only `Threat model` rule already rates deliberate-bypass findings `LOW`, so this line mainly protects consumer apps, whose plans rarely name attackers.

**Assumptions:**

- The plan's `Out of Scope` holds the issue's non-goals, because plan generation and the no-plan conversion both read the issue. Planning checks this for both routes.
- The round limit `bkit.workflows.build.challenge.maxAttempts` stays at 2 (owner, 6 December 2026).

### Breaking Changes & Naming

- The challenge task block gains one field for the in-goal or out-of-goal mark. Changing what the reviewers hand to the engine and the workflow is a planning trigger, so this issue goes through `/bkit-plan`.
- The build summary gains a list of out-of-goal findings.
- `.bkit/core/.bkit/jsonl.md` § Deferral Reason gains one closed value.
- It adds a decision pause when the round trend is `stuck` or `worse`.
- Old challenge reports without the mark must still be read. Planning decides how.

### Out of Scope

- Part A of #883: the shared finding format across build, plan, design and audit, the confidence field, independent confirmation of findings, and the measured trial. Those stay on #883.
- The shipped security reviewer's "as an attacker would" wording. It stays (owner, 6 December 2026).
- The bkit-only `Threat model` rule. It already landed in `d437ec4c5`.
- Other review agents. Design review, plan review, scope check, deferred sweep and debug diagnosis all read the issue input file already. The build-step agents get the plan's goal sections through `bkit context brief` (`BRIEF_SECTIONS` in `.bkit/core/engine/commands/workflow/context.ts`). None of them turns findings into tasks the way the challenge step does, and the ones that propose work already have a scope route: plan review, scope check and plan update carry explicit scope rules, and debug diagnosis sends files that appear only in failure logs to `Out-of-Scope Recommendations` (`bkit-debug-failure-diagnose.md`). Holistic build verify ("integration gaps" sent to remediation) is a watch item: no drift has been measured there.

### References

- #883, comments of 5 December 2026 (evidence) and 6 December 2026 (owner decisions).
- `.bkit/core/prompts/bkit-build-challenge-1.md` and `.bkit/core/prompts/bkit-build-challenge-2.md`, step 7 (task blocks per finding).
- `.bkit/core/workflows/bkit-build.md`, Step 11 (challenge launch and merge).
- `.bkit/core/engine/commands/workflow/challenge.ts`.
- [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260): the manager's rule for a build that grows past its plan.
- [#1077 — Manage: v6.3 milestone](https://github.com/cbartens/bkit/issues/1077): run order, step 3. This must land before the #1169 build starts.

## Issue comment — posted 2026-12-06T03:43:05.000Z

**Owner decision, 6 December 2026 — question 1 (pause rule).**

No fixed share-of-plan number. The stop rule is:

- the goal filter (out-of-goal findings never become tasks), plus
- the engine's round trend on in-goal findings, the same closing / stuck / worse judgement `loopTrend` in `.bkit/core/engine/commands/workflow/counters.ts` already makes for fix loops. Round 2 pauses for the owner when the trend is `stuck` or `worse`.

Known limit, accepted: a trend needs two rounds, so round 1 (about two thirds of challenge-added tasks) is not checked for size. After #1177 lands, re-measure round-1 growth; a size check is added only if the evidence shows it is still needed.

Success Criteria 3 and Open Question 1 in the description are updated to match.

## Issue comment — posted 2026-12-06T03:44:59.000Z

**Owner decision, 6 December 2026 — question 2 (where out-of-goal findings go).**

One `docs/deferrals.jsonl` row per out-of-goal finding, plus a list in the build summary. There is a working model for this already: `bkit challenge merge` writes each `LOW` finding as a deferral row with reason `low-severity` (`lowDeferrals` in `.bkit/core/engine/commands/workflow/challenge.ts`), and the merge keeps `LOW` findings out of the task list. The out-of-goal route follows the same path with a new closed reason value.

**Correction to the description.** It said every finding, `LOW` included, becomes a task. `LOW` findings have been deferral rows, not tasks, since `33c7aae18`. The Narrative is fixed. The 27 October to 5 December counts were taken after that change, so they count only findings at `MEDIUM` and above and still stand.

The description also now records which other review agents were checked and why they are out of scope.

## Issue comment — posted 2026-12-06T03:48:10.000Z

**Owner decision, 6 December 2026 — question 3 (security finding with an attacker the plan never names).**

Built as an in-goal task when the reviewer rates it `HIGH` or `CRITICAL`. At `MEDIUM` it is out of goal: a deferral row plus the build summary list. `LOW` is deferred already.

Reason for the line: bkit's own repo and consumer repos differ. In bkit's repo the bkit-only `Threat model` rule already rates findings that need an agent to get around a guard on purpose as `LOW`. In a consumer app an unnamed attacker is often a real outside user, and app plans rarely name attackers, so a missing permission check must still be fixed. `HIGH` and above covers that kind of finding (auth bypass, data exposure, injection). `MEDIUM` is mostly extra hardening, which the owner can file from the list.

All three questions are answered, so this issue moves to Ready with `next:plan`.
