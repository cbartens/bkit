# Brief: group 4 — Load only two shapes of `.bkit/.env` (tests)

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
- Group 4: Load only two shapes of `.bkit/.env` — this group
  - TASK 14: Load a real `.bkit/.env`, or a link straight to the one of another checkout of this repo — open
  - TASK 15: One warning for every link that bkit does not follow — open
  - TASK 16: Links to other places are ignored, and advice names the right folder — open

### Skills to read

None.

## The work

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** Load a real `.bkit/.env`, or a link straight to the one of another checkout of this repo
  - **UPDATE:** `.bkit/core/engine/commands/launch.ts`: one function judges a folder, and judges a linked checkout with the same rule
  - **UPDATE:** `docs/security.md`: § `.bkit/.env` scope
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the **Binary override** line
  - **DONE WHEN:** The file loads in two shapes. First: `.bkit` is a real folder without its own `.git`, `.env` in it is a real file, and Git tracks neither. Second: `.bkit/.env` is a link straight to the `.bkit/.env` at the root of a checkout with the same shared Git folder, and the first shape holds there. The checked file is the one that is read. A repo above the checked folder's own repo that tracks the file also makes it ignored, and the printed command names that repo with `git -C`; when Git cannot list such a repo, the file still loads (two guard tests that pass before the change). When Git cannot answer for a checkout, the file is ignored with the "git could not list" warning. Where Tasks 4, 5 and 9 to 13 say more about links, this task replaces them. The worktree link that bkit makes still loads, absolute and relative (the relative one is a guard test that passes before the change). `docs/security.md` § `.bkit/.env` scope, the **Binary override** line and the built and rendered copies match the code
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when .bkit links to a tracked folder that holds its own .git` fails on `BKIT_CURSOR_BIN` being loaded
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks the file in a .bkit folder that holds its own .git` fails on `BKIT_CURSOR_BIN` being loaded
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link into a tracked .bkit submodule whose .git is gone` fails on `BKIT_CURSOR_BIN` being loaded
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link to an untracked file in a .bkit folder that holds its own .git` fails on `BKIT_CURSOR_BIN` being loaded
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link into a folder spelled .BKIT that holds its own .git` fails on `BKIT_CURSOR_BIN` being loaded (only on a disk that ignores letter case)
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a .bkit/.env link to another worktree's link` fails on `BKIT_CURSOR_BIN` being loaded
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link and says why when git is not installed` fails on `BKIT_CURSOR_BIN` being loaded
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when a repo above the start folder's own repo tracks it` fails on `BKIT_CURSOR_BIN` being loaded

<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** One warning for every link that bkit does not follow
  - **DEPENDS ON:** 14
  - **DONE WHEN:** A file behind any other link is ignored, and the warning says which link bkit follows and to put a real file in place of the link. Each test below keeps its set-up and its check that the file is ignored
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down` fails on the warning not saying that bkit does not follow the link
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo` fails on the warning not saying that bkit does not follow the link
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder` fails on the warning not saying that bkit does not follow the link
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder` fails on the warning not saying that bkit does not follow the link
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks` fails on the warning not saying that bkit does not follow the link
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks` fails on the warning not saying that bkit does not follow the link
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env is a tracked link to a file outside the repo` fails on the warning not saying that bkit does not follow the link
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link goes up from another link` fails on the warning not saying that bkit does not follow the link
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link leads to an ignored file` fails on the warning not saying that bkit does not follow the link

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** Links to other places are ignored, and advice names the right folder
  - **DEPENDS ON:** 14
  - **DONE WHEN:** The six tests on links to other places expect the file to be ignored, with the names below. The advice about a `.bkit` folder with its own `.git` names the folder that the link leads to when it lies in another checkout. Every other existing assertion passes unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit submodule whose Git folder is gone` fails on the warning not naming the `.bkit` folder that the link leads to
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit folder of the main checkout that keeps its own .git folder` fails on the warning not naming the `.bkit` folder that the link leads to
    - `.bkit/core/engine/commands/launch.integration.test.ts` `ignores a .bkit/.env that is a link to a file in an unrelated repo` fails on the linked file being loaded
    - `.bkit/core/engine/commands/launch.integration.test.ts` `ignores a .bkit/.env that is a link into a .bkit repo in an unrelated repo` fails on the linked file being loaded
    - `.bkit/core/engine/commands/launch.integration.test.ts` `ignores .bkit/.env when .bkit is an untracked link to a folder that holds .git` fails on the linked file being loaded
    - `.bkit/core/engine/commands/launch.integration.test.ts` `ignores .bkit/.env when .bkit is a link into a folder whose .git file names no Git folder` fails on the linked file being loaded
    - `.bkit/core/engine/commands/launch.integration.test.ts` `ignores .bkit/.env when .bkit is a link to an untracked folder in the repo that holds .git` fails on the linked file being loaded
    - `.bkit/core/engine/commands/launch.integration.test.ts` `ignores .bkit/.env behind a chain of untracked links` fails on the linked file being loaded

<!-- bkit:task 16 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Each reported case is ignored with a warning | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 1 |
| The user's own file still loads: untracked in a repo that tracks other `.bkit/` files, outside a repo, without Git, in a worktree with a linked file, in a submodule repo, through a symlinked path | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 1 |
| A tracked `.bkit` submodule is ignored | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 1 |
| A `.bkit` submodule is ignored in a clone made with submodules | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 1 |
| A tracked file whose folder differs from `.bkit` only by Unicode case is ignored | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 1 |
| A tracked folder that is now a file does not stop the user's own file from loading | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 1 |
| An untracked `.bkit` folder that holds its own `.git` is ignored, with its own advice | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 1 |
| A `.bkit` link to a folder that holds `.git`, and a `.bkit` without `.git`, still load | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 1 |
| The tracked-file warning says to check or delete the file before untracking it | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 2 |
| For a tracked `.bkit` link, the untrack command names `.bkit` | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 2 |
| For a tracked `.bkit` submodule, the untrack command names `.bkit` | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 2 |
| loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 4 |
| loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 4 |
| loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked folder whose name git quotes | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 4 |
| the tracked .bkit link warning names .bkit in the untrack command | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 4 |
| loadBkitEnv ignores a worktree's .bkit/.env link to a file the main checkout tracks | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 5 |
| loadBkitEnv ignores a worktree's .bkit/.env link and says why when git cannot list the main checkout | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 5 |
| loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 5 |
| loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 5 |
| the tracked-file warning gives no command for a path that git reads as a pattern | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 7 |
| the tracked-file warning prints no control character from a listed path | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 7 |
| loadBkitEnv ignores a tracked .bkit/.env when the shell exports GIT_LITERAL_PATHSPECS | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 8 |
| loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks its .bkit/.env as a link to a file git does not track | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 9 |
| loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to a folder outside the repo | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 9 |
| loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env is a tracked link to a file outside the repo | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 9 |
| loadBkitEnv ignores a worktree's link to a file the main checkout tracks after a folder above the repo changed only its letter case | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 10 |
| loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's tracked link goes up from another link | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 11 |
| loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link goes up from another link | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 11 |
| loadBkitEnv ignores a worktree's link to a tracked file after the main folder's name changed only in letter case | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 11 |
| loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit/.env as a link to an ignored file | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 12 |
| loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to an ignored folder | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 12 |
| loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link leads to an ignored file | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 12 |
| loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's HEAD file is empty | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 13 |
| loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit submodule whose Git folder is gone | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 13 |
| loadBkitEnv ignores a worktree's link into a submodule that keeps its own .git folder when git cannot list the main checkout | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 13 |
| loadBkitEnv ignores a tracked .bkit/.env in a subfolder that looks like a bare Git repo when git does not know safe.bareRepository | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 13 |
| loadBkitEnv ignores .bkit/.env and says why when git cannot open a repo whose root looks like a bare repo | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 13 |
| loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit folder of the main checkout that keeps its own .git folder | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 13 |
| loadBkitEnv ignores .bkit/.env when .bkit links to a tracked folder that holds its own .git | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 14 |
| loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks the file in a .bkit folder that holds its own .git | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 14 |
| loadBkitEnv ignores a worktree's .bkit/.env link into a tracked .bkit submodule whose .git is gone | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 14 |
| loadBkitEnv ignores a worktree's .bkit/.env link to an untracked file in a .bkit folder that holds its own .git | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 14 |
| loadBkitEnv ignores a worktree's .bkit/.env link into a folder spelled .BKIT that holds its own .git | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 14 |
| loadBkitEnv ignores a .bkit/.env link to another worktree's link | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 14 |
| loadBkitEnv ignores a worktree's .bkit/.env link and says why when git is not installed | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 14 |
| loadBkitEnv ignores .bkit/.env when a repo above the start folder's own repo tracks it | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 14 |
| loads .bkit/.env when a repo above the start folder's own repo does not track it | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 14 |
| loads .bkit/.env when git cannot list a repo above the start folder's own repo | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 14 |
| loads a .bkit/.env that is a relative link to the main checkout's file in a worktree | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 14 |
| loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 15 |
| loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 15 |
| loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 15 |
| loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 15 |
| loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 15 |
| loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 15 |
| loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env is a tracked link to a file outside the repo | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 15 |
| loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link goes up from another link | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 15 |
| loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link leads to an ignored file | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 15 |
| loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit submodule whose Git folder is gone | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 16 |
| loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit folder of the main checkout that keeps its own .git folder | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 16 |
| ignores a .bkit/.env that is a link to a file in an unrelated repo | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 16 |
| ignores a .bkit/.env that is a link into a .bkit repo in an unrelated repo | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 16 |
| ignores .bkit/.env when .bkit is an untracked link to a folder that holds .git | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 16 |
| ignores .bkit/.env when .bkit is a link into a folder whose .git file names no Git folder | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 16 |
| ignores .bkit/.env when .bkit is a link to an untracked folder in the repo that holds .git | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 16 |
| ignores .bkit/.env behind a chain of untracked links | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 16 |

### Planned tests that already exist

- TASK 15 `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder` — exists at `.bkit/core/engine/commands/launch.integration.test.ts:388`; update that test in place: add expectations, never remove or loosen one
- TASK 15 `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder` — exists at `.bkit/core/engine/commands/launch.integration.test.ts:398`; update that test in place: add expectations, never remove or loosen one
- TASK 16 `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit folder of the main checkout that keeps its own .git folder` — exists at `.bkit/core/engine/commands/launch.integration.test.ts:762`; update that test in place: add expectations, never remove or loosen one

### Planned tests taken over from earlier tasks

- TASK 15 `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down` — taken over from TASK 4; rewrite that test case so it fails until this task's code exists
- TASK 15 `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo` — taken over from TASK 4; rewrite that test case so it fails until this task's code exists
- TASK 15 `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks` — taken over from TASK 5; rewrite that test case so it fails until this task's code exists
- TASK 15 `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks` — taken over from TASK 5; rewrite that test case so it fails until this task's code exists
- TASK 15 `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env is a tracked link to a file outside the repo` — taken over from TASK 9; rewrite that test case so it fails until this task's code exists
- TASK 15 `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link goes up from another link` — taken over from TASK 11; rewrite that test case so it fails until this task's code exists
- TASK 15 `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link leads to an ignored file` — taken over from TASK 12; rewrite that test case so it fails until this task's code exists
- TASK 16 `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit submodule whose Git folder is gone` — taken over from TASK 13; rewrite that test case so it fails until this task's code exists

## Deviations

## Run instructions from the manager of run #1147

This is a security fix in a public repository. NEVER describe the weaknesses in a tracker comment, a title or a summary that is posted. The plan, the code, the tests and the ledger rows may describe them.

### Round 4 (group 4)

- The owner chose this rule ("Q85 A", decision row `1435-launchers-follow-one-link-to-bkit-env`). The manager reviewed and approved a finished draft of this group: a tests patch and a code patch. Apply the patch your step names instead of writing your own version. The task blocks in the plan match the patches.
- Six existing tests change from "loads" to "ignored" and eleven get another warning text. The owner's answer covers exactly these; every other existing assertion stays unchanged.
- The stand-in Git output in `launch.test.ts` stays as it is.
- If you find another file that loads without a warning: change no code, write it into no file, and report it in your final message only.

### Limits

- Files approved by the owner on 30 December 2026 with "Q54 A" (https://github.com/cbartens/bkit/issues/1147#issuecomment-8210076767): `.bkit/core/engine/commands/launch.ts`, `.bkit/core/engine/commands/launch.test.ts`, `.bkit/core/engine/commands/launch.integration.test.ts`, the matching sentences in `docs/security.md` (§ `.bkit/.env` scope) and `.bkit/core/.bkit/providers.md` (**Binary override**), and the rebuilt copies (`dist/commands/launch.js`, `.bkit/providers.md`). Also allowed: ledger rows, `.bkit/version`, `DETAILS.md`, `docs/capabilities.md` and this run's files under `docs/plans/`. Nothing else. If another file is needed, report the file, the exact change and the reason.
- `Sensitive-file changes` in the plan lists what applies, never a bare `None`: `launch.ts` decides which secrets file is trusted.
- Keep every assertion of the existing tests. A test that must change is a stop.
- Tests that pass before the change (the user's own file still loads) are regression guards, not `TEST FIRST` reds.
- Time limits in tests: write `localLimit(…)`, never a plain number (`docs/testing.md`).
- After editing the engine run `pnpm build`; after editing `.bkit/core/.bkit/providers.md` run `pnpm tsx .bkit/core/engine/cli.ts upgrade`, once.
- Never touch another worktree or branch, and never edit in the main checkout.
- Forbidden, exactly: `git push` (any form), `gh pr create`, `gh pr merge`, `git commit` on `dev` or `main`, `bkit workflows handover --push`, `git stash`, `git reset --hard`, `git clean`.
- bkit's guard refuses some commands once and lets the identical retry through; read the refusal first. Any other refusal is final: report it word for word, and never try the same thing another way. Use plain syntax that bash and zsh both read, and no `rm` with a variable in its path.
- inspect processes by name only (`ps -o pid,comm`), never `pgrep -fl`, `pgrep -lf`, `ps aux`, `ps -ef` or `ps` with `args` or `command`, because the full listing can print keys from the environment.
- Send a stop signal only to a process that your own script started, by the number that the start call returned, never to one picked from a process list.
- Add `--lock-wait-s=7200` to every `bkit tests run` and `bkit tests changed`, and put `LOCAL_STACK_LOCK_WAIT_S=7200` in front of `pnpm bkit:generate`. Never use `bkit tests jump`.
- Run no bkit command with another feature's id, and not `bkit workflows waiting`.
- No `rm` with several files, no process substitution, one purpose per call.
- Write no row to `docs/decisions.jsonl`.
