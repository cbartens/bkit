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
- Setup removes only the worktree's own `node_modules`, and only when it is a real folder and not a link. Files outside the worktree survive every case.
- The repeated install gets the same environment as the first: bkit adds no `CI` to it, and its own environment is not changed.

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
  - **UPDATE:** `install` in `.bkit/core/engine/commands/workflow/worktrees.ts`: replace the `CI=true` repeat. On `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`, read `path.join(wt, "node_modules")` with `lstat`. When it is a real folder, log that `node_modules` is rebuilt and why, remove that folder only, and run the same command once more with the same environment as the first try, without adding `CI`. When it is a link or does not exist, do not repeat: log one line that says which of the two it is, and return the first try's status. When the removal fails, log the reason and return the first try's status. The time limit covers both tries and the removal: return 124 without a second try when no time is left after the removal. Correct the comments that describe the old way.
  - **DELETE:** `purgedFolders` in `.bkit/core/engine/commands/workflow/worktrees.ts`: it only served the check that predicts pnpm's folders
  - **DELETE:** `rebuildLeaves` in `.bkit/core/engine/commands/workflow/worktrees.ts`: the same
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`: the tests step removes four tests of this build that describe the old way, with the `purgedFolders` import and the `workspaceWorktree` helper that only they use: `setup repeats the install with CI=true when pnpm has no terminal` (the first test below replaces it), `setup does not repeat the install when the workspace file is only in the main checkout`, `an install does not repeat when a workspace package folder links outside the worktree`, and `the folders pnpm would empty are the worktree's own node_modules and each workspace package's`. The owner approved this with Q10 A.
  - **DONE WHEN:** `install` removes the worktree's own real `node_modules` and repeats once without `CI`; it never removes or predicts any other folder; `purgedFolders` and `rebuildLeaves` are gone from the source, the tests, `docs/` and `dist/`; the tests below pass; and `dist/` is rebuilt from the source
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `setup removes its own node_modules and repeats the install without CI when pnpm has no terminal` fails because the second call gets `CI=true` and still finds `node_modules` (the first call of the stub leaves a real `node_modules` in the worktree; each call records `CI` and whether `node_modules` exists; setup exits 0, its output says that `node_modules` is rebuilt and that pnpm had no terminal, and bkit's own `CI` is unchanged)
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `setup exits 5 when the repeated install fails too` fails because the second of the two calls gets `CI=true` — TASK 1's test, taken over because this task changes the environment that it asserts
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `an install with a time limit repeats once inside the same limit` fails because the second of the two calls gets `CI=true` — TASK 1's test, taken over for the same reason
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `an install does not repeat when the worktree has no node_modules` fails on a second call (exactly one call, the first try's status, and a log line that names `node_modules`)

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** In a workspace with one lockfile per package (`sharedWorkspaceLockfile: false`), a package linked to the main checkout passes the new check, and the repeated install empties the main checkout's `node_modules` for that package
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1752` · **Round:** 2
  - **UPDATE:** `docs/testing.md`: in § Key test files, make the `worktrees.integration.test.ts` row describe the new repeat, with no `CI=true` and no `purgedFolders`
  - **UPDATE:** `docs/failures.jsonl`: append the row with key `worktree-pnpm-store-flips-between-hosts-purge-no-tty` again with `bkit ledgers append`, still `CLOSED`, with a `summary` and `remediation` that describe the new repeat
  - **UPDATE:** `docs/deferrals.jsonl`: read the three rows whose key starts with `1367-worktree-setup-fails-challenge-low-`. Close each one that the new repeat resolves, with `bkit ledgers append` and the evidence. Check the two `enableGlobalVirtualStore` rows with the real pnpm first, and leave a row open when the check does not settle it.
  - **READ:** `.bkit/jsonl.md`: § Updating a Row, for the same-`key` append
  - **DEPENDS ON:** 5
  - **DONE WHEN:** a folder outside the worktree is untouched in each test below; the current rows of this feature in `docs/` name no `CI=true` as bkit's way; and the task log records a run with the real pnpm, in its own throwaway folder with its own stores, with this branch's `dist/cli.js` and `CI` unset: a normal project and a normal workspace finish `bkit worktrees setup` with exit 0 after the no-terminal error, and a worktree whose root `node_modules` is a link ends with exit 5 with every file behind the link still there
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `setup does not repeat the install when node_modules is a link` fails because the log does not say that `node_modules` is a link (the link points to a scratch folder outside the worktree that holds a file; setup exits 5 after exactly one call, and the link, the folder and the file are still there)
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `removing node_modules keeps a file outside the worktree that a link inside it points to` fails because `node_modules` is still there on the second call (one link to a file and one to a folder with a file, both outside; both files keep their content)
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `an install does not repeat when node_modules cannot be removed` fails on a second call (`fsFaults.refuseRemove` refuses the removal; exactly one call, the first try's status, and a log line with the reason)

<!-- bkit:task 6 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Another install error exits 5 after exactly one install | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| An install that stops with the no-terminal error runs once more, without `CI` and after the worktree's real `node_modules` is gone, and setup passes | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 5 |
| When the second install fails too, setup exits 5 after exactly two installs | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 5 |
| An install with a time limit also runs once more, and both tries together stay inside that limit | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 5 |
| An install in a worktree with no `node_modules` stops after one try and says why | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 5 |
| When `node_modules` is a link, setup exits 5 after exactly one install and the folder behind the link is untouched | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |
| A file outside the worktree that a link inside `node_modules` points to survives the removal | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |
| When `node_modules` cannot be removed, the install is not repeated and the log says why | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |

### Planned tests taken over from earlier tasks

- TASK 5 `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `setup exits 5 when the repeated install fails too` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
- TASK 5 `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `an install with a time limit repeats once inside the same limit` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
