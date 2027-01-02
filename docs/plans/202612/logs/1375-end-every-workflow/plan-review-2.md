Verdict: CONCERNS
Failures: 7
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

Engine paths are relative to `.bkit/core/engine/`. High-risk surfaces are marked `[high-risk]`.

- **Task 1 (`pause`):**
  - Edits: `handoverVerb` → `saveRunRecord`, new `pauseVerb`, `waitingPause` `[high-risk]` and the command spec in `commands/workflow/workflows.ts`; `openPrNumber` in `commands/workflow/branches.ts`; `planPause` in `commands/workflow/status.ts`; the `question-handover` rows in `.bkit/core/.bkit/workflows.md`.
  - Consumers: `waitingVerb` and `hasAnsweredWaitingPause`; the gate in `.github/workflows/bkit-cloud.yml`, which reads `waiting`, `answered` and `workflow`; every reader of `question-handover` rows; `workflows.test.ts` and `cloud-ctx-step.integration.test.ts`.
- **Task 2 (`fail`):**
  - Edits: `failVerb`, `failState` `[high-risk]`, `abortRebase`, `scrubFailureFiles` `[high-risk]` and `workflowName` in `workflows.ts`; `buildComment` in `issues.ts`.
  - Consumers: the Failure Path of five workflows, `bkit-auto`, five manage files, the `outcome` row in `.bkit/stats.jsonl`, the lock, session folder and marker files, `landFailedRecord` (which writes to `dev`), and the `workflows*.test.ts` files.
- **Task 3 (helper rename):**
  - Edits: the prompt file, `DEFERRAL_WRITERS` in `ledgers/telemetry.ts`, `RENAMED_AGENTS` `[high-risk]` in `install/modules/core.ts`, `.bkit/instructions.md`, three workflows, `prompts.md`, the harvest script.
  - Consumers: the writer check, `telemetry.test.ts` (which compares the set with `.bkit/core/.bkit/jsonl.md`), the prompt-file check in `steps.test.ts`, each project's Model Overrides, and the generated helper files on five hosts.
- **Task 4 (same two endings):**
  - Edits: the shared clauses in `.bkit/instructions.md` `[high-risk]`, six workflows, six test files and five snapshots.
  - Consumers: every rendered workflow on five hosts, and `question-option-format.test.ts`, which the task does not name.
- **Task 5 (`Stop` → `Pause`):**
  - Edits: the option and the printed route in `decisions.ts`, one shared reader in `open-decision.ts` `[high-risk]`, `summary.ts`, `status.ts`, `waitingPause`, `authoring.md`, `README.md`, `docs/data-schema.md`, two test files.
  - Consumers: every workflow line that offers `Stop` or compares `stop`, and the decision files and rows of runs that are already waiting.
- **Task 6 (only with answer B to Q80):**
  - Edits: `failVerb`, `handoverVerb`.
  - Consumer: the reader that #1374 adds to `bkit workflows start`.
- **Task 7 (removal and docs):**
  - Edits: removes `handoverVerb`, moves its tests, five manage files, nine docs, `dist/` and the installed copies on five hosts.
  - Consumers: callers of the removed command, and readers of the field `handover` in `bkit workflows waiting`. The lines read in `bkit-cloud.yml` do not use that field.

## CRITICAL

- **No task changes the word `Stop` inside the workflow files, so a paused build would run on.** Task 5 makes the engine print the option `Pause` and the route `pause`, but it names no workflow file, and Task 4 names only the last steps of each question block. `bkit-build.md:385` would still wait for `record` = `stop`, miss `pause` and go on to `steps finish`; Decision Pause step 2 would still write `Stop` options, so Task 5's `DONE WHEN` ("a run in progress offers `Pause`") cannot pass. Add `UPDATE:` lines for `bkit-build.md` § Decision Pause steps 2, 3, 4 and 6, `bkit-debug.md` § Loop Question steps 2 to 4 with the CI-run and sensitive-file questions, and `bkit-ship.md` § Merge Question steps 1 and 2. Extend the matching sensitive-file entries, and name `question-option-format.test.ts` on Task 4, whose edits break its cases at lines 767-809. (plan edit)
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:692`
  **Confidence:** likely
  **Evidence:** `bkit-build.md:238`, `:248`, `:255-261`, `:289`, `:308`, `:385-390`; `bkit-debug.md:177-178`, `:188`, `:441-447`, `:683-698`; `bkit-ship.md:846-859`; `question-option-format.test.ts:678`, `:686`, `:773`, `:787`, `:808`; plan lines 225-227, 670-672, 694-705
- **The new commands push unless told not to, and one no-push case and its test are missing.** Today `workflows handover` pushes only with `--push`; the plan turns this round to `--no-push` and covers `publish=false` only. Today's build also pushes nothing while `PUBLISH` is not held yet, and that case is gone, so a run that fails before `status route` would push a branch that may have to stay local. No matrix row tests `--no-push`. Let Task 4 pass `--no-push` in both cases, keep the two existing guard cases in `workflow-shape.test.ts`, and add a row and test that `fail --no-push` and `pause --no-push` leave the remote unchanged. (plan edit)
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:134`
  **Confidence:** likely
  **Evidence:** `bkit-build.md:194`; `workflow-shape.test.ts:1191-1223`; plan lines 134, 156-185, 450
- **Task 1 breaks tests that only Task 7, in the next group, repairs.** Once `waitingPause` never reads a handover file, existing cases that expect the handover text as the question, or the file as the mark of a wait, fail at Group 1's gate. Name `workflows.test.ts` and `cloud-ctx-step.integration.test.ts` on Task 1, move those cases to `pause` there (or let the remaining `handoverVerb` write `question`), and state which row marks a wait when no `question-handover` row exists. (plan edit)
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:596`
  **Confidence:** likely
  **Evidence:** `workflows.ts:1940`, `:2018-2028`; `workflows.test.ts:913-985`, `:999-1050`, `:1075-1156`, `:1373-1388`; `cloud-ctx-step.integration.test.ts:2263-2299`; plan lines 737, 739
- **Task 3 breaks the writers-table test until Task 7.** `telemetry.test.ts` compares `DEFERRAL_WRITERS` with the writers table in `.bkit/core/.bkit/jsonl.md`; Task 3 changes the set in Group 1, and the hand-edited table changes in Group 2. Move the writers-table row of `jsonl.md` into Task 3. (plan edit)
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:644`
  **Confidence:** likely
  **Evidence:** `telemetry.test.ts:2319-2349`; `telemetry.ts:391-399`; plan line 747
- **Ship's failure record on `dev` has no planned test.** Task 2 moves this landing into `fail`, and Task 4 switches `bkit-ship.md` to it in the same group, but no matrix row names it and the old landing cases move only in Task 7. Add a row and a test to Task 2: a failed ship lands one commit on `dev`, and a refused landing still releases the lock and names the unsaved record. Group 1 already holds 25 tests, the cap, so move Task 3 (no dependencies, three tests) into its own earlier group to make room for this test and the `--no-push` test. (plan edit)
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:615`
  **Confidence:** likely
  **Evidence:** `workflows.ts:1296-1423`; `workflows.test.ts:3184-3291`, `:3933`, `:4278`; plan lines 135, 156-185, 737
- **The two shared paths leave out steps that today's paths have.** The numbered steps do not say what happens when the engine cannot write to the tracker (`tracker.done` or `labelsWrite.done` is false), so on such a host a failed or paused run would post no comment and set no label. They also leave out the build and ship summary shown word for word after a FAIL verdict, and the no-issue warning as line 1. Add all three to both paths where they apply, to `bkit-auto`, and to the test that compares the paths. State that `commentFile` stays readable after `fail` removes the session folder. (plan edit)
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:426`
  **Confidence:** likely
  **Evidence:** `bkit-build.md:180-182`, `:205`, `:421`; `bkit-ship.md:125-127`, `:145`, `:148`; `bkit-plan.md:119-121`, `:129`; `bkit-debug.md:136-138`, `:155`, `:226`; `bkit-auto.md:87-102`; plan lines 426-443
- **Two known failures on this surface are not acknowledged, and one would spread.** `ship-handover-posted-with-pending-text` says that ship can post a handover that still holds `PENDING` text, and its recorded fix is to refuse that in `bkit workflows fail`. Task 2 judges a handover only by Git state and age, so a helper that crashes after writing its stub would get that stub posted in all five workflows. Treat a handover with leftover placeholders as missing (`placeholderLines` in `steps.ts` finds them) and test it in the missing-handover case. Task 7 also moves the test named by `workflows-test-flush-refused-twice-git-timeout-under-load` (tracked by #1328); name that row in the task. (plan edit)
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:615`
  **Confidence:** proven
  **Evidence:** `docs/failures.jsonl:519`, `:391`; `workflows.ts:1464-1466`; `steps.ts:576`; a text search of the plan for `PENDING`, `pending-text`, `flush-refused` and `1328` finds nothing

## OPTIONAL

- **Ask about an open pull request only when the call would push a feature branch.** Today the lookup runs only for an abort push from a branch that is not shared; asked before every write, it could refuse with exit 80 for ship, for `dev`, for `--no-push`, for a run without a lock and for `auto`, which need no answer.
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:145`
  **Confidence:** likely
  **Evidence:** `branches.ts:845`, `:1119`; `bkit-auto.md:48`; plan lines 441-443, 597
- **Say where the run goes after the manager declines at step 2.** The path has to run `fail --prepare --escalate-declined` again, so that the undo and the file list still happen, and pass `--escalate-declined` on the last `fail` too; the plan names the flag only for the last call.
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:429`
  **Confidence:** likely
  **Evidence:** `bkit-build.md:168-169`; plan lines 137, 429, 432
- **Keep the recorded failure cause.** An undo in `--prepare` that leaves no `.rebase-failed` file would turn a rebase failure into `step-error`, and `lock-failed` from a lock that cannot be removed can no longer be recorded, because the row is now written before the release. Let `--prepare` write the marker when it undoes a rebase or merge, and name the lost `lock-failed` case in Breaking Changes.
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:617`
  **Confidence:** likely
  **Evidence:** `workflows.ts:357-398`, `:369`, `:383-388`
- **Complete the list of refusals.** `--post` without `--step-number` is refused today only after the state is written, and exit 3 is missing from step 5's list of exits, so a missing episode would be treated as a finished failure. Check both before the first write and add exit 3 to step 5.
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:432`
  **Confidence:** likely
  **Evidence:** `workflows.ts:839`, `:992-993`; `bkit-ship.md:121`; plan lines 429, 432, 441
- **Name what happens to debug and ship runs that already wait.** Their old rows hold no `question`, and their `owner-pause` rows hold only `reason`, so `bkit workflows waiting` would say that no question is recorded. Q2 covers only the word `Stop`. Add this to Breaking Changes, or ask the owner whether the old handover text may be read for those runs, because `bkit migrations` allows no fallback without the owner's yes.
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:258`
  **Confidence:** likely
  **Evidence:** `workflows.ts:2018-2028`; `bkit-debug.md:191`, `:206`, `:445`, `:690`; `bkit-ship.md:864`, `:881`; `workflows.test.ts:1373-1388`
- **High-risk surface: the order inside `failState` and `failVerb`.** All five workflows depend on it, and the lock now goes last, so an unexpected error in the middle would leave the lock held. Test one thrown error between the row and the release, besides the refused push.
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:616`
  **Confidence:** possible
  **Evidence:** `workflows.ts:401-521`, which releases the lock first today (line 432); plan line 441
- **High-risk surface: the helper rename on five hosts.** The Model Overrides entry has a test, but the removal of the old helper file is only checked by hand in Task 7. Add an assertion to the upgrade test that the old file is gone on each host.
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:754`
  **Confidence:** possible
  **Evidence:** `install/modules/core.ts:380-410`; plan lines 529, 656, 754
- **High-risk surface: the exact list of omitted output fields.** `text-omit-audit.test.ts` holds an exact map per command, so a `pause` command that hides a field in text output breaks it. Name the file on Task 1 if `pause` omits any field.
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:595`
  **Confidence:** possible
  **Evidence:** `text-omit-audit.test.ts:72-86`

## OUT OF SCOPE

None
