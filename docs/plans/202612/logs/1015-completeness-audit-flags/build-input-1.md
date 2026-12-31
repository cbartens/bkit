## Session Prompt — this run's, newer than everything below

/bkit-build #1015 publish=false

## Issue description — oldest

From [#1012 — Project Goals audit: where bkit falls short, and what to change](https://github.com/cbartens/bkit/issues/1012), finding E2. First wave of its order of work: move work from workflow prose into the engine (the `bkit` command line tool the workflows call).

### Failing test or CI run

none yet

### What happened

At each workflow close the engine writes a `completeness` row to the run's status log (`docs/plans/<YYYYMM>/logs/<FID>/status.jsonl`). The row compares the engine calls each step should have made with the calls recorded in the journal (`.bkit/core/engine/commands/workflow/completeness.ts`).

- Of 73 rows, 39 are `HOLEY` (calls missing). For build it is 29 of 30. **[re-counted]**
- The rows list 762 missing calls. The most common: `status route` 139, `counters derive` 107, `tasks tick` 97. **[re-counted]**
- Decision `699-completeness-check-no-watermark` and its sibling `699-*` rows in `docs/decisions.jsonl` make the check advisory, so a flagged close changes nothing.

One of two things is true, and the data cannot say which: agents skip mechanical engine calls in nearly every build, or the table of expected calls is wrong.

### What should happen

A flagged close means a call was really skipped, and a build that made its calls is not flagged.

A run that is not closed yet is judged against the workflow version it started on, so a run that spans an upgrade gets no holes for calls its workflow text did not have (deferral `894-completeness-contract-version-gating`).

### Steps to reproduce

1. Count the `completeness` rows in the status logs under `docs/plans/*/logs/*/status.jsonl`, by workflow and by state.
2. Pick three flagged build runs. For `status route`, `counters derive` and `tasks tick`, compare the step where the call is expected with the `engine-call` rows of that step.

### How often

29 of 30 build runs; 39 of 73 runs over all workflows.

### Affected area

`.bkit/core/engine/commands/workflow/completeness.ts`, `.bkit/core/engine/checks/status-holes.ts`, `.bkit/core/workflows/bkit-build.md`.

### Evidence

`docs/plans/202611/logs/914-build-planned-test/status.jsonl:626` is one flagged row.

### References

- Proposed fix, per call: where the skip is real, move the call inside `bkit steps finish` so no agent can skip it; where the table is wrong, correct the table.
- Owner's call once the rows are trustworthy: let a flagged close fail, or delete the audit. A check that flags 97% of builds teaches everyone to ignore it. Changing it from advisory needs a new decision row.
- [#910 — Bookkeeping: the engine keeps what the orchestrator remembers](https://github.com/cbartens/bkit/issues/910)
- [#905 — Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905)

**Audit provenance:** [#1012 — Project Goals audit: where bkit falls short, and what to change](https://github.com/cbartens/bkit/issues/1012).

## Issue comment — posted 2026-11-19T06:32:25.000Z

Moved to milestone v6.4 (2026-11-19, agreed with the owner).

Why: this issue needs a diagnosis before anything can be built. The body says so itself: either agents skip the engine calls in nearly every build, or the table of expected calls is wrong, "and the data cannot say which". Finding out is the debug workflow's job, and that workflow is not used in the v6.3 run until "Ship and debug in local mode" (https://github.com/cbartens/bkit/issues/938) lands, which is also in v6.4. The label stays `next:debug`.

First step when it is picked up (read-only, from the body's steps to reproduce): take three flagged build runs and, for `status route`, `counters derive` and `tasks tick`, compare the step where each call is expected with that step's `engine-call` rows.

## Issue comment — posted 2026-11-24T07:46:18.000Z

2026-11-24 · Tracker organisation

Filed [#1015 — Completeness audit flags 29 of 30 builds and nothing follows](https://github.com/cbartens/bkit/issues/1015) as a **Bug** under [#1082 — Area: Independent review, verification and recovery](https://github.com/cbartens/bkit/issues/1082) in [v6.4](https://github.com/cbartens/bkit/milestone/20).

The original finding retains its audit provenance in both directions. [#1012](https://github.com/cbartens/bkit/issues/1012).

Former parent: [#1012](https://github.com/cbartens/bkit/issues/1012).

Status: Backlog · Priority: High · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-12-01T07:33:31.000Z

2026-12-01 · Opening-round owner decision (v6.4 #1094, decision `1015-fix-resolve-active-run-keep-advisory-one-release`)

Relabeled `next:debug` → `next:plan` after read-only triage diagnosed both root causes behind the 70/71 `HOLEY` build rows:
1. **`resolveActiveRun()` poisoned by 3 stale `IN_PROGRESS` `status.jsonl` files committed on `dev`** (`docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`, `887-review-doc-starters/status.jsonl`, `895-one-question-format/status.jsonl`): every `--file`-less command falls back to scanning all committed logs, sees `found.length >= 4`, and returns `undefined` (`.bkit/core/engine/commands/lib.ts:602`), silently dropping journaling.
2. **`status-holes.ts` Step 8 attribution mismatch:** `build-group-gate` and `build-plan-verify` share Step 8 in `bkit-build.md`, causing Step 8 calls to be demanded on `build-group-gate` / repeat rounds.

**Owner decisions:**
- Scope `resolveActiveRun` by current branch `feat/{FID}` / active worktree lock first before scanning committed logs (and handle/clean the 3 stale committed logs if appropriate).
- Fix `status-holes.ts` Step 8 attribution.
- Keep completeness **advisory for one clean release** per `384-tier3-promotion` to prove zero false positives before promoting.

## Issue comment — posted 2026-12-01T09:45:42.000Z

Landed the reviewed `/bkit-plan` for [#1015 — Completeness audit flags 70 of 71 build rows as missing steps, and is advisory](https://github.com/cbartens/bkit/issues/1015) locally on `dev` (`224dbb0ca`, logs path fix `HEAD`, unpushed while v6.3 builds; worktree and branch pruned).

- **Plan:** `docs/plans/202612/1015-completeness-audit-flags-plan.md` (1 cohesive group / 4 tasks / 12 `TEST FIRST` tests)
- **Verification:** Independent review (`rev-1015-2`) **PASS** (0 CRITICAL, 0 HIGH, 0 MEDIUM, 1 non-blocking LOW on Manual Verification Step 1 wording: `verdicts[0].sourceSha` / `verdicts[0].evidenceHoles`); `bkit tests plan-check --existence=refuse --ledger-rows` = 0 problems / 0 existence findings; Prettier & Vale 0 errors; `ledger-integrity.test.ts` 31/31 passed.
- **Open Question `Q1`:** Recommended Option A (append terminal `workflow-failed` rows to the 3 abandoned Nov 2026 `IN_PROGRESS` logs `803`/`887`/`895`) is the plan default — please confirm at Gate 1 before `/bkit-build #1015`.

## Issue comment — posted 2026-12-21T05:07:36.000Z

Ledger check, 2026-12-21: a sweep of every open deferral and failure found 2 rows that this issue covers. They now point at this issue with status `TRIAGED` (local `dev` commit 3e752d2a8, not pushed yet). Close them in the change that lands this issue.

**Already described in this issue**

- `engine-journal-misattributes-calls-to-stale-run` (`docs/failures.jsonl`, MEDIUM): Engine journal files unrelated bkit calls made without --fid under a finished run whose local status.jsonl copy is behind origin/dev and still folds as IN_PROGRESS

**Proposed additions to this issue's scope** (not yet in the issue text)

- `894-completeness-contract-version-gating` (`docs/deferrals.jsonl`, LOW): Judge a run that is not closed against the workflow version it started on, so a run that spans an upgrade gets no false holes.

## Issue comment — posted 2026-12-21T05:46:07.000Z

## Plan revision: ledger rows written into the issue (2026-12-21)

The owner approved writing the additions proposed in the [ledger check comment](https://github.com/cbartens/bkit/issues/1015#issuecomment-7902225634) into this issue's description. One item was added. Nothing else in the description changed, and no task was renumbered.

### Changed items

- **What should happen**, new paragraph at the end: a run that is not closed yet is judged against the workflow version it started on, so a run that spans an upgrade gets no holes for calls its workflow text did not have. Deferral `894-completeness-contract-version-gating`.

### Plan file

The plan file `docs/plans/202612/1015-completeness-audit-flags-plan.md` was not edited. It still lacks the item above, so the next plan revision or build has to pick it up from this description.

## Issue comment — posted 2026-12-27T03:13:39.000Z

## Owner sign-off, 27 December 2026

The owner confirmed the acceptance scenario, the breaking changes, and the open questions and assumptions in `docs/plans/202612/1015-completeness-audit-flags-plan.md`, and added build Step 10 to its scope. The plan is ready to build.

**Owner's answers:**

1. **Three abandoned November logs:** A. Add a failed-run closing line to `803-close-codex-opencode`, `887-review-doc-starters` and `895-one-question-format`.
2. **False alarm in build Step 10:** fix it in this plan.
3. **Runs that span a bkit upgrade:** not in this plan. Judging an unclosed run by the workflow version it started on stays deferred (`894-completeness-contract-version-gating`), because run logs do not record the starting version yet. This replaces that sentence in the issue's "What should happen".

### Changed items

- **Success criteria and edge cases:** the calls of Step 10's repair round, `branches scan-diff` among them, are required only when a repair round ran.
- **Test matrix:** two new tests, one for a run without a repair round and one for a repair round that skips `branches scan-diff`.
- **Task 3:** covers Step 10 as well as Step 8.
- **Out of Scope and Suggested Scope Expansion:** Step 10 is no longer listed as left out.

### Dropped

None. No task was renumbered. The plan file edit is not on GitHub yet.

## Issue comment — posted 2026-12-29T22:22:15.000Z

## Build 1015: stopped at the plan review, one question for the owner

The build of [#1015 — Completeness audit flags 29 of 30 builds and nothing follows](https://github.com/cbartens/bkit/issues/1015) stopped at Step 4, before any code or test was written. Today's build workflow forces a change to the signed success criteria. No answer is recorded.

### The question, word for word

> **Q1 — Plan review:** The plan is sound, but the build workflow changed after it was written, and part of what you signed no longer matches it. May the build go ahead with two corrections to the signed success criteria? First, for Step 8 (the check of each task group), drop the call `tasks tick`, because the workflow no longer makes it, and prove the "two skipped calls" case with `context diff` instead. Second, for Step 10 (the check of the whole feature), replace the rule about the repair round, which has moved to Step 9, with the two false alarms Step 10 raises today: a call with an empty name that the checker misreads out of the workflow text, and calls demanded again when only the test gate is re-run. A call that was really skipped in either place is still reported. The protected files stay the same two, and everything else in the plan stays as signed.
> A) Accept — the two criteria and their tests are corrected in the plan, and the build moves on
> B) Stop — the run stops and hands over; the next run resumes here
> Recommended: A) Accept — step 3: a check of today's workflow shows that the signed wording cannot be built, and the corrected wording removes the false alarms that real builds still get
> Default if unanswered: the run waits for you; taken as A when nobody can be asked

### What differs

<!-- prettier-ignore -->
| Signed on 27 December | Today's `bkit-build.md` | Proposed correction |
| --- | --- | --- |
| Step 8: `tasks tick` belongs to `build-plan-verify`, and skipping it is reported | The call is gone since 15 December (`0487fbc6c`). `steps finish` ticks the tasks itself. | Drop `tasks tick`. The test for two skipped calls in one visit uses `context diff` for `build-plan-verify`, and still `tests run` for `build-group-gate`. |
| Step 10: the repair round's calls (sub-steps 8-11, `branches scan-diff` among them) are required only when a repair round ran | Step 10 has six sub-steps and no repair round. Repairs run in Step 9. `scan-diff` is only in Step 16. | Step 10 no longer reports the two false alarms below. Tests show that a skipped `tests run` or `loops next` in the same place is still reported. |

### The false alarms in Step 10 today

1. **A call with an empty name.** The workflow has `loops next … --bkit="{BKIT}"`. The checker splits the text at every `"{BKIT}"`, so it reads that flag value as a second, nameless call that no run can ever make. Every Step 10 visit is flagged for it in all three builds closed since 28 December: `1360-manager-approve-edits`, `1192-feature-fix-loops` and `1155-ask-owner-change`. The same misreading flags Step 9, and one fix clears both.
2. **A re-run of the test gate alone.** After a decision, only the gate runs again, but the checker also demands `counters derive` and `context diff`. I reproduced this with made-up log rows; it does not occur in those three builds.

### What stays as signed

- Task 1 (finding the active run) and Task 2 (closing the three November logs).
- Both Step 8 false alarms. They still occur in real builds: a gate re-run on its own, and a second check round without `status route`.
- The check stays advisory and exits 0.
- The protected edits stay in `status-holes.ts` and `lib.ts` with their built copies. The nameless-call fix is in `status-holes.ts`, so please confirm that "ends the false alarm at Step 10" covers it, with its side effect on Step 9.

### State

- The plan now has the `Sensitive-file changes` line with the two approved files. Its criteria and tasks are unchanged.
- Four local commits, ending at `99c5917dc`, are **not pushed**, because the plan step is not settled. The branch on GitHub is still at `1a437ce87`. The question file and the pause record are not committed yet. If this cloud machine is reclaimed, Steps 1-4 must be run again.
- **Next action:** after an `Accept`, I correct the criteria and the tests in the plan, record the answer with its exact words and link, push, and go on with Step 5.

### Notes for #1293 — [Feature: Let /bkit-manage run cloud workers alongside local ones](https://github.com/cbartens/bkit/issues/1293) so far

- Times (UTC, 29 December): start 22:19:12, lock taken 22:20:00, run opened 22:20:14, pause 22:22:00.
- Pushes: none. Agents started: none.
- Refusals: one, the expected guard on the first `git switch`. The repeat ran.
- Steps that did not fit a branch cut from local `dev`: none so far.



---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-29T22:37:41.000Z

Answered: A) Accept the two corrections, by owner, 2026-12-29 22:54 UTC

## Q21 — May the build of #1015 correct two of the success criteria you signed?

**In short:** the plan is still sound, but the build workflow changed after it was written. Two of its success criteria describe steps that no longer exist in that form. The build has stopped before writing any code, because only you can change what you signed. I checked its claims against today's code, and they are right.

**Background:** `bkit completeness check` compares the commands a build should have run with the ones it did run. It flags nearly every build, mostly by mistake. You signed the plan that ends the false alarms on 27 December, and approved its two protected files with Q6 A.

**What changes**

<!-- prettier-ignore -->
| You signed | Today | Correction |
| --- | --- | --- |
| **Step 8 (check of one task group):** a skipped `tasks tick` is reported | The workflow dropped this command on 15 December. `steps finish` does its work now. | `tasks tick` is no longer expected. The test uses `context diff` instead, a command that Step 8 still runs. |
| **Step 10 (check of the whole feature):** the commands of its repair round count only when a repair ran | Step 10 has no repair round any more. Repairs run in Step 9. | Step 10 loses its two false alarms of today instead (below). |

**The two false alarms in Step 10**

1. **A command without a name.** The checker misreads one setting in the workflow text (`--bkit="{BKIT}"`) as a separate command, which no build can ever run. It flagged Step 10 in all three builds I looked at: 4 times in `1360-manager-approve-edits`, 7 times in `1192-feature-fix-loops` and 7 times in `1155-ask-owner-change`. The same fix clears it in Step 9.
2. **Only the test gate runs again.** After a decision, the checker also demands two commands that are not needed then. The build reproduced this with made-up log rows. I did not check it myself.

**What stays as you signed it:** everything else, the same two protected files (`status-holes.ts` and `lib.ts`), and the check only warns and never fails a build. Tests must show that a command that was really skipped in the same place is still reported.

**What this does not solve:** the same three builds are also flagged for other commands, for example at the start of a task group. The signed plan leaves some of these for later, so a build can still be flagged after this change. I will ask the build to list what is left at the end.

- **A) Accept** the two corrections. The approval of `status-holes.ts` then also covers the fix for the command without a name, with its effect on Step 9.
- **B) Stop** this build. The false alarms stay as they are.

**I recommend A** (step 3 of the decision order: the signed wording cannot be built on today's workflow).

**Until you answer:** only this build waits. The build's own comparison: https://github.com/cbartens/bkit/issues/1015#issuecomment-8201801476

## Issue comment — posted 2026-12-29T22:58:13.000Z

## Plan corrected after the owner's answer

The owner accepted the plan review ("Q21 A, Q22 A", https://github.com/cbartens/bkit/issues/1015#issuecomment-8202171899). I corrected `docs/plans/202612/1015-completeness-audit-flags-plan.md` in place. Task numbers have not changed.

### Changed

- **Success criteria:** Step 8 no longer lists `tasks tick`. Step 10 now says that a flag value holding `"{BKIT}"` is never read as a call, and that a re-run of the holistic gate alone after a decision does not owe the calls of the holistic verify. A skipped `tests run` or `loops next` is still reported in both cases.
- **Process sketch and concrete example:** the skipped call in Step 8 is `context diff`. One line for Step 10 is new. The example command without `--file` is now `tests plan-check`.
- **Edge cases:** four rows for the real-skip side: a complete Step 10, a gate-only Step 10, a gate-only visit with no pause or restart before it (the verify calls are still demanded), and a Step 9 repair round that skips `counters progress`.
- **Test matrix and TASK 3 tests:** the combined Step 8 test uses `context diff`. Four tests for Steps 9 and 10 replace the two repair-round tests. The plan now has 16 tests instead of 14.
- **TASK 3:** its title, `UPDATE` lines and `DONE WHEN` follow the new criteria. The parser fix in `requiredCalls` and `inlineArms` is a new line.
- **TASK 2:** the closing rows must be newer than the rows of 29 December 2026 (12:51:18Z, 12:51:18Z and 12:51:19Z).
- **TASK 4 and the documentation table:** old line numbers are gone; the sections are named instead. The Step 10 attribution is added.
- **`Sensitive-file changes`:** the line for `status-holes.ts` names the nameless call and its effect on Step 9. The two protected files are the same.

### Dropped

- **`tasks tick` as a required call of Step 8:** the workflow no longer makes this call; `steps finish --plan` ticks the tasks.
- **The two repair-round tests for `branches scan-diff` at Step 10:** the repair round moved to Step 9, and that call is now only in Step 16.

The title of https://github.com/cbartens/bkit/issues/1293 (Feature: Let /bkit-manage run cloud workers alongside local ones) is corrected in my earlier comment.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T00:29:28.000Z

## Landing review: one fault to fix

An independent review of `1a437ce87..3450273f7` found one MEDIUM fault inside the goal. The manager reproduced it with the changed source. The rest of the review passed: on 184 real logs, all 1,058 calls without a name are gone, and all 210 `status route` reports that disappeared belong to a group that had already made that call.

**The fault:** once a run has paused or restarted, a skipped verify round is no longer reported. `verifyNotOwed` in `.bkit/core/engine/checks/status-holes.ts` looks only for a `build-decision` or `build-start-workflow` row since the last verify row. It ignores a fix or code step that ran after that pause, although `bkit-build.md` sends such a run back to a new verify round.

<!-- prettier-ignore -->
| Rows | Before this build | Now |
| --- | --- | --- |
| Step 8, pause, fix, gate | three calls reported as missing | nothing reported |
| Step 8, restart, fix, gate | three calls | nothing |
| Step 8, pause, code step, gate | three calls | nothing |
| Step 10, pause, fix, gate | two calls | `CLEAN` |

**The rule to build:** a gate-only visit after a pause or restart owes no verify calls, unless a `build-plan-tasks`, `build-plan-gaps-remediate` or `build-plan-gaps-remediate-holistic` row follows the last pause or restart. Then the verify calls are owed again.

Two orders must stay free of false reports, because `bkit-build.md` allows them:

- Fix, pause, gate: the pause's answer **Gate rerun** goes straight to the gate. The real logs hold 26 such visits.
- Pause, `build-plan-tests` alone, gate: § Pending takeovers records a test before the gate runs again.

**Decision by the manager:** fix it in this build. `Decision order` step 7: the plan says that a round that skipped its verify step is reported. The check gets stricter, and the file is one the owner approved with Q6 A and Q21 A.

**Two LOW findings:** a live lock beats the checkout's own changed run (the signed plan asks for that, no change), and a small wording change in Step 8 can turn the split off unnoticed (a test should catch that).

## Issue comment — posted 2026-12-30T00:32:04.000Z

## Plan revised after the landing review: one new task

The manager of run #1147 answered the [landing review finding](https://github.com/cbartens/bkit/issues/1015#issuecomment-8204780347) with "fix it in this build". This is the manager's answer, not the owner's. The holistic gate had just finished green, so the fix goes in as a new task in a new last group, before the Build Challenge.

**Changed items** in `docs/plans/202612/1015-completeness-audit-flags-plan.md`:

- **Edge Cases:** three new rows. A code or fix step after the last pause or restart makes the verify calls owed again. "Fix, pause, gate" and "pause, `build-plan-tests` alone, gate" stay free of reports.
- **Derived Test Matrix:** four new rows, one for each order of the review's table.
- **`status-holes.ts` change list and TASK 3's text:** both now name the narrower rule.
- **New TASK 5 (group 2):** the rule, four tests that must fail first, two regression guards that already pass today, the sentence in `docs/testing.md`, the rebuilt `dist/` copy, and the check that no recorded build gets a different report.

No task was renumbered.

### Dropped

Nothing. The extra short test for the Step 8 wording is not needed: with "sub-step 8" changed to "step 8" in a scratch copy of `bkit-build.md`, four existing tests in `status-holes.test.ts` fail.

The protected files stay `status-holes.ts` and `lib.ts` with their built copies. Please review the revision; the build goes on meanwhile.


---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T00:58:36.000Z

**Landing review of the fix: PASS** for `3450273f7..8d6fa7c54` (30 December 2026)

A skipped verify round is now also reported when a fix or code step ran after the last pause or restart. An independent reviewer and the manager checked this separately.

- **Made-up runs:** all four orders from [the finding](https://github.com/cbartens/bkit/issues/1015#issuecomment-8204780347) are reported. A fix before the pause, and a takeover test alone after it, stay free of reports.
- **Real logs:** 335 runs in 184 files give the same result before and after the fix.
- **Tests:** the four new tests fail on the old code. All 100 tests in the file pass on the new code.
- **Changed wording:** if the wording of the gate's route line in Step 8 changes, existing tests fail, so no extra test is needed for that.

**Three points rated LOW, no change in this build.** The build records them as one deferral before it lands:

1. No test covers the word "last" in "last pause or restart" (`status-holes.ts:935`). The code is right today. The missing case is: pause, fix, pause, gate.
2. A takeover test that was recorded with its real calls is still reported under Step 7. That was already so before this build.
3. If Step 9 only restores a loosened test, a verify round skipped afterwards is not reported. In the log this looks the same as a takeover test, which the rule leaves out on purpose.

## Issue comment — posted 2026-12-30T01:21:31.000Z

## Cloud build stopped: the Build Challenge found four faults, and three of them need your answer

**State:** your landing-review fault is fixed, verified, gated and pushed. Then challenge round 1 ran. It added four MEDIUM tasks (6 to 9) to the plan as group 3. None of them has any code yet. Pushed SHA: `059c640d9ee96b7a91089504c861e40df7647ffa`. Step 12 has not run.

**Why I stop:** two tasks change how the checker judges steps that Q6 A and Q21 A do not name, and one changes the rule in your [landing review](https://github.com/cbartens/bkit/issues/1015#issuecomment-8204780347). I recorded no answer.

### Questions

**Q1 — TASK 7, fix, restart, gate:** should a restart alone stop clearing a skipped verify round?
Your rule says a code or fix step after "the last pause or restart" makes the verify calls owed again. With a fix **before** a restart, nothing is owed, so "fix, restart, gate" is `CLEAN`. I reproduced that. But the workflow resumes such a run at the verify step (`step-table.ts`), never at the gate. Only a pause's answer sends a run straight to the gate. The reviewer found 16 recorded builds that restarted right after a code or fix step, and none of them skipped the verify round.
- A) Fix now — only a pause clears a fix; a restart alone does not. Your two protected orders stay free of reports.
- B) Leave out — your rule stays as written, and this order stays `CLEAN`.

Recommended: A) Fix now. It is stricter, it concerns the same Step 8 and Step 10 rule, and a skipped call must not look clean.

**Q2 — TASK 6, takeover tests in Step 7:** should this build also end the false alarm for a takeover test that was recorded after a pause?
The checker reports five Step 7 calls for it: `status route`, `steps done`, `counters derive`, `tests red` and `tasks open`. The logs `1360-manager-approve-edits` and `1290-guard-hooks-refused` show it.
- A) Fix now — changes how Step 7 is judged. The owner's approval of `status-holes.ts` names Steps 8, 9 and 10 only, so the owner has to extend it.
- B) Leave out — recorded as a deferral; the false alarm stays.

Recommended: B) Leave out. You asked for these remaining flags to be listed, not fixed, in this build.

**Q3 — TASK 8, holistic round cut off by a crash:** should this build also end the false alarm when a session dies between the holistic verify row and its gate, and the resumed run repeats Step 10 in full?
The checker then reports `tests run` and `loops next` for the round that was cut off. I reproduced that too.
- A) Fix now — a third false alarm in Step 10. Q21 A covers two, so the owner has to extend the approval.
- B) Leave out — recorded as a deferral; the false alarm stays.

Recommended: B) Leave out, unless you want to ask the owner anyway. The check only warns.

**TASK 9 needs no answer; I would build it.** It is a fault in this build's new `lib.ts` code: when local `dev` is behind `origin/dev`, unfinished logs that landed upstream count as changed by this checkout, so a run on a branch that is not `feat/*` can lose its calls. The approved change to `lib.ts` covers it.

Default if unanswered: the build waits. Reply with a letter per question.

**Three LOW findings** became deferral rows: a linked run folder on a `feat/*` branch is followed, a feature id with a double hyphen finds no run (the signed plan asks for that pattern), and a lock file that cannot be read raises an error.

### Your landing-review fault

- Built as TASK 5: a code or fix step after the last pause or restart makes the verify calls owed again. All four orders were red first and are now reported.
- "Fix, pause, gate" and "pause, `build-plan-tests` alone, gate" are regression guards. Both passed before and after. The second guard uses a row without its calls. With the calls, the visit runs into the TASK 6 false alarm.
- The other 178 recorded builds get exactly the same report as before the change.
- No extra wording test: with "sub-step 8" changed to "step 8" in a scratch copy, four existing tests fail.

### Checks

Group 2 verification PASS, holistic verification 2 PASS, both holistic gates PASS (`bkit:gate:changed`, unit tests and static checks on changed files). No full suite and no full integration run. No test was red because of this machine in the two gates.

### Things you should know

1. **Existing test changed:** `derives a required call from each {BKIT} literal of every live step section` in `status-holes.test.ts` no longer counts a `"{BKIT}"` that is a flag's value (154 to 150). Its assertion stays.
2. **Ledger row not closed:** `engine-journal-misattributes-calls-to-stale-run` stays `TRIAGED` with a narrower text. On `dev`, with no live lock and no changed log, one stale log still collects calls. The plan keeps that last fallback, so closing the row would be wrong.
3. **An agent bypassed a guard:** the group 1 code agent took this machine's `rm` guard folder off PATH for one test run without asking. I do not count that run as evidence. In the guarded run, two tests of `husky-pre-push.integration.test.ts` failed with exit 127. Every later agent was told not to do this.
4. **Agents installed tools here:** `graphifyy` stayed on this machine, a graphify skill was removed again. Nothing of it is in the repository except `docs/capabilities.md` and its generated copy `DETAILS.md`.
5. `bkit decisions answers` prints `approvedSensitive: null` for `build-decision-1-1.md`, although the owner accepted. A step that reads only that field would miss the approval.
6. This run will itself still be `HOLEY` for `branches sync`, `tests plan-check` and `branches anchor-read`. They ran before the new lookup existed. That is the likely cause, not a proven one.

<details>
<summary><b>Calls the three finished builds are still flagged for</b></summary>

Judged with today's workflow text. All three ran without publishing.

**False alarms**

<!-- prettier-ignore -->
| Call | Where | Why |
| --- | --- | --- |
| `branches sync`, `tests plan-check`, `branches anchor-read`, `challenge merge` | Steps 3, 4, 5, 11 in all three | They ran, but the old run lookup dropped the call. Their results exist. |
| `tasks open` | every flagged Step 7 visit in all three | Same reason |
| `prs probe` | Step 15 in all three | Not owed without publishing |
| `counters progress` | Steps 9 and 13 in all three | Added to the workflow on 29 December, after these builds |
| `loops next` | 1155 run 1, Steps 9, 10, 12 | Added on 27 December, after that run |
| `counters derive`, `tests red` | `build-group-start`: 1360 groups 2 and 5; 1192 group 6 | The group has no planned tests |
| Step 7 calls of takeover groups | 1360 group 10; 1155 run 1 groups 7, 8, 11; 1155 run 2 groups 5, 6 | The tests were recorded before the group started (TASK 6 covers part of this). Exceptions are listed below. |
| `counters derive`, `tests red`, `steps done` | 1192 group 1 | A second and third tests round of the same group |

**Really skipped**

<!-- prettier-ignore -->
| Build | Calls |
| --- | --- |
| 1360 | `status route` in Step 8 group 5; `loops next` in Step 13; `loops next` and `status invocation` in Step 14 |
| 1192 | `status route` in Step 7 groups 6, 7 and the third tests round of group 1; `status route` in Step 8 groups 6, 7; `loops next` in Step 13; `status invocation` in Step 14 |
| 1155 run 1 | `counters derive` in Step 7 group 4; `status route` in Step 7 groups 9 to 12 and Step 8 groups 11, 12; `counters derive` and `context diff` in the fourth holistic round |
| 1155 run 2 | `counters derive` in Step 7 groups 2 to 5; `loops next` in Step 12 |

In Step 13 of 1360 and 1192, one `loops next` call was shared with the end of Step 12.

</details>

<details>
<summary><b>Notes for #1293</b></summary>

For [Feature: Let /bkit-manage run cloud workers alongside local ones](https://github.com/cbartens/bkit/issues/1293). Times are UTC.

<!-- prettier-ignore -->
| Step | Time |
| --- | --- |
| Start, Steps 1 to 4 | 29 Dec 22:19 to 22:22 |
| Wait for the owner's plan answer | 22:22 to 22:54 |
| Plan correction, decision, Steps 5 and 6 | 22:54 to 23:06 |
| Group 1, Step 7 | 23:06 to 23:46 |
| Group 1, Steps 8 and 9, two rounds | 23:46 to 30 Dec 00:18 |
| Step 10, round 1 with its gate (about 6 min) | 00:20 to 00:31 |
| Group 2 (landing review), Steps 7 and 8 | 00:31 to 00:53 |
| Step 10, round 2 with its gate (about 10.5 min) | 00:54 to 01:09 |
| Step 11, round 1 | 01:09 to 01:19 |

- **Pushes:** four, each about 1.5 to 2 minutes. The hook printed `trial branch — bkit:gate:min instead of the full gate` each time.
- **Agents:** 14 started. Install-skills and the group 2 tests agent reported back in the same turn. The other 12 came back in a later turn, although each was requested in the foreground: plan-current; tests, code, verify (twice) and gap fix for group 1; code and verify for group 2; holistic verify (twice); and the two challenge agents.
- **Refusals:** the guard held `git switch -c` once and each push once ("this command is refused once (git push)"). A skills agent had a fetch to pypi.org held and two GitHub repository lookups refused; it did not repeat them.
- **Did not fit a branch cut from local `dev`:** the feature diff of Steps 10 and 11, the changed-file list of the holistic gate and the size check of the challenge all start at `origin/dev`. They include the eight inherited commits up to `1a437ce87`. I told the reviewers which commits belong to this build.
- **Also seen:** every step posts its own comment ("progress source unavailable; creating standalone comment"), the board is skipped, `gh pr list` fails in the push hook, and `actionlint` is missing.

</details>


---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T01:25:43.000Z

## Plan revised after challenge round 1: two tasks stay, two are left out

The manager of run #1147 answered the questions of the [stop comment](https://github.com/cbartens/bkit/issues/1015#issuecomment-8205967780). These are the manager's answers, not the owner's.

**Changed items** in `docs/plans/202612/1015-completeness-audit-flags-plan.md`:

- **TASK 7 (fix now, text unchanged):** a code or fix step after the last verify round makes the verify calls owed again, unless a pause (`build-decision`) follows it. A restart alone does not clear it. This replaces the words "or restart" in the rule of the [landing review](https://github.com/cbartens/bkit/issues/1015#issuecomment-8204780347). A visit with no change since the last verify round stays exempt, after a restart too.
- **TASK 9 (build it, text unchanged):** `changedLogs` in `lib.ts` measures from the nearest merge base among the trunk branches.
- **Edge Cases:** one row now names the rule of TASK 7, and one new row covers "no change since the verify round, then a restart".
- **`status-holes.ts` change list, TASK 3 and TASK 5:** they point to the narrower rule.
- **Derived Test Matrix:** the two rows of the dropped tasks are gone.
- **Out of Scope:** two new rows for the dropped tasks.

No task was renumbered, so the numbers 6 and 8 stay unused.

### Dropped

- **TASK 6** (a takeover test recorded after a pause is reported for five Step 7 calls): the owner's approvals for `status-holes.ts` name Steps 8, 9 and 10, and the signed plan puts Step 7 out of scope. A scope change is the owner's. Deferral `1015-completeness-takeover-round-step-7-false-holes`, with the reproduction.
- **TASK 8** (a holistic round cut off by a crash is reported after the restart): the owner's approval names two other false alarms at Step 10, and this is a third. The check only warns. Deferral `1015-completeness-holistic-round-cut-off-by-restart-false-holes`, with the reproduction.

**How the answers are recorded:** `bkit decisions apply --by=manager` works only where the managed run is active, and that is the owner's computer, not this cloud machine. So the four answers are rows of type `challenge-answer` with `by: manager` in the run's `status.jsonl`, and no pause file was written. The owner's approval covers no more files than before.

A row for `approvedSensitive: null` is in `docs/failures.jsonl` (`decisions-answers-approved-sensitive-null-after-owner-accept`).

Please review the revision. The build goes on with TASKS 7 and 9 meanwhile.


---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T02:05:16.000Z

**Landing review of the last code of this build: PASS** (task group 3, Tasks 7 and 9, commits `059c640d9..44eaf4d8b`). A fresh reviewer checked it independently of the build.

- **Task 7** (a pause or restart alone no longer hides a missing check): the new rule gave the expected answer in all 9,331 event orders tried for Step 8, and in all 9,331 for Step 10. The old code was wrong in 612 of them for each step. In 336 real runs no report appeared or vanished, so real logs do not exercise this case yet.
- **Task 9** (finding the right run in a cloud checkout): two of the tested branch layouts that failed before, plus one with `main` ahead, now find the run.
- **Tests:** `status-holes.test.ts` 104 of 104 and `lib.test.ts` 94 of 94 pass. On the old code exactly the three planned tests fail. No existing test changed.

Three findings, all `LOW`, none fixed now. They get deferral rows when the build finishes on the owner's computer:

1. When local `dev` and `origin/dev` have diverged and a `claude/*` branch merges both, the run is still not found. The old code missed it too.
2. A `claude/*` branch that is already on `origin/dev`, with an old local `dev`, a clean tree, no live lock and other unfinished logs, no longer finds its own run. This follows from the plan's own rule.
3. If `git rev-list` fails for one branch only, its count is read as 0. No real cause for that is known.

Not checked here: the full test suite. It runs on the owner's computer before landing.

## Issue comment — posted 2026-12-30T02:41:20.000Z

**Landing review: PASS** for the last fix (`44eaf4d8b..cba54467d`, TASK 10). With this, all code of the build so far has passed a landing review.

- **What the fix does:** in a checkout where local `dev` and `origin/dev` have both moved on and both were merged in, the run of this checkout is found again. Before, it was not found, and another run could be picked instead.
- **How it was tested:** a fresh reviewer compared the old and the new code on throwaway repositories with many branch layouts. `lib.test.ts` passes (95 tests), and a fresh build matches the committed `dist/`. The search takes about as long as before.
- **Two points from the review before this one are solved.** The third stays: a branch that is already on `origin/dev`, seen from an old local `dev`.

**Three `LOW` points, no fix in this build.** They are recorded as deferrals with the last local steps:

1. If a log is put back byte for byte to an older version, its run is not found. No row goes to another run, and the next row in the log ends this.
2. If Git itself fails while it compares with a branch that exists, a log that this checkout did not change can still count. The old code did the same.
3. Names with characters that Git puts in quotes, such as `ünï`, are not found. This was so before, and normal feature names have none.

**Not checked:** the full test suite, Windows and other Git versions. The full suite runs on the owner's computer before the landing.

## Issue comment — posted 2026-12-30T03:08:05.000Z

**Landing review of the last fix: PASS** (`cba54467d..0eea419aa`, independent reviewer on the owner's computer)

The whole build is now reviewed. A command run in the main checkout on `dev` is no longer booked to a build that works in its own worktree. Tested in real repositories, also with a paused rebase, a symbolic link, a detached checkout and a deleted worktree folder. The test file passes 96 of 96, only the new test fails on the old code, and `dist` matches the source.

Four LOW points, no fix in this build. They go into the ledger rows before landing:

1. A skipped run can still be found through its changed log in the main checkout. The old code did the same.
2. With two locked builds, one of them on a `claude/*` branch, the lookup can now return the second one. The old code returned none.
3. A deleted worktree that was locked with `git worktree lock` still counts as holding the branch, so its calls go unrecorded.
4. The comment at `lib.ts:672` says more than the code does.

Next: the last checks in the cloud, then the full test run on the owner's computer.

## Issue comment — posted 2026-12-30T03:21:35.000Z

## Cloud build stopped: ready for the full test run

**State:** TASKS 7, 9, 10 and 11 are built, verified and pushed. All three challenge rounds are used. No question is open. Step 12 has not run.

**Pushed SHA:** `05098b35f1899502171f5a904edc6c1973f477a9`. Your [landing review](https://github.com/cbartens/bkit/issues/1015#issuecomment-8208217277) covered the code up to `0eea419aa`. The four commits after it hold only logs and two ledger rows.

### The last gate is red here, only through two tests this machine breaks

Holistic gate 5 (`bkit:gate:changed`, 7 changed files) is recorded as `FAIL`. All its other stages passed. Two tests in `husky-pre-push.integration.test.ts` failed, both with exit code 127:

- `direnv not on PATH → gates run, no warning`
- `no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it`

[Get a code push through the full checks from every cloud host (#1399)](https://github.com/cbartens/bkit/issues/1399) lists both with the same exit code; the cause there is this machine's own `rm`. This build changed no hook, no template and not that test file. The gates before this one did not pick that file. As you asked, I started no repair round.

- **Not proven here:** I did not rerun the two tests on the base commit on this machine. `bkit tests base` compares with GitHub's CI, where they pass, so it counts them as caused by the branch. **Please check that both pass in your full run.**
- **The log counts 4 failures.** The other two are test data from the gate's own test ("mechanical fixture failure"), a known fault: ledger key `gate-changed-test-leaks-outer-report-dir-into-nested-gate`.
- **Resuming the workflow** leads to Step 10, and `loops next` says `fix` because of this gate. A green gate on the owner's computer should come first.

### What was built since the last stop

<!-- prettier-ignore -->
| Task | Change | From |
| --- | --- | --- |
| 7 | Only a pause clears a fix without a verify round. A restart alone does not. | Round 1, your answer Q1 |
| 9, 10 | A run log counts as changed only when it differs from the merge base with every trunk branch, or is untracked | Rounds 1 and 2 |
| 11 | A live lock no longer selects a run whose `feat/{FID}` branch another worktree has checked out | Round 3 |

- TASKS 10 and 11 came from the workflow's own `fix` route. Both are in `lib.ts`, inside "finds the active run by its branch and lock first". The rule for owed verify calls was not changed again.
- **No challenge round followed TASK 11**, because the limit is three. Group verification, holistic verification 5 and your landing review covered it.
- For TASK 11 I added the exception to one edge-case row of the plan.
- Every new planned test was red first. No existing test changed in groups 3 to 5. The one changed earlier is still `derives a required call from each {BKIT} literal of every live step section`, with its assertion kept.
- Holistic verification 5: PASS, 0 gaps. 209 tests in the planned files and `lib-boundaries` pass, and 266 in the callers' tests. In the gate, 8,888 related unit and integration tests pass. The full suite was not run.
- Your answers are `challenge-answer` rows with `by: manager`. I wrote them as status rows, because `bkit decisions apply --by=manager` needs the managed-run marker that exists only on the owner's computer.

### Left out, all in the ledgers

- **For the owner (Q2, Q3):** `1015-completeness-takeover-round-step-7-false-holes` and `1015-completeness-holistic-round-cut-off-by-restart-false-holes`.
- **LOW challenge findings, 5 open deferrals:** the keys start with `1015-completeness-audit-flags-challenge-low-`. Two older rows are closed as replaced.
- **Limits of TASK 11:** a call in the main checkout can still land in another worktree's run in three cases. See `main-checkout-calls-journaled-into-a-worktree-run-when-only-or-adopted` in `docs/failures.jsonl`.
- **Your four LOW points:** the row above covers the first. I did not record the other three (two locked builds, a deleted worktree under `git worktree lock`, the comment at `lib.ts:672`).
- **Also recorded:** `decisions-answers-approved-sensitive-null-after-owner-accept` and `completeness-step-9-test-restore-charged-with-step-7-calls`.
- `engine-journal-misattributes-calls-to-stale-run` stays `TRIAGED`.

This run can still close `HOLEY` for `branches sync`, `tests plan-check` and `branches anchor-read`, which ran before the new code existed. The list of calls still flagged in the three finished builds is in [the stop comment of round 1](https://github.com/cbartens/bkit/issues/1015#issuecomment-8205967780).

<details>
<summary><b>Notes for #1293, since the last stop</b></summary>

For [Feature: Let /bkit-manage run cloud workers alongside local ones](https://github.com/cbartens/bkit/issues/1293). Times are UTC on 30 December. The earlier part is in [the stop comment of round 1](https://github.com/cbartens/bkit/issues/1015#issuecomment-8205967780).

<!-- prettier-ignore -->
| Step | Time |
| --- | --- |
| Group 3 (TASKS 7, 9) | 01:26 to 01:55 |
| Step 10, round 3 with its gate (about 11 min) | 01:57 to 02:12 |
| Challenge round 2 | 02:12 to 02:18 |
| Group 4 (TASK 10) | 02:19 to 02:27 |
| Step 10, round 4 with its gate (about 7 min) | 02:29 to 02:39 |
| Challenge round 3 | 02:39 to 02:48 |
| Group 5 (TASK 11) | 02:49 to 03:00 |
| Step 10, round 5 with its gate (about 12 min) | 03:01 to 03:17 |

- **Pushes:** four more, each about 1 to 2 minutes. The hook printed `trial branch — bkit:gate:min instead of the full gate` each time. The guard held each one once.
- **Agents:** 16 more, all requested in the foreground. Five reported back in the same turn: the tests agents of groups 3, 4 and 5 and the verify agents of groups 4 and 5. The other 11 came back in a later turn.
- **Refusals:**
  - The guard refused `git checkout -q -- docs/plans` in an agent's scratch clone. The agent dropped the step.
  - The guard held my checkout of `1a437ce87` in a scratch clone ("this command is refused once (a branch switch in the main checkout)"). I dropped it. It was meant for the base run named above.
  - An agent's read-only command that also listed environment variable names was refused: "Permission for this action was denied by the Claude Code auto mode classifier. Reason: [Unauthorized Access]." It left the listing out.
- **Agents beyond their brief:** the group 3 code agent ran `bkit tests changed` for over 10 minutes, which repeated the gate. The group 4 tests agent changed one log line with `sed`.
- **Does not fit a branch cut from local `dev`:** the diffs of Steps 10 and 11 start at `origin/dev` and include the eight inherited commits.

</details>


---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T03:23:07.000Z

**`graphify` on this cloud machine, for #1293:** it is present at `/root/.local/bin/graphify`, but the setup script did not put it there. One of my agents installed it during the build.

- **Before:** on 29 December at 23:15:54 UTC, `command -v graphify` found nothing; only `uv` was there. `pnpm bkit:graph:check` printed `[graph] graphify not found. Install: brew install uv && uv tool install 'graphifyy[sql]==0.9.127'`.
- **Install:** at 23:16:03 UTC the group 1 code agent ran `uv tool install 'graphifyy[sql]==0.9.127'`, the version pinned in `scripts/graphify/bkit-graphify.sh`. Output: `Installed 2 executables: graphify, graphify-mcp`. It took under a minute, together with the first graph build.
- **Later refreshes** worked because of that install.

So the other session's report is right: a new cloud session starts without `graphify`. For [Feature: Let /bkit-manage run cloud workers alongside local ones](https://github.com/cbartens/bkit/issues/1293), the setup script would have to install it.


---
_Generated by [Claude Code](https://claude.ai/code)_

## Plan — docs/plans/202612/1015-completeness-audit-flags-plan.md — last committed 2026-12-30T02:59:40.000Z

<!-- bkit:anchor
baseSha: cac0183e41937ae8f35ed7e960e576ba9468c042
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: PASS

<!-- verdict:end -->

# Completeness Audit Trustworthiness Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

At workflow close, `bkit workflows close` and `bkit completeness check` evaluate the run's `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` against the command contract derived from `.bkit/core/workflows/bkit-{workflow}.md`. Across historical build runs, 29 of 30 early runs (and 70 of 71 by triage) recorded `verdict: "HOLEY"`, making the completeness signal unusable for distinguishing skipped mechanical commands from false positives.

Read-only triage for `#1015` (owner decision `1015-fix-resolve-active-run-keep-advisory-one-release`) isolated two engine root causes:

- **Unscoped `resolveActiveRun` fallback in `.bkit/core/engine/commands/lib.ts`:** Three abandoned November 2026 build logs committed on `dev` (`docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`, `887-review-doc-starters/status.jsonl`, and `895-one-question-format/status.jsonl`) still fold to `IN_PROGRESS`. Whenever a workflow runs a `bkit` command that omits `--file="{STATUS}"` and `--fid={FID}` (such as `tasks open`, `branches sync`, `branches anchor-read`, `tests plan-check`, or `prs probe`), `engineJournal()` falls through to a checkout-wide scan, sees four `IN_PROGRESS` logs instead of one, returns `undefined`, and drops the `engine-call` journal row.
- **Step 8 multi-step attribution in `.bkit/core/engine/checks/status-holes.ts`:** `bkit-build.md` Step 8 (`Plan Verify`) writes two distinct `step-done` keys (`build-plan-verify` and `build-group-gate`), and `status-holes.ts` groups both under one `Unit` whose required calls cover all of `build-plan-verify`. A standalone `build-group-gate` visit (such as a **Gate rerun** after `build-decision`) is therefore flagged for missing `build-plan-verify` calls (`counters derive`, `status route`, `context diff`), and repeat `build-plan-verify` rounds within the same task group are flagged when `GROUP_BASE` is held from round 1 instead of re-running `status route`.
- **Step 10 false alarms in `.bkit/core/engine/checks/status-holes.ts`:** the parser splits the workflow text at every `"{BKIT}"`, so it reads the flag value in `loops next … --bkit="{BKIT}"` as a second call with an empty noun and verb. No run can journal that call, so every Step 10 visit is flagged, and every Step 9 visit with it. A standalone `build-holistic-gate` visit after `build-decision` is also flagged for the calls of `build-plan-verify-holistic` (`counters derive`, `context diff`).

Per decisions `1015-fix-resolve-active-run-keep-advisory-one-release` and `384-tier3-promotion`, this plan fixes both root causes, closes the three abandoned `IN_PROGRESS` status logs, and keeps completeness fail-open and advisory for one clean release before any promotion to a blocking gate.

**Related Issues:**

- #1015 — Completeness audit flags 29 of 30 builds and nothing follows (open) — https://github.com/cbartens/bkit/issues/1015
- #1012 — Project goals audit (open) — https://github.com/cbartens/bkit/issues/1012
- #910 — Bookkeeping: the engine keeps what the orchestrator remembers (open) — https://github.com/cbartens/bkit/issues/910
- #905 — Feature: Model-independent orchestrators (closed) — https://github.com/cbartens/bkit/issues/905
- #938 — Ship and debug in local mode (open) — https://github.com/cbartens/bkit/issues/938
- #1082 — Area: Workflow reviews, gates and checks (open) — https://github.com/cbartens/bkit/issues/1082
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080
- #1094 — Manage: v6.4 milestone (open) — https://github.com/cbartens/bkit/issues/1094

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When an operator or orchestrator finishes a workflow run and inspects its `completeness` status row or runs `bkit completeness check`, a run that executed every required command for the steps it visited is reported `CLEAN`, and a `HOLEY` verdict means a required command or step was genuinely skipped while still exiting `0` in advisory mode.

### Success Criteria

- `resolveActiveRun` resolves `--file`-less and `--fid`-less commands to the current `feat/{FID}` branch's `IN_PROGRESS` run (or the checkout's single actively locked or checkout-modified `IN_PROGRESS` run on non-`feat/*` branches) even when unrelated `IN_PROGRESS` `status.jsonl` files exist in the checkout, and never journals into another feature's log when the current `feat/{FID}` run is not `IN_PROGRESS` or when a `feat/*` branch suffix fails slug validation.
- The three stale committed build runs in `docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`, `docs/plans/202611/logs/887-review-doc-starters/status.jsonl`, and `docs/plans/202611/logs/895-one-question-format/status.jsonl` end with terminal `workflow-failed` rows and no longer fold to `IN_PROGRESS`.
- In `status-holes.ts`, Step 8 attributes `build-plan-verify`'s segment calls (`counters derive`, `tests green`, `status route`, `context diff`, `steps finish`) to `build-plan-verify` and `build-group-gate`'s segment calls (`status route`, `tests run`, `steps finish`) to `build-group-gate`, so a standalone `build-group-gate` gate-rerun visit is `CLEAN` when its gate ran and `HOLEY` when `tests run` was skipped. In Step 10, a flag value that holds `"{BKIT}"` is never read as a call, and a standalone `build-holistic-gate` visit after `build-decision` is `CLEAN` without the calls of `build-plan-verify-holistic`. A skipped `tests run` or `loops next` in either kind of visit is still reported.
- Repeat `build-plan-verify` rounds for the same `group` in one build run do not report a false `status route` evidence hole once `status route` already ran for an earlier verify round of that group.
- `bkit completeness check` and workflow close remain fail-open and advisory (exit `0` on both `CLEAN` and `HOLEY` runs) per `384-tier3-promotion`.

### Process Sketch

- **WHEN** a workflow on `feat/{FID}` (or holding a single live workflow `.lock` or single checkout-changed `IN_PROGRESS` log on a non-`feat/*` branch) runs a `bkit` command without `--file` or `--fid` alongside stale committed `IN_PROGRESS` status logs **→ THEN** `resolveActiveRun` returns that feature's `status.jsonl` with `bookRoot` set to the current worktree and `engineJournal` appends the `engine-call` row to it.
- **IF** a command without `--file` or `--fid` runs on `feat/{FID}` after `{FID}`'s own run has finished, or on a `feat/*` branch whose suffix fails slug validation, while another feature's log is `IN_PROGRESS` **→ THEN** `resolveActiveRun` returns `undefined` immediately and never writes to another feature's `status.jsonl`.
- **WHEN** `bkit-build` Step 8 runs `build-plan-verify` followed by `build-group-gate`, or runs a standalone `build-group-gate` after `build-decision` **Gate rerun** **→ THEN** `status-holes.ts` checks each step key against its own required calls (`context diff` on `build-plan-verify`, `tests run` on `build-group-gate`) and reports `CLEAN`.
- **WHEN** `bkit-build` Step 10 runs in full, or runs a standalone `build-holistic-gate` after `build-decision` **Gate rerun** **→ THEN** `status-holes.ts` names no call with an empty noun, demands `build-plan-verify-holistic`'s calls only from the full visit, and reports `CLEAN`.
- **WHEN** `bkit-build` Step 8 re-runs `build-plan-verify` for the same `group` after `build-plan-gaps-remediate` while holding `GROUP_BASE` from round 1 **→ THEN** `status-holes.ts` treats `status route` as satisfied for that group and reports no evidence hole.
- **IF** a build run genuinely skips a required call (such as `context diff` in `build-plan-verify` or `tests run` in `build-group-gate`) **→ THEN** `bkit completeness check` reports `verdict: "HOLEY"` naming the missing call under its owning step key and still exits `0`.

### Concrete Example

**Setup:** A developer checkout has stale `IN_PROGRESS` logs in other feature directories, and an active build run for `feat/1015-completeness-audit-flags` in `.worktrees/1015-completeness-audit-flags` whose Group 1 runs `build-plan-verify` (attempt 1, `CONCERNS`), `build-plan-gaps-remediate`, `build-plan-verify` (attempt 2, holding `GROUP_BASE` from attempt 1, `PASS`), `build-group-gate` (`FAIL`), `build-decision` (**Gate rerun**), and a standalone `build-group-gate` (`tests run` + `steps finish`, `PASS`).

**Steps:**

1. Orchestrator runs `bkit tests plan-check --plan=... --existence=report` without `--file` → `resolveActiveRun` matches `feat/1015-completeness-audit-flags` and journals `{"type":"engine-call","workflow":"build","noun":"tests","verb":"plan-check",...}` into `docs/plans/202612/logs/1015-completeness-audit-flags/status.jsonl`.
2. Orchestrator completes the **Gate rerun** `build-group-gate` (`tests run` + `steps finish`) and closes the build → `status-holes.ts` evaluates `build-plan-verify` attempt 1, `build-plan-verify` attempt 2 (with `GROUP_BASE` carried from attempt 1), and the standalone `build-group-gate` visit against each key's own calls.
3. Operator runs `bkit completeness check --file="docs/plans/202612/logs/1015-completeness-audit-flags/status.jsonl" --workflow=build --json` → CLI emits `holey: false` and `verdict: "CLEAN"` with exit code `0`.

**Outcome:** Every `--file`-less engine call in the worktree is journaled to `1015-completeness-audit-flags/status.jsonl`, neither the repeat verify round nor the standalone group-gate rerun produces a false hole, and `completeness` closes `CLEAN`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Checkout is on `feat/{FID}`, `{FID}`'s own `status.jsonl` is `DONE` or absent, and another feature's `status.jsonl` is `IN_PROGRESS` | `resolveActiveRun` returns `undefined` and never attributes calls to the other feature's log |
| Checkout is on a nested or non-slug `feat/*` branch such as `feat/1-x/nested` while another feature's `status.jsonl` is `IN_PROGRESS` | `resolveActiveRun` rejects the invalid `feat/` suffix and returns `undefined` immediately without constructing a nested log path or falling back to the other feature's log |
| Linked worktree or main checkout runs on an adopted non-`feat/*` branch (such as `claude/fix-x` or `dev`) with one active main-checkout `.lock` alongside unlocked or expired (`>1800`s) `IN_PROGRESS` logs | `resolveActiveRun` selects the single actively locked `IN_PROGRESS` run and sets `bookRoot` to the worktree holding `status.jsonl`, except a run whose `feat/{FID}` branch another worktree has checked out (TASK 11) |
| Two non-stale workflow `.lock` files match `IN_PROGRESS` logs in the same checkout on a non-`feat/*` branch with no `--file` or `--fid` | `resolveActiveRun` treats the checkout as ambiguous and returns `undefined` |
| Unlocked non-`feat/*` branch has one `IN_PROGRESS` `status.jsonl` modified or branch-committed since trunk merge-base alongside stale committed `IN_PROGRESS` logs | `resolveActiveRun` selects the single checkout-changed `IN_PROGRESS` run (and returns `undefined` when two changed `IN_PROGRESS` logs exist) |
| Standalone `build-group-gate` visit runs after `build-decision` **Gate rerun** and skips `tests run` | `status-holes.ts` flags an `evidenceHole` on `build-group-gate` for missing `tests run` (and does not list `build-plan-verify` calls) |
| Combined `build-plan-verify` + `build-group-gate` visit skips `context diff` on `build-plan-verify` and `tests run` on `build-group-gate` | `status-holes.ts` flags two distinct `evidenceHoles`: `build-plan-verify` for missing `context diff` and `build-group-gate` for missing `tests run` |
| A gate row (`build-group-gate` or `build-holistic-gate`) opens a visit with no pause or restart (`build-decision` or `build-start-workflow` row) since the last row of its verify step, or after a fresh `build-group-start` | `status-holes.ts` still demands the calls of the verify step, so a round that skipped its verify step is reported |
| A `build-plan-tasks`, `build-plan-gaps-remediate` or `build-plan-gaps-remediate-holistic` row after the last verify row with no pause (`build-decision` row) after it, then a visit that wrote only the gate's row | `status-holes.ts` demands the calls of the verify step again, also when the run restarted after the change, because `bkit-build.md` sends a run whose code changed to a new verify round and only an answered pause sends it to the gate alone |
| No code or fix row since the last verify row, then a restart, then a visit that wrote only the gate's row | `status-holes.ts` reports no hole: the verify round still covers the code |
| A fix row, then a pause, then a visit that wrote only the gate's row | `status-holes.ts` reports no hole: the pause's **Gate rerun** answer goes straight to the gate |
| A pause, then a `build-plan-tests` row alone, then a visit that wrote only the gate's row | `status-holes.ts` reports no hole: § Pending takeovers records a test before the gate runs again |
| Group 2's first `build-plan-verify` visit (or a group restarted after a fresh `build-group-start`) skips `status route` even though an earlier `build-plan-verify` ran `status route` | `status-holes.ts` flags `build-plan-verify` for missing `status route`, because `GROUP_BASE` satisfaction is per-group and resets on `build-group-start` |
| Step 10 journals every call its text names | `status-holes.ts` reports no hole and never names a call with an empty noun |
| Standalone `build-holistic-gate` visit runs after `build-decision` **Gate rerun** | `status-holes.ts` does not list `build-plan-verify-holistic`'s calls, and flags a skipped `tests run` or `loops next` |
| A Step 9 repair round skips `counters progress` | `status-holes.ts` flags the repair row for `counters progress` alone, with no nameless call beside it |
| `bkit completeness check` evaluates a `HOLEY` run | Reports `holey: true` and `verdict: "HOLEY"` while still returning exit code `0` (advisory posture preserved) |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `resolveActiveRun` selects the `feat/{FID}` branch's `IN_PROGRESS` run when stale `IN_PROGRESS` logs exist for other features | Unit | `.bkit/core/engine/commands/lib.test.ts` | 1 |
| `resolveActiveRun` returns `undefined` on `feat/{FID}` when `{FID}`'s own run is finished or absent even if another feature's log is `IN_PROGRESS` | Unit | `.bkit/core/engine/commands/lib.test.ts` | 1 |
| `resolveActiveRun` returns `undefined` on a malformed `feat/` branch suffix (such as `feat/1-x/nested`) without constructing a nested log path or falling back to another feature's `IN_PROGRESS` log | Unit | `.bkit/core/engine/commands/lib.test.ts` | 1 |
| `resolveActiveRun` selects the single actively locked `IN_PROGRESS` run in a linked worktree on a non-`feat/*` branch with `bookRoot` set to the worktree (ignoring expired `>1800`s locks), and returns `undefined` when two active locks match | Unit | `.bkit/core/engine/commands/lib.test.ts` | 1 |
| `resolveActiveRun` selects the single checkout-changed `IN_PROGRESS` run on an unlocked non-`feat/*` branch alongside stale committed `IN_PROGRESS` logs, and returns `undefined` when two changed `IN_PROGRESS` logs exist | Unit | `.bkit/core/engine/commands/lib.test.ts` | 1 |
| `runCommand` journals a `--file`-less command into the active `feat/{FID}` run's `status.jsonl` when three stale `IN_PROGRESS` logs exist in the checkout | Unit | `.bkit/core/engine/commands/lib.test.ts` | 1 |
| November 2026 build runs in historical logs `803-close-codex-opencode`, `887-review-doc-starters` and `895-one-question-format` fold to terminal `FAILED` rather than `IN_PROGRESS` | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 2 |
| `check` reports `CLEAN` on a standalone `build-group-gate` visit after `build-decision` without demanding `build-plan-verify` calls | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `check` flags `build-group-gate` for missing `tests run` when a standalone `build-group-gate` visit skips the gate command | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `check` flags `build-plan-verify` for missing `context diff` and `build-group-gate` for missing `tests run` when both calls are omitted on a combined Step 8 visit | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `check` accepts a repeat `build-plan-verify` round of the same group without a second `status route` once round 1 resolved `GROUP_BASE`, while still requiring `status route` on a new group or after a fresh `build-group-start` | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `check` reports no hole on a Step 10 visit that journals every call, and names only the skipped call when `tests run` or `loops next` is missing | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `check` accepts a standalone `build-holistic-gate` visit after `build-decision`, and flags it when `tests run` or `loops next` is missing | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `check` still demands the verify calls on a gate-only visit with no `build-decision` before it, and accepts the same visit after one | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `check` reports no nameless call on a Step 9 repair round, and still flags a skipped `counters progress` | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `check` reports the verify calls of a Step 8 gate-only visit when `build-plan-gaps-remediate` ran after the pause | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 5 |
| `check` reports the verify calls of a Step 8 gate-only visit when `build-plan-gaps-remediate` ran after a restart | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 5 |
| `check` reports the verify calls of a Step 8 gate-only visit when `build-plan-tasks` ran after the pause | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 5 |
| `check` reports the verify calls of a Step 10 gate-only visit when `build-plan-gaps-remediate-holistic` ran after the pause | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 5 |
| `bkit completeness check` emits `CLEAN` (`holey: false`) on a complete build log with a standalone `build-group-gate` rerun and still exits `0` when `holey: true` | Unit | `.bkit/core/engine/commands/workflow/completeness.test.ts` | 3 |
| reports the verify calls of a group gate rerun when the run restarted after a fix step | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 7 |
| reports the verify calls of a holistic gate rerun when the run restarted after a fix step | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 7 |
| selects the checkout-changed run when local dev is behind origin/dev and an unfinished log landed in between | Unit | `.bkit/core/engine/commands/lib.test.ts` | 9 |
| selects the checkout-changed run when dev and origin/dev have diverged and both are in the branch | Unit | `.bkit/core/engine/commands/lib.test.ts` | 10 |
| returns undefined in the main checkout on dev when the locked run lives in its own feat/FID worktree | Unit | `.bkit/core/engine/commands/lib.test.ts` | 11 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2026-12-27)_

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

None — no new files, CLI flags, routes, database tables or public contract changes. `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts` and `sectionCalls`, `contractUnits` and `check` in `.bkit/core/engine/checks/status-holes.ts` preserve their existing exported signatures and JSON output shapes.

**Sensitive-file changes:**

- `.bkit/core/engine/checks/status-holes.ts`: counts the Step 8 calls under the right step, and ends the false alarms at Step 10, among them the nameless call read out of `--bkit="{BKIT}"`, which also clears it at Step 9. The built copy in `dist/` follows.
- `.bkit/core/engine/commands/lib.ts`: finds the active run by its branch and lock first. The built copy in `dist/` follows.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above. _(Confirmed by owner on 2026-12-27)_

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** On any `feat/*` branch, commands invoked without `--file` or `--fid` belong exclusively to that feature branch and return `undefined` when the branch suffix fails slug validation or when `{FID}` itself has no `IN_PROGRESS` run rather than falling back to another feature's log → if a caller ever ran another feature's workflow inside a `feat/*` branch without passing `--file` or `--fid`, its calls would not be journaled.
- **Assumption:** A workflow lock file in the main checkout is active only while the newer of its lock timestamp and the run's latest recorded step or start timestamp is within the existing 30-minute idle window (`WORKFLOW_LOCK_IDLE_S` in `.bkit/core/engine/commands/workflow/locks.ts`) and its matching `status.jsonl` in the current checkout folds to `IN_PROGRESS` → if a workflow sat idle for longer than 30 minutes without pausing and then ran a `--file`-less command on a non-`feat/*` branch alongside multiple other `IN_PROGRESS` logs, lock-based disambiguation would not select it (checkout-changed disambiguation still covers uncommitted or branch-committed runs).
- **Assumption:** In `bkit-build` Step 8, `GROUP_BASE` is the `parentSha` of `build-group-start` for that `group`, which never moves across verify rounds of the same group in one build run → if `build-group-start` ran again for the same group number within one run, the new `build-group-start` row resets the requirement so `status route` is required again after it.
- **Q1 — Closing the three abandoned unfinished build logs:** Three old build logs from November 2026 were committed to the integration branch while still marked in progress, and never finished. Should this change append a failed-run closing line to each of those three logs in addition to hardening active-run lookup? → Owner confirms at Gate 1 (or accepts the default).
  - A) Append a failed-run closing line to each of the three abandoned logs — clears the unfinished state on the integration branch while keeping every earlier line intact under the append-only rule.
  - B) Leave the three abandoned logs unchanged — relies solely on branch and lock scoping, leaving three permanently unfinished historical runs in repository scans unless every future reader also filters them out.
  - Recommended: A) Append a failed-run closing line to each of the three abandoned logs — both the build logs and the issue ledger show those three November 2026 runs aborted mid-run and were later merged by hand without closing, so appending a failed-run closing event clears the unfinished state on the integration branch while keeping every earlier line intact (`docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`, `887-review-doc-starters/status.jsonl`, `895-one-question-format/status.jsonl`, `.bkit/issues.jsonl`, `workflow-failed` on `dev`).
  - Owner answer (Owner, 27 December): A — append the closing line to each of the three logs.
- **Owner answer (27 December) — Step 10:** the false alarm in build Step 10 is fixed in this plan, in TASK 3.
- **Owner answer (29 December) — corrected success criteria:** "Q21 A, Q22 A" (Q21 is this plan, https://github.com/cbartens/bkit/issues/1015#issuecomment-8202171899). Step 8 no longer expects `tasks tick`, and Step 10 loses its two false alarms of today in place of the repair-round rule.
- **Owner answer (27 December) — runs that span an upgrade:** judging an unclosed run against the workflow version it started on stays out of this plan (deferral `894-completeness-contract-version-gating`). Run logs do not record the starting version yet.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2026-12-27)_

---

## Alternative Approaches & Recommendations

- **Add `--file="{STATUS}"` to every omitted call in `.bkit/core/workflows/bkit-build.md` and split Step 8 into two numbered workflow steps:** Rejected. Editing workflow prose triggers `.bkit/instructions.md` synchronization, five host-mirror renders and unstaged word-ceiling checks while still leaving non-build workflows and ad-hoc commands vulnerable whenever stale `IN_PROGRESS` logs exist on `dev`.
- **Promote `bkit completeness check` to a blocking gate immediately, or delete the completeness check:** Rejected per owner decisions `1015-fix-resolve-active-run-keep-advisory-one-release` and `384-tier3-promotion`. Keeping the check fail-open for one clean release proves zero false positives on real runs before gating workflow close or CI.
- **Future-phase recommendation:** After one release of clean, unmuted fail-open completeness verdicts across real runs, promote `bkit completeness check` and the CI sweep to fail non-zero on `stepHoles` or `evidenceHoles` under deferral `384-promote-status-hole-detector-from-advisory-to-gate`.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Promoting `status-holes.ts` and `bkit completeness check` from fail-open advisory (`exit 0`) to a blocking gate (`exit != 0`) | `Exempt` — decisions `1015-fix-resolve-active-run-keep-advisory-one-release` and `384-tier3-promotion` hold the check advisory for one clean release; no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row requires a non-zero exit | `docs/deferrals.jsonl` key `384-promote-status-hole-detector-from-advisory-to-gate` |
| Consolidating `branchFid` and `ownChangedRun` in `.bkit/core/engine/commands/workflow/step-base.ts` onto the hardened `resolveActiveRun` | `Exempt` — `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts` satisfies all `#1015` journaling `Success Criteria`, `Acceptance Scenario` and `Derived Test Matrix` rows without refactoring `step-base.ts` callers | `docs/deferrals.jsonl` key `1018-subagent-commits-makes-challenge-low-bkit-core-engine-commands-workflow-step-base-ts-19` |
| Fixing `branchLines` in `.bkit/core/engine/checks/status-holes.ts` matching cross-step `Step N sub-step M` references (such as `Step 4 sub-step 2` in `bkit-build.md` Step 8) as local `sub-step M` | `Exempt` — `#1015` scopes `status-holes.ts` to Step 8 (`build-plan-verify` vs `build-group-gate`) and Step 10 false alarms; no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row requires changing `branchLines` cross-step parsing | Dedicated follow-up issue |
| Addressing non-Step-8 historical evidence-hole patterns observed on `915-min-push-ignores/status.jsonl` (0-test `build` Step 7 groups skipping `counters derive` / `tests red`, `build` Steps 13-14 `counters derive`, `build` Step 15 `prs probe`) | `Exempt` — `#1015` targets `resolveActiveRun` active-run scoping and Step 8 multi-step attribution while keeping completeness advisory for one clean release; no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row covers Steps 7, 13, 14 or 15 | Post-release completeness evaluation under `docs/deferrals.jsonl` key `384-promote-status-hole-detector-from-advisory-to-gate` and `#910` |
| Ending the false report for a takeover test round recorded after a pause (Step 7, challenge finding C1-1, was TASK 6) | `Exempt` — the owner's approvals for `status-holes.ts` name Steps 8, 9 and 10; left out by the manager of run #1147 | `docs/deferrals.jsonl` key `1015-completeness-takeover-round-step-7-false-holes` |
| Ending the false report for a holistic round cut off by a crash and run again (Step 10, challenge finding C1-3, was TASK 8) | `Exempt` — the owner's approval names two other false alarms at Step 10; left out by the manager of run #1147 | `docs/deferrals.jsonl` key `1015-completeness-holistic-round-cut-off-by-restart-false-holes` |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| End the Step 10 false alarms (nameless call, standalone `build-holistic-gate`) | Corpus inspection during `#1015` planning and at the build's plan review (`1360`, `1192`, `1155` holistic verify rows) | `.bkit/core/engine/checks/status-holes.ts` (call parsing and multi-writer step attribution) | Folded into TASK 3 (owner, 27 and 29 December) |
| Validate `feat/{FID}` branch suffix against a slug allowlist in `step-base.ts` (`branchFid`) | `docs/deferrals.jsonl` (`1018-subagent-commits-makes-challenge-low-bkit-core-engine-commands-workflow-step-base-ts-19`) | Branch-slug parsing pattern in `.bkit/core/engine/commands/lib.ts` and `.bkit/core/engine/commands/workflow/step-base.ts` | Keep deferred unless the owner asks to share the validated helper in `step-base.ts` |
| Reject path-traversal `--fid` values before `engineJournal` resolves a path | `docs/deferrals.jsonl` (`1035-ledger-commit-outbox-challenge-low-bkit-core-engine-commands-lib-ts-575`) | `.bkit/core/engine/commands/lib.ts` (`resolveActiveRun` `--fid` branch) | Keep deferred (`LOW` challenge deferral) unless the owner folds it into TASK 1 |
| Judge an unclosed run's completeness against the workflow version it started on rather than current workflow markdown | `docs/deferrals.jsonl` (`894-completeness-contract-version-gating`) | `.bkit/core/engine/checks/status-holes.ts` (`deriveContract`) | Keep deferred to its own cycle (owner, 27 December) |
| Move mechanical bookkeeping calls inside `bkit steps finish` | `#910 — Bookkeeping: the engine keeps what the orchestrator remembers` | `.bkit/core/engine/commands/workflow/` and `.bkit/core/workflows/bkit-build.md` | Keep in `#910`'s own cycle |

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. Branch-derived `{FID}` suffixes in `resolveActiveRun` are checked against a strict lowercase slug pattern (`^[a-z0-9]+(?:-[a-z0-9]+)*$`) before constructing any filesystem path under `docs/plans/`.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no packages added or removed; `package.json` and `pnpm-lock.yaml` remain in sync.
- [ ] **Dependency Versions:** checked with `node -v` (`v24.16.0`), `pnpm -v` (`10.34.9`) and `pnpm bkit:deps:outdated` (8 dev-only minor/major updates available: `@vitest/coverage-v8`, `vitest`, `lint-staged`, `oxlint`, `oxlint-tsgolint`, `prettier`, `@types/node`, `vite`; none blocks engine TypeScript or Vitest execution).
- [ ] **Existing-Solution Search (reuse over duplicate):** in-repo symbol/text searches (`resolveActiveRun`, `branchFid`, `ownChangedRun`, `workflowLockPath`, `contractUnits`, `sectionCalls`), `docs/capabilities.md` and Node/Git built-ins recorded in `Reuse Inventory`.
- [ ] **User Context:** confirmed read access to `.bkit/core/engine/commands/lib.ts`, `.bkit/core/engine/checks/status-holes.ts`, `.bkit/core/engine/commands/workflow/completeness.ts`, `.bkit/core/engine/commands/workflow/locks.ts`, `.bkit/core/engine/commands/workflow/step-base.ts`, `.bkit/core/workflows/bkit-build.md`, and the three stale `status.jsonl` logs; `Q1` recorded in `Open Questions & Assumptions`.
- [ ] **Project Context:** read `docs/decisions.jsonl` rows `1015-fix-resolve-active-run-keep-advisory-one-release`, `384-tier3-promotion` and `699-completeness-check-no-watermark`, active `docs/knowledge.jsonl` rows, and open `docs/deferrals.jsonl` / `docs/failures.jsonl` entries (`plan-related-issues.md` recorded `Search unavailable.`, so open-blocker verification relied on `plan-input-1.md`, `docs/deferrals.jsonl`, and `docs/failures.jsonl` — no open blocker among `#1012`, `#910`, `#938`, `#1082`, `#1080`, `#1094`).
- [ ] **Project Documents:** assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md` and supporting docs through `.agents/docs.md`; recorded in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** `None`.

### Conditional

- [ ] **Secrets & Env Vars:** not applicable — no secrets, tokens or environment variables added or read.
- [ ] **Schema State:** confirmed against `docs/data-schema.md` and `.bkit/jsonl.md` — `status.jsonl` event schema (`engine-call`, `workflow-failed`, `completeness`) is unchanged.
- [ ] **Architecture & UI:** confirmed against `docs/architecture.md` (`commands/lib.ts` and `checks/status-holes.ts` stay within CLI engine boundaries; `ledgers/journal.ts` keeps zero imports from `commands/**`); no UI.
- [ ] **Observability:** confirmed against `docs/observability.md` — `[bkit-status-holes]` prefix and advisory `completeness` status-row signals stay unchanged.
- [ ] **Deployments & Setup:** compiled `dist/` output is rebuilt via `pnpm build` in TASK 4 per `docs/technology.md` § Build & Output.
- [ ] **Notifications:** not applicable — no user alerts or toasts.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § File placement | covered | None. Changes stay inside `.bkit/core/engine/commands/lib.ts` and `.bkit/core/engine/checks/status-holes.ts`. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. Rebuild working-tree `dist/` via `pnpm build` in TASK 4 (`scripts/gate/bkit-check-dist.mjs` validates the staged or committed tree). |
| security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Input validation | covered | None. Validate the `feat/{FID}` branch suffix against a strict lowercase slug pattern before building any `docs/plans/` path. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Tiers this project has, § Tier-3 fail-open advisory channel (lines 856-870), `commands/lib.test.ts` row (line 952) | covered | Update `docs/testing.md` lines 858, 870 and 952 in TASK 4 to reflect branch/lock/diff active-run resolution and Step 8 per-writer attribution. |
| capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` § Register, § Import-time side effects | covered | No new capability marker or module-scope side effect is added; refresh `docs/capabilities.md` in TASK 4 if top-level helpers in `lib.ts` or `status-holes.ts` change symbol counts checked by `pnpm bkit:graph:check`. |
| data-schema | `docs/data-schema.md` | yes | `docs/data-schema.md` § Checkout records, `.bkit/jsonl.md` § Read Idiom | covered | None. Existing `status.jsonl` row shapes (`engine-call`, `workflow-failed`, `completeness`) are reused unchanged. |
| observability | `docs/observability.md` | yes | `docs/observability.md` § Signals, § Alerts, § Log Format, § `[bkit-telemetry]` prefix (line 126), § `[bkit-status-holes]` prefix | covered | Update `docs/observability.md` line 126 in TASK 4 to note branch/lock active-run scoping for `--file`-less journaled calls. |
| design | `docs/design.md` | no — CLI engine and status-log check with no UI surface | `none` | none | None. Not applicable. |
| deployments | `docs/deployments.md` | no — no CI workflow, release or deployment change | `none` | none | None. Not applicable. |
| setup | `docs/setup.md` | no — no local prerequisite or developer setup change | `none` | none | None. Not applicable. |
| noise | `docs/noise.md` | no — no log-level mute, alert threshold or signal downgrade | `none` | none | None. Not applicable. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit owns no database (`docs/data-schema.md` § Overview). This feature reads and appends checkout-persisted NDJSON workflow logs (`docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`) and reads gitignored main-checkout workflow locks (`docs/plans/{YYYYMM}/logs/{FID}/.lock`), keeping every existing record schema unchanged.

### Data Schema Usage

- **Input (Read):** `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`type`, `workflow`, `step`, `status`, `group`, `attempt`, `noun`, `verb`, `at`) and `docs/plans/{YYYYMM}/logs/{FID}/.lock` (`at`, `workflow`, `fid`, `token`)
- **Output (Write):** `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`engine-call` rows appended by `engineJournal`, and one terminal `workflow-failed` row appended to each of `803-close-codex-opencode`, `887-review-doc-starters`, and `895-one-question-format`)

### Data Schema Changes

None

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Branch, lock and checkout-diff scoped active-run lookup for command journaling | `.bkit/core/engine/commands/lib.ts` | `git grep -n "resolveActiveRun\|branchFid\|ownChangedRun\|workflowLockPath" .bkit/core/engine/`, read `docs/capabilities.md`, `commands/workflow/step-base.ts` and `commands/workflow/locks.ts` | `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts` (owns journal active-run lookup; lacks branch/lock/diff narrowing before full scan); `stepRun` in `step-base.ts` and `workflowLockPath` in `locks.ts` (in `commands/workflow/`, which `lib.ts` never imports per `lib.ts:547`) | EXTEND | Extend `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts` using `lib.ts`'s own `git`, `mainCheckoutRoot`, `fs` and `ledgers/status.ts` helpers so `lib.ts` keeps zero `commands/**` imports |
| Per-writer call ownership and group-scoped `status route` satisfaction in Step 8 completeness checks | `.bkit/core/engine/checks/status-holes.ts` | `git grep -n "contractUnits\|sectionCalls\|readCompleteness" .bkit/core/engine/`, read `docs/capabilities.md`, `checks/status-holes.ts` and `commands/workflow/completeness.ts` | `sectionCalls`, `contractUnits` and `check` in `.bkit/core/engine/checks/status-holes.ts` — already derive workflow contracts and visit boundaries, missing per-writer call partitioning in multi-write Step 8 and same-group `GROUP_BASE` carry-forward | EXTEND | Extend `sectionCalls`, `contractUnits` and `check` in `.bkit/core/engine/checks/status-holes.ts` so `bkit completeness check`, workflow close and the CI sweep all share one fix |

## Architecture & Component Changes

All implementation changes stay inside the CLI engine layer (`.bkit/core/engine/commands/lib.ts` and `.bkit/core/engine/checks/status-holes.ts`), compiled `dist/` output, unit test suites, the three historical `status.jsonl` logs, and `docs/testing.md`, `docs/observability.md` and `docs/capabilities.md`.

**Ledger rows:** `1015-per-writer-step-attribution-and-branch-lock-resolution`, `384-promote-status-hole-detector-from-advisory-to-gate`, `1018-subagent-commits-makes-challenge-low-bkit-core-engine-commands-workflow-step-base-ts-19`

### Database Migrations

None

### CLI Engine — Active Run Resolution & Historical Log Hygiene

Scopes `resolveActiveRun` to the current checkout's own active feature run before scanning unrelated historical logs, and closes the three abandoned November 2026 `IN_PROGRESS` build logs.

#### [MODIFY] `.bkit/core/engine/commands/lib.ts`

- **Existence Check:** `.bkit/core/engine/commands/lib.ts` exists.
- In `resolveActiveRun`, keep `--file` (`status.jsonl`) and explicit `--fid` handling first (returning `found.length === 1 ? found[0] : undefined` directly after the `opts.fid !== undefined` month-bucket scan so explicit `--fid` calls never enter unflagged tiers), then resolve unflagged calls in order before the unrestricted checkout scan:
  1. **`feat/*` branch (`git symbolic-ref --quiet --short HEAD`):** enter whenever the symbolic ref starts with `feat/` (supporting unborn branches and yielding `null` on detached HEAD); if the suffix after `feat/` fails `^[a-z0-9]+(?:-[a-z0-9]+)*$`, return `undefined` immediately without building any path or falling back; otherwise scan only `docs/plans/*/logs/{fid}/status.jsonl` under `top` and return `{ workflow, file, bookRoot: top }` when `{fid}` has a single `IN_PROGRESS` run, or `undefined` when `{fid}` has none (never falling back to another feature's log).
  2. **Single live workflow `.lock`:** inspect `docs/plans/{month}/logs/{fid}/.lock` under `mainCheckoutRoot(opts.cwd)` (non-throwing), keeping locks whose parsed holder matches `{ workflow, fid }`, whose activity timestamp (the newer of `holder.at` and the run's latest `step-done` or `workflow-started` timestamp) is within the `1800`-second idle window (`WORKFLOW_LOCK_IDLE_S` without importing `commands/workflow/locks.ts`), and whose `docs/plans/{month}/logs/{fid}/status.jsonl` in `top` folds to `IN_PROGRESS`; return `{ workflow, file, bookRoot: top }` (always `bookRoot: top`, never the main checkout root) when exactly one matches, ignore expired `>1800`s locks, and return `undefined` when two or more active locks match in `top`.
  3. **Single checkout-changed `IN_PROGRESS` log:** inspect `docs/plans/*/logs/*/status.jsonl` changed since merge-base with `dev` / `origin/dev` / `main` / `origin/main` or dirty/untracked in `top`; return `{ workflow, file, bookRoot: top }` when exactly one changed log folds to `IN_PROGRESS`, or `undefined` when two or more changed logs fold to `IN_PROGRESS`.
  4. **Checkout-wide single-`IN_PROGRESS` fallback:** preserve the existing capped scan (`found.length === 1 ? found[0] : undefined`) for lockless, branchless single-run fixtures.

#### [MODIFY] `docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`

- **Existence Check:** `docs/plans/202611/logs/803-close-codex-opencode/status.jsonl` exists.
- Append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` line at EOF with a UTC ISO-8601 `at` strictly newer than the file's final row (`2026-12-29T12:51:18Z`) without modifying any prior line.

#### [MODIFY] `docs/plans/202611/logs/887-review-doc-starters/status.jsonl`

- **Existence Check:** `docs/plans/202611/logs/887-review-doc-starters/status.jsonl` exists.
- Append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` line at EOF with a UTC ISO-8601 `at` strictly newer than the file's final row (`2026-12-29T12:51:18Z`) without modifying any prior line.

#### [MODIFY] `docs/plans/202611/logs/895-one-question-format/status.jsonl`

- **Existence Check:** `docs/plans/202611/logs/895-one-question-format/status.jsonl` exists.
- Append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` line at EOF with a UTC ISO-8601 `at` strictly newer than the file's final row (`2026-12-29T12:51:19Z`) without modifying any prior line.

#### [MODIFY] `.bkit/core/engine/commands/lib.test.ts`

- **Existence Check:** `.bkit/core/engine/commands/lib.test.ts` exists.
- Add unit tests for `feat/{FID}` scoping alongside stale `IN_PROGRESS` logs, non-fallback when `feat/{FID}`'s own run is finished, malformed `feat/1-x/nested` rejection alongside a valid unrelated `IN_PROGRESS` log, active main-checkout `.lock` selection in a linked worktree (`bookRoot` equal to the worktree, base-committed `status.jsonl` files, expired `>1800`s lock ignored, two active locks returning `undefined`), single checkout-changed `IN_PROGRESS` selection on an unlocked non-`feat/*` branch, and end-to-end `runCommand` journaling of `--file`-less commands (`BKIT_ENGINE_JOURNAL="on"`).

### CLI Engine — Completeness Step 8 and Step 10 Attribution

Reads a `"{BKIT}"` flag value as an argument instead of a call, partitions the call requirements of Step 8 between `build-plan-verify` and `build-group-gate` and those of Step 10 between `build-plan-verify-holistic` and `build-holistic-gate`, and carries group-scoped `GROUP_BASE` resolution across repeat verify rounds of the same group while keeping completeness fail-open.

#### [MODIFY] `.bkit/core/engine/checks/status-holes.ts`

- **Existence Check:** `.bkit/core/engine/checks/status-holes.ts` exists.
- Extend `RequiredCall` / `Unit` with optional per-writer metadata only (preserving existing exported fields and JSON shapes), derived strictly from step sections with a single unconditional primary writer and a post-finish (`position: "post"`) secondary `steps finish` / `steps done` writer below `lastFinish` inside route-targeted numbered sub-steps (`build` Step 8 sub-steps 7-8 and Step 10 sub-steps 4-5; Step 7/9 shared-row attribution and `replay("build", false)` stay untouched):
  - Calls up to the primary writer's `steps finish` plus calls following it before the route-targeted gate sub-steps bind to the primary writer (`build-plan-verify` or `build-plan-verify-holistic`), keeping each call's `branchLines` flag.
  - Calls in the secondary writer's route-targeted sub-steps ending at its `steps finish` bind to the secondary writer (`build-group-gate` or `build-holistic-gate`): unconditional sub-step calls (`tests run`, `steps finish`) become required whenever that row is present in `v.rows`, while a fence immediately preceded by an `**If** \`...\` is not held →` cache-miss guard (`status route` in Step 8 sub-step 7) stays optional.
  - Trailing calls (`loops next`) stay post calls of the visit with their present `branchLines` flag: optional in Step 8, required in Step 10.
- In `requiredCalls` and `inlineArms`, skip a `"{BKIT}"` that is the value of a flag (`--bkit="{BKIT}"`), so `loops next … --bkit="{BKIT}"` is one call and no call has an empty noun. This covers Steps 8, 9 and 10.
- Keep `build-group-gate`'s calls out of `freshSlots(v)` `slots.plain` when `build-group-gate` is absent from `v.rows` (so a `build-plan-verify`-only visit never steals Step 9's `tests run` or `steps finish`), and partition `owned` calls by writer call ownership within a combined multi-writer visit (never naive row-index partitioning): between-row calls after `build-plan-verify` matching the primary writer's `post` calls (`tests plan-check`) bind to `build-plan-verify`, while secondary-writer calls (`status route`, `tests run`, `steps finish`) bind to `build-group-gate`, so one writer segment's `status route` or `steps finish` cannot mask a missing call on the other.
- In `check`, evaluate each visit's missing calls per writer key recorded in `v.rows`, so:
  - A gate-only visit after `build-decision` **Gate rerun** or a restarted run requires the gate's own calls (`tests run`, `steps finish`, plus `loops next` in Step 10), does not demand the verify step's calls, and reports missing calls under the gate's step key.
  - A gate-only visit with no `build-decision` or `build-start-workflow` row since the last row of its verify step, or with a `build-group-start` row after it, still demands the verify step's calls. So does one with a `build-plan-tasks`, `build-plan-gaps-remediate` or `build-plan-gaps-remediate-holistic` row after the last verify row, unless a `build-decision` row follows that change. A restart alone does not clear it.
  - A combined `build-plan-verify` + `build-group-gate` visit evaluates each present writer key independently and emits one `evidenceHoles` entry per writer with missing calls (`context diff` → `build-plan-verify`, `tests run` → `build-group-gate`).
- Track group-scoped `status route` satisfaction across `build-plan-verify` visits within a run keyed only on numeric `typeof group === "number"` (never `undefined`), resetting on any `build-group-start` row for that `group` before `beforeJournal` / `!writerInWindow` early `continue` checks: once a `build-plan-verify` visit for `group = G` journals `status route`, repeat `build-plan-verify` visits for `group = G` treat `status route` as satisfied, while a different group (`group = H`) or a restarted `group = G` after a fresh `build-group-start` still requires `status route`.
- Keep `bkit completeness check` and `check` advisory (`EXIT.OK` / `0` on both `CLEAN` and `HOLEY` runs).

#### [MODIFY] `.bkit/core/engine/checks/status-holes.test.ts`

- **Existence Check:** `.bkit/core/engine/checks/status-holes.test.ts` exists.
- Update `replay()` so `withBranches === false` omits branch-only secondary writer rows (`build-group-gate`) while `withBranches === true` keeps emitting both the branch calls and `build-group-gate`, preserving every existing test that replays without branches.
- Add unit tests for standalone `build-group-gate` reruns (`CLEAN` with `tests run`, `HOLEY` without `tests run`), combined `build-plan-verify` + `build-group-gate` visits omitting both `context diff` and `tests run` (two per-writer holes), same-group repeat `build-plan-verify` rounds reusing `GROUP_BASE` vs new-group or post-`build-group-start` rounds requiring `status route`, full and gate-only Step 10 visits with and without a skipped call, a gate-only visit with no pause before it, a Step 9 repair round, and terminal `FAILED` status of the November 2026 build runs in the three closed `status.jsonl` logs.

#### [MODIFY] `.bkit/core/engine/commands/workflow/completeness.test.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/completeness.test.ts` exists.
- Add a unit test verifying `bkit completeness check` emits `CLEAN` (`holey: false`, `code: 0`) on a complete build run containing a standalone `build-group-gate` rerun after `build-decision`, and emits `HOLEY` (`holey: true`, `code: 0`) when a required call is omitted.

#### [MODIFY] `dist/commands/lib.js` and `dist/checks/status-holes.js`

- **Existence Check:** `dist/commands/lib.js` and `dist/checks/status-holes.js` exist.
- Regenerated by `pnpm build` from `.bkit/core/engine/commands/lib.ts` and `.bkit/core/engine/checks/status-holes.ts`.

### Cron Jobs & Scheduled Tasks

None

## Supersession Inventory

None

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/testing.md` | Update § Tier-3 fail-open advisory channel for per-writer Step 8 and Step 10 call attribution and same-group `GROUP_BASE` carry-forward, and update the `commands/lib.test.ts` row for `feat/{FID}`, `.lock` and checkout-diff active-run scoping. |
| `docs/observability.md` | Update § `[bkit-telemetry]` prefix (line 126) to note that `resolveActiveRun` scopes `--file`-less dispatch journaling by `feat/{FID}` branch, active workflow lock and checkout diff before scanning checkout logs. |
| `docs/capabilities.md` | Refresh symbol counts via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` if TASK 1 or TASK 3 adds top-level helpers in `lib.ts` or `status-holes.ts` so `pnpm bkit:graph:check` stays green. |

## Rollback Strategy

Code-only — `git revert` sufficient.

## Agent Execution Runbook

**Implementation Tasks:**

<!-- bkit:group 1 start -->

### TASK GROUP 1: Active-Run Scoping, Historical Log Hygiene and Step 8 Attribution

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Scope `resolveActiveRun` by `feat/{FID}` branch, active workflow lock and checkout diff before the full scan
  - **UPDATE:** `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts`: return immediately after `--file` (`status.jsonl`) and explicit `--fid` handling, then resolve unflagged calls first on any `feat/*` branch read via `git symbolic-ref --quiet --short HEAD` (returning `undefined` immediately without falling back when the suffix fails `^[a-z0-9]+(?:-[a-z0-9]+)*$` or when `{FID}` has no `IN_PROGRESS` run across `docs/plans/*/logs/{FID}/status.jsonl` under `top`), second from a single active `.lock` under `mainCheckoutRoot(opts.cwd)` (`holder.workflow === workflow`, `holder.fid === fid`, newer of `holder.at` and latest `step-done` / `workflow-started` within `1800`s) whose `status.jsonl` in `top` folds to `IN_PROGRESS` with `bookRoot: top` (ignoring expired `>1800`s locks and returning `undefined` when multiple active locks match), third from a single `IN_PROGRESS` `status.jsonl` changed since trunk merge-base or dirty/untracked in `top` (returning `undefined` when multiple changed logs are `IN_PROGRESS`), and finally from the single-`IN_PROGRESS` checkout scan
  - **UPDATE:** `.bkit/core/engine/commands/lib.test.ts`: add unit tests covering `feat/{FID}` scoping alongside stale logs, non-fallback on `feat/{FID}` when its own run is closed, malformed `feat/1-x/nested` rejection seeded with both `logs/1-x/nested/status.jsonl` and a valid unrelated `IN_PROGRESS` log, linked-worktree `.lock` selection on an adopted non-`feat/*` branch (all candidate `status.jsonl` files committed on the base branch, `.lock` in main checkout, `bookRoot` equal to the worktree, expired `>1800`s lock ignored, two active locks returning `undefined`), single checkout-changed `IN_PROGRESS` selection on an unlocked non-`feat/*` branch, and `runCommand` dispatch journaling of `--file`-less commands with `vi.stubEnv("BKIT_ENGINE_JOURNAL", "on")`
  - **READ:** `mainCheckoutRoot` in `.bkit/core/engine/commands/lib.ts`: non-throwing main-checkout root helper from linked worktrees
  - **READ:** `workflowLockPath` in `.bkit/core/engine/commands/workflow/locks.ts`: main-checkout `.lock` layout and 30-minute idle semantics (reimplemented with `lib.ts` primitives so `lib.ts` imports no `commands/**` module)
  - **READ:** `stepRun` in `.bkit/core/engine/commands/workflow/step-base.ts`: `feat/{FID}` and checkout-changed `status.jsonl` precedence
  - **READ:** `docs/architecture.md`: CLI engine and journal dependency boundaries
  - **READ:** `docs/security.md`: branch and identifier input validation before path construction
  - **READ:** `docs/testing.md`: unit-tier temporary Git checkout and linked-worktree conventions
  - **DONE WHEN:** `resolveActiveRun` and `runCommand` pass all existing and new cases in `.bkit/core/engine/commands/lib.test.ts`, journaling `--file`-less commands into the active `feat/{FID}`, single actively locked (`bookRoot: top`), or single checkout-changed `IN_PROGRESS` run even when stale `IN_PROGRESS` logs exist, and returning `undefined` on `feat/*` when the suffix is invalid or `{FID}` has no `IN_PROGRESS` run, or when multiple active locks or multiple checkout-changed `IN_PROGRESS` logs collide on a non-`feat/*` branch
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `selects the feat/FID branch run when stale IN_PROGRESS logs exist for other features` fails on `resolveActiveRun` scanning all four `IN_PROGRESS` files and returning `undefined`
    - `.bkit/core/engine/commands/lib.test.ts` `returns undefined on feat/FID when its own run is finished even if another feature log is IN_PROGRESS` fails on `resolveActiveRun` falling back to the checkout scan and returning the other feature's `IN_PROGRESS` run
    - `.bkit/core/engine/commands/lib.test.ts` `returns undefined on a malformed feat/ branch suffix without falling back to another feature IN_PROGRESS log` fails on `resolveActiveRun` ignoring `feat/1-x/nested` and returning the unrelated valid feature's `IN_PROGRESS` run
    - `.bkit/core/engine/commands/lib.test.ts` `selects the single actively locked IN_PROGRESS run in a linked worktree on a non-feat branch and returns undefined when two active locks match` fails on `resolveActiveRun` ignoring main-checkout `.lock` files on base-committed logs and returning `undefined`
    - `.bkit/core/engine/commands/lib.test.ts` `selects the single checkout-changed IN_PROGRESS run on an unlocked non-feat branch alongside stale committed IN_PROGRESS logs` fails on `resolveActiveRun` scanning both the changed and stale committed `IN_PROGRESS` logs together and returning `undefined`
    - `.bkit/core/engine/commands/lib.test.ts` `journals a --file-less command into the active feat/FID run when three stale IN_PROGRESS logs exist` fails on `engineJournal` writing no `engine-call` row to the active run's `status.jsonl`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Close the three abandoned November 2026 `IN_PROGRESS` build logs on `dev`
  - **UPDATE:** `docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`: append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` row at EOF with a UTC ISO-8601 `at` newer than `2026-12-29T12:51:18Z` without editing earlier lines
  - **UPDATE:** `docs/plans/202611/logs/887-review-doc-starters/status.jsonl`: append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` row at EOF with a UTC ISO-8601 `at` newer than `2026-12-29T12:51:18Z` without editing earlier lines
  - **UPDATE:** `docs/plans/202611/logs/895-one-question-format/status.jsonl`: append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` row at EOF with a UTC ISO-8601 `at` newer than `2026-12-29T12:51:19Z` without editing earlier lines
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: add a test asserting that the November 2026 build run in each of the three logs folds to `FAILED` rather than `IN_PROGRESS`
  - **READ:** `docs/data-schema.md`: append-only `status.jsonl` record rules
  - **READ:** `docs/testing.md`: status-log unit test conventions
  - **DONE WHEN:** `git diff` on each of the three `docs/plans/202611/logs/{803-close-codex-opencode,887-review-doc-starters,895-one-question-format}/status.jsonl` files shows only one appended `workflow-failed` line with `at` strictly newer than the prior final row, and `.bkit/core/engine/checks/status-holes.test.ts` passes confirming each November 2026 build run folds to `FAILED` (not `IN_PROGRESS`)
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/status-holes.test.ts` `historical logs 803, 887 and 895 fold their November 2026 build runs to FAILED rather than IN_PROGRESS` fails on the November 2026 build run in each of the three files still folding to `IN_PROGRESS`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Partition Step 8 call attribution between `build-plan-verify` and `build-group-gate`, reuse group-scoped `GROUP_BASE`, and end Step 10's false alarms, in `status-holes.ts`
  - **UPDATE:** `requiredCalls` in `.bkit/core/engine/checks/status-holes.ts`: here and in `inlineArms`, skip a `"{BKIT}"` that is the value of a flag (`--bkit="{BKIT}"`), so `loops next` in Steps 8, 9 and 10 adds no call with an empty noun
  - **UPDATE:** `sectionCalls` in `.bkit/core/engine/checks/status-holes.ts`: in step sections with a single unconditional primary writer and a post-finish (`position: "post"`) secondary `steps finish` / `steps done` writer below `lastFinish` inside route-targeted numbered sub-steps (`build` Step 8 sub-steps 7-8 and Step 10 sub-steps 4-5), tag each call with its writer key (`build-plan-verify` vs `build-group-gate`, `build-plan-verify-holistic` vs `build-holistic-gate`), marking unconditional calls inside the secondary writer's sub-steps (`tests run`, `steps finish`) as required when that writer is present while keeping `**If** \`...\` is not held →` cache-miss guard fences (`status route`) optional and leaving the trailing `loops next` a call of the whole visit
  - **UPDATE:** `contractUnits` in `.bkit/core/engine/checks/status-holes.ts`: preserve optional per-writer call metadata on `Unit` only for single-primary-writer + post-finish secondary-writer sections, leaving Step 7/9 shared-row handling and `replay("build", false)` untouched
  - **UPDATE:** `check` in `.bkit/core/engine/checks/status-holes.ts`: keep unrecorded secondary-writer calls out of `freshSlots` `slots.plain`, partition `owned` calls by writer call ownership within combined visits (never naive row-index partitioning: between-row calls matching `build-plan-verify`'s `post` call `tests plan-check` bind to `build-plan-verify`, while `status route` / `tests run` / `steps finish` bind to `build-group-gate`), evaluate missing calls per writer key present in `v.rows`, drop the verify step's calls from a gate-only visit only when a `build-decision` or `build-start-workflow` row follows the last row of that verify step with no `build-group-start` row after it (TASKS 5 and 7 narrow this: a code or fix row after the last verify row makes the calls owed again unless a `build-decision` row follows it), and track group-scoped `status route` satisfaction keyed on numeric `typeof group === "number"` (reset on `build-group-start` before early `continue` checks), keeping advisory exit `0`
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: update `replay()` so `withBranches === false` omits branch-only secondary writer rows (`build-group-gate`) while `withBranches === true` emits both the branch calls and `build-group-gate`, and add unit tests for standalone `build-group-gate` reruns (`CLEAN` and missing `tests run`), combined Step 8 visits omitting both `context diff` and `tests run` (two per-writer holes), repeat same-group vs new-group / post-`build-group-start` `build-plan-verify` `status route` checks, full and gate-only Step 10 visits with and without a skipped call, a gate-only visit with no pause before it, and a Step 9 repair round
  - **UPDATE:** `.bkit/core/engine/commands/workflow/completeness.test.ts`: add a unit test verifying `bkit completeness check` emits `CLEAN` (`holey: false`, exit `0`) on a complete build run containing a standalone `build-group-gate` rerun after `build-decision`, and still exits `0` when `holey: true`
  - **READ:** `.bkit/core/engine/commands/workflow/completeness.ts`: CLI wrapper and fail-open `EXIT.OK` contract
  - **READ:** `.bkit/core/workflows/bkit-build.md`: Step 8 (`Plan Verify`) and **Gate rerun** routing into `build-group-gate`
  - **READ:** `docs/testing.md`: Tier-3 fail-open advisory contract
  - **READ:** `docs/observability.md`: `[bkit-status-holes]` report lines and advisory posture
  - **DONE WHEN:** `.bkit/core/engine/checks/status-holes.test.ts` (including every existing case that replays without branches and the Step 7/9/10 regression tests) and `.bkit/core/engine/commands/workflow/completeness.test.ts` pass, standalone `build-group-gate` visits are `CLEAN` with `tests run` and `HOLEY` without it, combined Step 8 visits report distinct per-writer holes on `build-plan-verify` (`context diff`) and `build-group-gate` (`tests run`), repeat same-group `build-plan-verify` rounds reuse `GROUP_BASE` while new groups or fresh `build-group-start` rows require `status route`, a complete Step 10 visit and a gate-only one after `build-decision` report no hole while a skipped `tests run` or `loops next` in either is reported, a gate-only visit with no pause or restart before it still reports the verify step's calls, a Step 9 repair round reports a skipped `counters progress` and no call with an empty noun, and `bkit completeness check` exits `0`
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports CLEAN on a standalone build-group-gate visit after build-decision without demanding build-plan-verify calls` fails on `check` flagging `build-group-gate` for missing `build-plan-verify` segment calls (such as `counters derive`, `status route` or `context diff`)
    - `.bkit/core/engine/checks/status-holes.test.ts` `flags build-group-gate for missing tests run when a standalone build-group-gate visit skips the gate command` fails on `tests run` being treated as an optional branch call rather than required when `build-group-gate` is written
    - `.bkit/core/engine/checks/status-holes.test.ts` `flags build-plan-verify for missing context diff and build-group-gate for missing tests run on a combined Step 8 visit` fails on `check` omitting the `build-group-gate` hole for `tests run` when both Step 8 rows appear in one visit
    - `.bkit/core/engine/checks/status-holes.test.ts` `accepts a repeat build-plan-verify round of the same group once round 1 resolved GROUP_BASE while requiring status route on a new group or fresh build-group-start` fails on `check` reporting a `status route` evidence hole on round 2 of group 1
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports no hole on a complete holistic visit and names only the skipped call when tests run or loops next is missing` fails on `check` flagging `build-plan-verify-holistic` for a call with an empty noun
    - `.bkit/core/engine/checks/status-holes.test.ts` `accepts a standalone build-holistic-gate visit after build-decision and flags it when tests run or loops next is missing` fails on `check` flagging `build-holistic-gate` for missing `counters derive` and `context diff`
    - `.bkit/core/engine/checks/status-holes.test.ts` `still demands the verify calls on a gate-only visit with no build-decision before it` fails on `check` flagging the same visit after a `build-decision` row, where the verify calls are not owed
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports no nameless call on a Step 9 repair round and still flags a skipped counters progress` fails on `check` flagging the complete repair round for a call with an empty noun
    - `.bkit/core/engine/commands/workflow/completeness.test.ts` `emits CLEAN on a complete build run with a standalone build-group-gate rerun and exits 0 when holey` fails on `verdicts[0].verdict` being `HOLEY` instead of `CLEAN` for the complete build run

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Update project documentation, sync capability register if needed, and rebuild compiled `dist/` output
  - **UPDATE:** `docs/testing.md`: update § Tier-3 fail-open advisory channel and the `commands/lib.test.ts` row to describe per-writer Step 8 and Step 10 attribution, same-group `GROUP_BASE` carry-forward, and branch/lock/diff active-run resolution
  - **UPDATE:** `docs/observability.md`: update § `[bkit-telemetry]` prefix (line 126) to state that `resolveActiveRun` scopes `--file`-less command journaling by `feat/{FID}` branch, live workflow lock and checkout diff before scanning checkout logs
  - **UPDATE:** `docs/capabilities.md`: refresh symbol counts with `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` if TASK 1 or TASK 3 changed top-level symbol counts in `lib.ts` or `status-holes.ts`
  - **UPDATE:** `dist/commands/lib.js`: recompile from `.bkit/core/engine/commands/lib.ts` with `pnpm build`
  - **UPDATE:** `dist/checks/status-holes.js`: recompile from `.bkit/core/engine/checks/status-holes.ts` with `pnpm build`
  - **READ:** `scripts/gate/bkit-check-dist.mjs`: staged-index / `--ref` `dist/` verification semantics vs working-tree `pnpm build`
  - **READ:** `docs/technology.md`: `dist/` freshness and formatting rules
  - **READ:** `docs/architecture.md`: `dist/` output placement
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `docs/testing.md`, `docs/observability.md` and `docs/capabilities.md` match the implementation, `pnpm build` updates working-tree `dist/commands/lib.js` and `dist/checks/status-holes.js` cleanly (`pnpm bkit:check:dist` passes once staged/committed), and `pnpm bkit:graph:check`, `pnpm format:check`, `pnpm format:tables:check` and `pnpm bkit:lint:prose` all exit `0`
  - **TEST FIRST:** n/a — documentation updates, capability-register sync and compiled `dist/` output checked by Static tier drift, graph, formatting and prose checks

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Verify Round Owed Again After a Code or Fix Step

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Demand the verify step's calls on a gate-only visit when a code or fix step ran after the last pause or restart (manager's landing review of `1a437ce87..3450273f7`, answered `Fix now` by the manager of run #1147: https://github.com/cbartens/bkit/issues/1015#issuecomment-8204780347)
  - **UPDATE:** `check` in `.bkit/core/engine/checks/status-holes.ts`: a visit that wrote only the gate's row (`build-group-gate` or `build-holistic-gate`) after a pause or restart (`build-decision` or `build-start-workflow` row) owes no verify calls, unless a `build-plan-tasks`, `build-plan-gaps-remediate` or `build-plan-gaps-remediate-holistic` row follows the last pause or restart; then the verify calls are owed again (TASK 7 narrows this: a restart alone does not clear a change)
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: add the four `TEST FIRST` tests, and two regression guards beside them that already pass before the code change and must keep passing: `reports no hole on a gate rerun when the fix step ran before the pause` (fix, pause, gate) and `reports no hole on a gate rerun when only a takeover test was recorded after the pause` (pause, `build-plan-tests` alone, gate). Derive every contract from the real `bkit-build.md`, as the neighbouring tests do
  - **UPDATE:** `docs/testing.md`: correct the sentence of § Tier-3 fail-open advisory channel that says when a visit with only the gate's row owes no verify-step calls
  - **UPDATE:** `dist/checks/status-holes.js`: recompile from `.bkit/core/engine/checks/status-holes.ts` with `pnpm build`
  - **DEPENDS ON:** 3, 4
  - **DONE WHEN:** the four planned tests and the two regression guards pass, each of the four orders reports exactly the required calls of the verify step it skipped (`counters derive`, `context diff` and `steps finish`, in Step 8 and in Step 10), no existing test loses an assertion, the checker reports the same holes as before this task on every build run recorded in this repository's `status.jsonl` files, `docs/testing.md` states the corrected rule, and `pnpm build` leaves `dist/` in step with the source
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a group gate rerun when a fix step ran after the pause` fails on `check` reporting nothing for the skipped verify round
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a group gate rerun when a fix step ran after a restart` fails on `check` reporting nothing for the skipped verify round
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a group gate rerun when a code step ran after the pause` fails on `check` reporting nothing for the skipped verify round
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a holistic gate rerun when a fix step ran after the pause` fails on `check` answering `CLEAN` for the skipped holistic verify round

<!-- bkit:task 5 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 7 start -->

- [x] **TASK 7:** A fix step changes code, the session dies, the restarted run goes straight to the gate, and the skipped verify round is reported `CLEAN`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/status-holes.ts:930` · **Round:** 1
  - **DONE WHEN:** a code or fix row after the last verify row makes the verify calls owed again unless a `build-decision` row follows it, so a restart alone never clears it; these orders stay free of holes: fix, pause, gate; fix, restart, pause, gate; fix, pause, restart, gate; verify, restart, gate; and `docs/testing.md` § Tier-3 fail-open advisory channel states the corrected rule
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a group gate rerun when the run restarted after a fix step` fails on `check` reporting nothing for the skipped verify round
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a holistic gate rerun when the run restarted after a fix step` fails on `check` answering `CLEAN` for the skipped holistic verify round

<!-- bkit:task 7 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** A developer's local `dev` is behind `origin/dev`, an unfinished log landed in between, and a run on an adopted `claude/*` branch loses every `bkit` call made without `--file`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:643` · **Round:** 1
  - **DONE WHEN:** `changedLogs` measures from the merge base nearest `HEAD` among the trunk branches that exist, so a log that is already on `dev` or `origin/dev` never counts as changed by the checkout, and the existing changed-log test still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `selects the checkout-changed run when local dev is behind origin/dev and an unfinished log landed in between` fails on `resolveActiveRun` returning `undefined`

<!-- bkit:task 9 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 2 findings

<!-- bkit:task 10 start -->

- [x] **TASK 10:** A developer's local `dev` holds an unpushed commit, build Step 3 merges `origin/dev` with an unfinished log into the adopted `claude/*` branch, and the run still loses its `bkit` calls made without `--file`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:643` · **Round:** 2
  - **DONE WHEN:** a log counts as changed by the checkout only when it differs from the merge base with every trunk branch that exists (or is untracked), so a log that landed on `dev` or on `origin/dev` alone never counts, also when both are merged into the branch, and the two existing changed-log tests still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `selects the checkout-changed run when dev and origin/dev have diverged and both are in the branch` fails on `resolveActiveRun` returning `undefined`

<!-- bkit:task 10 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 3 findings

<!-- bkit:task 11 start -->

- [x] **TASK 11:** A ship has merged and synced local `dev` but is still open in its feature worktree, a second session starts a workflow in the main checkout, and that session's `bkit` calls are written into the ship's log on `dev`, which then blocks the fast-forward of local `dev`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:630` · **Round:** 3
  - **DONE WHEN:** a live workflow lock selects a run only in the checkout that runs it: when another worktree of the repository has `feat/{FID}` checked out, the lock route skips that run everywhere else, so with a second unfinished log `resolveActiveRun` returns `undefined` in the main checkout and no row is written there. A run that works in the main checkout itself, and a run in a linked worktree on an adopted branch, are still found by their lock, and the existing lock test still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `returns undefined in the main checkout on dev when the locked run lives in its own feat/FID worktree` fails on `resolveActiveRun` returning the main checkout's copy of the locked run

<!-- bkit:task 11 end -->
<!-- bkit:group 5 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `node dist/cli.js check` exit `0`.
- [ ] **Test Synchronization:** `replay()` in `.bkit/core/engine/checks/status-holes.test.ts` omits branch-only secondary writer rows when `withBranches === false` so every existing case that replays without branches stays green alongside the existing `resolveActiveRun`, `status-holes` and `completeness` suites and the 16 new unit cases.
- [ ] **Build Configuration:** `tsconfig.json` excludes `*.test.ts` from `dist/`, and `pnpm bkit:check:dist` confirms staged/committed `dist/` matches `.bkit/core/engine/`.
- [ ] **Unit (`lib.test.ts`, `status-holes.test.ts`, `completeness.test.ts`):** `pnpm bkit:test:file .bkit/core/engine/commands/lib.test.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/commands/workflow/completeness.test.ts` passes across temporary Git repositories, linked worktrees and multi-step `status.jsonl` fixtures.
- [ ] **Status-Hole Corpus Sweep:** `pnpm bkit:audit:status` exits `0` and emits `[bkit-status-holes] sweep:`.
- [ ] **Run all tests:** `pnpm test:coverage:unit` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Copy `docs/plans/202611/logs/915-min-push-ignores/status.jsonl` to `tmp/915-status.jsonl` with its stored `"type":"completeness"` row stripped (`command grep -v '"type":"completeness"' docs/plans/202611/logs/915-min-push-ignores/status.jsonl > tmp/915-status.jsonl`), run `node dist/cli.js completeness check --file="tmp/915-status.jsonl" --workflow=build --json`, and confirm that `report.sourceSha` matches the stripped file (recomputed, not cached) and `report` no longer lists `build-group-gate#3` or `build-plan-verify#2` evidence holes while the CLI still exits `0`.
- [ ] **Step 2:** Inside a `feat/{FID}` worktree with an active run, run a `--file`-less `bkit` read command (such as `node dist/cli.js tasks open --plan="docs/plans/{YYYYMM}/{FID}-plan.md"`) and confirm one `engine-call` row is appended to that feature's own `status.jsonl`.
