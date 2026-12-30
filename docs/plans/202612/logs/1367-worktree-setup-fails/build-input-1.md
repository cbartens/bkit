## Session Prompt — this run's, newer than everything below

/bkit-build #1367 publish=false

## Issue description — oldest

### Narrative

`bkit worktrees setup` prepares the separate checkout (worktree) that a build runs in, and installs its dependencies with `pnpm install --frozen-lockfile`.

**What happens:** when a build resumes, the install can stop with `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`. pnpm wants to delete and rebuild `node_modules`, asks for confirmation, and gives up because there is no terminal to answer in. Setup then ends with exit 5 and the build stops.

**What should happen:** setup lets pnpm rebuild `node_modules` in that worktree and carries on. The folder holds only installed packages, which pnpm can recreate from the lockfile.

**Why pnpm wants to rebuild it:** `node_modules` remembers which package store (pnpm's shared download folder) it was installed from. In the build that was diagnosed, the first install ran inside the Codex sandbox and used a store inside the repo. The resume ran on a host that uses the store in the home folder. The two did not match.

**What it costs:** four builds hit this in the v6.4 managed run on 24 and 25 December 2026. Each needed a repair by hand, which used up one of the build's limited unstick attempts.

### Success Criteria

- A resumed build whose `node_modules` came from another store finishes `bkit worktrees setup` without help.
- Setup says in its output that it rebuilt `node_modules`, and why.
- Any other install failure still ends with exit 5 on the first try, with pnpm's own error shown.
- `CI` is set only for the repeated `pnpm` call, never for bkit itself.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The repeated install fails too | Exit 5, with the output of the second try. There is no third try. |
| The install fails for another reason, such as an outdated lockfile | Exit 5 at once, with no second try |
| pnpm cannot be started | Exit 6, as today |
| `CI` is already set | pnpm does not ask, so the first install passes and nothing changes |
| The install has a time limit (`timeoutMs`) and stops with this error | The second try gets only the time that is left. When the time runs out, `install` returns 124, as today. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| An install that stops with the no-terminal error runs once more with `CI=true` and setup passes | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` |
| When the second install fails too, setup exits 5 after exactly two installs | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` |
| Another install error exits 5 after exactly one install | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` |
| An install with a time limit also runs once more, and both tries together stay inside that limit | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Let setup rebuild node_modules
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Repeat the install once when pnpm stops for lack of a terminal
  - **UPDATE:** `install` in `.bkit/core/engine/commands/workflow/worktrees.ts`: when the output contains `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`, log the reason and run the same command once more with `CI=true` in that child process's environment only (`opts.env ?? process.env`, plus `CI`). `install` starts pnpm in two ways: directly, and through a `node -e` watchdog when `opts.timeoutMs` is set. Use one check and one second try for both, and with `opts.timeoutMs` give the second try only the time left of that limit.
  - **READ:** `.bkit/core/engine/commands/workflow/runtime.ts`: it reads `CI` to decide whether bkit runs in the cloud, so `CI` must not reach bkit's own environment
  - **READ:** `.bkit/core/engine/checks/before/env.ts`: the same
  - **READ:** `.bkit/core/engine/commands/workflow/tests-base.ts`: its two `install` calls (the base-test check, and the Step 15 replay with a time limit) get the fix from `install` and need no change of their own
  - **DONE WHEN:** the four tests of the matrix pass, and a real worktree whose `node_modules` came from another store finishes setup
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `setup repeats the install with CI=true when pnpm has no terminal` fails because setup exits 5
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `setup exits 5 when the repeated install fails too` fails because only one install runs
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `reports a failed install with its own exit code, after the worktree is ready` (existing test) gains the check that exactly one install ran, and fails on a second install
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
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY` no longer appears in any `manage` prompt, and the ledger row reads `CLOSED`
  - **TEST FIRST:** n/a — prompt text that only an agent reads, and a ledger row
<!-- bkit:task 2 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Assumption: repeat only on this error.** Setting `CI=true` on every install would be shorter, but a project's own install scripts can behave differently when `CI` is set.

### Breaking Changes & Naming

None.

### Out of Scope

- Letting the Codex sandbox use the store in the home folder, which would remove one cause. Host settings belong to #1282.
- The install in the main checkout (`install` in `.bkit/core/engine/commands/workflow/branches.ts`). Other builds may be using that `node_modules`, so rebuilding it needs its own decision.
- Moving worktrees that already use the store inside the repo.

### Smallest fix

Task 1 is the smallest fix. It leaves the mismatch between hosts in place and only stops it from ending a build.

### How it was found

Seen on a real run: the resumed builds of #1143, #1127, #1335 and #1197. Running `CI=true pnpm install --frozen-lockfile` in the worktree and then setup again fixed it. Setting `npm_config_confirm_modules_purge=false` did not help, because pnpm 10.34.9 ignores it.

### References

- `docs/failures.jsonl` key `worktree-pnpm-store-flips-between-hosts-purge-no-tty`
- #260 — Create and refine the bkit-manage prompt: https://github.com/cbartens/bkit/issues/260
- #1282 — Ship aligned smooth-run host settings across all five hosts: https://github.com/cbartens/bkit/issues/1282
- #1073 — Prepare and install /bkit-manage across all five hosts: https://github.com/cbartens/bkit/issues/1073
- #1127 — Build agents read matched skills by path; ship flags keepers: https://github.com/cbartens/bkit/issues/1127
- #1143 — Guard: refuse once instead of asking; manager reviews retries: https://github.com/cbartens/bkit/issues/1143
- #1335 — Plan review ignores its ask setting in managed runs and at ship: https://github.com/cbartens/bkit/issues/1335
- #1197 — Most task groups fail first verify; half only on docs or missed checks: https://github.com/cbartens/bkit/issues/1197

## Issue comment — posted 2026-12-29T08:26:25.000Z

## Install fix now covers both ways setup starts pnpm · 29 December 2026

You approved the review findings, so I updated the description. It stays one small build, and the task numbers are the same.

### What changed

- **Task 1 covers both paths.** `install` in `.bkit/core/engine/commands/workflow/worktrees.ts` starts pnpm in two ways: directly, and through a small watchdog process when the caller sets a time limit. The old text read as if there were one. Both now get the same single second try with `CI=true`.
- **The time limit still holds.** With a limit, the second try gets only the time that is left, so a build never waits twice as long.
- **Two other callers are fixed as well.** `tests-base.ts` calls the same `install` twice: to check a test against the base branch, and to replay a test without the fix in Step 15 of a build. They need no change of their own.
- **One more test**, for the path with a time limit. That makes four.
- **Task 2 names the five `manage` prompts** that hold the hand workaround. It goes only after a real worktree has passed setup with the fix.
- **Task 2 also closes the ledger row** `worktree-pnpm-store-flips-between-hosts-purge-no-tty` in `docs/failures.jsonl`, which is still `OPEN`.

If [#1073 — Prepare and install /bkit-manage across all five hosts](https://github.com/cbartens/bkit/issues/1073) lands first, the workaround is removed from its one source file instead of the five copies.

Nothing here needs an answer from you.

### Dropped

None.

## Issue comment — posted 2026-12-29T12:50:31.000Z

Answered: A Accept, by owner, 2026-12-29 12:55 UTC

**Q1 — May this build start without you reading its plan again?**

**Background:** the setting `bkit.workflows.build.plan.ask` is on, so every build stops once and asks whether you want to review its plan. The plan here is the task list in this issue. You approved its review findings this morning ([comment](https://github.com/cbartens/bkit/issues/1367#issuecomment-8179425588)), and it has not changed since.

**What it does:** when pnpm (the package installer) stops because it has no terminal to ask in, setup repeats the install once with `CI=true`. Then the hand workaround comes out of the five `manage` prompts. It changes no protected file.

- A) Accept: the build goes ahead. This answer covers the plan only as this issue describes it. If the build adds a protected file or leaves the listed files, I ask you again.
- B) Review first: the build waits at its plan step until you have read the plan.

Recommended: A) Accept — step 7 (it keeps an earlier decision): you already approved this text.
Default if unanswered: the build waits at its plan step.

**Who can answer:** only you. The plan review is set to ask the owner.

## Issue comment — posted 2026-12-29T15:04:31.000Z

Answered: Q10 A Change to the safer way, by owner, 2026-12-29 21:18 UTC

**Q10 — May this build repeat the install in a safer way than `CI=true`?** (managed run of milestone v7, 30 December 2026)

You approved the plan of this issue with Q1 A. It says: when pnpm stops because it wants to empty `node_modules` and has no terminal to ask in, bkit runs the install once more with `CI=true`. That works, but `CI=true` also tells pnpm to stop asking, about any folder.

**What we found:** in rare setups pnpm then empties folders outside the worktree, the main checkout's `node_modules` included. bkit's reviewers found two such cases. The build added a check that predicts which folders pnpm will empty. An independent landing review then deleted files outside the worktree in three more ways, because pnpm decides by its own rules. Nothing real was lost: all of this ran in throwaway folders.

**The safer way:** bkit removes only the worktree's own `node_modules`, and only when it is a real folder and not a link. Then it runs the same install again, without `CI`. If pnpm wants to empty anything else, it stops with the same error as today, because nobody gave it permission.

I ran both ways with the real pnpm 10.34.9 in throwaway folders:

<!-- prettier-ignore -->
| Case | With `CI=true` alone | Safer way |
| --- | --- | --- |
| Normal project | Fixed | Fixed |
| Normal workspace with several packages | Fixed | Fixed |
| A package folder is a link to a folder outside | Outside files deleted, setup fails | Outside files kept, setup fails |
| A package's `node_modules` is a link to a folder outside | Outside files deleted | Outside files kept, install succeeds |
| `modules-dir` points outside | Outside files deleted | Outside files kept, pnpm stops with its error |
| Only the main checkout has a `pnpm-workspace.yaml` | Main checkout's `node_modules` emptied | Kept, pnpm stops with its error |

A) Change to the safer way. The check that predicts pnpm's folders is removed again. This build's own new tests are rewritten to match: three expect the second install to run with `CI=true`, and three belong to the removed check. No test that existed before this build changes. Cost: one more fix and review round.
B) Keep `CI=true` and extend the check with every rule by which pnpm picks its folders. Cost: more code, and a rule that we miss deletes files.
C) Drop the automatic repeat. Setup keeps stopping with the error, and a worker clears it by hand as today.

Recommended: A, step 6: it is more reliable, with less code than B. It departs from your Q1 answer, so it needs your yes.
Default if unanswered: the build waits. Nothing lands.

## Plan — docs/plans/202612/1367-worktree-setup-fails-plan.md — last committed 2026-12-29T15:19:19.000Z

# Worktree setup fails when pnpm asks to rebuild node_modules Implementation Plan

## Context

[#1367](https://github.com/cbartens/bkit/issues/1367): a resumed build stops with exit 5 when `pnpm install --frozen-lockfile` fails with `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`, because pnpm wants to rebuild `node_modules` and has no terminal to ask in.
Four builds in the v6.4 managed run on 24 and 25 December 2026 each needed a repair by hand, which used up one of the build's limited unstick attempts.

## Narrative

`bkit worktrees setup` prepares the separate checkout (worktree) that a build runs in, and installs its dependencies with `pnpm install --frozen-lockfile`.

**What happens:** when a build resumes, the install can stop with `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`. pnpm wants to delete and rebuild `node_modules`, asks for confirmation, and gives up because there is no terminal to answer in. Setup then ends with exit 5 and the build stops.

**What should happen:** setup lets pnpm rebuild `node_modules` in that worktree and carries on. The folder holds only installed packages, which pnpm can recreate from the lockfile.

**Why pnpm wants to rebuild it:** `node_modules` remembers which package store (pnpm's shared download folder) it was installed from. In the build that was diagnosed, the first install ran inside the Codex sandbox and used a store inside the repo. The resume ran on a host that uses the store in the home folder. The two did not match.

## Success Criteria

- A resumed build whose `node_modules` came from another store finishes `bkit worktrees setup` without help.
- Setup says in its output that it rebuilt `node_modules`, and why.
- Any other install failure still ends with exit 5 on the first try, with pnpm's own error shown.
- `CI` is set only for the repeated `pnpm` call, never for bkit itself.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The repeated install fails too | Exit 5, with the output of the second try. There is no third try. |
| The install fails for another reason, such as an outdated lockfile | Exit 5 at once, with no second try |
| pnpm cannot be started | Exit 6, as today |
| `CI` is already set | pnpm does not ask, so the first install passes and nothing changes |
| The install has a time limit (`timeoutMs`) and stops with this error | The second try gets only the time that is left. When the time runs out, `install` returns 124, as today. |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| An install that stops with the no-terminal error runs once more with `CI=true` and setup passes | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| When the second install fails too, setup exits 5 after exactly two installs | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| Another install error exits 5 after exactly one install | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| An install with a time limit also runs once more, and both tries together stay inside that limit | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| setup does not repeat the install when the workspace file is only in the main checkout | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 3 |
| an install does not repeat when a workspace package folder links outside the worktree | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 4 |
| the folders pnpm would empty are the worktree's own node_modules and each workspace package's | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 4 |
| the folders pnpm would empty include a package that has its own lockfile | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 5 |
| an install does not repeat when a package with its own lockfile links outside the worktree | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |

## Open Questions & Assumptions

- **Assumption: repeat only on this error.** Setting `CI=true` on every install would be shorter, but a project's own install scripts can behave differently when `CI` is set.
- **Assumption: the real-worktree check can be staged.** Installing a scratch worktree's `node_modules` with `pnpm --store-dir={other folder}` and then running setup brings up the same error as the diagnosed build. If it does not, Task 1's real-worktree check needs another way to make the mismatch. [check this first]

## Out of Scope

- Letting the Codex sandbox use the store in the home folder, which would remove one cause. Host settings belong to #1282.
- The install in the main checkout (`install` in `.bkit/core/engine/commands/workflow/branches.ts`). Other builds may be using that `node_modules`, so rebuilding it needs its own decision.
- Moving worktrees that already use the store inside the repo.

## Breaking Changes & Naming Review

None.

**Sensitive-file changes:** None

## Alternative Approaches & Recommendations

- **Smallest fix (suggestion, copied from the issue):** "Task 1 is the smallest fix. It leaves the mismatch between hosts in place and only stops it from ending a build." The plan takes Task 1 and also Task 2, as the issue asks.
- **How it was found (copied from the issue):** "Seen on a real run: the resumed builds of #1143, #1127, #1335 and #1197. Running `CI=true pnpm install --frozen-lockfile` in the worktree and then setup again fixed it. Setting `npm_config_confirm_modules_purge=false` did not help, because pnpm 10.34.9 ignores it."
- **`CI=true` on every install:** not taken, for the reason under `Open Questions & Assumptions`.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § File placement | covered | None. The change stays inside `.bkit/core/engine/`. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Conventions | covered | None. Integration tests are named `*.integration.test.ts`. |
| security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries | partial | The doc says nothing on the environment of install calls. `CI` goes only to the repeated child process, so no doc change. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Test first, § Integration, § Key test files | covered | The § Key test files row for the `worktrees` tests does not mention the repeat. Task 1 adds it. |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Repeat the frozen install once with `CI=true` when pnpm stops for lack of a terminal | `.bkit/core/engine/commands/workflow/worktrees.ts` | `git grep` for `install(` in `.bkit/core/engine/commands`; `git grep` for `ERR_PNPM`, `CI=true` and `CI: "true"` in `.bkit/core/engine` without test files; `docs/capabilities.md` rows that name install; pnpm 10.34.9's own code (built-in: the purge prompt is skipped when `CI` is set); the issue's run record (`npm_config_confirm_modules_purge` is ignored) | `install` in `worktrees.ts` runs the frozen install for setup and both `tests-base.ts` callers, with no second try. No other repeat for this error was found. | EXTEND | `install` gains one check and one second try, shared by its direct and time-limited paths. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Let setup rebuild node_modules

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Repeat the install once when pnpm stops for lack of a terminal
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

- [x] **TASK 2:** Remove the workaround from the manager prompts and close the ledger row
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 3 start -->

- [x] **TASK 3:** When only the main checkout holds a `pnpm-workspace.yaml`, the repeated install deletes and rebuilds the main checkout's `node_modules` while other runs use it
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1799` · **Round:** 1
  - **DONE WHEN:** `install` repeats only when pnpm would rebuild `node_modules` inside `wt`. When the nearest `pnpm-workspace.yaml` at or above `wt` lies outside `wt`, it returns the first status with pnpm's error and a log line naming that file, and setup exits 5 after one install.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `setup does not repeat the install when the workspace file is only in the main checkout` fails on a second install with `CI=true` and exit 0, with an untracked `pnpm-workspace.yaml` in the main checkout and a stub that stops with the no-terminal error unless `CI` is `true`

<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->

- [x] **TASK 4:** A worktree whose `node_modules` is a link to the main checkout's folder makes setup empty the main checkout's `node_modules` without asking
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1805` · **Round:** 1
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.ts`: add one check before the second install, with no new option or setting. The check goes through one exported function, `purgedFolders(wt)`, that lists the folders pnpm would empty. The list always starts with the worktree's own `node_modules`, followed by the `node_modules` of each workspace package, read from the `importers` keys of `pnpm-lock.yaml`. With no lockfile, the list holds the root folder alone.
  - **DONE WHEN:** `install` repeats with `CI=true` only when every folder of `purgedFolders(wt)` resolves to a path inside `wt`; a folder that does not exist yet resolves through its nearest existing parent. Otherwise it does not repeat, logs which folder points outside the worktree, and returns the first try's exit status, so setup ends with exit 5 and the linked folder is untouched. By hand with real pnpm, in a scratch folder with its own stores, a worktree whose root `node_modules` links to a scratch main folder ends with exit 5 after one install, with every file of the main folder still there; the task log records that result beside the one from before the fix, where the main folder was emptied.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `an install does not repeat when a workspace package folder links outside the worktree` fails because the stub records a second call with `CI=true` and `install` returns 0 (the whole package folder is the link, to a scratch folder outside the worktree)
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `the folders pnpm would empty are the worktree's own node_modules and each workspace package's` fails because `purgedFolders` does not exist

<!-- bkit:task 4 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** In a workspace with `sharedWorkspaceLockfile: false`, a package whose `node_modules` links to the main checkout is missed by the new check, so setup still empties the main checkout's folder
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1752` · **Round:** 2
  - **DONE WHEN:** `purgedFolders(wt)` also lists the `node_modules` of every folder inside `wt` that holds its own `pnpm-lock.yaml`, whatever the root lockfile names, so `install` does not repeat when one of them resolves outside `wt`. A worktree with no other lockfile gets the same list as today.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `the folders pnpm would empty include a package that has its own lockfile` fails because the list holds only the root `node_modules`, with a root lockfile that names only `.` and a second `pnpm-lock.yaml` in `packages/app`

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [ ] **TASK 6:** In a workspace with one lockfile per package (`sharedWorkspaceLockfile: false`), a package linked to the main checkout passes the new check, and the repeated install empties the main checkout's `node_modules` for that package
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1752` · **Round:** 2
  - **DONE WHEN:** `purgedFolders(wt)` also lists the `node_modules` of every workspace package that the root `pnpm-lock.yaml` does not name, including packages with their own `pnpm-lock.yaml` and packages reached through a link, so `install` returns the first try's exit status, logs the folder and does not repeat when one of them resolves outside `wt`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `an install does not repeat when a package with its own lockfile links outside the worktree` fails because the stub records a second call with `CI=true` and `install` returns 0 (`sharedWorkspaceLockfile: false` in `pnpm-workspace.yaml`, a root lockfile that names only `.`, and the whole `packages/app` folder linked to a scratch folder that holds its own `package.json` and `pnpm-lock.yaml`)

<!-- bkit:task 6 end -->
<!-- bkit:group 3 end -->
