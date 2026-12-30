# Brief: group 1 — Let setup rebuild node_modules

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

- Group 1: Let setup rebuild node_modules — this group
  - TASK 1: Repeat the install once when pnpm stops for lack of a terminal — open
  - TASK 2: Remove the workaround from the manager prompts and close the ledger row — open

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

- [ ] **TASK 1:** Repeat the install once when pnpm stops for lack of a terminal
  - **UPDATE:** `install` in `.bkit/core/engine/commands/workflow/worktrees.ts`: when a failed install's output (stdout or stderr) contains `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`, log that `node_modules` is being rebuilt and why, then run the same command once more with `CI=true` in that child process's environment only (`opts.env ?? process.env`, plus `CI`). `install` starts pnpm in two ways: directly, and through a `node -e` watchdog when `opts.timeoutMs` is set. Use one check and one second try for both. With `opts.timeoutMs`, give the second try only the time left of that limit, and return 124 without a second try when none is left (a limit of 0 or less takes the path with no limit).
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`: add the three new tests and the one-install check on the existing test. These tests replace the shared `pnpm` stub with their own, which records whether `CI` was set on each call, and they clear `CI` for the test and restore it, because a CI runner already sets it. In the time-limit test, the first call uses part of the limit and the second runs longer than what is left but shorter than the whole limit, so `install` must return 124.
  - **UPDATE:** `docs/testing.md`: in § Key test files, add the single repeat on the no-terminal error to the `worktrees.integration.test.ts` row
  - **READ:** `.bkit/core/engine/commands/workflow/runtime.ts`: it reads `CI` to decide whether bkit runs in the cloud, so `CI` must not reach bkit's own environment
  - **READ:** `.bkit/core/engine/checks/before/env.ts`: the same
  - **READ:** `.bkit/core/engine/commands/workflow/tests-base.ts`: its two `install` calls (the base-test check, and the Step 15 replay with a time limit) get the fix from `install` and need no change of their own
  - **DONE WHEN:** the four tests of the matrix pass; the first of them also shows that only the second call had `CI=true`, that bkit's own `CI` is unchanged and that setup's output says `node_modules` was rebuilt and why; `dist/` is rebuilt from the source; and a real worktree whose `node_modules` came from another store finishes setup, run with this branch's `dist/cli.js` and `CI` unset, in a scratch repo
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `setup repeats the install with CI=true when pnpm has no terminal` fails because setup exits 5
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `setup exits 5 when the repeated install fails too` fails because only one install runs
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `reports a failed install with its own exit code, after the worktree is ready` fails on a second install (existing test, which gains the check that exactly one install ran)
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `an install with a time limit repeats once inside the same limit` fails because `install` with `timeoutMs` returns the first error after one install

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Remove the workaround from the manager prompts and close the ledger row
  - **UPDATE:** `.claude/commands/manage.md`: delete the item **Worktree setup without a terminal** in § Workarounds, only after Task 1's check on a real worktree has passed. If #1073 has landed, delete it in the one source file instead of these five.
  - **UPDATE:** `.opencode/commands/manage.md`: the same item
  - **UPDATE:** `.cursor/commands/manage.md`: the same item
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: the same item
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: the same item
  - **UPDATE:** `docs/failures.jsonl`: close the row with key `worktree-pnpm-store-flips-between-hosts-purge-no-tty`, using `bkit ledgers append`
  - **READ:** `.bkit/jsonl.md`: § Updating a Row, for the same-`key` append that closes it
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY` no longer appears in any `manage` prompt, and the ledger row reads `CLOSED`
  - **TEST FIRST:** n/a — prompt text that only an agent reads, and a ledger row

<!-- bkit:task 2 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Repeat the frozen install once with `CI=true` when pnpm stops for lack of a terminal | `.bkit/core/engine/commands/workflow/worktrees.ts` | `git grep` for `install(` in `.bkit/core/engine/commands`; `git grep` for `ERR_PNPM`, `CI=true` and `CI: "true"` in `.bkit/core/engine` without test files; `docs/capabilities.md` rows that name install; pnpm 10.34.9's own code (built-in: the purge prompt is skipped when `CI` is set); the issue's run record (`npm_config_confirm_modules_purge` is ignored) | `install` in `worktrees.ts` runs the frozen install for setup and both `tests-base.ts` callers, with no second try. No other repeat for this error was found. | EXTEND | `install` gains one check and one second try, shared by its direct and time-limited paths. |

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
