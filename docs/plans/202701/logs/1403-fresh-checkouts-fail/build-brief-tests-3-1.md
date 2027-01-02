# Brief: group 3 — Challenge round 1 findings (tests)

Plan: Fresh checkouts fail their first gate because setup is incomplete Implementation Plan

## Why and what

### Context

[#1403 — Fresh checkouts fail their first gate because setup is incomplete](https://github.com/cbartens/bkit/issues/1403). Tasks 1, 3 and 4 are open, and task 2 is done (`ed08117af`, `0e6adebaa`, `af288d0d7`). The four short-check lines in `.husky/pre-push` on this branch stay unchanged (owner, ["Q18 A"](https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870)), and the manager removes them before the code lands.

### Narrative

A run in a new checkout can fail before any code is written, because something its first check needs is missing.

1. **Workspace packages are not built.** `bkit worktrees setup` installs dependencies and stops there. In a repo whose packages import each other's build output, the first type check or test fails.
2. **Gates do not load the env files.** The pre-push hook starts the gate through direnv (the tool that loads a folder's env files). A gate started from an agent's shell does not, so tests that check env values fail before they test anything.
3. **A secret that is set can be reported as missing.** The build's code prompt tells the agent to log BLOCKED for a missing secret, and does not name the direnv check that would find it.
4. **A run without worktrees refuses to start on `dev`.** Design, plan and build stop instead of switching to the feature branch. Ship already switches. This affects cloud sessions that start on `dev`.

### Success Criteria

- A project can name one setup script, and a new worktree runs it after the install. A failing script fails the setup with its output. In a debug run, and in a build resumed in its existing worktree, setup prints the script's last output lines, says that it failed, and goes on (owner, 2 January 2027: "Q159 B.1"). A script that could not start still fails every setup.
- A gate that bkit starts loads the same env files as the pre-push hook.
- The code prompt checks direnv before it reports a secret as missing.
- Design, plan and build without worktrees start on `dev` by switching to the feature branch when the checkout is clean.
- The files that bkit's own Step 1 writes do not make a clean `dev` unclean, also in a project whose ignore file does not cover `tmp/`.

### Out of Scope

- `pnpm` asking to rebuild `node_modules` on a resumed run. #1367 covers it.

## Where it fits

- Group 1: A checkout that is ready for its first check — done
  - TASK 1: Run a declared setup script in a new worktree — done
  - TASK 2: Start gates through direnv — done
  - TASK 3: Check direnv before reporting a missing secret — done
  - TASK 4: Switch from `dev` to the feature branch when there are no worktrees — done
- Group 2: bkit's own files on a clean `dev` — done
  - TASK 5: Do not count bkit's own Step 1 files against a clean `dev` — done
- Group 3: Challenge round 1 findings — this group
  - TASK 6: A debug run can never start on a package that does not compile, because the failing setup script ends setup with exit 5 — open
  - TASK 7: The setup script runs without the `.envrc` variables when setup starts from an agent's shell, so a package build that checks its environment fails setup — open
  - TASK 8: Design, plan or build without worktrees switches the checkout away from `dev` while another feature's debug run is working in place there — open

### Skills to read

None.

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** A debug run can never start on a package that does not compile, because the failing setup script ends setup with exit 5
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:2850` · **Round:** 1
  - **DONE WHEN:** the owner chose this on 2 January 2027 ("Q159 B.1"). In a debug run, and in a build resumed in its existing worktree, a declared script that fails no longer stops setup: setup logs the script's last output lines, says that `bkit:worktree:setup` failed, and exits 0. The next setup runs the script again. A new worktree for design, plan, build or ship still exits 5 with the output. A script that could not start still exits 6 in every run, which the debug test also asserts. The help text of exit 5 and the paragraph on `bkit:worktree:setup` in `.bkit/core/.bkit/workflows.md` say so
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a debug setup goes on when the declared script fails and logs its output` fails on exit 5 instead of 0
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a build resumed in its own worktree goes on when the declared script fails` fails on exit 5 instead of 0

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** The setup script runs without the `.envrc` variables when setup starts from an agent's shell, so a package build that checks its environment fails setup
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1804` · **Round:** 1
  - **DONE WHEN:** `runSetupScript` starts the script with the variables that `loadGateEnv` returns for the worktree. When they cannot be loaded, the script does not start, and setup exits 6 and logs the reason `loadGateEnv` gives. A project without `.envrc`, a cloud session and CI behave as now, and `install` is unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `setup runs the declared script with the variables of the project's .envrc` fails on the script seeing the variable unset (local runtime, `CI` empty, a stub direnv whose `exec` adds the variable)

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Design, plan or build without worktrees switches the checkout away from `dev` while another feature's debug run is working in place there
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:2601` · **Round:** 1
  - **DONE WHEN:** before design, plan or build leaves `dev`, setup makes the same check as `openSharedRecord`: when another feature has a shared-checkout record and a live or fresh workflow lock, setup exits 13, names that feature, and the checkout stays on `dev`. A record whose run is over does not block the switch. Ship's own switch is unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a run without worktrees does not leave a dev that another live run works on` fails on exit 0 and the checkout on `feat/{fid}` instead of exit 13 on `dev` (the other run's lock ignored and its status log committed, so `dev` is clean)

<!-- bkit:task 8 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Setup runs the declared script after the install, and fails when the script fails | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| A run without worktrees switches from a clean `dev` to the feature branch | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 4 |
| A run without worktrees on a `dev` with uncommitted changes refuses and names the changed files | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 4 |
| After the real `issues comment` step, a run without worktrees switches to the feature branch in a project that does not ignore `tmp/` | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 5 |
| One more untracked file in `tmp/` is refused, and only that file is named | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 5 |
| a debug setup goes on when the declared script fails and logs its output | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |
| a build resumed in its own worktree goes on when the declared script fails | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |
| setup runs the declared script with the variables of the project's .envrc | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 7 |
| a run without worktrees does not leave a dev that another live run works on | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 8 |

## Deviations

Run instructions from the manager of managed run #1147, word for word. The newest block comes first and wins.

## With the owner's answer Q159 B.1 (Tasks 6, 7 and 8)

What B.1 means: in a debug run, and in a build resumed in its existing worktree, a failing setup script no longer stops setup. Setup prints its last lines, says clearly that it failed, and goes on. A new worktree for design, plan, build or ship still exits 5. A script that could not start still stops every run with exit 6.

Limits:
- Only these files: `.bkit/core/engine/commands/workflow/worktrees.ts` and its help text, its compiled copy in `dist/`, `.bkit/core/.bkit/workflows.md`, `.bkit/workflows.md`, the hash in `.bkit/version`, and new tests in `worktrees.integration.test.ts` with no existing assertion loosened. A fix that the build's own checks still need is covered only inside these files and this behaviour. Anything else: stop and post it.
- The next setup must run a failed script again.
- Keep the edits in `worktrees.ts` small, because #1004 and #1416 change the same file.

## With the fix task (Task 5)

1. **bkit's own Step 1 files make a clean `dev` unclean** (`worktrees.ts`, the `leavesDev` check on `git status --porcelain`). Step 1 of design, plan and build writes `tmp/bkit-comment-{hash}.md` before setup runs, and a failed comment also writes `.bkit/friction.jsonl`. In a project whose `.gitignore` does not cover `tmp/`, setup then refuses a clean `dev` with exit 7 and names bkit's own file, so a cloud session there can still not start.
   - Leave exactly these out of this one check, and only when they are untracked: `tmp/bkit-comment-*.md` and `.bkit/friction.jsonl`. Everything else stays refused: other files in `tmp/`, other untracked files, and a tracked `.bkit/friction.jsonl` with changes.
   - `git status --porcelain` shortens an untracked folder to `?? tmp/`, so ask for every file (`--untracked-files=all`), and read file names with `-z` if you have to compare them.
   - The message of a refusal names only the files that caused it.
   - Ship's own check in the same file stays as it is, and so do `main`, a detached checkout and debug.
   - Tests: a new case in the block of Task 4 runs the real `issues comment` step and then setup, in a project whose ignore file does not cover `tmp/`, and ends on `feat/{fid}`. A second case has one more untracked file in `tmp/` and is refused, naming only that file. No existing assertion changes.
   - Say it in one sentence where `.bkit/core/.bkit/workflows.md` describes a clean `dev`.
2. **Overview:** `.bkit/core/.bkit/README.md:26-30` lists what setup does and leaves out the script. Add one line after the install line, and let the upgrade write the copy (rule `Keep current`).

Approved for this task, beyond the plan's list, by the manager on 2 January 2027: these edits in `worktrees.ts`, its integration test, `workflows.md`, `README.md`, their installed copies, `.bkit/version` and `dist/`. Keep the edit in `worktrees.ts` small, because #1004 changes the same file. If the fix needs any other file, flag or exit code, stop and post it.

## With the plan review answer

Limits of this answer:
- It covers only the files and changes listed under `Sensitive-file changes` in the plan. Any other protected file, and any entry in a list of exceptions of a test or check, is a new question: stop and post it.
- `main`, a detached checkout and a `dev` with uncommitted changes stay refused. Only design, plan and build on a clean `dev` switch. Debug and ship behave as today.
- No existing assertion changes. That includes the two cases in `worktrees.test.ts` that expect exit 7 on `dev`: the titles and comments may change, as Task 4 says.
- When the setup script fails, the next setup must run it again. Cover that in the test for Task 1.
- Word limit: first stage the edits, then run `pnpm bkit:text:ceiling check`. If it refuses, run `pnpm bkit:text:ceiling update --reason "#1403: the code prompt checks direnv before it reports a secret as missing" --manager-issue 1403` and follow what it prints, for exactly the added words, at most 48. This replaces the plan's line that tells you to send the counts first. Put the old and new counts in your next comment. Anything above 48 words: stop.
- Keep the edits in `worktrees.ts` to the places the plan names, because #1004 changes the same file.

It is a manager's answer (`by: manager`, assumed), never the owner's. Do not tick the box `Breaking Changes confirmed`.

## From the first brief

- Task 2 is done: keep it ticked, and change nothing in it. Build no more than tasks 1, 3, 4, the fix task 5 and, since the owner's answer, tasks 6, 7 and 8.
- bkit itself stays free of any app stack.
- #1004 (branch `feat/1004-workflows-one-start`) and #1453 change the same files. Change only the lines that your tasks need, and add tests in blocks of their own.
- `.husky/pre-push`: pushes of this branch run the short checks, through four added lines that are already on the branch. Do not change that file and do not remove the lines. A reviewer who flags them: answer with https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870.
- Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.
- Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `git stash`, `git reset --hard`, `git clean`, `git rebase`.
- This machine runs as `root` and has no `direnv`. The tests on this branch already handle both, so put no prefix in front of test commands.
- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- Inspect processes by name only (`ps -o pid,comm`), and send a stop signal only to a process that your own script started.
- Report any refusal word for word, and never try the refused thing another way.
