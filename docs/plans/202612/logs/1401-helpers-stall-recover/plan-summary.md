Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- plan-apply-review CONCERNS
- 4 deferral(s) from this run remain open

## Decisions Taken Without You

- `1401-provider-stop-own-bullet`. Decided by step 4, goal: Same job, same steps.
- `1401-load-wait-note-credited`. Decided by step 3.
- `1401-helper-budget-restored-by-activity`. Decided by step 4, goal: Runs finish unattended.
- `1401-code-helper-runs-no-gate`. Decided by step 4, goal: Runs finish unattended.
- `1401-plan-review-2-200-turns`. Decided by step 4, goal: Runs finish unattended.
- `1401-antigravity-model-list-check`. Decided by step 4, goal: Runs finish unattended.
- `1401-currency-diff-once-per-file`. Decided by step 4, goal: Fewer tokens.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md`, `docs/plans/202612/logs/1401-helpers-stall-recover/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/related-deferrals.md`, `docs/plans/202612/logs/1401-helpers-stall-recover/related-failures.md`, `docs/plans/202612/logs/1401-helpers-stall-recover/plan-related-issues.md` |
| plan-review | CONCERNS | 10 | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/plan-review-1.md`, `docs/plans/202612/logs/1401-helpers-stall-recover/plan-review-2.md`, `docs/plans/202612/logs/1401-helpers-stall-recover/plan-scope-check.md` |
| plan-apply-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v2-reviewed.md`, `docs/plans/202612/logs/1401-helpers-stall-recover/plan-update-check.md` |

## Resolved Findings

None

## Reassessed Findings

- plan-review CONCERNS, remaining findings assessed by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1401-helpers-stall-recover/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md`, `docs/plans/202612/logs/1401-helpers-stall-recover/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/related-deferrals.md`, `docs/plans/202612/logs/1401-helpers-stall-recover/related-failures.md`, `docs/plans/202612/logs/1401-helpers-stall-recover/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/plan-review-1.md`, `docs/plans/202612/logs/1401-helpers-stall-recover/plan-review-2.md`, `docs/plans/202612/logs/1401-helpers-stall-recover/plan-scope-check.md` |
| plan-apply-review | CONCERNS | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v2-reviewed.md`, `docs/plans/202612/logs/1401-helpers-stall-recover/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

A helper is an agent a workflow starts for one step. Six faults stop a helper before its work is done, or leave the run with no way on.

### Success Criteria

- A helper the provider stops is started once more. A second stop ends the step with the provider's reason in the run's record.
- A helper that shows progress is not stopped by the timer, and time spent waiting for machine load is credited back like time spent waiting for the lock.
- The code helper runs only its tasks' own tests plus lint and types on changed files, and never hands back while its own run is still going.
- On Antigravity, a model that is not offered is noticed before the start, and the step uses the fallback the owner chose and records it.
- `bkit tasks currency` prints each changed file's diff once.

### Process Sketch

- **WHEN** the model provider stops a helper **→ THEN** the workflow starts the same helper once more in a fresh context.
- **WHEN** the provider stops it a second time **→ THEN** the step ends, and the provider's message is in the run's record.
- **WHEN** a helper waits for a busy machine, changes files or runs a locked test **→ THEN** it keeps its working time.
- **IF** a helper shows no new log lines, changed files or running test for the whole timer **→ THEN** it is stopped, as today.
- **WHEN** the code helper finishes its tasks **→ THEN** it runs its own test files, lint and types, waits for those runs to end, and leaves the gate to the workflow.
- **IF** Antigravity no longer offers a helper's model **→ THEN** the step uses and records the owner's fallback, or stops and names the missing model when none is set.
- **WHEN** a file is named by several tasks **→ THEN** `bkit tasks currency` prints its diff once.

### Concrete Example

**Setup:** The owner has started a managed build of a plan with three tasks that all name `src/shared.ts`. The machine is busy with other builds, and each helper has a budget of 20 minutes.

**Steps:**

1. The build checks the plan against `dev` → `bkit tasks currency` lists three tasks and prints the diff of `src/shared.ts` once.
2. The code helper writes code for 15 minutes → each check of `bkit tests progress` sees changed files and restores the whole budget.
3. The helper runs its own test files, lint and types, and hands back when they have ended → the workflow checks the work, and then runs the gate.
4. The gap-fixing helper waits 12 minutes because the machine's load is above its limit → those 12 minutes are credited back.
5. The provider stops the review helper → the workflow starts it once more, and it finishes.

**Outcome:** The build reaches its next group with no helper stopped mid-work and no question to the owner.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A helper shows no new log lines, changed files or running test for the whole timer | Stopped, as today |
| No fallback model is set for an Antigravity helper | The step stops and names the missing model, as today |
| The process that waited for load is killed | Its note goes stale after 30 seconds and earns no more credit. A note whose process is gone is ignored at once, so a retry does not count as a second waiter |
| The load-wait note cannot be written or read | The failure is logged, the test run goes on, and the time is charged, as today |
| New activity is seen after the budget has reached 0 | The budget stays at 0, and the helper is stopped |
| A test run hangs while it holds the tests lock | It counts as running until the lock script stops it at its hold limit (3600 seconds by default). Then the budget runs down |
| Two runs with the same helper name are active at once | The state is `ambiguous` and the time is charged, as today |
| The checkout is not a Git repository | No activity is seen, and the time is charged, as today |
| Only the engine's own records changed (`status.jsonl`, `.bkit/*.jsonl`, `.lock`) | This does not count as activity |
| A snapshot from an older bkit is open during an upgrade | It reads as damaged and expires, as a damaged snapshot does today |
| The Antigravity model list cannot be read | The helper starts as today, because an unreadable list proves nothing |
| The owner sets a fallback model (Q1, option A), and Antigravity does not offer that one either | The step stops and names both models |
| No task matches a landed change | `bkit tasks currency` prints no task and no file, and exits 0 |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption** `[check this first]`**:** A helper that keeps changing files is working. → If that is wrong, a helper that edits in circles is no longer stopped by the timer. On Claude its turn limit still stops it; the other hosts have no turn limit.
- **Assumption** `[check this first]`**:** When a provider stops a helper, the host returns a message that says so. → If the host returns nothing, the workflow cannot tell a provider stop from a lost report, and the existing report repair or the Failure Path applies.
- **Assumption:** Each single run in the code helper's closing step takes less than the 20-minute budget: one test file, one lint call, or the type check of the whole project. Such a run takes no lock, so `tests progress` does not see it as running. The helper writes a log line before each run, and that line restores the budget. → If one run takes longer on a busy machine and writes nothing, the helper is still stopped.
- **Assumption:** The code helper's closing runs can start without waiting for machine load. `bkit tests changed` waits today; a direct run of a named test file, lint or the type check does not. → If that is wrong, these runs add load to a busy machine, and a test may fail on its time limit.
- **Assumption:** A test run that hangs while it holds the tests lock is ended by the lock script at its hold limit (`LOCAL_STACK_LOCK_HOLD_S`, 3600 seconds by default). Until then it counts as running and restores the budget. Today that time is charged. → If the limit is set higher or does not end the run, the helper lives as long as the hung run does.
- **Assumption:** Two helpers rarely share one checkout at the same time. → Where they do, the work of one also restores the budget of the other, so a stuck helper is noticed only after the busy one ends.
- **Assumption:** Antigravity's model list uses the same IDs as the helper pins, as the Antigravity `manage` prompt already assumes. This was read in the prompt, not tried on a live host. → If the IDs differ, the check reports an offered model as missing.
- **Q1 — Fallback model on Antigravity:** When Google no longer offers the model a helper is set to, may the helper run on another model, and on which one? bkit never switches models silently today, on purpose. An earlier decision of yours also applies: helpers run on Gemini 4 Neon by default, a model that someone set on purpose is kept, and Carbon runs only where someone chose it (`1199-neon-defaults-preserve-explicit-pins`). → The owner decides, in chat or on the issue.
  - A) Gemini 4 Carbon (`gemini-4-carbon`), at the helper's effort but at most high — it is documented and measured, and runs go on; helpers set to extra-high effort drop to high, and Carbon could be withdrawn too. It changes two parts of `1199-neon-defaults-preserve-explicit-pins`: when the set model is missing, that setting is no longer kept, and Carbon runs without being chosen for that helper. Neon stays the default.
  - B) The model of the current chat — always available, with nothing to maintain; its quality depends on what you happened to pick, and a reviewer may then share the author's model. It changes one part of the earlier decision: a missing model that was set on purpose is no longer kept.
  - C) None — the step stops and names the missing model, as today; nothing changes silently and the earlier decision stands in full, but the run waits for you.
  - Recommended: A) Gemini 4 Carbon — `Decision order` step 4: it serves `Quality code out` better than B and `Runs finish unattended` better than C. Step 7 speaks for C, because A overturns the two parts named above, but step 4 counts more. A departure from a recorded decision is yours to make (step 8), so the plan does not pick it. When Carbon is not offered either, the step stops and names both.
  - Default if unanswered: the plan assumes C. Task 4 still adds the check before the start. Only the sentence about the fallback, and the last part of the fourth success criterion, wait for the answer.
- **Q2 — Raise of the word limits:** The workflows and prompts have a fixed word limit, and a check fails when they grow. This plan adds about 210 words to the workflows (one new rule in four files) and about 60 to the prompts. May the limits go up by the exact number of words added? The exact counts exist only after the code is written, so this question asks for the raise itself, and the counts are approved during the build. → The owner decides now.
  - A) Raise both limits by the exact growth — nothing else changes; agents read slightly more text on each run. In a managed run, the manager may then approve the exact counts, with a reason that names this answer, so the build does not stop for you a second time (`docs/security.md` § Word ceiling update). Outside a managed run, you approve the exact counts in chat during the build.
  - B) Keep the limits and cut the same number of words elsewhere — the size stays the same; the cuts would touch wording that this issue does not cover.
  - Recommended: A) Raise both limits — `Decision order` step 1: B breaks `Scope discipline`.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Q3 — More turns for the second plan reviewer:** The issue asks for 200 turns instead of 100. An earlier decision of yours (`maxturns-tiers-50-100-200-400`) kept the reviewers at 100, because none had run out of turns at that time. The audit has now recorded it four times. Does the new number replace the earlier decision for this one reviewer? → The owner decides.
  - A) Yes, 200 turns — the reviewer can finish its report; a stuck reviewer runs longer before it is stopped.
  - B) No, keep 100 and have it write each finding to its report at once — the earlier decision stands; a reviewer that runs out twice still fails the run.
  - Recommended: A) 200 turns — `Decision order` step 4, goal `Runs finish unattended`. It overturns part of the earlier decision, with new evidence.
  - Default if unanswered: the plan assumes A, because the issue is newer than the decision and names the number.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1401
```

Or, to address the reasons first: `/bkit-plan #1401`
