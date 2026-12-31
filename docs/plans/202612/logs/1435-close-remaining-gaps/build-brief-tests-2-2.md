# Brief: group 2 — Challenge round 1 findings (tests)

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
- Group 2: Challenge round 1 findings — this group
  - TASK 4: A cloned repo tracks `.bkit` as a link to `tools/conf/kit`; the user finds the file harmless, runs the printed `git rm --cached -- '.bkit'`, and a later pull puts `BKIT_CURSOR_BIN` in the tracked file behind the link, which `bkit cursor` then loads and starts with no warning — open
  - TASK 5: A hostile branch is checked out in the main checkout; `bkit cursor` started in any worktree follows the worktree's `.bkit/.env` link to that tracked file, loads it with no warning and starts the program it names — open
  - TASK 6: A user checks out a hostile branch and runs `git reset main` to review it as uncommitted changes; the branch's `.bkit/.env` stays on disk untracked, `git status` hides it because it is gitignored, and the next `bkit cursor` loads it with no warning — accepted by owner — done
  - TASK 7: The printed command holds a listed path that Git reads as a pattern, or one with a control character that reaches the terminal — open
  - TASK 8: A `GIT_*` variable in the shell changes what the launcher's Git listing returns, and a tracked `.bkit/.env` loads — open

### Skills to read

None.

## The work

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A cloned repo tracks `.bkit` as a link to `tools/conf/kit`; the user finds the file harmless, runs the printed `git rm --cached -- '.bkit'`, and a later pull puts `BKIT_CURSOR_BIN` in the tracked file behind the link, which `bkit cursor` then loads and starts with no warning
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:77` · **Round:** 1
  - **DONE WHEN:** `loadBkitEnv` also ignores `.bkit/.env`, with a warning that names the tracked path, when the file it resolves to through any link lies inside this repo's working tree and is tracked there: at any depth, under a name Git quotes, or in a submodule of this repo. A link that leads outside the repo still loads (the main checkout's file in a worktree, the user's own folder that holds `.git`, and a file that the user tracks in an unrelated repo, guarded by the test `loads a .bkit/.env that is a link to a file the user tracks in an unrelated repo`), every existing assertion passes unchanged, and `docs/security.md` § `.bkit/.env` scope, `.bkit/core/.bkit/providers.md` and the rebuilt copies match the code, and `docs/security.md` carries the sentence that Task 6 names
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down` fails on the tracked file's `BKIT_CURSOR_BIN` being loaded
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo` fails on the submodule's `BKIT_CURSOR_BIN` being loaded
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked folder whose name git quotes` fails on `BKIT_CURSOR_BIN` being loaded from the folder `we"ird`
    - `.bkit/core/engine/commands/launch.integration.test.ts` `the tracked .bkit link warning names .bkit in the untrack command` fails on the warning for a tracked link printing `git rm --cached`, which leaves the link on disk (taken over from Task 2)

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** A hostile branch is checked out in the main checkout; `bkit cursor` started in any worktree follows the worktree's `.bkit/.env` link to that tracked file, loads it with no warning and starts the program it names
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:78` · **Round:** 1
  - **DONE WHEN:** `loadBkitEnv` also judges the file that `.bkit/.env` resolves to after every link. It ignores that file, with a warning that names its real path and says what to do, when the same repo tracks it at any depth, in this checkout or in another checkout of the repo (the main checkout of a worktree). A worktree link to the main checkout's untracked file still loads. An untracked `.bkit` link to a folder that holds `.git` still loads as the plan's Edge Cases say, also when Git cannot read that folder's repo. Every existing assertion passes unchanged, `docs/security.md` § `.bkit/.env` scope and the **Binary override** line of `.bkit/core/.bkit/providers.md` state the rule, and the built and rendered copies match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link to a file the main checkout tracks` fails on the main checkout's tracked `BKIT_CURSOR_BIN` being loaded with no warning
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link and says why when git cannot list the main checkout` fails on the main checkout's tracked `BKIT_CURSOR_BIN` being loaded with no warning when its index is damaged
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks` fails on the `BKIT_CURSOR_BIN` of `a/b/.env` being loaded
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks` fails on the linked file's `BKIT_CURSOR_BIN` being loaded

<!-- bkit:task 5 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** The printed command holds a listed path that Git reads as a pattern, or one with a control character that reaches the terminal
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:106` · **Round:** 1
  - **DONE WHEN:** one rule covers both: when the path holds a pattern character, a leading `:` or a control or invisible character, the warning prints neither the path nor a command and says to find the file with `git ls-files`; every other path keeps its quoted command, and every existing assertion passes unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `the tracked-file warning gives no command for a path that git reads as a pattern` fails on the warning printing `git rm --cached -- '*/.env'` with no word about special characters
    - `.bkit/core/engine/commands/launch.integration.test.ts` `the tracked-file warning prints no control character from a listed path` fails on U+009B reaching the output

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** A `GIT_*` variable in the shell changes what the launcher's Git listing returns, and a tracked `.bkit/.env` loads
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:57` · **Round:** 1
  - **DONE WHEN:** the launcher's Git call gets no `GIT_*` variable from the caller's shell, and a tracked `.bkit/.env` is ignored with its warning
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a tracked .bkit/.env when the shell exports GIT_LITERAL_PATHSPECS` fails on the tracked `BKIT_CURSOR_BIN` being loaded

<!-- bkit:task 8 end -->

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
| loadBkitEnv ignores an untracked .bkit/.env that a mixed reset left behind from another branch | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 6 |
| the tracked-file warning gives no command for a path that git reads as a pattern | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 7 |
| the tracked-file warning prints no control character from a listed path | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 7 |
| loadBkitEnv ignores a tracked .bkit/.env when the shell exports GIT_LITERAL_PATHSPECS | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 8 |

### Planned tests that already exist

- TASK 4 `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down` — exists at `.bkit/core/engine/commands/launch.integration.test.ts:351`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo` — exists at `.bkit/core/engine/commands/launch.integration.test.ts:357`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked folder whose name git quotes` — exists at `.bkit/core/engine/commands/launch.integration.test.ts:372`; update that test in place: add expectations, never remove or loosen one
- TASK 5 `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link to a file the main checkout tracks` — exists at `.bkit/core/engine/commands/launch.integration.test.ts:391`; update that test in place: add expectations, never remove or loosen one
- TASK 5 `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link and says why when git cannot list the main checkout` — exists at `.bkit/core/engine/commands/launch.integration.test.ts:399`; update that test in place: add expectations, never remove or loosen one
- TASK 5 `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks` — exists at `.bkit/core/engine/commands/launch.integration.test.ts:409`; update that test in place: add expectations, never remove or loosen one
- TASK 5 `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks` — exists at `.bkit/core/engine/commands/launch.integration.test.ts:415`; update that test in place: add expectations, never remove or loosen one
- TASK 7 `.bkit/core/engine/commands/launch.integration.test.ts` `the tracked-file warning gives no command for a path that git reads as a pattern` — exists at `.bkit/core/engine/commands/launch.integration.test.ts:428`; update that test in place: add expectations, never remove or loosen one
- TASK 7 `.bkit/core/engine/commands/launch.integration.test.ts` `the tracked-file warning prints no control character from a listed path` — exists at `.bkit/core/engine/commands/launch.integration.test.ts:436`; update that test in place: add expectations, never remove or loosen one
- TASK 8 `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a tracked .bkit/.env when the shell exports GIT_LITERAL_PATHSPECS` — exists at `.bkit/core/engine/commands/launch.integration.test.ts:443`; update that test in place: add expectations, never remove or loosen one

### Planned tests taken over from earlier tasks

- TASK 4 `.bkit/core/engine/commands/launch.integration.test.ts` `the tracked .bkit link warning names .bkit in the untrack command` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists

## Deviations

## Run instructions from the manager of run #1147

This is a security fix in a public repository. NEVER describe the weaknesses in a tracker comment, a title or a summary that is posted. The plan, the code, the tests and the ledger rows may describe them.

### Round 2 (group 2)

- The manager reviewed and approved a finished draft of this group: a tests patch and a code patch. Apply the patch your step names instead of writing your own version. The task blocks in the plan match the patches.
- The real file behind `.bkit/.env` is judged only when the repo that holds it is the launching repo, another checkout of it or a submodule of it. Any other link is the user's own and loads as today.
- The listing uses `git ls-files -z`. The stand-in Git output in `launch.test.ts` stays as it is.
- Task 6 is accepted by the owner: no code, one sentence in `docs/security.md`, written word for word as the task gives it.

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
