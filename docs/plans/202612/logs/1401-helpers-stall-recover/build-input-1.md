## Session Prompt — this run's, newer than everything below

/bkit-build #1401 publish=false

## Issue description — oldest

### Narrative

A helper is an agent a workflow starts for one step. Six faults stop a helper before its work is done, or leave the run with no way on.

1. **No route when the model provider stops a helper (`HIGH`).** The build workflow's recovery rule covers a used-up turn limit and an unusable report. It does not cover a helper the provider's safeguards stop, so the run fails. #1272 changes the prompt that probably triggers this. This issue adds the route.
2. **The 20-minute timer stops helpers that are only slow.** Time spent waiting for the tests lock is credited back. Time spent waiting for a busy machine is not, and neither is a long test run of the helper's own.
3. **The code helper's prompt tells it to run a gate.** `bkit-build-plan-tasks` asks for `bkit tests changed --fallback=bkit:gate:static`. That repeats the group's gate and can hold the shared tests lock after the helper has handed back.
4. **The second plan reviewer can run out of turns twice.** It may take 100 turns and is resumed once. A second stop fails the run.
5. **On Antigravity, a helper's model is not checked before it starts.** When the model is no longer offered, the run stops.
6. **The plan check before a build prints the same diff many times.** `bkit tasks currency` prints a shared file's full diff under every task that names it, which can stall the helper that reads it.

### Success Criteria

- A helper the provider stops is started once more. A second stop ends the step with the provider's reason in the run's record.
- A helper that shows progress is not stopped by the timer, and time spent waiting for machine load is credited back like time spent waiting for the lock.
- The code helper runs only its tasks' own tests plus lint and types on changed files, and never hands back while its own run is still going.
- On Antigravity, a model that is not offered is noticed before the start, and the step uses the fallback the owner chose and records it.
- `bkit tasks currency` prints each changed file's diff once.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A helper shows no new log lines, changed files or running test for the whole timer | Stopped, as today |
| No fallback model is set for an Antigravity helper | The step stops and names the missing model, as today |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| Build, debug, design and plan carry the same route for a helper the provider stops | contract | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |
| `tests progress` credits machine-load waits as well as lock waits | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` |
| `tests progress` extends the timer for a helper with new log lines, changed files or a running test | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` |
| The Antigravity instructions check the model list before the start | unit | `.bkit/core/engine/render/hosts.test.ts` |
| A file named by three tasks has its diff printed once | unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Helpers that finish or stop cleanly
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Add one recovery route for a helper the provider stops
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`, `bkit-debug.md`, `bkit-design.md` and `bkit-plan.md`: extend **Interrupted review** or its equivalent, with the same words in each
  - **DONE WHEN:** a provider stop leads to one restart, then to a recorded reason
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every workflow routes a helper the provider stopped` fails on the missing route
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Let the timer follow progress and credit load waits
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: the `tests progress` answer
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md` and the `manage` prompts: use that answer instead of a flat 20 minutes
  - **DONE WHEN:** a helper on a busy machine keeps its working time
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `progress credits machine-load waits` fails on the missing credit
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `progress extends the timer while the helper is active` fails on a flat limit
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Keep gate runs out of the code helper and give the plan reviewer enough turns
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: replace step 10 with the tasks' own test files plus lint and types on changed files, and forbid handing back while a run is alive
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-review-2.md`: raise `maxTurns` from 100 to 200
  - **DONE WHEN:** the prompt no longer names `bkit:gate:static`
  - **TEST FIRST:** n/a — text only an agent reads
<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Check the helper's model on Antigravity before the start
  - **UPDATE:** `ANTIGRAVITY_SUBAGENT_PROTOCOL` in `.bkit/core/engine/render/hosts.ts`: compare the pinned model with `swarm(action="models")`, then use and record the owner's fallback
  - **DONE WHEN:** a withdrawn model no longer stops the run when a fallback is set
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `the Antigravity instructions check the model list first` fails on the missing check
<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Print each diff once in `bkit tasks currency`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tasks.ts`: one section per changed file, and tasks refer to it by path
  - **DONE WHEN:** the output grows with the number of files, not with files times tasks
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `currency prints a shared file's diff once` fails on the repeated diff
<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Open, for the owner:** which model may an Antigravity helper fall back to? bkit never switches models silently today, on purpose. The rest of this issue does not depend on the answer.

### Out of Scope

- The wording of the diagnosis prompt. #1272 changes it.
- Waking the manager when a worker stalls. #1355 covers it.

### How often

23 times in total up to 29 December 2026: the timer 10, the gate run 4, the plan reviewer 4, the provider stop 2, the Antigravity model 2, the repeated diff 1. Priority follows that count.

### How it was found

The December 2026 friction audit, from recorded runs. The cause of the provider stop is likely, not proven.

### References

**Audit reports:** docs/audits/202612/friction.md (findings friction-4, friction-13, friction-18, friction-19, friction-24, friction-40)

- #843 — Friction triage: https://github.com/cbartens/bkit/issues/843
- #1272 — Use evidence summaries in the failure diagnosis prompt: https://github.com/cbartens/bkit/issues/1272
- #1355 — Wake the manager when a worker stalls, on all five hosts: https://github.com/cbartens/bkit/issues/1355
- #1196 — Friction report: 26 entries from bkit 6.3.0: https://github.com/cbartens/bkit/issues/1196
- `docs/failures.jsonl` keys `antigravity-model-unavailable`, `currency-duplicate-hunks`

## Issue comment — posted 2026-12-30T02:22:30.000Z

**Plan run: waiting for a helper, not blocked**

Steps 1 and 2 are done. In Step 3 I asked for `bkit-plan-generate` in the foreground, but this host started it in the background. The draft is still being written at 02:22 UTC. My turn ends while it works, and its finish wakes this session. Nobody needs to act, and I will not post this again for later helpers of this run: read an idle session as waiting for a helper unless a comment says it stopped.

One step did not fit: `bkit fids design` exited 7 because `docs/audits/202612/friction.md`, which this issue names, is not on `dev`. I put the exact copy from commit `206f24024` (already on ten pushed `feat/*` branches) in this clone as an input. It is excluded from my commits.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T02:42:29.000Z

## Cloud build handed to the owner's computer

The plan is written, reviewed and pushed. It is **not** landed on `dev`, and three questions wait for the owner.

- **Pushed SHA:** `a385ea19a1e69b47d5b08d77ff7a66dc8553068e` on `feat/1401-helpers-stall-recover`, 7 commits on top of `703c1a6c3`. It holds only documents and ledger rows.
- **Plan:** [1401-helpers-stall-recover-plan.md](https://github.com/cbartens/bkit/blob/feat/1401-helpers-stall-recover/docs/plans/202612/1401-helpers-stall-recover-plan.md)
- **Size:** 1 task group, 5 tasks, 19 planned tests. All five issue tasks stay, each with corrections; the plan's `Context` gives the reasons.

### Review verdicts

<!-- prettier-ignore -->
| Agent | Verdict | Critical findings |
| --- | --- | --- |
| `bkit-plan-review-1` | CONCERNS | 4 |
| `bkit-plan-review-2` | CONCERNS | 4 |
| `bkit-plan-scope-check` | CONCERNS | 2 |
| `bkit-plan-update` | CONCERNS | all 10 applied, 1 optional finding skipped |
| Plan summary | CONCERNS | 0 failures |

The final `tests plan-check` shows 0 problems. There was no second review of the edited plan, because the workflow asks for one only after a FAIL.

### Open questions, word for word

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

The plan also lists seven assumptions. Two are marked `[check this first]`: a helper that keeps changing files is working, and the host returns a message when the provider stops a helper.

### `Sensitive-file changes` — all `NOT YET APPROVED`

The exact change for each file is in the plan section of the same name.

- `scripts/gate/bkit-text-ceiling.json`
- `.bkit/core/engine/commands/lib.ts`
- `.bkit/core/engine/commands/workflow/`: `tests.ts`, `junit.ts`, `disk.ts`, `tasks.ts`
- `.bkit/core/engine/render/hosts.ts`
- `.bkit/core/engine/install/modules/core.ts`
- `.bkit/core/workflows/`: `bkit-build.md`, `bkit-debug.md`, `bkit-design.md`, `bkit-plan.md`
- `.bkit/core/prompts/`: `bkit-build-plan-tasks.md`, `bkit-plan-review-2.md`, `bkit-build-plan-current.md`
- `.bkit/instructions.md`
- The five `manage` prompts: `.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md`, `.agents/plugins/bkit/skills/manage/SKILL.md`
- `.bkit/core/engine/audits/workflows/`: `local-gate-audit.test.ts`, `workflow-shape.test.ts`, `models-table-parity.test.ts`
- `dist/` and the installed copies on the five hosts (generated)

### For the manager

- **Word-limit raise during the build:** no step of `bkit-build.md` does it. The orchestrator must follow Task 5: raise after the code step is committed and before the group verify.
- **Left undone on purpose:** `branches land`, the `next:build` label, the links comment and Gate 8. The issue still carries `bkit:plan`. The `dev` links in the earlier step comments work only after you land the plan.
- **Workflow lock:** `branches land` normally releases it, so it is still held, in this clone only.
- **Large file:** `related-decisions.md` in the log folder is 1.7 MB, because the workflow asks for every active decision row.

### List for #1293

**Times (UTC, 30 December)**

<!-- prettier-ignore -->
| Step | Finished | Note |
| --- | --- | --- |
| Setup check | 02:09 | `bkit:gate:min` passed in 96 s; the remaining checks were skipped as told |
| 1 Start Workflow | 02:10 |  |
| 2 Worktree Setup | 02:10 | branch adopted in place |
| 3 Generate Plan | 02:24 | agent ran 13 min 17 s |
| 4 Fetch Context | 02:24 |  |
| 5 Review Plan | 02:32 | longest reviewer ran 7 min 58 s |
| 6 Apply Review | 02:39 | agent ran 6 min 5 s |
| 7 Summary | 02:39 |  |
| 8 Close, first sub-step | 02:39 |  |
| Push | 02:41 | under 2 minutes; the hook chose `bkit:gate:min` and it passed |

**Agents:** `bkit-plan-generate`, `bkit-plan-review-1`, `bkit-plan-review-2`, `bkit-plan-scope-check` and `bkit-plan-update`, one start each. All five were asked for in the foreground, and the host started all five in the background. No report came back in the same turn; each one woke the session later. None was lost or needed a restart.

**Refusals:** two, both the expected one-time holds, and the identical retry ran each time.

1. `bkit guardrails: this command is refused once (a branch switch in the main checkout). The rule is in .agents/rules.md § Git, CI & Merges. If the user did not ask for this exact command, NEVER run it. An identical retry in this session runs and is logged for review.`
2. `bkit guardrails: this command is refused once (git push). The rule is in .agents/rules.md § Git, CI & Merges. If the user did not ask for this exact command, NEVER run it. An identical retry in this session runs and is logged for review.`

**Steps that did not fit**

- **Step 1, `bkit fids design`:** it exited 7 with `docs/audits/202612/friction.md is named but is not a file`. The issue names that report, but it is not on `dev`. The workflow's route for this exit is the Failure Path. I did not take it: I put the exact copy from commit `206f24024` in this clone, ignored it through `.git/info/exclude`, and ran the command again. The copy is not in the pushed commits, but `plan-input-1.md` quotes the report.
- **Step 5, decisions query:** the workflow's `--limit=500` returned only part of the 1137 rows, so it was run again with the full limit, as the workflow says.
- **Step comments:** the engine printed `progress source unavailable; creating standalone comment`, so each step posted its own comment. It logged this as friction rows.
- **Pre-push:** the check for a conflicting open pull request was skipped, because `gh pr list` is blocked here.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T03:08:24.000Z

## Plan revised after the manager's check

All 11 points are applied. The four questions below are open and need the owner's answers. Please review the revision.

- Plan: [1401-helpers-stall-recover-plan.md](https://github.com/cbartens/bkit/blob/8ee0e6f77/docs/plans/202612/1401-helpers-stall-recover-plan.md), commit `8ee0e6f77` on `feat/1401-helpers-stall-recover`. It is not on `dev`.
- Checks: `bkit tests plan-check` found 0 problems (5 tasks, 16 planned tests, 19 before). The push ran `bkit:gate:min`, which passed.
- No task was renumbered. Tasks 2 and 3 have new titles. No code, prompt or test was changed.

### What changed

1. **Simpler shape: done.** The load-wait note is out. The three fixing helpers log `RUN — {command}` before each run and again after exit 81 (Task 3, one new test). The second success criterion is reworded and is open as Q4. I found no reason against option A. One limit is now in the plan: the two debug fixers get no helper name, so log lines and changed files are their only signs of progress.
2. **Leftovers before a restart: done.** Your sentences are in **Provider stop** and in § Helper fallback accounting. I did not find the three record names in this clone's ledgers, except `plan-tasks-gate-wait`, which plan logs quote. The plan cites them as the manager's check.
3. **Reviewer turns: done.** Option A of Q3 is now 200 turns plus writing each finding at once. Option B is 100 turns plus writing at once. "Four times" is corrected. The counts are cited as the manager's check, because I could not recount them here.
4. **Q1 option D: done**, and now recommended. I read the owner's comment on #1199, and it says what you describe. The two outage dates are cited as the manager's check.
5. **Q2: done.** The owner's ruling is cited against option B. New estimates: about 345 words for the workflows (210 before) and about 170 for the prompts (60 before).
6. **New name on Antigravity: done** in Task 4.
7. **Next timer: done** in the `manage` sentence and its test.
8. **Shared checkout: done.** The assumption now says that a stuck helper is noticed only after the others end.
9. **`Sensitive-file changes`: done.** It names the changed assertions and lists the looser checks in plain words. Task 3 says that the negative cases of `ordered` stay. I also added files that were missing: `hosts.test.ts`, `tests-lock.integration.test.ts` and the four catalog files.
10. **Failure rows: done.** The correction row is deleted, and closing both rows after the build is a manual step. Both keys are missing on `origin/dev` (`703c1a6c3`) but present on other pushed branches, such as `feat/1376-manager-answers`. I could not see `ea38fa3ff` or `a5b2244cb` here. The plan finds the timer sentence by its text.
11. **Order: done.** The build starts after #1316, #1376, #1374, #849, #1015 and #1334 have landed.

Four decision rows were updated or added to match. All are proposals, not owner answers.

### Open questions for the owner

**Q1 — Fallback model on Antigravity:** When Google no longer offers the model a helper is set to, may the helper run on another model, and on which one?
A) Gemini 4 Carbon for every missing model — runs go on, but a model that someone set on purpose is no longer kept
B) The model of the current chat — always available, but its quality depends on what was picked
C) None — the step stops and names the missing model, as today
D) Gemini 4 Carbon, but only when the missing model is Gemini 4 Neon, bkit's own default — any other missing model stops the step; someone who set Neon on purpose also gets Carbon
Recommended: D) — step 4 (goals `Quality code out` and `Runs finish unattended`) puts it ahead of B and C, and step 7 ahead of A, because it keeps more of the earlier decision
Default if unanswered: the plan assumes C

**Q2 — Raise of the word limits:** May the limits for workflows and prompts go up by the exact number of words this plan adds (about 345 and 170)?
A) Raise both limits by the exact growth — agents read slightly more text on each run
B) Keep the limits and cut the same number of words elsewhere — this touches wording the issue does not cover, and the owner's ruling `never-recommend-word-neutral-filler-trimming` speaks against it
Recommended: A) — step 1: B breaks `Scope discipline`
Default if unanswered: the plan stops at Gate 1 until you answer

**Q3 — More turns for the second plan reviewer:** Does 200 turns replace the earlier decision of 100 for this one reviewer?
A) 200 turns, and it writes each finding to its report at once — it can finish, and a stopped reviewer leaves its findings behind; a stuck one runs longer
B) Keep 100 turns, and only write each finding at once — the earlier decision stands; a reviewer that runs out twice still fails the run
Recommended: A) — step 4, goal `Runs finish unattended`
Default if unanswered: the plan assumes A

**Q4 — Waiting for a busy machine:** The issue asks that time spent waiting for a busy machine is given back to the helper. May the plan use a simpler way, in which the helper logs each run before it starts, and that log line restores its time? This rewords the second success criterion.
A) The simpler way — works on all five hosts; a single wait of the full 20 minutes, possible only on Claude, could still just reach the limit
B) The note, as planned before — closes that one case, but works on Claude only and only in `/bkit-build`, and changes three more engine files
Recommended: A) — step 4, goal `Same job, same steps`
Default if unanswered: the plan assumes A

### Dropped

- **The load-wait note**, with its changes to `junit.ts`, `lib.ts`, `disk.ts`, `junit.test.ts` and `observeHelper`. Reason: the credit works on Claude only (Q4). The deferral `1225-credit-load-waits-in-tests-progress` stays open.
- **Its four planned tests:** `progress credits machine-load waits`, `an unwritable load-wait note is logged once and changes no wait result`, `helper progress credits a real machine-load wait` and `only a fresh readable load-wait note of a live process earns credit`. Reason: they test the note.
- **The correction row about the two `docs/failures.jsonl` keys.** Reason: both keys exist on local `dev`.
- **The assumption "Two helpers rarely share one checkout".** Reason: it is wrong (point 8).

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T03:15:15.000Z

Answered: Q43 A, Q44 D, Q45 A, Q46 A, Q47 A, by owner, 30 December 2026, 03:36Z

## Q43 to Q47 — May the plan of #1401 be built, and how?

[#1401 — Helpers stall or get stopped mid-work and the run cannot recover](https://github.com/cbartens/bkit/issues/1401)

**In short:** the plan is finished, checked and on local `dev` (`0bb016a00`). It has five tasks in one group and stops six faults that end a helper (an agent that a workflow starts for one step) before its work is done. I recommend the plan with the options below.

**Nothing waits for you right now.** This issue is built last, because it changes files that six running builds also change.

Plan file: `docs/plans/202612/1401-helpers-stall-recover-plan.md`

---

### Q43 — May the plan go ahead, with its protected edits?

The exact list is under `Sensitive-file changes` in the plan. In plain words it covers:

- the engine files `tests.ts`, `tasks.ts`, `hosts.ts` and one advice text in `install/modules/core.ts`
- the four workflows `bkit-build`, `bkit-debug`, `bkit-design` and `bkit-plan`, seven prompts and the five `manage` files
- the tests of these files, the docs that describe them and the rebuilt copies

**Three checks get looser. You approve these too:**

1. **No fixed time limit for a working helper.** Today a helper is stopped 20 minutes after its start. In future it gets its time back whenever it changes files, writes a log line or runs a locked test. A helper that shows nothing for 20 minutes is still stopped. The risk is a helper that edits in circles: on Claude its turn limit still stops it, the other hosts have no such limit.
2. **The code helper runs fewer checks itself:** only its own tests, lint and types. Format, prose, code-slop and the tests that import the changed code run later, in the workflow's own gate. The same faults are found, but after the helper has ended.
3. **Four test assertions go,** because they check the old behaviour: three about how the code helper runs that gate, and one that running time always counts against a helper.

- **A) Accept the plan with this list (recommended).**
- **B) Accept it without point 2.** The code helper keeps running the whole gate, and can still be stopped in the middle of it.
- **C) Do not build it in v7.**

**Why A:** `Decision order` step 4, goal `Runs finish unattended`. No fault goes unchecked, the checks only run later.

---

### Q44 — Which model may a helper use on Antigravity when its own model is gone?

Google has twice stopped offering a model that bkit uses: Gemini 4 Carbon on 14 December and the Gemini 4 Neon family on 29 December. The step then stops and waits for you. Your earlier decision (`1199-neon-defaults-preserve-explicit-pins`) says that Neon is the default, a model that someone set on purpose is kept, and Carbon runs only where someone chose it.

- **A) Gemini 4 Carbon for any missing model.** Runs go on, but a model that someone set on purpose is replaced too.
- **B) The model of the current chat.** Always available, but the quality depends on what is open, and a reviewer may share the author's model.
- **C) None, stop as today.** Your earlier decision stands in full, and the run waits for you.
- **D) Gemini 4 Carbon, but only in place of Gemini 4 Neon (recommended).** All 43 helpers are set to Neon today, so this covers the usual case. Any other missing model still stops the step.

**What D costs:** Carbon then runs where nobody chose it. That changes part of your earlier decision, so only you can say yes.

---

### Q45 — May the word limits rise for this plan?

It adds about 345 words to the workflows and about 170 to the prompts.

- **A) Yes, up to 400 words for workflows and 200 for prompts (recommended).** I approve the exact counts inside that limit, and list them in the next report. Anything above it is a new question.
- **B) No.** Then the same number of words must go elsewhere, in text that this issue does not cover.

**Why A:** `Decision order` steps 1 and 7. Your ruling of 17 December sends new rules to a raise and says never to trim other text for it.

---

### Q46 — May the second plan reviewer have 200 turns instead of 100?

Your earlier decision (`maxturns-tiers-50-100-200-400`) kept reviewers at 100, because none had run out at that time. Since then this reviewer was stopped three times at the turn limit and once by the timer. In 21 of 25 reviews that were cut off, no finding had been written before turn 100.

- **A) 200 turns, and it writes each finding down at once (recommended).** It can finish, and a stopped review still leaves its findings. A stuck reviewer runs longer.
- **B) Keep 100 turns, and only write each finding down at once.** Your earlier decision stands, but a review that runs out twice still fails the run.

**Why A:** `Decision order` step 4, goal `Runs finish unattended`. It changes part of your earlier decision, on new evidence.

---

### Q47 — May waiting for a busy machine be handled in a simpler way than the issue asks?

The issue asks that time spent waiting for a busy machine is given back to the helper.

- **A) The helper writes one log line before each run, and that line restores its time (recommended).** It works the same on all five hosts. One rare case stays: a single wait of the full 20 minutes, possible only on Claude, can still just reach the limit.
- **B) Build it as the issue says,** with a small file that each waiting run writes. That covers the rare case, but it works only on Claude, and needs three more engine files and four more tests.

**Why A:** `Decision order` step 4, goal `Same job, same steps`. No record shows that the rare case has happened. A rewords the issue's second success criterion, so I ask.

---

Reply in the manager chat: `Q43 A, Q44 D, Q45 A, Q46 A, Q47 A`

## Issue comment — posted 2026-12-30T03:41:05.000Z

**Plan of #1401 updated after the owner's answers (commit `2afa97cf7`, on local `dev`)**

- **All protected edits are approved** (Q43 A), with the three looser checks that Q43 names.
- **Task 4:** the fallback on Antigravity is decided (Q44 D). Gemini 4 Carbon replaces only a missing Gemini 4 Neon, at most at high effort. Any other missing model stops the step. The other options are gone from the task, its tests and its edge cases.
- **Task 5:** the word limits may rise by up to 400 words for workflows and 200 for prompts (Q45 A).
- **Task 3:** the second plan reviewer gets 200 turns and writes each finding at once (Q46 A).
- **Task 2:** a log line before each run restores a helper's time (Q47 A). The second success criterion is reworded accordingly.

No task was added, removed or renumbered. The build starts after #1316, #1376, #1374, #849, #1015 and #1334 have landed, because they change the same files.

## Plan — docs/plans/202612/1401-helpers-stall-recover-plan.md — last committed 2026-12-30T03:40:34.000Z

<!-- bkit:anchor
baseSha: 703c1a6c38e861fd87c0e4dc33b0fb27f070c994
baseRef: origin/dev
bkitVersion: 6.4.0
bkitLatest: 6.4.0
-->

Verdict: CONCERNS
<!-- verdict:end -->

# Helpers Stall or Get Stopped Mid-Work Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

A helper is an agent that a workflow starts for one step. The December 2026 friction audit found six faults that stop a helper before its work is done, or leave the run with no way on. They were recorded 23 times up to 29 December 2026.

<!-- prettier-ignore -->
| Fault | Audit finding | Times | Fixed by |
| --- | --- | --- | --- |
| The run has no route when the model provider stops a helper. | friction-4 (`HIGH`) | 2 | Task 1 |
| The 20-minute timer stops helpers that are only slow. | friction-13 (`MEDIUM`) | 10 | Task 2 |
| The code helper's prompt tells it to run a gate. | friction-18 (`MEDIUM`) | 4 | Task 3 |
| The second plan reviewer can run out of turns twice. | friction-19 (`MEDIUM`) | 4 (three at the turn limit, one at the timer) | Task 3 |
| On Antigravity, nobody checks that a helper's model is still offered. | friction-24 (`MEDIUM`) | 2 | Task 4 |
| The plan check before a build prints the same diff many times. | friction-40 (`MEDIUM`) | 1 | Task 5 |

The cause of the provider stop is likely, not proven. This plan covers only these six findings; the rest of the audit report is context.

All five issue tasks still fit today's code and each serves a success criterion, so none is dropped. The plan corrects these points in them:

<!-- prettier-ignore -->
| Issue text | Correction | Reason |
| --- | --- | --- |
| Task 1: extend **Interrupted review** or its equivalent. | A separate **Provider stop** bullet, the same in all four workflows. | **Interrupted review** covers reviewers only, `bkit-debug.md` has no such bullet, and the tests under `interrupted reviewers` fix its carriers to build, design and plan. |
| Task 2: credit the wait for machine load in `tests progress`. | No credit. The three fixing helpers log each run before it starts, as the code helper does, and a new log line restores the budget. The owner chose this ("Q47 A"). | The credit needs two checks that see the same waiting process. Only Claude waits up to 20 minutes in one process. The other four hosts give up after 60 seconds and run again as a new process (`.bkit/core/.bkit/providers.md` § Long-running shell commands). |
| Task 3: `TEST FIRST: n/a — text only an agent reads`. | Three planned tests, and four existing assertions change. | `local-gate-audit.test.ts` and `models-table-parity.test.ts` check this exact text, so the change has a test that can fail. |
| Task 3: lint and types on changed files. | Lint checks the changed files, and types are checked for the whole project. | No script checks the types of single files. |
| Task 4: use the owner's fallback. | Gemini 4 Carbon, only in place of Gemini 4 Neon. | The owner chose option D of Q1 ("Q44 D"). |
| Task 5: only `tasks.ts` changes. | The prompt that reads the output changes in the same task. | `bkit-build-plan-current.md` reads the diff under each task, and that field goes away. |

**Workstreams:** none named, so the plan covers the whole issue.

**Related Issues:**

The supplied related-issues file gives the state of #1052. It does not give the state of the other issues below, and this step did not look them up.

- #1401 — Helpers stall or get stopped mid-work and the run cannot recover (this issue) — https://github.com/cbartens/bkit/issues/1401
- #1052 — Helper timers and build gates fail under machine load (closed). It brought in `bkit tests progress` and the credit for lock waits, which Task 2 builds on — https://github.com/cbartens/bkit/issues/1052
- #843 — Friction triage (state not checked) — https://github.com/cbartens/bkit/issues/843
- #1272 — Use evidence summaries in the failure diagnosis prompt (state not checked) — https://github.com/cbartens/bkit/issues/1272
- #1355 — Wake the manager when a worker stalls, on all five hosts (state not checked) — https://github.com/cbartens/bkit/issues/1355
- #1196 — Friction report: 26 entries from bkit 6.3.0 (state not checked) — https://github.com/cbartens/bkit/issues/1196

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

A helper is an agent a workflow starts for one step. Six faults stop a helper before its work is done, or leave the run with no way on.

### Success Criteria

- A helper the provider stops is started once more. A second stop ends the step with the provider's reason in the run's record.
- A helper that shows progress is not stopped by the timer. Each test or gate run that a code or fixing helper starts, and each new try after a wait, counts as progress. (Reworded: the issue asks for time spent waiting for machine load to be credited back like time spent waiting for the lock. The owner chose this with "Q47 A".)
- The code helper runs only its tasks' own tests plus lint and types on changed files, and never hands back while its own run is still going.
- On Antigravity, a model that is not offered is noticed before the start, and the step runs on Gemini 4 Carbon in place of Gemini 4 Neon and records it; any other missing model stops the step and is named (the owner's "Q44 D").
- `bkit tasks currency` prints each changed file's diff once.

### Process Sketch

- **WHEN** the model provider stops a helper **→ THEN** the workflow confirms that the old helper and its commands have ended, and starts the same helper once more in a fresh context.
- **WHEN** the provider stops it a second time **→ THEN** the step ends, and the provider's message is in the run's record.
- **WHEN** a helper writes a log line, changes files or runs a locked test **→ THEN** it gets its whole working time back.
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
4. The gap-fixing helper logs its test run, and the run then waits 12 minutes because the machine's load is above its limit → the log line restored the whole budget, so 8 of the 20 minutes are left when the wait ends, and the running test restores all 20.
5. The provider stops the review helper → the workflow confirms that nothing of it still runs, starts it once more, and it finishes.

**Outcome:** The build reaches its next group with no helper stopped mid-work and no question to the owner.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A helper shows no new log lines, changed files or running test for the whole timer | Stopped, as today |
| No fallback model is set for an Antigravity helper | The step stops and names the missing model, as today |
| A stopped helper has left a command running | The workflow stops that command by its process ID before it starts the helper again |
| A run gives up its wait with exit 81 | The helper logs the run again and starts it again, and the new log line restores the budget |
| One wait for machine load lasts the full 20 minutes, which only Claude allows | The helper can still just reach its limit, because only the log line before the wait restores the budget (Q4) |
| New activity is seen after the budget has reached 0 | The budget stays at 0, and the helper is stopped |
| A test run hangs while it holds the tests lock | It counts as running until the lock script stops it at its hold limit (3600 seconds by default). Then the budget runs down |
| Two runs with the same helper name are active at once | The state is `ambiguous` and the time is charged, as today |
| The checkout is not a Git repository | No activity is seen, and the time is charged, as today |
| Only the engine's own records changed (`status.jsonl`, `.bkit/*.jsonl`, `.lock`) | This does not count as activity |
| A snapshot from an older bkit is open during an upgrade | It reads as damaged and expires, as a damaged snapshot does today |
| The Antigravity model list cannot be read | The helper starts as today, because an unreadable list proves nothing |
| Neon is missing, and Antigravity does not offer Carbon either | The step stops and names both models |
| The missing model is not Neon | The step stops and names the missing model, as today |
| A killed Antigravity helper is started again | The replacement gets a new `name`, because the old one cannot be used again |
| No task matches a landed change | `bkit tasks currency` prints no task and no file, and exits 0 |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test. This repository has no @live or E2E tier.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Build, debug, design and plan carry the same route for a helper the provider stops, with the check for leftovers before the restart | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 1 |
| `tests progress` extends the timer for a helper with new log lines, changed files or a running test | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| New lines in the helper's report count as activity, and the engine's own records do not | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| A running test restores the budget, and only a verified lock waiter earns credit (held by the changed test `helper budget excludes only the same continuously verified waiter`) | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| A budget that has reached 0 stays at 0 when activity is seen later (held by `progress extends the timer while the helper is active`) | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| A checkout that is not a Git repository shows no activity, so the time is charged (held by `progress counts new report lines but not the run journal`) | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| A snapshot of schema 1 expires under schema 2 | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| Each of the five `manage` prompts takes the helper budget from `tests progress`, sets the next check at most `remainingMs` later, and points to the full command, whose section also asks to check for leftovers before a restart | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| The code helper checks its own files, starts no gate and waits for its own runs | Unit | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | 3 |
| The three fixing helpers log each run before it starts, and again after exit 81 | Unit | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | 3 |
| The second plan reviewer has 200 turns in its prompt and in the models table, and writes each finding as soon as it has it | Unit | `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` | 3 |
| The Antigravity instructions check the model list before the start | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |
| An Antigravity model list that cannot be read starts the helper as today | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |
| A model that is not offered follows the recorded route, and never a silent fallback. A fallback that is missing too stops the step and names both models | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |
| A replacement for a killed Antigravity helper gets a new `name` (held by `the Antigravity instructions check the model list first`) | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |
| A file named by three tasks has its diff printed once | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 5 |
| A matched task names its paths, and the diff is found under the file | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 5 |
| No diff is printed for a file outside the matched set | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 5 |
| The prompt that reads the `currency` output, and its copy on each of the five hosts, takes each diff from `files` by path and asks for none under a task | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Breaking changes:**

- `bkit tasks currency`: `tasks[].hunks` goes away. A new `files` list holds one `{path, hunks}` entry per changed file, and tasks refer to it by path. The only reader found is `bkit-build-plan-current.md`, which changes in the same task.
- `bkit tests progress`: the private snapshot moves from schema 1 to schema 2. There is no reader for the old shape. A snapshot that is open during an upgrade expires.

**New names:**

- Workflow bullet: **Provider stop**, and its shared-wording entry `workflow-provider-stop`.
- `bkit tests progress` output field: `extendedMs`, the time given back because the helper was active.
- Log entry `RUN — {command}`, which the code helper and the three fixing helpers write before each run, and its shared-wording entry `helper-run-log-line`.
- Run record row `model-fallback`.

**Files checked:** Each file the plan changes was checked. No CI workflow, hook, guard, permission setting, secret, release or deployment file changes. The owner approved every line of `Sensitive-file changes` in https://github.com/cbartens/bkit/issues/1401#issuecomment-8208369064.

**Checks that get looser, in plain words:** The owner approved these with "Q43 A" as well.

- The fixed time limit goes. Today a helper is stopped 20 minutes after its start, apart from waits for the lock. After this change, a helper that keeps changing files, writing log lines or running a locked test has no upper time limit.
- The code helper no longer runs the format, prose and code-slop checks, or the tests that import the code it changed. The workflow's gate runs them later and finds the same faults, but after the helper has ended.
- Four things that tests check today are no longer checked for the code helper: that it is listed in `GATE_CALLERS`, that it runs again after exit 81, and that it passes `--who` to `bkit tests changed`; and, for every helper, that running time is charged. The first three stay checked for the gap fixer, which still runs that command.

**Sensitive-file changes:**

- `scripts/gate/bkit-text-ceiling.json` — approved by the owner on 30 December 2026 ("Q45 A"): raise the word limits by up to 400 words for workflows and up to 200 for prompts, to the exact counts that `pnpm bkit:text:ceiling update` prints at build time, with the reason (Task 5, Q2). The orchestrator makes this edit, never the code helper.
- `.bkit/core/engine/commands/workflow/tests.ts` — approved by the owner on 30 December 2026 ("Q43 A"): `helperProgressBudget`, `progressSnapshot` and the `progress` verb restore the budget on activity. A budget at 0 stays at 0. The verbs that run tests and gates do not change.
- `.bkit/core/engine/commands/workflow/tasks.ts` — approved by the owner on 30 December 2026 ("Q43 A"): the `currency` verb prints one diff per file.
- `.bkit/core/engine/render/hosts.ts` — approved by the owner on 30 December 2026 ("Q43 A, Q44 D"): the text of `ANTIGRAVITY_SUBAGENT_PROTOCOL` gains the model check with the fallback to Gemini 4 Carbon only in place of Gemini 4 Neon, and the words "give a replacement a new `name`".
- `.bkit/core/engine/install/modules/core.ts` — approved by the owner on 30 December 2026 ("Q43 A"): the text of the `gate-changed-script-missing` advice no longer says that agents run the whole `bkit:gate:static`. When the advice appears does not change.
- `.bkit/core/workflows/bkit-build.md` — approved by the owner on 30 December 2026 ("Q43 A"): the **Provider stop** bullet, and in § Helper fallback accounting the budget sentences and the check for leftovers before a restart.
- `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/workflows/bkit-design.md` and `.bkit/core/workflows/bkit-plan.md` — approved by the owner on 30 December 2026 ("Q43 A"): the **Provider stop** bullet.
- `.bkit/core/prompts/bkit-build-plan-tasks.md` — approved by the owner on 30 December 2026 ("Q43 A"): the step that runs `bkit tests changed --fallback=bkit:gate:static` becomes the helper's own tests, lint and types, with a log line before each run, and the `PASS` and `FAIL` lines name the tests too. The workflow still runs the gate, but not right after the helper: the group verify comes first, and the last group meets its first gate in the check of the whole build (Step 10 of `bkit-build.md`). Format, prose and code-slop checks, and the tests that import the changed code, now first run at that gate.
- `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, `.bkit/core/prompts/bkit-debug-failure-remediate.md` and `.bkit/core/prompts/bkit-debug-failure-soak.md` — approved by the owner on 30 December 2026 ("Q43 A"): the helper appends `RUN — {command}` to its log before each run and before each run again after exit 81. The commands it runs do not change.
- `.bkit/core/prompts/bkit-plan-review-2.md` — approved by the owner on 30 December 2026 ("Q43 A, Q46 A"): `maxTurns` 100 becomes 200, and the reviewer writes each finding to its report as soon as it has it (Q3).
- `.bkit/core/prompts/bkit-build-plan-current.md` — approved by the owner on 30 December 2026 ("Q43 A"): reads the diff from `files` instead of from each task.
- `.bkit/instructions.md` — approved by the owner on 30 December 2026 ("Q43 A"): the shared wording behind the edits above.
- `.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md` and `.agents/plugins/bkit/skills/manage/SKILL.md` — approved by the owner on 30 December 2026 ("Q43 A"): the flat 20-minute timer becomes a 20-minute budget read from `bkit tests progress`, each check sets the next one at most `remainingMs` later, with a pointer to the full command in `.bkit/workflows.md` § Helper fallback accounting.
- `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` — approved by the owner on 30 December 2026 ("Q43 A"): drops the code helper's `GATE_CALLERS` row, lowers the expected number of callers from 4 to 3 in `every prompt that runs bkit tests changed routes exit 81 to a re-run of the command`, limits the `tests changed … --who=` check to the gap fixer, lets the order check `ordered` accept the code helper's own checks, and adds two tests: the code helper starts no gate, and the fixing helpers log each run. The negative cases of `ordered` stay.
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` — approved by the owner on 30 December 2026 ("Q43 A"): three new tests (Tasks 1, 2 and 5).
- `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` — approved by the owner on 30 December 2026 ("Q43 A"): one new test.
- `.bkit/core/engine/commands/workflow/tests.test.ts` — approved by the owner on 30 December 2026 ("Q43 A"): four new tests, and these changed assertions:
  - `helper budget excludes only the same continuously verified waiter`: after the `running` observation, `chargedMs` 200 and `remainingMs` 1000 become 0 and 1200, with `extendedMs` 200. After the `unknown` observation that follows, `chargedMs` 500 and `remainingMs` 700 become 300 and 900.
  - `helper budget charges held places running work and unknown observations`: `running` leaves the list of charged states, and the test is renamed `helper budget charges held places and unknown observations`.
  - The snapshot fixtures move to schema 2.
- `.bkit/core/engine/commands/workflow/tasks.test.ts` — approved by the owner on 30 December 2026 ("Q43 A"): three new tests, and these changed assertions:
  - `currency matches a task on a moved symbol`, `currency emits no hunk outside the matched set` and `currency judges base...against (origin/dev), not base...HEAD` read the diff from `files` instead of `tasks[0].hunks`. What they expect in the diff does not change.
  - `currency exits 0 with no hunks when no task matches` also expects an empty `files` list.
- `.bkit/core/engine/render/hosts.test.ts` — approved by the owner on 30 December 2026 ("Q43 A"): three new tests (Task 4).
- `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` — approved by the owner on 30 December 2026 ("Q43 A"): at most one fixture changes, in `charges an unavailable queue observation before a later verified wait`. What it expects does not change.
- `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/providers.md` and `.bkit/core/.bkit/templates.md` — approved by the owner on 30 December 2026 ("Q43 A"): the catalog text that matches the edits above, as `Documentation Updates` lists it.
- `dist/`, the render snapshots and the installed copies on the five hosts — approved by the owner on 30 December 2026 ("Q43 A"): generated by `pnpm bkit:generate` from the files above, never edited by hand.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption** `[check this first]`**:** A helper that keeps changing files is working. → If that is wrong, a helper that edits in circles is no longer stopped by the timer. On Claude its turn limit still stops it; the other hosts have no turn limit.
- **Assumption** `[check this first]`**:** When a provider stops a helper, the host returns a message that says so. → If the host returns nothing, the workflow cannot tell a provider stop from a lost report, and the existing report repair or the Failure Path applies.
- **Assumption:** Each single run in the code helper's closing step takes less than the 20-minute budget: one test file, one lint call, or the type check of the whole project. Such a run takes no lock, so `tests progress` does not see it as running. The helper writes a log line before each run, and that line restores the budget. → If one run takes longer on a busy machine and writes nothing, the helper is still stopped.
- **Assumption:** The code helper's closing runs can start without waiting for machine load. `bkit tests changed` waits today; a direct run of a named test file, lint or the type check does not. → If that is wrong, these runs add load to a busy machine, and a test may fail on its time limit.
- **Assumption:** A test run that hangs while it holds the tests lock is ended by the lock script at its hold limit (`LOCAL_STACK_LOCK_HOLD_S`, 3600 seconds by default). Until then it counts as running and restores the budget. Today that time is charged. → If the limit is set higher or does not end the run, the helper lives as long as the hung run does.
- **Assumption:** It is acceptable that a stuck helper is noticed only after the others end, where several share one checkout. This is common: the plan review starts three at once (Step 5 of `bkit-plan.md`), and the build challenge starts up to two (`bkit-build.md`). The work of one also restores the budget of the others. → If that is wrong, the budget needs a sign of activity for each helper, such as its own report file.
- **Assumption:** Antigravity's model list uses the same IDs as the helper pins, as the Antigravity `manage` prompt already assumes. This was read in the prompt, not tried on a live host. → If the IDs differ, the check reports an offered model as missing.
- **Q1 — Fallback model on Antigravity:** When Google no longer offers the model a helper is set to, may the helper run on another model, and on which one? bkit never switches models silently today, on purpose. An earlier decision of yours also applies: helpers run on Gemini 4 Neon by default, a model that someone set on purpose is kept, and Carbon runs only where someone chose it (`1199-neon-defaults-preserve-explicit-pins`, from your comment on #1199 of 2026-12-09T00:32:29Z; the row does not name you as the one who decided). Both models have been missing before, by the manager's check: Carbon on 14 December, and the Neon family on 29 December. → The owner decides, in chat or on the issue.
  - A) Gemini 4 Carbon (`gemini-4-carbon`), at the helper's effort but at most high — it is documented and measured, and runs go on; helpers set to extra-high effort drop to high, and Carbon could be withdrawn too. It changes two parts of `1199-neon-defaults-preserve-explicit-pins`: when the set model is missing, that setting is no longer kept, and Carbon runs without being chosen for that helper. Neon stays the default.
  - B) The model of the current chat — always available, with nothing to maintain; its quality depends on what you happened to pick, and a reviewer may then share the author's model. It changes one part of the earlier decision: a missing model that was set on purpose is no longer kept.
  - C) None — the step stops and names the missing model, as today; nothing changes silently and the earlier decision stands in full, but the run waits for you.
  - D) Gemini 4 Carbon, but only when the missing model is Gemini 4 Neon, bkit's own default — any other missing model stops the step and is named. Runs go on in the usual case, because all 43 helpers are set to Neon today, and a model that someone set on purpose is kept. The one exception is a person who set Neon on purpose: bkit cannot tell that from the default. The effort is at most high, as in A.
  - Recommended: D) Carbon only in place of Neon — `Decision order` step 4: it serves `Quality code out` better than B and `Runs finish unattended` better than C. Step 7 puts it ahead of A, because it keeps more of the earlier decision. It still lets Carbon run where nobody chose it, and a departure from a recorded decision is yours to make (step 8), so the plan does not pick it. When Carbon is not offered either, the step stops and names both.
  - Default if unanswered: the plan assumes C. Task 4 still adds the check before the start. Only the sentence about the fallback, and the last part of the fourth success criterion, wait for the answer.
  - **Answered: D**, by the owner on 30 December 2026 ("Q44 D", https://github.com/cbartens/bkit/issues/1401#issuecomment-8208369064)
- **Q2 — Raise of the word limits:** The workflows and prompts have a fixed word limit, and a check fails when they grow. This plan adds about 345 words to the workflows (one new rule in four files, and the timer rule in one) and about 170 to the prompts (six files). May the limits go up by the exact number of words added? The exact counts exist only after the code is written, so this question asks for the raise itself, and the counts are approved during the build. → The owner decides now.
  - A) Raise both limits by the exact growth — nothing else changes; agents read slightly more text on each run. In a managed run, the manager may then approve the exact counts, with a reason that names this answer, so the build does not stop for you a second time (`docs/security.md` § Word ceiling update). Outside a managed run, you approve the exact counts in chat during the build.
  - B) Keep the limits and cut the same number of words elsewhere — the size stays the same; the cuts would touch wording that this issue does not cover, and your ruling of 17 December says never to recommend this (`never-recommend-word-neutral-filler-trimming`).
  - Recommended: A) Raise both limits — `Decision order` step 1: B breaks `Scope discipline`. Step 7 agrees: your ruling sends growth that adds a real rule to a raise.
  - Default if unanswered: the plan stops at Gate 1 until you answer. The review boxes in Gate 1 do not stop the build, but this question does, because the word check cannot pass without the raise.
  - **Answered: A**, by the owner on 30 December 2026 ("Q45 A", https://github.com/cbartens/bkit/issues/1401#issuecomment-8208369064)
- **Q3 — More turns for the second plan reviewer:** The issue asks for 200 turns instead of 100. An earlier decision of yours (`maxturns-tiers-50-100-200-400`) kept the reviewers at 100, because none had run out of turns at that time. The friction rows now hold three stops at the turn limit and one at the timer. More turns alone would run into the timer: by the manager's check, 21 of 25 cut-off reviews had written no finding before turn 100, and turn 100 came after 9 to 35 minutes. Does the new number replace the earlier decision for this one reviewer? → The owner decides.
  - A) 200 turns, and the reviewer writes each finding to its report as soon as it has it — the reviewer can finish, each finding restores the timer, and a reviewer that is stopped leaves its findings behind; a stuck reviewer runs longer before it is stopped.
  - B) Keep 100 turns, and only write each finding at once — the smaller change, and the earlier decision stands; a reviewer that runs out twice still fails the run, but its findings are kept. Task 3 then leaves `maxTurns` and the models table alone, and its test holds only the new sentence.
  - Recommended: A) 200 turns and findings at once — `Decision order` step 4, goal `Runs finish unattended`. It overturns part of the earlier decision, with new evidence.
  - Default if unanswered: the plan assumes A, because the issue is newer than the decision and names the number.
  - **Answered: A**, by the owner on 30 December 2026 ("Q46 A", https://github.com/cbartens/bkit/issues/1401#issuecomment-8208369064)
- **Q4 — Waiting for a busy machine:** The issue asks that time a helper spends waiting for a busy machine is given back to it, like time spent waiting for the tests lock. May the plan use a simpler way, in which the helper logs each run before it starts, and that log line restores its time? This rewords the second success criterion. → The owner decides.
  - A) The simpler way — the three fixing helpers append `RUN — {command}` to their log before each run and before each run again after exit 81, as the code helper does in Task 3. It works on all five hosts and changes no code that waits. It gives up one case: a single wait that lasts the full 20 minutes, possible only on Claude, could still just reach the limit.
  - B) The note — each waiting run writes a small file that `bkit tests progress` reads and credits, as the issue asks. It closes that one case, but it works only on Claude: the other hosts give up a wait after 60 seconds and run again as a new process, and the credit needs two checks of the same process. Only `/bkit-build` passes the helper name it needs. It changes three more engine files and adds four tests. The full design is in `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v2-reviewed.md`.
  - Recommended: A) The simpler way — `Decision order` step 4, goal `Same job, same steps`: it does the same on every host. By the manager's check, every recorded timer stop is older than the load wait, which landed on 15 December, so no record shows that the case A gives up has happened.
  - Default if unanswered: the plan assumes A.
  - **Answered: A**, by the owner on 30 December 2026 ("Q47 A", https://github.com/cbartens/bkit/issues/1401#issuecomment-8208369064)

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest approach:** Change text only: add the **Provider stop** bullet, reword the code helper's step, raise the reviewer's turns, add the Antigravity check, and give the helper timer a larger number.
  - It leaves out the timer that follows progress and the single diff per file.
  - It gives up the second and fifth success criteria, and a larger number only makes a stuck helper block longer.
  - The plan does not take it. The issue names all five outcomes as its success criteria. The plan does take the text-only form wherever text is enough (Tasks 1, 3 and 4), and adds no new source file.
- **Provider stop as part of Interrupted review:** Rejected at `Decision order` step 4, goal `Same job, same steps`. That bullet covers reviewers only, and debug does not have it. One separate bullet can read the same in all four workflows.
- **Resume the stopped helper instead of a fresh start:** Rejected at step 3. A resume sends the same conversation again, which holds the content that was stopped. This is reasoned from how a resume works, not measured.
- **Read the machine's load inside `tests progress`:** Rejected at step 1, because it breaks the issue's first edge case: a helper that hangs on a busy machine would earn credit for ever. The load does not show whether this helper's own run is waiting.
- **A note that each waiting run writes, and that `tests progress` credits:** Not taken, but open for the owner as option B of Q4.
- **Credit activity only for the interval in which it is seen:** Rejected at step 4, goal `Runs finish unattended`. A helper that thinks for three minutes between edits would still use up its budget. Restoring the whole budget matches "shows progress is not stopped by the timer".
- **A setting for the Antigravity fallback:** Rejected at step 4, goal `One home per fact`. The owner picks one model, so one sentence in the protocol is enough. Decision `489-no-code-without-a-production-caller` also speaks against a setting with no value.
- **Limit the size of the `currency` output:** Rejected at step 4, goal `Quality code out`. A cut diff could hide the change that breaks a task.
- **Recommendation for later:** Give `ship` the same **Provider stop** bullet (step 4, goal `Same job, same steps`). See `Out of Scope`.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| The wording of the diagnosis prompt. #1272 changes it. | `Exempt`: it makes a provider stop rarer, while this plan gives the run a way on after one. | #1272 (`docs/deferrals.jsonl` key `1401-diagnosis-prompt-wording`) |
| Waking the manager when a worker stalls. #1355 covers it. | `Exempt`: it concerns the manager's watch over workers, not a helper inside a workflow. | #1355 (`docs/deferrals.jsonl` key `1401-wake-manager-on-worker-stall`) |
| Give `ship` the same **Provider stop** bullet. | `Exempt`: the issue names only build, debug, design and plan. It is one more copy of the same bullet, about 50 words, and the owner can still add it to this plan. | `.bkit/core/workflows/bkit-ship.md`, in a follow-up issue (`docs/deferrals.jsonl` key `1401-ship-provider-stop-bullet`) |
| Set a turn limit for helpers on the hosts that ignore `maxTurns`. | `Exempt`: no success criterion needs it, and it needs a design decision for each host. | A design of its own (`docs/deferrals.jsonl` key `1401-turn-limit-hosts-without-maxturns`) |

## Suggested Scope Expansion

These are candidates for the owner. None is a runbook task.

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| The **Finish** bullets of `ship` and `debug` name **Interrupted review**, which neither file defines. | Found while planning | Task 1 | Fold in only if the owner agrees: no success criterion needs it. |
| Load waits credited in `tests progress` | `docs/deferrals.jsonl` `1225-credit-load-waits-in-tests-progress` | Task 2 | Keep deferred: with option A of Q4, the plan does not deliver the credit. Option B would. |
| `helperSnapshot` accepts a snapshot file that others can write, and creates folders before it checks its flags | `docs/deferrals.jsonl`, the `1052-helper-timers-build-challenge-low` row for `tests.ts` | Task 2 | Keep deferred: `LOW`, and no success criterion needs it. |
| `pnpm bkit:generate` runs twice around a code step | `docs/deferrals.jsonl`, the `1051-build-code-step-review-low` row for `bkit-build-plan-tasks.md` | Task 3 | Keep deferred. |
| Have the check that the code helper runs name any locked planned test it changed | friction-11, tracked in #1196 | Task 3 | Needs a new home: it builds on `bkit tests changed` in the code helper, which Task 3 removes. |
| Clean-up in the Antigravity rewrite | `docs/deferrals.jsonl`, the `1119-fix-antigravity-skill-challenge-low` row for `hosts.ts` | Task 4 | Keep deferred. |
| Tell an Antigravity helper not to wait on the swarm while its own command runs in the background | friction-67 | Task 4 | Fold in only if the owner wants it: it changes the same text. |
| Context sizes of Antigravity helpers and swarm workers | `docs/deferrals.jsonl` `1198-compaction-advice-antigravity-workers` | Task 4 | Keep deferred: `LOW`, and it concerns the same helpers but not the same text. |

## Security & Privacy

- [ ] **New API Route** — not applicable.
- [ ] **New DB Table/Column** — not applicable.
- [ ] **Role-Gated Mutation** — not applicable.
- [ ] **User Input** — not applicable.
- [ ] **PII** — not applicable: the helper snapshot gains only a fingerprint and a number, and stays on the machine.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable.

None — no new routes, DB writes, secrets, or user input. Two points for the build:

- A `RUN` log line is committed with the run's record, so it names the command and never the value of an environment variable.
- The provider's message goes into the run's record through `bkit workflows fail --error-file`, as text and never as an instruction.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** the packages are declared, and the manifest and lockfile are in sync. No package is added.
- [x] **Dependency Versions:** `pnpm bkit:deps:outdated` lists lint-staged 17.7.0 → 17.7.1, oxlint 1.98.0 → 1.99.0, `@types/node` 24.19.5 → 26.6.12, cross-spawn 7.1.2 → 8.0.0 and vite 6.4.6 → 8.4.5. None looks likely to block this build. Node v24.22.2 and pnpm 10.34.9 fit `package.json`.
- [x] **Existing-Solution Search (reuse over duplicate):** the searches are recorded in `Reuse Inventory`.
- [x] **User Context:** the files are readable, and the missing user information is in Q1 to Q4.
- [x] **Project Context:** the relevant `docs/knowledge.jsonl` and `docs/decisions.jsonl` rows are read.
- [x] **Project Documents:** the four documents are assessed in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** This build starts after these six have landed, because it shares files with each. Start it from a `dev` that holds them all:
  - #1316 — Close the build workflow's takeover, verify and plan-convert gaps — https://github.com/cbartens/bkit/issues/1316
  - #1376 — Let the manager decide what Decision order settles and can be undone — https://github.com/cbartens/bkit/issues/1376
  - #1374 — Put a failed run's handover into the next run's input file — https://github.com/cbartens/bkit/issues/1374
  - #849 — Keep local dev synchronized after workflow close — https://github.com/cbartens/bkit/issues/849
  - #1015 — Completeness audit flags 29 of 30 builds and nothing follows — https://github.com/cbartens/bkit/issues/1015
  - #1334 — Owner waits answered through decisions apply are counted as idle — https://github.com/cbartens/bkit/issues/1334

### Conditional

- [x] **Secrets & Env Vars:** not applicable, because nothing new is read.
- [x] **Schema State:** `docs/data-schema.md` describes the helper progress snapshot, which moves to schema 2.
- [x] **Architecture & UI:** checked against `docs/architecture.md` § File placement. No file is added, and there is no UI.
- [x] **Observability:** no engine log line is added, and the existing ones keep the `[bkit-tests]` prefix (`docs/observability.md` § Log Format).
- [x] **Deployments & Setup:** not applicable, because no release, CI or setup behaviour changes.
- [x] **Notifications:** not applicable.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes — engine, prompts and host copies change | `docs/architecture.md` § Package boundaries, § File placement | covered | None |
| Technology | `docs/technology.md` | yes — conventions for sources and tests | `docs/technology.md` § Conventions, § Not used | covered | None |
| Security | `docs/security.md` | yes — text from a provider, private local files, word limits | `docs/security.md` § Untrusted Content & Prompt Injection, § Word ceiling update | covered | None |
| Testing | `docs/testing.md` | yes — new tests and helper accounting | `docs/testing.md` tier tables, § Test data, § Which tier does a behaviour need?, the machine load limit | covered | § Test data says that running work uses up the budget. Task 2 updates it. |
| Data schema | `docs/data-schema.md` | yes — the helper snapshot | the paragraph on helper progress snapshots | covered | It describes schema 1. Task 2 updates it. |
| Observability | `docs/observability.md` | yes — `bkit tests progress` prints a new field | § Log Format | covered | None |
| Design | `docs/design.md` | no — there is no UI | none | none | None |
| Deployments | `docs/deployments.md` | no — no release or CI change | none | none | None |
| Setup | `docs/setup.md` | no — no local setup change | none | none | None |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

There is no database. The plan changes one private file format and the output of one command.

### Data Schema Usage

- **Input (Read):** the helper progress snapshot, and the tests queue as `queue --json` prints it.
- **Output (Write):** the helper progress snapshot. Also a `model-fallback` row in `status.jsonl` through `bkit status row`.

### Data Schema Changes

- **MODIFY:** helper progress snapshot, schema 1 → 2. It gains `extendedMs` (number) and `activity` (text or null, a fingerprint of the checkout). The balance becomes `nowMs - startedMs = creditedWaitMs + chargedMs + extendedMs`.
- **MODIFY:** `bkit tasks currency` output, `tasks[].hunks` → `files[].hunks`. This is command output, not stored data.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| One route after a provider stop | `.bkit/core/workflows/bkit-build.md` | text search for `Interrupted review`, `safeguard`, `turn limit` in the workflows and in `.bkit/instructions.md` | **Interrupted review** covers turn limits and report repair of reviewers; **Failure Path** records the reason | EXTEND | One bullet in the contract list of four workflows, which ends in the existing **Failure Path**. |
| Show that a fixing helper starts a run | `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` | text search for `echo >>`, `exits 81` and `tests changed` in the prompts, and for engine code that reads step logs | each fixing helper already appends `DONE` and `BLOCKED` lines to its own log; the engine code found reads lines that start with `DONE`, `BLOCKED` or `SKILL`, so a `RUN` line changes no result | EXTEND | One more kind of log line in three prompts. |
| Follow activity | `.bkit/core/engine/commands/workflow/tests.ts` | text search for `helperProgressBudget`, `observeHelper`, `creditedWaitMs`; `changedFiles` and `snapshotTree` in `tests-changed.ts` | `helperProgressBudget` credits verified waits; `changedFiles` leaves out everything under `docs/plans/`, so it misses the helper's own report | EXTEND | The same function gains one input and one output field. |
| Own checks of the code helper | `.bkit/core/prompts/bkit-build-plan-tasks.md` | text search for `bkit:gate:static`, `bkit:test:file`, `bkit:lint:file` in prompts, workflows and `package.json` | the scripts `bkit:test:file` and `bkit:lint:file` | EXTEND | One step of the prompt changes and names the existing scripts. |
| Check the model before the start | `.bkit/core/engine/render/hosts.ts` | text search for `swarm(action="models")`, `ANTIGRAVITY_SUBAGENT_PROTOCOL`, `never silently fall back` | the Antigravity `manage` prompt already reads the list for workers | EXTEND | The same host call, added to the helper protocol. |
| One diff per file | `.bkit/core/engine/commands/workflow/tasks.ts` | text search for `currency` and `hunks` in the engine, prompts and docs | the `currency` verb | EXTEND | It gathers the matched paths once and runs the diff once per path. |

## Architecture & Component Changes

No source file is added or deleted. All agent text changes start in `.bkit/core/` or `.bkit/instructions.md`; the copies on the five hosts are generated. The five `manage` prompts are the exception, because they are kept by hand.

**Every copy of the 20-minute helper timer:**

<!-- prettier-ignore -->
| Place | Host | Action |
| --- | --- | --- |
| `.claude/commands/manage.md` § Worker lines | Claude | Task 2, by hand |
| `.cursor/commands/manage.md` § Worker lines | Cursor | Task 2, by hand |
| `.opencode/commands/manage.md` § Worker lines | OpenCode | Task 2, by hand |
| `.agents/skills/manage/SKILL.md` § Worker lines | Codex | Task 2, by hand |
| `.agents/plugins/bkit/skills/manage/SKILL.md` § Worker lines | Antigravity | Task 2, by hand |
| `.bkit/core/workflows/bkit-build.md` § Helper fallback accounting (the budget rule, with no number) | source | Task 2 |
| `.claude/commands/bkit-build.md`, `.cursor/commands/bkit-build.md`, `.opencode/commands/bkit-build.md`, `.agents/skills/bkit-build/SKILL.md`, `.agents/plugins/bkit/skills/bkit-build/SKILL.md` | all five | generated in Task 2 |
| `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` | test snapshot | generated in Task 2 |
| `.bkit/core/.bkit/workflows.md` § Helper fallback accounting, which gains the full command, and its copy `.bkit/workflows.md` | all five | Task 2; the copy is generated |
| `docs/testing.md` § Test data and `docs/data-schema.md` | docs | Task 2 |

These lines carry a similar number for another reason and stay: the `manage` prompts' watch for unfinished artifacts older than 20 minutes (#1355's area) and their 15-20 minutes for a pre-push run, the lock wait in `.bkit/core/.bkit/providers.md`, and the settings value behind it.

**Every copy of `--fallback=bkit:gate:static` for the code helper:**

<!-- prettier-ignore -->
| Place | Host | Action |
| --- | --- | --- |
| `.bkit/core/prompts/bkit-build-plan-tasks.md` (two lines) | source | Task 3 |
| `.claude/agents/bkit-build-plan-tasks.md` | Claude | generated in Task 3 |
| `.cursor/agents/bkit-build-plan-tasks.md` | Cursor | generated in Task 3 |
| `.opencode/agents/bkit-build-plan-tasks.md` | OpenCode | generated in Task 3 |
| `.codex/agents/bkit-build-plan-tasks.toml` | Codex | generated in Task 3 |
| `.agents/plugins/bkit/agents/bkit-build-plan-tasks.md` | Antigravity | generated in Task 3 |
| `.bkit/instructions.md`, the local entry of `bkit-build-plan-tasks` and the clauses `helper-check-identity` and `tests-changed-lock-wait` | source | Task 3 |
| `.bkit/core/.bkit/workflows.md` § Local gate scripts: the rows `bkit:gate:static` and `bkit:gate:changed`, and the **Undeclared** bullet; copy `.bkit/workflows.md` | all five | Task 3; the copy is generated |
| `.bkit/core/.bkit/templates.md`, the bullet on `bkit:gate:changed` that names the gate agents run without it; copy `.bkit/templates.md` | all five | Task 3; the copy is generated |
| `.bkit/core/engine/install/modules/core.ts`, the text of the `gate-changed-script-missing` advice | all five | Task 3 |
| `GATE_CALLERS` in `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | test | Task 3 |

Two uses stay: `ci.test.ts` passes the text only as a sample argument, and `--fallback=bkit:gate:static-unit` belongs to the gap fixer and the two debug fixers, whose job is to clear a red gate.

**Ledger rows:** `1401-provider-stop-own-bullet`, `1401-fixing-helpers-log-each-run`, `1401-load-wait-note-credited`, `1401-helper-budget-restored-by-activity`, `1401-code-helper-runs-no-gate`, `1401-plan-review-2-200-turns`, `1401-antigravity-model-list-check`, `1401-currency-diff-once-per-file`, `1401-diagnosis-prompt-wording`, `1401-wake-manager-on-worker-stall`, `1401-ship-provider-stop-bullet`, `1401-turn-limit-hosts-without-maxturns`

### Database Migrations

None. A helper snapshot lives for one helper, so the change to schema 2 needs no migration either.

### Workflows

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** the file exists.
- A new bullet between **Friction** and **Finish**, with the same words in all four workflows: "**Provider stop:** **If** the model provider stops a helper (a safeguard or policy refusal, not a turn limit) → start the same agent once more in a fresh context, with the same prompt and paths. Before the restart, confirm that the old helper has ended and that no command it started still runs. Stop one only by its process ID. **If** it is stopped again → **Failure Path**, with the provider's message word for word as the error text."
- § Helper fallback accounting: "Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs. Stop one only by its process ID."
- The check before the restart is there because a second helper has already started beside the first one's leftovers. The manager's check names three records of it: `plan-tasks-gate-wait`, `code-step-pending-at-timeout` and `build-gaps-remediate-subagent-returns-pending-while-gate-runs`.

#### [MODIFY] `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/workflows/bkit-design.md`, `.bkit/core/workflows/bkit-plan.md`

- **Existence Check:** the files exist.
- The same **Provider stop** bullet in the same place.

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** the file exists.
- A new clause `workflow-provider-stop` with the four workflows as carriers.
- A new clause `helper-run-log-line` with the three fixing prompts as carriers.
- The clauses and the local entries behind the prompt steps of Tasks 3 and 5.

#### [MODIFY] the five `manage` prompts

- **Existence Check:** the files exist.
- In § Worker lines, the sentence on the 20-minute timer becomes: "Give background helpers a 20-minute budget (one retry): before the helper starts and at each check, run the `bkit tests progress` command in `.bkit/workflows.md` § Helper fallback accounting with `--budget-ms=1200000`. After each check, set the next one at most `remainingMs` later. Stop one only at `remainingMs` 0."
- Find the old sentence by its text, "Give background helpers a 20-minute timer (one retry).", because other builds move the lines.
- `.bkit/core/.bkit/workflows.md` § Helper fallback accounting holds the same check before the restart, and the full command with its five required flags: `--who`, `--checkout`, `--invocation`, `--budget-ms` and `--snapshot`. Every host reads its copy, `.bkit/workflows.md`.
- The sentence that the workflow's own gate and `steps finish` get no kill timer stays.

### Engine

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests.ts`

- **Existence Check:** the file exists.
- The `progress` verb takes a fingerprint of the checkout: `HEAD`, plus the path, size and modification time of each changed or untracked file that Git does not ignore. It leaves out `status.jsonl` and `.lock` under `docs/plans/`, `.bkit/*.jsonl` and the snapshot itself.
- `helperProgressBudget`: a changed fingerprint, or the state `running`, moves all charged time to `extendedMs` and so restores the whole budget. `held`, `unknown` and `ambiguous` without a change stay charged.
- An expired budget wins over later activity: when the previous snapshot already has `remainingMs` 0, nothing restores it. Activity in the interval in which the budget would run out still restores it.
- The verb prints `extendedMs`, and its help text names the new rule.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tasks.ts`

- **Existence Check:** the file exists.
- `currency` prints `tasks: [{task, group, paths, needles}]` and `files: [{path, hunks}]`, with one entry per matched path. It runs `git diff` once per path.

#### [MODIFY] `.bkit/core/engine/install/modules/core.ts`

- **Existence Check:** the file exists.
- The text of the `gate-changed-script-missing` advice says that the fixing helpers run the whole `bkit:gate:static-unit` when `bkit:gate:changed` is not declared. It no longer names `bkit:gate:static`.

### Prompts and host text

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-tasks.md`

- **Existence Check:** the file exists.
- The step that runs `bkit tests changed` becomes: "Run your tasks' `TEST FIRST` files and every other test file you changed, by name, then lint the files you changed and run the repo's typecheck. All must pass."
  - Use `bkit:test:file` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
  - Before each run, append `RUN — {command}` to the log with Bash `echo >>`. The helper timer counts a new log line as progress.
  - Before you set `Verdict`, wait for every run you started to end, or stop it by its process ID. NEVER hand back while one is alive.
- The verdict lines match the step: `PASS` needs the helper's own tests, lint and typecheck to pass, and `FAIL` also holds when one of its own tests fails.
- Types are checked for the whole project, because no script checks single files.
- The step that runs `pnpm bkit:generate` with the helper's name stays.

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, `.bkit/core/prompts/bkit-debug-failure-remediate.md`, `.bkit/core/prompts/bkit-debug-failure-soak.md`

- **Existence Check:** the files exist.
- One new line in the step that runs `bkit tests changed`: "Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`."
- In the gap fixer, the line also covers `pnpm bkit:generate`, the group gate and the holistic gate. Its `-raised` copy is generated from the same prompt.
- The log format under **Output format** names the new entry.
- The debug fixers get no helper name, so `tests progress` never sees their waits or running tests. Their log lines and changed files are their only signs of progress.

#### [MODIFY] `.bkit/core/prompts/bkit-plan-review-2.md`

- **Existence Check:** the file exists.
- `maxTurns: 200`. Only Claude reads this value.
- The step that classifies the risk of each surface gains the sentence "Write each finding to the report as soon as you have it." The later steps still sort the findings and set the counts.

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-current.md`

- **Existence Check:** the file exists.
- The two steps on `currency` say that each task lists its paths, and that the diff of each path is under `files`.

#### [MODIFY] `.bkit/core/engine/render/hosts.ts`

- **Existence Check:** the file exists.
- `ANTIGRAVITY_SUBAGENT_PROTOCOL`: before a `swarm` start, call `swarm` with the action `models` and check that the list holds `<model>-<effort>`. The text says that when "the model list cannot be read", the helper starts as today.
- One sentence follows Q1 and holds the new words "is not on the model list". The owner chose option D. When the missing model is `gemini-4-neon`: use `gemini-4-carbon`, put its ID in the call and the brief, and record both IDs with `bkit status row --type=model-fallback`. For any other model: report the missing ID and leave the role pending.
- With A or D, the fallback runs at the helper's effort but at most high, because Carbon has no higher effort.
- With A or D, the fallback is checked against the same list. When it is missing too, the text says to report both IDs and leave the role pending.
- A killed worker's name cannot be used again, so the sentence on a fresh retry or re-ask gains the words "give a replacement a new `name`". The Antigravity `manage` prompt already says this for workers.
- The words "never silently fall back" stay.

### Cron Jobs & Scheduled Tasks

None

## Supersession Inventory

No whole file is replaced. These parts inside kept files go away.

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `tasks[].hunks` in the output of `bkit tasks currency` | `files[].hunks` | DELETE | Its one reader changes in Task 5. |
| Snapshot schema 1 in `tests.ts` | schema 2 | DELETE | Engine code reads only the current shape. |
| The flat 20-minute timer in the five `manage` prompts | the budget from `bkit tests progress` | DELETE | Two rules for one timer would contradict each other. |
| The code helper's `bkit tests changed` step, its `GATE_CALLERS` row and its catalog mentions | its own tests, lint and types | DELETE | The workflow's gate runs the same checks later: after the group verify, or for the last group in the check of the whole build (Step 10). |
| The clause `helper-check-identity` | the same sentence as a local entry of `bkit-build-plan-gaps-remediate` | DELETE | Only one prompt still carries it, and a clause needs two. |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/data-schema.md` | Helper snapshot schema 2, `extendedMs` and `activity` (Task 2). |
| `docs/testing.md` | § Test data: running work and changed files, log lines included, restore the budget; a budget at 0 stays at 0 (Task 2). |
| `.bkit/core/.bkit/workflows.md` | Index row for **Provider stop** (Task 1), § Helper fallback accounting with the full command (Task 2), § Local gate scripts (Task 3). |
| `.bkit/core/.bkit/templates.md` | The bullet on `bkit:gate:changed`: without that script, the fixing helpers run the whole `bkit:gate:static-unit`, and no helper runs `bkit:gate:static` (Task 3). |
| `.bkit/core/.bkit/prompts.md` | The rows for `bkit-build-plan-tasks`, the three fixing helpers and `bkit-plan-review-2`, and the `maxTurns` tiers (Task 3); the row for `bkit-build-plan-current` (Task 5). |
| `.bkit/core/.bkit/providers.md` | § Antigravity: the check before the start (Task 4). |
| `.bkit/core/.bkit/cli.md` and `docs/capabilities.md` | Generated by `pnpm bkit:generate`. |
| `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/observability.md` | No change: no new component, technology, trust boundary or log prefix. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None | There is no database. |
| **Code** | `git revert` of the build's commits, then `pnpm bkit:generate` | Snapshots open at that moment expire; the helper gets its one retry. |
| **Word limits** | Lower `scripts/gate/bkit-text-ceiling.json` again with the script's `lower` command | The check also fails when the text is shorter than the recorded count. |
| **Risk window** | None | Nothing is deployed. Consumers get the change with the next bkit release. |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

One group holds all five tasks, which is the cap. The tasks name functions, headings and steps, because other builds move the lines.

After an edit to agent text or engine code, `pnpm bkit:generate` rebuilds the copies on the five hosts, `dist/` and the snapshots. Never edit those by hand.

**Word limits:** Tasks 1, 2, 3 and 5 change the word counts, and Task 5, the last of them, holds the raise. The orchestrator makes it after the code step is committed and before the group verify (Step 8 of `bkit-build.md`), because the script counts committed or staged text and the code helper stages nothing:

1. Run `pnpm bkit:text:ceiling update` with the reason. It writes nothing and prints the old and new counts.
2. Get the exact counts approved as Q2 says.
3. Run the command that the script printed, and commit `scripts/gate/bkit-text-ceiling.json`.

The code helper never edits `scripts/gate/bkit-text-ceiling.json`. It logs Task 5 as `DONE` when the rest of the task is done, and names the open raise in that log line. The group verify reports a gap when the raise is missing.

**Integration shape (advice):** One pull request for all five tasks is fine.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Helpers that finish or stop cleanly

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add one recovery route for a helper the provider stops
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection, because the provider's message is outside text
  - **UPDATE:** `.bkit/instructions.md`: the new clause `workflow-provider-stop`, carried by the four workflows
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the **Provider stop** bullet between **Friction** and **Finish**
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same bullet in the same place
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: the same bullet in the same place
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the same bullet in the same place
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: an index row for **Provider stop**, before the **Finish** row
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the new test beside `interrupted reviewers`
  - **DONE WHEN:** a provider stop leads to one restart, then to a recorded reason: build, debug, design and plan carry the bullet word for word, it asks to confirm before the restart that the old helper and its commands have ended, names one fresh start and then the **Failure Path** with the provider's message, and the tests under `interrupted reviewers` still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every workflow routes a helper the provider stopped` fails on the missing "Provider stop" route; the same test also holds the check for leftovers before the restart

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Let the timer follow progress
  - **READ:** `docs/testing.md`: § Test data and the machine load limit
  - **UPDATE:** `helperProgressBudget` in `.bkit/core/engine/commands/workflow/tests.ts`: restore the budget on a changed fingerprint or a running test, but never once it has reached 0
  - **UPDATE:** `progressSnapshot` in `.bkit/core/engine/commands/workflow/tests.ts`: schema 2 with `activity` and `extendedMs`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: the `tests progress` answer prints `extendedMs`, and its help names the new rule
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the budget sentences in § Helper fallback accounting, and the check for leftovers before a restart
  - **UPDATE:** `.claude/commands/manage.md`: the helper timer in § Worker lines becomes the budget from `bkit tests progress`, with the next check at most `remainingMs` later and a pointer to the full command in `.bkit/workflows.md` § Helper fallback accounting
  - **UPDATE:** `.cursor/commands/manage.md`: the same sentence
  - **UPDATE:** `.opencode/commands/manage.md`: the same sentence
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: the same sentence
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: the same sentence
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Helper fallback accounting, with the new rule, the check for leftovers before a restart, and the full `bkit tests progress` command with its five required flags
  - **UPDATE:** `docs/data-schema.md`: snapshot schema 2
  - **UPDATE:** `docs/testing.md`: § Test data, on what uses up and what restores the budget
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: the planned tests; in the existing test `helper budget excludes only the same continuously verified waiter`, change the running part to the restored budget and the unknown part after it to the time charged since then; take `running` out of the existing test `helper budget charges held places running work and unknown observations` and rename it `helper budget charges held places and unknown observations`; move snapshot fixtures to schema 2
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`: no new test; check that `charges an unavailable queue observation before a later verified wait` still sees charged time, and change its fixture only if a file that the fixture writes counts as activity
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the test on the five `manage` prompts
  - **DEPENDS ON:** 1
  - **DONE WHEN:** a helper that makes progress keeps its working time: a changed file, a new report line or a running test restores the whole budget, a lock wait still earns credit, and an idle helper still reaches `remainingMs` 0 and stays there; no `manage` prompt holds a flat 20-minute timer, and each sets the next check at most `remainingMs` later and points to the full command; both § Helper fallback accounting sections ask to confirm before a restart that the old helper and its commands have ended
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `progress extends the timer while the helper is active` fails on a flat limit that runs out although files changed; the same test also holds that an idle helper runs out, and that activity seen after `remainingMs` 0 restores nothing
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `progress counts new report lines but not the run journal` fails on new report lines being charged; the same test also holds that a folder outside Git shows no activity
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a running test restores the helper budget` fails on running time being charged
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a helper snapshot of schema 1 expires` fails on the old snapshot still being accepted with budget left
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every manage prompt takes the helper budget from tests progress` fails on the flat "20-minute timer"; the same test also holds the next check at most `remainingMs` later, the pointer to § Helper fallback accounting, and the five flags and the check for leftovers in that section

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Keep gate runs out of the code helper, log each fixing run and give the plan reviewer enough turns
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, and how single test files are run
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: replace the step that runs `bkit tests changed` with the tasks' own test files plus lint and types, a log line before each run, and no handing back while a run is alive; name the helper's own tests in the `PASS` and `FAIL` lines
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: append `RUN — {command}` to the log before each run of `pnpm bkit:generate`, `bkit tests changed` and the group or holistic gate, and before each run again after exit 81; name the entry in the log format
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-remediate.md`: the same line for `bkit tests changed`, and the entry in the log format
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-soak.md`: the same line for `bkit tests changed`, and the entry in the log format
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-review-2.md`: raise `maxTurns` from 100 to 200, and add "Write each finding to the report as soon as you have it."
  - **UPDATE:** `.bkit/instructions.md`: the new clause `helper-run-log-line`, which the three fixing prompts share; the local entry of `bkit-build-plan-tasks`, its `PASS` and `FAIL` lines included; take that prompt out of `tests-changed-lock-wait`; turn `helper-check-identity` into a local entry of `bkit-build-plan-gaps-remediate`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Local gate scripts, the `bkit:gate:static` and `bkit:gate:changed` rows and the **Undeclared** bullet no longer name the code helper
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: the bullet on `bkit:gate:changed` no longer says that agents run the whole `bkit:gate:static` without it
  - **UPDATE:** `.bkit/core/engine/install/modules/core.ts`: the same correction in the text of the `gate-changed-script-missing` advice
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the rows of the changed prompts in § Models and the index, and the tiers in § `maxTurns` calibration
  - **UPDATE:** `GATE_CALLERS` in `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: drop the code helper's row
  - **UPDATE:** `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: the existing test `every prompt that runs bkit tests changed routes exit 81 to a re-run of the command` expects 3 callers instead of 4
  - **UPDATE:** `ordered` in `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: accept the code helper's own checks before the verdict, and ask for `tests changed … --who=` only in the gap fixer. Its negative cases stay for both prompts: a verdict set before the checks, and a `bkit tests changed` run after the verdict or after the stop line, still fail
  - **UPDATE:** `.bkit/core/engine/audits/workflows/models-table-parity.test.ts`: the new test
  - **DONE WHEN:** the prompt no longer names `bkit:gate:static` or `bkit tests changed` as a command to run, on any of the five hosts; it names the helper's own test files, lint and types, asks for a log line before each run, and forbids handing back while a run is alive; its `PASS` and `FAIL` lines name the helper's own tests; no catalog or advice text says that a helper runs the whole `bkit:gate:static`; the three fixing prompts ask for a `RUN` log line before each run and before each run again after exit 81; the reviewer's prompt and its § Models row both say 200, and the prompt asks to write each finding at once; the group gate step in `bkit-build.md` is unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `the code helper checks its own files and starts no gate` fails on the prompt naming "bkit:gate:static"
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `every fixing helper logs each run before it starts` fails on the missing "RUN — {command}" line; the same test also holds the line after exit 81, and the generate and gate runs of the gap fixer
    - `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` `registers bkit-plan-review-2 in § Models with 200 maxTurns` fails on the limit still being 100; the same test also holds the sentence on writing each finding at once

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Check the helper's model on Antigravity before the start
  - **READ:** `docs/technology.md`: § Conventions, on editing sources and generating the copies
  - **UPDATE:** `ANTIGRAVITY_SUBAGENT_PROTOCOL` in `.bkit/core/engine/render/hosts.ts`: compare the pinned model with the `swarm` model list before the start, then say in one sentence that `gemini-4-carbon` replaces only a missing `gemini-4-neon` (Q1, option D); add "give a replacement a new `name`" to the sentence on a fresh retry or re-ask
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Antigravity, the row on `invoke_subagent` and `swarm`
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: three tests beside `documents swarm 24-char name cap and reactive wait in ANTIGRAVITY_SUBAGENT_PROTOCOL`
  - **DONE WHEN:** a withdrawn `gemini-4-neon` no longer stops the run: the rendered Antigravity text checks the list before the `swarm` start, names `gemini-4-carbon` as its replacement and records both IDs; any other missing model stops the step and is named; Carbon runs at most at high effort, and when it is missing too, the step stops and names both models; an unreadable list starts the helper as today; a replacement gets a new `name`; rendering twice gives the same text
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `the Antigravity instructions check the model list first` fails on the missing check before the start; the same test also holds the new `name` for a replacement
    - `.bkit/core/engine/render/hosts.test.ts` `an Antigravity model that is not offered follows the recorded route` fails on the missing sentence for a model that "is not on the model list"; the same test also holds the limit to high effort, the case where the fallback is missing too, and the stop for a model other than Neon
    - `.bkit/core/engine/render/hosts.test.ts` `an unreadable Antigravity model list starts the helper as today` fails on the missing sentence for when "the model list cannot be read"

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Print each diff once in `bkit tasks currency`
  - **READ:** `docs/architecture.md`: § Package boundaries, on commands and their readers
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tasks.ts`: the `currency` verb prints one `files` entry per changed file, tasks refer to it by path, and the output help matches
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-current.md`: the two steps that read the `currency` output
  - **UPDATE:** `.bkit/instructions.md`: the local entry of `bkit-build-plan-current`, where it repeats those steps
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the index row of `bkit-build-plan-current`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tasks.test.ts`: the new tests; the existing tests `currency matches a task on a moved symbol`, `currency emits no hunk outside the matched set` and `currency judges base...against (origin/dev), not base...HEAD` read the diff from `files` instead of from the task; `currency exits 0 with no hunks when no task matches` also expects an empty `files` list
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the test on how the prompt reads the `currency` output
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: the raise for the words that Tasks 1, 2, 3 and 5 add. The orchestrator applies it after the code step is committed and before the group verify, with the approval that Q2 describes; the code helper never edits this file, logs this task `DONE` without the raise, and names the open raise in that log line
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** the output grows with the number of files, not with files times tasks: a file named by three tasks has one `files` entry, no task holds a diff, no unmatched file is printed, and no match gives an empty `files` list with exit 0; the prompt and its five copies read each diff from `files` by path; after the approved raise, `pnpm bkit:text:ceiling check` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `currency prints a shared file's diff once` fails on the repeated diff
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `currency lists the diff of a matched task under its file` fails on the diff not being listed under its file
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `currency lists no file outside the matched set` fails on the missing list of files, which must hold the matched file and no other
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the plan-currency prompt reads each diff from files by path` fails on the prompt still looking for the diff under each task

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row. This plan has none.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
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

- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script and `bkit check` pass.
- [ ] **Test Synchronization:** no E2E tests exist here. The existing unit and integration tests to change are named in Tasks 2, 3 and 5.
- [ ] **Build Configuration:** the tests sit beside the engine code, and the existing build settings keep them out of `dist/`.
- [ ] **Unit (`tests.test.ts`, `tasks.test.ts`, `hosts.test.ts` and the three workflow audits):** the planned tests pass.
- [ ] **Integration (`tests-lock.integration.test.ts`):** the existing tests on helper progress pass with a real waiting process and a real running test.
- [ ] **Word limits:** `pnpm bkit:text:ceiling check` passes after the approved raise.
- [ ] **Leftover copies:** a text search finds `20-minute timer` in none of the five `manage` prompts, and `--fallback=bkit:gate:static` without `-unit` in no copy of `bkit-build-plan-tasks`. No catalog or advice text says that a helper runs the whole `bkit:gate:static`.
- [ ] **Packed package:** `bkit install`, `bkit upgrade` and `bkit check` pass from the packed tarball in an empty folder outside the repository.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Run `node dist/cli.js tests progress` twice for a test name, and change a file in between. `remainingMs` is back at the full budget.
- [ ] **Step 2:** Run `node dist/cli.js tasks currency` on a plan whose tasks share a changed file. The file's diff appears once.
- [ ] **Step 3:** In Antigravity, start a workflow helper whose model is not on the list. The run names the missing model, or uses and records the fallback you chose.
- [ ] **Step 4:** In the next managed run, read the friction rows. No helper with new files or new log lines was stopped by the timer.
- [ ] **Step 5:** Close the `docs/failures.jsonl` rows `antigravity-model-unavailable` and `currency-duplicate-hunks` after the build.
