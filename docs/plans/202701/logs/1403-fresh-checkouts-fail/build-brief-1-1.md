# Brief: group 1 — A checkout that is ready for its first check

Plan: Fresh checkouts fail their first gate because setup is incomplete Implementation Plan

## Why and what

### Context

[#1403 — Fresh checkouts fail their first gate because setup is incomplete](https://github.com/cbartens/bkit/issues/1403). Tasks 1, 3 and 4 are open, and task 2 is done (`ed08117af`, `0e6adebaa`, `af288d0d7`). The four short-check lines in `.husky/pre-push` on this branch stay unchanged (owner, ["Q18 A"](https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870)), and the manager removes them before the code lands.

### Narrative

A run in a new checkout can fail before any code is written, because something its first check needs is missing.

1. **Workspace packages are not built.** `bkit worktrees setup` installs dependencies and stops there. In a repo whose packages import each other's build output, the first type check or test fails.
2. **Gates do not load the env files.** The pre-push hook starts the gate through direnv (the tool that loads a folder's env files). A gate started from an agent's shell does not, so tests that check env values fail before they test anything.
3. **A secret that is set can be reported as missing.** The build's code prompt tells the agent to log BLOCKED for a missing secret, and does not name the direnv check that would find it.
4. **A run without worktrees refuses to start on `dev`.** Design, plan and build stop instead of switching to the feature branch. Ship already switches. This affects cloud sessions that start on `dev`.

### Success Criteria

- A project can name one setup script, and a new worktree runs it after the install. A failing script fails the setup with its output.
- A gate that bkit starts loads the same env files as the pre-push hook.
- The code prompt checks direnv before it reports a secret as missing.
- Design, plan and build without worktrees start on `dev` by switching to the feature branch when the checkout is clean.

### Out of Scope

- `pnpm` asking to rebuild `node_modules` on a resumed run. #1367 covers it.

## Where it fits

- Group 1: A checkout that is ready for its first check — this group
  - TASK 1: Run a declared setup script in a new worktree — open
  - TASK 2: Start gates through direnv — done
  - TASK 3: Check direnv before reporting a missing secret — open
  - TASK 4: Switch from `dev` to the feature branch when there are no worktrees — open

### Skills to read

- `.agents/skills/typescript-advanced-types/SKILL.md`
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

- [ ] **TASK 1:** Run a declared setup script in a new worktree
  - **UPDATE:** `worktreesCommand` in `.bkit/core/engine/commands/workflow/worktrees.ts`: where setup's install step applies, after an install that did not fail, run `scriptCommand("bkit:worktree:setup")` in the worktree when `readPackageJson` shows that script with a non-empty value
  - **UPDATE:** `install` in `.bkit/core/engine/commands/workflow/worktrees.ts`: lift its inner runner so the script reuses it and a failure logs the last output lines; `install` keeps its signature and does not run the script
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.ts`: a failing script exits 5, or 6 when it could not run, with a message naming `bkit:worktree:setup`; the exit-code help for 5 names the script
  - **READ:** `scriptCommand` in `.bkit/core/engine/shared/package-manager.ts`: the command that runs a script
  - **READ:** `readPackageJson` in `.bkit/core/engine/shared/package-json.ts`: how to read the scripts
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Local gate scripts describes the script in one plain paragraph (when it runs, that a failure fails setup with its output, that a project without it sees no change)
  - **UPDATE:** `.bkit/workflows.md`: re-rendered copy
  - **UPDATE:** `.bkit/version`: the hash of that copy
  - **UPDATE:** `dist/commands/workflow/worktrees.js`: rebuilt by `pnpm build`
  - **UPDATE:** `docs/testing.md`: the `worktrees` row of § Key test files names the setup script
  - **DONE WHEN:** a repo that builds its packages in that script passes its first type check; the test below shows the script running in the worktree after the install, and a failing script exiting 5 with its output; a failed install runs no script; the existing test `cuts feat/{fid} off a freshly fetched origin/dev` still records the install as the only package-manager call
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `setup runs the declared script and reports its failure` fails on the script not being run

<!-- bkit:task 1 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Check direnv before reporting a missing secret
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: carry the `Check secrets first` clause word for word, in the `**Rules:**` block between `Slop gate` and `Shared local stack`
  - **READ:** `.bkit/core/prompts/bkit-design-spike.md`: it already carries the clause
  - **UPDATE:** `.bkit/instructions.md`: add the prompt to `### check-secrets-first`, then run the instructions report and `pnpm instructions:sync` as `.agents/rules.md` § Repo Authoring says
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the sentence under `Sensitive-file changes`, in this prompt's behaviour row
  - **UPDATE:** `.claude/agents/bkit-build-plan-tasks.md`: re-rendered copy
  - **UPDATE:** `.cursor/agents/bkit-build-plan-tasks.md`: re-rendered copy
  - **UPDATE:** `.opencode/agents/bkit-build-plan-tasks.md`: re-rendered copy
  - **UPDATE:** `.codex/agents/bkit-build-plan-tasks.toml`: re-rendered copy
  - **UPDATE:** `.agents/plugins/bkit/agents/bkit-build-plan-tasks.md`: re-rendered copy
  - **UPDATE:** `.bkit/prompts.md`: re-rendered copy
  - **UPDATE:** `.bkit/version`: the hashes of the re-rendered copies
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: raise `prompts` only after approval. If `pnpm bkit:text:ceiling check` refuses, do not run the command it prints; send the manager the old and new counts and the added sentences
  - **DONE WHEN:** both prompts hold the same clause; the five installed copies hold it; `.bkit/core/engine/tools/instructions.test.ts` passes; `pnpm bkit:text:ceiling check` passes after the approved raise
  - **TEST FIRST:** n/a — text only an agent reads

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Switch from `dev` to the feature branch when there are no worktrees
  - **UPDATE:** `worktreesCommand` in `.bkit/core/engine/commands/workflow/worktrees.ts`: give design, plan and build the switch that ship has, in the same adopt-mode block, when the adopted checkout is on `dev`. Any `git status --porcelain` entry, or a failed status, exits 7 naming the files before any switch. The branch is the local `feat/{fid}`, else `origin`'s after a fetch, else a new one off `worktreeBase` after a fresh fetch of `dev`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.ts`: the exit-code help for 7 says that only a `dev` with uncommitted changes is refused for design, plan and build
  - **READ:** `addWorktree` in `.bkit/core/engine/commands/workflow/worktrees.ts`: the order that picks a branch source
  - **READ:** `worktreeBase` in `.bkit/core/engine/commands/workflow/worktrees.ts`: design and plan cut from `origin/dev`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.test.ts`: the title and comment of `%s refuses to work in place on dev` say that the `dev` there is not clean; assertions unchanged
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Worktree Model (the `adopted` row and the `Refused (exit 7)` paragraph) and the `Adopt mode does no git worktree add` bullet of § Design Rationale
  - **UPDATE:** `.bkit/workflows.md`: re-rendered copy, by one `pnpm tsx .bkit/core/engine/cli.ts upgrade` run after every source edit of the group
  - **UPDATE:** `.bkit/version`: the hash of that copy
  - **UPDATE:** `dist/commands/workflow/worktrees.js`: rebuilt by `pnpm build`
  - **UPDATE:** `docs/testing.md`: the `worktrees` row of § Key test files names the switch from `dev`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** a cloud session that starts on a clean `dev` can run all three; on a `dev` with uncommitted changes setup exits 7, names the files and stays on `dev`; ship's tests pass unchanged and `worktrees.ts` gains no second switch block. The new tests sit in a block of their own, and remove the fixture's untracked `.env` where they need a clean checkout
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a run without worktrees leaves a clean dev for its branch` fails on the refusal
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a run without worktrees on a dev with uncommitted changes refuses and names the files` fails on the refusal naming no changed file
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a run without worktrees takes the feature branch that origin holds` fails on the refusal
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a design run without worktrees cuts its branch off origin/dev while local dev is ahead` fails on the refusal

<!-- bkit:task 4 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Run a declared setup script after the install | `.bkit/core/engine/commands/workflow/worktrees.ts` | `grep -rn "scriptCommand"`, `grep -rn "readPackageJson"`, `git grep "install("`, `pnpm` lifecycle scripts (from memory) | `install()` and its inner runner; `scriptCommand` in `shared/package-manager.ts`; `readPackageJson` in `shared/package-json.ts`. A `pnpm` lifecycle script runs on every install, also outside worktrees | EXTEND | Setup reuses the two shared helpers and the runner that logs a failure's last lines |
| Check direnv before reporting a secret missing | `.bkit/core/prompts/bkit-build-plan-tasks.md` | `grep -n "Check secrets" .bkit/instructions.md .bkit/core/prompts/*.md .bkit/core/.agents/rules.md` | The `check-secrets-first` rule, carried by `bkit-audit-generate` and `bkit-design-spike` | EXTEND | The prompt joins the rule's carriers |

### Architecture entries

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-tasks.md`

- The `Check secrets first` bullet (task 3).

Reuse Inventory rows left out: 1; Architecture entries left out: 1; Documentation Updates rows left out: 3 — read them in docs/plans/202701/1403-fresh-checkouts-fail-plan.md § Reuse Inventory, § Architecture & Component Changes and § Documentation Updates.

## Deviations

Run instructions from the manager of managed run #1147, word for word. The newest block comes first and wins.

## With the plan review answer

Limits of this answer:
- It covers only the files and changes listed under `Sensitive-file changes` in the plan. Any other protected file, and any entry in a list of exceptions of a test or check, is a new question: stop and post it.
- `main`, a detached checkout and a `dev` with uncommitted changes stay refused. Only design, plan and build on a clean `dev` switch. Debug and ship behave as today.
- No existing assertion changes. That includes the two cases in `worktrees.test.ts` that expect exit 7 on `dev`: the titles and comments may change, as Task 4 says.
- When the setup script fails, the next setup must run it again. Cover that in the test for Task 1.
- Word limit: first stage the edits, then run `pnpm bkit:text:ceiling check`. If it refuses, run `pnpm bkit:text:ceiling update --reason "#1403: the code prompt checks direnv before it reports a secret as missing" --manager-issue 1403` and follow what it prints, for exactly the added words, at most 48. This replaces the plan's line that tells you to send the counts first. Put the old and new counts in your next comment. Anything above 48 words: stop.
- Keep the edits in `worktrees.ts` to the places the plan names, because #1004 changes the same file.

It is a manager's answer (`by: manager`, assumed), never the owner's. Do not tick the box `Breaking Changes confirmed`.

## From the first brief

- Task 2 is done: keep it ticked, and change nothing in it. Build no more than tasks 1, 3 and 4.
- bkit itself stays free of any app stack.
- #1004 (branch `feat/1004-workflows-one-start`) and #1453 change the same files. Change only the lines that your tasks need, and add tests in blocks of their own.
- `.husky/pre-push`: pushes of this branch run the short checks, through four added lines that are already on the branch. Do not change that file and do not remove the lines. A reviewer who flags them: answer with https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870.
- Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.
- Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `git stash`, `git reset --hard`, `git clean`, `git rebase`.
- This machine runs as `root` and has no `direnv`. The tests on this branch already handle both, so put no prefix in front of test commands.
- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- Inspect processes by name only (`ps -o pid,comm`), and send a stop signal only to a process that your own script started.
- Report any refusal word for word, and never try the refused thing another way.
