## Session Prompt — this run's, newer than everything below

/bkit-build #1403

Here is your task: build the open tasks of issue #1403 — Fresh checkouts fail their first gate because setup is incomplete, https://github.com/cbartens/bkit/issues/1403. First a short setup check: `node --version`, `pnpm -v`, `vale --version`, `ls .husky/_/pre-push`, and the content of `.bkit/.unavailable` if that file exists. If a tool is missing, stop and say so. You are a cloud worker of managed run #1147, and this message comes from its manager, a Claude Code chat on the owner's computer.

I cut your branch from `dev` and pushed it for you. You build on that branch and push to it. I bring the code back to the owner's local `dev`.

First, in this order:

1. `git fetch origin feat/1403-fresh-checkouts-fail:refs/remotes/origin/feat/1403-fresh-checkouts-fail dev:refs/remotes/origin/dev`. `git log -1 --format=%H origin/feat/1403-fresh-checkouts-fail` must print e9609072649a3d9e76bd0799d03e444add11e5a3. If it does not, stop and say so.
2. `git switch -c feat/1403-fresh-checkouts-fail --track origin/feat/1403-fresh-checkouts-fail`. The bkit guard may refuse the first switch once: read the refusal, then repeat the identical command.
3. `pnpm install --frozen-lockfile`.
4. Read `.agents/rules.md` from this branch in full and follow it, including the managed-run worker rules in § Orchestrator Rules.
5. Before the first bkit command, and again after any change of machine, write `1403-fresh-checkouts-fail` as the only line of `<git-common>/bkit-outbox/manage/1147/active` (`git rev-parse --path-format=absolute --git-common-dir` prints `<git-common>`). Never commit it.

Then invoke the skill `bkit-build` with the arguments `#1403` and work through it. The feature id is `1403-fresh-checkouts-fail`. There is no plan file: the issue's own task blocks are the plan, and the workflow converts them. If `fids parse` calls this message ambiguous because it links other issues, the issue is #1403. Work in this clone and adopt this branch; do not make another one, never rebase it and never reset it to `origin/dev`.

**What to build:** tasks 1, 3 and 4 of the issue. Task 2 is done (`ed08117af`, `0e6adebaa`, `af288d0d7`): keep it ticked, and change nothing in it. The newest comments win over the description. Build no more than these three tasks:

- **Task 1:** `bkit worktrees setup` runs the `package.json` script `bkit:worktree:setup` after the install, when a project declares it. A failing script fails the setup with its output. A project without the script sees no change. bkit itself stays free of any app stack.
- **Task 3:** `bkit-build-plan-tasks.md` carries the existing clause `Check secrets first`, word for word, through the shared-wording route in `.agents/rules.md` § Repo Authoring.
- **Task 4:** design, plan and build without worktrees leave a clean `dev` for the feature branch, the way ship already does. With uncommitted changes the run still refuses and names the files. Reuse ship's code instead of adding a second copy.

**Overlap, to keep small:** #1004 (branch `feat/1004-workflows-one-start` on GitHub) moves Step 1 of all workflows into one command and changes `worktrees.ts`, and it lands soon. Read its version of the code that Task 4 touches first. If #1004 already gives Task 4 its result, stop and tell me instead of building it twice. #1453 changes `bkit-build-plan-tasks.md` too. Change only the lines that your tasks need, and add tests in blocks of their own.

**Protected edits:** the owner has approved none for these three tasks. The convert step tends to write `None` under `Sensitive-file changes`: list every protected file that the tasks change, generated copies and `.bkit/version` included, one line each with the exact change. At `PLAN_REVIEW`, push the plan and end your turn without recording an answer. If nothing is protected, say so in the plan and in your comment.

**Word limit:** if `pnpm bkit:text:ceiling` refuses, do not run the command it prints. Send me the old and new counts and the added sentences.

What the owner decided, in the words the manager has on record: 29 December 2026, "Q18 A" (https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870): pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are already on the branch. Do not change that file and do not remove the lines. I remove them before the code lands. A reviewer who flags them: answer with that link.

Questions: a moved line or a renamed helper is yours to correct. Anything that changes behaviour, a protected file, a promise of the issue or a task's goal is not, and the same holds for every question the workflow asks a person: push the branch, post an issue comment with each question word for word, and end your turn. Never record an answer yourself. I record it on the branch from the owner's computer and send you the commit. You fetch it, merge it with `--ff-only`, read it with `bkit decisions answers` and go on.

Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.

Pushing:

- Push after the plan, after each passed task group and before you end a turn: `git push origin feat/1403-fresh-checkouts-fail`, alone in its command. Push only that branch. The bkit guard holds the first push once: repeat it unchanged.
- The hook must print `trial branch — bkit:gate:min instead of the full gate`, or show that it ran `bkit:gate:min`. If it does not, let the run finish and report it.
- If a push is refused twice, or GitHub holds a commit that you lack, stop and report the failing check and the error text. Never skip the checks.

The ending: go on through the holistic gate, the Build Challenge and Step 12 — Run Tests. If Step 12 fails only because of the cloud machine, stop with no repair round. Once Step 12 passes, stop before Step 15 — Summary, because bkit closes a cloud build by opening a pull request. Push, and title the last comment `Cloud build handed to the owner's computer`, with the pushed SHA.

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.

Working rules:

- `gh pr`, `gh issue` and GitHub Projects calls are blocked here. Use the GitHub MCP tools where a step prints `tracker.done: false` or exits 80.
- A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file inside the same turn.
- This machine runs as `root` and has no `direnv`. The tests on this branch already handle both, so put no prefix in front of test commands.
- Start every agent that a step names, in the foreground, several at once where the step says parallel. If one cannot start, stop and report the exact error.
- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- Inspect processes by name only (`ps -o pid,comm`), and send a stop signal only to a process that your own script started.
- Report any refusal word for word, and never try the refused thing another way.
- Whenever you stop, for any reason, first post an issue comment on #1403 titled `Cloud build stopped` that says why. I see your pushes and comments, but not that your session went idle.

## Issue description — oldest

### Narrative

A run in a new checkout can fail before any code is written, because something its first check needs is missing.

1. **Workspace packages are not built.** `bkit worktrees setup` installs dependencies and stops there. In a repo whose packages import each other's build output, the first type check or test fails.
2. **Gates do not load the env files.** The pre-push hook starts the gate through direnv (the tool that loads a folder's env files). A gate started from an agent's shell does not, so tests that check env values fail before they test anything.
3. **A secret that is set can be reported as missing.** The build's code prompt tells the agent to log BLOCKED for a missing secret, and does not name the direnv check that would find it.
4. **A run without worktrees refuses to start on `dev`.** Design, plan and build stop instead of switching to the feature branch. Ship already switches. This affects cloud sessions that start on `dev`.

### Success Criteria

- A project can name one setup script, and a new worktree runs it after the install. A failing script fails the setup with its output.
- A gate that bkit starts loads the same env files as the pre-push hook.
- The code prompt checks direnv before it reports a secret as missing.
- Design, plan and build without worktrees start on `dev` by switching to the feature branch when the checkout is clean.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The project declares no setup script | Setup behaves as today |
| `.envrc` exists and direnv is missing or has not been allowed | The gate stops and names the command to run |
| The checkout on `dev` has uncommitted changes | The run still refuses, and names the changed files |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| Setup runs the declared script after the install, and fails when the script fails | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` |
| A gate starts through `direnv exec` when `.envrc` exists | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` |
| The push gate starts through `direnv exec` when `.envrc` exists | unit | `.bkit/core/engine/commands/ci/push-gate.test.ts` |
| A run without worktrees switches from a clean `dev` to the feature branch | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: A checkout that is ready for its first check
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Run a declared setup script in a new worktree
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.ts`: after the install, run the `package.json` script `bkit:worktree:setup` when it exists
  - **UPDATE:** `.bkit/core/.bkit/workflows.md` § Local gate scripts: describe the script
  - **DONE WHEN:** a repo that builds its packages in that script passes its first type check
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `setup runs the declared script and reports its failure` fails on the script not being run
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [x] **TASK 2:** Start gates through direnv
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts` and `.bkit/core/engine/commands/ci/push-gate.ts`: use `direnv exec .` when `.envrc` exists
  - **READ:** `.bkit/templates/.husky/pre-push`: how the hook does it
  - **DONE WHEN:** a gate sees the same variables from an agent's shell and from the hook
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a gate starts through direnv when .envrc exists` fails on the direct start
    - `.bkit/core/engine/commands/ci/push-gate.test.ts` `the push gate starts through direnv when .envrc exists` fails on the direct start
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Check direnv before reporting a missing secret
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: carry the `Check secrets first` clause
  - **READ:** `.bkit/core/prompts/bkit-design-spike.md`: it already carries the clause
  - **DONE WHEN:** both prompts hold the same clause
  - **TEST FIRST:** n/a — text only an agent reads
<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Switch from `dev` to the feature branch when there are no worktrees
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.ts`: give design, plan and build the switch that ship has
  - **DONE WHEN:** a cloud session that starts on a clean `dev` can run all three
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a run without worktrees leaves a clean dev for its branch` fails on the refusal
<!-- bkit:task 4 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Assumption:** the script is called `bkit:worktree:setup`, in line with the other `bkit:` scripts a project owns.
- **Sensitive files:** task 2 changes how gates start, so the owner approves the exact edit.

### Out of Scope

- `pnpm` asking to rebuild `node_modules` on a resumed run. #1367 covers it.

### How often

13 times in total up to 29 December 2026: unbuilt packages 9, gates without direnv 3, the secret 1. The refusal on `dev` comes from the October audit and has no count. Priority follows that count.

### How it was found

The October and December 2026 friction audits, from recorded runs and reading the code.

### References

**Audit reports:** docs/audits/202612/friction.md (findings friction-15, friction-22, friction-52, friction-123)

- #843 — Friction triage: https://github.com/cbartens/bkit/issues/843
- #1367 — Worktree setup fails when pnpm asks to rebuild node_modules: https://github.com/cbartens/bkit/issues/1367
- `docs/failures.jsonl` keys `fresh-worktree-packages-not-built`, `gate-started-without-direnv`, `code-prompt-blocked-without-direnv-probe`, `no-worktree-run-refuses-to-start-on-dev`

## Issue comment — posted 2027-01-02T07:00:04.000Z

## Another gate started without the env files, 2027-01-02

This is problem 2 in the description, and task 2 is the fix.

**What happened:** in a consumer, a build agent started `bkit:gate:changed` through `bkit tests run` from a shell that had not loaded `.envrc`. The run failed on the environment, not on the change.

<!-- prettier-ignore -->
|  | Earlier run, same gate | This run |
| --- | --- | --- |
| Time, start to finish | about 43 minutes | about 48 minutes |
| `Invalid environment variables` in the log | 22 | 78 |
| Two largest unit test suites that failed | 77 of 77 and 205 of 205 files pass | 43 of 77 and 7 of 205 files fail |

The 22 in the earlier run did not fail any test file in those two suites.

**Why nothing stopped it sooner:** #922 made the pre-push hook load `.envrc` and stop within seconds when it can't. `bkit tests run` has no such step, so the formatting and lint checks all ran before the first test hit the missing settings.

**Two things task 2 has to handle**, found while drafting it:

1. **Tokens.** The hook removes the keys named in `.bkit/.env` before it runs the gate. Loading direnv again inside the gate brings them back, so the gate start must not add them.
2. **Missing commands.** `direnv exec . <missing command>` exits 1, not 127. If the gate command itself is wrapped, a command that could not run is reported as a failed test.

`bkit tests changed` starts gates through the same function (`runGateUnderLock` in `junit.ts`), so a fix there covers all three callers, not only the two files the task names.

Moved to the v7 milestone at the owner's request.

## Issue comment — posted 2027-01-02T07:20:21.000Z

## Task 2 is done: gates load `.envrc`

Committed on local `dev` as `ed08117af`, not pushed yet. The owner approved the edit.

- **What changed:** a gate that bkit starts on a local machine gets the variables of the repo's `.envrc`, whatever shell started bkit. If direnv is missing or refuses to load the file, the gate does not start. That counts as "could not run", not as a failed test, and the log says what to fix.
- **Different from the task text:** the change is in `runGateUnderLock` (`junit.ts`, with a new `gate-env.ts`), not in `tests.ts` and `push-gate.ts`. It covers both of those and `bkit tests changed`. It reads the variables out of direnv instead of wrapping the gate command, so a missing command still exits 127. bkit's own tokens are never added.
- **Checked:** 468 tests in the five affected suites, 588 rule tests, and the built command in a fresh scratch repo with the real direnv. The full gate has not run; the pre-push hook runs it.
- **Known gap:** direnv reports success for an `.envrc` with a syntax error, so that gate still starts. The pre-push hook has the same gap.

Tasks 1, 3 and 4 are still open.

## Issue comment — posted 2027-01-02T09:38:33.000Z

## One of two red tests from task 2 is repaired

**Corrected:** the first version of this comment said that both were repaired. The entry on the list of helper files was not approved, so it is out again (Q153 below).

On local `dev`, not pushed. It belongs to task 2 (`ed08117af`, gates load `.envrc`).

- **Repaired (`0e6adebaa`):** `gate-env.ts` held the text `process.stdout.write`, which command sources may not contain. It now prints the variables with `node -p`. What a gate receives is unchanged: both ways give the same variables, through the real direnv too, with about 306 KB of test data.
- **Still red:** the test that wants every file in the `commands` folder to export a command. It waits for Q153.

Tasks 1, 3 and 4 stay open.

## Issue comment — posted 2027-01-02T09:39:38.000Z

Answered: A Approve, by owner, 2 January 2027 10:11Z (his words: "Q153 A, Q152 A")

# Q153: may `gate-env.ts` be listed as "contains no command" in `conventions.test.ts`?

[#1403 — Fresh checkouts fail their first gate because setup is incomplete](https://github.com/cbartens/bkit/issues/1403)

**Background.** Task 2 (`ed08117af`, gates load the repo's `.envrc`) added the helper file `.bkit/core/engine/commands/workflow/gate-env.ts`. A test wants every file in the `commands` folder to export a command, except the helper files named in its list `HELPER_SOURCES`. The new file is not on the list, so the test is red on local `dev`. These two lines would be added, and nothing else:

```ts
  // The environment a local gate starts with, loaded from `.envrc`, read by `junit.ts`.
  path.join("commands", "workflow", "gate-env.ts"),
```

**Why you decide:** the entry exempts one file from a check. You decided the same kind of question for #894 with "Q121 A".

**My mistake:** I had already approved and committed this entry myself (`0e6adebaa`, local `dev`, not pushed). I have taken it back out with the next commit. The second red test of the same file is repaired without an exemption, and that stays.

- **A) Approve the two lines.**
- **B) No entry.** The code of `gate-env.ts` moves into `junit.ts`, the only file that uses it. Nothing is exempted, but the file grows by about 75 lines and the tests move too.

**I recommend A** — step 7 of `Decision order`: it follows your "Q121 A", and the list already holds helpers of the same kind. **Cost:** one more file that this check does not look at.

**What it holds up:** the whole-build tests of [#1453 — Ask before adding unrequested machinery; build fewer rare bug fixes](https://github.com/cbartens/bkit/issues/1453), then #1340 and the push, and the last test run of [#894 — Show the group start line and each worker's newest progress](https://github.com/cbartens/bkit/issues/894). Every other build needs it at its next merge of `dev`. **If unanswered:** both keep waiting, and the other builds go on.

**Reply in the manager chat:** `Q153 A`
