Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 6 deferral(s) from this run remain open

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1177-build-challenge-judge/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1177-build-challenge-judge/plan-v1-draft.md`, `docs/plans/202612/logs/1177-build-challenge-judge/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1177-build-challenge-judge/related-deferrals.md`, `docs/plans/202612/logs/1177-build-challenge-judge/related-failures.md`, `docs/plans/202612/logs/1177-build-challenge-judge/plan-related-issues.md` |
| plan-review | CONCERNS | 12 | 1 | `docs/plans/202612/logs/1177-build-challenge-judge/plan-review-1.md`, `docs/plans/202612/logs/1177-build-challenge-judge/plan-review-2.md`, `docs/plans/202612/logs/1177-build-challenge-judge/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1177-build-challenge-judge/plan-v2-reviewed.md`, `docs/plans/202612/logs/1177-build-challenge-judge/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1177-build-challenge-judge/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1177-build-challenge-judge/plan-v1-draft.md`, `docs/plans/202612/logs/1177-build-challenge-judge/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1177-build-challenge-judge/related-deferrals.md`, `docs/plans/202612/logs/1177-build-challenge-judge/related-failures.md`, `docs/plans/202612/logs/1177-build-challenge-judge/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1177-build-challenge-judge/plan-review-1.md`, `docs/plans/202612/logs/1177-build-challenge-judge/plan-review-2.md`, `docs/plans/202612/logs/1177-build-challenge-judge/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1177-build-challenge-judge/plan-v2-reviewed.md`, `docs/plans/202612/logs/1177-build-challenge-judge/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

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
3. Round 2: the reviewers report 3 in-goal `MEDIUM` findings at new locations → the merge appends 3 tasks and prints `route: pause`, `trend: worse`, `inGoalCounts: 2->3`.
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
| An out-of-goal finding at the location and severity of an open plan task | The open task wins: it is reported again, as today, and no deferral row is written, because the task is already planned work |
| The run's `status.jsonl` is missing | `trend: unknown`; the route is decided as today |
| A round-1 snapshot entry written before this change carries no `goal` | Read as `findingGoal({severity})`, which is in goal, in both the trend and the summary |
| A round-2 merge overflows | It still prints `trend` and `inGoalCounts`, so the Decision Pause can name the counts |
| A deferral triage meets an `out-of-goal` row written by `build-challenge` | The row stays `Exempt`; the four tests never apply (Q2) |
| A deferral triage meets a hand-written `out-of-goal` row from another step | The four tests still judge it, as the `low-severity` branch judges a row that is not `LOW` |
| An extra round granted by the owner (round 3) | The trend compares the first recorded round with round 3 |
| A plan created by the no-plan conversion | It carries `## Narrative`, `## Success Criteria` and `## Out of Scope` from the issue when the issue has them (Q4) |

## Open Questions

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
  - Recommended: A) — the goal judgement already happened at the merge and the owner sees every row in the build summary; re-adjudicating it by file overlap reverses Success Criteria 2. In the engine this is the triage branch in `.bkit/core/engine/commands/workflow/ledgers.ts` that keeps `low-severity` rows `Exempt`, extended to `out-of-goal` rows whose `by.step` is `build-challenge`, so a hand-written row with that reason is still judged.
  - Default if unanswered: the plan assumes A.
- **Q3 — Whether a critical finding can be out of goal:** A reviewer could mark a `CRITICAL` finding out of goal. A `CRITICAL` finding already makes the review verdict `FAIL`, and an unbuilt one keeps the build summary at `FAIL`. Option A sits against the wording of Success Criteria 2 ("An out-of-goal finding never becomes a plan task"): under A, a critical finding the reviewer marked out still becomes a task. The plan reads that criterion as the engine's resolved goal deciding, not the reviewer's mark. → The owner, at Gate 1.
  - A) The engine treats every `CRITICAL` finding as in goal, whatever its mark — a known critical defect is never shipped unfixed, at the cost of building the rare critical finding that truly lies outside the issue.
  - B) Honour the mark at every severity — the goal filter is complete, but a critical defect can ship as a deferral row and the summary stays `FAIL`.
  - Recommended: A) — it turns Success Criteria 1's "a crash or data loss by accident always counts as in goal" into an engine check for the worst class, under `Checks over instructions`; `CRITICAL` findings are rare, so the cost is small.
  - Default if unanswered: the plan assumes A.
- **Q4 — How plans made for a build started without a plan get the goal sections:** The reviewers can only judge a finding against the goal if the plan spells the goal out. A plan written through the planning workflow copies the issue's story, its success criteria and its non-goals. A plan made on the fly, when a build starts with no plan, holds only a 1-3 line summary of the goal, so on that route the reviewers have almost nothing to judge against. In bkit terms: on the `/bkit-plan` route the plan writer writes `Narrative`, `Success Criteria` and `Out of Scope`; on the conversion route `@bkit-build-plan-convert` writes only `Context & Goals`. → The owner, at Gate 1.
  - A) The plan made on the fly copies the issue's story, success criteria and non-goals word for word, when the issue has them — the goal has one home, and the build agents' brief, which already lists those three sections (`BRIEF_SECTIONS` in `.bkit/core/engine/commands/workflow/context.ts`), then finds them too.
  - B) The challenge step also hands the reviewers the build's input file — no change to the plan maker, but the goal then lives in two places and each reviewer reads more.
  - C) Leave plans made on the fly as they are — no change, but on that route the reviewers judge against 1-3 lines of goal only.
  - Recommended: A) — it closes the gap where it starts, keeps the plan the one home for the goal, and costs a few lines per plan made on the fly.
  - Default if unanswered: the plan assumes A.
- **Q5 — What an overflow merge writes:** When one merge would add more tasks than four full groups, it writes nothing and pauses. Today that also skips the round's `LOW` deferral rows, so those findings are never recorded. Out-of-goal rows must not be lost the same way. → The owner, at Gate 1.
  - A) Write both kinds of deferral rows (`LOW` and out-of-goal) before the overflow pause, and list only the in-goal locations for the pause — one code path, and no finding of either kind is dropped.
  - B) Write only the out-of-goal rows before the pause and leave `LOW` as today — the change stays narrower, but the existing `LOW` gap stays, and the code splits one write into two paths.
  - Recommended: A) — the deferral write is one step in `challengeCommand`'s `merge` verb; moving it ahead of the overflow return fixes both kinds at once. Note that A also changes how `LOW` findings are handled on an overflow, which the issue did not ask for; weigh that against `Scope discipline` before choosing it.
  - Default if unanswered: the plan assumes A.
- **Q6 — How the build stays under the word limit on prompts and workflows:** bkit keeps a recorded word total for all its prompts and for all its workflows, and a test fails when either total changes. Tasks 7, 8 and 9 add sentences to the two reviewer prompts, the plan-conversion prompt and the build workflow, so the build would end with that test failing. Only the owner can raise the recorded totals, at a terminal; a build step cannot. In bkit terms: `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` compares the word totals of `.bkit/core/prompts/*.md` and `.bkit/core/workflows/*.md` with `scripts/gate/bkit-text-ceiling.json`, and `pnpm bkit:text:ceiling raise` refuses without a terminal. → The owner, at Gate 1.
  - A) Each of tasks 7, 8 and 9 keeps its folder's word total unchanged by cutting as many words as it adds, in the files it edits (filler, or wording the new lines make redundant) — the build runs unattended and the record does not grow, at the cost of small rewordings in those files beyond the new lines.
  - B) Before Group 3 starts, the owner raises both recorded totals at a terminal by the growth the plan states — no unrelated rewording, but the run stops for the owner and every later reader pays for the added words.
  - Recommended: A) — it serves `Runs finish unattended` and `Fewer tokens`, the repository's knowledge row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps` names it as the route that works inside a build step, and open deferral `1151-rules-say-workflow-challenge-low-scripts-gate-bkit-text-ceiling-json-3` records a raise made on an assumed answer.
  - Default if unanswered: the plan assumes A.

**Assumptions:**

- **Assumption:** The round limit `bkit.workflows.build.challenge.maxAttempts` stays at 2 (owner, 6 December 2026); with an owner-granted extra round the trend compares the first recorded round with the current one, as `loopProgress` compares first and last → if it should compare the two latest rounds instead, a third round is judged against the wrong baseline.
- **Assumption:** A round's in-goal count is its in-goal `CRITICAL` / `HIGH` / `MEDIUM` findings after the location dedupe, minus locations the owner accepted at any pause so far, for both rounds alike → if accepted findings should count, a round-1 finding the owner accepted would make round 2 look better than it is.
- **Assumption:** The trend reads round 1's findings from the `challengeFindings` snapshot `bkit steps finish` stores on the round's `build-challenge` row, and passes `codeChanged` as unknown to `loopTrend`, so a lower count reads `closing` → if a run can reach round 2 without code changing, a lower count would still read as progress.
- **Assumption:** A missing `status.jsonl`, or a missing or unreadable round-1 snapshot, gives `trend: unknown`, and the merge routes as today → a run resumed across the upgrade may skip the trend pause once.
- **Assumption:** A snapshot entry with no `goal` (written before this change) reads as `findingGoal({severity})`, which is in goal, in both the trend and the summary → if it read as out of goal, round 1 would count 0 and round 2 would pause by mistake.
- **Assumption:** An out-of-goal finding at the location and severity of an open plan task reports that task again and writes no deferral row → if the mark should win, an open task and a deferral row would describe the same finding.
- **Assumption (Q6 A):** The words cut to stay under the recorded totals come only from the files each task edits, and no cut changes what an instruction tells an agent to do → if a cut drops a load-bearing sentence, an agent loses an instruction it relied on.
- **Assumption:** On a trend pause the Decision Pause keeps its existing per-finding recommendation (`Accept` or `Fix now`); headless runs take those recommendations as they do for every pause → if the owner wants headless runs to stop growing at round 2, the recommendation rule needs a change.
- **Assumption:** On the `/bkit-plan` route the plan writer carries the issue's `Out of Scope` items into the plan's `Out of Scope`; no rule states this word for word → if a plan drops an issue non-goal, the reviewers judge against `Narrative` and `Success Criteria` without it (see Suggested Scope Expansion).
- **Assumption:** Out-of-goal deferral rows use `category: "correctness"`, as `lowDeferrals` does → a security finding's row is then filed as correctness, which only changes how the deferrals audit groups it.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1177
```

Or, to address the reasons first: `/bkit-plan #1177`
