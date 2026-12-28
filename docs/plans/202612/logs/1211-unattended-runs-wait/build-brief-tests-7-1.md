# Brief: group 7 — Challenge round 2 findings (tests)

Plan: Unattended runs wait on open questions Implementation Plan

## Why and what

### Context

Convert the issue's eight change-shape tasks directly for `/bkit-build #1211 publish=false`, against landed #1180 and #1300 (order: #1300 lands first on `dev`, and this build follows its `--by=worker` flag and `managedRunFor` binding check).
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
| Headless build hits the worker `decisions apply` exit 4 (following `#1300`'s `--by=worker` flag; hard blocker or owner-reserved choice such as an unnamed sensitive file) | Routes to Decision Pause step 7 handover, records `owner-pause`, sets `bkit:question` (and `review` state on Linear/Jira), releases the lock and stops `IN_PROGRESS` with no `workflow-failed` row and no `bkit:failed` label. |
| Headless debug hits `runs locate` exit 8 or 82 (ambiguous or missing CI run) | `RUNTIME_HEADLESS` is already held from Step 2 sub-step 2; routes to Loop Question steps 5-6 handover (`resumes at Step 2.`), sets `bkit:question`, releases the lock and stops `IN_PROGRESS`, never Failure Path. |
| Owner chooses `Stop` in a live session (build Decision Pause, debug Step 2 `runs locate` / Loop Question / Step 6 or 8 sensitive file, ship Merge Question) | Writes handover via `workflows handover --post --question`, sets `bkit:question`, releases the lock and stops `IN_PROGRESS`. |
| Headless run resumes an already-waiting run with no answer recorded | Step 1 clears `bkit:question`, then the workflow reaches the same open question, skips re-invoking `@bkit-debug-abort-handover`, restores `bkit:question` via `workflows handover --post --question --no-comment` (and engine `engine-action` dedup also blocks a second comment), releases the lock and stops without posting a second handover comment. |
| Live session resumes a waiting run with no answer recorded | Clears `bkit:question` at Step 1 and asks the open question even when `ask` is `false`. |
| An authorized owner answer (or, in a bound local managed run with a matching `active` marker, a permitted manager answer) settles the current pause | Step 1 clears `bkit:question` on resume. The same run follows the answer without asking again. Re-run rows (`why: rerun`) do not count, an owner-only question still requires the owner, and CI has no managed-run marker so only an owner answer counts in CI. |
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
| Only a permitted answer settling the current wait yields `answered: true` (owner, or bound managed-run manager via `#1300`'s binding check; never `why: rerun` and never manager in CI) | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| An automatic Stop, an unauthorized answer, a partial answer or an answer for another question, decision, workflow or run leaves the wait open | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| A ship or debug lookup from the main checkout finds the waiting build in the feature worktree despite a stale main copy | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows waiting` exits 0 for a `DONE` or `FAILED` run | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows waiting` leaves `status.jsonl` `IN_PROGRESS` with no `workflow-failed` row | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| Synced `tracker-workflow-labels` and `workflow-labels` clauses from `.bkit/instructions.md` include `bkit:question` cleared at start and failure across rules and all six workflows | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |
| `.bkit/core/prompts/bkit-utility-update-tracker.md` preserves `bkit:question` in review state with no `next:*` labels | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |
| After Task 4 rendering, the managed `.agents/rules.md` block stays synced with `.bkit/core/.agents/rules.md` and names `bkit:question` | Unit | `.bkit/core/engine/audits/repo/rules-sync.test.ts` | 4 |
| No ask point in `bkit-build.md`, `bkit-debug.md`, or `bkit-ship.md` sends an open question to the Failure Path | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 5 |
| `bkit-build.md` Decision Pause step 7 records `owner-pause` for headless stops too | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 5 |
| `bkit-build.md` Decision Pause handover passes `--question`, handles `labelsWrite` fallback, and uses `--no-comment` on headless re-stop | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `bkit-debug.md` Loop Question handover passes `--question`, Step 2 `runs locate` exit 8/82 routes headless and Stop to Loop Question steps 5-6, and headless re-stop uses `--no-comment` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `bkit-ship.md` Merge Question handover passes `--question` and uses `--no-comment` on headless re-stop | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `bkit_gate` in `.bkit/templates/.github/workflows/bkit-cloud.yml` skips with `waiting` verdict and writes a summary row when `bkit:question` is on the issue with no recorded answer | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 6 |
| CI success selects ship, then a matching answer resumes the same build at its saved step | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 6 |
| CI failure selects debug, then a matching answer resumes the same build at its saved step | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 6 |
| For either trigger a stale, unrelated or unauthorized answer leaves the feature build waiting and starts no agent | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 6 |
| Within 30 minutes only the answered, released wait resumes. Active work still blocks either trigger | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 6 |
| All three runner jobs check the feature worktree after agent success and report a new wait there even when the main checkout looks complete | Integration | `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts` | 6 |
| The `context` job in the template and `.github/workflows/bkit-cloud.yml` exposes `issue` and `fid` outputs for the runner jobs | Integration | `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts` | 6 |
| `.bkit/core/.bkit/workflows.md` states the single open-question rule in § Ask points without sending headless blockers to the Failure Path | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 7 |
| `.bkit/templates/tracker/bkit-tracker-guide.md` documents `bkit:question` in phase transitions and label descriptions | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 7 |
| bkit_gate fails closed with waiting when bkit:question is on the issue without a pushed pause or answer | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 9 |
| handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 10 |
| waiting detects a headless debug Step 2 question handover even when tracker comment posting fails | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 10 |
| waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 11 |
| waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 11 |
| active build with a recent decision answer but no handover still blocks dispatch within 30 minutes | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 12 |
| waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 13 |
| handover --post completes with route stop when status.jsonl contains a malformed line | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 14 |
| waiting keeps a later headless stop open after an earlier answered owner-pause in the same step | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 15 |
| waiting keeps a lowercase stop owner-answer open instead of treating it as answered | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 15 |
| bkit_gate fails closed on bkit:question when pr-head has no pushed pause record | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 16 |
| waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 17 |
| waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 18 |
| waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 19 |
| waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 20 |
| bkit_gate routes an answered debug wait on green CI to debug instead of ship | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 21 |
| waiting scrubs secrets and credential shapes from question output and summary file | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 22 |
| waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 23 |
| waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 24 |
| waiting detects a post-merge dev debug question handover after handover --post --push --question hands back | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 25 |
| waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 26 |
| waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 27 |
| answered debug wait dispatched on green CI succeeds through runs context without exit 8 | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 28 |
| waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 29 |
| waiting detects and resumes question-handover pauses when the handover markdown file is absent | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 30 |
| handover --post --push --question reports push failure when pushing the handover receipt commit is rejected | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 31 |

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

**Sensitive-file changes:** (Approved by owner `"Q184 A"` on 2026-12-27: https://github.com/cbartens/bkit/issues/1211#issuecomment-8108080594 — exact 77 entries across 70 paths at `de7f46a43`; any word-limit raise stays a separate owner ask.)

## Where it fits

- Group 1: Engine — `bkit:question` transitions, question handover, waiting check and shared rules — done
  - TASK 1: Add `bkit:question` label transitions and review state to `bkit issues labels` — done
  - TASK 2: Add `--question` and `--no-comment` to `bkit workflows handover` and drop `bkit:question` in `bkit workflows fail` — done
  - TASK 3: Add `bkit workflows waiting` for unattended wait detection, answer checks and job summary output — done
  - TASK 4: Update `.bkit/instructions.md`, `.bkit/core/.agents/rules.md` and `bkit-utility-update-tracker.md` for `bkit:question` — done
- Group 2: Workflows, cloud gate, docs and generated artifacts — done
  - TASK 5: Route headless open questions in `bkit-build.md`, `bkit-debug.md` and `bkit-ship.md` to question handover with `bkit:question` — done
  - TASK 6: Resume the waiting build from either CI trigger and report unresolved waits in all three runner jobs — done
  - TASK 7: Consolidate the single open-question rule and `bkit:question` documentation across shipped docs and tracker guide — done
  - TASK 8: Rebuild `dist/`, sync CLI docs, refresh installed mirrors after Task 4 and regenerate snapshots — done
- Group 3: Challenge round 1 findings — done
  - TASK 9: `bkit_gate` fails open and dispatches `/bkit-ship` or `/bkit-debug` when an issue carries `bkit:question` and `workflows waiting` returns `waiting: false, answered: false` — done
  - TASK 10: `handover --post --push --question` appends the `question-handover` `engine-action` row after `git commit` and `git push`, leaving the worktree dirty and dropping headless `debug` waits and cross-run comment dedup from the pushed branch — done
  - TASK 11: `waitingPause` keeps owner-answered builds permanently blocked as `waiting` on loop pauses with `Q2+` items (`Q1 = Try again`) and on mixed worker+owner hard-blocker pauses — gaps carried by TASK 23 — done
  - TASK 12: `waitingPause` and `bkit_gate` bypass the 30-minute active-build branch lock when an open decision has an owner answer without any handover — done
  - TASK 13: `waitingVerb` resolves the month bucket only from main checkout `root`, causing cloud runner jobs and `--worktree` lookups to miss waits in non-current month buckets — done
- Group 4: Decision Pause 2 takeover — Task 11 test fixture — done
  - TASK 23: Rewrite Task 11 loop-pause test fixture in `workflows.test.ts` to use valid `["Try again", "Decide"]` options — done
- Group 5: Challenge round 1 findings — done
  - TASK 14: `handoverVerb` calls throwing `readStatusRows(statusAbs)` unconditionally even on Failure Path handovers, crashing on malformed `status.jsonl` after pushing and before posting comments or returning `route: "stop"` — done
  - TASK 15: `waitingPause` non-decision branch prefers an older answered `owner-pause` over a later headless stop and checks `Stop` case-sensitively, marking open waits and lowercase `"stop"` replies as `answered: true` — done
  - TASK 16: `bkit_gate` fails open on `bkit:question` and dispatches `/bkit-ship` or `/bkit-debug` when `pr-head` has no pushed pause record — done
  - TASK 17: `waitingPause` drops owner `Stop`/rejection rows and manager `Stop` rows before last-row-wins folding, resurrecting superseded manager approvals — done
  - TASK 18: `waitingPause` prefers a prior `owner-pause` over a newer headless `Stop` and checks `Stop` case-sensitively, replaying stale answers to bypass the waiting gate — done
- Group 6: Challenge round 1 findings — done
  - TASK 19: `waitingVerb` throws an uncaught `EISDIR` error when `--summary-file=""` is passed (unset/empty `$GITHUB_STEP_SUMMARY`) and fails to treat empty `--issue`, `--worktree`, and `--month` values as absent — done
  - TASK 20: `waitingPause` drops non-loop open hard-blocker questions (`Q2+`) from `question` and `$GITHUB_STEP_SUMMARY` whenever `decision-counts.loop` is present, and returns empty string on blank `loop.question` — done
  - TASK 21: `bkit_gate` logs `resuming answered $wait_wf wait` but dispatches the wrong phase when an answered `debug` or `ship` wait triggers on the opposite CI conclusion — done
  - TASK 22: `waitingVerb` writes unredacted handover and decision text to stdout and `--summary-file` (`$GITHUB_STEP_SUMMARY`) without `scrubSecrets` — done
- Group 7: Challenge round 2 findings — this group
  - TASK 24: `waitingPause` strips worker-applied `Q1 = Decide` on a loop+hard-blocker pause, deadlocking owner-answered builds as `waiting` — open
  - TASK 25: `handover --post --push --question` on `dev` (`shared = true`) deletes `debug-handover.md` and strips `debug` wait rows from the runner checkout via `handBack`, causing `bkit-cloud.yml`'s `Fail if waiting on open question` step to exit 0 (green) — open
  - TASK 26: `waitingPause` non-decision branch grabs an earlier non-`Stop` `decision-answer` (such as Step 6 `"Switch to soak"`) after `lastStepDone`, classifying Group 4 owner-only `debug` sensitive-file pauses as `managerEligible = true` — open
  - TASK 27: `waitingPause` treats a live-session Step 4 `owner-pause` plus a stale `build-handover.md` from an earlier pause as a confirmed released handover, bypassing the 30-minute active-build branch lock on Pause 2+ — open
  - TASK 28: `bkit_gate` routing an answered `debug` wait on green CI to `PHASE=debug ARG=$PR_NUMBER` crashes `/bkit-auto` Step 1 (`runs context` exit 8: no failed CI run at PR head) into Failure Path and writes `bkit:failed` — open
- Group 8: Challenge round 2 findings — next
  - TASK 29: `waitingPause` classifies an owner-only `debug` Step 8 sensitive-file handover as manager-eligible after Step 6's `Switch to soak` `decision-answer` — open
  - TASK 30: `waitingPause` and `bkit_gate` fail to detect or resume a waiting handover when `@bkit-debug-abort-handover` failed and left no `{workflow}-handover.md` despite a recorded `question-handover` row — open
  - TASK 31: `handoverVerb` silently swallows `git commit` and second `pushBranch` / `landFailedRecord` receipt failures, reporting exit 0 and `pushed: true` while leaving the `engine-action` dedup receipt unpushed or dirty — open

### Skills to read

None.

## The work

<!-- bkit:task 24 start -->

- [ ] **TASK 24:** `waitingPause` strips worker-applied `Q1 = Decide` on a loop+hard-blocker pause, deadlocking owner-answered builds as `waiting`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1798` · **Round:** 2
  - **DONE WHEN:** `waitingPause` preserves a worker-applied `Q1` loop answer when `choice === "Decide"` and `item.recommended === "Decide"` (while still rejecting worker `Stop` and worker `Try again` on `Q1`), so a loop+hard-blocker pause settles once the owner (or bound manager) answers the open `Q2+` items and reports only open questions before settlement.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2` fails on `workflows waiting --check-answered` stripping worker `Q1 = Decide` and returning `waiting: true, answered: false`

<!-- bkit:task 24 end -->

<!-- bkit:task 25 start -->

- [ ] **TASK 25:** `handover --post --push --question` on `dev` (`shared = true`) deletes `debug-handover.md` and strips `debug` wait rows from the runner checkout via `handBack`, causing `bkit-cloud.yml`'s `Fail if waiting on open question` step to exit 0 (green)
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1609` · **Round:** 2
  - **DONE WHEN:** After `handover --post --push --question` lands a waiting pause from a `dev` checkout (post-merge `debug`), `bkit workflows waiting` run in that checkout detects the landed waiting pause, appends `### Waiting on open question` to `--summary-file`, and exits `1` while leaving `status.jsonl` `IN_PROGRESS` with no `workflow-failed` row.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting detects a post-merge dev debug question handover after handover --post --push --question hands back` fails on `handBack` removing `debug-handover.md` and the `debug` rows from the `dev` checkout so `workflows waiting` exits `0` with `waiting: false` instead of exit `1` with `waiting: true`

<!-- bkit:task 25 end -->

<!-- bkit:task 26 start -->

- [ ] **TASK 26:** `waitingPause` non-decision branch grabs an earlier non-`Stop` `decision-answer` (such as Step 6 `"Switch to soak"`) after `lastStepDone`, classifying Group 4 owner-only `debug` sensitive-file pauses as `managerEligible = true`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1901` · **Round:** 2
  - **DONE WHEN:** In `waitingPause`'s non-decision branch, `headlessDecision` matches only a worker `Stop` `decision-answer` row not superseded by a later `owner-pause`, and when an `owner-pause` precedes `question-handover` without a newer worker `Stop`, `managerEligible` derives from that `owner-pause` so Group 4 sensitive-file and escalation pauses never accept `by: "manager"` answers.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak` fails on `waitingPause` matching Step 6's `Switch to soak` (`point: "debug.fix"`) row, setting `managerEligible = true`, and returning `answered: true, waiting: false` for a bound manager `owner-answer`

<!-- bkit:task 26 end -->

<!-- bkit:task 27 start -->

- [ ] **TASK 27:** `waitingPause` treats a live-session Step 4 `owner-pause` plus a stale `build-handover.md` from an earlier pause as a confirmed released handover, bypassing the 30-minute active-build branch lock on Pause 2+
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1831` · **Round:** 2
  - **DONE WHEN:** `waitingPause` requires a handover-specific marker (`question-handover` or `engine-action` `question-handover`) after `lastStepDone` and the current pause's `decision-counts` (never bare Step 4 `owner-pause` plus a stale `build-handover.md`) before reporting an answered build decision as a released handover eligible for `WAIT_RESUMED=true`, updating any test fixtures that seeded `owner-pause` without `question-handover`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover` fails on `waitingPause` returning `answered: true` with Pause 1's stale `build-handover.md` instead of `waiting: false, answered: false` when Pause 2 has only `owner-pause` + owner `decision-answer` and no `question-handover`

<!-- bkit:task 27 end -->

<!-- bkit:task 28 start -->

- [ ] **TASK 28:** `bkit_gate` routing an answered `debug` wait on green CI to `PHASE=debug ARG=$PR_NUMBER` crashes `/bkit-auto` Step 1 (`runs context` exit 8: no failed CI run at PR head) into Failure Path and writes `bkit:failed`
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/templates/.github/workflows/bkit-cloud.yml:568` · **Round:** 2
  - **UPDATE:** `.bkit/core/engine/commands/workflow/runs.ts`: per owner direction `"Q210 B.1"` (https://github.com/cbartens/bkit/issues/1211#issuecomment-8123159960), allow `runs context --phase=debug --arg=<PR>` to resolve cleanly without exit 8 (`EXIT_NO_RUN_ID`) when resuming an answered `debug` wait whose PR head now has green CI, and rebuild `dist/commands/workflow/runs.js`.
  - **UPDATE:** `.bkit/core/workflows/bkit-auto.md`: allow Step 1 / Gate 1 to dispatch `/bkit-debug {FID} {REF}` cleanly without requiring `RUN_ID` when resuming an answered `debug` wait on green CI, refresh mirrors/snapshots via `bkit upgrade`, and keep `workflows` within `scripts/gate/bkit-text-ceiling.json`.
  - **DONE WHEN:** `bkit runs context --phase=debug --arg=<PR>` succeeds without exit 8 (`EXIT_NO_RUN_ID`) when the PR's feature worktree holds an answered `debug` wait on a green PR head, `.bkit/core/workflows/bkit-auto.md` (and its rendered mirrors/snapshots) dispatches `/bkit-debug {FID} {REF}` cleanly without requiring `RUN_ID` in that resumed-wait case, `dist/commands/workflow/runs.js` is rebuilt, `pnpm bkit:text:ceiling check` passes, and `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` `answered debug wait dispatched on green CI succeeds through runs context without exit 8` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` `answered debug wait dispatched on green CI succeeds through runs context without exit 8` fails on feeding `bkit_gate`'s emitted `phase=debug, arg=$PR_NUMBER` into `bkit runs context` against a green PR head and hitting exit `8` (`EXIT_NO_RUN_ID`)

<!-- bkit:task 28 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `workflows handover --post --question` writes `bkit:question`, sets `review` state, and prints `add`/`remove`/`labels`/`trackerState`/`labelsWrite` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows handover --post` without `--question` (Failure Path) never adds `bkit:question` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows handover --post --question` deduplicates the handover comment on re-stop at the same open question while still restoring `bkit:question` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows handover --post --question --no-comment` restores `bkit:question` without posting a handover comment | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows fail --post` drops `bkit:question` when adding `bkit:failed` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows waiting` exits 1 and writes the open question to `--summary-file` when an active run stopped on an open decision | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows waiting` exits 1 and quotes the handover question when debug or ship stopped `IN_PROGRESS` without a decision file | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| Only a permitted answer settling the current wait yields `answered: true` (owner, or bound managed-run manager via `#1300`'s binding check; never `why: rerun` and never manager in CI) | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| An automatic Stop, an unauthorized answer, a partial answer or an answer for another question, decision, workflow or run leaves the wait open | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| A ship or debug lookup from the main checkout finds the waiting build in the feature worktree despite a stale main copy | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows waiting` exits 0 for a `DONE` or `FAILED` run | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows waiting` leaves `status.jsonl` `IN_PROGRESS` with no `workflow-failed` row | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `bkit_gate` in `.bkit/templates/.github/workflows/bkit-cloud.yml` skips with `waiting` verdict and writes a summary row when `bkit:question` is on the issue with no recorded answer | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 6 |
| CI success selects ship, then a matching answer resumes the same build at its saved step | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 6 |
| CI failure selects debug, then a matching answer resumes the same build at its saved step | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 6 |
| For either trigger a stale, unrelated or unauthorized answer leaves the feature build waiting and starts no agent | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 6 |
| Within 30 minutes only the answered, released wait resumes. Active work still blocks either trigger | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 6 |
| bkit_gate fails closed with waiting when bkit:question is on the issue without a pushed pause or answer | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 9 |
| handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 10 |
| waiting detects a headless debug Step 2 question handover even when tracker comment posting fails | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 10 |
| waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 11 |
| waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 11 |
| active build with a recent decision answer but no handover still blocks dispatch within 30 minutes | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 12 |
| waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 13 |
| handover --post completes with route stop when status.jsonl contains a malformed line | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 14 |
| waiting keeps a later headless stop open after an earlier answered owner-pause in the same step | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 15 |
| waiting keeps a lowercase stop owner-answer open instead of treating it as answered | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 15 |
| bkit_gate fails closed on bkit:question when pr-head has no pushed pause record | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 16 |
| waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 17 |
| waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 18 |
| waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 19 |
| waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 20 |
| bkit_gate routes an answered debug wait on green CI to debug instead of ship | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 21 |
| waiting scrubs secrets and credential shapes from question output and summary file | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 22 |
| waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 23 |
| waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 24 |
| waiting detects a post-merge dev debug question handover after handover --post --push --question hands back | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 25 |
| waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 26 |
| waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 27 |
| answered debug wait dispatched on green CI succeeds through runs context without exit 8 | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 28 |
| waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 29 |
| waiting detects and resumes question-handover pauses when the handover markdown file is absent | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 30 |
| handover --post --push --question reports push failure when pushing the handover receipt commit is rejected | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 31 |
