# Brief: group 1 — Load only the user's own `.bkit/.env` (tests)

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

- Group 1: Load only the user's own `.bkit/.env` — this group
  - TASK 1: Replace the name and mode checks with one on-disk identity rule and refuse a leftover submodule (closes rows `66-8daab8b1`, `66-b888f4b1`, `48-d18aa085`) — open
  - TASK 2: Make every warning that ignores the file say what to do next (closes row `85-7c3d2499`) — open
  - TASK 3: Update the two docs and rebuild the copies — no tests to write (code step still open)

### Skills to read

- `.agents/skills/node/SKILL.md`
  - `.agents/skills/node/rules/typescript.md`
  - `.agents/skills/node/rules/graceful-shutdown.md`
  - `.agents/skills/node/rules/error-handling.md`
  - `.agents/skills/node/rules/flaky-tests.md`
  - `.agents/skills/node/rules/stuck-processes-and-tests.md`
  - `.agents/skills/node/rules/profiling.md`
  - `.agents/skills/node/rules/performance.md`
  - `.agents/skills/node/rules/streams.md`
  - `.agents/skills/node/rules/caching.md`
  - `.agents/skills/node/rules/async-patterns.md`
  - `.agents/skills/node/rules/modules.md`
  - `.agents/skills/node/rules/testing.md`
  - `.agents/skills/node/rules/node-modules-exploration.md`
  - `.agents/skills/node/rules/logging.md`
  - `.agents/skills/node/rules/environment.md`
- `.agents/skills/vitest/SKILL.md`
  - `.agents/skills/vitest/references/core-config.md`
  - `.agents/skills/vitest/references/core-cli.md`
  - `.agents/skills/vitest/references/core-test-api.md`
  - `.agents/skills/vitest/references/core-describe.md`
  - `.agents/skills/vitest/references/core-expect.md`
  - `.agents/skills/vitest/references/core-hooks.md`
  - `.agents/skills/vitest/references/features-mocking.md`
  - `.agents/skills/vitest/references/features-snapshots.md`
  - `.agents/skills/vitest/references/features-coverage.md`
  - `.agents/skills/vitest/references/features-context.md`
  - `.agents/skills/vitest/references/features-concurrency.md`
  - `.agents/skills/vitest/references/features-filtering.md`
  - `.agents/skills/vitest/references/features-test-tags.md`
  - `.agents/skills/vitest/references/features-reporters.md`
  - `.agents/skills/vitest/references/features-benchmarking.md`
  - `.agents/skills/vitest/references/advanced-vi.md`
  - `.agents/skills/vitest/references/advanced-environments.md`
  - `.agents/skills/vitest/references/advanced-type-testing.md`
  - `.agents/skills/vitest/references/advanced-projects.md`
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Replace the name and mode checks with one on-disk identity rule and refuse a leftover submodule (closes rows `66-8daab8b1`, `66-b888f4b1`, `48-d18aa085`)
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

- [ ] **TASK 2:** Make every warning that ignores the file say what to do next (closes row `85-7c3d2499`)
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

### Derived Test Matrix rows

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

## Deviations

## Run instructions from the manager of run #1147

This is a security fix in a public repository. NEVER describe the weaknesses in a tracker comment, a title or a summary that is posted. The plan, the code, the tests and the ledger rows may describe them.

### What to fix

The four OPEN rows in `docs/deferrals.jsonl` whose key starts with `1395-git-calls-without-challenge-out-of-goal-bkit-core-engine-commands-launch-ts-` say what is wrong, when each is done and which test proves it. Read them in full. Two of them (`66-8daab8b1`, `66-b888f4b1`) are the same case. The two OPEN rows with `challenge-low` for `launch.ts` are not part of this build.

- Use ONE rule that settles the first three rows, not one special case each. Take the smallest rule that passes every case below and every existing test.
- The user's own file still loads as today: untracked in a repo, outside a repo, without Git, in a worktree (there `.bkit/.env` is a link to the main checkout's file), in a repo that is itself a submodule of another one, and through a folder whose path contains a symbolic link.

### Measured facts on the rule (orchestrator, throwaway repos on this Mac)

- The manager's first candidate (take the file's real on-disk path, then ask Git in that folder whether it lists that path) does NOT settle row `48-d18aa085`. When a repo tracks `.bkit/a` and also `.b<U+212A>it/.env`, the checkout puts both in one folder that the disk names `.bkit`. The real path is then `.bkit/.env`, `git ls-files -- .bkit/.env` prints nothing, and the file would load.
- A rule that passed that case: list what the user's repo tracks at the two levels that matter, `git -c core.quotePath=false ls-files -- ':(glob)*' ':(glob)*/*'` in `repoRoot`, and ignore the file when any listed path IS `.bkit` or `.bkit/.env` on disk (same `dev` and `ino` from `fs.lstatSync(…, { bigint: true })`, and a listed path that is not on disk is skipped). A tracked file, a tracked link, a submodule entry and every spelling the disk treats as the same name are then one case, with no mode check and no spelling check. `lstat` keeps a user's own untracked link (the worktree case) loading.
- `:(glob)*` and `:(glob)*/*` list dot entries and list nothing deeper than two levels.
- The unit tests in `launch.test.ts` mock `spawnSync` for `git` with the stdout `.bkit/.env\n` and no mode column, so keep newline-separated output and accept a plain path.
- Existing tests assert that the warnings contain `.bkit/.env is tracked by git`, match `/\.bkit\/\.env.*ignor/` and match `/git ls-files.*\b128\b/`.

### Warnings

- The tracked-file warning tells the user to check the file's content, or delete it when they did not write it, before the command that stops tracking it. For a tracked `.bkit` (link or submodule) the command names `.bkit`, because `git rm --cached .bkit/.env` fails there.
- The issue's second success criterion covers every warning that ignores the file, so the "git could not list" warning also says what to do next.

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
