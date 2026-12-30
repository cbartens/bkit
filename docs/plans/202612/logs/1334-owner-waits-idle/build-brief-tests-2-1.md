# Brief: group 2 — Challenge round 1 findings (tests)

Plan: Count every owner wait as owner wait, not idle Implementation Plan

## Why and what

### Context

Issue [#1334](https://github.com/cbartens/bkit/issues/1334): owner wait is measured only from `owner-pause` to `owner-answer`, so a wait answered through `bkit decisions apply` (a `decision-answer` row), or a question the manager relays with no `owner-pause` row, is counted as idle.
`ownerStops` in `.bkit/core/engine/commands/workflow/time-split.ts` is the one place that opens and closes a wait.

### Narrative

Time a build spends waiting on the owner is counted as idle instead of as owner wait whenever the wait does not end in a hand-written `owner-answer` row. This issue closes the wait on the answer rows the engine already writes, and has the manager record a wait when it puts a worker's question to the owner.

### Success Criteria

- An open `owner-pause` ends at the first later `decision-answer` with `by: owner`, or at an `owner-answer`, whichever comes first.
- The two unclosed waits of the #985 build measure 106.3 min and 664.1 min.
- When the manager puts a question to the owner that holds a worker, the worker's `status.jsonl` has an `owner-pause` row before the question is asked.
- A run whose pauses are answered only by `owner-answer` rows measures the same as today.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A `decision-answer` and then an `owner-answer` follow one pause | The first of them closes it. In the #985 log this ends the 19 Dec wait about 20 seconds earlier than today |
| Several `decision-answer` rows answer one pause | The first one closes it; the rest change nothing |
| The manager answers the pause (`by: manager`) | The wait ends there, as an `owner-answer` with `by: manager` already does |
| A `decision-answer` with `by: worker` | Does not close the pause: nobody answered it |
| A `decision-answer` with `why: rerun` | Does not close the pause: the engine writes it for an automatic re-run, `by: owner` included |
| A `decision-answer` with no pause open | Ignored |
| The worker already wrote `owner-pause` for the relayed question | The manager writes no second row. A repeated `owner-pause` joins the open wait anyway |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| An owner `decision-answer` closes an open pause, and later ones change nothing | unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` | 1 |
| A manager `decision-answer` closes the pause; a worker row and a `why: rerun` row do not | unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` | 1 |
| The harvest reports the closed wait in the run's owner stops | unit | `scripts/harvest/bkit-harvest.test.mjs` | 1 |
| counters escalate at the cap names the escalate owner-pause and owner-answer rows the grant needs | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| each manage file that opens an owner wait names the row that ends it | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 4 |
| a manager answer to one question keeps the stop open until the owner answers the rest of the same file | Unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` | 5 |

### Out of Scope

- The wait on the host's Allow prompt, which #1358 removes.
- Recomputing past runs.

## Where it fits

- Group 1: Count every owner wait — done
  - TASK 1: Close an owner wait on the answer row the engine writes — done
  - TASK 2: Have the manager record the wait when it relays a worker's question: in the step **Ask in rounds**, before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause` — done
- Group 2: Challenge round 1 findings — this group
  - TASK 3: The owner allows another unstick attempt, and the engine refuses the grant because the manager recorded the wait with `reason=decision` — open
  - TASK 4: The manager opens a wait for a relayed question that has no decision file, nothing closes it, and the wait stays idle or swallows the hours of work that follow — open
  - TASK 5: A pause holds three questions, the manager answers the first after 24 seconds, and the owner's 52 minutes on the other two are counted as idle — accepted by owner — done

### Skills to read

None.

## The work

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** The owner allows another unstick attempt, and the engine refuses the grant because the manager recorded the wait with `reason=decision`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:1511` · **Round:** 1
  - **DONE WHEN:** at the cap with `route: ask-owner`, `bkit counters escalate` tells the manager to record `owner-pause` with `reason=escalate` before asking and `owner-answer` with `by=owner` after the reply, as the `workflows fail` message at `workflows.ts:859` does. A grant refused with `owner-answer-required` names the same two rows. The owner-only check in `continuedByOwnerEscalate` stays as strict as it is.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate at the cap names the escalate owner-pause and owner-answer rows the grant needs` fails on output that names neither row

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** The manager opens a wait for a relayed question that has no decision file, nothing closes it, and the wait stays idle or swallows the hours of work that follow
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.claude/commands/manage.md:212` · **Round:** 1
  - **DONE WHEN:** a relayed question with no decision file gives one closed stop that ends at the owner's reply. Each of the five `manage` files (`.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md`, `.agents/plugins/bkit/skills/manage/SKILL.md`) gains exactly one more line, word for word the same in all five, directly below the `owner-pause` line of step **Ask in rounds**: "As soon as the owner replies to a question that has no decision file, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-answer --field=by=owner --field=via=manager`." The owner approved these five edits (`build-decision-1-3.md` Q2). The two lines are the only changes of this branch in each file. A scratch run on a throwaway `status.jsonl` under `tmp/`, with the row of each line written by that command, gives one closed stop.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `each manage file that opens an owner wait names the row that ends it` fails on five files with `--type=owner-pause` and no `owner-answer`

<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| counters escalate at the cap names the escalate owner-pause and owner-answer rows the grant needs | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| each manage file that opens an owner wait names the row that ends it | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 4 |
