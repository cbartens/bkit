Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** The owner stops a run at the unstick limit and later picks "Grant" on the same question, and the engine refuses the grant and tells the agent to ask the owner again, every time, although no answer can unlock a closed run
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:1463` · **Goal:** in · **Confidence:** proven · **Evidence:** `continuedByOwnerEscalate` returns false for a run that holds `workflow-failed` or `workflow-done` (`counters.ts:425-432`), and the new condition at `:1463` checks only the limit and the headless state. Scratch run with the built CLI: a build at its limit with a `workflow-failed` row, then `owner-pause` (`reason=escalate`) and `owner-answer` (`by=owner`) recorded as the message says, then the grant. It prints the same instruction as before the rows were recorded. `counters escalate` (`:1524`) prints it for the closed run too. The case falls short of the `DONE WHEN` of plan TASK 6, which names the rows only when recording them can unlock the grant. Rated LOW because the harm is a wasted question and a new start of the workflow recovers, and because none of the 194 saved logs holds an escalate pause. The refusal itself is right and has a test (`counters.test.ts:4333`). Cross-ref: `.bkit/workflows.md` rows `workflow-started` and `workflow-failed`.
  - **DONE WHEN:** on a run that holds `workflow-failed` or `workflow-done`, the added message of neither `counters grant` nor `counters escalate` names a row to record. It says that the run is closed and that a new start of the workflow opens a run with its own allowance. The refusal, its `reason` and the exit codes stay as they are, and `dist/commands/workflow/counters.js` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `an escalate grant refused on a failed run does not tell the agent to ask the owner` fails on output naming `owner-pause` although both rows are in the log
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate on a failed run names no rows to record` fails on output naming `owner-pause`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** The owner has said yes and the answer is in the log, the agent checks the limit once more before it runs the grant, and the message there has it record a new pause that cancels the owner's yes
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:1524` · **Goal:** in · **Confidence:** proven · **Evidence:** `counters escalate` prints the instruction whenever `route` is `ask-owner` and does not look for an answer that is already recorded. Scratch runs with the built CLI: at the limit, `owner-pause` (`reason=escalate`), `owner-answer` (`by=owner`), then `counters escalate` says `record owner-pause (reason=escalate) before asking the owner`. The grant run straight away gives `granted: true`. The grant after the pause that the message names gives `owner-answer-required`, because `continuedByOwnerEscalate` (`:445-448`) needs the answer after the last pause, and the owner is asked a second time. Proven for the engine; no run with this order was observed. The way in is a check repeated between the answer and the grant, for example by a manager that lost `grantCommand` when its chat was summarised, or by the manager while the worker holds the answer. Rated LOW because no written step repeats the check there, and the message speaks of the time before the question.
  - **DONE WHEN:** when an owner answer that already unlocks the grant is in the log, `counters escalate` says that the owner's reply is recorded, that `grantCommand` runs if the owner allowed another attempt, and that `bkit workflows fail` with `--escalate-declined` runs if the owner stopped. It names no new `owner-pause`. `route`, `question`, `grantCommand` and the exit code stay as they are, and `dist/commands/workflow/counters.js` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate after a recorded owner answer does not ask for another owner-pause` fails on output naming `owner-pause`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** The extra unstick attempt is already used up, an agent runs the earlier grant command again, and the engine says the allowance "is in place"
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:1461` · **Goal:** in · **Confidence:** proven · **Evidence:** the condition compares `--value`, which is the count at the time the command was printed, with the present limit, and never reads the attempts used since. Scratch run with the built CLI: limit 1, one manager episode, an owner's yes, a grant (`max=2`), then a second manager episode. `counters escalate` says `escalate cap reached for build (2/2)`, while the earlier command with `--value=1` prints `an earlier grant's allowance is in place.` Rated LOW because it needs an old command, and the limit check in step 1 of `manage.md` § Unsticking a worker still stops the next attempt.
  - **DONE WHEN:** the message says that the allowance is in place only while the active run has an unused attempt, counted as `counters escalate` counts it. When the attempts are used up, it says so and names `bkit counters escalate` for the current question and command. The planned tests of plan TASK 3, TASK 6 and TASK 7 still pass, and `dist/commands/workflow/counters.js` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `an old escalate grant command does not call a used-up allowance in place` fails on output saying `in place` while `counters escalate` reports 2/2

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** An unattended ship or debug run stops by itself, the manager records its wait, the owner grants another try, and `bkit workflows waiting` still reports the question as unanswered
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1962` · **Goal:** in · **Confidence:** proven · **Evidence:** the branch does not change this file. Scratch runs of `workflows waiting --workflow=ship` with the rows worker `Stop`, `question-handover`, `owner-answer` (`by=owner`, `via=manager`) and `allowance-granted` give `answered: true`. The same rows with the manager's `owner-pause` (`reason=decision`) before the answer give `answered: false`, because `point` becomes null for that pause and the grant no longer matches. Rated LOW because no workflow or `manage` step spells out this row order up to the grant. Recorded as the open deferral `1334-owner-waits-idle-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-1962-f525a780`. · **Prior:** C1-4
  - **DONE WHEN:** in `waitingPause`, an `owner-pause` without its own point that follows a worker `Stop` in the same step takes the point of that `Stop`, so an owner answer followed by a grant for the point reads as answered with or without the manager's row. Which answers a manager may give stays unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting reads a stopped ship or debug run as answered after a grant when the manager recorded its own owner-pause` fails on `answered: false`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** The owner answers one of two open questions on a run, the manager records that reply, and the engine then accepts it as the owner's yes to another unstick attempt that the owner has not answered
      **Severity:** LOW · **Class:** architectural · **Fixable:** false · **Location:** `.claude/commands/manage.md:241` · **Goal:** in · **Confidence:** possible · **Evidence:** the line writes `owner-answer` with `by=owner` for every question without a decision file, and the row does not say which question it answers. `continuedByOwnerEscalate` (`counters.ts:436-448`) accepts any owner `owner-answer` after the last `reason=escalate` pause. Scratch run: that pause, the exact row of the line, then the grant gives `granted: true`. Rated LOW because an agent must still run the grant without the owner's yes, which both messages now advise against, and no such case was observed. Recorded, together with C2-5, as the open deferral `1334-owner-waits-idle-challenge-low-claude-commands-manage-md-240-123678e7`. Cross-ref: decision `1188-engine-escalate-setting-and-handoff` and `.bkit/workflows.md` row `workflow:failure.escalate` (owner only). · **Prior:** C2-3
  - **DONE WHEN:** an `owner-answer` row that names another question does not unlock the escalate grant. No agent can settle this, because the owner approved the exact wording of the line in the five protected `manage` files (`1334-manager-ends-owner-wait-without-decision-file`), and the row needs a field that names its question. The owner decides whether the line gains that field or the gap stays accepted.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `an owner-answer that names another question does not unlock the escalate grant` fails on `granted: true`

<!-- bkit:task 5 end -->
