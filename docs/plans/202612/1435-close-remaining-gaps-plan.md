# Launchers load only the user's own `.bkit/.env` Implementation Plan

## Context

`bkit cursor`, `bkit opencode` and `bkit antigravity` load `.bkit/.env` before they start the host, and the file can name the program to start. Four open MEDIUM rows in `docs/deferrals.jsonl` (from the security review of #1395) show how a cloned repo can still get its own file loaded. This plan closes them (issue #1435).

## Narrative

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

## Success Criteria

- The launchers load `.bkit/.env` only when it is the user's own file.
- When they ignore the file, the warning says why and what the user should do with it. This holds for every warning that ignores the file, including "git could not list".
- A user's own, untracked `.bkit/.env` still loads as today, inside and outside a Git repo: also without Git, in a worktree (where `.bkit/.env` is a link straight to the main checkout's file), in a repo that is a submodule of another, and through a folder whose path holds a symbolic link.
- The launchers follow one link only: a `.bkit/.env` straight to the `.bkit/.env` at the root of another checkout of this repo, judged there by the same rule.
- One rule covers the submodule and other-spelling cases, the tracked file and the tracked link, with no special case for each.
- A `.bkit/.env` in a real `.bkit` folder that holds its own `.git` is ignored, with a warning that says to look at the folder and delete it when the user did not make it.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The user's own, untracked file in a Git repo | It loads, as today |
| No Git repo, or Git is not installed | A real file loads, as today; a linked one is ignored when Git is not installed |
| Git cannot answer inside a repo | It is ignored, and the warning gives the cause, as today |
| `.bkit` is a submodule of the repo | It is ignored, and the untrack command names `.bkit` |
| `.bkit` is a tracked folder link | It is ignored, and the untrack command names `.bkit` |
| The tracked path spells `.bkit` another way that the disk treats as the same name | It is ignored, and the untrack command names the path as Git lists it |
| `.bkit` is a real, untracked folder that holds its own `.git` file or folder (a leftover submodule) | It is ignored, and the warning says to look at what the folder holds and delete it when the user did not make it, with no `git rm --cached` |
| `.bkit` is a link that nothing tracks | It is ignored, and the warning says to put a real file in place of the link |
| `.bkit/.env` is a link straight to the `.bkit/.env` at the root of another checkout of this repo | It loads when that file is a real, untracked file there, in a `.bkit` without its own `.git` |
| `.bkit/.env` is any other link | It is ignored, with the same warning |
| A tracked folder was replaced by a file in the working tree | The listed paths under it are skipped, and the user's own file loads with no crash |
| The repo tracks other files in `.bkit/`, and `.bkit/.env` is untracked | It loads, as today |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Each reported case is ignored with a warning | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 1 |
| The user's own file still loads: untracked in a repo that tracks other `.bkit/` files, outside a repo, without Git, in a worktree with a linked file, in a submodule repo, through a symlinked path | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 1 |
| The warning tells the user what to do with the file | unit | `.bkit/core/engine/commands/launch.test.ts` | 2 |
| A tracked `.bkit` submodule is ignored | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 1 |
| A `.bkit` submodule is ignored in a clone made with submodules | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 1 |
| A tracked file whose folder differs from `.bkit` only by Unicode case is ignored | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 1 |
| A tracked folder that is now a file does not stop the user's own file from loading | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 1 |
| An untracked `.bkit` folder that holds its own `.git` is ignored, with its own advice | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 1 |
| A `.bkit` link to a folder that holds `.git`, and a `.bkit` without `.git`, still load | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 1 |
| The tracked-file warning says to check or delete the file before untracking it | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 2 |
| For a tracked `.bkit` link, the untrack command names `.bkit` | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 2 |
| For a tracked `.bkit` submodule, the untrack command names `.bkit` | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 2 |
| The "git could not list" warning says what to do next | unit | `.bkit/core/engine/commands/launch.test.ts` | 2 |
| The untrack command quotes a listed path for the shell | unit | `.bkit/core/engine/commands/launch.test.ts` | 2 |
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

The first three rows are the issue's. The others tighten them, one per case.

## Out of Scope

- Any file beyond `launch.ts`, its two test files, the matching sentences in `docs/security.md` and `.bkit/core/.bkit/providers.md`, and the rebuilt copies.
- The two OPEN rows with `challenge-low` for `launch.ts` are not part of this build.

## Breaking Changes & Naming Review

No new name and no database or layout change. Behaviour change: a `.bkit/.env` that reaches the launcher through a tracked `.bkit` submodule or another spelling of the name is now ignored, and so is one in a real `.bkit` folder that holds its own `.git`. The cost: a user who made their own `.bkit` folder a Git repo no longer gets the file loaded. A user's own link to any other place no longer loads either: a real file has to stand there. The warnings have new text.

**Sensitive-file changes:**

- `.bkit/core/engine/commands/launch.ts`: changes the check that decides whether `.bkit/.env` is trusted, and the warnings it prints.
- `dist/commands/launch.js`: the compiled copy of that change.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Alternative Approaches & Recommendations

- **Smallest approach (taken).** "Tighten the one check that decides whether the file is the user's own, and reword its warning." "By the security review of #1395. The manager reproduced two of the four points on a throwaway repo." It leaves out the two `challenge-low` rows for `launch.ts` and every file outside `Out of Scope`'s list. It gives up nothing the four rows ask for. `Decision order` step 8, goal `Quality code out`.
- **The rule.** List what the repo tracks at the two levels that matter (`git -c core.quotePath=false ls-files -- ':(glob)*' ':(glob)*/*'`, which includes dot entries and nothing deeper), and ignore the file when a listed path has the same `dev` and `ino` as `.bkit` or `.bkit/.env`. A tracked file, link, submodule entry and every equivalent spelling are then one case. Assumption: `lstat` gives one identity for every spelling the disk opens as the same name `[check this first]`. Measured on this Mac in throwaway repos for the U+212A case.
- **A leftover submodule (added by the owner at the plan review, "Q61 A", 30 December 2026).** Nothing tracks the folder, so the rule above cannot see it. A real `.bkit` folder with its own `.git` came from Git, or the user made it a repo, so the file is ignored. A `.bkit` link is ignored too (Task 14).
- **Ask Git about the file's real on-disk path (rejected, step 3).** The row `48-d18aa085` suggests it. Measured: with `.bkit/a` and `.b<U+212A>it/.env` both tracked, the disk names the folder `.bkit`, `git ls-files -- .bkit/.env` prints nothing, and the file would load.
- **Add one check per case (rejected, step 6).** A mode `160000` check plus a Unicode-folding spelling check keeps more moving parts and misses the next equivalent spelling.
- **`git ls-files` without `-z` (rejected, step 3).** Under `core.quotePath=false`, Git still quotes a path with a control character, `"` or `\`. The quoted form names nothing on disk, so a tracked file behind a link to such a folder would load. With `-z`, Git prints every path as it is. The unit tests' newline-separated stand-in output still works, because the launcher drops a final newline.
- **Recommendation for later:** the two `challenge-low` rows (Git's first error line in the warning, and Apple's `/usr/bin/git` stand-in) stay deferred, goal `Runs finish unattended`.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § File placement | covered | None. No component or placement change. |
| Technology | `docs/technology.md` | yes | `docs/technology.md` § Conventions | covered | None. Compiled output is committed with the source (TASK 3). |
| Security | `docs/security.md` | yes | `docs/security.md` § `.bkit/.env` scope | partial | It says only "git tracks" the file. Rewritten in TASK 3. |
| Testing | `docs/testing.md` | yes | `docs/testing.md` § Where tests live, § Test first, § Which tier does a behaviour need?, § Repository test patterns (time limits) | covered | None. |
| Data schema | `docs/data-schema.md` | no: no database or ledger shape change | none | none | None |
| Design | `docs/design.md` | no: no UI | none | none | None |
| Observability | `docs/observability.md` | no: console warnings only, no log or telemetry change | none | none | None |
| Deployments | `docs/deployments.md` | no: no release or CI change | none | none | None |
| Noise and setup | `docs/noise.md`, `docs/setup.md` | no: no signal or local-setup change | none | none | None |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Decide whether `.bkit/.env` is the user's own file | `.bkit/core/engine/commands/launch.ts` | `grep -rn "ls-files"` and `grep -rnE "\.ino\|sameFile\|bigint: true"` over the engine; `grep -n "launch" docs/capabilities.md`; Node built-in `fs.lstatSync` with `bigint`; Git glob pathspec magic | `isTrackedByGit` — covers tracked files and links by name, misses submodules and other spellings. `fileIdentity` inside `commands/workflow/steps.ts` — a local closure over `statSync`, which follows links | EXTEND | `isTrackedByGit` lists two levels and compares `lstat` identity |
| Tell the user what to do with an ignored file, with a command safe to paste | `.bkit/core/engine/commands/launch.ts` | `grep -rnE "shellQuote\|shellEscape\|function quote\|shQuote"` over the engine | The two `console.warn` texts in `loadBkitEnv`. No shared shell-quoting helper (`quoteKey` in `checks/before/files.ts` quotes an env key, not a shell word) | EXTEND | Reword both warnings, and quote the one path inline |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Load only the user's own `.bkit/.env`

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Replace the name and mode checks with one on-disk identity rule and refuse a leftover submodule (closes rows `66-8daab8b1`, `66-b888f4b1`, `48-d18aa085`)
  - **UPDATE:** `isTrackedByGit` in `.bkit/core/engine/commands/launch.ts`: run `git -c core.quotePath=false ls-files -- ':(glob)*' ':(glob)*/*'` in `repoRoot`, and answer tracked when a listed path has the same `dev` and `ino` as `.bkit` or `.bkit/.env` (`fs.lstatSync` with `{ bigint: true }`); drop the `-s` mode and lower-case checks; keep newline-separated output, a plain path per line, `OUTPUT_LIMIT` and the `ENOENT` and failed-listing answers; rewrite its doc comment
  - **UPDATE:** `loadBkitEnv` in `.bkit/core/engine/commands/launch.ts`: when nothing tracks the file, also ignore it when `.bkit` is a real folder (`lstat` says it is not a link) that holds a `.git` file or folder, with its own warning
  - **UPDATE:** `.bkit/core/engine/commands/launch.integration.test.ts`: the tests below and the guards in `DONE WHEN`
  - **READ:** `insideGitRepo` in `.bkit/core/engine/commands/launch.ts`: the failed-listing answer, unchanged
  - **READ:** `.bkit/core/engine/commands/launch.test.ts`: the `git` stdout its mocks give
  - **DONE WHEN:**
    - A listed path for which `fs.existsSync` is false is skipped before `lstatSync`, which throws `ENOTDIR` under a path that is now a file even with `throwIfNoEntry: false`.
    - `.bkit/core/engine/commands/launch.integration.test.ts` also holds these regression guards, which pass before the change and are not `TEST FIRST` reds: the user's own file loads when untracked in a repo that tracks another `.bkit/` file, in a `git worktree` whose `.bkit/.env` is a link to the main checkout's file, in a repo that is a submodule of another, through a folder path that holds a symbolic link, when a tracked folder is now a file, when `.bkit` is an untracked link to a folder that holds `.git`, and when `.bkit` is an ordinary folder without `.git`. The existing outside-repo and no-Git tests cover the other two.
    - The warning for a `.bkit` folder with its own `.git` names `.bkit/.env`, says that it is ignored and why, tells the user to look at what the folder holds and to delete it when they did not make it, and holds no `git rm --cached`.
    - The leftover test builds the state directly: a real, untracked `.bkit` that holds a `.git` file and `.env`, with no branch switch.
    - Submodule set-up in tests passes `-c protocol.file.allow=always`; the Unicode test uses `it.runIf(caseInsensitiveDisk())` and adds its `.b\u212Ait/.env` index entry with `git update-index --index-info` next to a tracked `.bkit/a`.
    - Any time limit a test sets itself uses `localLimit(…)`.
    - Every existing assertion in both test files passes unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when .bkit is a tracked submodule` fails on `BKIT_CURSOR_BIN` being loaded from the submodule
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when .bkit is a submodule` fails on the submodule's `BKIT_CURSOR_BIN` being loaded in a clone made with `--recurse-submodules`
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a tracked env file whose folder name differs from .bkit only by Unicode case` fails on the tracked `BKIT_CURSOR_BIN` being loaded
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env in an untracked .bkit folder that holds its own .git and says what to do` fails on the folder's `BKIT_CURSOR_BIN` being loaded with no warning

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Make every warning that ignores the file say what to do next (closes row `85-7c3d2499`)
  - **UPDATE:** `isTrackedByGit` in `.bkit/core/engine/commands/launch.ts`: return the matched path as Git lists it, looking for a listed `.bkit` before a listed `.bkit/.env`
  - **UPDATE:** `loadBkitEnv` in `.bkit/core/engine/commands/launch.ts`: reword the tracked-file and failed-listing warnings
  - **UPDATE:** `.bkit/core/engine/commands/launch.integration.test.ts`: the three integration tests below
  - **UPDATE:** `.bkit/core/engine/commands/launch.test.ts`: the two unit tests below
  - **DEPENDS ON:** 1
  - **DONE WHEN:**
    - The tracked-file warning still holds `.bkit/.env is tracked by git` and says to check what the file holds, or delete it when the user did not write it, **before** the command `git rm --cached -- '{path}'`.
    - `{path}` is the matched path, single-quoted for the shell (each `'` written as `'\''`), so a folder name the repo chose cannot run a command when the line is pasted.
    - The failed-listing warning keeps its cause (`git ls-files exit status {n}` or Node's message) and tells the user to run `git status` in the folder to see why Git fails, fix it and launch again.
    - The link test names its target folder so that it sorts before `.bkit` (for example `+payload`), and asserts the command names `.bkit`.
    - The quoting test uses a folder name that holds `'` and `$(`, reached through an untracked `.bkit` link.
    - Every existing assertion in both test files passes unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `the tracked .bkit/.env warning tells the user to check or delete the file before untracking it` fails on the warning naming only `git rm --cached`
    - `.bkit/core/engine/commands/launch.integration.test.ts` `the tracked .bkit link warning names .bkit in the untrack command` fails on the command naming `.bkit/.env`, where `git rm --cached` fails
    - `.bkit/core/engine/commands/launch.integration.test.ts` `the tracked .bkit submodule warning names .bkit in the untrack command` fails on no command that names `.bkit`
    - `.bkit/core/engine/commands/launch.test.ts` `the git-could-not-list warning tells the user what to do next` fails on the warning giving the cause with no next step
    - `.bkit/core/engine/commands/launch.test.ts` `the untrack command quotes a listed path for the shell` fails on the listed path not being ignored with a single-quoted command

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Update the two docs and rebuild the copies
  - **UPDATE:** `docs/security.md`: in § `.bkit/.env` scope, say the file is ignored when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule), and that each warning says what to do next
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the same rule in the **Binary override** line
  - **UPDATE:** `dist/commands/launch.js`: rebuilt with `pnpm build`
  - **UPDATE:** `.bkit/providers.md`: re-rendered with `pnpm tsx .bkit/core/engine/cli.ts upgrade`, run once
  - **UPDATE:** `.bkit/version`: the pin that the same `upgrade` run writes
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:**
    - Both docs match the code, and still say that the file loads when Git is not installed.
    - `dist/commands/launch.js` and `.bkit/providers.md` match their sources.
    - `pnpm bkit:lint:prose` and `pnpm bkit:text:ceiling check` pass.
    - `git status --short` lists only the files this plan's tasks name, ledger rows and files under `docs/plans/`.
  - **TEST FIRST:** n/a — docs and rebuilt copies, no behaviour change

<!-- bkit:task 3 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 4 start -->

- [x] **TASK 4:** A cloned repo tracks `.bkit` as a link to `tools/conf/kit`; the user finds the file harmless, runs the printed `git rm --cached -- '.bkit'`, and a later pull puts `BKIT_CURSOR_BIN` in the tracked file behind the link, which `bkit cursor` then loads and starts with no warning
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:77` · **Round:** 1
  - **DONE WHEN:** `loadBkitEnv` also ignores `.bkit/.env`, with a warning that names the tracked path, when the file it resolves to through any link lies inside this repo's working tree and is tracked there: at any depth, under a name Git quotes, or in a submodule of this repo. A link that leads outside the repo still loads (the main checkout's file in a worktree, the user's own folder that holds `.git`, and a file that the user tracks in an unrelated repo, guarded by the test `loads a .bkit/.env that is a link to a file the user tracks in an unrelated repo`), every existing assertion passes unchanged, and `docs/security.md` § `.bkit/.env` scope, `.bkit/core/.bkit/providers.md` and the rebuilt copies match the code, and `docs/security.md` carries the sentence that Task 6 names
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down` fails on the tracked file's `BKIT_CURSOR_BIN` being loaded
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo` fails on the submodule's `BKIT_CURSOR_BIN` being loaded
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked folder whose name git quotes` fails on `BKIT_CURSOR_BIN` being loaded from the folder `we"ird`
    - `.bkit/core/engine/commands/launch.integration.test.ts` `the tracked .bkit link warning names .bkit in the untrack command` fails on the warning for a tracked link printing `git rm --cached`, which leaves the link on disk (taken over from Task 2)

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** A hostile branch is checked out in the main checkout; `bkit cursor` started in any worktree follows the worktree's `.bkit/.env` link to that tracked file, loads it with no warning and starts the program it names
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:78` · **Round:** 1
  - **DONE WHEN:** `loadBkitEnv` also judges the file that `.bkit/.env` resolves to after every link. It ignores that file, with a warning that names its real path and says what to do, when the same repo tracks it at any depth, in this checkout or in another checkout of the repo (the main checkout of a worktree). A worktree link to the main checkout's untracked file still loads. An untracked `.bkit` link to a folder that holds `.git` still loads as the plan's Edge Cases say, also when Git cannot read that folder's repo. Every existing assertion passes unchanged, `docs/security.md` § `.bkit/.env` scope and the **Binary override** line of `.bkit/core/.bkit/providers.md` state the rule, and the built and rendered copies match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link to a file the main checkout tracks` fails on the main checkout's tracked `BKIT_CURSOR_BIN` being loaded with no warning
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link and says why when git cannot list the main checkout` fails on the main checkout's tracked `BKIT_CURSOR_BIN` being loaded with no warning when its index is damaged
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks` fails on the `BKIT_CURSOR_BIN` of `a/b/.env` being loaded
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks` fails on the linked file's `BKIT_CURSOR_BIN` being loaded

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** A user checks out a hostile branch and runs `git reset main` to review it as uncommitted changes; the branch's `.bkit/.env` stays on disk untracked, `git status` hides it because it is gitignored, and the next `bkit cursor` loads it with no warning — accepted by owner
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/launch.ts:77` · **Round:** 1
  - **DONE WHEN:** The owner accepted the gap, so no code changes. `docs/security.md` § `.bkit/.env` scope says, right after the paragraph on the GUI launchers: "After you have had someone else's branch checked out, check `.bkit/.env`: `git reset` can leave that branch's copy on disk as an untracked file, and the launchers load it." The code step of this group writes that sentence together with Task 4's docs.
  - **TEST FIRST:** n/a — accepted by the owner (Q78 A.1): one docs sentence, no behaviour change

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** The printed command holds a listed path that Git reads as a pattern, or one with a control character that reaches the terminal
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:106` · **Round:** 1
  - **DONE WHEN:** one rule covers both: when the path holds a pattern character, a leading `:` or a control or invisible character, the warning prints neither the path nor a command and says to find the file with `git ls-files`; every other path keeps its quoted command, and every existing assertion passes unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `the tracked-file warning gives no command for a path that git reads as a pattern` fails on the warning printing `git rm --cached -- '*/.env'` with no word about special characters
    - `.bkit/core/engine/commands/launch.integration.test.ts` `the tracked-file warning prints no control character from a listed path` fails on U+009B reaching the output

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** A `GIT_*` variable in the shell changes what the launcher's Git listing returns, and a tracked `.bkit/.env` loads
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:57` · **Round:** 1
  - **DONE WHEN:** no `GIT_*` variable from the caller's shell makes the launcher load a file that it would else ignore: the launcher first asks Git as the shell has it set up, then runs its own checks without those variables, and a tracked `.bkit/.env` is ignored with its warning
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a tracked .bkit/.env when the shell exports GIT_LITERAL_PATHSPECS` fails on the tracked `BKIT_CURSOR_BIN` being loaded

<!-- bkit:task 8 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 9 start -->

- [x] **TASK 9:** A hostile branch in the main checkout tracks `.bkit/.env` as a link to `../.git/index` and a file whose name holds the line `BKIT_CURSOR_BIN=…`; `bkit cursor` started in any worktree follows both links, reads that line out of Git's own index file and takes the program to start from it, with no warning — gaps carried by TASK 14
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:112` · **Round:** 2
  - **DONE WHEN:** `loadBkitEnv` also ignores `.bkit/.env`, with a warning that names the tracked link and says to remove it, when any link on the way from `.bkit/.env` to the last file, a link to a folder included, is itself tracked in this repo, in another checkout of it or in a submodule of it. A chain of the user's own untracked links still loads, every existing assertion passes unchanged, and `docs/security.md` § `.bkit/.env` scope, the **Binary override** line of `.bkit/core/.bkit/providers.md` and the rebuilt copies match the code
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks its .bkit/.env as a link to a file git does not track` fails on that file's `BKIT_CURSOR_BIN` being loaded with no warning
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to a folder outside the repo` fails on the outside folder's `BKIT_CURSOR_BIN` being loaded with no warning
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env is a tracked link to a file outside the repo` fails on the outside file's `BKIT_CURSOR_BIN` being loaded with no warning

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** A user renames a folder above the repo by letter case only (`Code` to `code`) after making a worktree; a hostile branch in the main checkout then tracks `.bkit/.env`, and `bkit cursor` started in that worktree loads it with no warning
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:124` · **Round:** 2
  - **DONE WHEN:** `loadBkitEnv` decides whether two Git folders are the same, or one lies below the other, by what they are on disk and not by how their paths are spelled, so a tracked file in the main checkout is ignored with its warning after a case-only rename of the repo's folder or of a folder above it. A link to an unrelated repo still loads, every existing assertion passes unchanged, and `dist/commands/launch.js` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's link to a file the main checkout tracks after a folder above the repo changed only its letter case` (with `it.runIf(caseInsensitiveDisk())`) fails on the main checkout's tracked `BKIT_CURSOR_BIN` being loaded with no warning

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** A hostile branch in the main checkout makes `.bkit/.env` a link whose text goes up (`..`) from a second link; `bkit cursor` started in a worktree checks one file, opens another, and loads the branch's tracked file with no warning
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:112` · **Round:** 2
  - **DONE WHEN:** The path that `loadBkitEnv` judges is always the file that it reads: `findTrackedTarget` and `sharedGitDir` resolve links the way the disk does (`fs.realpathSync.native`), so a `..` after a link and another letter case of a folder give the disk's answer. The three cases above are ignored with the tracked-file warning. A worktree link to the main checkout's untracked file still loads, every existing assertion passes unchanged, and `dist/commands/launch.js` matches.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's tracked link goes up from another link` fails on the tracked file's `BKIT_CURSOR_BIN` being loaded with no warning (an untracked, harmless file must exist at the path that the link's text alone names)
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link goes up from another link` fails on the tracked file's `BKIT_CURSOR_BIN` being loaded with no warning
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's link to a tracked file after the main folder's name changed only in letter case` fails on the tracked `BKIT_CURSOR_BIN` being loaded (only on a disk that ignores letter case)

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** A hostile branch in the main checkout tracks `.bkit` or `.bkit/.env` as a link to a file that Git ignores, such as one from an installed package; the main checkout refuses it, and `bkit cursor` in any worktree loads it with no warning — gaps carried by TASK 14
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:116` · **Round:** 2
  - **DONE WHEN:** `loadBkitEnv` judges every link that it passes on the way to the file, not only the first name and the last file. When a link on the way is tracked in this repo, in another checkout of it or in a submodule of it, the file is ignored, with a warning that names that link and the command that removes it. A chain with no tracked link that ends in an untracked file still loads (a worktree link to the main checkout's own file, a link to the user's own folder that holds `.git`, a link to a file the user tracks in an unrelated repo). `docs/security.md` § `.bkit/.env` scope and the **Binary override** line of `.bkit/core/.bkit/providers.md` state the rule, every existing assertion passes unchanged, and the built and rendered copies match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit/.env as a link to an ignored file` fails on the ignored file's `BKIT_CURSOR_BIN` being loaded with no warning
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to an ignored folder` fails on the ignored folder's `BKIT_CURSOR_BIN` being loaded with no warning
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link leads to an ignored file` fails on the ignored file's `BKIT_CURSOR_BIN` being loaded with no warning

<!-- bkit:task 12 end -->
<!-- bkit:task 13 start -->

- [x] **TASK 13:** The launcher loads a tracked file with no warning when Git cannot open the repo that holds it, or when an older Git takes the start folder for a bare repo — gaps carried by TASK 14
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:122` · **Round:** 2
  - **UPDATE:** `.bkit/core/engine/commands/launch.ts`: when Git gives no answer about the repo that holds the file, the disk answers: the shared Git folder is the real path of `{root}/.git`, and the outer repo is `gitRoot` of the folder above `root`. Run Git in the folder that `gitRoot` found on disk, with paths from there. Keep `safe.bareRepository=explicit`: it stops Git from answering for files beside a broken `.git` that look like a bare repo
  - **UPDATE:** `docs/security.md`: § `.bkit/.env` scope, only where it no longer matches the code
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the **Binary override** line, only where it no longer matches the code
  - **DONE WHEN:** When Git cannot open the main checkout, or a submodule in it whose Git folder is gone, a worktree ignores the file with the "git could not list" warning. The listing always comes from the repo that `gitRoot` finds on disk, whatever the Git version. A link to the user's own folder outside this repo still loads when Git cannot read that folder's repo, a start in a subfolder still loads the user's own file, every existing assertion passes unchanged, and `dist/commands/launch.js` matches.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's HEAD file is empty` fails on the main checkout's tracked `BKIT_CURSOR_BIN` being loaded with no warning
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit submodule whose Git folder is gone` fails on the submodule's `BKIT_CURSOR_BIN` being loaded with no warning
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's link into a submodule that keeps its own .git folder when git cannot list the main checkout` fails on the submodule's tracked `BKIT_CURSOR_BIN` being loaded with no warning when the main checkout's index is damaged
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a tracked .bkit/.env in a subfolder that looks like a bare Git repo when git does not know safe.bareRepository` fails on the tracked `BKIT_CURSOR_BIN` being loaded with no warning (a stand-in `git` on `PATH` drops the setting)

<!-- bkit:task 13 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Load only two shapes of `.bkit/.env`

<!-- bkit:task 14 start -->

- [x] **TASK 14:** Load a real `.bkit/.env`, or a link straight to the one of another checkout of this repo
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

- [x] **TASK 15:** One warning for every link that bkit does not follow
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

- [x] **TASK 16:** Links to other places are ignored, and advice names the right folder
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
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Planned tests the build took over

<!-- bkit:task 17 start -->

- [x] **TASK 17:** Take over `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder` from TASK 15
  - **DEPENDS ON:** 16
  - **DONE WHEN:** `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder` fails until TASK 16's code exists: build-plan-tasks in group 4 changed the recorded planned test from TASK 15 at blob 89f5a0767cde754a1e3321281b9bc69dd9302045

<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->

- [x] **TASK 18:** Take over `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder` from TASK 15
  - **DEPENDS ON:** 16
  - **DONE WHEN:** `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder` fails until TASK 16's code exists: build-plan-tasks in group 4 changed the recorded planned test from TASK 15 at blob 89f5a0767cde754a1e3321281b9bc69dd9302045

<!-- bkit:task 18 end -->

<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Challenge round 3 findings

<!-- bkit:task 19 start -->

- [x] **TASK 19:** A user clones a hostile repo that also tracks a file Git cannot write out (a large file whose download fails, or a name the disk refuses); Git stops with "Clone succeeded, but checkout failed", the files written so far stay and Git has no index, so `git ls-files` lists nothing with exit 0, and `bkit cursor` in that clone loads the repo's own `.bkit/.env` and starts the program it names, with no warning
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:87` · **Round:** 3
  - **DONE WHEN:** when Git has no index for the checkout that holds the file, and the `HEAD` commit of that checkout holds files, `loadBkitEnv` ignores `.bkit/.env` with a warning that gives this cause and names the command that repairs the index (`git reset`). The same holds for the main checkout behind a worktree's link. The user's own file still loads in a repo without a commit and in a repo whose index exists and does not list it, every existing assertion passes unchanged, and `docs/security.md` § `.bkit/.env` scope, the **Binary override** line of `.bkit/core/.bkit/providers.md` and the built and rendered copies match the code
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env in a clone whose checkout failed, so that git has no index` fails on the committed `BKIT_CURSOR_BIN` being loaded with no warning (commit `.bkit/.env`, then delete `.git/index`, which is the state on every system)
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout has no index` fails on the main checkout's committed `BKIT_CURSOR_BIN` being loaded with no warning

<!-- bkit:task 19 end -->
<!-- bkit:task 20 start -->

- [x] **TASK 20:** A hostile branch in the main checkout tracks the `.bkit/.env` of a worktree inside it (`.worktrees/{name}/.bkit/.env`) and enough long file names to push Git's listing past the 64 MiB output limit; `bkit cursor` started in that worktree skips the failed listing and loads the branch's file with no warning
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:159` · **Round:** 3
  - **DONE WHEN:** When the listing of a repo above the start folder's own repo stops at the output limit, the file is ignored, with the "git could not list" warning, its cause, and the folder in which to look. When Git cannot list a repo above for a reason that its content cannot cause (a damaged index, a repo that Git refuses to open), the file still loads, and the guard test `loads .bkit/.env when git cannot list a repo above the start folder's own repo` passes unchanged. Every other existing assertion passes unchanged, and `dist/commands/launch.js` matches.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when the listing of a repo above that tracks it passes the output limit` fails on the tracked `BKIT_CURSOR_BIN` being loaded with no warning (1,100 index entries with a 62,000-character name that sorts before the inner folder, added with `git update-index --add --index-info`, give this in under half a second and need no files on disk)

<!-- bkit:task 20 end -->
<!-- bkit:group 6 end -->
