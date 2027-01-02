# Brief: group 2 — bkit's own files on a clean `dev`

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

- A project can name one setup script, and a new worktree runs it after the install. A failing script fails the setup with its output.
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
- Group 2: bkit's own files on a clean `dev` — this group
  - TASK 5: Do not count bkit's own Step 1 files against a clean `dev` — open

### Skills to read

None.

## The work

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Do not count bkit's own Step 1 files against a clean `dev`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.ts`: the `leavesDev` check of `worktreesCommand` asks git for every untracked file (`--untracked-files=all`, read with `-z`) and leaves out exactly `tmp/bkit-comment-*.md` and `.bkit/friction.jsonl`, only when they are untracked. Everything else stays refused, and the message names only the files that caused the refusal. Ship's own check, `main`, a detached checkout and debug stay as they are
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: one sentence where a clean `dev` is described
  - **UPDATE:** `.bkit/core/.bkit/README.md`: one line after the install line in the list of what setup does
  - **UPDATE:** `.bkit/workflows.md`: re-rendered copy
  - **UPDATE:** `.bkit/README.md`: re-rendered copy
  - **UPDATE:** `.bkit/version`: the hashes of those copies
  - **UPDATE:** `dist/commands/workflow/worktrees.js`: rebuilt by `pnpm build`
  - **DEPENDS ON:** 4
  - **DONE WHEN:** in a project whose ignore file does not cover `tmp/`, the real `issues comment` step followed by setup ends on `feat/{fid}`, also when the comment failed and wrote `.bkit/friction.jsonl`; one more untracked file in `tmp/` exits 7 and the message names only that file; a tracked `.bkit/friction.jsonl` with changes exits 7; no existing assertion changes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a run without worktrees leaves a dev that holds only the files of its own first step` fails on the refusal
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a run without worktrees refuses one more untracked file in tmp and names only that file` fails on the refusal naming the folder and not the file

<!-- bkit:task 5 end -->

### Earlier tasks this group depends on

- TASK 4 (group 1, done): Switch from `dev` to the feature branch when there are no worktrees — `.bkit/core/engine/commands/workflow/worktrees.ts`, `.bkit/core/engine/commands/workflow/worktrees.test.ts`, `.bkit/core/.bkit/workflows.md`, `.bkit/workflows.md`, `.bkit/version`, `dist/commands/workflow/worktrees.js`, `docs/testing.md`

### Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | One sentence on the files that do not count against a clean `dev` (task 5) |
| `.bkit/core/.bkit/README.md` | One line on the setup script in the list of what setup does (task 5) |

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Run a declared setup script after the install | `.bkit/core/engine/commands/workflow/worktrees.ts` | `grep -rn "scriptCommand"`, `grep -rn "readPackageJson"`, `git grep "install("`, `pnpm` lifecycle scripts (from memory) | `install()` and its inner runner; `scriptCommand` in `shared/package-manager.ts`; `readPackageJson` in `shared/package-json.ts`. A `pnpm` lifecycle script runs on every install, also outside worktrees | EXTEND | Setup reuses the two shared helpers and the runner that logs a failure's last lines |
| Leave a clean `dev` for the feature branch | `.bkit/core/engine/commands/workflow/worktrees.ts` | `grep -n "switch\|refusing to work in place"` in the file and in #1004's branch | Ship's adopt-mode switch; `addWorktree` (branch source order); `worktreeBase` | EXTEND | Ship's switch also serves design, plan and build on `dev` |

### Architecture entries

#### [MODIFY] `.bkit/core/engine/commands/workflow/worktrees.ts`

- The setup script step (task 1) and the switch from `dev` (task 4).

## Deviations

Run instructions from the manager of managed run #1147, word for word. The newest block comes first and wins.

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

- Task 2 is done: keep it ticked, and change nothing in it. Build no more than tasks 1, 3, 4 and the fix task 5.
- bkit itself stays free of any app stack.
- #1004 (branch `feat/1004-workflows-one-start`) and #1453 change the same files. Change only the lines that your tasks need, and add tests in blocks of their own.
- `.husky/pre-push`: pushes of this branch run the short checks, through four added lines that are already on the branch. Do not change that file and do not remove the lines. A reviewer who flags them: answer with https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870.
- Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.
- Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `git stash`, `git reset --hard`, `git clean`, `git rebase`.
- This machine runs as `root` and has no `direnv`. The tests on this branch already handle both, so put no prefix in front of test commands.
- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- Inspect processes by name only (`ps -o pid,comm`), and send a stop signal only to a process that your own script started.
- Report any refusal word for word, and never try the refused thing another way.
