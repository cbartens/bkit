# Unattended runs wait on open questions Implementation Plan

## Context

Convert the issue's eight change-shape tasks directly for `/bkit-build #1211 publish=false`, against landed #1180 and #1300 (order: #1300 lands first on `dev`, and this build follows its `--by=worker` flag and `managedRunFor` binding check).
Each group allows up to 5 tasks and 25 TEST FIRST tests. Each task allows up to 10 tests across 3 files. Group 1 has 4 tasks and 20 tests. Group 2 has 4 tasks and 14 tests.

## Narrative

An unanswered workflow question produces one resumable handover. Keep the run `IN_PROGRESS`, retain its phase label, add `bkit:question`, release the lock and resume from the recorded answer or the same open question. Unattended cloud jobs signal non-success and name the question; real failures retain the Failure Path.

## Success Criteria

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
| waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 32 |
| waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 32 |
| answered debug wait dispatched on green CI succeeds through runs context without exit 8 | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | 33 |

## Out of Scope

- **Errors keep the Failure Path.** A failed command, a refused gate, a used-up recovery budget and missing authorization are failures, not questions.
- **Step 1 questions stay as they are.** The branch-name, issue-reference and more-than-one-issue asks, and debug's "which branch did you mean" ask, come before the run holds its lock or has a status file, so there is nothing to resume.
- **Deliberate no-owner routes stay as they are.** The design grill assumes every answer when nobody is asked, and ship's Confirm Assumed Items defers and merges.
- **`ask` stays fixed for the run** (`.bkit/core/.bkit/workflows.md` § Ask points, "Limits are fixed for the run"). A resume never re-reads it.
- **Who may answer is out of scope.** [#1153 — Who may answer each ask-the-human rule in a managed run](https://github.com/cbartens/bkit/issues/1153) decides which questions the manager may answer, and [#1073 — `/bkit-manage` with PR landing](https://github.com/cbartens/bkit/issues/1073) builds the manager's own answer value.
- **All hosts and all three trackers behave the same.** The change sits in the workflows and the engine, not in one host's settings, and the label works on GitHub, Linear and Jira the way `bkit:failed` does.

- Keep the existing gate, records, labels and runner jobs. Add no service, polling or queue. Preserve cloud execution settings, credentials, permissions, answer authority and normal dispatch when no question is pending.
- Cursor uses native Automations; Antigravity gets no cloud runner job. Task 7 records these host limits.

## 👤 ⚠️ Breaking Changes & Naming Review

Keep the additive `bkit:question` label, `issues labels --question=on|off`, handover flags `--question`, `--no-comment`, `--issue`, `--label` and the `workflows waiting` command.

[check this first] Only the owner's personal check below confirms these exact changes. Stop before any uncovered edit and obtain the owner's specific `Fix now`. Plan acceptance and tracker comments grant no protected edits.

**Sensitive-file changes:** (Approved by owner `"Q184 A"` on 2026-12-27: https://github.com/cbartens/bkit/issues/1211#issuecomment-8108080594 — exact 77 entries across 70 paths at `de7f46a43`; any word-limit raise stays a separate owner ask.)

- `.bkit/instructions.md` — Task 4. Replace and retire only `tracker-next-labels`, `tracker-workflow-labels`, `tracker-failure-label` and `workflow-labels`. A wait keeps the phase, adds `bkit:question` in review and clears `next:*` and `bkit:failed`. Start, failure and next transitions clear the question.
- `.bkit/core/.agents/rules.md` — Task 4. Sync the three tracker clauses above.
- `.bkit/core/prompts/bkit-utility-update-tracker.md` — Task 4. Sync the tracker clauses it carries. Keep `bkit:question` in `REVIEW_STATE` without `next:*`.
- `.bkit/core/.bkit/prompts.md` — Task 4. Align the tracker utility row with that review state.
- `.bkit/core/workflows/bkit-auto.md` — Task 4. Sync only the `Labels` clause for `bkit:question`. Task 28 (approved by owner `"Q210 B.1"` on 2026-12-28: https://github.com/cbartens/bkit/issues/1211#issuecomment-8123159960): allow Gate 1 / Step 1 dispatch of `/bkit-debug {FID} {REF}` without `RUN_ID` when resuming an answered `debug` wait on green CI, and refresh its mirrors/snapshots.
- `.bkit/core/engine/commands/workflow/runs.ts` and `dist/commands/workflow/runs.js` — Task 28 (approved by owner `"Q210 B.1"` on 2026-12-28: https://github.com/cbartens/bkit/issues/1211#issuecomment-8123159960): permit `runs context --phase=debug --arg=<PR>` to resolve cleanly without exit 8 (`EXIT_NO_RUN_ID`) when resuming an answered `debug` wait on green CI (no failed CI run at PR head).
- `.bkit/core/workflows/bkit-build.md` — Task 4. Sync only the `Labels` clause for `bkit:question`.
- `.bkit/core/workflows/bkit-debug.md` — Task 4. Sync only the `Labels` clause for `bkit:question`.
- `.bkit/core/workflows/bkit-design.md` — Task 4. Sync only the `Labels` clause for `bkit:question`.
- `.bkit/core/workflows/bkit-plan.md` — Task 4. Sync only the `Labels` clause for `bkit:question`.
- `.bkit/core/workflows/bkit-ship.md` — Task 4. Sync only the `Labels` clause for `bkit:question`.
- `.bkit/core/.bkit/workflows.md` — Task 4. Align the six workflow index entries with the label transitions.
- `.agents/rules.md` — Task 4. Render the managed tracker clauses before the byte comparison. Preserve all project text.
- `.bkit/core/workflows/bkit-build.md` — Task 5. Decision Pause routes unanswered questions and owner Stop to one resumable handover. Record the pause on headless exit 4. Restore the label with fallback and suppress repeat handovers.
- `.bkit/core/workflows/bkit-debug.md` — Task 5. CI run selection and Loop Question route unanswered questions and owner Stop to one resumable handover. Read the runtime before run selection and handle exits 8 and 82. Restore the label with fallback and suppress repeat handovers.
- `.bkit/core/workflows/bkit-ship.md` — Task 5. Merge Question routes unanswered questions and owner Stop to one resumable handover. Restore the label with fallback and suppress repeat handovers.
- `.bkit/core/.bkit/workflows.md` — Task 5. Align the build, debug and ship entries with those handover routes.
- `.bkit/instructions.md` — Task 5. Refresh only local entries for those three changed routes. Keep all other shared clauses intact.
- `.bkit/templates/.github/workflows/bkit-cloud.yml` — Task 6. Expose `issue` and full `fid` in `context`. In `bkit_gate`, use trusted code against the triggering checkout. Summarize and skip unresolved waits. For ship or debug, resume only the matching answered, released build once at its saved step with its issue argument. After success in `run`, `opencode` and `codex`, report a new worktree wait and exit 1.
- `.github/workflows/bkit-cloud.yml` — Task 6. Mirror only those context, gate and runner changes. Keep four `runs-on` and three Node substitutions.
- `.bkit/core/.bkit/workflows.md` — Task 7. State the waiting rule once in Ask points and align Decision Pause, debug run selection and tracker transitions.
- `.bkit/core/.bkit/trackers.md` — Task 7. Document question-label writes on start, failure and handover.
- `.bkit/core/.bkit/cloud.md` — Task 7. Describe cross-phase resume, active-build protection, wait summaries and the Cursor and Antigravity host limits.
- `.bkit/templates/tracker/bkit-tracker-guide.md` — Task 7. Update the phase table, assignee guidance and waiting-label description.
- `.bkit/core/.bkit/cli.md` — Task 8. Sync the generated region for `issues labels`, `workflows handover`, `workflows waiting` and the `decisions apply` exit 4 help.
- `dist/commands/workflow/issues.js` — Task 1. Compile only the question-label transitions from the corresponding source. Task 8 verifies parity.
- `dist/commands/workflow/workflows.js` — Task 2. Compile only the handover and failure labels from the corresponding source. Task 8 verifies parity.
- `dist/commands/workflow/workflows.js` — Task 3. Compile only the waiting lookup and summary from the corresponding source. Task 8 verifies parity.
- `dist/commands/workflow/decisions.js` — Task 3. Compile only the exit 4 help from the corresponding source. Task 8 verifies parity.
- `.claude/commands/bkit-auto.md` — Task 8. Render Task 4 labels. Update its existing hash only if changed.
- `.cursor/commands/bkit-auto.md` — Task 8. Render Task 4 labels. Update its existing hash only if changed.
- `.opencode/commands/bkit-auto.md` — Task 8. Render Task 4 labels. Update its existing hash only if changed.
- `.agents/skills/bkit-auto/SKILL.md` — Task 8. Render Task 4 labels.
- `.agents/plugins/bkit/skills/bkit-auto/SKILL.md` — Task 8. Render Task 4 labels.
- `.claude/commands/bkit-build.md` — Task 8. Render Task 4 labels and Task 5 Decision Pause. Update its existing hash only if changed.
- `.cursor/commands/bkit-build.md` — Task 8. Render Task 4 labels and Task 5 Decision Pause. Update its existing hash only if changed.
- `.opencode/commands/bkit-build.md` — Task 8. Render Task 4 labels and Task 5 Decision Pause. Update its existing hash only if changed.
- `.agents/skills/bkit-build/SKILL.md` — Task 8. Render Task 4 labels and Task 5 Decision Pause.
- `.agents/plugins/bkit/skills/bkit-build/SKILL.md` — Task 8. Render Task 4 labels and Task 5 Decision Pause.
- `.claude/commands/bkit-debug.md` — Task 8. Render Task 4 labels and Task 5 CI run selection and Loop Question. Update its existing hash only if changed.
- `.cursor/commands/bkit-debug.md` — Task 8. Render Task 4 labels and Task 5 CI run selection and Loop Question. Update its existing hash only if changed.
- `.opencode/commands/bkit-debug.md` — Task 8. Render Task 4 labels and Task 5 CI run selection and Loop Question. Update its existing hash only if changed.
- `.agents/skills/bkit-debug/SKILL.md` — Task 8. Render Task 4 labels and Task 5 CI run selection and Loop Question.
- `.agents/plugins/bkit/skills/bkit-debug/SKILL.md` — Task 8. Render Task 4 labels and Task 5 CI run selection and Loop Question.
- `.claude/commands/bkit-design.md` — Task 8. Render Task 4 labels. Update its existing hash only if changed.
- `.cursor/commands/bkit-design.md` — Task 8. Render Task 4 labels. Update its existing hash only if changed.
- `.opencode/commands/bkit-design.md` — Task 8. Render Task 4 labels. Update its existing hash only if changed.
- `.agents/skills/bkit-design/SKILL.md` — Task 8. Render Task 4 labels.
- `.agents/plugins/bkit/skills/bkit-design/SKILL.md` — Task 8. Render Task 4 labels.
- `.claude/commands/bkit-plan.md` — Task 8. Render Task 4 labels. Update its existing hash only if changed.
- `.cursor/commands/bkit-plan.md` — Task 8. Render Task 4 labels. Update its existing hash only if changed.
- `.opencode/commands/bkit-plan.md` — Task 8. Render Task 4 labels. Update its existing hash only if changed.
- `.agents/skills/bkit-plan/SKILL.md` — Task 8. Render Task 4 labels.
- `.agents/plugins/bkit/skills/bkit-plan/SKILL.md` — Task 8. Render Task 4 labels.
- `.claude/commands/bkit-ship.md` — Task 8. Render Task 4 labels and Task 5 Merge Question. Update its existing hash only if changed.
- `.cursor/commands/bkit-ship.md` — Task 8. Render Task 4 labels and Task 5 Merge Question. Update its existing hash only if changed.
- `.opencode/commands/bkit-ship.md` — Task 8. Render Task 4 labels and Task 5 Merge Question. Update its existing hash only if changed.
- `.agents/skills/bkit-ship/SKILL.md` — Task 8. Render Task 4 labels and Task 5 Merge Question.
- `.agents/plugins/bkit/skills/bkit-ship/SKILL.md` — Task 8. Render Task 4 labels and Task 5 Merge Question.
- `.claude/agents/bkit-utility-update-tracker.md` — Task 8. Render Task 4 tracker rules and review state. Update its existing hash only if changed.
- `.cursor/agents/bkit-utility-update-tracker.md` — Task 8. Render Task 4 tracker rules and review state. Update its existing hash only if changed.
- `.opencode/agents/bkit-utility-update-tracker.md` — Task 8. Render Task 4 tracker rules and review state. Update its existing hash only if changed.
- `.codex/agents/bkit-utility-update-tracker.toml` — Task 8. Render Task 4 tracker rules and review state. Update its existing hash only if changed.
- `.agents/plugins/bkit/agents/bkit-utility-update-tracker.md` — Task 8. Render Task 4 tracker rules and review state.
- `.bkit/prompts.md` — Task 8. Render Task 4 utility index. Update its existing hash only if changed.
- `.bkit/workflows.md` — Task 8. Render Tasks 4, 5 and 7 workflow index and waiting rule. Update its existing hash only if changed.
- `.bkit/cloud.md` — Task 8. Render Task 7 cloud outcomes and host limits. Update its existing hash only if changed.
- `.bkit/trackers.md` — Task 8. Render Task 7 tracker interactions. Update its existing hash only if changed.
- `.bkit/cli.md` — Task 8. Render Task 8 CLI region. Update its existing hash only if changed.
- `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` — Task 8. Refresh Task 4 labels and Task 5 Decision Pause only.
- `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt` — Task 8. Refresh Task 4 labels and Task 5 CI run selection and Loop Question only.
- `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt` — Task 8. Refresh Task 4 labels only.
- `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt` — Task 8. Refresh Task 4 labels only.
- `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt` — Task 8. Refresh Task 4 labels and Task 5 Merge Question only.
- `.bkit/version` — Task 8. Update `canonicalHashes` only for the 27 paths marked above, keyed by exact path. No key additions or removals. Preserve `pinnedVersion` and `claudeAllowDerived`.
- `docs/capabilities.md` — Task 8. If graph refresh changes the staged engine register, retain only feature-derived changes between `graphify:start` and `graphify:end`.
- `DETAILS.md` — Task 8. If the package diagram changes, mirror only that register’s generated diagram between `graph:packages:start` and `graph:packages:end`.
- `scripts/gate/bkit-text-ceiling.json` — Task 8. Use `pnpm bkit:text:ceiling lower` only for reduced staged totals against the current `dev` ceiling (`rules` 5844, `prompts` 86571, `workflows` 58512). Never raise a limit, edit the checker or trim unrelated text; any genuine new wording above the `dev` limit is raised only by the owner's own `bkit:text:ceiling update` at review (as allowed for `#1127`, Q100).

### Generation limits

- After confirmation, preview generation in verified isolated scratch space using this feature worktree's sources, build and executable. Compare every delta with this list before applying it. Stop on any extra path, key or change.
- Task 8 lists generated outputs for both groups. At an earlier required generation step, include only the listed outputs derived from tasks already implemented. Never edit copies by hand. Keep `dist/cli.js` executable and unchanged. No generator, graph rule, setting, hook, permission, credential, package or lockfile changes.
- Keep existing answer authority, failure routes, lock acquisition and release, opt-in, agent selection, active-build and stale-run checks, dispatch limits and runner settings. Preserve all 34 planned tests and existing assertions.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Alternative Approaches & Recommendations

1. Decision order step 1 rules out passing the gate without resuming the correct run and checking installed rules before rendering them. Steps 2 and 3 preserve the existing handover, answer records, tracker adapters and active-build protection. The gate and runner checks use the same engine lookup.
2. A separate waiting label or a failed workflow would duplicate tracker state or lose resumability. Retain the recorded choices `1211-unattended-waiting-reuses-bkit-question-label` (note: `docs/decisions.jsonl` records the `#948` choice date as 2026-11-14 while the `#1211` owner confirmation comment is dated 2026-12-14) and `1211-resumable-wait-cloud-outcome`; no new decision rows.

## Documentation Consultation

The index `.agents/docs.md` names the recommended paths below. No applicable source is a starter.

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | `docs/architecture.md` § Package boundaries, Tracker reporting boundary, Consumer Integration Model | Covered | Extend commands and canonical payloads; no new component. Tasks 1, 8. |
| Technology | `docs/technology.md` | Yes | `docs/technology.md` § Stack, Build & Output, Conventions | Covered | Reuse TypeScript, pnpm, Vitest and generated dist. Tasks 1, 8. |
| Security | `docs/security.md` | Yes | `docs/security.md` § Authorization, Input validation, CI Auto-Route Trust (bkit-cloud) | Covered | Keep answer authority and credential/permission settings. Tasks 1, 3, 6. |
| Testing | `docs/testing.md` | Yes | `docs/testing.md` § Tiers this project has, Test data, What not to test, Authoring rule test coverage | Covered | Use real local filesystem/command boundaries, offline external-command fixtures and extracted cloud bash; no remote CI. Tasks 1, 4, 6. |
| Data schema | `docs/data-schema.md` | Yes — existing run rows | `docs/data-schema.md` § Checkout records, Private outbox records | Covered | Reuse status and engine-action records; no DB or schema migration. Tasks 2, 3. |
| Deployments | `docs/deployments.md` | Yes — cloud job outcome | `docs/deployments.md` § bkit-cloud.yml — cloud-agent lane (one agent per run) | Covered | Preserve dispatch/credential scope and template parity. Task 6. |
| Design | `docs/design.md` | No — no UI | None | Not applicable | None. |
| Observability | `docs/observability.md` | No — existing job summary output only | `docs/observability.md` Input § Edge Cases and task 6; docs/testing.md § Test reports | Not applicable | No new logging pipeline or metric. |
| Setup | `docs/setup.md` | No — no setup changes | None | Not applicable | None. |
| Noise | `docs/noise.md` | No — no noise policy changes | None | Not applicable | None. |

## Reuse Inventory

Searches: scoped in-repo `rg -l`, then capped symbol/text matches; `docs/capabilities.md` and `docs/areas.md` confirm existing workflow/tracker ownership. Current practice in `docs/technology.md` and `docs/testing.md` uses Node filesystem/process APIs, Vitest and GitHub Actions job outputs; no dependency or framework addition is needed. These searches found an existing candidate for every capability.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Question-label transitions | `.bkit/core/engine/commands/workflow/issues.ts` | Symbol search `transitionLabels`, `trackerState`; existing LabelTransition and tracker adapters | Same file; current command, clause or catalog | EXTEND | Modify in task 1; preserve its callers and contract. |
| Question handover, dedup and failure cleanup | `.bkit/core/engine/commands/workflow/workflows.ts` | Symbol search `handoverVerb`, `writeFailedLabels`; tracker.ts `runActionKey` and `postForVerb` | Same file; current command, clause or catalog | EXTEND | Modify in task 2; preserve its callers and contract. |
| Waiting and answered projection | `.bkit/core/engine/commands/workflow/workflows.ts` | Symbol search `openDecision`, `loopAutoStopped`, `decisionItems`; existing real-file lifecycle fixtures | Same file; current command, clause or catalog | EXTEND | Modify in task 3; preserve its callers and contract. |
| Apply help route | `.bkit/core/engine/commands/workflow/decisions.ts` | Capped search `headless.*Failure`; existing apply exit 4 help | Same file; current command, clause or catalog | EXTEND | Modify in task 3; preserve its callers and contract. |
| Shared label wording | `.bkit/instructions.md` | Scoped `rg -l` / `rg -n -m 2` for `workflow-labels`, `bkit:failed` | Same file; current command, clause or catalog | EXTEND | Modify in task 4; preserve its callers and contract. |
| Managed tracker rules | `.bkit/core/.agents/rules.md` | Same clause search; existing sync tool and managed rules audit | Same file; current command, clause or catalog | EXTEND | Modify in task 4; preserve its callers and contract. |
| Tracker maintenance | `.bkit/core/prompts/bkit-utility-update-tracker.md` | Same scoped search; existing REVIEW_STATE and synced rules | Same file; current command, clause or catalog | EXTEND | Modify in task 4; preserve its callers and contract. |
| Tracker utility index | `.bkit/core/.bkit/prompts.md` | § Utility (Ad-hoc) lists `bkit-utility-update-tracker` | Existing utility row | EXTEND | Keep the prompt and its index in sync in Task 4. |
| Workflow label clause | `.bkit/core/workflows/bkit-design.md` | Scoped `rg -l` / `rg -n -m 2` for Labels, handover and bkit:failed | Same file; current command, clause or catalog | EXTEND | Modify in task 4; preserve its callers and contract. |
| Workflow label clause | `.bkit/core/workflows/bkit-plan.md` | Scoped `rg -l` / `rg -n -m 2` for Labels, handover and bkit:failed | Same file; current command, clause or catalog | EXTEND | Modify in task 4; preserve its callers and contract. |
| Workflow label clause | `.bkit/core/workflows/bkit-auto.md` | Scoped `rg -l` / `rg -n -m 2` for Labels, handover and bkit:failed | Same file; current command, clause or catalog | EXTEND | Modify in task 4; preserve its callers and contract. |
| Workflow label clause and waiting route | `.bkit/core/workflows/bkit-build.md` | Scoped `rg -l` / `rg -n -m 2` for Labels, handover and bkit:failed | Same file; current command, clause or catalog | EXTEND | Modify in task 4, 5; preserve its callers and contract. |
| Workflow label clause and waiting route | `.bkit/core/workflows/bkit-debug.md` | Scoped `rg -l` / `rg -n -m 2` for Labels, handover and bkit:failed | Same file; current command, clause or catalog | EXTEND | Modify in task 4, 5; preserve its callers and contract. |
| Workflow label clause and waiting route | `.bkit/core/workflows/bkit-ship.md` | Scoped `rg -l` / `rg -n -m 2` for Labels, handover and bkit:failed | Same file; current command, clause or catalog | EXTEND | Modify in task 4, 5; preserve its callers and contract. |
| Waiting cloud gate and outcome | `.bkit/templates/.github/workflows/bkit-cloud.yml` | Scoped bkit_gate search; existing context and three runner jobs; extracted-step integration fixtures | Same file; current command, clause or catalog | EXTEND | Modify in task 6; preserve its callers and contract. |
| Dogfood cloud parity | `.github/workflows/bkit-cloud.yml` | Same search; existing dogfood template substitution audit | Same file; current command, clause or catalog | EXTEND | Modify in task 6; preserve its callers and contract. |
| Canonical open-question rule | `.bkit/core/.bkit/workflows.md` | Scoped Ask points / handover search; current workflow catalog | Same file; current command, clause or catalog | EXTEND | Modify in task 7; preserve its callers and contract. |
| Tracker interaction reference | `.bkit/core/.bkit/trackers.md` | Scoped Interaction catalog / review search; existing label-write interactions | Same file; current command, clause or catalog | EXTEND | Modify in task 7; preserve its callers and contract. |
| Cloud outcomes and host limits | `.bkit/core/.bkit/cloud.md` | Scoped bkit_gate / review search; existing host support matrix and native Cursor triggers | Same file; current command, clause or catalog | EXTEND | Modify in task 7; preserve its callers and contract. |
| Tracker guide waiting label | `.bkit/templates/tracker/bkit-tracker-guide.md` | Scoped review search; existing phase events and label descriptions | Same file; current command, clause or catalog | EXTEND | Modify in task 7; preserve its callers and contract. |
| CI auto-route trust docs | `docs/security.md` | § CI Auto-Route Trust (lines 283-289) | Existing trust section | EXTEND | Update in task 7 for PR-head answer-row resume trust (forged row is LOW under threat model). |
| CLI documentation | `.bkit/core/.bkit/cli.md` | Existing generated-region contract; package.json cli:sync and build scripts | Same file; current command, clause or catalog | EXTEND | Modify in task 8; preserve its callers and contract. |

## Agent Execution Runbook

Before each authored source change, read all applicable sections of `.bkit/authoring.md` § Which Sections Apply and run `pnpm instructions:show --file {basename}` for each prompt/workflow/rule carrier. Change canonical sources, preview the no-flag instructions sync before writing, and stop on any unexpected or extra protected delta. Re-read every changed passage under § Before You Save; retain exact routes, literals, order, stop conditions and test contracts. Check the ceiling on staged sources, lower reduced totals only through the prescribed lower command, and never raise it.

All logic tasks land their matrix tests and fix affected existing tests in the same task. Use real temporary run files and the command dispatcher. Stub only external transport. Cloud tests execute the extracted bash against real local Git/run fixtures. Task 4 renders the managed rules before its audit. Task 8 refreshes all authorized mirrors and snapshots after the remaining source changes.

Generation uses this worktree's source, build and executable. Preview installed output in isolation, then apply only the authorized generated set; stop on unexpected deltas. Never render with the main checkout's installed bkit.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Engine — `bkit:question` transitions, question handover, waiting check and shared rules

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add `bkit:question` label transitions and review state to `bkit issues labels`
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

- [x] **TASK 2:** Add `--question` and `--no-comment` to `bkit workflows handover` and drop `bkit:question` in `bkit workflows fail`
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

- [x] **TASK 3:** Add `bkit workflows waiting` for unattended wait detection, answer checks and job summary output
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: add `waiting` with `--workflow` / `--phase`, `--fid`, `--arg`, `--month`, `--issue`, `--worktree`, `--summary-file` and `--check-answered`. Return `{ waiting, answered, workflow, fid, issue, question, handover }`.
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: Resolve the actual `IN_PROGRESS` wait for the validated issue and FID from the existing run record. Treat the triggering phase as a hint. Read the triggering checkout in CI and prefer the matching feature worktree over stale main records on the runner. Use the same lookup for answer checks and summaries.
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: Match the current pause, including a just-settled pause, within that workflow's active run. Use `openDecision`, `owner-pause`, the decision file and question IDs, or the corresponding handover for a wait without a decision file. A label alone cannot identify a run.
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: With `--check-answered`, exit 0 on a successful read. Read answers through `bkit decisions answers` (shared `decisionItems` / `whoMayAnswer`) and `#1300`'s binding check (`managedRunFor`), skip `why: rerun` rows, and return `answered: true` only when authorized `decision-answer`, `owner-answer` or `allowance-granted` records settle that exact wait (owner, or a bound managed-run manager where `managedRunFor` matches this build's FID; never a manager answer when no matching `active` marker exists, including all CI runs). Keep automatic Stop and incomplete decisions open. Missing or ambiguous matches never authorize dispatch.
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
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting accepts only a complete answer from the owner or a permitted manager` fails on a valid owner or bound-run manager decision, owner answer or allowance for that pause leaving it open, or on accepting a `why: rerun` row or an unbound / CI manager answer
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting rejects automatic stops and incomplete, unauthorized or unrelated answers` fails on any such row settling the pause, including the same question number in a different file, workflow or run
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting locates the feature build from main for ship and debug` fails on either phase selecting a stale main answer or missing the actual build question and handover
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting exits 0 for a completed or failed run` fails on a `DONE` or `FAILED` run being reported as waiting
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row` fails on `status.jsonl` being mutated by the waiting check

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Update `.bkit/instructions.md`, `.bkit/core/.agents/rules.md` and `bkit-utility-update-tracker.md` for `bkit:question`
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Workflows, cloud gate, docs and generated artifacts

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Route headless open questions in `bkit-build.md`, `bkit-debug.md` and `bkit-ship.md` to question handover with `bkit:question`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: in `**Limits:**`, Decision Pause step 3, step 7 and Gate — Decision Pause, route the worker `decisions apply` exit 4 (following `#1300`'s `--by=worker` flag) with `RUNTIME_HEADLESS = true` to step 7 handover (never **Failure Path**), record `owner-pause` on every step 7 handover, pass `--question` (with `labelsWrite.done = false` MCP fallback) on both `workflows handover --post` calls in step 7, and on a headless resume stopping again at the same open question skip `@bkit-debug-abort-handover` and run `workflows handover --post --question --no-comment` before releasing the lock.
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: move `runtime row` + `runtime assert` (holding `runtimeHeadless` as `RUNTIME_HEADLESS`) into Step 2 sub-step 2 right after `workflows start` so `RUNTIME_HEADLESS` is held before `runs locate`; in Step 2 sub-step 4 (`runs locate` exit 8 or 82), route `RUNTIME_HEADLESS = true` and owner `Stop` to **Loop Question** steps 5-6 (ending `resumes at Step 2.`, never **Failure Path**); in **Loop Question** step 2 (keeping the existing `LOOP_ASK = false → take step 3's recommendation` structure) and step 5, pass `--question` (with `labelsWrite` fallback), and on a headless resume over an automatic `Stop` skip `@bkit-debug-abort-handover` and run `workflows handover --post --question --no-comment` before releasing the lock.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: in **Merge Question** step 1 and step 3, pass `--question` on `workflows handover --post` (with `labelsWrite` fallback), and on a headless resume over an automatic `Stop` skip `@bkit-debug-abort-handover` and run `workflows handover --post --question --no-comment` before releasing the lock.
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Workflows Only and § Before You Save (keep total workflow word count within `bkit:text:ceiling`).
  - **UPDATE:** `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: land the two task 5 matrix tests.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: land the three task 5 matrix tests; fix affected existing routing checks.
  - **READ:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`: retain approval and real-failure checks.
  - **DEPENDS ON:** 2, 4
  - **DONE WHEN:** No ask point in `bkit-build.md`, `bkit-debug.md` or `bkit-ship.md` routes an open question to **Failure Path**, every waiting/Stop handover passes `--question` (and `--no-comment` on headless re-stop), and `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` and `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `no ask point in build, debug, or ship sends an open question to the Failure Path` fails on `bkit-build.md` exit 4 headless routing to `**Failure Path**` or `bkit-debug.md` `runs locate` exit 8/82 lacking the headless handover route
    - `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `build Decision Pause step 7 records owner-pause for headless stops too` fails on `owner-pause` being gated behind `PAUSE_ASK = true`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md: Decision Pause Stop invokes bkit-debug-abort-handover before workflows handover` fails on Decision Pause handover missing `--question` or headless re-stop missing `--no-comment`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-debug.md: Loop Question Stop invokes bkit-debug-abort-handover before workflows handover` fails on Loop Question handover missing `--question` or Step 2 `runs locate` exit 8/82 not routing headless/Stop to Loop Question steps 5-6
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-ship.md: Merge Question Stop invokes bkit-debug-abort-handover and separates handover from lock release` fails on Merge Question handover missing `--question` or headless re-stop missing `--no-comment`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Resume the waiting build from either CI trigger and report unresolved waits in all three runner jobs
  - **UPDATE:** `.bkit/templates/.github/workflows/bkit-cloud.yml`: expose `issue` and `fid` alongside `phase` and `arg` in the `context` job.
  - **UPDATE:** `.bkit/templates/.github/workflows/bkit-cloud.yml`: Keep the existing `bkit:auto` and agent checks. For `bkit:question`, have `bkit_gate` call `bkit_cli workflows waiting --phase="$PHASE" --issue="$ISSUE" --fid="$FID" --check-answered --json`. Run trusted code from `dev` against the triggering checkout. Keep command errors distinct from an unanswered wait.
  - **UPDATE:** `.bkit/templates/.github/workflows/bkit-cloud.yml`: Without a matching answer, log `waiting`, append a summary row and return `skip=true` with exit 0. Leave the question and handover intact.
  - **UPDATE:** `.bkit/templates/.github/workflows/bkit-cloud.yml`: For a settled build wait that permits continuation (owner answer only — CI has no managed-run `active` marker and skips `why: rerun`), use the resolved `build` phase, the issue as `arg` and the full FID. Keep the original CI guards, including stale-run and dispatch limits. Distinguish a released handover from active work in the recent-build check. Preserve lock acquisition on resume.
  - **UPDATE:** `.bkit/templates/.github/workflows/bkit-cloud.yml`: In `run`, `opencode` and `codex`, after agent success run `bkit workflows waiting --phase="$BKIT_PHASE" --arg="$BKIT_ARG" --issue="$BKIT_ISSUE" --fid="$BKIT_FID" --summary-file="$GITHUB_STEP_SUMMARY"` with the resolved outputs. A new wait in the feature worktree names the question and exits 1. Preserve actual agent failures.
  - **UPDATE:** `.github/workflows/bkit-cloud.yml`: mirror the template's precise context, waiting gate and post-agent checks, preserving runner and Node substitutions and all credential/permission settings.
  - **UPDATE:** `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`: run the five gate cases through the extracted context script, the real waiting command and temporary Git checkouts. Stub external transport only.
  - **UPDATE:** `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`: Use distinct PR and issue numbers. Seed a stale answer on `dev` and a paused feature build in the triggering checkout. Start the runner on `dev` with the matching feature worktree. Exercise both CI conclusions with `bkit:auto` and `bkit:question`.
  - **UPDATE:** `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`: Feed the emitted phase and argument through `runs context` and the resolved workflow's actual start and resume commands in the fixture. Assert the same status path, run number and saved step, the matching answer followed once, no second `workflow-started` or handover and no ship or debug start. Replay the trigger while the resumed build owns the branch and assert no second dispatch.
  - **UPDATE:** `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts`: verify the output bindings and execute each runner's extracted post-agent check from the main checkout. Put a new open question only in the feature worktree and assert its summary, exit code and unchanged run state.
  - **READ:** `docs/deployments.md`: § bkit-cloud.yml — cloud-agent lane (one agent per run).
  - **READ:** `docs/security.md`: § CI Auto-Route Trust (bkit-cloud) and § Authorization.
  - **READ:** `.bkit/core/workflows/bkit-auto.md`: phase and argument mapping for dispatch.
  - **READ:** `.bkit/core/workflows/bkit-build.md`: worktree setup, `workflows start` and `status resume`.
  - **READ:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: preserve the exact placeholder diff count between template and repo copy (`runs-on` x4, `node-version` x3).
  - **DEPENDS ON:** 3
  - **DONE WHEN:** Both CI conclusions resume the original answered build exactly once. No other answer releases it, and an active build still blocks dispatch. All three runners report feature-worktree waits. The two integration files above and `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` pass with template parity intact.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` `both CI triggers skip an unanswered build and report waiting` fails on dispatch, a missing summary or a duplicate handover
    - `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` `CI success routes ship to the answered build` fails on a skipped resume, wrong issue argument, new run, wrong step or ship start
    - `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` `CI failure routes debug to the answered build` fails on a skipped resume, wrong issue argument, new run, wrong step or debug start
    - `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` `neither trigger accepts a stale, unrelated or unauthorized answer` fails on either trigger starting an agent or clearing the current wait
    - `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` `recent activity permits only a released and answered build to resume` fails on blocking that resume or dispatching while a build still owns the branch within the same 30-minute window
    - `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts` `all three runners report a new feature worktree wait after success` fails on a missing success condition, exit other than 1, missing question in the summary or mutation of the waiting run
    - `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts` `context job outputs issue and fid for runner jobs` fails on `context.outputs` missing `issue` or `fid`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Consolidate the single open-question rule and `bkit:question` documentation across shipped docs and tracker guide
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: write the single unattended open-question rule once in § Ask points (separating "can go on" vs "open question" from "who is there": session asks, manager answers/escalates, headless hands over `IN_PROGRESS` with `bkit:question`, resume checks answer → ask → stop again without a second handover comment); update § Decision Pause, § `/bkit-debug` (Step 2 `runs locate` exit 8/82), and § Tracker Integration (`bkit:question` additive label and transitions).
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: document `bkit:question` in § Interaction catalog (`issue-update-phase`, `issue-update-failed` and waiting handover).
  - **UPDATE:** `.bkit/core/.bkit/cloud.md`: document the cross-phase build resume, active-build protection, waiting verdict and red post-run summary. Record Cursor's native Automations and Antigravity's absent cloud job as host limits.
  - **UPDATE:** `.bkit/templates/tracker/bkit-tracker-guide.md`: add `bkit:question` to the phase-event table, human assignees guidance and label descriptions table.
  - **UPDATE:** `docs/security.md`: update § CI Auto-Route Trust (lines 283-289) to note that Task 6 lets an answer row in the PR head's `status.jsonl` resume a waiting build (under the threat model, a forged row is LOW).
  - **READ:** `.bkit/core/.bkit/authoring.md`: § All Agent-Read Files and § Docs.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: land task 7's canonical-rule matrix test.
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: land task 7's tracker-guide matrix test.
  - **READ:** `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts`: enforce shipped-text identifier rules.
  - **DEPENDS ON:** 4, 5, 6
  - **DONE WHEN:** `.bkit/core/.bkit/workflows.md` holds the one canonical rule with no remaining headless-to-Failure-Path claim, all four docs document `bkit:question` consistently, and `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`, `.bkit/core/engine/audits/templates/templates-content.test.ts` and `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `workflows.md states the single open-question rule without sending headless blockers to the Failure Path` fails on `.bkit/core/.bkit/workflows.md` still routing headless hard blockers to the Failure Path or omitting `bkit:question` in Tracker Integration
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `bkit-tracker-guide.md documents bkit:question in transitions and label descriptions` fails on `.bkit/templates/tracker/bkit-tracker-guide.md` omitting `bkit:question`

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Rebuild `dist/`, sync CLI docs, refresh installed mirrors after Task 4 and regenerate snapshots
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate CLI contracts with `pnpm cli:sync`.
  - **UPDATE:** `dist/commands/workflow/issues.js`: regenerate through this worktree's `pnpm build`; keep compiled engine output with its sources.
  - **UPDATE:** `dist/commands/workflow/workflows.js`: regenerate through this worktree's `pnpm build`; keep compiled engine output with its sources.
  - **UPDATE:** `dist/commands/workflow/decisions.js`: regenerate through this worktree's `pnpm build`; keep compiled engine output with its sources.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: regenerate through the render snapshot suite.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: regenerate through the render snapshot suite.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: regenerate through the render snapshot suite.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: regenerate through the render snapshot suite.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: regenerate through the render snapshot suite.
  - **READ:** `package.json`: build, CLI sync, instructions sync, generation and gate scripts.
  - **READ:** `docs/technology.md`: § Build & Output.
  - **READ:** `docs/architecture.md`: § Consumer Integration Model and § File placement.
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6, 7
  - **DONE WHEN:** `pnpm build`, `pnpm cli:sync`, `pnpm instructions:sync`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, `pnpm bkit:check:dist`, `pnpm bkit:text:ceiling`, `pnpm bkit:gate:static` and the render snapshot suite pass, all installed mirrors under `.agents/`, `.bkit/`, `.claude/`, `.cursor/`, `.opencode/`, `.codex/` and `docs/templates/` match only the authorized source changes, and a `node dist/cli.js` dogfood check on a scratch consumer confirms `bkit issues labels --question=on`, `bkit workflows waiting` and rendered mirrors.
  - **TEST FIRST:** n/a — generated build output, CLI doc sync and rendered mirrors verified by static, dist and render checks

<!-- bkit:task 8 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 9 start -->

- [x] **TASK 9:** `bkit_gate` fails open and dispatches `/bkit-ship` or `/bkit-debug` when an issue carries `bkit:question` and `workflows waiting` returns `waiting: false, answered: false`
      **Severity:** CRITICAL · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/.github/workflows/bkit-cloud.yml:540` · **Round:** 1
  - **DONE WHEN:** Whenever `bkit:question` is present on the issue in `.bkit/templates/.github/workflows/bkit-cloud.yml` and `.github/workflows/bkit-cloud.yml`, `bkit_gate` returns 0 ONLY when `wait_answered = "true"`, and fails closed with `verdict=waiting` (`return 1`, `skip=true`) for any other non-error result (`wait_waiting = "true"` or `wait_answered != "true"`).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` `bkit_gate fails closed with waiting when bkit:question is on the issue without a pushed pause or answer` fails on `bkit_gate` falling through to `skip=false` and `phase=ship` when `bkit:question` is set and `pr-head` holds only a completed `build` run (`waiting: false, answered: false`)

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** `handover --post --push --question` appends the `question-handover` `engine-action` row after `git commit` and `git push`, leaving the worktree dirty and dropping headless `debug` waits and cross-run comment dedup from the pushed branch
      **Severity:** CRITICAL · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1497` · **Round:** 1
  - **DONE WHEN:** `handoverVerb` records a durable waiting-handover marker in `status.jsonl` before committing/pushing whenever `--question` is set (independent of comment delivery or `--no-comment`), leaves no uncommitted `status.jsonl` dirt after `--push`, preserves cross-run handover comment deduplication, and `waitingPause` detects headless `debug` Step 2/6/8 waits from both the pushed branch and failed-comment local runs.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean` fails on `git status --porcelain` showing uncommitted `status.jsonl` and a fresh clone of the pushed branch returning `waiting: false` (exit 0) for a headless `debug` Step 2 handover
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting detects a headless debug Step 2 question handover even when tracker comment posting fails` fails on `workflows waiting` returning `waiting: false` (exit 0) because `postForVerb` failed before writing `engine-action`

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** `waitingPause` keeps owner-answered builds permanently blocked as `waiting` on loop pauses with `Q2+` items (`Q1 = Try again`) and on mixed worker+owner hard-blocker pauses — gaps carried by TASK 23
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1698` · **Round:** 1
  - **DONE WHEN:** `waitingPause` honors loop settlement (an authorized `Try again` on `Q1` when `counts.loop` exists settles the pause without requiring `Q2+` answers) and retains legitimate worker-applied non-Stop recommendations for items with non-null `item.recommended` once all hard blockers/loop items have authorized answers, while still rejecting unauthorized answers or automatic `Stop`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again` fails on `answered` staying `false` (`waiting: true`) because `Q2` has no answer row
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker` fails on `waitingPause` stripping the worker-applied `Q1` row and returning `answered: false` (`waiting: true`)

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** `waitingPause` and `bkit_gate` bypass the 30-minute active-build branch lock when an open decision has an owner answer without any handover
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1680` · **Round:** 1
  - **DONE WHEN:** A recent (<30 min) active build with an open decision and owner answer but no confirmed handover (`handover === null` / no waiting-handover marker for that pause) cannot set `WAIT_RESUMED=true` to bypass the 30-minute active-build protection in `bkit-cloud.yml`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` `active build with a recent decision answer but no handover still blocks dispatch within 30 minutes` fails on `bkit_gate` setting `WAIT_RESUMED=true` and emitting `skip=false` instead of `skip=true`

<!-- bkit:task 12 end -->
<!-- bkit:task 13 start -->

- [x] **TASK 13:** `waitingVerb` resolves the month bucket only from main checkout `root`, causing cloud runner jobs and `--worktree` lookups to miss waits in non-current month buckets
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1875` · **Round:** 1
  - **DONE WHEN:** When `--month` is omitted, `waitingVerb` resolves the feature's month bucket across the candidate trees in priority order (`explicitWorktree`, `resolveFeatureWorktree(root, fid)`, `checkout`, `root`) so a feature-worktree wait in any month bucket is located even when `root` has no logs for `fid`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid` fails on `workflows waiting` without `--month` exiting 0 with `waiting: false` instead of exit 1 with `waiting: true`

<!-- bkit:task 13 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Decision Pause 2 takeover — Task 11 test fixture

<!-- bkit:task 23 start -->

- [x] **TASK 23:** Rewrite Task 11 loop-pause test fixture in `workflows.test.ts` to use valid `["Try again", "Decide"]` options
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: rewrite `waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again` so `decision-counts.loop` uses `options: ["Try again", "Decide"]` and `recommended: "Decide"` (matching `open-decision.ts` validation for a loop pause with `Q2+` items).
  - **DEPENDS ON:** 11
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again` uses valid `["Try again", "Decide"]` loop options and passes against `waitingPause`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again` fails on `open-decision.ts` rejecting `["Try again", "Stop"]` alongside `Q2` before the fixture uses `["Try again", "Decide"]`

<!-- bkit:task 23 end -->

<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 1 findings

<!-- bkit:task 14 start -->

- [x] **TASK 14:** `handoverVerb` calls throwing `readStatusRows(statusAbs)` unconditionally even on Failure Path handovers, crashing on malformed `status.jsonl` after pushing and before posting comments or returning `route: "stop"`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1561` · **Round:** 1
  - **DONE WHEN:** `handoverVerb` parses `statusAbs` leniently (and only computes the `question-handover` progress key when `--question` is set), so a malformed line in `status.jsonl` never aborts Failure Path or question handovers before comment posting, label writes, and `route: "stop"`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `handover --post completes with route stop when status.jsonl contains a malformed line` fails on `handoverVerb` throwing exit 3 (`EXIT_NO_STATUS`) with no JSON output and no posted comment

<!-- bkit:task 14 end -->
<!-- bkit:task 15 start -->

- [x] **TASK 15:** `waitingPause` non-decision branch prefers an older answered `owner-pause` over a later headless stop and checks `Stop` case-sensitively, marking open waits and lowercase `"stop"` replies as `answered: true`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1746` · **Round:** 1
  - **DONE WHEN:** `waitingPause` selects `Math.max(ownerPauseIndex, headlessPauseIndex)` when either exceeds `lastStepDone` (selecting the newest pause) and matches `Stop` case-insensitively (`/^stop\b/i`) across both decision and non-decision pause branches.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting keeps a later headless stop open after an earlier answered owner-pause in the same step` fails on `waitingPause` selecting the older `owner-pause`, matching the earlier `owner-answer`, and returning `answered: true`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting keeps a lowercase stop owner-answer open instead of treating it as answered` fails on `!/^Stop\b/.test("stop")` evaluating true and returning `answered: true`

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** `bkit_gate` fails open on `bkit:question` and dispatches `/bkit-ship` or `/bkit-debug` when `pr-head` has no pushed pause record
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/.github/workflows/bkit-cloud.yml:540` · **Round:** 1
  - **DONE WHEN:** In both `.bkit/templates/.github/workflows/bkit-cloud.yml` and `.github/workflows/bkit-cloud.yml`, whenever `bkit_gate` sees `bkit:question` on the issue and `wait_answered` is not `"true"`, it fails closed with verdict `waiting`, writes the summary row, and returns `1` instead of falling through to `gate: pass`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` `bkit_gate fails closed on bkit:question when pr-head has no pushed pause record` fails on `bkit_gate` falling through to `skip=false` and dispatching `ship`/`debug` when the issue carries `bkit:auto` and `bkit:question` while `pr-head` holds a completed build (or unpushed open-PR handover) yielding `waiting: false, answered: false`

<!-- bkit:task 16 end -->
<!-- bkit:task 17 start -->

- [x] **TASK 17:** `waitingPause` drops owner `Stop`/rejection rows and manager `Stop` rows before last-row-wins folding, resurrecting superseded manager approvals
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1697` · **Round:** 1
  - **DONE WHEN:** `waitingPause` folds all authorized owner and manager rows (including `Stop`, `rejected`, `deferred`, and owner-veto rows with `assumed: true`) in last-row-wins order before evaluating whether every item is settled with a non-`Stop`, non-rejected, non-deferred continuation answer.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop` fails on `workflows waiting --check-answered` returning `answered: true, waiting: false` after `decisions apply --by=owner` records `Stop` over a manager's `Accept (assumed)` or `decisions apply --by=manager` changes an earlier continuation answer to `Stop`

<!-- bkit:task 17 end -->
<!-- bkit:task 18 start -->

- [x] **TASK 18:** `waitingPause` prefers a prior `owner-pause` over a newer headless `Stop` and checks `Stop` case-sensitively, replaying stale answers to bypass the waiting gate
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1745` · **Round:** 1
  - **DONE WHEN:** `waitingPause` selects `Math.max(ownerPauseIndex, headlessPauseIndex)` when either exceeds `lastStepDone` so any newer headless `Stop` or `question-handover` supersedes earlier answered pauses, and matches `Stop` replies case-insensitively (`/^(?:[A-Z]\)[ \t]*)?Stop\b/i`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop` fails on `workflows waiting --check-answered` returning `answered: true` when a `ship` or `debug` headless `Stop` + `question-handover` follows an earlier answered `owner-pause` without an intervening `step-done`, or when `owner-answer` records lowercase `stop`

<!-- bkit:task 18 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Challenge round 1 findings

<!-- bkit:task 19 start -->

- [x] **TASK 19:** `waitingVerb` throws an uncaught `EISDIR` error when `--summary-file=""` is passed (unset/empty `$GITHUB_STEP_SUMMARY`) and fails to treat empty `--issue`, `--worktree`, and `--month` values as absent
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1917` · **Round:** 1
  - **DONE WHEN:** `waitingVerb` normalizes empty string flags (`str(ctx.flags.*) || undefined` or trimmed non-empty check) for `--summary-file`, `--issue`, `--worktree`, and `--month`, and `bkit-cloud.yml` guards `--summary-file` with `[ -n "${GITHUB_STEP_SUMMARY:-}" ]`, so an unset/empty summary path emits JSON and exits 1 cleanly with no `EISDIR` throw.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing` fails on `--summary-file=` throwing `EISDIR` when appending to `ctx.cwd`

<!-- bkit:task 19 end -->
<!-- bkit:task 20 start -->

- [x] **TASK 20:** `waitingPause` drops non-loop open hard-blocker questions (`Q2+`) from `question` and `$GITHUB_STEP_SUMMARY` whenever `decision-counts.loop` is present, and returns empty string on blank `loop.question`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1714` · **Round:** 1
  - **DONE WHEN:** `waitingPause` includes all unanswered/open question texts (`Q1` loop question when non-empty and still open/relevant, plus unanswered `Q2+` items) in `question` and `--summary-file`, and treats blank `loop.question` as absent so fallbacks run.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file` fails on `result.json.question` and `--summary-file` containing only `loop.question` and omitting `Q2`

<!-- bkit:task 20 end -->
<!-- bkit:task 21 start -->

- [x] **TASK 21:** `bkit_gate` logs `resuming answered $wait_wf wait` but dispatches the wrong phase when an answered `debug` or `ship` wait triggers on the opposite CI conclusion
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/.github/workflows/bkit-cloud.yml:561` · **Round:** 1
  - **DONE WHEN:** On `feat/**`, when `bkit_gate` sees `wait_answered = "true"`, it routes `PHASE` to `wait_wf` for answered `build` (`ARG="$gate_issue"`), `debug`, and `ship` waits (and sets `WAIT_RESUMED=true` to bypass the active-build check only when resuming an answered `build` handover).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` `bkit_gate routes an answered debug wait on green CI to debug instead of ship` fails on `outputs.phase` being `"ship"` instead of `"debug"`

<!-- bkit:task 21 end -->
<!-- bkit:task 22 start -->

- [x] **TASK 22:** `waitingVerb` writes unredacted handover and decision text to stdout and `--summary-file` (`$GITHUB_STEP_SUMMARY`) without `scrubSecrets`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1895` · **Round:** 1
  - **DONE WHEN:** `waitingVerb` passes non-null `question` text through `scrubSecrets(redact(question), tree)` before emitting JSON/text output and before appending to `--summary-file`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting scrubs secrets and credential shapes from question output and summary file` fails on `workflows waiting --summary-file` writing unredacted bearer tokens, URL credentials, or live credential env vars from `debug-handover.md` into stdout and the summary file

<!-- bkit:task 22 end -->
<!-- bkit:group 6 end -->

<!-- bkit:group 7 start -->

### TASK GROUP 7: Challenge round 2 findings

<!-- bkit:task 24 start -->

- [x] **TASK 24:** `waitingPause` strips worker-applied `Q1 = Decide` on a loop+hard-blocker pause, deadlocking owner-answered builds as `waiting`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1798` · **Round:** 2
  - **DONE WHEN:** `waitingPause` preserves a worker-applied `Q1` loop answer when `choice === "Decide"` and `item.recommended === "Decide"` (while still rejecting worker `Stop` and worker `Try again` on `Q1`), so a loop+hard-blocker pause settles once the owner (or bound manager) answers the open `Q2+` items and reports only open questions before settlement.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2` fails on `workflows waiting --check-answered` stripping worker `Q1 = Decide` and returning `waiting: true, answered: false`

<!-- bkit:task 24 end -->
<!-- bkit:task 25 start -->

- [x] **TASK 25:** `handover --post --push --question` on `dev` (`shared = true`) deletes `debug-handover.md` and strips `debug` wait rows from the runner checkout via `handBack`, causing `bkit-cloud.yml`'s `Fail if waiting on open question` step to exit 0 (green)
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1609` · **Round:** 2
  - **DONE WHEN:** After `handover --post --push --question` lands a waiting pause from a `dev` checkout (post-merge `debug`), `bkit workflows waiting` run in that checkout detects the landed waiting pause, appends `### Waiting on open question` to `--summary-file`, and exits `1` while leaving `status.jsonl` `IN_PROGRESS` with no `workflow-failed` row.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting detects a post-merge dev debug question handover after handover --post --push --question hands back` fails on `handBack` removing `debug-handover.md` and the `debug` rows from the `dev` checkout so `workflows waiting` exits `0` with `waiting: false` instead of exit `1` with `waiting: true`

<!-- bkit:task 25 end -->
<!-- bkit:task 26 start -->

- [x] **TASK 26:** `waitingPause` non-decision branch grabs an earlier non-`Stop` `decision-answer` (such as Step 6 `"Switch to soak"`) after `lastStepDone`, classifying Group 4 owner-only `debug` sensitive-file pauses as `managerEligible = true`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1901` · **Round:** 2
  - **DONE WHEN:** In `waitingPause`'s non-decision branch, `headlessDecision` matches only a worker `Stop` `decision-answer` row not superseded by a later `owner-pause`, and when an `owner-pause` precedes `question-handover` without a newer worker `Stop`, `managerEligible` derives from that `owner-pause` so Group 4 sensitive-file and escalation pauses never accept `by: "manager"` answers.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak` fails on `waitingPause` matching Step 6's `Switch to soak` (`point: "debug.fix"`) row, setting `managerEligible = true`, and returning `answered: true, waiting: false` for a bound manager `owner-answer`

<!-- bkit:task 26 end -->
<!-- bkit:task 27 start -->

- [x] **TASK 27:** `waitingPause` treats a live-session Step 4 `owner-pause` plus a stale `build-handover.md` from an earlier pause as a confirmed released handover, bypassing the 30-minute active-build branch lock on Pause 2+ — gaps carried by TASK 32
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1831` · **Round:** 2
  - **DONE WHEN:** `waitingPause` requires a handover-specific marker (`question-handover` or `engine-action` `question-handover`) after `lastStepDone` and the current pause's `decision-counts` (never bare Step 4 `owner-pause` plus a stale `build-handover.md`) before reporting an answered build decision as a released handover eligible for `WAIT_RESUMED=true`, updating any test fixtures that seeded `owner-pause` without `question-handover`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover` fails on `waitingPause` returning `answered: true` with Pause 1's stale `build-handover.md` instead of `waiting: false, answered: false` when Pause 2 has only `owner-pause` + owner `decision-answer` and no `question-handover`

<!-- bkit:task 27 end -->
<!-- bkit:task 28 start -->

- [x] **TASK 28:** `bkit_gate` routing an answered `debug` wait on green CI to `PHASE=debug ARG=$PR_NUMBER` crashes `/bkit-auto` Step 1 (`runs context` exit 8: no failed CI run at PR head) into Failure Path and writes `bkit:failed` — gaps carried by TASK 33
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/templates/.github/workflows/bkit-cloud.yml:568` · **Round:** 2
  - **UPDATE:** `.bkit/core/engine/commands/workflow/runs.ts`: per owner direction `"Q210 B.1"` (https://github.com/cbartens/bkit/issues/1211#issuecomment-8123159960), allow `runs context --phase=debug --arg=<PR>` to resolve cleanly without exit 8 (`EXIT_NO_RUN_ID`) when resuming an answered `debug` wait whose PR head now has green CI, and rebuild `dist/commands/workflow/runs.js`.
  - **UPDATE:** `.bkit/core/workflows/bkit-auto.md`: allow Step 1 / Gate 1 to dispatch `/bkit-debug {FID} {REF}` cleanly without requiring `RUN_ID` when resuming an answered `debug` wait on green CI, refresh mirrors/snapshots via `bkit upgrade`, and keep `workflows` within `scripts/gate/bkit-text-ceiling.json`.
  - **DONE WHEN:** `bkit runs context --phase=debug --arg=<PR>` succeeds without exit 8 (`EXIT_NO_RUN_ID`) when the PR's feature worktree holds an answered `debug` wait on a green PR head, `.bkit/core/workflows/bkit-auto.md` (and its rendered mirrors/snapshots) dispatches `/bkit-debug {FID} {REF}` cleanly without requiring `RUN_ID` in that resumed-wait case, `dist/commands/workflow/runs.js` is rebuilt, `pnpm bkit:text:ceiling check` passes, and `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` `answered debug wait dispatched on green CI succeeds through runs context without exit 8` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` `answered debug wait dispatched on green CI succeeds through runs context without exit 8` fails on feeding `bkit_gate`'s emitted `phase=debug, arg=$PR_NUMBER` into `bkit runs context` against a green PR head and hitting exit `8` (`EXIT_NO_RUN_ID`)

<!-- bkit:task 28 end -->
<!-- bkit:group 7 end -->

<!-- bkit:group 8 start -->

### TASK GROUP 8: Decision Pause 4 takeovers — Tasks 27 and 28 locked test fixtures

<!-- bkit:task 32 start -->

- [x] **TASK 32:** Seed `question-handover` in Task 23 and Task 11 fixtures in `workflows.test.ts` to match Task 27's confirmed-handover rule
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: seed a `question-handover` status row after `owner-pause` in both `waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again` and `waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker`.
  - **DEPENDS ON:** 27
  - **DONE WHEN:** Both taken-over tests in `.bkit/core/engine/commands/workflow/workflows.test.ts` seed `question-handover` and pass against Task 27's `waitingPause`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again` fails on omitting `question-handover` under Task 27's confirmed-handover check
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker` fails on omitting `question-handover` under Task 27's confirmed-handover check

<!-- bkit:task 32 end -->

<!-- bkit:task 33 start -->

- [x] **TASK 33:** Fix Task 28 integration test assertion in `cloud-ctx-step.integration.test.ts` from `mode: "CI_PR"` to `mode: "CI"`
  - **UPDATE:** `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`: update `answered debug wait dispatched on green CI succeeds through runs context without exit 8` to assert `mode: "CI"` (matching `runs.ts:2942` and `bkit-auto.md`).
  - **DEPENDS ON:** 28
  - **DONE WHEN:** `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` `answered debug wait dispatched on green CI succeeds through runs context without exit 8` asserts `mode: "CI"` and passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` `answered debug wait dispatched on green CI succeeds through runs context without exit 8` fails on asserting `mode: "CI_PR"` instead of `mode: "CI"`

<!-- bkit:task 33 end -->

<!-- bkit:group 8 end -->

<!-- bkit:group 9 start -->

### TASK GROUP 9: Challenge round 2 findings

<!-- bkit:task 29 start -->

- [x] **TASK 29:** `waitingPause` classifies an owner-only `debug` Step 8 sensitive-file handover as manager-eligible after Step 6's `Switch to soak` `decision-answer`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1900` · **Round:** 2
  - **DONE WHEN:** `waitingPause` derives `headlessDecision` only from a worker `Stop` `decision-answer` (`/^(?:[A-Z]\)[ \t]*)?Stop\b/i` on `chose ?? answer`) with no later `owner-pause` or `owner-answer` between it and `pauseIndex`, and honors the latest `owner-pause` `reason` when `question-handover` or `engine-action` follows an owner-only `owner-pause`, so sensitive-file, `decision`, and `escalate` pauses never become manager-eligible.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak` fails on `workflows waiting --check-answered` returning `answered: true, waiting: false` when a bound managed run records a manager `Approve` `owner-answer` after a Step 6 `Switch to soak` `decision-answer` and Step 8 sensitive-file `question-handover` (both headless and after an owner-only `owner-pause` `reason: "decision"`)

<!-- bkit:task 29 end -->
<!-- bkit:task 30 start -->

- [x] **TASK 30:** `waitingPause` and `bkit_gate` fail to detect or resume a waiting handover when `@bkit-debug-abort-handover` failed and left no `{workflow}-handover.md` despite a recorded `question-handover` row
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1838` · **Round:** 2
  - **DONE WHEN:** A `question-handover` status row is sufficient to confirm a waiting handover even when `{workflow}-handover.md` is absent: `waitingPause` detects and answers `debug`/`ship` `question-handover` pauses without `handoverText` (falling back to a clear open-question message) and accepts an answered `build` pause with a `question-handover` row even when `handover === null`, and `bkit_gate` trusts `wait_answered = "true"` without requiring a non-empty `wait_handover` file path.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting detects and resumes question-handover pauses when the handover markdown file is absent` fails on `workflows waiting` returning `waiting: false` (exit 0) for a `debug` `question-handover` without `debug-handover.md` and returning `answered: false` for an owner-answered `build` `question-handover` without `build-handover.md`

<!-- bkit:task 30 end -->
<!-- bkit:task 31 start -->

- [x] **TASK 31:** `handoverVerb` silently swallows `git commit` and second `pushBranch` / `landFailedRecord` receipt failures, reporting exit 0 and `pushed: true` while leaving the `engine-action` dedup receipt unpushed or dirty
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1612` · **Round:** 2
  - **DONE WHEN:** `handoverVerb` checks the outcome of the `handover receipt` commit and push on both feature and shared/flush paths, logs any failure, updates `code`, `pushed`, `skipped`, and `message` (or returns `EXIT.USE_MCP` when `receiptPush` exits 80) when the receipt fails to land, and never reports clean `code: 0, pushed: true` over an unpushed receipt commit.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `handover --post --push --question reports push failure when pushing the handover receipt commit is rejected` fails on `handoverVerb` swallowing a rejected second push and returning exit `0` with `pushed: true` and empty `message` while the receipt commit stays unpushed

<!-- bkit:task 31 end -->
<!-- bkit:group 9 end -->
