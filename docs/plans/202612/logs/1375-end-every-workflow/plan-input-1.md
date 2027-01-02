## Session Prompt — this run's, newer than everything below

/bkit-plan #1375

This is a managed plan run (parent run #1147). The manager's notes for this plan:

- The issue holds five tasks. Check each against today's code (this branch has local `dev` merged in), and correct or drop what no longer fits, with the reason. A task that serves no success criterion goes out (`Smallest change`).
- **Settled by the owner, do not reopen:** the two commands `fail` and `pause`; a failure always writes a handover and a pause never does; the same steps in all workflows; the answer `Stop` becomes `Pause`; the helper's new name `bkit-utility-failure-handover`. Rows: `workflow-runs-end-through-close-fail-or-pause` and `owner-stop-writes-no-handover` in `docs/decisions.jsonl`.
- **#1374 — Put a failed run's handover into the next run's input file** (https://github.com/cbartens/bkit/issues/1374) is unlanded, in the main checkout's `.worktrees/1374-put-failed-run`. Read its plan and its code there, read-only. An owner answer there is still open (question Q80, https://github.com/cbartens/bkit/issues/1374#issuecomment-8227214127): with option B, `bkit workflows handover` writes a row in `status.jsonl` that names the run a handover belongs to. This issue removes that command, so `fail` must then write that row. Plan for both answers in one task, and mark what falls away with A.
- **Places the issue's tasks miss:** `scripts/harvest/bkit-harvest.mjs` (counts by the helper's old name; without a change the number falls to 0 with no error), `skip-ci-subject-audit.test.ts`, `instructions.test.ts`, `trackers.test.ts` and `.bkit/core/.bkit/cloud.md`. Search for more, on all five hosts, and name each place.
- **Runs that wait during an upgrade:** the engine matches the word `Stop` exactly in `open-decision.ts` and `decisions.ts`. Say what happens to a decision file or a run that still holds the old word, and whether that needs a migration (rule `bkit migrations`: only the owner approves one).
- **Other builds land first** and change the same files: #849, #1374, #1316, #1334, #1401 (`workflows.ts`, `open-decision.ts`, `counters.ts`, the workflow files, `.bkit/instructions.md`, the five `manage` files). So name functions, headings and step names in the tasks, not line numbers.
- **Out of scope:** the successful ending (#1377), saving run logs outside Git (#1382), reading the handover (#1374).
- **`Sensitive-file changes`:** list every file that controls a check, a guard, the word limits or a build, each with its exact change, marked `NOT YET APPROVED`. The owner decides on them together with the end result, because the issue is size L. Write three plain sentences on the end state at the top of the plan's narrative for that.
- **Open questions:** keep a question that only the owner can answer open in the plan, with options, a recommendation and its deciding step. One is known: may `bkit upgrade` rename the helper in a project's own model choices (`RENAMED_AGENTS`)? The manager recommends yes, because bkit already did it for `bkit-build-plan-execute`.
- **Security:** a security weakness found in code that exists today goes to the orchestrator in the final message only. Put it into no file, commit or tracker text.
- Write `a consumer` instead of any consumer's name.

## Issue description — oldest

### Narrative

A workflow run that does not finish ends in one of two ways. It **fails**, and another run takes over. Or it **pauses** at a question, and the same workflow resumes it later. The owner's answer for that is called `Stop` today. Today each workflow does this differently:

- **A Stop writes a handover that nothing reads.** The next run resumes from its step log (`status.jsonl`), the decision file and the branch.
- **Many failures write no handover.** A failed build writes one only when its rebase failed. Design and plan never write one. `/bkit-debug` then takes over without it: 10 of the 26 features with a failed build in this repository have no build handover.
- **Design and plan have no way to pause.** Their question about a risky check promises that `"stop" ends here with a handover; the next run resumes here`, but the reply goes to the Failure Path and the run fails.
- **A build cannot pause before its first question.** When the plan has to change earlier in the run, the only ending is the Failure Path, which marks the issue as failed. This was recorded 2 times.
- **`bkit workflows handover` runs even when there is no handover**, because it also commits and pushes the run's record.

**What to build:** two commands that end a run, used in the same way by every workflow. `bkit workflows handover` goes.

<!-- prettier-ignore -->
|  | `bkit workflows fail` | `bkit workflows pause` |
| --- | --- | --- |
| When | The run is over, and another run takes over | The run pauses, and the same workflow resumes it |
| Before it | A helper (`@bkit-utility-failure-handover`, today `@bkit-debug-abort-handover`) writes `{workflow}-handover.md`, always | Nothing |
| Run status | `FAILED`, label `bkit:failed` | `IN_PROGRESS`, label `bkit:question` |
| Record (step log, reports, unfinished work) | Committed and pushed, with the handover | Committed and pushed |
| Comment on the issue | One comment with the error and the handover | The open question and the resume line, only when nobody was there to answer |
| Lock | Released last, also when the push fails | Released last, also when the push fails |

**Decided by the owner on 28 December 2026:** a pause writes no handover, a failed run always writes one, `fail` and `pause` are the only two commands for a run that does not finish, and all workflows use the same steps (decision `workflow-runs-end-through-close-fail-or-pause`).

**Why `pause` and not `stop`:** the run stays open and continues later. The owner sees the same word: the answer `Stop` becomes `Pause`.

**A question alone is not a pause.** While the chat is open and waits for an answer, the run keeps its lock. `bkit workflows pause` runs when the owner chooses `Pause`, or when nobody is there to answer.

### Success Criteria

- Design, plan, build, debug and ship carry the same Failure Path and the same Pause Path, word for word apart from names, paths and the documents the helper reads. A test compares them.
- A failed run in any of the five has a current `{workflow}-handover.md`, pushed with the record. The issue gets one comment with the error and the handover.
- A pause in any of the five starts no helper and writes no handover. The run stays `IN_PROGRESS`, and the next run resumes at the same question.
- A build whose plan has to change pauses from any step, also before its first Decision Pause, and the issue is not marked as failed.
- Each ending is one engine call. It releases the lock last, and releases it even when the push or the comment fails.
- `bkit workflows handover` no longer exists, and nothing calls it.
- The helper is called `bkit-utility-failure-handover` on every host, and no workflow, prompt or bkit doc names `bkit-debug-abort-handover`.

### How a run ends

**Failure Path, the same steps in all five:**

1. Write the error text to `{workflow}-error.md`, as today.
2. Undo an unfinished rebase or merge. It comes first, because undoing it later resets files that the helper changes.
3. Run `bkit counters escalate` and follow its `route`. In a managed run the manager may still rescue the run, so nothing is written before that is settled. Outside a managed run the route is `fail`.
4. Run `bkit workflows fail --list-stray`, and remove files that this run left behind by mistake.
5. Write the run's diff, then the helper writes the handover. It reads the step log, the workflow's input file and reports, the error file and the diff.
6. Run `bkit workflows fail` once.

**A failure before the run has a lock and a log folder** skips steps 2 to 5, because there is nothing to hand over. `bkit-auto` always takes this short form: it only starts another workflow and has no run of its own.

**Pause Path, the same steps in all five:** run `bkit workflows pause` once, then end the chat with the resume line, and with `Next step:` when one is held.

**Order inside `fail`:** every refusal first (wrong input, managed run, open PR unknown), before anything is written. Then the failure row, the commit and push, the comment, the labels, and last the lock, the session folder and the marker files.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The helper crashes or writes nothing | `fail` still runs. It saves the record, posts the error and says that the handover is missing. |
| A handover file from an earlier run or Stop is still there | It counts as missing when it is older than the start of this run. It is never posted again. |
| The chat dies after the helper and before `fail` | The run is still `IN_PROGRESS`. After 30 idle minutes another run takes over the lock and continues, as after a crash in any other step. |
| The push fails, or the branch has an open PR | The record stays in the run's folder. Comment, labels and lock release still happen, and the final message says that the record is not pushed. |
| The lock cannot be removed | Everything else is done, exit 5, and the final message says so. |
| Build with `publish=false` | `--no-push` keeps the record in the kept worktree, for `fail` and for `pause`. |
| Ship fails | The record lands on `dev` as one commit, as today. Ship's pause stays on the feature branch, as today. |
| The run works directly on `dev` | Only the run's own record lands, through a throwaway checkout, as today. |
| The manager declines to rescue the run | The helper writes the handover, then `fail --escalate-declined` runs. `fail` keeps its own check (exit 8), so a worker that skipped step 3 is still held. |
| The owner chooses `Pause` in the chat | No comment, because the owner knows the question and the answer. |
| The run pauses because nobody can answer | One comment with the open question and the resume line. A second pause at the same question posts nothing. |
| The owner says during a build that the plan has to change, and no question is open | The Pause Path. The next build resumes at the step it left, and reads the changed plan first. |
| The owner types `stop` instead of `pause` | It counts as `Pause`. |
| `Stop` before the run has started, a lock held by a healthy run, or `stop` in the design interview | Unchanged, and still called stop. None of them pauses a run. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `pause` saves the record, sets the label, releases the lock and leaves the run open | integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` |
| `pause` posts the open question only when nobody answered, and only once | integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` |
| `pause` releases the lock when the push fails | integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` |
| `pause` works for a build with no open question | integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` |
| `fail` pushes the record with the handover and posts one comment | integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` |
| `fail` finishes without a handover, and with an old one, and says it is missing | integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` |
| `fail` releases the lock last, also when the push fails | integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` |
| A refused `fail` has written nothing | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` |
| `counters escalate` outside a managed run routes to `fail` | unit | `.bkit/core/engine/commands/workflow/counters.test.ts` |
| The five workflows carry the same Failure Path and the same Pause Path | unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |
| Every `Pause` answer in the five workflows leads to the Pause Path | unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |
| `bkit-auto` fails through `workflows fail` and starts no helper | unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |
| The questions offer `Pause`, and no option or reply line promises a handover | unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` |
| The decision commands print the `Pause` option and no `handoverShow` | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| No workflow, prompt, `manage` file or doc names `workflows handover`, and the command is gone | unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |
| No workflow, prompt or bkit doc names `bkit-debug-abort-handover` | unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Two commands that end every run
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Add `bkit workflows pause`
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: the new command, with the flags `--workflow`, `--fid`, `--issue`, `--month`, `--token`, `--worktree`, `--no-push`, `--open-pr`, `--label` and `--post`
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: move the code that saves and pushes the record into one function that `pause` and `fail` share
  - **UPDATE:** `waitingPause` in `.bkit/core/engine/commands/workflow/workflows.ts`: take the open question from the run's rows and the decision file, never from a handover file. `pause` decides from the same rows whether the owner answered, so it needs no `--question` or `--no-comment`. A build with no open question may pause too
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: the four tests below
  - **DONE WHEN:** one call saves the record, sets `bkit:question`, posts when nobody answered, and releases the lock last
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `pause saves the record, sets the waiting label, releases the lock and leaves the run open` fails on the unknown command
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `pause posts the open question once, and only when nobody answered` fails on the unknown command
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `pause releases the lock when the push fails` fails on the unknown command
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `a build pauses with no open question` fails on the unknown command
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Let `bkit workflows fail` finish the whole failure
  - **UPDATE:** `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: the order under `How a run ends`, with `--worktree`, `--no-push`, `--open-pr` and `--list-stray`. Ship lands its record on `dev`, as `--flush` does today
  - **UPDATE:** `failState` in `.bkit/core/engine/commands/workflow/workflows.ts`: release the lock and clear the marker files last
  - **UPDATE:** `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: one comment with the error and the handover. Print `handoverMissing` in place of `handoverNeeded`. `--max-exceeded` stays, because it records why the run failed
  - **UPDATE:** `workflowName` in `.bkit/core/engine/commands/workflow/workflows.ts`: `fail` accepts `auto`, without a run
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.ts`: `escalate` prints the route `fail` when no managed run is active
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: the test below, and the tests of the old order
  - **DEPENDS ON:** 1
  - **DONE WHEN:** one call ends a failed run, with or without a handover file
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `fail pushes the record with the handover and posts one comment` fails on the missing push
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `fail finishes without a current handover and says it is missing` fails on the missing notice
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `fail releases the lock last, also when the push fails` fails on the lock released first
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a refused fail has written nothing` fails on the open-PR refusal, which does not exist yet
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `escalate outside a managed run routes to fail` fails on the old route
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Give all workflows the same two endings
  - **UPDATE:** `.bkit/instructions.md`: clauses for the Failure Path and the Pause Path, so that the five workflows carry the same text
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md` and `.bkit/core/workflows/bkit-plan.md`: both paths. The helper now runs on a failure, and the reply `pause` to the question about a risky check leads to the Pause Path
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: both paths. § Decision Pause steps 7 and 8 lead to the Pause Path, and `PAUSE_HANDOVER_SHOW` goes. A plan that has to change leads to the Pause Path from any step
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: both paths. § Loop Question steps 5 and 6 and the other `Stop` answers become `Pause` and lead to the Pause Path
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: both paths, with `Next step:` kept. § Merge Question steps 3 and 4 lead to the Pause Path
  - **UPDATE:** `.bkit/core/workflows/bkit-auto.md`: the Failure Path is one `bkit workflows fail` call in place of the comment and the label call
  - **CREATE:** `.bkit/core/prompts/bkit-utility-failure-handover.md`: `bkit-debug-abort-handover.md` moved to its new name with `git mv`, for failures only. Remove the owner-Stop case, and say that the failure row is not in the step log yet
  - **DELETE:** `.bkit/core/prompts/bkit-debug-abort-handover.md`: the old name
  - **UPDATE:** `DEFERRAL_WRITERS` in `.bkit/core/engine/ledgers/telemetry.ts`: the new name, so that the helper may still record deferred work
  - **UPDATE:** `.bkit/instructions.md`: the new name in every list of prompts. The pattern `bkit-utility-*` now matches the helper too, so check that it carries the same rules as before
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` and `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: the tests of the old steps, and the three tests below
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the comparison test passes for the five workflows, and no step calls `workflows handover`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the five workflows carry the same Failure Path and Pause Path` fails on the different steps
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every Pause answer leads to the Pause Path` fails on design and plan
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `auto fails through workflows fail and starts no helper` fails on its separate calls
<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Change the words the owner sees
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: the option `Stop` becomes `Pause — the run waits here; the next run resumes here`, the route `stop` becomes `pause`, and `handoverShow` goes
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.ts`: it reads the answer by its exact word, so it follows the new one
  - **UPDATE:** `.bkit/instructions.md`: the clause `workflow-stop-writes-handover` becomes `"pause" ends here; the next run resumes here.`, with the old wording under `retired`. Then sync the shared wording
  - **UPDATE:** `.bkit/core/.bkit/authoring.md`: the `Pause` option, the reply line and the example
  - **UPDATE:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`: the new wording
  - **DEPENDS ON:** 3
  - **DONE WHEN:** a run in progress offers `Pause`, and no option or reply line promises a handover
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `questions offer Pause and name no handover` fails on the old option text
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `prints the Pause option and no handoverShow` fails on the old output
<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Remove `bkit workflows handover`, update the docs and try both endings
  - **DELETE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: the command, its flags and its tests
  - **UPDATE:** `.claude/commands/manage.md` and its four copies for the other hosts: the line that forbids `workflows handover --push` names `fail` and `pause` without `--no-push`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Failure Path, § Decision Pause, § Ask points, § Locks and the sections of the six workflows
  - **UPDATE:** `.bkit/core/.bkit/authoring.md`, `cli.md`, `jsonl.md`, `pipeline.md`, `prompts.md` and `trackers.md` in the same folder, and `docs/deployments.md` and `docs/testing.md`: every mention of the old command, of a Stop handover or of the helper's old name
  - **UPDATE:** `dist/cli.js`, the snapshots and the installed copies: rebuild and refresh them
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `bkit check` passes. On a throwaway repository a failed plan and a failed build each leave a pushed handover and one comment, and a pause followed by a resume continues at the same question
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `nothing names workflows handover` fails on the command and its mentions
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `nothing names bkit-debug-abort-handover` fails on the docs that still name it
<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Assumption: the row type `question-handover` in `status.jsonl` keeps its name.** #1211 writes it when a run stops at a question. A new name would make open runs lose their place, or need a migration.
- **Open question for the owner: may `bkit upgrade` rename the helper in a project's own model choices?** A project can pick its own model for a helper under `## Model Overrides` in `.bkit/prompts.md`. A row with the old name no longer matches a helper, so bkit reports it as unknown and skips it. The fix is one entry in `RENAMED_AGENTS` (`.bkit/core/engine/install/modules/core.ts`), a test and a row in `docs/migrations.md`. In this repository it rewrites one file.
- **Assumption: the step label `abort-handover` in the `bkit context diff` call becomes `failure-handover`.** No engine code outside the tests names it.
- **Assumption: no ledger rows on a pause.** The helper also adds open failures and deferred work to `docs/failures.jsonl` and `docs/deferrals.jsonl`. A paused run still holds them in its own files, and its later steps record them.
- **Assumption: finished answers keep the word `Stop`.** The engine reads that word in the step log of a run that is still open. The plan checks what happens to a run that is waiting during an upgrade, and asks the owner if it needs a migration.
- **Assumption: the name `Decision Pause` stays** for the build step that asks a question. The build keeps running there until the owner chooses `Pause`.
- **Assumption: the manager's question about its own limit keeps `Stop`** (`counters.ts`). That answer ends the run as failed, so `Pause` would be wrong.

### Breaking Changes & Naming

- The helper `bkit-debug-abort-handover` is renamed to `bkit-utility-failure-handover`, because every workflow uses it, not only debug.
- `bkit workflows handover` is removed, with `--question`, `--no-comment` and `--flush`. The workflows are its only callers, and an upgrade replaces them together with the engine.
- The answer `Stop` becomes `Pause` in every question that a running workflow asks, and `bkit decisions route` prints `pause` in place of `stop`.
- `bkit workflows fail` prints `handoverMissing` in place of `handoverNeeded`, and now commits and pushes.
- `bkit decisions counts` and `bkit decisions check` no longer print `handoverShow`.
- One more helper run for each failed design and plan run. This repository's logs hold 13 of those failures.

**Sensitive-file changes:** the owner approved the behaviour, not yet this list of files. The build asks for that approval.

- `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md` and `bkit-auto.md`, and their installed copies
- `.bkit/core/prompts/bkit-debug-abort-handover.md`, renamed to `bkit-utility-failure-handover.md`, and its installed copies
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `ship-invariants.test.ts`, `question-option-format.test.ts` and `sensitive-files.test.ts` (checks)
- `dist/**`, `.bkit/version` and the word limits

### Out of Scope

- Reading the handover. #1374 puts it into the next run's input file.
- What a handover says, apart from the removed owner-Stop case.
- The manager of a managed run. #1366 lets it restart from its notes without a handover.
- Which questions pause a run, and who may answer them. The one addition is a build whose plan has to change.
- The successful ending. #1377 gives it one command, `bkit workflows close`.

### Smallest fix

Removing only the helper call from the three Stop steps would be smaller. It would leave many failures without a handover, design and plan without a way to pause, and a command named `handover` that often has none.

### How it was found

On 28 December 2026 the owner asked whether a manager needs a handover, since a stopped workflow resumes from its step log. A search of the engine and the workflows then showed that nothing reads the handover of a Stop, and that many failures write none. The build that cannot pause before its first question comes from the December 2026 friction audit.

### References

**Audit reports:** docs/audits/202612/friction.md (findings friction-28)

- #843 — Friction triage: https://github.com/cbartens/bkit/issues/843
- #1211 — Unattended runs wait on open questions instead of failing: https://github.com/cbartens/bkit/issues/1211
- #1374 — Put a failed run's handover into the next run's input file: https://github.com/cbartens/bkit/issues/1374
- #913 — Owner Stop writes the full handover in debug, build and ship: https://github.com/cbartens/bkit/issues/913
- #1377 — Make bkit workflows close do the whole successful ending: https://github.com/cbartens/bkit/issues/1377
- #1366 — Restart a stopped manager from its notes, with no handover: https://github.com/cbartens/bkit/issues/1366
- `docs/decisions.jsonl` keys `workflow-runs-end-through-close-fail-or-pause` and `owner-stop-writes-no-handover`

## Issue comment — posted 2026-12-28T05:03:09.000Z

**This issue is rewritten: every workflow run now ends through `bkit workflows fail` or `bkit workflows stop`.** Decided by the owner on 28 December 2026 (decision `workflow-runs-end-through-fail-or-stop`, commit `74632d9dc` on local `dev`, not pushed yet). The new body replaces the old one.

**Changed:**

- **Title:** was "Drop the workflow handover when the owner stops a run".
- **Scope:** both endings in all workflows, not only the Stop in build, debug and ship.
- **Failure:** the helper always writes a handover first, in design and plan too. One `fail` call then does everything else, and posts one comment instead of two.
- **Stop:** one `stop` call. Still no handover, as before.
- **Lock:** released last, after the push, and also when the push fails.
- **Design and plan:** replying `stop` to their question about a risky check now really stops the run. Today it fails the run, although the question promises that the next run resumes.
- **Next step:** `next:plan` instead of `next:build`, because the change alters how all workflows end and resume. Size L instead of M.

**Tasks:**

- Old Task 1 (engine) → new Tasks 1 (`stop`) and 2 (`fail`).
- Old Task 2 (Stop steps) → new Task 3, now both endings in all six workflow files.
- Old Task 3 (wording) → new Task 4. Its documents moved to Task 5.
- Old Task 4 (generated copies and trial) → new Task 5, which also removes the old command.

### Dropped

- **The command `bkit workflows handover`**, and the assumption that its name stays. `fail` and `stop` cover both of its jobs.
- **The options `--question` and `--no-comment`.** `stop` sees in the step log whether the owner answered.
- **The check whether a failure needs a handover.** It always does, once the run has started.

Reading the handover is [#1374 — Put a failed run's handover into the next run's input file](https://github.com/cbartens/bkit/issues/1374).

Please review the new body, above all the steps under "How a run ends".

## Issue comment — posted 2026-12-28T05:57:11.000Z

**The command `stop` is now called `pause`.** Decided by the owner on 28 December 2026 (decision `workflow-runs-end-through-close-fail-or-pause`). The body is updated in place. No task was renumbered.

**Changed:**

- **Title:** was "End every workflow run through bkit workflows fail or stop".
- **Command:** `bkit workflows pause` in place of `bkit workflows stop`. The Stop Path is now the Pause Path. It does the same as before.
- **What the owner sees:** the answer `Stop` becomes `Pause` in every question a running workflow asks. A typed `stop` still counts.
- **Task 4:** also changes `open-decision.ts`, because the engine reads that answer by its exact word.
- **New assumptions:** finished answers keep the old word, the name `Decision Pause` stays, and the manager's question about its own limit keeps `Stop`, because that answer ends the run as failed.
- **Blocker:** #1211 is closed, so it is no longer listed.

### Dropped

None.

Please review the new assumptions. The successful ending is [#1377 — Make bkit workflows close do the whole successful ending](https://github.com/cbartens/bkit/issues/1377).

## Issue comment — posted 2026-12-29T06:21:32.000Z

**The helper that writes the handover gets a new name: `bkit-debug-abort-handover` becomes `bkit-utility-failure-handover`.** Decided by the owner on 29 December 2026, because every workflow will use it, not only debug. The body is updated in place. No task was renumbered.

**Changed:**

- **Task 3:** moves the prompt to its new name. It also updates the list of helpers that may record deferred work (`DEFERRAL_WRITERS`) and the prompt lists in `.bkit/instructions.md`.
- **Task 5:** the docs use the new name, and a new test checks that no workflow, prompt or bkit doc still has the old one.
- **Success criteria, test matrix, naming and the list of sensitive files:** one line each for the new name.
- **New assumption:** the step label `abort-handover` becomes `failure-handover`.
- **New open question:** may `bkit upgrade` rename the helper in a project's own model choices? Without that, bkit skips a row that still has the old name.

### Dropped

- **The assumption that the helper keeps its name.** The owner decided otherwise.

Please review the open question.

## Issue comment — posted 2026-12-29T07:34:26.000Z

**What comes after this issue is now in one place:** [the final overview on #1386 — Feature: Clean up run files, old records, caches and Git history](https://github.com/cbartens/bkit/issues/1386#issuecomment-8178071784).

This issue can be built as it is written. [#1382 — Keep run logs out of Git; save what resume, stats and harvest need](https://github.com/cbartens/bkit/issues/1382) waits for it, and builds on the function that `pause` and `fail` share here: it will save the run's files in the repository before the commit.

## Issue comment — posted 2026-12-29T23:26:40.000Z

**Scope added from the December friction audit: a build that must pause before its first question**

`friction-28` (`MEDIUM`, recorded 2 times): when the plan has to change early in a build, the run can only fail, and the issue is marked as failed. A pause is what is meant.

Changed in the issue text:

- **Narrative:** one new bullet for this case.
- **Success criteria:** one new line. A build whose plan has to change can pause from any step.
- **Edge cases:** one new row for the owner saying so when no question is open.
- **Test matrix:** one new integration test.
- **Task 1:** a build may pause with no open question, with one new test.
- **Task 3:** `bkit-build.md` sends a plan that has to change to the Pause Path from any step.
- **Out of Scope:** "Which questions pause a run" now names this one addition.
- **References:** the friction report and [#843 — Friction triage](https://github.com/cbartens/bkit/issues/843).

The tasks keep their numbers.

### Dropped

Nothing.

Please review the addition to Tasks 1 and 3.

## Audit Report — docs/audits/202612/friction.md — committed on local `dev`

<!-- bkit:anchor
baseSha: 1c91693647792f7ffe5550dc6ea5f85c65d60d6f
baseRef: dev
bkitVersion: 6.4.0
bkitLatest: 6.3.0
-->
<!-- Note: Report at `docs/audits/202612/friction.md`. Template = GitHub issue #843 body (no `docs/templates/bkit-audit-friction.md` exists). `@bkit-audit-generate` procedure mirrored. Never overwrite. -->

# Friction Triage

> [!CAUTION]
> **Purpose:** Verdict on harvested friction — already fixed, still open, superseded, or the same row twice.
>
> **Rules:**
>
> - Read-only. Do not edit code, config, ledgers, or `harvest/`. Do not run harvest. Do not delete a friction row.
> - Correction and close text live in `Expected` only.
> - Canonical sources are `.bkit/core/` (`prompts`, `workflows`, `engine`). A hit only under `.claude/`, `.cursor/`, or `.opencode/` is a mirror, not the source.
> - Use dense phrasing. Every claim cites `file:line` or a command. Empty search is not absence.
> - Read this issue once at the start.
> - Ledger rules: `.bkit/jsonl.md` § Friction Is a Drained Queue, § Severity, § Categories `friction`.

## Instructions

### Context & Goals

Consumers append `.bkit/friction.jsonl`. `pnpm harvest` moves those rows into `harvest/` and prunes the consumer. Nothing in that path decides whether the friction is still true. Target failure: **an open friction the code already fixed, or two distinct frictions collapsed into one key**.

A dated fix list is not this procedure. Re-verify against the tree at `HEAD`. Paths in old comments (`.agents/prompts`, `.agents/workflows`) are historical; the source tree is `.bkit/core/prompts` and `.bkit/core/workflows`.

**Applies when:** `harvest/friction.jsonl` exists, or any checkout still has `.bkit/friction.jsonl`. Neither → one `N/A` row and stop. Harvest first (#343) when the consumer queues are the input and have not been harvested.

**Cadence:** after a harvest, and at least monthly. Extra pass after a workflow or prompt rewrite that would obsolete a cluster.

**Anchor standards:** record the revision read.

- `.bkit/jsonl.md` § Severity and the `friction` category enum, at the installed version.

### Scope

- Rows in `harvest/friction.jsonl`, plus any `.bkit/friction.jsonl` not yet harvested. Say which file each row came from.
- Cluster by `category` and by the same workflow, prompt, or path.
- One verdict per cluster verified this pass.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why | Where it belongs |
| --- | --- | --- |
| Running harvest or committing `harvest/` | Different audit | #343 |
| Implementing the fix | Audit reports only | A plan from this report |
| Deferrals and failures | Other ledgers | `bkit-audit-deferrals`, `bkit-audit-failures` |
| Rows only in a mirror directory | Generated | The `.bkit/` source |

### Verdicts

One per verified cluster.

- **FIXED:** the behaviour is gone at `HEAD`. Cite `file:line`. `Expected` = no code change.
- **OPEN:** still true. `Expected` = the change, the file, and the severity.
- **SUPERSEDED:** the surface moved or was removed, so the row no longer applies. Cite what replaced it.
- **DUPLICATE:** same behaviour as another row, including two texts that share one truncated `key`. Name both.
- **NEEDS HARVEST:** still only on a consumer `.bkit/friction.jsonl`. `Expected` = run #343. Do not harvest here.
- **OTHER:** say what it is and where it goes.

**FIXED is the verdict most likely to be wrong.** A closed issue or a commit message is not evidence. Read the source.

### 🚨 Pre-Flight / Dependencies 🚨

#### Core

- [x] **Ledger spec:** `.bkit/jsonl.md` § Friction Is a Drained Queue and § Severity. Fallback: stop.
- [x] **Store:** `harvest/friction.jsonl`. Missing → consumer files only, and say so.
- [x] **Prior report:** newest `docs/audits/**/friction*.md`. None → baseline.

#### Conditional

- [x] **Unharvested:** each consumer `.bkit/friction.jsonl` listed from `harvest/consumers.md` when that file exists, the bkit repo's own `.bkit/friction.jsonl`, and any recovery snapshot a harvest report names — each with its own source label. Fallback: unharvested set `Not Checked`.
- [x] **Source tree:** `.bkit/core/prompts`, `.bkit/core/workflows`, `.bkit/core/engine`. Fallback: verdicts that need them stay unverified.

### 🔒 Gate 1: Prerequisites Check

**CRITICAL AI AGENT INSTRUCTION:** 🛑 CHECKPOINT. Verify and check `[x]` all applicable boxes above. **DO NOT stop for user permission.** Once saved, immediately proceed to `Probe Steps`.

- [x] **Gaps named:** every missing item names its fallback and `Not Checked` entry.
- [x] **Gate 1 - Verified:** All Core items checked. All applicable Conditional items checked.

### Probe Steps

- [x] **Step 1 — Previous Run:** Record `git rev-parse HEAD`. Read the newest prior report. Findings still open after 2 runs → re-raise with age. **Done when:** closure rate in `Previous Run`, or run marked baseline.
- [x] **Step 2 — Fold:** Parse `harvest/friction.jsonl` and any unharvested consumer friction files. Group by `key`. A collision is one `key` whose rows differ in `step`, `subagent`, or defect class; same-key status rewrites and recurrences are updates, not collisions. Open = any `status` other than `CLOSED`; list non-enum `status` values (e.g. `RESOLVED`) separately. Order: `CRITICAL`, then `HIGH`, then oldest `ts`. Missing `severity` → assign one with the verdict. Record count, age, missing `severity`, missing `category`, and rows verified / rows seen. A large set may be a partial pass. **Done when:** `Trend` holds those numbers, or `N/A` and stop.
- [x] **Step 3 — Source:** No verdict before this step. For each cluster verified this pass, open the `.bkit/core/` file the row names. If the path is a retired `.agents/` or pre-`core` `.bkit/` path, search the same basename under `.bkit/core/`. Mirror copies do not count. Re-run an empty search before calling the row fixed. **Done when:** every verified cluster has `file:line` or a named search that was re-run.
- [x] **Step 4 — Classify:** One verdict per cluster. Collisions are DUPLICATE plus a finding that the `key` is lossy. A row whose workaround is the only remaining trace is still OPEN if the behaviour remains. Do not edit the ledger. **Done when:** every verified cluster has one verdict.
- [x] **Step 5 — Clusters:** Three or more OPEN rows on the same workflow, prompt, or path → one change in `Expected`, not one per row. **Done when:** `Clusters` lists those groups, or `none`.
- [x] **Step 6 — Anything Else:** (a) Commits since the previous report touching `.bkit/core/prompts`, `.bkit/core/workflows`, harvest, or friction writers → one-line verdict each. (b) Bounded ~30 min: a friction shape no step asks about. Class seen on 2 runs → propose a step. **Done when:** `Beyond the Steps` holds both passes, or `none`.

### 🔒 Gate 2: Probes Check

**CRITICAL AI AGENT INSTRUCTION:** 🛑 CHECKPOINT. Verify and check `[x]` all boxes below. **DO NOT stop for user permission.** Once saved, immediately proceed to `Findings`.

- [x] **Steps complete:** every step `[x]`, or an explicit skip with evidence.
- [x] **Evidence:** every FIXED and SUPERSEDED cites `file:line` or a re-run search, not a closed-issue title.
- [x] **Read-only:** no ledger line, `harvest/` file, or product file changed.
- [x] **Gate 2 - Verified:** Every checkbox above independently verified and checked off.

## Findings

<!-- prettier-ignore -->
| Severity | Use |
| --- | --- |
| `CRITICAL` | Friction is data loss, a security hole, or a broken workflow with no workaround |
| `HIGH` | Still-open behaviour with a workaround. A truncated `key` hiding a second event |
| `MEDIUM` | Repeated cost. A cluster of three or more on one surface |
| `LOW` | Cosmetic, or a row whose surface is gone |

Scale per `.bkit/jsonl.md` § Severity. Carry the row's severity when it is already set and still accurate. Number `friction-{n}`.

<!-- prettier-ignore -->
| ID | Severity | Verdict | Location | Evidence | Expected |
| --- | --- | --- | --- | --- | --- |
| friction-1 | HIGH | OPEN | `.bkit/core/engine/checks/after/host-permissions.ts:281`, `.bkit/core/engine/install/modules/codex.ts:94` | The manager could read worker chats and GitHub but could not send build briefs or update its status comment under the never approval policy.. Recorded 6 times. .bkit/core/engine/checks/after/host-permissions.ts:281 still advises setting Codex approval_policy to "never" or "on-failure", and `never` is the setting that refused the manager's messages and tracker writes. bkit also writes no .codex/config.toml (.bkit/core/engine/install/modules/codex.ts:94). | In host-permissions.ts stop recommending `never` / `on-failure`, and have install / upgrade merge `approval_policy = "on-request"` and the four codex_app tool approvals into the project .codex/config.toml (both in #1282). Tracked: [#1282](https://github.com/cbartens/bkit/issues/1282). |
| friction-2 | HIGH | OPEN | `.bkit/core/engine/commands/workflow/worktrees.ts:514` | worktrees setup branches off origin/dev, so an owner design revision committed on local dev but not pushed is absent; plan-input embedded the pre-revision design. Recorded 3 times. .bkit/core/engine/commands/workflow/worktrees.ts:514 - worktreeBase always returns origin/dev for design and plan and only logs that local dev is ahead, so an unpushed design revision is still missing from the plan's worktree. The base is deliberate (#639); the missing input is not handled. | worktrees.ts worktreeBase: implement #936's local start base for design / plan, or refuse when the feature's own design differs on local dev. Tracked: [#936](https://github.com/cbartens/bkit/issues/936). |
| friction-3 | HIGH | OPEN | `.bkit/core/engine/commands/workflow/worktrees.ts:2374` | Host worktree isolation blocks subagent writes to the minted build worktree. Recorded 2 times. .bkit/core/engine/commands/workflow/worktrees.ts:2374 and 2402 - only a clean detached host worktree is adopted. A desktop app worktree on its own named branch still gets a second worktree in the main checkout, where the host refuses subagent writes. | worktrees.ts setup: adopt the session's own linked worktree for a build, whatever its branch is called. Tracked: [#1258](https://github.com/cbartens/bkit/issues/1258). |
| friction-4 | HIGH | OPEN | `.bkit/core/prompts/bkit-debug-failure-diagnose.md:99-104`, `.bkit/core/workflows/bkit-build.md:49` | The bkit-debug-failure-diagnose subagent is also stopped by the model provider safeguards in the build workflow, three times in a row on 850-unit-integration-tests.. Recorded 2 times. .bkit/core/prompts/bkit-debug-failure-diagnose.md:99-104 and :187-195 still ask for a running record of every hypothesis with a `Reason` entry, the likely (unproven) trigger of [reasoning_extraction]. The workflows also have no route for an agent the provider stops: **Interrupted review** (.bkit/core/workflows/bkit-build.md:49) covers only turn limits and report repair. | Reword the diagnosis prompt to causes checked, evidence and result (#1272), and add one recovery route for a provider-stopped agent in bkit-build.md and bkit-debug.md, which #1272 does not cover. Tracked: [#1272](https://github.com/cbartens/bkit/issues/1272). |
| friction-5 | HIGH | OPEN | `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:104` | A group gate can fail on reused planned tests owned by a later group. Recorded 1 times. A code step still may not edit any planned test (.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:104), and a gate re-run looks for pending takeovers in the current group only. A red caused by a later group's reused test still has no route. | Let the gate re-run in .bkit/core/engine/commands/workflow/decisions.ts see pending takeovers in later groups for the tests that keep the gate red. Tracked: `docs/failures.jsonl` `later-group-takeover-invisible-to-gate-rerun`. |
| friction-6 | HIGH | OPEN | `.bkit/core/workflows/bkit-build.md:885`, `.bkit/core/workflows/bkit-build.md:1042`, `.bkit/core/engine/commands/workflow/steps.ts:2850` | a verify subagent overwrote a live test file with vitest list JSON, and steps finish committed it. Recorded 1 times. .bkit/core/workflows/bkit-build.md:885 and .bkit/core/workflows/bkit-build.md:1042 finish the verify steps without `--docs-only`, the flag .bkit/core/engine/commands/workflow/steps.ts:2850 uses to refuse files outside the logs. A verifier that overwrites a source file still gets it committed. | Pass `--docs-only` on both verify finishes in .bkit/core/workflows/bkit-build.md (already in #1025's plan). Tracked: [#1025](https://github.com/cbartens/bkit/issues/1025). |
| friction-7 | HIGH | OPEN | `.bkit/templates/scripts/ci/bkit-gate-changed.mjs:632`, `.bkit/templates/scripts/ci/bkit-test-awake.mjs:359` | Gate scripts called by absolute path through a symlinked folder do nothing and exit 0, so the gate reads as passed. Recorded 1 times. .bkit/templates/scripts/ci/bkit-gate-changed.mjs:632 and .bkit/templates/scripts/ci/bkit-test-awake.mjs:359 start only when the script path equals its resolved path. Tried with a two-line copy: called by absolute path through a symlinked folder, both conditions are false, so the script does nothing and exits 0. Relative calls work. | Compare real paths (`fs.realpathSync(process.argv[1])`), as .bkit/templates/scripts/secrets/bkit-secrets.mjs:896 does, in every template with this guard. Tracked: `docs/failures.jsonl` `symlink-entrypoint-noop`. |
| friction-8 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/tracker.ts:1762`, `.bkit/core/engine/commands/workflow/locks.ts:179`, `.bkit/core/engine/ledgers/journal.ts:289` | A tracker comment that still lands by its fallback writes a friction row each time, without the real reason. Recorded 728 times. .bkit/core/engine/commands/workflow/tracker.ts:1762 writes a friction row through commentDiagnostic (tracker.ts:1604-1660) every time a step comment cannot take the publication lock, although a standalone comment is then posted. .bkit/core/engine/commands/workflow/locks.ts:179 returns no lock at once when `ps` or the git directory cannot be read, and locks.ts:212-215 does the same when the lock file cannot be written. Repeats for two reasons: (1) nothing limits it to once per run; (2) recurrence() (.bkit/core/engine/ledgers/journal.ts:289, {...prior, ts, ...}) copies the previous row, so version, workflow and reference stay frozen at the first occurrence. Every lock row falls on a day of Codex-run workflows, where .git is read-only (.bkit/core/.bkit/providers.md:64); that cause is likely, not proven, because the row drops the reason. #1145 moves the lock out of .git but keeps the row. | In .bkit/core/engine/commands/workflow/tracker.ts commentDiagnostic: write no friction row when the comment still lands by the fallback (log line only), at most one row per run and stage otherwise, and put the real reason in the description. Return the reason from acquirePublicationLock in .bkit/core/engine/commands/workflow/locks.ts. #1145 then removes the likely cause. Tracked: `docs/failures.jsonl` `tracker-comment-nonfatal-friction`. |
| friction-9 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/status.ts:1440`, `.bkit/core/engine/ledgers/journal.ts:181-203`, `scripts/harvest/bkit-harvest.mjs:1457` | build paused for the owner at build.decision. Recorded 547 times. .bkit/core/engine/commands/workflow/status.ts:1440 still calls recordPause on every owner-pause row, and .bkit/core/engine/ledgers/journal.ts:181-203 (pauseFrictionRow) writes a LOW human-confirm friction row. The pause itself is intended (#802 asked for this logging), but the row only copies what status.jsonl already holds: owner-pause / owner-answer rows that the harvest times per stop (scripts/harvest/bkit-harvest.mjs:1457). It names no feature and no question, so nobody can act on it. | Drop the recordPause call in .bkit/core/engine/commands/workflow/status.ts (and pauseFrictionRow in ledgers/journal.ts, the human-confirm writer text in .bkit/core/.bkit/jsonl.md:319 and the Friction lines), leaving owner waits to status.jsonl and the stats. This reverses #802, so the owner decides; #1012 finding E6 names the duplication, and #1034 deliberately left it alone. Tracked: [#1012](https://github.com/cbartens/bkit/issues/1012). |
| friction-10 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/steps.ts:2581-2611`, `.bkit/core/engine/commands/workflow/steps.ts:313-331` | bkit:generate failed at a code step's finish. Recorded 238 times. The stale-output half is fixed: .bkit/core/engine/commands/workflow/steps.ts:2581-2611 now refuses the step (d953e79b6, #1197). `bkit:generate` still fails often at finish (18 rows on 28 December after that commit), and .bkit/core/engine/commands/workflow/steps.ts:313-331 records only the exit status, never the failing line, so the rows cannot show the cause. bkit's own repo only. | Put the first error line of `bkit:generate` in the friction row (recordGenerateFriction, .bkit/core/engine/commands/workflow/steps.ts:313); then fix the top cause, an off-pin graphify in the build logs read. Tracked: `docs/failures.jsonl` `steps-finish-bkit-generate-exit-1-flaky`. |
| friction-11 | MEDIUM | OPEN | `.bkit/core/prompts/bkit-build-plan-tasks.md:114-115`, `.bkit/core/workflows/bkit-build.md:829` | a code step edited a planned test case. Recorded 127 times. The lock works, but agents still trip it: .bkit/core/prompts/bkit-build-plan-tasks.md:114-115 says not to edit planned tests, and the agent learns which one it touched only from the exit 11 refusal at .bkit/core/workflows/bkit-build.md:829, which costs a full extra agent call. Six entries, 127 recorded times, the latest on 2026-12-28. | Have the check the agents already run before handing back (bkit tests changed, .bkit/core/engine/commands/workflow/tests-changed.ts) name any locked planned test they changed, so they restore it in the same turn. #1316 covers the case where the planned test itself is wrong. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-12 | MEDIUM | OPEN | `.bkit/core/engine/commands/lib.ts:705`, `.bkit/core/engine/ledgers/status.ts:1284` | bkit status invocation threw an unhandled error. Recorded 41 times. .bkit/core/engine/commands/lib.ts:705 calls privateDir, which runs mkdir and chmod with no error handling (.bkit/core/engine/ledgers/status.ts:1284). The local Codex session logs show the cause: EPERM on .git/bkit-outbox, because Codex's sandbox keeps .git read-only. The permission profile that prevents it is documented (providers.md) but has to be added by hand; no such error in the local logs after 2026-12-17. | Have install and upgrade write the Codex permission profile (#1282), and turn the privateDir failure in .bkit/core/engine/ledgers/status.ts into a CommandError that names it. Separately, keep the error's first line in the row in .bkit/core/engine/ledgers/journal.ts:153 (#1034). Tracked: [#1282](https://github.com/cbartens/bkit/issues/1282). |
| friction-13 | MEDIUM | OPEN | `.claude/commands/manage.md:478`, `.bkit/core/engine/commands/workflow/tests.ts:2607`, `.bkit/core/workflows/bkit-build.md:141` | Group 4 gaps-fix subagent overran its 20-minute fallback timer twice while machine load was 36-41. Recorded 10 times. .claude/commands/manage.md:478 (v6.4.0) still gives every helper a flat 20-minute timer. .bkit/core/engine/commands/workflow/tests.ts:2607 credits back only waits for the tests lock, and .bkit/core/workflows/bkit-build.md:141 says running time uses up the budget, so a helper slowed by machine load or by its own long test run is still stopped mid-work. #1052 fixed only the lock-wait part. | Let the timer extend while the helper shows progress (new log lines, changed files or a running test), and credit load waits as well as lock waits, in tests progress (.bkit/core/engine/commands/workflow/tests.ts). Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-14 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/tracker.ts:213-216` | A rejected BKIT_GH_TOKEN stops every tracker read, because the GitHub MCP fallback uses the same token. Recorded 10 times. .bkit/core/engine/commands/workflow/tracker.ts:213-216 (ghEnv) always replaces gh's own sign-in with BKIT_GH_TOKEN when it is set. A stale token gives HTTP 401 and exit 80, and the written fallback, the GitHub MCP, uses the same token and fails too. Two searches (keyring, GH_TOKEN) found no retry without the token. The stale token itself is the user's setup; the dead end is bkit's. | In .bkit/core/engine/commands/workflow/tracker.ts, on a 401 with BKIT_GH_TOKEN set, retry once with gh's own sign-in, or print "BKIT_GH_TOKEN was rejected: rotate it and restart the host" with the exact command. Tracked: `docs/failures.jsonl` `github-token-rejected-no-fallback`. |
| friction-15 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/worktrees.ts:2680` | A new worktree has no built workspace packages, so its first typecheck or gate fails without a source change. Recorded 9 times. .bkit/core/engine/commands/workflow/worktrees.ts:2680 - setup only installs dependencies. Nothing builds the workspace packages or runs a consumer script, so the first typecheck or test fails on missing packages/*/dist. | worktrees.ts setup: after the install, run a declared consumer script (for example a new bkit:worktree:setup in package.json) and fail setup if it fails. Tracked: `docs/failures.jsonl` `fresh-worktree-packages-not-built`. |
| friction-16 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/steps.ts:2665` | a hand commit to a planned test leaves the engine's fingerprint stale, so every later tests step is refused with exit 11 and blames itself. Recorded 6 times. .bkit/core/engine/commands/workflow/steps.ts:2665 compares an earlier task's test with its recorded lines, not with the step's start commit. A hand commit or a dev merge that changed the test is still blamed on the tests step (exit 11). | In .bkit/core/engine/commands/workflow/steps.ts:2665 ignore planned-test changes already committed before the step started, or add a verb that records them. Tracked: `docs/failures.jsonl` `planned-test-lock-treats-dev-merge-edit-as-tests-step-edit`. |
| friction-17 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-build.md:907-909`, `.bkit/core/engine/commands/workflow/loops.ts:247-256`, `.bkit/core/.bkit/workflows.md:1374` | Holistic gate went red on two tests outside the branch while another build ran database tests on the shared database without the lock. Recorded 5 times. .bkit/core/workflows/bkit-build.md:907-909 and .bkit/core/engine/commands/workflow/loops.ts:247-256 know only pass or fail: a first red from the environment or a known flake still records FAIL and starts a fix round. A re-run without spending a round exists only after an owner pause (#1038). Also .bkit/core/.bkit/workflows.md:1374 keeps per-file runs out of the tests lock. | Add one bounded, recorded 'environment, run again' outcome for a red gate in .bkit/core/engine/commands/workflow/loops.ts and .bkit/core/workflows/bkit-build.md:907. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-18 | MEDIUM | OPEN | `.bkit/core/prompts/bkit-build-plan-tasks.md:129` | code helper started a full bkit tests changed gate run in the background although its brief forbade gate-level runs, and handed back with it still holding the shared tests lock. Recorded 4 times. .bkit/core/prompts/bkit-build-plan-tasks.md:129 still tells the code helper to run `bkit tests changed --fallback=bkit:gate:static`, the changed-files gate, which overrides a narrower brief and repeats the group gate. | Replace step 10 in .bkit/core/prompts/bkit-build-plan-tasks.md:129 with the tasks' own test files plus lint and types on changed files, and forbid handing back while its own run is alive. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-19 | MEDIUM | OPEN | `.bkit/core/prompts/bkit-plan-review-2.md:14`, `.bkit/core/workflows/bkit-plan.md:48` | plan-review-2 produced no report on two runs. Recorded 4 times. .bkit/core/prompts/bkit-plan-review-2.md:14 still sets maxTurns 100. .bkit/core/workflows/bkit-plan.md:48 now resumes each interrupted reviewer once (703fcf9c6), which covers one stop. A second stop of the same reviewer, as in this row, goes to the Failure Path. | Raise maxTurns for bkit-plan-review-2 in .bkit/core/prompts/bkit-plan-review-2.md to 200, or have it write each finding to its report as it goes. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-20 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-ship.md:374-391`, `.bkit/core/engine/commands/workflow/prs.ts:641` | Ship Step 2 waits for CI on a newly opened PR that conflicts with dev, so no run ever starts. Recorded 3 times. .bkit/core/workflows/bkit-ship.md:374-391 (Step 2 sub-step 5) waits 120 s for CI on the PR it just opened. GitHub starts no pull_request run while the PR conflicts, and the no-run exit goes to the Failure Path. Nothing in Step 2 reads `mergeable`; only the merge step does (.bkit/core/engine/commands/workflow/prs.ts:641). #1005 reworks this step but does not mention conflicts. | In .bkit/core/workflows/bkit-ship.md Step 2 sub-step 5: when the new PR is CONFLICTING, skip the CI wait and go to Step 4 (Integrate). Could be added to #1005. Tracked: `docs/failures.jsonl` `ship-entry-ci-on-conflicting-pr`. |
| friction-21 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/step-table.ts:66` | a resume that re-runs Step 3 moves the resume point back to Step 4. Recorded 3 times. .bkit/core/engine/commands/workflow/step-table.ts:66 - build-branch-sync is not marked setup, so a second Step 3 row on resume moves the resume point back to Step 4. bkit-build.md:50 says only Steps 1-2 run again, but that text was already there when this happened. | step-table.ts: mark build-branch-sync setup: true, so a repeated row never moves the resume point. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-22 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/tests.ts` | Gates started from an agent shell do not go through direnv, so tests that check env values fail before testing anything. Recorded 3 times. .bkit/core/engine/commands/workflow/tests.ts and junit.ts hold no direnv call (grep for "direnv" and "direnv exec" across the engine finds only worktrees.ts:1721), so a gate started from an agent shell without the env files still fails its env-checked tests. | tests.ts and ci/push-gate.ts: when .envrc exists and direnv is installed, start the gate through "direnv exec .", as the pre-push hook does. Tracked: `docs/failures.jsonl` `gate-started-without-direnv`. |
| friction-23 | MEDIUM | OPEN | `.bkit/core/engine/ledgers/journal.ts:153` | bkit tests run threw an unhandled error. Recorded 3 times. .bkit/core/engine/ledgers/journal.ts:153 writes only 'threw an unhandled error' with no error text, so neither cause can be found from the row. | Add the scrubbed first line of the error to `frictionRow` in .bkit/core/engine/ledgers/journal.ts:148. Tracked: [#1034](https://github.com/cbartens/bkit/issues/1034). |
| friction-24 | MEDIUM | OPEN | `.bkit/core/engine/render/hosts.ts:639`, `.agents/plugins/bkit/skills/manage/SKILL.md:85` | On Antigravity nothing checks that a helper's pinned model is still offered before the start, so a withdrawn model stops the run. Recorded 2 times. .bkit/core/engine/render/hosts.ts:639 starts a helper with its pinned <model>-<effort> through swarm and, when that cannot start, says to report it and leave the role pending. Nothing checks the pin against swarm(action="models") for helpers; only the manage prompt does that, for workers (.agents/plugins/bkit/skills/manage/SKILL.md:85). The model outage itself is Google's. | In ANTIGRAVITY_SUBAGENT_PROTOCOL (.bkit/core/engine/render/hosts.ts), check the pin against the live model list before the spawn and name one allowed fallback, recorded in the step. The no-silent-fallback rule is deliberate, so the owner picks the fallback. Tracked: `docs/failures.jsonl` `antigravity-model-unavailable`. |
| friction-25 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-build.md:546`, `.bkit/core/engine/commands/workflow/ledgers.ts` | Pre-worktree bookkeeping scope would commit an unrelated dirty ledger. Recorded 2 times. .bkit/core/workflows/bkit-build.md:546 commits with --scope=core, and .bkit/core/engine/commands/workflow/ledgers.ts bookPathspecs includes docs/*.jsonl, so another task's uncommitted ledger rows in the main checkout are still swept into this run's commit. | ledgers.ts: limit the pre-worktree commit to the run's own rows and log folder. Tracked: [#1034](https://github.com/cbartens/bkit/issues/1034). |
| friction-26 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/tests.ts:3735-3765` | Planned tests were not type-checked until the holistic gate, and no code step may correct them. Recorded 2 times. .bkit/core/engine/commands/workflow/tests.ts:3735-3765 only lints planned test files at the red step (`bkit:lint:file`, when declared). Nothing type-checks them until a later gate. | Type-check the tests step's files at `tests red` (.bkit/core/engine/commands/workflow/tests.ts:3735), so a type error returns to the tests step. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-27 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/steps.ts:359-363` | the build-failure-remediate finish does not run the planned-test check, so a fix step can rewrite a ticked task's planned test with no exit 11, no takeover task and no build-takeover row. Recorded 2 times. .bkit/core/engine/commands/workflow/steps.ts:359-363 lists the code steps that run the planned-test lock, and `build-failure-remediate` is not in it. That step can still rewrite a planned test with no refusal and no record. | Add `build-failure-remediate` to `CODE_STEPS` in .bkit/core/engine/commands/workflow/steps.ts:359 and pass `--plan` on its finish in .bkit/core/workflows/bkit-build.md:1271. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-28 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-build.md` | build has no way to end a run on a decision before its first Decision Pause. Recorded 2 times. .bkit/core/workflows/bkit-build.md's only stop on a decision is inside the Decision Pause (:209-440), which opens on a used-up limit or a gap. A decision changed before that can end the run only through the Failure Path, which marks the issue as failed. #1375 plans a pause command but does not name this case. | Let the planned bkit workflows pause (#1375) end a build at any step when the plan has to change, and route to it from bkit-build.md. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-29 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/tests.ts:252` | the holistic gate's "since the newest passing run" measures from a commit that a resume rebase removed from history. Recorded 2 times. .bkit/core/engine/commands/workflow/tests.ts:252 - newestPass accepts any passing snapshot that still exists, with no check that the branch was rebased since, so the gate still lists dev's own files as changed. | tests.ts newestPass: skip a pass recorded before the latest rebase row and fall back to --changed-since. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-30 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-ship.md:600` | Ship Step 6.2 mandates appending a SHIPPED feature/roadmap row before the summary verdict routes; a FAIL verdict then goes to the Failure Path, leaving the ledger and docs/roadmap.md recording SHIPPED for an unmerged feature, and re-running the block after a finish reask duplicates the row. Recorded 1 times. .bkit/core/workflows/bkit-ship.md:600 still runs `roadmap feature --workflow=ship --strict` (writes SHIPPED) before the summary verdict is read at :606 and routed to the Failure Path in sub-step 6. No later step corrects the row. #1277 (retire the roadmap) names this call. | Move the `roadmap feature` call in .bkit/core/workflows/bkit-ship.md Step 6 below the PASS/CONCERNS route, or remove it with #1277. Tracked: [#1277](https://github.com/cbartens/bkit/issues/1277). |
| friction-31 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-design.md:472` | A design-review FAIL verdict terminates the run with no path to Apply Review, so a draft with fixable CRITICALs forces a full re-run. Recorded 1 times. .bkit/core/workflows/bkit-design.md:472 sends any design-review FAIL straight to the Failure Path. The plan workflow applies a fixable FAIL and reviews once more; design has no such route, and nothing checks a FAIL whose CRITICALs all have a stated fix. | Give .bkit/core/workflows/bkit-design.md Step 6 the plan workflow's route: a FAIL that a design edit fixes goes to Apply Review and gets one re-review. Tracked: `docs/failures.jsonl` `design-review-fail-no-repair`. |
| friction-32 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-build.md:1465`, `.bkit/issues.js`, `docs/roadmap.md` | build Step 15's roadmap mirror commits the roadmap row to dev while the run's PR is still open, so the PR reports CONFLICTING against dev. Recorded 1 times. .bkit/core/workflows/bkit-build.md:1465 still runs roadmap mirror (the phase row lands on dev) before the run's PR is opened. .gitattributes:21-22 sets merge=union for .bkit/issues.jsonl and docs/roadmap.md, but that only helps local merges; GitHub's own merge check does not use it, so the PR can still show a conflict. | Remove the roadmap mirror call from .bkit/core/workflows/bkit-build.md when docs/roadmap.md and .bkit/issues.jsonl are retired (#1277). Tracked: [#1277](https://github.com/cbartens/bkit/issues/1277). |
| friction-33 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/ledgers.ts:166`, `.bkit/core/workflows/bkit-ship.md` | Ship's docs sync edits .bkit doc files that ship's bookkeeping commit does not include, so they stay uncommitted. Recorded 1 times. .bkit/core/engine/commands/workflow/ledgers.ts:166 stages only docs/*.md plus the repo's ciSkipPaths for --scope=pr; bkit's own ciSkipPaths holds CHANGELOG.md and README.md, so .bkit/* doc edits by the docs sync stay uncommitted. .bkit/core/workflows/bkit-ship.md Step 8 (:663-680) has no check for left-over edits. | In .bkit/core/workflows/bkit-ship.md Step 8, commit the paths the docs-sync step reported (or stop on left-over edits) instead of relying on the fixed list in .bkit/core/engine/commands/workflow/ledgers.ts. Tracked: `docs/failures.jsonl` `ship-docs-sync-commit-scope`. |
| friction-34 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/branches.ts:3046` | ship Step 13 `branches sync-dev` silently skipped because the main checkout was left bare. Recorded 1 times. .bkit/core/engine/commands/workflow/branches.ts:3046 - sync-dev still exits 0 with devLocal "skipped" and only logs it, so ship reports success with local dev left behind. | branches.ts syncDevVerb: return a distinct result that ship shows in its summary. Tracked: [#849](https://github.com/cbartens/bkit/issues/849). |
| friction-35 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-ship.md:661-680`, `.bkit/core/prompts/bkit-ship-update-docs.md` | ship docs sync edits a docs table row with padding, so the Step 8 bookkeeping push is refused by format:tables:check. Recorded 1 times. .bkit/core/workflows/bkit-ship.md:661-680 (Step 8): any refused push other than exit 81 goes to the Failure Path. No step formats the docs that .bkit/core/prompts/bkit-ship-update-docs.md edited, so a padded table row can still end the run. | Run the repo's table formatter on the edited docs before the commit in .bkit/core/workflows/bkit-ship.md Step 8. Tracked: `docs/failures.jsonl` `ship-bookkeeping-push-refused`. |
| friction-36 | MEDIUM | OPEN | `.agents/rules.md:110`, `.bkit/core/hooks/guardrails-tiers.js:221` | No rule or guard stops a helper from deleting a local git tag, which every worktree of the clone shares. Recorded 1 times. Nothing stops it. .agents/rules.md:110 (Destructive git) does not name tags; searches for "git tag" and "tag -d" found nothing in the rules, prompts or .bkit/core/.bkit docs, and .bkit/core/hooks/guardrails-tiers.js:221 covers only pushing a release tag. | Name local tag and branch deletion in the Destructive git rule (.bkit/core/.agents/rules.md): test a tagless clone in a scratch clone. Tracked: `docs/failures.jsonl` `shared-git-tag-delete`. |
| friction-37 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/fids.ts:1033` | plan-stale-main-omits-current-design. Recorded 1 times. .bkit/core/engine/commands/workflow/fids.ts:1033 - "fids design" looks only in the current working tree, so a design landed on origin/dev is reported as absent when local dev is behind, and bkit-plan.md:197 then plans without it. | fids.ts design verb: also read origin/dev after a fetch, or stop when the design exists only there. Tracked: [#1009](https://github.com/cbartens/bkit/issues/1009). |
| friction-38 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/tests.ts:4067-4119`, `.bkit/core/workflows/bkit-build.md:325-327` | tests green lists the TEST FIRST tests of an accepted, unfixable challenge task as unproven, so each such task asks the owner twice. Recorded 1 times. .bkit/core/engine/commands/workflow/tests.ts:4067-4119 audits every TEST FIRST test and never checks whether the task was accepted; .bkit/core/workflows/bkit-build.md:325-327 only ticks an accepted challenge task and writes no TEST EXCEPTION. The owner is still asked again at Step 15. #1299 fixed only the follow-up gap after a TEST EXCEPTION. | In `tests green` (.bkit/core/engine/commands/workflow/tests.ts:4067) skip the tests of tasks a decision file records as accepted. Tracked: `docs/failures.jsonl` `accepted-task-still-audited`. |
| friction-39 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/challenge.ts:754`, `.bkit/core/workflows/bkit-build.md`, `.claude/commands/manage.md` | a review finding from outside the build's own reviewers has no route into the build workflow. Recorded 1 times. Only the two challenge reports enter .bkit/core/engine/commands/workflow/challenge.ts:754, and Decision Pause fix tasks come only from the build's own questions. Neither .bkit/core/workflows/bkit-build.md nor .claude/commands/manage.md has a step that turns a finding from the orchestrator, manager or an outside reviewer into a fix task; it still has to be slipped into a reviewer's context by hand. | Let challenge merge take an extra findings file (for example --extra) in .bkit/core/engine/commands/workflow/challenge.ts, and name it in bkit-build.md Step 11. Tracked: `docs/failures.jsonl` `outside-finding-no-route`. |
| friction-40 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/tasks.ts:1008-1016` | bkit tasks currency prints a shared file's full diff again under every task, which can stall the plan-current helper. Recorded 1 times. .bkit/core/engine/commands/workflow/tasks.ts:1008-1016 still prints the full diff of every matched path under each task, so a file shared by many tasks is repeated for each one. | Print each changed file's diff once in .bkit/core/engine/commands/workflow/tasks.ts and have the tasks refer to it by path. Tracked: `docs/failures.jsonl` `currency-duplicate-hunks`. |
| friction-41 | MEDIUM | OPEN | `.bkit/core/prompts/bkit-plan-review-1.md:90`, `.bkit/core/engine/commands/workflow/tests.ts:1421`, `.bkit/core/workflows/bkit-build.md:916-925` | A build has no route for a red test that only a later task group can clear. Recorded 1 times. The plan reviewer is told to flag this (.bkit/core/prompts/bkit-plan-review-1.md:90, since 1 November, before this row), but it was missed. `tests plan-check` (.bkit/core/engine/commands/workflow/tests.ts:1421) has no such check, and .bkit/core/workflows/bkit-build.md:916-925 has no route for a red that only a later group clears. | Give a red gate whose failing test a later group's task names a recorded route in .bkit/core/workflows/bkit-build.md:916, instead of a fix round. Tracked: `docs/failures.jsonl` `cross-group-test-dependency`. |
| friction-42 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-build.md:421-426` | the Stop route ends at step 8 and skips the step 9 lock release, so a resume in the same session is locked out for 30 minutes. Recorded 1 times. .bkit/core/workflows/bkit-build.md:421-426 says every Stop ends by releasing the lock, but v6.2.0 already said so in near-identical words and the agent still skipped it. The release remains a separate prose step. | Release the lock inside the engine call that ends a paused run (#1375). Tracked: [#1375](https://github.com/cbartens/bkit/issues/1375). |
| friction-43 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/test-identity.ts:461` | planned test names 'A › B' read as missing when written as nested describe/it. Recorded 1 times. .bkit/core/engine/commands/workflow/test-identity.ts:461 matches a planned name exactly or as a suffix, so `A › B` never matches a reported `A > B`, and `tests plan-check` accepts the wrong separator. | Refuse `›` in TEST FIRST names in `checkPlanText` (.bkit/core/engine/commands/workflow/tests.ts:1421), as proposed on #1162. Tracked: `docs/failures.jsonl` `plan-check-accepts-unmatchable-suite-separator`. |
| friction-44 | MEDIUM | OPEN | `.bkit/core/prompts/bkit-build-install-skills.md`, `.bkit/core/workflows/bkit-build.md:732` | The build's install-skills step can install a skill from an unverified personal repo, and nothing checks it. Recorded 1 times. The bar is prompt text only: .bkit/core/prompts/bkit-build-install-skills.md step 6 says never to accept an unverified personal repo, and the agent ignored it. The finish step (.bkit/core/workflows/bkit-build.md:732) checks the report file, not skills-lock.json, and there is no route to undo a bad install. | Have `steps finish` for build-install-skills compare skills-lock.json with the step's start: refuse a new source outside the approved list and any change to existing entries. Tracked: `docs/failures.jsonl` `skill-install-bar-unchecked`. |
| friction-45 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/steps.ts:2718-2730`, `.bkit/core/workflows/bkit-build.md` | A plan task with an owner-approved bkit.workflows edit in package.json cannot be committed by the build: steps finish exits 13 (EXIT_WORKFLOWS_CHANGED) and the workflow has no route for it. Recorded 1 times. .bkit/core/engine/commands/workflow/steps.ts:2718-2730 refuses any step commit that changes bkit.workflows in package.json (exit 13), with no exception for an owner-approved plan task. .bkit/core/workflows/bkit-build.md never mentions exit 13, and tests plan-check does not warn about such a task, so the build finds out only at commit time. | Have tests plan-check (.bkit/core/engine/commands/workflow/tests.ts) refuse a task that edits bkit.workflows, naming the way to make that edit, and route exit 13 in bkit-build.md. Tracked: `docs/failures.jsonl` `approved-settings-edit-blocked`. |
| friction-46 | MEDIUM | OPEN | `.bkit/core/.bkit/workflows.md:1166`, `.claude/commands/manage.md:194` | Two texts disagree on who answers a build plan review with `ask: true` in a managed run: .bkit/workflows.md says the manager, the manage prompt says only the owner. Recorded 1 times. .bkit/core/.bkit/workflows.md:1166 gives `ask:build.plan` to the manager, while .claude/commands/manage.md:194 (v6.4.0) says to ask the owner and never answer it as the manager. The other four manage prompts match the Claude one. | Align § Decisions and worker pauses step 4 of the five manage prompts with the authority table; #1376 already names this contradiction and the owner decision behind it. Tracked: [#1376](https://github.com/cbartens/bkit/issues/1376). |
| friction-47 | MEDIUM | OPEN | `.bkit/core/engine/ledgers/telemetry.ts:936` | A decision row that an orchestrator appends through a manual utility invocation is stored with `decided.by: owner`, and an agent then has no command to correct it. Recorded 1 times. .bkit/core/engine/ledgers/telemetry.ts:936 (decidedByWriter) returns owner for any row that names no subagent, and :2022 enforces it. An orchestrator's own wording is therefore stored as the owner's decision, and the engine then refuses to let the agent correct it. | Default to agent in decidedByWriter (.bkit/core/engine/ledgers/telemetry.ts), and record owner only when the owner's words are supplied. Tracked: `docs/failures.jsonl` `agent-decision-recorded-as-owner`. |
| friction-48 | MEDIUM | OPEN | `.bkit/templates/scripts/ci/bkit-gate-changed.mjs:527-541`, `scripts/gate/bkit-gate-changed.mjs:723-733` | The changed-file gate runs every test file twice that both imports and names a changed file, because its `named` stage does not leave out what its `related` stage has just run. Recorded 1 times. .bkit/templates/scripts/ci/bkit-gate-changed.mjs:527-541 builds the `named` list without leaving out files the `related` run just ran; scripts/gate/bkit-gate-changed.mjs:723-733 does the same. | Take files a passing `related` run reported out of the `named` batch, in both copies. This changes a check, so the owner must approve it. Tracked: `docs/failures.jsonl` `gate-runs-tests-twice`. |
| friction-49 | MEDIUM | OPEN | `.bkit/core/engine/ledgers/journal.ts:153`, `.bkit/core/engine/commands/lib.ts:887` | An unhandled engine error writes a friction row without the error text, so its cause cannot be found. Recorded 1 times. The original error cannot be recovered: .bkit/core/engine/ledgers/journal.ts:153 writes only "threw an unhandled error", and .bkit/core/engine/commands/lib.ts:887 passes no message to frictionRow. Open part is the missing reason; whether the underlying `bkit tests run` crash still exists is unknown. | Pass the redacted first line of the error to frictionRow in .bkit/core/engine/commands/lib.ts and put it in the description (.bkit/core/engine/ledgers/journal.ts). Tracked: `docs/failures.jsonl` `engine-friction-row-drops-reason`. |
| friction-50 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-ship.md:320`, `.bkit/core/engine/commands/workflow/branches.ts:2745` | Ship Step 2 push is blocked by the capability-register check once the branch has an open PR, before Step 4 can regenerate the register. Recorded 1 times. .bkit/core/workflows/bkit-ship.md:320 - Step 2 pushes the reconciled branch, but the merge of dev and bkit:generate run only in Step 4. .bkit/core/engine/commands/workflow/branches.ts:2745 regenerates only when the remote feature branch had to be merged, so a stale register is still refused by the hook. | branches.ts reconcileFeature: run bkit:generate and commit its output before returning, even when no merge was needed. Tracked: `docs/failures.jsonl` `ship-push-before-generate`. |
| friction-51 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-ship.md`, `.bkit/core/engine/commands/workflow/runs.ts:1581-1595` | Ship Step 12 sends a squash-commit CI run that a job time limit cancelled to the Failure Path, with no route to re-run it. Recorded 1 times. .bkit/core/workflows/bkit-ship.md Step 12 sub-step 1 (:938-952) sends exit 12 to the Failure Path with /bkit-debug and every other code to the plain Failure Path. .bkit/core/engine/commands/workflow/runs.ts:1581-1595 only tells a cancelled capstone from a failed one, so a run whose job was cancelled by a time limit looks like red code. No re-run route. | Have `runs gate` (.bkit/core/engine/commands/workflow/runs.ts) report cancelled or timed-out jobs separately, and add one re-run of the failed jobs in .bkit/core/workflows/bkit-ship.md Step 12. Tracked: `docs/failures.jsonl` `ship-close-cancelled-squash-ci`. |
| friction-52 | MEDIUM | OPEN | `.bkit/core/prompts/bkit-build-plan-tasks.md:107`, `.agents/rules.md:140` | The build's code prompt logs BLOCKED for a missing secret without naming the direnv probe, so a set secret can read as missing. Recorded 1 times. .bkit/core/prompts/bkit-build-plan-tasks.md:107 tells the agent to log BLOCKED for a missing secret without naming the direnv probe. The probe is in .agents/rules.md:140, but the prompt sends the agent only to the part of that file after bkit:end. | bkit-build-plan-tasks.md: add the "Check secrets first" clause that bkit-design-spike.md:54 already carries. Tracked: `docs/failures.jsonl` `code-prompt-blocked-without-direnv-probe`. |
| friction-53 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/runs.ts:2680-2696`, `.bkit/core/workflows/bkit-ship.md:305-322` | A ship run whose pull request the owner squash-merged by hand while the run waited at the merge gate has no route to Step 11: the gate answers stale base (exit 19) and routes to Step 3, whose push would recreate the deleted feature branch.. Recorded 1 times. .bkit/core/engine/commands/workflow/runs.ts:2680-2696: the ship gate checks the base before anything else and answers stale base; two searches (MERGED, mergeStateStatus) find no merged-PR check in runs.ts. The route returns to Step 3. On resume, .bkit/core/workflows/bkit-ship.md:305-322 pushes the branch before it looks for a merged PR, which would recreate a deleted branch. | In .bkit/core/engine/commands/workflow/runs.ts gate, return an "already merged" result when the PR state is MERGED and route it to Step 11 in .bkit/core/workflows/bkit-ship.md; in Step 2 look for a merged PR before the push. Tracked: `docs/failures.jsonl` `ship-pr-merged-by-hand`. |
| friction-54 | MEDIUM | OPEN | `.bkit/core/prompts/bkit-design-spike.md:34`, `.bkit/templates/slop-scan.config.js` | A design spike's probe code under docs/plans/**/spike/ is read by the slop and dead-code gates, which refuse the push. Recorded 1 times. .bkit/core/prompts/bkit-design-spike.md:34 keeps probe code under the tracked logs folder, and .bkit/templates/slop-scan.config.json:2 does not ignore it. Design no longer pushes its branch, but the code still lands on dev, where dead-code and slop gates read it. | slop-scan.config.json template: ignore docs/plans/**/spike/**, and say in templates.md to add the same to knip. Tracked: `docs/failures.jsonl` `spike-code-reds-gates`. |
| friction-55 | MEDIUM | OPEN | `.bkit/core/engine/commands/land.ts:224` | bkit branches land always runs git push origin dev, so a land the owner wanted kept local had to be run with the push URL pointed at a nonexistent path. Recorded 1 times. .bkit/core/engine/commands/land.ts:224 - a landing always ends in a push to dev. Other sessions' commits no longer ride along, but there is still no way to keep a landing local. | branches.ts land: the local landing target described in #937. Tracked: [#937](https://github.com/cbartens/bkit/issues/937). |
| friction-56 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-debug.md:213`, `.bkit/core/workflows/bkit-debug.md:122` | bkit workflows has no stop or pause verb, so an owner stopping a run mid-step goes through workflows fail: a workflow-failed row, the bkit:failed label and a Workflow Failure comment. Recorded 1 times. Fixed for the fix-loop question: .bkit/core/workflows/bkit-debug.md:213 keeps the run IN_PROGRESS on an owner Stop. Still open for a stop in the middle of any other step: the only written ending is `workflows fail` (.bkit/core/workflows/bkit-debug.md:122), and there is no pause command. | Add `bkit workflows pause` as #1375 plans. Tracked: [#1375](https://github.com/cbartens/bkit/issues/1375). |
| friction-57 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/plan-versions.ts:12`, `.bkit/core/engine/commands/workflow/workflows.ts:3309`, `.bkit/core/engine/commands/workflow/workflows.ts:2473` | Promote picks the highest-numbered plan draft in the folder, even when an older run left it. Recorded 1 times. .bkit/core/engine/commands/workflow/plan-versions.ts:12 picks the highest version number in the folder, whichever run wrote it, and .bkit/core/engine/commands/workflow/workflows.ts:3309 uses that for promote. Current plan runs write only v1 and v2, so it bites when an older bkit left a v3 or v4 plan draft. Only build runs move earlier files away (.bkit/core/engine/commands/workflow/workflows.ts:2473). | Move an earlier run's plan and design drafts aside when a new run starts, in .bkit/core/engine/commands/workflow/workflows.ts, as it does for build files. Tracked: `docs/failures.jsonl` `promote-picks-stale-draft`. |
| friction-58 | MEDIUM | OPEN | `.bkit/core/docs/templates/bkit-plan.md:93`, `.bkit/core/prompts/bkit-build-plan-tasks.md:83` | A plan task that writes to production reaches the build without the owner being asked. Recorded 1 times. A task that writes to production still reaches the build without the owner being asked. The plan template has a line only for sensitive files (.bkit/core/docs/templates/bkit-plan.md:93), and .bkit/core/prompts/bkit-build-plan-tasks.md:83 forbids a production data write without approval but gives it no `BLOCKED` route like the one for sensitive files at :106. | Have bkit-plan-generate list each production write next to `Sensitive-file changes` in the plan template, so the owner approves it at the plan review. Tracked: `docs/failures.jsonl` `production-write-task-not-routed`. |
| friction-59 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/plan-blocks.ts:149` | plan-check splits Reuse Inventory cells on an escaped \| and misreads the Decision column. Recorded 1 times. .bkit/core/engine/commands/workflow/plan-blocks.ts:149 still splits a table row on every "\|", including an escaped one, so the columns shift. | Split only on unescaped pipes in tableCells (.bkit/core/engine/commands/workflow/plan-blocks.ts), as audit-report.ts:223 does. Tracked: `docs/deferrals.jsonl` `1178-plans-carry-issue-challenge-low-bkit-core-engine-commands-workflow-plan-blocks-ts-138`. |
| friction-60 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/tests.ts:3800`, `.bkit/core/engine/commands/workflow/test-identity.ts:78` | a taken-over test whose code is already in HEAD can never be proven red. Recorded 1 times. .bkit/core/engine/commands/workflow/tests.ts:3800 still records such a test as `taken-over`, not proven failing. It is not forced to the owner, though: .bkit/core/engine/commands/workflow/test-identity.ts:78 counts that state as proven, as v6.3.0 did, so today nobody is asked at all. | Run the automatic pre-fix replay (`tests replay`) for `taken-over` tests too; #927 covers proof on older code. Tracked: `docs/failures.jsonl` `takeover-test-never-required-red`. |
| friction-61 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/summary-findings.ts:35-41` | summary-findings.js ignores build-decision Fix task mappings on challenge overflow and ignores passing holistic verify after group takeover. Recorded 1 times. .bkit/core/engine/commands/workflow/summary-findings.ts:35-41 (taskVerified) accepts only a passing verify of the task's own group and ignores a later whole-plan verify. Overflow findings still need a plan task with exactly matching title, severity and location (:455). Fixed findings are then reported as unresolved. | Accept a later passing build-plan-verify-holistic in taskVerified, and use the decision file's Fix task mapping, in .bkit/core/engine/commands/workflow/summary-findings.ts. Tracked: `docs/failures.jsonl` `summary-finding-unresolved`. |
| friction-62 | LOW | OPEN | `.bkit/core/engine/ledgers/journal.ts:289` | A repeated friction row keeps the first occurrence's test name, bkit version and commit, so repeats cannot be told apart. Recorded 47 times. The exit 11 refusal is intended. The logger is wrong: .bkit/core/engine/ledgers/journal.ts:289 copies the first row on every repeat, so all repeats show the first occurrence's test name, bkit version and commit. | In `recurrence()` (.bkit/core/engine/ledgers/journal.ts:272) take `description`, `bkit` and `run` from the new row. #1144 rewrites the same function's counts but does not cover this. Tracked: `docs/failures.jsonl` `recurrence-row-keeps-first-text`. |
| friction-63 | LOW | OPEN | `.bkit/core/engine/commands/ci/ci.ts:1057`, `.bkit/core/engine/commands/lib.ts:1031` | bkit ci push-gate exited 75. Recorded 11 times. .bkit/core/engine/commands/ci/ci.ts:1057 - push-gate declares no exitCodes although its summary says 75, 73 and 124 can mean the lock wrapper gave up, so .bkit/core/engine/commands/lib.ts:1031 logs each lock wait (75) or killed run (143) as a tool failure. | ci.ts push-gate: declare 73, 75, 124 and 143 in exitCodes so they are not written as friction. Tracked: [#1034](https://github.com/cbartens/bkit/issues/1034). |
| friction-64 | LOW | OPEN | `.bkit/core/engine/ledgers/status.ts:879`, `.bkit/core/.bkit/workflows.md:315` | design paused for the owner at design.Q3 clashes with decision 1276-add-your-mobile-task-stays-and-depends-on-sms-255 (found after the brainstorm). Recorded 10 times. The pause reason is free text: .bkit/core/engine/ledgers/status.ts:879 returns no problems for any owner-pause row, so a run put a whole question in `reason` and it became its own friction key (journal.ts:191-195). The allowed reasons are only listed in prose at .bkit/core/.bkit/workflows.md:315. | In .bkit/core/engine/ledgers/status.ts, refuse an owner-pause `reason` outside the documented list with a usage error naming the allowed values (already planned in #1034, entries 8-10). Tracked: [#1034](https://github.com/cbartens/bkit/issues/1034). |
| friction-65 | LOW | OPEN | `.bkit/core/prompts/bkit-build-plan-tasks.md:58` | A build subagent edited engine source with a Python string-replace script instead of the edit tool. Recorded 3 times. The rule is in the prompt (.bkit/core/prompts/bkit-build-plan-tasks.md:58, Edit tools) but nothing stops a scripted source edit: the hook only prints an advisory. Seen again on 6.3.0. | Measure the rate, then turn the advisory into a check (#1326; ledger row 958-agents-edit-source-files-through-the-shell). Tracked: [#1326](https://github.com/cbartens/bkit/issues/1326). |
| friction-66 | LOW | OPEN | `.bkit/core/engine/commands/workflow/decisions.ts:790` | decisions apply --by=rerun always credits the owner. Recorded 3 times. .bkit/core/engine/commands/workflow/decisions.ts:790 - the re-run answer always reads "the owner resumed the run", even when the next line records it as the manager's. | decisions.ts answerRerun: name the owner or the manager from the same check that sets who answered. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-67 | LOW | OPEN | `.bkit/core/workflows/bkit-build.md:139`, `.agents/plugins/bkit/skills/manage/SKILL.md:100`, `.bkit/core/engine/render/hosts.ts:639` | Nothing tells an Antigravity helper not to wait on the swarm while its own command runs in the background. Recorded 2 times. Lock waits no longer use up the helper's time (tests progress, .bkit/core/workflows/bkit-build.md:139). Still open: nothing tells an Antigravity helper not to call swarm_wait while its own command runs in the background. That rule exists only for the manager (.agents/plugins/bkit/skills/manage/SKILL.md:100), and .bkit/core/engine/render/hosts.ts:639 lacks it. | Add the manager's rule (end the turn when a command goes to the background) to ANTIGRAVITY_SUBAGENT_PROTOCOL in .bkit/core/engine/render/hosts.ts. Tracked: `docs/failures.jsonl` `antigravity-swarm-wait-parks-helper`. |
| friction-68 | LOW | OPEN | `.bkit/core/engine/commands/workflow/context.ts:2015-2018` | The footer of a shortened test log does not name the kept original, so the real cause can be missed. Recorded 2 times. The engine now keeps the whole log and records its path as `raw`, but the cut file does not say so: the footer in .bkit/core/engine/commands/workflow/context.ts:2015-2018 only says to re-run the source, and the diagnosis prompt never mentions the kept original. The native detail that lived only in the consumer's own tmp logs is the consumer's. | Name the kept original's path in the TRUNCATED footer written by clampFile in .bkit/core/engine/commands/workflow/context.ts. Tracked: `docs/failures.jsonl` `clamped-log-hides-original`. |
| friction-69 | LOW | OPEN | `.bkit/core/workflows/bkit-debug.md:573` | mcp search_issues returned 0 hits twice for a one-sentence failure description, so context-related was None. Recorded 2 times. .bkit/core/workflows/bkit-debug.md:573, bkit-plan.md:344 and bkit-design.md:386 still demand one natural-language sentence, "never a keyword list", with no second try when it returns nothing. #1380 (context research agent) tries new terms after a weak result. | Until #1380 lands: on zero hits, search once more with 2-4 keywords in those three workflow steps. Tracked: [#1380](https://github.com/cbartens/bkit/issues/1380). |
| friction-70 | LOW | OPEN | `.bkit/core/engine/commands/workflow/tests.ts:2026`, `.bkit/core/engine/commands/workflow/tasks.ts:728` | tests green's delete-still-referenced check floods on a generic file name, and the task it gaps can never tick. Recorded 2 times. The flood is fixed (.bkit/core/engine/commands/workflow/tests.ts:2026 searches by import path, 0421eb169, #1223). What remains: .bkit/core/engine/commands/workflow/tasks.ts:728 skips every task the report lists as gapped, so a gap that verify has cleared still leaves its task unticked. | Let the verify finish tick a task whose gap the verifier cleared (.bkit/core/engine/commands/workflow/tasks.ts, preparePlanTick). Tracked: `docs/failures.jsonl` `verify-finish-green-skips-task-verify-cleared`. |
| friction-71 | LOW | OPEN | `.bkit/core/engine/commands/workflow/tests.ts:1930-2060` | tests green flags delete-still-referenced when a plan DELETE line removes a block inside a function, so the task stays unticked. Recorded 2 times. .bkit/core/engine/commands/workflow/tests.ts:1930-2060 `deleteGaps` searches for the bare symbol a DELETE line names and cannot tell a block removed inside a kept function from the function itself. | In `deleteGaps` (.bkit/core/engine/commands/workflow/tests.ts:1930) skip the reference check when the line names a block or line range inside the symbol. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-72 | LOW | OPEN | `.bkit/core/engine/commands/workflow/step-table.ts:297` | a holistic fix that only touches a planned test loops on Try again; rerun records an owner resume that did not happen. Recorded 2 times. .bkit/core/engine/commands/workflow/step-table.ts:297 - an open takeover redirects only the holistic and continue routes. "Try again" at a holistic pause still goes to the gaps fix, which may not edit a planned test. The wrong owner credit is `decisions-apply-rerun-says-owner-resumed/build-decision`. | step-table.ts resolveDecisionTarget: send retry to build-plan-tasks when a takeover is open. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-73 | LOW | OPEN | `.bkit/core/engine/commands/workflow/status.ts:132` | The ship close gate exits 3 when the main checkout is bare. Recorded 1 times. .bkit/core/engine/commands/workflow/status.ts:132 - readStatusRowsAt needs a work tree (rev-parse --show-toplevel), and bkit-ship.md:978 still points the close gate at the main checkout, so it exits 3 there when that checkout is bare. | status.ts readStatusRowsAt: fall back to the git dir when there is no work tree, since it reads from --ref. Tracked: `docs/failures.jsonl` `close-gate-in-bare-checkout`. |
| friction-74 | LOW | OPEN | `.bkit/core/prompts/bkit-design-spike.md` | A design spike's probe code under docs/plans/**/spike/ is read by the slop and dead-code gates, which refuse the push. Recorded 1 times. slop-scan.config.json:2 lists the ignored paths and docs/plans/**/spike/ is not among them (the shipped template is the same). .bkit/core/prompts/bkit-design-spike.md says nothing about catch blocks. | Add docs/plans/**/spike/** to ignores in slop-scan.config.json and .bkit/templates/slop-scan.config.json. Tracked: `docs/failures.jsonl` `spike-code-reds-gates`. |
| friction-75 | LOW | OPEN | `.bkit/core/workflows/bkit-design.md:32` | A design run ends when the one retry of a read-only helper script fails, even when the document is fine. Recorded 1 times. .bkit/core/workflows/bkit-design.md:32 still ends the run when the one retry of a read-only helper script fails. Here two slips in the agent's own check script lost a design run whose document was fine. | Allow two corrected retries for a read-only helper in .bkit/core/workflows/bkit-design.md, matching Bounded correction, or let the engine check the Requires sections. Tracked: `docs/failures.jsonl` `readonly-helper-one-retry`. |
| friction-76 | LOW | OPEN | `.bkit/core/engine/commands/workflow/branches.ts:2469` | branches sync --merge fails the ship when bkit:generate waits 60s on another worktree machine lock. Recorded 1 times. package.json:67 now passes the host's lock wait to the render tests, which is 1200 s on Claude, but other hosts keep the 60 s default. .bkit/core/engine/commands/workflow/branches.ts:2469 still turns a lock wait that ran out into exit 25, which ship sends to its Failure Path. | branches.ts regenerate: return 81 (run again) when bkit:generate stopped on the lock. Tracked: `docs/failures.jsonl` `generate-lock-timeout`. |
| friction-77 | LOW | OPEN | `.bkit/core/engine/commands/workflow/locks.test.ts:100` | Holistic gate 6 went red on two load-sensitive tests in files this branch does not touch; re-run after a load wait passed. Recorded 1 times. .bkit/core/engine/commands/workflow/locks.test.ts:100 still uses `timeoutMs: 30`. The load wait before test starts (#1225) makes the failure rarer but does not remove it. | Raise or remove the 30 ms margin in .bkit/core/engine/commands/workflow/locks.test.ts:100. Tracked: `docs/deferrals.jsonl` `1225-load-sensitive-tests-assert-behaviour`. |
| friction-78 | LOW | OPEN | `.bkit/core/engine/audits/repo/release-workflow.integration.test.ts` | Holistic gate went red on the pnpm pack leg of the published-tarball test while other builds were testing; it passed alone. Recorded 1 times. The flake is still recorded as unsettled: the test runs `pnpm pack` through Corepack and hides its error output (.bkit/core/engine/audits/repo/release-workflow.integration.test.ts). Not re-run here. | Show the command's error output in that test and stop it depending on a Corepack download (#1328). Tracked: `docs/failures.jsonl` `.bkit/core/engine/audits/repo/release-workflow.integration.test.ts published tarball excludes test sources (pnpm pack)`. |
| friction-79 | LOW | OPEN | `.bkit/core/engine/commands/workflow/plans.ts:705`, `.bkit/core/workflows/bkit-design.md:656` | Step 11 plan-list comment needs the GitHub MCP, which failed to connect (401); posted the printed commentFile byte for byte with keyring gh instead. Recorded 1 times. .bkit/core/engine/commands/workflow/plans.ts:705 still describes the comment as "posted via MCP by the workflow", and .bkit/core/workflows/bkit-design.md:656 prints a file for the agent to post. It is the one design comment without --post. #1007 item N11 records it. | Add --post to `bkit plans comment` in .bkit/core/engine/commands/workflow/plans.ts and use it in .bkit/core/workflows/bkit-design.md Step 11. Tracked: [#1007](https://github.com/cbartens/bkit/issues/1007). |
| friction-80 | LOW | OPEN | `.bkit/core/prompts/bkit-ship-conflict-resolve.md:65`, `.bkit/core/.bkit/workflows.md:886`, `.claude/commands/manage.md:454` | The manage prompt sends build workers to ship's conflict resolver, whose inputs exist only in a ship run. Recorded 1 times. .bkit/core/prompts/bkit-ship-conflict-resolve.md:65 still commits the merge itself and needs the ship run's status.jsonl and report path. Leaving it out of /bkit-build is deliberate (.bkit/core/.bkit/workflows.md:886), but .claude/commands/manage.md:454 tells build workers to use it in a build worktree, where those inputs do not exist. | Say in .claude/commands/manage.md § Review and land which inputs to pass, or give the resolver a mode that stops before the commit. Tracked: `docs/failures.jsonl` `conflict-resolver-ship-only`. |
| friction-81 | LOW | OPEN | `.bkit/core/workflows/bkit-debug.md:894`, `.claude/commands/manage.md:462` | The manager prompt's worker line forbids modifying dev under publish=false, but /bkit-debug adopts dev in place and commits its run there; its Step 11 close on dev also pushes. Recorded 1 times. .bkit/core/workflows/bkit-debug.md:894 still pushes dev at close and the workflow has no publish=false route. The manage prompt now avoids the clash by never starting /bkit-debug under `Landing: local` (.claude/commands/manage.md:462 in v6.4.0), so local runs have no debug workflow. | Give .bkit/core/workflows/bkit-debug.md a publish=false close that commits on dev without `branches push`, then drop the manage workaround (#938). Tracked: [#938](https://github.com/cbartens/bkit/issues/938). |
| friction-82 | LOW | OPEN | `.bkit/core/workflows/bkit-build.md:390`, `.bkit/core/engine/commands/workflow/steps.ts:2410` | A decision row's route field is passed by hand, and most wrong values are written without a check. Recorded 1 times. .bkit/core/workflows/bkit-build.md:390 passes --field=route by hand, and .bkit/core/engine/commands/workflow/steps.ts:2410 checks it only when it says continue. Any other wrong value is written to the append-only log. | Have steps finish work out the route from the decision file itself in .bkit/core/engine/commands/workflow/steps.ts, instead of taking --field=route. Tracked: `docs/failures.jsonl` `decision-route-hand-set`. |
| friction-83 | LOW | OPEN | `.bkit/core/engine/checks/status-holes.ts:237` | The build completeness check reports missing evidence with an empty command name, because it reads the quoted --bkit argument of `loops next` as a command of its own. Recorded 1 times. .bkit/core/engine/checks/status-holes.ts:237 (requiredCalls) splits on every quoted {BKIT}, so --bkit="{BKIT}" at the end of the loops next calls counts as a second call with no name. 12 of the 42 missing calls in one run were such empties. | Ignore a {BKIT} token that is a flag's value in requiredCalls (.bkit/core/engine/checks/status-holes.ts). Tracked: [#1015](https://github.com/cbartens/bkit/issues/1015). |
| friction-84 | LOW | OPEN | `.bkit/core/engine/commands/workflow/summary.ts:226` | The Steps table of build-summary.md lists each build challenge round as a row with the same name and `Attempts` 1, so a challenge that ran twice looks like a duplicated row. Recorded 1 times. .bkit/core/engine/commands/workflow/summary.ts:226 (stepGroups) keeps challenge rounds apart in its key but leaves the round out of the label, so the Steps table shows identical rows. | Add the round to the row label in stepGroups (.bkit/core/engine/commands/workflow/summary.ts). Tracked: `docs/failures.jsonl` `summary-round-label`. |
| friction-85 | LOW | OPEN | `.bkit/core/engine/checks/status-holes.ts:323-324`, `.bkit/core/workflows/bkit-debug.md` | Completeness audit misses the real post-finalise context gate. Recorded 1 times. .bkit/core/engine/checks/status-holes.ts:323-324 (isFinish) still counts only `steps finish` and `steps done` as the end of a step. .bkit/core/workflows/bkit-debug.md Step 4 ends with `context finalise` and then runs its gate (:602), so the gate is credited to the next step and reported missing. #1015 covers false flags in general but does not name this case. | Count `context finalise --record` as a finish in isFinish and stepWrites (.bkit/core/engine/checks/status-holes.ts). Tracked: [#1015](https://github.com/cbartens/bkit/issues/1015). |
| friction-86 | LOW | OPEN | `.bkit/templates/scripts/ci/bkit-gate-changed.mjs:594` | The lint example in bkit-gate-changed.mjs fails the gate when a changed file is on the linter's ignore list. Recorded 1 times. bkit's own starter shows the same mistake: the lint example in .bkit/templates/scripts/ci/bkit-gate-changed.mjs:594 passes changed files to ESLint with `--max-warnings=0` and nothing that silences the ignored-file warning, so a changed generated file fails the gate. The consumer's script is its own copy. | Add `--no-warn-ignored` to the ESLint arguments in .bkit/templates/scripts/ci/bkit-gate-changed.mjs. Tracked: `docs/failures.jsonl` `changed-gate-fails-on-ignored-file`. |
| friction-87 | LOW | OPEN | `.bkit/core/.agents/rules.md:52` | subagents edited files with shell redirects instead of the edit tools. Recorded 1 times. Agents still edit files through the shell. .bkit/core/.agents/rules.md:52 forbids it, and the guard only prints advice and allows the command (.bkit/core/.cursor/hooks/bkit-guardrails.cjs:120-123, the same tier on every host). | Decide in #1326 whether shell edits stay advisory or get a check. Tracked: [#1326](https://github.com/cbartens/bkit/issues/1326). |
| friction-88 | LOW | OPEN | `.bkit/core/engine/commands/workflow/steps.ts:1317-1322`, `.bkit/core/workflows/bkit-debug.md:723` | steps finish names the fix commit after the log's first DONE line, even when that line is a read-only check. Recorded 1 times. .bkit/core/engine/commands/workflow/steps.ts:1317-1322 (doneDescription) still takes the first line starting with DONE, and .bkit/core/workflows/bkit-debug.md:723 uses it as the commit subject. A read-only check logged first still names the commit. | In .bkit/core/engine/commands/workflow/steps.ts doneDescription, prefer the first DONE line that names a changed file. Tracked: `docs/failures.jsonl` `fix-commit-subject`. |
| friction-89 | LOW | OPEN | `.bkit/core/prompts/bkit-build-plan-tasks.md:92` | The build's code prompt does not say to check an old BLOCKED cause again, so a cleared block can be repeated. Recorded 1 times. .bkit/core/prompts/bkit-build-plan-tasks.md:92 keeps every old log line on a rerun and :102 only says to skip tasks marked DONE. Nothing tells the agent to check an old BLOCKED cause again, so it can repeat a block the owner has already cleared. | Add one line beside the DONE skip in .bkit/core/prompts/bkit-build-plan-tasks.md: re-check the cause of each earlier BLOCKED line live before repeating it. Tracked: `docs/failures.jsonl` `stale-blocked-line`. |
| friction-90 | LOW | OPEN | `.bkit/core/engine/commands/workflow/tests.ts:4184-4186` | tests green keeps only the named tests' verdicts and drops the per-file runner output, so a green check cannot show the file's other tests passed. Recorded 1 times. .bkit/core/engine/commands/workflow/tests.ts:4184-4186 keeps the runner output only for a file with a named test that is not green, so a green report cannot show whether the file's other tests passed. | Write each file's total and failed case counts into the green report in .bkit/core/engine/commands/workflow/tests.ts:4184. Tracked: `docs/failures.jsonl` `green-report-drops-output`. |
| friction-91 | LOW | OPEN | `.agents/skills/manage/SKILL.md:82` | The manage prompt sends every owner answer to decisions apply, which cannot record answers to the manager's own questions. Recorded 1 times. .agents/skills/manage/SKILL.md:82 tells the manager to run `decisions apply --by=owner` for every owner answer, but that command needs a workflow's status.jsonl beside the decision file, which the manager's own questions do not have. The working route (`status invocation --standalone=utility` plus `ledgers append`) sits only at line 156, for durable answers, and that is what the run used. | In the **Owner answers** line of the five manage prompts, limit `decisions apply` to a worker's decision file and point the manager's own questions to the standalone ledger route. Tracked: `docs/failures.jsonl` `manage-own-question-answers`. |
| friction-92 | LOW | OPEN | `.bkit/core/engine/checks/tips/catalogue.ts:99-100` | The installed tips command does not recognise manage.. Recorded 1 times. .bkit/core/engine/checks/tips/catalogue.ts:99-100 lists design, plan, build, debug, ship, audit and utility; `manage` is not a context, yet the manage prompt runs `bkit tips --workflow=manage` "when available". | Add the `manage` context to `bkit tips` (.bkit/core/engine/checks/tips/catalogue.ts), as planned in #1279. Tracked: [#1279](https://github.com/cbartens/bkit/issues/1279). |
| friction-93 | LOW | FIXED | `.bkit/core/engine/commands/workflow/tests.ts:3946`, `.bkit/core/workflows/bkit-build.md:1286`, `.bkit/core/workflows/bkit-build.md:332` | gaps-remediate PIVOT cleared no-red gaps by swapping pre-feature source back in to record reds after the fact; verify rejected it. .bkit/core/engine/commands/workflow/tests.ts:3946 lists a planned test with no proven red as `unproven`, never a gap, so it no longer starts a fix round; .bkit/core/workflows/bkit-build.md:1286 asks once at Step 15 and .bkit/core/workflows/bkit-build.md:332 forbids undoing code to force a red. The PIVOT strategy that did the swap is gone from .bkit/core/prompts/bkit-build-plan-gaps-remediate.md. Fix: 9a459e06a #907 (PIVOT removed) | No code change |
| friction-94 | LOW | FIXED | `.bkit/core/engine/commands/workflow/junit.ts:106`, `.bkit/core/engine/commands/workflow/branches.ts:1010` | Four of six feature pushes in debug run 1 were refused by the pre-push gate on load-only timeouts (runs.test.ts, ci-scripts.test.ts, land.test.ts, setup.test.ts, repo.test.ts) at load average 12-26 on 10 cores; each passed once load dropped below 10.. .bkit/core/engine/commands/workflow/junit.ts:106 - test commands and the pre-push gate wait until the 1-minute load is below the limit; .bkit/core/engine/commands/workflow/branches.ts:1010 turns a wait that ran out into exit 81 (run again). Fix: 8ba43ce44 / #1225 | No code change |
| friction-95 | LOW | FIXED | `.bkit/core/engine/commands/workflow/review-findings.ts:775` | challenge merge dedupes findings by path:line, so two different findings at one line collapse into one. .bkit/core/engine/commands/workflow/review-findings.ts:775 - findings merge only when location, severity and title all match, so two different findings on one line stay separate. Fix: 620a97b7f / #1237 | No code change |
| friction-96 | LOW | SUPERSEDED | `.bkit/core/prompts/bkit-debug-failure-diagnose.md` | diagnose agent put Strategy in its result judgments in both diagnose rounds. The Strategy field no longer exists. Searches for "strategy" in the debug prompts and workflows, and "nextStrategy\|--strategy" in the commit that removed them, show the labels and their flag gone; .bkit/core/prompts/bkit-debug-failure-diagnose.md declares only Verdict and Mode. Fix: 9a459e06a (#907) | No code change |
| friction-97 | LOW | FIXED | `.bkit/core/workflows/bkit-build.md:830-836` | Step 7 HANDOVER with every task logged DONE re-briefs the next group, skipping Step 8 for the handed-over group. .bkit/core/workflows/bkit-build.md:830-836 routes on the engine's count of open tasks (tasks open), not on the agent's HANDOVER word. With every task logged DONE there is nothing open, so the run goes to Step 8 for that group. Fix: 4c078bb9a (2026-12-15, #1159) | No code change |
| friction-98 | LOW | FIXED | `.bkit/core/engine/commands/workflow/decisions.ts:2131-2175` | a manager has no way to answer a loop pause against the recommendation, and the only route stamps its answer as the owner's. .bkit/core/engine/commands/workflow/decisions.ts:2131-2175 accepts `--by=manager` with its own `--answer=Q{n}={letter}`, step and reason inside an active managed run, so a manager can pick against the recommendation and the row names the manager, not the owner. Fix: 16f72336d #1300 | No code change |
| friction-99 | LOW | FIXED | `.bkit/core/engine/commands/workflow/decisions.ts:2089-2090`, `.bkit/core/workflows/bkit-build.md:335` | recording a Fix now task on a headless decision needs --by=owner. .bkit/core/engine/commands/workflow/decisions.ts:2089-2090 and :2117-2121 accept --fix-task alone with no --by, keeping whoever answered, and .bkit/core/workflows/bkit-build.md:335 leaves the answer flags empty when the answer is already recorded. Fix: a61c513d7 (2026-12-14, #1214) | No code change |
| friction-100 | LOW | FIXED | `.bkit/core/prompts/bkit-build-challenge-1.md:120` | all build-challenge findings omitted Confidence. Both reviewer templates now ask for the field on every finding (.bkit/core/prompts/bkit-build-challenge-1.md:120 and bkit-build-challenge-2.md:125). The v6.3.0 template did not have it. All seven rows are from the day of the change, and every report first written after 17 December that has findings carries the field. Fix: 620a97b7f (2026-12-16, #1237) | No code change |
| friction-101 | LOW | FIXED | `.agents/skills/manage/SKILL.md:90` | Codex limits each worker wait to two minutes. .agents/skills/manage/SKILL.md:90 now tells the Codex manager to wait with at most 8 chats and 120 seconds per call. Fix: 0ee2342bb #260 | No code change |
| friction-102 | LOW | FIXED | `.bkit/core/engine/commands/workflow/worktrees.ts:99-115`, `.bkit/core/workflows/bkit-plan.md:262` | Serena ignored the managed worktree during plan generation and review.. .bkit/core/engine/commands/workflow/worktrees.ts:99-115 (serena-check) decides whether a chat may switch Serena to the worktree and otherwise names the folder to search as text; the workflows run it after setup (.bkit/core/workflows/bkit-plan.md:262) and subagents are told to use text search there. Fix: f9269821c #1308 | No code change |
| friction-103 | LOW | FIXED | `.claude/commands/manage.md:85` | CLI manager prompt names a bkit-worker agent type that is not installed. .claude/commands/manage.md:85 (v6.4.0) starts CLI workers with Agent `name: "issue-{N}"` and `effort: "medium"` and no model; the bkit-worker agent type is no longer named. Fix: 949513905 #260 | No code change |
| friction-104 | LOW | FIXED | `.claude/commands/manage.md:483` | On the Claude CLI, a subagent a teammate resumes reports its completion to the team lead, not to the teammate. .claude/commands/manage.md:483 (v6.4.0) puts a line in every worker brief: after resuming an agent, check for its report file instead of waiting for its finish notice. The misdirected notice itself is Claude's. Fix: ae6295328 #260 | No code change |
| friction-105 | LOW | FIXED | `.claude/commands/manage.md:484` | The manager prompt's worker line 'Rebase onto dev only after a passing group gate and before build-group-start' collides with /bkit-build's resume route, whose Step 2 worktrees setup always rebases a resumed branch. .claude/commands/manage.md:484 (v6.4.0) now says that the rebase the workflow itself runs on resume is allowed. Fix: 971f56450 #260 | No code change |
| friction-106 | LOW | FIXED | `.bkit/core/engine/commands/workflow/worktrees.ts:2371-2402` | Host-created worktree requires a bkit resume-path link. .bkit/core/engine/commands/workflow/worktrees.ts:2371-2402 adopts a clean detached-HEAD worktree that the host made outside .worktrees and switches it to the feature branch, and a session already on the branch is adopted instead of adding a second worktree. The wider cleanup of hardcoded .worktrees paths stays open in #1258. Fix: 028a97089 #1257 (after 921307602 #919) | No code change |
| friction-107 | LOW | FIXED | `.bkit/core/engine/commands/workflow/review-findings.ts:775-785` | challenge merge appended 1 of 4 in-goal MEDIUM findings, printing dropped 0 and reopened empty. .bkit/core/engine/commands/workflow/review-findings.ts:775-785 now merges findings by location, severity and title together, so several findings on one line all survive. v6.3.0 merged by location alone. Fix: a06477fd1 (2026-12-09, #1157), rewritten in 620a97b7f (2026-12-16, #1237) | No code change |
| friction-108 | LOW | FIXED | `.bkit/core/workflows/bkit-ship.md:421` | ship paused for the owner at ship.assumed. .bkit/core/workflows/bkit-ship.md:421 now reports every assumed item, asks nothing and waits for nothing, so ship no longer pauses at `ship.assumed`; no `reason=assumed` is left in the workflows. Fix: 8c5051e09 #1335 | No code change |
| friction-109 | LOW | FIXED | `.bkit/core/prompts/bkit-build-plan-verify.md:109` | the coding agent could not make the approved CI workflow edits. .bkit/core/prompts/bkit-build-plan-verify.md:109 now accepts a recorded owner approval of a sensitive file (the plan review's approvedSensitive list or a `Fix now`), so verify no longer asks again. The app's own refusal of the agent's edit is the host's. Fix: 051e0ad3a #1155 | No code change |
| friction-110 | LOW | FIXED | `.bkit/core/prompts/bkit-build-plan-tasks.md:77`, `.bkit/core/hooks/guardrails-tiers.js:301` | code agent killed a waiting gate with pkill -f, possibly another session's too. .bkit/core/prompts/bkit-build-plan-tasks.md:77 forbids stopping processes by name pattern, and .bkit/core/hooks/guardrails-tiers.js:301 refuses `pkill` / `killall` once. An identical retry still runs. Fix: 2cb0691d6 #1304 (rule); 09736d04d #1143 (guard, earlier) | No code change |
| friction-111 | LOW | FIXED | `.bkit/core/engine/commands/land.ts:204` | branches land refused a docs-only plan landing: the landing gate changed the throwaway checkout. .bkit/core/engine/commands/land.ts:204 - the landing gate runs with the engine journal off, so its own log rows no longer dirty the throwaway checkout. The row's cause was unconfirmed, and the message at line 211 still names no path. Fix: 104801b4d / #1259 | No code change |
| friction-112 | LOW | FIXED | `.bkit/core/engine/commands/workflow/open-decision.ts:1078` | after a mid-build rebase, group start commits on record point at pre-rebase shas. .bkit/core/engine/commands/workflow/open-decision.ts:1078 - resolveGroupStartSha maps a group start commit that is no longer an ancestor onto its rebased twin; status route (status.ts:365), tests and loops all use it. Fix: 4a43313e9 / #1230 | No code change |
| friction-113 | LOW | FIXED | `.bkit/core/engine/commands/workflow/decisions.ts:2115` | decision 8 answers were written by hand for the manager, not typed by the owner. .bkit/core/engine/commands/workflow/decisions.ts:2115 accepts --by=manager and :1721 records the answer as the manager's, so nobody has to edit the decision file by hand. Fix: 16f72336d (2026-12-27, #1300) | No code change |
| friction-114 | LOW | FIXED | `.bkit/core/engine/commands/workflow/challenge.ts:422-423` | challenge merge keeps one of two LOW findings that share a source line. .bkit/core/engine/commands/workflow/challenge.ts:422-423 adds the finding's title to the deferral key, so two LOW findings on one line get two rows. Fix: a06477fd1 (2026-12-09, #1157) | No code change |
| friction-115 | LOW | FIXED | `.bkit/core/engine/commands/workflow/summary.ts:756` | A spike FAIL ends the design run as FAIL unless apply-review is PASS, but Steps 7-9 never route on it. .bkit/core/engine/commands/workflow/summary.ts:756 now accepts a CONCERNS apply-review as the answer to a failed spike, and the lines after it record unsettled claims as a concern instead of a failure. Fix: a230316bf (#1364) | No code change |
| friction-116 | LOW | FIXED | `.bkit/core/engine/commands/workflow/loops.ts:248-257` | build Step 8 sub-step 11 sends a CONCERNS verify at the round limit straight to the Failure Path, with no owner pause, even when ask=true. .bkit/core/engine/commands/workflow/loops.ts:248-257 sends any verify that is not clean, CONCERNS included, to an owner pause once the rounds are used up. The workflow follows that answer instead of its own list. Fix: 85f238021 (2026-12-28, #1000) | No code change |
| friction-117 | LOW | FIXED | `.agents/skills/manage/SKILL.md:270-273` | A batch checkout script advanced a plan branch before bkit adopted it.. .agents/skills/manage/SKILL.md:270-273 starts each worker in the main checkout, lets the workflow create the worktree, and merges dev only once the worktree exists, so the branch is no longer advanced before setup. The exit 7 refusal in worktrees.ts was correct. Fix: 0ee2342bb #260 | No code change |
| friction-118 | LOW | FIXED | `.agents/skills/manage/SKILL.md:93` | The Codex usage tool stopped returning rate limits during a managed run.. .agents/skills/manage/SKILL.md:93 names the fallback when the usage tool fails: the latest local rate-limit record, meter fields and timestamps only. The tool failure itself is Codex's. Fix: 0ee2342bb #260 | No code change |
| friction-119 | LOW | FIXED | `.agents/skills/manage/SKILL.md:90` | Codex wait_threads rejected nine local chat targets in one call.. .agents/skills/manage/SKILL.md:90 now caps a wait at 8 chats per call, so nine targets are no longer sent. Fix: 0ee2342bb #260 | No code change |
| friction-120 | LOW | FIXED | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1440-1466`, `.bkit/core/hooks/guardrails-tiers.js` | Antigravity guardrail blocks manager from applying owner decision. .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1440-1466 asserts that `decisions apply --by=owner` gets no refusal on any host or mode, and .bkit/core/hooks/guardrails-tiers.js no longer has the decisions-apply-owner rule. The manage prompt and the guard now agree. Fix: a07940de5 #1358 | No code change |
| friction-121 | HIGH | OPEN | `.bkit/core/engine/commands/workflow/tests.ts:3182`, `.bkit/core/workflows/bkit-debug.md:487` | October `friction-4`. .bkit/core/engine/commands/workflow/tests.ts:3182 turns exit 0 into PASS with no count of tests that ran, and .bkit/core/workflows/bkit-debug.md:487 and :507 then route PASS to Step 10. .bkit/templates/.husky/pre-push:12 still recommends a changed-packages filter for the gate scripts, which can select nothing. #980 covers a debug run ending as PASS without a fix, but does not mention zero tests, so it is a partial home. | Tracked: failures:debug-pass-with-no-tests-run. |
| friction-122 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/branches.ts:281-293`, `.bkit/core/workflows/bkit-design.md:239`, `.bkit/core/.bkit/workflows.md:886` | October `friction-5`. .bkit/core/engine/commands/workflow/branches.ts:281-293 (classifyConflict) returns "refuse" for code, config and ordinary docs, so a design, plan, build or debug rebase conflict there goes to the Failure Path (e.g. .bkit/core/workflows/bkit-design.md:239). Narrower than in October: registers, embedded docs, lockfiles, ledgers and the feature's own plan files resolve automatically. Keeping the conflict resolver in ship only is a documented choice (.bkit/core/.bkit/workflows.md:886). Related: `build-merge-conflict-resolver-requires-ship-inputs`. | Tracked: none; a documented choice. |
| friction-123 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/worktrees.ts:2553-2559` | October `friction-13`. .bkit/core/engine/commands/workflow/worktrees.ts:2553-2559 still refuses to work in place on dev for design, plan and build, with no switch to the feature branch. Only ship switches (:2531). Affects cloud sessions that run without worktrees and start on dev. | Tracked: failures:no-worktree-run-refuses-to-start-on-dev. |
| friction-124 | LOW | OPEN | `.bkit/core/engine/commands/workflow/branches.ts:1095-1104`, `.bkit/core/engine/commands/workflow/runs.ts:740-751`, `docs/knowledge.js` | October `friction-15`. .bkit/core/engine/commands/workflow/branches.ts:1095-1104 (--require-ci) reads only the last commit's message, so a skip token in an earlier pushed commit is not reported. The effect is caught afterwards: .bkit/core/engine/commands/workflow/runs.ts:740-751 polls for the CI run, re-triggers once, then returns ci-declared-no-run. Lowered from MEDIUM for that reason. The stated cause is unproven: docs/knowledge.jsonl KN-11 says GitHub reads the last commit's message. | Tracked: none; caught afterwards, and the stated cause is unproven. |
| friction-125 | LOW | OPEN | `.bkit/core/engine/commands/workflow/workflows.ts:1464-1466`, `.bkit/core/workflows/bkit-ship.md:133-142` | October `friction-21`. .bkit/core/engine/commands/workflow/workflows.ts:1464-1466 accepts a handover that exists and is not empty, and .bkit/core/workflows/bkit-ship.md:133-142 has no check for leftover PENDING text before posting it. | Tracked: failures:ship-handover-posted-with-pending-text. |

Empty and clean → one row `None`.

## Report

### Summary

- **Open:** 92 root causes from 103 open entries: `CRITICAL` 0, `HIGH` 7, `MEDIUM` 54, `LOW` 31. Five more are open from October with no entry in the store: `HIGH` 1, `MEDIUM` 2, `LOW` 2.
- **Verdicts for the 464 entries that were open:** FIXED 104, SUPERSEDED 8, OPEN 103, DUPLICATE 174 (52 of them only because one repo is stored under two spellings), OTHER 71 (55 not bkit's, 16 intended), unsettled 4.
- **Shipped in v6.4:** 28 entries. **Shipped earlier but never closed:** 84.
- **Where the volume is:** the engine's own logging. Owner pauses (547 rows) and tracker comments (728 rows) are 58% of the 2,186 rows behind the 412 entries.
- **Ledger updates:** the audit changed nothing. After the verdicts, on the owner's order, the caller closed 357 entries in the store, marked 103 as TRIAGED with the place that tracks them, and added 45 rows for untracked root causes to `docs/failures.jsonl`.

### Previous Run

- **Audited commit:** `1c9169364`; verdicts read at tag `v6.4.0`. The two differ in small settings files only.
- **Newest prior report:** `docs/audits/202610/friction.md`. 12 of its 19 open findings are gone.

<!-- prettier-ignore -->
| October finding | Now | Evidence |
| --- | --- | --- |
| `friction-1` | FIXED (earlier) | .bkit/core/engine/commands/workflow/branches.ts:3197-3204 stops with "nothing landed" and keeps the branch and worktree when the squash fails; :3225-3232 refuses when the squash did not stage the branch's copy of the document. The close is built in a throwaway checkout of origin/dev, so a dirty main checkout cannot break it. |
| `friction-2` | FIXED (earlier) | .bkit/core/engine/commands/workflow/steps.ts:588-616 (unfinishedBody, called at :2090) refuses an agent report with a missing, empty or PENDING section and asks the agent again; :1211-1222 refuses PENDING left in any other step artifact (build-test-proof is exempt there). .bkit/core/workflows/bkit-plan.md:48 resumes an interrupted reviewer once. Same result as `diagnose-report-cut-off-mid-write/build-failure-diagnose`: a report cut off inside its last section can still pass. |
| `friction-3` | OPEN | Build part fixed in v6.4: .bkit/core/engine/commands/workflow/workflows.ts:3945-3950 moves an earlier build run's files aside (archiveBuildRun, :2476). Still open for design and plan: fixed names such as plan-v1-draft.md (.bkit/core/workflows/bkit-plan.md:329) and plan-review-1.md (:422) stay in the folder, and the finish step checks presence and content, not which run wrote them. Only the prose in .bkit/core/workflows/bkit-plan.md:48 asks for a current-run result. Same root cause as `plan-promote-resolve-picks-an-earlier-runs-higher-draft`. Tracked: failures:promote-picks-stale-draft. |
| `friction-4` | OPEN | .bkit/core/engine/commands/workflow/tests.ts:3182 turns exit 0 into PASS with no count of tests that ran, and .bkit/core/workflows/bkit-debug.md:487 and :507 then route PASS to Step 10. .bkit/templates/.husky/pre-push:12 still recommends a changed-packages filter for the gate scripts, which can select nothing. #980 covers a debug run ending as PASS without a fix, but does not mention zero tests, so it is a partial home. Tracked: failures:debug-pass-with-no-tests-run. |
| `friction-5` | OPEN | .bkit/core/engine/commands/workflow/branches.ts:281-293 (classifyConflict) returns "refuse" for code, config and ordinary docs, so a design, plan, build or debug rebase conflict there goes to the Failure Path (e.g. .bkit/core/workflows/bkit-design.md:239). Narrower than in October: registers, embedded docs, lockfiles, ledgers and the feature's own plan files resolve automatically. Keeping the conflict resolver in ship only is a documented choice (.bkit/core/.bkit/workflows.md:886). Related: `build-merge-conflict-resolver-requires-ship-inputs`. Tracked: none; a documented choice. |
| `friction-7` | FIXED (earlier) | .bkit/core/workflows/bkit-design.md:408 and .bkit/core/workflows/bkit-build.md:1312 tell agents without a shell "Your working directory is {WORKTREE_PATH}: resolve every path against it"; .bkit/core/workflows/bkit-build.md:1119 tells agents with a shell to cd there and check with pwd. .bkit/core/engine/commands/workflow/steps.ts:1906-1919 refuses a step whose report is missing from the worktree. |
| `friction-8` | FIXED (earlier) | .bkit/core/engine/commands/workflow/branches.ts:3039-3052 (syncDevVerb) only fast-forwards local dev; :3483-3493 skips it and prints the unpushed commits when it cannot, instead of failing. Same result as `ship-step9-dev-ahead-unpushed` and `ship-step9-dev-ahead-slop-blocked-push`. |
| `friction-9` | FIXED (earlier) | .bkit/core/engine/commands/workflow/feature-base.ts:58-66 (defaultRange) compares from the merge base (origin/dev...HEAD) or the feature's own base commit, and .bkit/core/engine/commands/workflow/context.ts:3228 uses it for the run's diff, so newer dev commits no longer appear as the feature's changes. |
| `friction-10` | FIXED (earlier) | .bkit/core/engine/commands/workflow/worktrees.ts:1622 (copyListed) copies the entries the project lists in bkit.workflows.worktrees.copy; the default at .bkit/core/engine/shared/settings.ts:271 is only the two root env files, with no app path hard-coded. |
| `friction-11` | OPEN | .bkit/core/prompts/bkit-build-install-skills.md:53-55 now says to name one skill, never a bare repo, and to install at most 10. Nothing checks it: the finish at .bkit/core/workflows/bkit-build.md:732 takes only the report file and never compares skills-lock.json. Same gap as `install-skills-unverified-repo/build-install-skills`. Tracked: failures:skill-install-bar-unchecked. |
| `friction-12` | SUPERSEDED (earlier) | The shell counter helper is gone (`ship-step6-counter-current-called-before-own-row-written` ran two searches over the source). .bkit/core/workflows/bkit-ship.md:808 writes the merge row with steps finish --attempt=next, so the engine numbers it. |
| `friction-13` | OPEN | .bkit/core/engine/commands/workflow/worktrees.ts:2553-2559 still refuses to work in place on dev for design, plan and build, with no switch to the feature branch. Only ship switches (:2531). Affects cloud sessions that run without worktrees and start on dev. Tracked: failures:no-worktree-run-refuses-to-start-on-dev. |
| `friction-14` | FIXED (earlier) | .bkit/core/engine/commands/workflow/issues.ts:828-829 and :893-895 write "Search inconclusive ... does not prove that no related issue exists" for an empty result, never "None". Same result as `design-step-3-related-issues-search-silently-empty-on-private-repo`; the search wording itself is `related-issues-search-returned-zero-for-a-sentence-query` (#1380). |
| `friction-15` | OPEN | .bkit/core/engine/commands/workflow/branches.ts:1095-1104 (--require-ci) reads only the last commit's message, so a skip token in an earlier pushed commit is not reported. The effect is caught afterwards: .bkit/core/engine/commands/workflow/runs.ts:740-751 polls for the CI run, re-triggers once, then returns ci-declared-no-run. Lowered from MEDIUM for that reason. The stated cause is unproven: docs/knowledge.jsonl KN-11 says GitHub reads the last commit's message. Tracked: none; caught afterwards, and the stated cause is unproven. |
| `friction-16` | FIXED (earlier) | .bkit/core/engine/commands/workflow/ledgers.ts:1959 refuses a row that carries its own ts, and :1977 mints it when the row is appended. Same result as `subagent-fabricates-ledger-ts-instead-of-now`. |
| `friction-17` | FIXED (earlier) | .bkit/core/engine/commands/workflow/worktrees.ts:347-357 (fetchBranch) fetches with an explicit refspec and stops on failure; :667 calls it for dev before the worktree is added. Same result as `friction-worktree-add-uses-stale-origin-dev-ref`. |
| `friction-18` | SUPERSEDED (earlier) | Sub-plans are gone: two searches of the workflows ("sub-plan\|subplan" and "-plan-*") found nothing, and a feature has one {FID}-plan.md (.bkit/core/workflows/bkit-build.md:78). Order between plans is now a blocker check: .bkit/core/workflows/bkit-build.md:484 stops while blocking issues are open. |
| `friction-19` | FIXED (earlier) | .bkit/core/engine/commands/workflow/workflows.ts:1296-1352 (landFailedRecord) lands ship's failure record from a throwaway checkout with git hooks off (.bkit/core/engine/commands/land.ts:103), and through a separate pull request when dev refuses the push. |
| `friction-21` | OPEN | .bkit/core/engine/commands/workflow/workflows.ts:1464-1466 accepts a handover that exists and is not empty, and .bkit/core/workflows/bkit-ship.md:133-142 has no check for leftover PENDING text before posting it. Tracked: failures:ship-handover-posted-with-pending-text. |

### Trend

<!-- prettier-ignore -->
| Measure | 2026-10-10 | 2026-12-29 |
| --- | --- | --- |
| Rows seen | 278 | 2,386 |
| Entries (one per `repo` and `key`) | 255 | 565 |
| Closed | 89 | 101 |
| Open | 166 | 464 |
| Open root causes after verification | 19 | 92 |
| Open entries by row severity | `HIGH` 11, `MEDIUM` 120, `LOW` 13 | `HIGH` 44, `MEDIUM` 247, `LOW` 172 |
| Missing `severity` / `category` (open) | 21 / not counted | 1 / 0 |
| Verified / seen | all | 464 / 464 |

- Oldest open entry: first recorded 2026-07-14.
- The engine started to write friction rows itself in November 2026 (`99baaa0b3`, `60f83024a`), which explains most of the growth in rows.
- **Non-enum `status`:** 18 open entries had none; none carried another value.
- **Key collisions:** none found. 56 keys hold rows from different steps, and each is one friction.

### Clusters

Compared with what shipped, per area. The open column shows `HIGH` / `MEDIUM` / `LOW`.

<!-- prettier-ignore -->
| Area | Entries | Fixed in v6.4 | Fixed earlier | Open | Duplicate | Not bkit's or intended | Unsettled |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Worktrees, branches, landing | 87 | 4 | 31 | 19 (2 / 11 / 6) | 26 | 5 | 2 |
| Design and plan | 48 | 1 | 8 | 10 (0 / 6 / 4) | 25 | 4 | 0 |
| Tests and gates | 73 | 2 | 16 | 22 (3 / 13 / 6) | 18 | 14 | 1 |
| Build flow | 58 | 7 | 13 | 14 (0 / 8 / 6) | 12 | 11 | 1 |
| Ship, debug, tracker | 50 | 1 | 14 | 19 (0 / 12 / 7) | 12 | 4 | 0 |
| Hosts, managed runs, consumer setup | 96 | 13 | 2 | 19 (2 / 7 / 10) | 29 | 33 | 0 |

Root causes with several entries or three or more rows:

<!-- prettier-ignore -->
| Finding | Severity | Entries | Rows | Tracked in |
| --- | --- | --- | --- | --- |
| `friction-1` codex-approval-settings | HIGH | 4 | 6 | [#1282](https://github.com/cbartens/bkit/issues/1282) |
| `friction-2` plan-design-base-ignores-local-dev | HIGH | 1 | 3 | [#936](https://github.com/cbartens/bkit/issues/936) |
| `friction-3` host-worktree-not-adopted | HIGH | 2 | 2 | [#1258](https://github.com/cbartens/bkit/issues/1258) |
| `friction-8` tracker-comment-nonfatal-friction | MEDIUM | 4 | 728 | `docs/failures.jsonl` `tracker-comment-nonfatal-friction` |
| `friction-9` owner-pause-logged-as-friction | MEDIUM | 1 | 547 | [#1012](https://github.com/cbartens/bkit/issues/1012) |
| `friction-10` steps-finish-generate | MEDIUM | 1 | 238 | `docs/failures.jsonl` `steps-finish-bkit-generate-exit-1-flaky` |
| `friction-11` planned-test-edited-by-code-step | MEDIUM | 1 | 127 | [#1196](https://github.com/cbartens/bkit/issues/1196) |
| `friction-12` codex-outbox-eperm | MEDIUM | 3 | 41 | [#1282](https://github.com/cbartens/bkit/issues/1282) |
| `friction-13` helper-fixed-timer | MEDIUM | 3 | 10 | [#1196](https://github.com/cbartens/bkit/issues/1196) |
| `friction-14` github-token-rejected-no-fallback | MEDIUM | 1 | 10 | `docs/failures.jsonl` `github-token-rejected-no-fallback` |
| `friction-15` fresh-worktree-packages-not-built | MEDIUM | 1 | 9 | `docs/failures.jsonl` `fresh-worktree-packages-not-built` |
| `friction-16` planned-test-changed-outside-steps | MEDIUM | 1 | 6 | `docs/failures.jsonl` `planned-test-lock-treats-dev-merge-edit-as-tests-step-edit` |
| `friction-17` gate-no-environment-outcome | MEDIUM | 1 | 5 | [#1196](https://github.com/cbartens/bkit/issues/1196) |
| `friction-18` code-helper-runs-gate | MEDIUM | 1 | 4 | [#1196](https://github.com/cbartens/bkit/issues/1196) |
| `friction-19` plan-review-turn-limit | MEDIUM | 1 | 4 | [#1196](https://github.com/cbartens/bkit/issues/1196) |
| `friction-20` ship-entry-ci-on-conflicting-pr | MEDIUM | 1 | 3 | `docs/failures.jsonl` `ship-entry-ci-on-conflicting-pr` |
| `friction-21` resume-reruns-branch-sync | MEDIUM | 1 | 3 | [#1196](https://github.com/cbartens/bkit/issues/1196) |
| `friction-22` gate-without-direnv | MEDIUM | 1 | 3 | `docs/failures.jsonl` `gate-started-without-direnv` |
| `friction-23` unhandled-error-text-missing | MEDIUM | 1 | 3 | [#1034](https://github.com/cbartens/bkit/issues/1034) |
| `friction-62` recurrence-row-keeps-first-text | LOW | 1 | 47 | `docs/failures.jsonl` `recurrence-row-keeps-first-text` |
| `friction-63` push-gate-logged-as-friction | LOW | 1 | 11 | [#1034](https://github.com/cbartens/bkit/issues/1034) |
| `friction-64` owner-pause-free-text-reason | LOW | 1 | 10 | [#1034](https://github.com/cbartens/bkit/issues/1034) |
| `friction-65` scripted-source-edit | LOW | 1 | 3 | [#1326](https://github.com/cbartens/bkit/issues/1326) |
| `friction-66` rerun-credits-owner | LOW | 1 | 3 | [#1196](https://github.com/cbartens/bkit/issues/1196) |

- **Biggest home:** [#1196](https://github.com/cbartens/bkit/issues/1196) lists 15 of the open entries. It and [#1034](https://github.com/cbartens/bkit/issues/1034) are reports, not planned fixes, so those entries still need a plan.

### Checked

- All 464 open entries. The 52 stored under the bare repo name were matched to their twin; the other 412 were read against source, in six groups.
- Every FIXED and SUPERSEDED entry: the cited file and line exist at `v6.4.0`, the fix commit is on `dev`, and its date and release fit the last time the entry was recorded.
- By a second reader: the cited code of 16 entries, all `HIGH` ones or v6.4 fixes. None was overturned.
- Two groups disagreed on the Codex sandbox cause. It is kept OPEN, because install does not write the permission profile yet.

<details>
<summary>Fixed before v6.4 (84)</summary>

- `bkit-challenge-remediate-fails-on-owner-accepted-findings`: `.bkit/core/engine/commands/workflow/step-table.ts`, `.bkit/core/engine/commands/workflow/challenge.ts:754-756`
- `ship-summary-header-failures-field-not-integer`: `.bkit/core/prompts/bkit-ship-summary.md`, `.bkit/core/workflows/bkit-ship.md:606`
- `debug-step2-cannot-resume-a-worktree-a-failed-ship-run-left-dirty`: `.bkit/core/engine/commands/workflow/worktrees.ts:2608`
- `dev-advance-after-branch-sync-leaves-friction-ledger-conflict-so-pr-ci-never-dispatches`: `.bkit/core/engine/commands/workflow/branches.ts:1108`
- `design-step-3-related-issues-search-silently-empty-on-private-repo`: `.bkit/core/engine/commands/workflow/issues.ts:828-829`
- `design-summary-subagent-writes-to-main-checkout-not-worktree`: `.bkit/core/workflows/bkit-design.md:620`
- `ship-step9-dev-ahead-unpushed`: `.bkit/core/engine/commands/workflow/branches.ts:3046`
- `ship-step9-dev-ahead-slop-blocked-push`: `.bkit/core/engine/commands/land.ts:224`
- `friction-worktree-add-uses-stale-origin-dev-ref`: `.bkit/core/engine/commands/workflow/worktrees.ts:667`
- `debug-step2-rebase-conflict-aborts-run-before-any-diagnosis`: `.bkit/core/engine/commands/workflow/worktrees.ts:2608`
- `subagent-fabricates-ledger-ts-instead-of-now`: `.bkit/core/engine/commands/workflow/ledgers.ts:1959`, `.bkit/core/.bkit/jsonl.md:63`
- `ship-step6-counter-current-called-before-own-row-written`: `.bkit/core/workflows/bkit-ship.md:808`
- `design-summary-comment-not-posted`: `.bkit/core/workflows/bkit-design.md:626`, `.bkit/core/engine/commands/workflow/tracker.ts:617-621`
- `resumed-worktree-dirty-blocks-rebase-exit-9`: `.bkit/core/engine/commands/workflow/worktrees.ts:2614`
- `subagent-turn-budget-exhausted-before-final-report`: `.bkit/core/prompts/bkit-build-plan-tasks.md:93`, `.bkit/core/workflows/bkit-build.md:834-836`, `.bkit/core/prompts/bkit-plan-generate.md:15`
- `boundary-gate-fails-on-own-log`: `.bkit/core/workflows/bkit-build.md:905`
- `worktree-copy-gitignored-file-commit-failure`: `.bkit/core/engine/commands/workflow/worktrees.ts:744`
- `bkit-test-file-empty-junit-outputfile-overwrites-first-path`: `scripts/ci/bkit-test-file.mjs:80`
- `ship-artifacts-fail-prettier-format-check`: see evidence
- `ship-bookkeeping-skip-ci-push-blocked-by-open-pr-guard`: see evidence
- `build-subagents-ignored-the-run-worktree-cd`: `.bkit/core/workflows/bkit-build.md:1119`, `.bkit/core/engine/commands/workflow/steps.ts:3270`
- `build-subagent-ran-the-suite-in-the-main-checkout`: see evidence
- `build-701-summary-verdict-cannot-be-answered`: `.bkit/core/engine/commands/workflow/summary.ts:107`
- `ship-rerun-blocked-by-failed-run-worktree-leftovers`: `.bkit/core/engine/commands/workflow/branches.ts:2714`, `.bkit/core/engine/commands/workflow/branches.ts:2421`
- `ship-update-docs-changelog-outside-pr-scope`: `.bkit/core/engine/commands/workflow/ledgers.ts:166`
- `ship-worktree-setup-adopts-when-run-inside-feature-worktree`: `.bkit/core/engine/commands/workflow/worktrees.ts:2470`
- `build-decision/challenge-fix-now-direction-unseen`: `.bkit/core/workflows/bkit-build.md:340`, `.bkit/core/workflows/bkit-build.md:794`
- `machine-lock/no-fair-queue`: `.bkit/templates/scripts/ci/bkit-machine-lock.sh:72`
- `tasks-tick/green-already-landed-as-gap`: `.bkit/core/engine/commands/workflow/tasks.ts:171`
- `branches-land/remote-not-landed-false-positive`: `.bkit/core/workflows/bkit-plan.md`
- `ledgers-append/plan-generate-deferrals`: `.bkit/core/workflows/bkit-plan.md:309`, `.bkit/core/engine/ledgers/telemetry.ts:391`
- `ledgers-check/plan-summary-unbackticked`: `.bkit/core/engine/commands/workflow/ledgers.ts:2574`, `.bkit/core/workflows/bkit-plan.md:502`
- `build-fix-now-contradicts-earlier-planned-test`: `.bkit/core/engine/commands/workflow/steps.ts:2815`
- `verify-pass-incomplete-evidence/build-plan-verify-holistic`: `.bkit/core/engine/commands/workflow/steps.ts:3737`
- `1028-tasks-open-counts-accepted-challenge-tasks`: `.bkit/core/engine/commands/workflow/tasks.ts:851`
- `1028-resume-carries-refused-test-edits`: `.bkit/core/engine/commands/workflow/worktrees.ts:1534`
- `steps-stub-judgment-field-not-in-agent-header`: `.bkit/core/engine/commands/workflow/steps.ts:3737`
- `decision-compose-trend-counts-skipped-group-gate-as-zero`: `.bkit/core/engine/commands/workflow/counters.ts:836-839`
- `gaps-fix-exit-11-blocked-choice-cannot-keep-a-ticked-tasks-test`: `.bkit/core/engine/commands/workflow/tasks.ts:375`, `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:106`
- `steps-finish-takeover-group-over-the-task-cap`: `.bkit/core/engine/commands/workflow/tasks.ts:559-572`
- `steps-finish-dist-stale-after-lint-staged-reformat`: `.bkit/core/engine/commands/workflow/steps.ts:2539`
- `985-install-settings-merge-exit-11-two-stage-reask`: `.bkit/core/engine/commands/workflow/steps.ts:2815`
- `diagnose-report-cut-off-mid-write/build-failure-diagnose`: `.bkit/core/engine/commands/workflow/steps.ts:588-616`
- `1019-plan-test-names-with-escaped-backticks-read-as-missing`: `.bkit/core/engine/commands/workflow/plan-blocks.ts:378`
- `plan-context-upstream-pending`: `.bkit/core/engine/commands/workflow/steps.ts:1216`, `.bkit/core/workflows/bkit-plan.md:366`
- `debug-adopt-native-worktree-resolves-main-checkout`: `.bkit/core/engine/commands/workflow/worktrees.ts:2327`
- `ship-adopt-existing-worktree-resolves-main-checkout`: `.bkit/core/engine/commands/workflow/worktrees.ts:2470`
- `717-debug-unknown-count-progress`: `.bkit/core/engine/commands/workflow/counters.ts:682`
- `666-debug-setup-copy-and-evidence-parser`: `.bkit/core/engine/commands/workflow/worktrees.ts:1628`, `.bkit/core/engine/commands/workflow/runs.ts:146`
- `build-holistic-try-again-loops-on-env-only-gate-fix`: `.bkit/core/workflows/bkit-build.md:394-395`, `.bkit/core/engine/commands/workflow/loops.ts:247`
- `plan-task-heads-off-template-shape-pass-every-review-and-break-test-first-parser`: `.bkit/core/engine/commands/workflow/plan-blocks.ts:343`, `.bkit/core/workflows/bkit-plan.md:319`
- `bkit-branches-push-killed-by-spawnsync-1mb-maxbuffer-on-verbose-pre-push-hook`: `.bkit/core/engine/commands/lib.ts:1062`
- `worktree-setup-skips-vale-styles-so-first-step-commit-fails-lint-prose`: `.bkit/core/engine/commands/ci/ci.ts:546`
- `plan-update-exhausts-turn-budget-on-a-large-plan`: `.bkit/core/prompts/bkit-plan-update.md:14`
- `bkit-branches-push-truncates-hook-output`: `.bkit/core/engine/commands/workflow/branches.ts:1142`
- `worktree-setup-omits-bkit-core-shared-payload-links-so-pre-push-bkit-check-drifts`: `.bkit/core/engine/install/payload-links.ts:53`, `.bkit/core/engine/commands/install/check.ts:56`
- `gh-graphql-rate-limit-exhausted-step-comments-fall-back-to-rest`: `.bkit/core/engine/commands/workflow/tracker.ts:605-618`
- `land-squash-with-x-ours-drops-the-feature-branch-ledger-appends`: `.bkit/core/engine/commands/workflow/branches.ts:3153`
- `worktree-cut-from-origin-dev-misses-unpushed-local-dev-plan-revisions`: `.bkit/core/engine/commands/workflow/worktrees.ts:485`
- `plan-generate-hits-turn-limit-on-two-issue-plan`: `.bkit/core/prompts/bkit-plan-generate.md:15`, `.bkit/core/workflows/bkit-plan.md:316`
- `tests-green-silently-unenforced-when-task-bullets-use-em-dash-titles`: `.bkit/core/engine/commands/workflow/tests.ts:3970`, `.bkit/core/engine/commands/workflow/tests.ts:4202-4206`
- `pre-push-integration-tier-collides-with-concurrent-session-on-shared-local-supabase`: `.bkit/core/engine/commands/workflow/worktrees.ts:1721`
- `plan-generate-has-no-shell-to-mint-ledger-ts`: `.bkit/core/prompts/bkit-plan-generate.md:13`
- `plan-summary-comment-too-large-for-inline-mcp-body`: `.bkit/core/workflows/bkit-plan.md:572`, `.bkit/core/engine/commands/workflow/tracker.ts:617-621`, `.bkit/core/engine/commands/workflow/steps.ts:3140`
- `plan-generate-exhausts-turn-limit-on-research`: `.bkit/core/prompts/bkit-plan-generate.md:15`
- `branches-rebase-dirties-its-own-tracked-log-file-so-continue-refuses`: `.bkit/core/engine/commands/workflow/branches.ts:883`, `.bkit/core/engine/commands/workflow/worktrees.ts:712`
- `related-issue-text-with-malformed-table-blocks-fetch-context-commit`: `.bkit/templates/scripts/prettier/bkit-insert-ignore.mjs:33-35`
- `vercel-context-block-passes-removed-no-branch-flag`: `.bkit/templates/context/bkit-vercel.md:54`
- `bkit-61-consumer-template-regressions`: `.bkit/templates/scripts/ci/bkit-test-awake.mjs:99-130`, `.bkit/core/engine/commands/ci/ci.ts:500-512`, `.bkit/core/engine/install/modules/core.ts:1129-1165`
- `pre-push/hook-runs-without-direnv-env`: see evidence
- `build-tests-machine-lock-starved-by-concurrent-worktrees`: `.bkit/templates/scripts/ci/bkit-machine-lock.sh:72`
- `tasks-tick/accepted-passing-test-withholds-task`: `.bkit/core/engine/commands/workflow/tasks.ts:171-181`
- `tasks-tick/tasks-with-green-ticks-nothing`: `.bkit/core/engine/commands/workflow/tasks.ts:190-196`
- `worktrees-setup/resume-copies-linked-env-onto-itself`: `.bkit/core/engine/commands/workflow/worktrees.ts:1628`
- `challenge-merge/matrix-row-cell-count`: `.bkit/core/engine/commands/workflow/tests.ts:1509-1514`, `.bkit/core/workflows/bkit-build.md:635`, `.bkit/core/engine/commands/workflow/challenge.ts:188`
- `build-summary/unproven-accept-leaves-task-unticked`: `.bkit/core/engine/commands/workflow/tasks.ts:171-190`
- `build-summary/group-fail-resolved-in-later-group`: `.bkit/core/engine/commands/workflow/summary.ts:104-111`
- `build-summary/failure-remediate-fail-not-cleared-by-green-rerun`: `.bkit/core/engine/commands/workflow/summary.ts:111`
- `tests-run/workflow-artifacts-trigger-global-changed-gate`: `.bkit/core/engine/commands/workflow/tests-changed.ts:87`
- `build-plan-tasks/code-agent-ran-git-reset`: `.bkit/core/hooks/guardrails-tiers.js:169-175`, `.bkit/core/prompts/bkit-build-plan-tasks.md:68`
- `hand-commit/planned-test-unticked-task`: `.bkit/core/engine/commands/workflow/steps.ts:2815`
- `tasks-takeover/pending-after-group-renumber`: `.bkit/core/engine/commands/workflow/open-decision.ts:1130-1144`
- `build-gaps/planned-test-data-fix-blocked`: `.bkit/core/engine/commands/workflow/steps.ts:2815`
- `design-review/review-1-pass-verdict-with-findings`: `.bkit/core/prompts/bkit-design-review-1.md:88`, `.bkit/core/engine/commands/workflow/steps.ts:1694`

</details>

### Not Checked

- **Unsettled (4):** `1028-resume-rebase-stopped-on-local-changes`, `fallback-sleep-timer-killed-by-signal/build-holistic-gate`, `worktree-node-modules-pruned-during-code-step/build-plan-tasks`, `repo-info/repo-info`. They stay `OPEN`; the rows hold no error text or no cause.
- **Not run:** no test, gate or build. Fixes that rest on a prompt instruction (higher turn limits, "write as you go") lower a risk and do not remove it.
- **Closed entries:** the 101 already closed were not read again.
- **Unharvested files:** none; both repos' queues were drained before this audit. A repo left out at the owner's request was not read.

### Beyond the Steps

- **(a) Commits since the previous report:** 293 touch prompts or workflows, too many for a verdict each. They were read only where an entry led to them. Six touch the friction writer `.bkit/core/engine/ledgers/journal.ts`: `99baaa0b3` and `60f83024a` add the engine's own rows, `a11b80d1d` stops rows during a paused rebase, `7ae1a3e8b`, `694ec795b` and `09736d04d` change their fields and counts.
- **(b) Friction that hides friction:** an unhandled engine error writes a row without its error text, and a repeated row keeps the first occurrence's text, version and commit. 4 entries and most of the 222 comment-delivery rows cannot be diagnosed for that reason.

### Process Improvements

- **Universal:** none.
- **Template:** add a step that closes, in the store, what the audit found fixed. The October report's fixed entries stayed open, so this run verified them again.
- **Template:** compare each fix with the bkit version that recorded the entry, not with the date alone. A consumer on an old version records friction that is already fixed.

### 🔒 Gate 3: Report Check

**CRITICAL AI AGENT INSTRUCTION:** 🛑 CHECKPOINT. Verify and check `[x]` all boxes below. **DO NOT stop for user permission.** Once saved, STOP.

- [x] **No placeholders:** Findings table and every `Report` section have no `PENDING`.
- [x] **Summary:** names count per severity and count per verdict.
- [x] **Series:** row count and open-cluster count beside the previous report, or marked baseline.
- [x] **Writes:** only this report. `harvest/` and ledgers unchanged.
- [x] **Process Improvements:** proposed step changes only. `none` if empty.
- [x] **Gate 3 - Verified:** Every checkbox above independently verified and checked off.
