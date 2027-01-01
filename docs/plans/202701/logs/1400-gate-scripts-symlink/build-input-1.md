## Session Prompt — this run's, newer than everything below

/bkit-build #1400

The setup check is accepted. Here is the real task: build issue #1400 — Gate scripts pass without running when called through a symlink, https://github.com/cbartens/bkit/issues/1400. You are a cloud worker of managed run #1147, and this message comes from its manager, a Claude Code chat on the owner's computer.

I cut your branch from `dev` and pushed it for you. You build on that branch and push to it. I bring the code back to the owner's local `dev`.

First, in this order:

1. `git fetch origin feat/1400-gate-scripts-symlink:refs/remotes/origin/feat/1400-gate-scripts-symlink dev:refs/remotes/origin/dev`. `git log -1 --format=%H origin/feat/1400-gate-scripts-symlink` must print e259d11a239b35f648996f47f33f6de72052c804. If it does not, stop and say so.
2. `git switch -c feat/1400-gate-scripts-symlink --track origin/feat/1400-gate-scripts-symlink`. The bkit guard refuses the first switch once: read the refusal, then repeat the identical command.
3. `pnpm install --frozen-lockfile`.
4. Read `.agents/rules.md` from this branch in full and follow it, including the managed-run worker rules in § Orchestrator Rules.

Then invoke the skill `bkit-build` with the arguments `#1400` and work through it. The feature id is `1400-gate-scripts-symlink`. The issue text holds the spec with three tasks in one group: convert it, do not widen it. Work in this clone and adopt this branch; do not make another one, never rebase it and never reset it to `origin/dev`.

What the owner decided, in the words the manager has on record:

- 29 December 2026, 21:26 UTC: "Q18 A" (https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870): pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are already on the branch. Do not change that file and do not remove the lines. I remove them before the code lands. A reviewer who flags them: answer with that link.
- 30 December 2026, 07:17 UTC: "Q57 A" (https://github.com/cbartens/bkit/issues/1400#issuecomment-8213239547): all three changes to the check scripts, in exactly the files that comment lists.
- 30 December 2026, 12:16 UTC: "Q73 A" (https://github.com/cbartens/bkit/issues/1400#issuecomment-8220365047): the same start check in `scripts/ci/bkit-test-powers.mjs`, line 49.

The protected edits, complete. Write them into the plan's `Sensitive-file changes`, each with its exact change, before the plan review:

- Start check compares the real path (`fs.realpathSync(process.argv[1])`), nothing else changes:
  - in `.bkit/templates/scripts/ci/`: `bkit-check-accepted-divergences.mjs`, `bkit-check-capstone.mjs`, `bkit-check-dependency-audit.mjs`, `bkit-gate-changed.mjs`, `bkit-test-awake.mjs`, `bkit-unit-budget.mjs`, `lanes/bkit-resolve-push-base.mjs`
  - in `.bkit/templates/scripts/cleanup/`: `bkit-tmp-prune.mjs`
  - in `scripts/ci/`: `bkit-check-capstone.mjs`, `bkit-check-dependency-audit.mjs`, `bkit-test-awake.mjs`, `bkit-test-file.mjs`, `bkit-test-powers.mjs`, `lanes/bkit-resolve-push-base.mjs`
  - `scripts/cleanup/bkit-tmp-prune.mjs`, `scripts/gate/bkit-gate-changed.mjs`, `scripts/harvest/bkit-harvest.mjs`
- Both copies of `bkit-gate-changed.mjs`: a test file that a passing `related` run has reported is left out of `named`. If `related` fails or reports no file list, `named` runs everything, as today.
- Both copies of `slop-scan.config.json`: ignore `docs/plans/**/spike/**`.

The issue text names no `bkit-test-file.mjs`, `bkit-test-powers.mjs` or `bkit-harvest.mjs`; the two answers above add them. Every other place that already compares real paths stays as it is, and so do `tests/experiments/` and `tests/fixtures/`.

At the plan review, do not record an answer yourself. Push the branch, post an issue comment that names everything in the plan or its protected files that the lines above do not cover (or `nothing`), and end your turn. I record the owner's answer on the branch from the owner's computer and send you the commit. You fetch it, merge it with `--ff-only`, read it with `bkit decisions answers` and go on. Never extend the list `Sensitive-file changes` after that: it cancels the approval.

Limits:

- A gate must never check less than today. The proof for Task 2: a test file runs at least once in every case, also when `related` passes for only some of its files. Test the case where the report is missing, empty or incomplete.
- A start check that cannot resolve its path (the file was removed while it ran) must not turn into a silent pass.
- Keep the own copies and the shipped copies in step where `dogfood-templates.test.ts` compares them.
- Overlap: #1316, #1334 and #849 have landed and are in your branch, so read the lines as they are now. #1440 is waiting to change `.husky/pre-push`, `package.json` and both `bkit-test-awake.test.mjs`. Change only the lines your tasks need, and add tests in blocks of their own.
- Raise no word limit. If one would have to go up, stop and report the exact old and new counts and the added sentences.
- Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.

Allowed files: those in the plan's tasks, their tests, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. An existing test that an approved edit breaks may follow it, if every assertion that does not state the old behaviour stays: name it in your next comment and go on. Anything else: stop and report the file, the exact change and the reason.

The known test problems of this machine (it runs as `root`, and it has no `direnv`) are solved on this branch by #1399, so put no prefix in front of test commands. If a gate is still red only because of the machine, start no repair round: commit, push, name the tests in a comment and stop. I repeat that gate on the owner's computer.

You and every agent you start: inspect processes by name only (`ps -o pid,comm`), never with `args` or `command`, `ps aux` or `pgrep -fl`, and send a stop signal only to a process that your own script started, by the number the start call returned.

Pushing:

- Push after the plan step is settled and after each passed task group: `git push origin feat/1400-gate-scripts-symlink`, alone in its command. No timestamp or other command in the same call: a plus sign after the push text matches the pattern that blocks force pushes. Push only that branch. The bkit guard holds the first push once: repeat it unchanged.
- The hook must print `trial branch — bkit:gate:min instead of the full gate`. If it does not, let the run finish and report it.
- If a check refuses a push, do not push again without a fix, and never skip the checks. If the cause is outside your allowed files, stop and report the failing check and the error text.
- If the remote branch holds a commit you do not have, stop and report it.

The ending: go on through the holistic gate and the Build Challenge rounds, push, and stop before Step 12, the full test run. I repeat it on the owner's computer, where the build also ends. No pull request, no roadmap row, no write to `dev` on GitHub, no other branch.

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.

Working rules:

- `gh pr`, `gh issue` and GitHub Projects calls are blocked here. Use the GitHub MCP tools where a step prints `tracker.done: false` or exits 80.
- A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file inside the same turn.
- Start every agent that a step names, in the foreground, several at once where the step says parallel. If one cannot start, stop and report the exact error.
- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- At any other question that needs a person, show it word for word and end your turn. The manager answers.
- Report any refusal word for word, and never try the refused thing another way.
- Whenever you stop, for any reason, first post an issue comment on #1400 that says why. I see your issue comments, but not that your session went idle. At the end its title is "Cloud build handed to the owner's computer", with the pushed SHA.

Keep a short list for #1293 as you go and put it in the last comment: the time at each workflow step, how long each push took, each agent you started and whether its report came back in the same turn, every refusal, and every step that did not fit a branch cut from local `dev`.

## Issue description — oldest

### Narrative

Three faults in the check scripts and settings bkit ships as templates.

1. **A gate can pass without running (`HIGH`).** Each script runs its main part only when the path it was called by equals its own path. Node resolves symlinks in one of the two and not in the other. So a script called by its full path through a symlinked folder does nothing and exits 0, and the gate reads as passed. Calls by relative path work.
2. **The changed-files gate runs some tests twice.** `bkit-gate-changed.mjs` first runs the tests that import a changed file (`related`), then the tests that name one (`named`). A test that does both runs in both.
3. **Throwaway spike code reaches the gates.** A design spike keeps its probe code under the plan's log folder. The slop and dead-code checks read it there and refuse the push.

### Success Criteria

- Every shipped script with this start check runs its main part when it is called through a symlinked folder, by full or relative path.
- A test file that a passing `related` run has already reported does not run again in `named`.
- The shipped slop settings ignore `docs/plans/**/spike/**`, and the template guide says to add the same folder to the dead-code tool.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The script is imported by a test or another script | The main part does not run, as today |
| The `related` run fails or reports no file list | `named` runs every file it found, as today |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| Each template script with a start check runs its main part through a symlinked folder | contract | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` |
| A test that both imports and names a changed file runs once | unit | `scripts/gate/bkit-gate-changed.test.mjs` |
| The shipped slop settings ignore the spike folder | contract | `.bkit/core/engine/audits/templates/templates-content.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Shipped gate scripts and settings
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Compare real paths in every start check
  - **UPDATE:** `.bkit/templates/scripts/ci/`: `bkit-gate-changed.mjs`, `bkit-test-awake.mjs`, `bkit-check-accepted-divergences.mjs`, `bkit-check-capstone.mjs`, `bkit-check-dependency-audit.mjs`, `bkit-unit-budget.mjs` and `lanes/bkit-resolve-push-base.mjs`: use `fs.realpathSync(process.argv[1])` in the start check
  - **UPDATE:** `.bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs`: the same
  - **UPDATE:** bkit's own copies under `scripts/ci/`, `scripts/cleanup/` and `scripts/gate/`: the same
  - **READ:** `.bkit/templates/scripts/secrets/bkit-secrets.mjs`: its start check already does this
  - **DONE WHEN:** no template or own copy compares an unresolved `process.argv[1]`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every template script with a start check runs through a symlinked folder` fails on a script that exits 0 without output
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Run each test file once in the changed-files gate
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` and `scripts/gate/bkit-gate-changed.mjs`: leave files that a passing `related` run reported out of the `named` batch
  - **DEPENDS ON:** 1
  - **DONE WHEN:** a test that imports and names a changed file runs once, and a failed `related` run leaves `named` unchanged
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `a test reported by related is left out of named` fails on the second run
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Keep spike code out of the slop and dead-code checks
  - **UPDATE:** `.bkit/templates/slop-scan.config.json` and `slop-scan.config.json`: ignore `docs/plans/**/spike/**`
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: say to add the same folder to the dead-code tool's ignore list
  - **DONE WHEN:** probe code in a spike folder raises no slop finding
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `slop settings ignore the spike folder` fails on the missing pattern
<!-- bkit:task 3 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Sensitive files:** these scripts and settings are gates, so the owner approves the exact edits before they are made. Task 2 changes which checks run.

### Smallest fix

Task 1 alone removes the false pass. Tasks 2 and 3 touch the same files and settings.

### How often

Each of the three was recorded once: 3 times in total up to 29 December 2026.

**Decided (owner, 2026-12-30):** the priority is `High`, although the count alone would give `Low`.

### How it was found

The December 2026 friction audit. The false pass was reproduced with a two-line copy of the start check. The other two come from recorded runs and reading the code.

### References

**Audit reports:** docs/audits/202612/friction.md (findings friction-7, friction-48, friction-54)

- #843 — Friction triage: https://github.com/cbartens/bkit/issues/843
- `docs/failures.jsonl` keys `symlink-entrypoint-noop`, `gate-runs-tests-twice`, `spike-code-reds-gates`

## Issue comment — posted 2026-12-29T23:46:55.000Z

**Priority raised from `Low` to `High`**

The owner decided this on 30 December 2026. The count alone would give `Low`, because each fault was recorded once. But a gate that passes without running shows no error, so the real number is probably higher.

The board and the section "How often" in the issue text are updated. The scope and the tasks are unchanged.

## Issue comment — posted 2026-12-30T07:11:19.000Z

Answered: A All three, by owner, 30 December 2026, 07:17 UTC

## Q57 — May the build change bkit's check scripts exactly as listed here?

**Background.** This issue fixes three faults in the check scripts that bkit ships. The worst one: a check that is called through a symbolic link (a folder that only points to another folder) does nothing and still reports a pass.

**Why you decide.** These files decide what counts as a pass, so you approve the exact changes before the build starts.

**The exact changes**

1. **Start check (Task 1).** Each script compares the path it was called by with its own path. In future it compares the real path on disk, with `fs.realpathSync(process.argv[1])`. Nothing else in the scripts changes. The files:
   - Shipped, in `.bkit/templates/scripts/ci/`: `bkit-check-accepted-divergences.mjs`, `bkit-check-capstone.mjs`, `bkit-check-dependency-audit.mjs`, `bkit-gate-changed.mjs`, `bkit-test-awake.mjs`, `bkit-unit-budget.mjs`, `lanes/bkit-resolve-push-base.mjs`
   - Shipped, in `.bkit/templates/scripts/cleanup/`: `bkit-tmp-prune.mjs`
   - bkit's own copies: `scripts/ci/bkit-check-capstone.mjs`, `scripts/ci/bkit-check-dependency-audit.mjs`, `scripts/ci/bkit-test-awake.mjs`, `scripts/ci/bkit-test-file.mjs`, `scripts/ci/lanes/bkit-resolve-push-base.mjs`, `scripts/cleanup/bkit-tmp-prune.mjs`, `scripts/gate/bkit-gate-changed.mjs`
   - `scripts/harvest/bkit-harvest.mjs`: the same line. The issue does not name this file. It is bkit's own and is not shipped.
2. **No test twice (Task 2).** Both copies of `bkit-gate-changed.mjs` leave a test file out of the second test stage when the first stage has already run it and passed. If the first stage fails, the second one runs everything, as today.
3. **Spike code (Task 3).** Both copies of `slop-scan.config.json` ignore `docs/plans/**/spike/**`, the throwaway code of a design. Your decision to move that code to `tmp/bkit/` is built later with [#1382 — Keep run logs out of Git; save what resume, stats and harvest need](https://github.com/cbartens/bkit/issues/1382). Until then it still lies in this folder.

**A) All three.** The false pass is gone, long test runs get shorter, and spike code no longer blocks a push.

**B) Only the start check.** The false pass is gone. Tests still run twice, and spike code can still block a push.

**I recommend A** (`Decision order` step 4, goal "Quality code out"). No check gets weaker: every test still runs once. The test runs of this managed run took 20 to 40 minutes each today, so the second change also saves real time.

**Meanwhile:** this build can start in a free cloud place as soon as [#1435 — Close the remaining gaps in how host launchers load .bkit/.env](https://github.com/cbartens/bkit/issues/1435) and [#1399 — Get a code push through the full checks from every cloud host](https://github.com/cbartens/bkit/issues/1399) have landed on local `dev`.

Reply in the manager's chat: `Q57 A`

## Issue comment — posted 2026-12-30T12:08:34.000Z

Answered: A Yes, the same line in this file too, by owner, 30 December 2026, 12:16 UTC

## Q73 — May the build also correct the start check in `scripts/ci/bkit-test-powers.mjs`?

**Background.** With `Q57 A` you approved one corrected line in a fixed list of check scripts: https://github.com/cbartens/bkit/issues/1400#issuecomment-8213239547. After your answer, the first part of [#1399 — Get a code push through the full checks from every cloud host](https://github.com/cbartens/bkit/issues/1399) landed on local `dev`. It added `scripts/ci/bkit-test-powers.mjs`, the script that starts bkit's own tests without two of `root`'s file powers. It carries the same faulty line.

**The fault, checked today.** Called by its full path through a linked folder, the script starts nothing, prints nothing and exits 0. That reads as "tests passed". `package.json` calls it by a relative path, and that way it works, so no test run has been skipped by this.

**The exact change.** Line 49 compares the real path on disk, with `fs.realpathSync(process.argv[1])`, as in the other scripts. Nothing else in the file changes. It is bkit's own file and is not shipped.

**Why you decide.** The recorded answer to Q57 says that any other change to a check is a new question.

**A) Yes, the same line in this file too.**

**B) No.** The other scripts are corrected and this one keeps the fault. The issue's `DONE WHEN` ("no template or own copy compares an unresolved `process.argv[1]`") is then not met.

**I recommend A** (`Decision order` step 7: it follows Q57 A).

**What it holds up:** nothing today. #1400 starts in the cloud after #1435 has landed and `dev` is pushed.

Reply in the manager's chat: `Q73 A`
