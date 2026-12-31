# Brief: group 5 — Planned tests the build took over

Plan: Launchers load only the user's own `.bkit/.env` Implementation Plan

## Why and what

### Context

`bkit cursor`, `bkit opencode` and `bkit antigravity` load `.bkit/.env` before they start the host, and the file can name the program to start. Four open MEDIUM rows in `docs/deferrals.jsonl` (from the security review of #1395) show how a cloned repo can still get its own file loaded. This plan closes them (issue #1435).

### Narrative

`bkit cursor`, `bkit opencode` and `bkit antigravity` load `.bkit/.env` before they start the host. They must load only the user's own file, never one that came with a cloned repo. #1395 — Git calls without an output limit can pass a cut list as complete (https://github.com/cbartens/bkit/issues/1395) made that check stricter. Its security review found four older MEDIUM points in the same code that it left out of scope.

The four rows, all with keys starting `1395-git-calls-without-challenge-out-of-goal-bkit-core-engine-commands-launch-ts-`:

<!-- prettier-ignore -->
| Row | What happens today |
| --- | --- |
| `66-8daab8b1` and `66-b888f4b1` (one case) | The repo ships `.bkit` as a Git submodule, and its `.bkit/.env` loads. |
| `48-d18aa085` | The repo tracks the file under a `.bkit` spelled with U+212A for `k`. The disk treats it as the same name, Git's `:(icase)` does not, and the file loads. |
| `85-7c3d2499` | The warning says only `git rm --cached`. A user who follows it gets the repo's file loaded on the next launch. |

One rule settles the first three rows: the repo tracks something that **is**, on disk, `.bkit` or `.bkit/.env`. The last row is warning text.

The owner added a fifth case at the plan review: a `.bkit` submodule that stays on disk after the user leaves the branch that brought it. Nothing tracks it then, but the folder still holds its own `.git`.

### Success Criteria

- The launchers load `.bkit/.env` only when it is the user's own file.
- When they ignore the file, the warning says why and what the user should do with it. This holds for every warning that ignores the file, including "git could not list".
- A user's own, untracked `.bkit/.env` still loads as today, inside and outside a Git repo: also without Git, in a worktree (where `.bkit/.env` is a link straight to the main checkout's file), in a repo that is a submodule of another, and through a folder whose path holds a symbolic link.
- The launchers follow one link only: a `.bkit/.env` straight to the `.bkit/.env` at the root of another checkout of this repo, judged there by the same rule.
- One rule covers the submodule and other-spelling cases, the tracked file and the tracked link, with no special case for each.
- A `.bkit/.env` in a real `.bkit` folder that holds its own `.git` is ignored, with a warning that says to look at the folder and delete it when the user did not make it.

### Out of Scope

- Any file beyond `launch.ts`, its two test files, the matching sentences in `docs/security.md` and `.bkit/core/.bkit/providers.md`, and the rebuilt copies.
- The two OPEN rows with `challenge-low` for `launch.ts` are not part of this build.

## Where it fits

- Group 1: Load only the user's own `.bkit/.env` — done
  - TASK 1: Replace the name and mode checks with one on-disk identity rule and refuse a leftover submodule (closes rows `66-8daab8b1`, `66-b888f4b1`, `48-d18aa085`) — done
  - TASK 2: Make every warning that ignores the file say what to do next (closes row `85-7c3d2499`) — done
  - TASK 3: Update the two docs and rebuild the copies — done
- Group 2: Challenge round 1 findings — done
  - TASK 4: A cloned repo tracks `.bkit` as a link to `tools/conf/kit`; the user finds the file harmless, runs the printed `git rm --cached -- '.bkit'`, and a later pull puts `BKIT_CURSOR_BIN` in the tracked file behind the link, which `bkit cursor` then loads and starts with no warning — done
  - TASK 5: A hostile branch is checked out in the main checkout; `bkit cursor` started in any worktree follows the worktree's `.bkit/.env` link to that tracked file, loads it with no warning and starts the program it names — done
  - TASK 6: A user checks out a hostile branch and runs `git reset main` to review it as uncommitted changes; the branch's `.bkit/.env` stays on disk untracked, `git status` hides it because it is gitignored, and the next `bkit cursor` loads it with no warning — accepted by owner — done
  - TASK 7: The printed command holds a listed path that Git reads as a pattern, or one with a control character that reaches the terminal — done
  - TASK 8: A `GIT_*` variable in the shell changes what the launcher's Git listing returns, and a tracked `.bkit/.env` loads — done
- Group 3: Challenge round 2 findings — done
  - TASK 9: A hostile branch in the main checkout tracks `.bkit/.env` as a link to `../.git/index` and a file whose name holds the line `BKIT_CURSOR_BIN=…`; `bkit cursor` started in any worktree follows both links, reads that line out of Git's own index file and takes the program to start from it, with no warning — gaps carried by TASK 14 — done
  - TASK 10: A user renames a folder above the repo by letter case only (`Code` to `code`) after making a worktree; a hostile branch in the main checkout then tracks `.bkit/.env`, and `bkit cursor` started in that worktree loads it with no warning — done
  - TASK 11: A hostile branch in the main checkout makes `.bkit/.env` a link whose text goes up (`..`) from a second link; `bkit cursor` started in a worktree checks one file, opens another, and loads the branch's tracked file with no warning — done
  - TASK 12: A hostile branch in the main checkout tracks `.bkit` or `.bkit/.env` as a link to a file that Git ignores, such as one from an installed package; the main checkout refuses it, and `bkit cursor` in any worktree loads it with no warning — gaps carried by TASK 14 — done
  - TASK 13: The launcher loads a tracked file with no warning when Git cannot open the repo that holds it, or when an older Git takes the start folder for a bare repo — gaps carried by TASK 14 — done
- Group 4: Load only two shapes of `.bkit/.env` — done
  - TASK 14: Load a real `.bkit/.env`, or a link straight to the one of another checkout of this repo — done
  - TASK 15: One warning for every link that bkit does not follow — done
  - TASK 16: Links to other places are ignored, and advice names the right folder — done
- Group 5: Planned tests the build took over — this group
  - TASK 17: Take over `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder` from TASK 15 — open
  - TASK 18: Take over `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder` from TASK 15 — open

### Skills to read

None.

## The work

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** Take over `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder` from TASK 15
  - **DEPENDS ON:** 16
  - **DONE WHEN:** `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder` fails until TASK 16's code exists: build-plan-tasks in group 4 changed the recorded planned test from TASK 15 at blob 89f5a0767cde754a1e3321281b9bc69dd9302045

<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->

- [ ] **TASK 18:** Take over `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder` from TASK 15
  - **DEPENDS ON:** 16
  - **DONE WHEN:** `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder` fails until TASK 16's code exists: build-plan-tasks in group 4 changed the recorded planned test from TASK 15 at blob 89f5a0767cde754a1e3321281b9bc69dd9302045

<!-- bkit:task 18 end -->

### Earlier tasks this group depends on

- TASK 16 (group 4, done): Links to other places are ignored, and advice names the right folder
