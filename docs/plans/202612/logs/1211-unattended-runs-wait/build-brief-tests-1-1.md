# Brief: group 1 — Engine — `bkit:question` transitions, question handover, waiting check and shared rules (tests)

Plan: Unattended runs wait on open questions Implementation Plan

## Why and what

### Context

Convert the issue's eight change-shape tasks directly for `/bkit-build #1211 publish=false`, against landed #1180.
Each group allows up to 5 tasks and 25 TEST FIRST tests. Each task allows up to 10 tests across 3 files. Group 1 has 4 tasks and 20 tests. Group 2 has 4 tasks and 14 tests.

### Narrative

An unanswered workflow question produces one resumable handover. Keep the run `IN_PROGRESS`, retain its phase label, add `bkit:question`, release the lock and resume from the recorded answer or the same open question. Unattended cloud jobs signal non-success and name the question; real failures retain the Failure Path.

### Success Criteria

- A headless build that reaches a hard blocker or an owner-reserved choice ends with a handover that carries the question, and the run stays `IN_PROGRESS`. It writes no `workflow-failed` row and sets no `bkit:failed` label.
- The next start follows an authorized answer to the current question in the same run. With the question still open, a session asks again and a headless run stops at the same question without posting a second handover.
- An issue whose run waits on an open question carries the waiting label, whoever stopped it (a headless run, or the owner's own `Stop`). An issue whose run is running, failed or done does not.
- An unattended job that ends waiting reports failure and names the open question. CI success requests ship and CI failure requests debug. Both leave a paused build waiting until its question is settled.
- When the answer permits continuation, either eligible trigger resumes the same build at its saved step exactly once. A build still writing the branch keeps exclusive ownership.
- Task 4 renders the installed rules from this worktree before the byte comparison and updates the tracker utility's prompt index.
- Build, debug and ship point at one statement of the rule, and a test fails when an ask point sends an open question to the Failure Path.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Headless build hits `decisions apply --by=headless` exit 4 (hard blocker or owner-reserved choice such as an unnamed sensitive file) | Routes to Decision Pause step 7 handover, records `owner-pause`, sets `bkit:question` (and `review` state on Linear/Jira), releases the lock and stops `IN_PROGRESS` with no `workflow-failed` row and no `bkit:failed` label. |
| Headless debug hits `runs locate` exit 8 or 82 (ambiguous or missing CI run) | `RUNTIME_HEADLESS` is already held from Step 2 sub-step 2; routes to Loop Question steps 5-6 handover (`resumes at Step 2.`), sets `bkit:question`, releases the lock and stops `IN_PROGRESS`, never Failure Path. |
| Owner chooses `Stop` in a live session (build Decision Pause, debug Step 2 `runs locate` / Loop Question / Step 6 or 8 sensitive file, ship Merge Question) | Writes handover via `workflows handover --post --question`, sets `bkit:question`, releases the lock and stops `IN_PROGRESS`. |
| Headless run resumes an already-waiting run with no answer recorded | Step 1 clears `bkit:question`, then the workflow reaches the same open question, skips re-invoking `@bkit-debug-abort-handover`, restores `bkit:question` via `workflows handover --post --question --no-comment` (and engine `engine-action` dedup also blocks a second comment), releases the lock and stops without posting a second handover comment. |
| Live session resumes a waiting run with no answer recorded | Clears `bkit:question` at Step 1 and asks the open question even when `ask` is `false`. |
| An authorized owner or manager answer settles the current pause | Step 1 clears `bkit:question` on resume. The same run follows the answer without asking again. An owner-only question still requires the owner. |
| Failure Path runs on a waiting issue (or `issues labels --failed=on` / `workflows fail --post`) | Adds `bkit:failed` and drops `bkit:question`; Failure Path `workflows handover` (without `--question`) never adds `bkit:question`. |
| Conflicting label flags (`--question=on` with `--phase`, `--failed=on` or `--next`) | `bkit issues labels` refuses with exit 2 and writes nothing. |
| Waiting handover on a branch with an open PR (e.g. ship or PR-mode debug) | `workflows handover --post --question --push` keeps exit 9 (`open-pr`, no push), still posts the handover comment and writes `bkit:question`, and follows `route: stop`. |
| Unattended cloud job (`claude`, `opencode` or `codex`) ends waiting on an open question | Agent exits cleanly, then the job's post-agent `bkit workflows waiting` step writes `### Waiting on open question` (naming the open question) to `$GITHUB_STEP_SUMMARY` and exits 1 (job ends red) while `status.jsonl` stays `IN_PROGRESS` with no `workflow-failed` row. |
| CI selects ship or debug while the issue carries `bkit:question` | Resolve the waiting workflow from the issue and feature ID (FID). With no matching answer, report `waiting`, write the summary and skip dispatch. A stale answer, an automatic Stop or an answer for another pause cannot release the wait. |
| The main checkout has an older answer and the feature worktree holds the current build | Use the feature's current run. When its answer permits continuation, dispatch `build` with the issue argument and preserve the full FID. Verify the saved run and step in the worktree. |
| The newest build record is less than 30 minutes old | A confirmed, answered handover with its lock released can resume. A build still running keeps the branch. A label or a recent answer alone cannot override that protection. |
| Pre-lock Step 1 questions (branch name, issue reference, ambiguous issue/branch) and deliberate no-owner routes (design grill, ship Confirm Assumed Items) | Unchanged; no `bkit:question` label or waiting handover is added. |
| Tracker read failure (`labels: null` / `labelsWrite.done: false`) during `workflows handover --post --question` | Prints `add`, `remove`, `labels: null` and `trackerState` so the workflow applies the existing one-read MCP fallback without failing the handover. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `issues labels` adds `bkit:question` while keeping the phase label and setting `review` state on Linear and Jira | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 1 |
| `issues labels` clears `bkit:question` on `--phase`, `--failed=on`, and `--next` transitions | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 1 |
| `issues labels` rejects `--question=on` combined with `--phase`, `--failed=on`, or `--next` with exit 2 | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 1 |
| `issues labels --write --question=on` writes `bkit:question` and `review` state across GitHub, Linear, and Jira | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 1 |
| `issues labels --question=on` clears `bkit:failed` when both would otherwise coexist | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 1 |
| `workflows handover --post --question` writes `bkit:question`, sets `review` state, and prints `add`/`remove`/`labels`/`trackerState`/`labelsWrite` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows handover --post` without `--question` (Failure Path) never adds `bkit:question` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows handover --post --question` deduplicates the handover comment on re-stop at the same open question while still restoring `bkit:question` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows handover --post --question --no-comment` restores `bkit:question` without posting a handover comment | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows fail --post` drops `bkit:question` when adding `bkit:failed` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows waiting` exits 1 and writes the open question to `--summary-file` when an active run stopped on an open decision | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows waiting` exits 1 and quotes the handover question when debug or ship stopped `IN_PROGRESS` without a decision file | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| Only a permitted answer settling the current wait yields `answered: true`, including a manager answer where allowed | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| An automatic Stop, an unauthorized answer, a partial answer or an answer for another question, decision, workflow or run leaves the wait open | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| A ship or debug lookup from the main checkout finds the waiting build in the feature worktree despite a stale main copy | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows waiting` exits 0 for a `DONE` or `FAILED` run | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows waiting` leaves `status.jsonl` `IN_PROGRESS` with no `workflow-failed` row | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| Synced `tracker-workflow-labels` and `workflow-labels` clauses include `bkit:question` cleared at start and failure across rules and all six workflows | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |
| `bkit-utility-update-tracker.md` preserves `bkit:question` in review state with no `next:*` labels | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |
| Managed `.agents/rules.md` block stays synced with `.bkit/core/.agents/rules.md` and names `bkit:question` | Unit | `.bkit/core/engine/audits/repo/rules-sync.test.ts` | 4 |
| No ask point in `bkit-build.md`, `bkit-debug.md`, or `bkit-ship.md` sends an open question to the Failure Path | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 5 |
| `bkit-build.md` Decision Pause step 7 records `owner-pause` for headless stops too | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 5 |
| `bkit-build.md` Decision Pause handover passes `--question`, handles `labelsWrite` fallback, and uses `--no-comment` on headless re-stop | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `bkit-debug.md` Loop Question handover passes `--question`, Step 2 `runs locate` exit 8/82 routes headless and Stop to Loop Question steps 5-6, and headless re-stop uses `--no-comment` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `bkit-ship.md` Merge Question handover passes `--question` and uses `--no-comment` on headless re-stop | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `bkit_gate` in `bkit-cloud.yml` skips with `waiting` verdict and writes a summary row when `bkit:question` is on the issue with no recorded answer | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 6 |
| CI success selects ship, then a matching answer resumes the same build at its saved step | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 6 |
| CI failure selects debug, then a matching answer resumes the same build at its saved step | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 6 |
| For either trigger a stale, unrelated or unauthorized answer leaves the feature build waiting and starts no agent | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 6 |
| Within 30 minutes only the answered, released wait resumes. Active work still blocks either trigger | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 6 |
| All three runner jobs check the feature worktree after agent success and report a new wait there even when the main checkout looks complete | Integration | `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts` | 6 |
| `bkit-cloud.yml` `context` job exposes `issue` and `fid` outputs for the runner jobs | Integration | `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts` | 6 |
| `.bkit/core/.bkit/workflows.md` states the single open-question rule in § Ask points without sending headless blockers to the Failure Path | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 7 |
| `.bkit/templates/tracker/bkit-tracker-guide.md` documents `bkit:question` in phase transitions and label descriptions | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 7 |

### Out of Scope

- **Errors keep the Failure Path.** A failed command, a refused gate, a used-up recovery budget and missing authorization are failures, not questions.
- **Step 1 questions stay as they are.** The branch-name, issue-reference and more-than-one-issue asks, and debug's "which branch did you mean" ask, come before the run holds its lock or has a status file, so there is nothing to resume.
- **Deliberate no-owner routes stay as they are.** The design grill assumes every answer when nobody is asked, and ship's Confirm Assumed Items defers and merges.
- **`ask` stays fixed for the run** (`.bkit/core/.bkit/workflows.md` § Ask points, "Limits are fixed for the run"). A resume never re-reads it.
- **Who may answer is out of scope.** [#1153 — Who may answer each ask-the-human rule in a managed run](https://github.com/cbartens/bkit/issues/1153) decides which questions the manager may answer, and [#1073 — `/bkit-manage` with PR landing](https://github.com/cbartens/bkit/issues/1073) builds the manager's own answer value.
- **All hosts and all three trackers behave the same.** The change sits in the workflows and the engine, not in one host's settings, and the label works on GitHub, Linear and Jira the way `bkit:failed` does.

- Keep the existing gate, records, labels and runner jobs. Add no service, polling or queue. Preserve cloud execution settings, credentials, permissions, answer authority and normal dispatch when no question is pending.
- Cursor uses native Automations; Antigravity gets no cloud runner job. Task 7 records these host limits.

### Sensitive-file changes

**Sensitive-file changes:** None

## Where it fits

- Group 1: Engine — `bkit:question` transitions, question handover, waiting check and shared rules — this group
  - TASK 1: Add `bkit:question` label transitions and review state to `bkit issues labels` — open
  - TASK 2: Add `--question` and `--no-comment` to `bkit workflows handover` and drop `bkit:question` in `bkit workflows fail` — open
  - TASK 3: Add `bkit workflows waiting` for unattended wait detection, answer checks and job summary output — open
  - TASK 4: Update `.bkit/instructions.md`, `.bkit/core/.agents/rules.md` and `bkit-utility-update-tracker.md` for `bkit:question` — open
- Group 2: Workflows, cloud gate, docs and generated artifacts — next
  - TASK 5: Route headless open questions in `bkit-build.md`, `bkit-debug.md` and `bkit-ship.md` to question handover with `bkit:question` — open
  - TASK 6: Resume the waiting build from either CI trigger and report unresolved waits in all three runner jobs — open
  - TASK 7: Consolidate the single open-question rule and `bkit:question` documentation across shipped docs and tracker guide — open
  - TASK 8: Rebuild `dist/`, sync CLI docs, refresh installed mirrors after Task 4 and regenerate snapshots — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add `bkit:question` label transitions and review state to `bkit issues labels`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/issues.ts`: export `QUESTION_LABEL = "bkit:question"`; add `question?: boolean` and `--question=on|off`; `--question=on` adds `bkit:question`, clears `bkit:failed`, keeps the phase label and returns `states.review` in `trackerState` for Linear/Jira; `--phase=*`, `--failed=on` and `--next=*` clear `bkit:question`; refuse combining `--question=on` with `--phase`, `--failed=on` or `--next` (exit 2).
  - **UPDATE:** `.bkit/core/engine/commands/workflow/issues.test.ts`: add unit tests covering `bkit:question` transitions, flag conflicts, Linear/Jira `review` state and `--write` across GitHub, Linear and Jira.
  - **READ:** `docs/architecture.md`: § Tracker reporting boundary and § Package boundaries.
  - **READ:** `docs/technology.md`: § Stack and § Conventions.
  - **READ:** `docs/testing.md`: § Tiers this project has, § Test data and § What not to test.
  - **READ:** `docs/security.md`: § Authorization and § Input validation.
  - **DEPENDS ON:** None
  - **DONE WHEN:** `bkit issues labels` handles `--question=on|off`, clears `bkit:question` on phase, failed and next transitions, maps Linear/Jira state to `review`, and `.bkit/core/engine/commands/workflow/issues.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `adds bkit:question while keeping the phase label and setting review state` fails on `bkit:question` not being added or Linear/Jira `trackerState` staying null
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `clears bkit:question on phase start, failed, and next transitions` fails on `bkit:question` remaining after `--phase`, `--failed=on`, or `--next`
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `rejects --question=on combined with --phase, --failed=on, or --next` fails on conflicting flags exiting 0 instead of 2
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `writes bkit:question with --write across github, linear, and jira` fails on `--question=on --write` not writing `bkit:question` and `review` state on all three trackers
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `clears bkit:failed when --question=on is set` fails on `bkit:failed` remaining alongside `bkit:question`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Add `--question` and `--no-comment` to `bkit workflows handover` and drop `bkit:question` in `bkit workflows fail`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: generalize `writeFailedLabels` into a shared label-write helper used by `failVerb` and `handoverVerb`; add `--question`, `--no-comment`, `--issue` and `--label` to `workflows handover` so `--question --post` writes `bkit:question` and `review` state, prints `add`/`remove`/`labels`/`trackerState`/`labelsWrite` (`labels: null` on failed read for MCP fallback), and skips posting a second handover comment when `--no-comment` is set or `status.jsonl` already holds a `question-handover` `engine-action` row for the active run's current progress; ensure `failVerb` drops `bkit:question` via `transitionLabels`.
  - **READ:** `.bkit/core/engine/commands/workflow/tracker.ts`: engine-action dedup key and `--post` comment delivery contract.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: land the task's five matrix tests using real temporary run files and tracker-adapter fixtures; assert labels, state, fallback payload and comment count.
  - **READ:** `docs/data-schema.md`: § Checkout records and § Private outbox records.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `workflows handover --post --question` sets `bkit:question` (and `review` state), deduplicates re-stop handover comments while restoring `bkit:question`, Failure Path handovers leave `bkit:question` unset, `workflows fail --post` clears `bkit:question`, and `.bkit/core/engine/commands/workflow/workflows.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `handover --post --question sets bkit:question and prints label transition` fails on `bkit:question` not being written or `labelsWrite` being absent
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `handover --post without --question leaves bkit:question unset` fails on a Failure Path handover adding `bkit:question`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question` fails on a second handover comment being posted or `bkit:question` not being restored
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `handover --post --question --no-comment restores bkit:question without posting a comment` fails on a comment being posted when `--no-comment` is passed
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `fail --post drops bkit:question when adding bkit:failed` fails on `bkit:question` surviving in the failed label set

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Add `bkit workflows waiting` for unattended wait detection, answer checks and job summary output
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: add `waiting` with `--workflow` / `--phase`, `--fid`, `--arg`, `--month`, `--issue`, `--worktree`, `--summary-file` and `--check-answered`. Return `{ waiting, answered, workflow, fid, issue, question, handover }`.
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: Resolve the actual `IN_PROGRESS` wait for the validated issue and FID from the existing run record. Treat the triggering phase as a hint. Read the triggering checkout in CI and prefer the matching feature worktree over stale main records on the runner. Use the same lookup for answer checks and summaries.
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: Match the current pause, including a just-settled pause, within that workflow's active run. Use `openDecision`, `owner-pause`, the decision file and question IDs, or the corresponding handover for a wait without a decision file. A label alone cannot identify a run.
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: With `--check-answered`, exit 0 on a successful read. Return `answered: true` only when authorized `decision-answer`, `owner-answer` or `allowance-granted` records settle that exact wait. Keep automatic Stop and incomplete decisions open. Missing or ambiguous matches never authorize dispatch.
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: Without `--check-answered`, append `### Waiting on open question` and the question to `--summary-file` when supplied and exit 1 for an unresolved wait. Otherwise exit 0 on a successful read. Preserve command errors and leave `status.jsonl` unchanged.
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: update `apply` exit 4 help text from `headless → Failure Path` to `headless → handover with bkit:question`.
  - **READ:** `.bkit/core/engine/commands/workflow/open-decision.ts`: open pause and automatic-stop detection helpers.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: exercise the seven matrix cases through the dispatcher with real temporary run, decision, handover and summary files. Compare status bytes before and after each lookup.
  - **READ:** `docs/data-schema.md`: § Checkout records.
  - **READ:** `docs/security.md`: § Authorization; keep answer authority unchanged.
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** The seven tests in `.bkit/core/engine/commands/workflow/workflows.test.ts` pass. Both trigger phases resolve the same waiting build and only its matching authorized answer settles it. Summary checks report unresolved waits without changing run data.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision` fails on `workflows waiting` not existing, exiting 0, or omitting the open question from `--summary-file`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting exits 1 with the handover question when debug or ship stopped without a decision file` fails on `workflows waiting` returning `waiting: false` for a debug or ship `IN_PROGRESS` handover
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting accepts only a complete answer from the owner or a permitted manager` fails on a valid decision, owner answer or allowance for that pause leaving it open
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting rejects automatic stops and incomplete, unauthorized or unrelated answers` fails on any such row settling the pause, including the same question number in a different file, workflow or run
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting locates the feature build from main for ship and debug` fails on either phase selecting a stale main answer or missing the actual build question and handover
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting exits 0 for a completed or failed run` fails on a `DONE` or `FAILED` run being reported as waiting
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row` fails on `status.jsonl` being mutated by the waiting check

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Update `.bkit/instructions.md`, `.bkit/core/.agents/rules.md` and `bkit-utility-update-tracker.md` for `bkit:question`
  - **UPDATE:** `.bkit/instructions.md`: update `### tracker-next-labels`, `### tracker-workflow-labels`, `### tracker-failure-label` and `### workflow-labels` (retiring prior versions in `retired` blocks) to document `bkit:question` as the additive waiting label cleared on start and failure and carried without `next:*`; preview with `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, then apply with `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/.agents/rules.md`: carry the synced tracker clauses.
  - **UPDATE:** `.bkit/core/prompts/bkit-utility-update-tracker.md`: carry the synced rules and preserve `bkit:question` in `REVIEW_STATE` with no `next:*` labels.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: update the existing `bkit-utility-update-tracker` row in § Utility (Ad-hoc) with the same review-state behavior.
  - **READ:** `.bkit/core/.bkit/authoring.md`: § All Agent-Read Files and § Docs (no internal issue numbers in shipped text; keep wording dense).
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: land the two clause and update-tracker matrix tests.
  - **UPDATE:** `.bkit/core/engine/audits/repo/rules-sync.test.ts`: assert that the installed managed block names `bkit:question`. Keep the byte comparison against the rendered source intact.
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: carry the synced Labels clause.
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: carry the synced Labels clause.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: carry the synced Labels clause.
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: carry the synced Labels clause.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: carry the synced Labels clause.
  - **UPDATE:** `.bkit/core/workflows/bkit-auto.md`: carry the synced Labels clause.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: keep the six workflow index entries aligned with the label changes. Task 7 adds the complete waiting rule.
  - **UPDATE:** `.agents/rules.md`: after the source sync and authorization check, render the managed block with this worktree's `pnpm tsx .bkit/core/engine/cli.ts upgrade` before running the sync audit. Preview in isolation first. Preserve the project-owned text and stop on unexpected changes. Never edit installed copies by hand.
  - **READ:** `docs/testing.md`: § Authoring rule test coverage.
  - **READ:** `.bkit/core/engine/tools/instructions.ts`: preview, sync and per-basename lookup contracts.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The tracker utility and workflow indexes match their sources. The instructions preview reports clean sync. After rendering, `.bkit/core/engine/tools/instructions.test.ts` and `.bkit/core/engine/audits/repo/rules-sync.test.ts` pass against this worktree, including byte equality of the installed and expected managed blocks.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `tracker-workflow-labels and workflow-labels include bkit:question cleared at start and failure` fails on `bkit:question` being absent from the synced rules or workflow `Labels:` clause
    - `.bkit/core/engine/tools/instructions.test.ts` `update-tracker preserves bkit:question in review state without next labels` fails on `bkit-utility-update-tracker.md` not handling `bkit:question`
    - `.bkit/core/engine/audits/repo/rules-sync.test.ts` `managed rules block names bkit:question alongside bkit:failed` fails on the managed `.agents/rules.md` block lacking `bkit:question`

<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `issues labels` adds `bkit:question` while keeping the phase label and setting `review` state on Linear and Jira | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 1 |
| `issues labels` clears `bkit:question` on `--phase`, `--failed=on`, and `--next` transitions | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 1 |
| `issues labels` rejects `--question=on` combined with `--phase`, `--failed=on`, or `--next` with exit 2 | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 1 |
| `issues labels --write --question=on` writes `bkit:question` and `review` state across GitHub, Linear, and Jira | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 1 |
| `issues labels --question=on` clears `bkit:failed` when both would otherwise coexist | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 1 |
| `workflows handover --post --question` writes `bkit:question`, sets `review` state, and prints `add`/`remove`/`labels`/`trackerState`/`labelsWrite` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows handover --post` without `--question` (Failure Path) never adds `bkit:question` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows handover --post --question` deduplicates the handover comment on re-stop at the same open question while still restoring `bkit:question` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows handover --post --question --no-comment` restores `bkit:question` without posting a handover comment | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows fail --post` drops `bkit:question` when adding `bkit:failed` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows waiting` exits 1 and writes the open question to `--summary-file` when an active run stopped on an open decision | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows waiting` exits 1 and quotes the handover question when debug or ship stopped `IN_PROGRESS` without a decision file | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| Only a permitted answer settling the current wait yields `answered: true`, including a manager answer where allowed | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| An automatic Stop, an unauthorized answer, a partial answer or an answer for another question, decision, workflow or run leaves the wait open | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| A ship or debug lookup from the main checkout finds the waiting build in the feature worktree despite a stale main copy | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows waiting` exits 0 for a `DONE` or `FAILED` run | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows waiting` leaves `status.jsonl` `IN_PROGRESS` with no `workflow-failed` row | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| Synced `tracker-workflow-labels` and `workflow-labels` clauses include `bkit:question` cleared at start and failure across rules and all six workflows | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |
| `bkit-utility-update-tracker.md` preserves `bkit:question` in review state with no `next:*` labels | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |
| Managed `.agents/rules.md` block stays synced with `.bkit/core/.agents/rules.md` and names `bkit:question` | Unit | `.bkit/core/engine/audits/repo/rules-sync.test.ts` | 4 |

## Deviations

publish=false
