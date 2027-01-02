# Brief: group 4 — Challenge round 3 findings (tests)

Plan: Tests in workflows: engine reads the verdict and routes the round Implementation Plan

## Why and what

### Narrative

After each test round, in build and in debug, `bkit steps finish` reads the verdict, scope and failures from the recorded `test-run` row instead of taking them from the workflow. A fix round that makes an earlier failing test pass counts as progress, even when it exposes new failures.

### Success Criteria

- For the build's and debug's test steps (`build-group-gate`, `build-holistic-gate`, `build-run-tests`, and `debug-run-tests`), `bkit steps finish` reads verdict, scope, and failures from the `test-run` row of the same step and attempt, refuses when the row is missing, and rejects `--verdict`; the `--verdict` flag on test steps and `bkit-build.md`'s "Decide `TEST_VERDICT`" lines are gone.
- Progress compares the sets of failing test names against the previous comparable round (not round 1): when at least one test that failed in the previous round now passes ("A fixed, B exposed") and source code changed, the round counts as progress (`closing`), while the existing cap on rounds still ends a loop that goes in circles.
- `bkit-build.md` and `bkit-debug.md` are shorter than before the change, and `.bkit/core/.bkit/workflows.md` is updated in the same change.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Blocking newly skipped, deleted, or silenced tests during workflow test steps | `Exempt` — explicitly declared out of scope in `#1013` § Constraints and non-goals because the owner ordered clean engine verdict reading and round routing ahead of test-quality hardening; no `Success Criteria` or `Derived Test Matrix` row depends on it | Follow-up test-hardening cycle; deferral `1013-test-quality-hardening-post-1013` |

## Where it fits

- Group 1: Derive test-step verdicts from `test-run` rows and judge progress by prior-round failing test sets — done
  - TASK 1: Derive `verdict`, `scope`, and `failures` from active-run `test-run` rows in `bkit steps finish` across build and debug test steps, refusing missing rows and removing `--verdict` on test steps — done
  - TASK 2: Switch `loopProgress` in `counters.ts` to previous-round failing-test set comparison — done
  - TASK 3: Update `bkit-build.md` and `bkit-debug.md` to use engine-derived test verdicts, sync `.bkit/instructions.md` and `scripts/gate/bkit-text-ceiling.json`, and update workflow and integration tests — done
  - TASK 4: Update `.bkit/core/.bkit/workflows.md` and `docs/testing.md`, regenerate `.bkit/core/.bkit/cli.md`, `docs/capabilities.md`, `DETAILS.md`, compiled `dist/`, render snapshots, and host mirrors, and verify drift-free install output — done
- Group 2: Challenge round 1 findings — done
  - TASK 5: An ungated test round reads `stuck` and recommends `stop` when a fix clears some of several failing cases that share one recorded name (3 → 1) — done
- Group 3: Challenge round 2 findings — done
  - TASK 6: A round reads `worse` and recommends `stop` when a fix clears some of several failing cases that share one recorded name and exposes one new failing test (3 → 2) — done
  - TASK 7: A round reads `stuck` and recommends `stop` with no previous count when a `FAIL` that named no test is followed by named failures and no source change (? → 3) — done
- Group 4: Challenge round 3 findings — this group
  - TASK 8: A gated round reads `closing` and keeps the normal fixer when the same static check still fails in the same file, because its recorded name carries the scope label and the rule list (1 → 1) — open

### Skills to read

None.

## The work

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** A gated round reads `closing` and keeps the normal fixer when the same static check still fails in the same file, because its recorded name carries the scope label and the rule list (1 → 1)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:933` · **Round:** 3
  - **DONE WHEN:** `loopProgress` pairs two names of the same static stage in the same file, whatever their scope label or exit code say. Under `1013-fix-round-progress-is-any-earlier-failure-gone`, such a pair counts as fixed only when at least one earlier rule is missing from the later name. A pair with the same rules, or with added rules only, counts as neither fixed nor new, so the replayed rounds read `stuck` with `recommend: stop` and `tier: raised`. A file that no longer fails the stage counts as fixed, and a file that fails it for the first time counts as new. The names of real tests are compared whole, also when a title holds brackets and a colon. The `test-run` rows, the gate scripts and the names shown to agents stay as they are.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress reads a static check that still fails in the same file as unchanged when only its scope label differs or a rule is added` fails on `trend: "closing"` and `recommend: "try-again"` for a gated verify loop with 1 failure named `src/caller.ts > types [in scope by import]: TS2322`, then 1 failure named `src/caller.ts > types [directly changed]: TS2322` and changed code, and for the same loop whose later name lists `TS2322, TS2345`
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress counts a static check's rule that is gone from the same file as an earlier failure gone` fails on a trend line that counts one new failing test, for a gated verify loop with 1 failure named `src/caller.ts > types [in scope by import]: TS2322, TS2345`, then 1 failure named `src/caller.ts > types [directly changed]: TS2322` and changed code

<!-- bkit:task 8 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `loopProgress` marks "A fixed, B exposed" rounds as `closing` (`recommend: "try-again"`) when at least one test from the previous round now passes and source code changed, even if total failure count rose | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 2 |
| `loopProgress` compares failing test sets and counts against the immediately preceding comparable round rather than round 1 | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 2 |
| `loopProgress` marks unnamed-`FAIL`-`test-run`-to-named-tests transitions as `closing` when code changed, and named-tests-to-unnamed-`FAIL` rounds and truncated `failedTests` sets with missing prior names as `unknown` (`recommend: null`) | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 2 |
| `loopProgress` marks unchanged failing test sets with equal counts and zero-source-diff test passes as `stuck`, and strict superset failing test sets as `worse` (except Task 6) | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 2 |
| `loopProgress` handles gated `verify` and `holistic` rounds across gate `FAIL`-to-`PASS` recovery (`failedTests` omitted on `PASS`) beside open verify gaps, gate `PASS`-to-`FAIL` regression, and verify-gap count drops under an unchanged red gate | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 2 |
| `bkit counters progress` keeps the normal fixer when a prior failing test now passes and no test fails again, and raises it when none passes | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 2 |
| loopProgress reads an ungated round as closing when fewer cases of the same failing name fail | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 5 |
| loopProgress reads a round as closing when fewer cases of an earlier failing name fail beside a new failing test | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 6 |
| loopProgress reads an unnamed failure followed by named failures without a source change as unknown | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 7 |
| loopProgress reads a static check that still fails in the same file as unchanged when only its scope label differs or a rule is added | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 8 |
| loopProgress counts a static check's rule that is gone from the same file as an earlier failure gone | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 8 |

## Deviations

Here is your task: finish the build of issue #1013 — Tests in workflows: engine reads the verdict and routes the round, https://github.com/cbartens/bkit/issues/1013. First a short setup check: `node --version`, `pnpm -v`, `vale --version`, `ls .husky/_/pre-push`, and the content of `.bkit/.unavailable` if that file exists. If a tool is missing, stop and say so. You are a cloud worker of managed run #1147, and this message comes from its manager, a Claude Code chat on the owner's computer.

I pushed your branch for you. You build on that branch and push to it. I bring the code back to local `dev`.

First, in this order:

1. `git fetch origin feat/1013-tests-workflows-engine:refs/remotes/origin/feat/1013-tests-workflows-engine dev:refs/remotes/origin/dev`. `git log -1 --format=%H origin/feat/1013-tests-workflows-engine` must print 849e399eeaa4e34e16c2999026341948313bb297. If it does not, stop and say so.
2. `git switch -c feat/1013-tests-workflows-engine --track origin/feat/1013-tests-workflows-engine`. The bkit guard refuses the first switch once: read the refusal, then repeat the identical command.
3. `pnpm install --frozen-lockfile`.
4. Create the file `.git/bkit-outbox/manage/1147/active` in this clone with exactly one line, `1013-tests-workflows-engine`. It tells bkit that this copy belongs to the managed run (owner, "Q104 A"). It is never committed. Write it again after any change of machine.
5. Read `.agents/rules.md` from this branch in full and follow it, including the managed-run worker rules in § Orchestrator Rules.

Then invoke the skill `bkit-build` with the arguments `#1013` and work through it. The feature id is `1013-tests-workflows-engine`. If `fids parse` calls this message ambiguous because it links other issues, the issue is #1013. Work in this clone and adopt this branch; do not make another one, never rebase it and never reset it to `origin/dev`.

**Where it stands.** Another manager's run built this on the owner's computer and stopped on 1 January 2027. That run is over, and you are the only writer now. The plan `docs/plans/202612/1013-tests-workflows-engine-plan.md` has one task group with four tasks. All four are written. The first group check (`build-plan-verify-1-1.md`) found one gap in Task 2, the gap-fix step closed it, and the test-first audit of attempt 2 passed. The run was cut off before group check 2. So resume at Step 9, Plan Verify, group 1, attempt 2, by the workflow's own resume route. Do not write the code again.

- The branch is 41 commits or more behind `dev`. After group 1's gate passes and before Step 10 starts, run `git merge origin/dev --no-edit`. Expect conflicts only in generated files and counts: `.bkit/version`, `DETAILS.md`, `docs/capabilities.md` and `scripts/gate/bkit-text-ceiling.json`. Take `origin/dev`'s copy, then `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, `pnpm bkit:text:ceiling lower` and the graph refresh. For a conflict in code, a workflow or a test, run `@bkit-ship-conflict-resolve`; if that cannot settle it, stop.
- After the merge, `docs/*.jsonl` must equal `origin/dev` plus this branch's own rows. Harvested rows of `.bkit/friction.jsonl` must not come back.
- After the merge, search `bkit-build.md`, `bkit-debug.md` and the tests once more for test-step `steps finish` calls that still pass `--verdict`, `--scope` or `--failures`, because `dev` has moved on since.
- This branch changes the command that finishes test steps, and your clone runs the branch's own engine. So follow the branch's own `bkit-build` text, which no longer passes those flags.

**Questions.** When the workflow reaches the plan review (`PLAN_REVIEW`), check that `Sensitive-file changes` names every protected file the tasks edit, push the plan, post an issue comment and end your turn. The same holds for every question the workflow asks a person: show it word for word. Never record an answer yourself. I record it on the branch and send you the commit. Then:

- Commit only your own `engine-call` rows in `status.jsonl`, fetch, and run `git merge --no-edit origin/feat/1013-tests-workflows-engine`. No restore, stash or reset.
- Read the answer with `bkit decisions answers` and go on.
- Never extend an approved `Sensitive-file changes` list: that cancels the approval.

**Already approved by the owner:**

- Pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are on the branch ("Q18 A", https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870). Do not change that file. I remove the lines before the code lands.
- Your own checks may add fix tasks, within limits (decision `1206-builds-may-add-fix-tasks-within-limits` in `docs/decisions.jsonl`, by the owner): only in files already approved for this issue, plus test checks tied to text that the plan removes, each replaced by an equal one. No check loosened, no exit code beyond the signed plan. Name every fix task in your closing comment.
- The plan review: "Q2 A" (30 December 2026), recorded in `build-decision-1-1.md`. It approves exactly the files under `Sensitive-file changes` in the plan. The workflow word limit only goes down.

**Allowed files:** those in the plan's tasks, their tests, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Generated files may change exactly as the generators write them. Anything else: stop and report the file, the exact change and the reason. Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.

**This machine:** it runs as `root` and has no `direnv`. The repo's own test commands handle both through `scripts/ci/bkit-test-powers.mjs`, so put no prefix in front of them. Auto mode may refuse `pnpm bkit:generate`: then report it, and I run it on the owner's computer. If a gate is red only because of the machine, start no repair round: commit, push, name the tests in a comment and stop.

**Secrets and processes**, for you and every agent you start:

- Never run `env`, `printenv`, `set` or `export -p` in a way that prints values. Check a key only as `set` or `unset`.
- Inspect processes by name only (`ps -o pid,comm`), and stop only a process that your own script started.
- Delete only by a full literal path, never through a variable.

**Pushing:**

- Push after the plan step is settled, after each finished task's commit and after the passed task group: `git push origin feat/1013-tests-workflows-engine`, alone in its command. Push only that branch. The bkit guard holds the first push once: repeat it unchanged.
- The hook must print `trial branch — bkit:gate:min instead of the full gate`. If it does not, let the run finish and report it.
- If a check refuses a push, do not push again without a fix, and never skip the checks. If the remote branch holds a commit you do not have, stop and report it.

**The ending:** go on through the holistic gate and the Build Challenge rounds, push, and stop before Step 12, the full test run. I repeat it on the owner's computer, where the build also ends.

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.

**Working rules:**

- `gh pr`, `gh issue` and GitHub Projects calls are blocked here. Use the GitHub MCP tools where a step prints `tracker.done: false` or exits 80.
- A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file inside the same turn.
- Start every agent that a step names, in the foreground, several at once where the step says parallel. If one cannot start, stop and report the exact error.
- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- Report any refusal word for word, and never try the refused thing another way.
- Before verify, read every doc sentence you added or changed once more against the code, whole. Another build lost four rounds to single wrong sentences.
- Whenever you stop, for any reason, first post an issue comment on #1013 titled "Cloud build stopped" that says why. I see your pushes and comments, but not that your session went idle. At the end its title is "Cloud build handed to the owner's computer", with the pushed SHA.
