# Brief: group 3 — Challenge round 2 findings (tests)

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
- A user's own, untracked `.bkit/.env` still loads as today, inside and outside a Git repo: also without Git, in a worktree (where `.bkit/.env` is a link to the main checkout's file), in a repo that is a submodule of another, and through a folder whose path holds a symbolic link.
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
- Group 3: Challenge round 2 findings — this group
  - TASK 9: A hostile branch in the main checkout tracks `.bkit/.env` as a link to `../.git/index` and a file whose name holds the line `BKIT_CURSOR_BIN=…`; `bkit cursor` started in any worktree follows both links, reads that line out of Git's own index file and takes the program to start from it, with no warning — open
  - TASK 10: A user renames a folder above the repo by letter case only (`Code` to `code`) after making a worktree; a hostile branch in the main checkout then tracks `.bkit/.env`, and `bkit cursor` started in that worktree loads it with no warning — open
  - TASK 11: A hostile branch in the main checkout makes `.bkit/.env` a link whose text goes up (`..`) from a second link; `bkit cursor` started in a worktree checks one file, opens another, and loads the branch's tracked file with no warning — open
  - TASK 12: A hostile branch in the main checkout tracks `.bkit` or `.bkit/.env` as a link to a file that Git ignores, such as one from an installed package; the main checkout refuses it, and `bkit cursor` in any worktree loads it with no warning — open
  - TASK 13: The launcher loads a tracked file with no warning when Git cannot open the repo that holds it, or when an older Git takes the start folder for a bare repo — open

### Skills to read

None.

## The work

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** A hostile branch in the main checkout tracks `.bkit/.env` as a link to `../.git/index` and a file whose name holds the line `BKIT_CURSOR_BIN=…`; `bkit cursor` started in any worktree follows both links, reads that line out of Git's own index file and takes the program to start from it, with no warning
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:112` · **Round:** 2
  - **DONE WHEN:** `loadBkitEnv` also ignores `.bkit/.env`, with a warning that names the tracked link and says to remove it, when any link on the way from `.bkit/.env` to the last file, a link to a folder included, is itself tracked in this repo, in another checkout of it or in a submodule of it. A chain of the user's own untracked links still loads, every existing assertion passes unchanged, and `docs/security.md` § `.bkit/.env` scope, the **Binary override** line of `.bkit/core/.bkit/providers.md` and the rebuilt copies match the code
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks its .bkit/.env as a link to a file git does not track` fails on that file's `BKIT_CURSOR_BIN` being loaded with no warning
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to a folder outside the repo` fails on the outside folder's `BKIT_CURSOR_BIN` being loaded with no warning
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env is a tracked link to a file outside the repo` fails on the outside file's `BKIT_CURSOR_BIN` being loaded with no warning

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** A user renames a folder above the repo by letter case only (`Code` to `code`) after making a worktree; a hostile branch in the main checkout then tracks `.bkit/.env`, and `bkit cursor` started in that worktree loads it with no warning
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:124` · **Round:** 2
  - **DONE WHEN:** `loadBkitEnv` decides whether two Git folders are the same, or one lies below the other, by what they are on disk and not by how their paths are spelled, so a tracked file in the main checkout is ignored with its warning after a case-only rename of the repo's folder or of a folder above it. A link to an unrelated repo still loads, every existing assertion passes unchanged, and `dist/commands/launch.js` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's link to a file the main checkout tracks after a folder above the repo changed only its letter case` (with `it.runIf(caseInsensitiveDisk())`) fails on the main checkout's tracked `BKIT_CURSOR_BIN` being loaded with no warning

<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** A hostile branch in the main checkout makes `.bkit/.env` a link whose text goes up (`..`) from a second link; `bkit cursor` started in a worktree checks one file, opens another, and loads the branch's tracked file with no warning
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:112` · **Round:** 2
  - **DONE WHEN:** The path that `loadBkitEnv` judges is always the file that it reads: `findTrackedTarget` and `sharedGitDir` resolve links the way the disk does (`fs.realpathSync.native`), so a `..` after a link and another letter case of a folder give the disk's answer. The three cases above are ignored with the tracked-file warning. A worktree link to the main checkout's untracked file still loads, every existing assertion passes unchanged, and `dist/commands/launch.js` matches.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's tracked link goes up from another link` fails on the tracked file's `BKIT_CURSOR_BIN` being loaded with no warning (an untracked, harmless file must exist at the path that the link's text alone names)
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link goes up from another link` fails on the tracked file's `BKIT_CURSOR_BIN` being loaded with no warning
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's link to a tracked file after the main folder's name changed only in letter case` fails on the tracked `BKIT_CURSOR_BIN` being loaded (only on a disk that ignores letter case)

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** A hostile branch in the main checkout tracks `.bkit` or `.bkit/.env` as a link to a file that Git ignores, such as one from an installed package; the main checkout refuses it, and `bkit cursor` in any worktree loads it with no warning
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:116` · **Round:** 2
  - **DONE WHEN:** `loadBkitEnv` judges every link that it passes on the way to the file, not only the first name and the last file. When a link on the way is tracked in this repo, in another checkout of it or in a submodule of it, the file is ignored, with a warning that names that link and the command that removes it. A chain with no tracked link that ends in an untracked file still loads (a worktree link to the main checkout's own file, a link to the user's own folder that holds `.git`, a link to a file the user tracks in an unrelated repo). `docs/security.md` § `.bkit/.env` scope and the **Binary override** line of `.bkit/core/.bkit/providers.md` state the rule, every existing assertion passes unchanged, and the built and rendered copies match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit/.env as a link to an ignored file` fails on the ignored file's `BKIT_CURSOR_BIN` being loaded with no warning
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to an ignored folder` fails on the ignored folder's `BKIT_CURSOR_BIN` being loaded with no warning
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link leads to an ignored file` fails on the ignored file's `BKIT_CURSOR_BIN` being loaded with no warning

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** The launcher loads a tracked file with no warning when Git cannot open the repo that holds it, or when an older Git takes the start folder for a bare repo
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:122` · **Round:** 2
  - **UPDATE:** `.bkit/core/engine/commands/launch.ts`: when Git gives no answer about the repo that holds the file, the disk answers: the shared Git folder is the real path of `{root}/.git`, and the outer repo is `gitRoot` of the folder above `root`. Run Git in the folder that `gitRoot` found on disk, with paths from there, and drop `safe.bareRepository` when the test below passes without it
  - **UPDATE:** `docs/security.md`: § `.bkit/.env` scope, only where it no longer matches the code
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the **Binary override** line, only where it no longer matches the code
  - **DONE WHEN:** When Git cannot open the main checkout, or a submodule in it whose Git folder is gone, a worktree ignores the file with the "git could not list" warning. The listing always comes from the repo that `gitRoot` finds on disk, whatever the Git version. A link to the user's own folder outside this repo still loads when Git cannot read that folder's repo, a start in a subfolder still loads the user's own file, every existing assertion passes unchanged, and `dist/commands/launch.js` matches.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's HEAD file is empty` fails on the main checkout's tracked `BKIT_CURSOR_BIN` being loaded with no warning
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit submodule whose Git folder is gone` fails on the submodule's `BKIT_CURSOR_BIN` being loaded with no warning
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's link into a submodule that keeps its own .git folder when git cannot list the main checkout` fails on the submodule's tracked `BKIT_CURSOR_BIN` being loaded with no warning when the main checkout's index is damaged
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a tracked .bkit/.env in a subfolder that looks like a bare Git repo when git does not know safe.bareRepository` fails on the tracked `BKIT_CURSOR_BIN` being loaded with no warning (a stand-in `git` on `PATH` drops the setting)

<!-- bkit:task 13 end -->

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

## Deviations

## Run instructions from the manager of run #1147

This is a security fix in a public repository. NEVER describe the weaknesses in a tracker comment, a title or a summary that is posted. The plan, the code, the tests and the ledger rows may describe them.

### Round 3 (group 3)

- Build Tasks 9 to 12 as ONE rule: follow the path from `.bkit/.env` one link at a time, the way the disk does (a `..` after a link goes up from where the link leads), and ask Git about every link passed and about the last file. A folder in the path of a link, such as `.bkit` itself, is a hop too.
- The loop REPLACES code: the start folder's own check of `.bkit` and `.bkit/.env` becomes the first hops of the same loop and does not stay beside it. A chain that loops or never ends counts as no file. What is read is exactly the last path that was judged.
- As today, a link or file is judged only when the repo that holds it is the launching repo, another checkout of it or a submodule of it. Any other link is the user's own and loads as today. Compare folders by what they are on disk, never by the spelling of their paths.
- Task 13, first choice: when Git gives no answer, the disk answers (shared Git folder = real path of `{root}/.git`; outer repo = `gitRoot` of the folder above `root`), so the listing fails and the existing "git could not list" warning appears. That warning is enough for a leftover submodule in the main checkout.
- Task 13, second part: run Git in the folder that `gitRoot` found on disk, never in the start folder, with paths from there. If that holds, `safe.bareRepository` can go. If it would change an existing assertion or an advice text for a start in a subfolder, keep today's call and compare the repo that answered with the one on disk instead. Report it when a first choice does not hold.
- Size: `launch.ts` may grow by at most 60 lines over commit cad616d97 for all five tasks, counted without comments. Stop and report above it.
- Some named tests overlap. Write each named test, with one shared helper for the set-up.
- The stand-in Git output in `launch.test.ts` stays as it is, and every existing assertion stays unchanged.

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
