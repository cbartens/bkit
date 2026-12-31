# Brief: group 6 — Challenge round 3 findings (tests)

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
- Group 5: Planned tests the build took over — done
  - TASK 17: Take over `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder` from TASK 15 — done
  - TASK 18: Take over `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder` from TASK 15 — done
- Group 6: Challenge round 3 findings — this group
  - TASK 19: A user clones a hostile repo that also tracks a file Git cannot write out (a large file whose download fails, or a name the disk refuses); Git stops with "Clone succeeded, but checkout failed", the files written so far stay and Git has no index, so `git ls-files` lists nothing with exit 0, and `bkit cursor` in that clone loads the repo's own `.bkit/.env` and starts the program it names, with no warning — open
  - TASK 20: A hostile branch in the main checkout tracks the `.bkit/.env` of a worktree inside it (`.worktrees/{name}/.bkit/.env`) and enough long file names to push Git's listing past the 64 MiB output limit; `bkit cursor` started in that worktree skips the failed listing and loads the branch's file with no warning — open

### Skills to read

None.

## The work

<!-- bkit:task 19 start -->

- [ ] **TASK 19:** A user clones a hostile repo that also tracks a file Git cannot write out (a large file whose download fails, or a name the disk refuses); Git stops with "Clone succeeded, but checkout failed", the files written so far stay and Git has no index, so `git ls-files` lists nothing with exit 0, and `bkit cursor` in that clone loads the repo's own `.bkit/.env` and starts the program it names, with no warning
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:87` · **Round:** 3
  - **DONE WHEN:** when Git has no index for the checkout that holds the file, and the `HEAD` commit of that checkout holds files, `loadBkitEnv` ignores `.bkit/.env` with a warning that gives this cause and names the command that repairs the index (`git reset`). The same holds for the main checkout behind a worktree's link. The user's own file still loads in a repo without a commit and in a repo whose index exists and does not list it, every existing assertion passes unchanged, and `docs/security.md` § `.bkit/.env` scope, the **Binary override** line of `.bkit/core/.bkit/providers.md` and the built and rendered copies match the code
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env in a clone whose checkout failed, so that git has no index` fails on the committed `BKIT_CURSOR_BIN` being loaded with no warning (commit `.bkit/.env`, then delete `.git/index`, which is the state on every system)
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout has no index` fails on the main checkout's committed `BKIT_CURSOR_BIN` being loaded with no warning

<!-- bkit:task 19 end -->

<!-- bkit:task 20 start -->

- [ ] **TASK 20:** A hostile branch in the main checkout tracks the `.bkit/.env` of a worktree inside it (`.worktrees/{name}/.bkit/.env`) and enough long file names to push Git's listing past the 64 MiB output limit; `bkit cursor` started in that worktree skips the failed listing and loads the branch's file with no warning
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:159` · **Round:** 3
  - **DONE WHEN:** When the listing of a repo above the start folder's own repo stops at the output limit, the file is ignored, with the "git could not list" warning, its cause, and the folder in which to look. When Git cannot list a repo above for a reason that its content cannot cause (a damaged index, a repo that Git refuses to open), the file still loads, and the guard test `loads .bkit/.env when git cannot list a repo above the start folder's own repo` passes unchanged. Every other existing assertion passes unchanged, and `dist/commands/launch.js` matches.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when the listing of a repo above that tracks it passes the output limit` fails on the tracked `BKIT_CURSOR_BIN` being loaded with no warning (1,100 index entries with a 62,000-character name that sorts before the inner folder, added with `git update-index --add --index-info`, give this in under half a second and need no files on disk)

<!-- bkit:task 20 end -->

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
| Take over loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder from TASK 15 | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 17 |
| Take over loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder from TASK 15 | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 18 |
| loadBkitEnv ignores .bkit/.env in a clone whose checkout failed, so that git has no index | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 19 |
| loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout has no index | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 19 |
| loadBkitEnv ignores .bkit/.env when the listing of a repo above that tracks it passes the output limit | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 20 |
