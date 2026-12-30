# Brief: group 3 — Challenge round 2 findings (tests)

Plan: Worktree setup fails when pnpm asks to rebuild node_modules Implementation Plan

## Why and what

### Context

[#1367](https://github.com/cbartens/bkit/issues/1367): a resumed build stops with exit 5 when `pnpm install --frozen-lockfile` fails with `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`, because pnpm wants to rebuild `node_modules` and has no terminal to ask in.
Four builds in the v6.4 managed run on 24 and 25 December 2026 each needed a repair by hand, which used up one of the build's limited unstick attempts.

### Narrative

`bkit worktrees setup` prepares the separate checkout (worktree) that a build runs in, and installs its dependencies with `pnpm install --frozen-lockfile`.

**What happens:** when a build resumes, the install can stop with `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`. pnpm wants to delete and rebuild `node_modules`, asks for confirmation, and gives up because there is no terminal to answer in. Setup then ends with exit 5 and the build stops.

**What should happen:** setup lets pnpm rebuild `node_modules` in that worktree and carries on. The folder holds only installed packages, which pnpm can recreate from the lockfile.

**Why pnpm wants to rebuild it:** `node_modules` remembers which package store (pnpm's shared download folder) it was installed from. In the build that was diagnosed, the first install ran inside the Codex sandbox and used a store inside the repo. The resume ran on a host that uses the store in the home folder. The two did not match.

### Success Criteria

- A resumed build whose `node_modules` came from another store finishes `bkit worktrees setup` without help.
- Setup says in its output that it rebuilt `node_modules`, and why.
- Any other install failure still ends with exit 5 on the first try, with pnpm's own error shown.
- `CI` is set only for the repeated `pnpm` call, never for bkit itself.

### Out of Scope

- Letting the Codex sandbox use the store in the home folder, which would remove one cause. Host settings belong to #1282.
- The install in the main checkout (`install` in `.bkit/core/engine/commands/workflow/branches.ts`). Other builds may be using that `node_modules`, so rebuilding it needs its own decision.
- Moving worktrees that already use the store inside the repo.

## Where it fits

- Group 1: Let setup rebuild node_modules — done
  - TASK 1: Repeat the install once when pnpm stops for lack of a terminal — done
  - TASK 2: Remove the workaround from the manager prompts and close the ledger row — done
- Group 2: Challenge round 1 findings — done
  - TASK 3: When only the main checkout holds a `pnpm-workspace.yaml`, the repeated install deletes and rebuilds the main checkout's `node_modules` while other runs use it — done
  - TASK 4: A worktree whose `node_modules` is a link to the main checkout's folder makes setup empty the main checkout's `node_modules` without asking — done
- Group 3: Challenge round 2 findings — this group
  - TASK 5: In a workspace with `sharedWorkspaceLockfile: false`, a package whose `node_modules` links to the main checkout is missed by the new check, so setup still empties the main checkout's folder — open
  - TASK 6: In a workspace with one lockfile per package (`sharedWorkspaceLockfile: false`), a package linked to the main checkout passes the new check, and the repeated install empties the main checkout's `node_modules` for that package — open

### Skills to read

None.

## The work

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** In a workspace with `sharedWorkspaceLockfile: false`, a package whose `node_modules` links to the main checkout is missed by the new check, so setup still empties the main checkout's folder
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1752` · **Round:** 2
  - **DONE WHEN:** `purgedFolders(wt)` also lists the `node_modules` of every folder inside `wt` that holds its own `pnpm-lock.yaml`, whatever the root lockfile names, so `install` does not repeat when one of them resolves outside `wt`. A worktree with no other lockfile gets the same list as today.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `the folders pnpm would empty include a package that has its own lockfile` fails because the list holds only the root `node_modules`, with a root lockfile that names only `.` and a second `pnpm-lock.yaml` in `packages/app`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** In a workspace with one lockfile per package (`sharedWorkspaceLockfile: false`), a package linked to the main checkout passes the new check, and the repeated install empties the main checkout's `node_modules` for that package
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1752` · **Round:** 2
  - **DONE WHEN:** `purgedFolders(wt)` also lists the `node_modules` of every workspace package that the root `pnpm-lock.yaml` does not name, including packages with their own `pnpm-lock.yaml` and packages reached through a link, so `install` returns the first try's exit status, logs the folder and does not repeat when one of them resolves outside `wt`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `an install does not repeat when a package with its own lockfile links outside the worktree` fails because the stub records a second call with `CI=true` and `install` returns 0 (`sharedWorkspaceLockfile: false` in `pnpm-workspace.yaml`, a root lockfile that names only `.`, and the whole `packages/app` folder linked to a scratch folder that holds its own `package.json` and `pnpm-lock.yaml`)

<!-- bkit:task 6 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| An install that stops with the no-terminal error runs once more with `CI=true` and setup passes | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| When the second install fails too, setup exits 5 after exactly two installs | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| Another install error exits 5 after exactly one install | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| An install with a time limit also runs once more, and both tries together stay inside that limit | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| setup does not repeat the install when the workspace file is only in the main checkout | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 3 |
| an install does not repeat when a workspace package folder links outside the worktree | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 4 |
| the folders pnpm would empty are the worktree's own node_modules and each workspace package's | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 4 |
| the folders pnpm would empty include a package that has its own lockfile | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 5 |
| an install does not repeat when a package with its own lockfile links outside the worktree | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |

## Deviations

Run instructions from the manager's brief:

- Allowed files, Task 1: `.bkit/core/engine/commands/workflow/worktrees.ts`, `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`.
- Allowed files, Task 2: the item **Worktree setup without a terminal** in `.claude/commands/manage.md`, `.opencode/commands/manage.md`, `.cursor/commands/manage.md`, `.agents/skills/manage/SKILL.md` and `.agents/plugins/bkit/skills/manage/SKILL.md`, and the closing row in `docs/failures.jsonl`. #1073 has not landed, so all five files apply. Delete the item only after Task 1's check on a real worktree has passed.
- Also allowed: docs that describe the behaviour, `dist/`, other ledger rows that a rule requires, and the run's own plan files.
- Protected edits: none is approved. If you need one, report the file, the exact change and the reason.
- Repeat the install only on `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`, never set `CI=true` on every install.
- Real-worktree check in Task 1: use a scratch repo with its own throwaway worktree and its own pnpm store folder, and remove them afterwards. Never touch the shared store in the home folder. Never use, rebuild or remove the `node_modules` of the main checkout or of any other worktree. If `--store-dir` does not bring up the error, report what you saw before you try a third way.
- The main checkout `/Users/christian/Documents/GitHub/bkit` holds other chats' uncommitted edits. Never touch, stage, stash or revert anything there.
- Forbidden: `git push` (any form), `gh pr create`, `gh pr merge`, `git commit`, `git stash`, `git reset --hard`, `git clean`.
- The shell's directory resets between calls: start every shell call with a `cd` into the working directory, and use absolute paths in file tools.
- No approval prompt appears on this host. bkit's guard refuses some commands once and lets the identical retry through; read the refusal first. Any other refusal is final: report it word for word, and never try the same thing another way.
- Tests may queue for the machine's test lock. Exit 75 or 81 means wait and re-enter under the same run name, not a failure.
- Give each shell call one purpose, avoid stdin waits, and inspect processes by name only (`ps -o pid,comm`, never `ps aux` or `pgrep -fl`). Start each test run once, and check on it instead of starting another.
- Group 2, tests: never link a `node_modules` folder directly in a test file, and never hide such a link from the audit `no-node-modules-symlink.test.ts` behind a variable or a helper. That audit file is protected: do not edit it.
- Group 2, hand check for Task 4 with real pnpm, before the fix (run on 30 December 2026 with commit 049a067e5): the resume exited 0 after a second install, and the scratch main folder was emptied and reinstalled (`marker.txt` deleted, `storeDir` changed from store-a to store-b). Copy this result into the task log.
- Group 2, the same check after the fix, once `dist/` is rebuilt: `X=$(mktemp -d /private/tmp/claude-501/s/015812802514/scratchpad/link1367b.XXXX) && bash /private/tmp/claude-501/s/015812802514/scratchpad/linkcheck-1367.sh "$X" /Users/christian/Documents/GitHub/bkit/.worktrees/1367-worktree-setup-fails/dist/cli.js`. It must print `resume exit 5`, no `rebuilding node_modules` line, `main file list: unchanged` and `marker: keep`. Copy the printed lines into the task log, then remove that one folder.
- Group 2: keep the fix small. One check before the second install, with no new option or setting. Leave the deferral row about `enableGlobalVirtualStore` as it is.
- Group 3: Tasks 5 and 6 are one gap in one function. Close both with one small change in `purgedFolders`, with no new option, setting or dependency (`yaml` is only a development dependency). Do not walk into `node_modules`, `.git` or linked folders; look at what a linked folder itself holds, without descending into it.
- Group 3, tests: the rule on links to `node_modules` from group 2 applies here too. The Task 6 test links the whole package folder.
- Group 3 needs no new hand check with real pnpm.
