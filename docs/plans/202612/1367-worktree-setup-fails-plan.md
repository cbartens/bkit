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
- Setup removes only the worktree's own `node_modules`, and only when it is a real folder and not a link. Files outside the worktree survive every case.
- The repeated install gets the same environment as the first: bkit adds no `CI` to it, and its own environment is not changed.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The repeated install fails too | Exit 5, with the output of the second try. There is no third try. |
| The install fails for another reason, such as an outdated lockfile | Exit 5 at once, with no second try |
| pnpm cannot be started | Exit 6, as today |
| `CI` is already set | pnpm does not ask, so the first install passes and nothing changes |
| The install has a time limit (`timeoutMs`) and stops with this error | The limit covers both tries and the removal, so the second try gets only the time that is left. When the time runs out, `install` returns 124, as today. |
| The worktree's `node_modules` is a link, or does not exist | No removal and no second try: the first try's exit status with pnpm's error, and one log line that says why. Setup ends with exit 5, and the folder behind the link is untouched. |
| A link inside `node_modules` points to a file or folder outside the worktree | The link is removed with `node_modules`; what it points to survives |
| `node_modules` cannot be removed (for example, permission denied) | No second try: the first try's exit status, and one log line with the reason |
| pnpm also wants to empty a folder that is not the worktree's own `node_modules` (a `modules-dir` outside, a `pnpm-workspace.yaml` that only the main checkout has, or a package's own `node_modules` with `shared-workspace-lockfile=false`) | The second try stops with the same error, because nothing gave pnpm permission. Exit 5, and that folder is untouched. |
| With one shared lockfile, a workspace package's `node_modules` in the worktree is a link to that package's folder in the main checkout | Setup finishes, and pnpm points the links in the main checkout's folder at the worktree. No file is deleted. An ordinary `pnpm install` in such a worktree does the same. The links break when the worktree is removed, and `pnpm install --frozen-lockfile` in the main checkout repairs them. The owner accepted this limit on 2026-12-29. |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Another install error exits 5 after exactly one install | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| An install that stops with the no-terminal error runs once more, without `CI` and after the worktree's real `node_modules` is gone, and setup passes | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 5 |
| When the second install fails too, setup exits 5 after exactly two installs | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 5 |
| An install with a time limit also runs once more, and both tries together stay inside that limit | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 5 |
| An install in a worktree with no `node_modules` stops after one try and says why | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 5 |
| When `node_modules` is a link, setup exits 5 after exactly one install and the folder behind the link is untouched | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |
| A file outside the worktree that a link inside `node_modules` points to survives the removal | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |
| When `node_modules` cannot be removed, the install is not repeated and the log says why | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |
| an install does not repeat when a package's node_modules is a link to a folder outside the worktree | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 7 |

## Open Questions & Assumptions

- **Owner's answer (29 December 2026): remove the folder instead of setting `CI`.** The owner chose option A of [Q10](https://github.com/cbartens/bkit/issues/1367#issuecomment-8189791859): bkit removes only the worktree's own real `node_modules` and repeats the same install without `CI`. This replaces the `CI=true` part of the plan that the owner accepted earlier. The tests that this build wrote for the old way are rewritten or removed; no test from before this build changes its expectation.
- **Assumption: repeat only on this error.** Any other failure needs a person or an agent to read it, so a second try would only hide it.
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
- **`CI=true` on the repeated install:** not taken. `CI=true` tells pnpm to stop asking about any folder, so in rare setups it empties folders outside the worktree, the main checkout's `node_modules` included.
- **A check that predicts which folders pnpm empties, before a repeat with `CI=true`:** not taken. pnpm picks its folders by its own rules, and each rule that the check misses deletes files.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § File placement | covered | None. The change stays inside `.bkit/core/engine/`. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Conventions | covered | None. Integration tests are named `*.integration.test.ts`. |
| security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries | partial | The doc says nothing on install calls. The repeat gives pnpm no extra permission and removes only the worktree's own folder, so no doc change. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Test first, § Integration, § Key test files | covered | The § Key test files row for the `worktrees` tests describes the earlier `CI=true` repeat. Task 6 corrects it. |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Remove the worktree's own `node_modules` and repeat the frozen install once when pnpm stops for lack of a terminal | `.bkit/core/engine/commands/workflow/worktrees.ts` | `git grep` for `install(` in `.bkit/core/engine/commands`; `git grep` for `ERR_PNPM` in `.bkit/core/engine` without test files; `docs/capabilities.md` rows that name install; pnpm 10.34.9's own code (built-in: only `CI` or `--force` skips the question, and both skip it for every folder); the issue's run record (`npm_config_confirm_modules_purge` is ignored) | `install` in `worktrees.ts` runs the frozen install for setup and both `tests-base.ts` callers. Node's own `fs.rmSync` with `recursive` removes a link and not what it points to. No other repeat for this error was found. | EXTEND | `install` gains one check of its own `node_modules`, one removal and one second try, shared by its direct and time-limited paths. |

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `purgedFolders` in `.bkit/core/engine/commands/workflow/worktrees.ts` | One `lstat` of the worktree's own `node_modules` in `install` | DELETE | It only served the check that predicts pnpm's folders, and the owner's answer Q10 A drops that check |
| `rebuildLeaves` in `.bkit/core/engine/commands/workflow/worktrees.ts` | The same `lstat` | DELETE | The same |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Let setup rebuild node_modules

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Repeat the install once when pnpm stops for lack of a terminal
  - **UPDATE:** `install` in `.bkit/core/engine/commands/workflow/worktrees.ts`: when a failed install's output (stdout or stderr) contains `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`, log that `node_modules` is being rebuilt and why, then run the same command once more in the way that Task 5 sets. `install` starts pnpm in two ways: directly, and through a `node -e` watchdog when `opts.timeoutMs` is set. Use one check and one second try for both. With `opts.timeoutMs`, give the second try only the time left of that limit, and return 124 without a second try when none is left (a limit of 0 or less takes the path with no limit).
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`: add the new tests and the one-install check on the existing test. These tests replace the shared `pnpm` stub with their own, which records whether `CI` was set on each call, and they clear `CI` for the test and restore it, because a CI runner already sets it. In the time-limit test, the first call uses part of the limit and the second runs longer than what is left but shorter than the whole limit, so `install` must return 124.
  - **UPDATE:** `docs/testing.md`: in § Key test files, add the single repeat on the no-terminal error to the `worktrees.integration.test.ts` row
  - **READ:** `.bkit/core/engine/commands/workflow/runtime.ts`: it reads `CI` to decide whether bkit runs in the cloud, so `CI` must not reach bkit's own environment
  - **READ:** `.bkit/core/engine/checks/before/env.ts`: the same
  - **READ:** `.bkit/core/engine/commands/workflow/tests-base.ts`: its two `install` calls (the base-test check, and the Step 15 replay with a time limit) get the fix from `install` and need no change of their own
  - **DONE WHEN:** the install repeats once on this error only, in both ways of starting pnpm; setup's output says that `node_modules` is rebuilt and why; `dist/` is rebuilt from the source; and a real worktree whose `node_modules` came from another store finishes setup, run with this branch's `dist/cli.js` and `CI` unset, in a scratch repo
  - **TEST FIRST:**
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
  - **DONE WHEN:** the repeated install never empties the main checkout's `node_modules`. Task 5's mechanism gives this: pnpm gets no permission to empty a folder, so it stops with its own error and setup exits 5.
  - **TEST FIRST:** n/a — Task 5 removes the check that this task added, together with its test. Task 5's tests show that the second install runs without `CI`.

<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->

- [x] **TASK 4:** A worktree whose `node_modules` is a link to the main checkout's folder makes setup empty the main checkout's `node_modules` without asking
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1805` · **Round:** 1
  - **DONE WHEN:** `install` does not repeat when the worktree's `node_modules` is a link, logs that, and returns the first try's exit status, so setup ends with exit 5 and the linked folder is untouched. Task 6 tests this, and repeats it by hand with the real pnpm.
  - **TEST FIRST:** n/a — Task 5 removes the check that this task added, together with its two tests. Task 6 tests the linked `node_modules`.

<!-- bkit:task 4 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 5 start -->

- [x] **TASK 5:** In a workspace with `sharedWorkspaceLockfile: false`, a package whose `node_modules` links to the main checkout is missed by the new check, so setup still empties the main checkout's folder
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1752` · **Round:** 2
  - **UPDATE:** `install` in `.bkit/core/engine/commands/workflow/worktrees.ts`: replace the `CI=true` repeat. On `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`, read `path.join(wt, "node_modules")` with `lstat`. When it is a real folder, log that `node_modules` is rebuilt and why, remove that folder only, and run the same command once more with the same environment as the first try, without adding `CI`. When it is a link or does not exist, do not repeat: log one line that says which of the two it is, and return the first try's status. When the removal fails, log the reason and return the first try's status. The time limit covers both tries and the removal: return 124 without a second try when no time is left after the removal. Correct the comments that describe the old way.
  - **DELETE:** `purgedFolders` in `.bkit/core/engine/commands/workflow/worktrees.ts`: it only served the check that predicts pnpm's folders
  - **DELETE:** `rebuildLeaves` in `.bkit/core/engine/commands/workflow/worktrees.ts`: the same
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`: the tests step removes four tests of this build that describe the old way, with the `purgedFolders` import and the `workspaceWorktree` helper that only they use: `setup repeats the install with CI=true when pnpm has no terminal` (the first test below replaces it), `setup does not repeat the install when the workspace file is only in the main checkout`, `an install does not repeat when a workspace package folder links outside the worktree`, and `the folders pnpm would empty are the worktree's own node_modules and each workspace package's`. The owner approved this with Q10 A.
  - **DONE WHEN:** `install` removes the worktree's own real `node_modules` and repeats once without `CI`; it never removes or predicts any other folder; `purgedFolders` and `rebuildLeaves` are gone from the source, the tests, `docs/` and `dist/`; the tests below pass; and `dist/` is rebuilt from the source
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `setup removes its own node_modules and repeats the install without CI when pnpm has no terminal` fails because the second call gets `CI=true` and still finds `node_modules` (the first call of the stub leaves a real `node_modules` in the worktree; each call records `CI` and whether `node_modules` exists; setup exits 0, its output says that `node_modules` is rebuilt and that pnpm had no terminal, and bkit's own `CI` is unchanged)
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `setup exits 5 when the repeated install fails too` fails because the second of the two calls gets `CI=true` — TASK 1's test, taken over because this task changes the environment that it asserts
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `an install with a time limit repeats once inside the same limit` fails because the second of the two calls gets `CI=true` — TASK 1's test, taken over for the same reason
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `an install does not repeat when the worktree has no node_modules` fails on a second call (exactly one call, the first try's status, and a log line that names `node_modules`)

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** In a workspace with one lockfile per package (`sharedWorkspaceLockfile: false`), a package linked to the main checkout passes the new check, and the repeated install empties the main checkout's `node_modules` for that package
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1752` · **Round:** 2
  - **UPDATE:** `docs/testing.md`: in § Key test files, make the `worktrees.integration.test.ts` row describe the new repeat, with no `CI=true` and no `purgedFolders`
  - **UPDATE:** `docs/failures.jsonl`: append the row with key `worktree-pnpm-store-flips-between-hosts-purge-no-tty` again with `bkit ledgers append`, still `CLOSED`, with a `summary` and `remediation` that describe the new repeat
  - **UPDATE:** `docs/deferrals.jsonl`: read the three rows whose key starts with `1367-worktree-setup-fails-challenge-low-`. Close each one that the new repeat resolves, with `bkit ledgers append` and the evidence. Check the two `enableGlobalVirtualStore` rows with the real pnpm first, and leave a row open when the check does not settle it.
  - **READ:** `.bkit/jsonl.md`: § Updating a Row, for the same-`key` append
  - **DEPENDS ON:** 5
  - **DONE WHEN:** a folder outside the worktree is untouched in each test below; the current rows of this feature in `docs/` name no `CI=true` as bkit's way; and the task log records a run with the real pnpm, in its own throwaway folder with its own stores, with this branch's `dist/cli.js` and `CI` unset: a normal project and a normal workspace finish `bkit worktrees setup` with exit 0 after the no-terminal error, and a worktree whose root `node_modules` is a link ends with exit 5 with every file behind the link still there
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `setup does not repeat the install when node_modules is a link` fails because the log does not say that `node_modules` is a link (the link points to a scratch folder outside the worktree that holds a file; setup exits 5 after exactly one call, and the link, the folder and the file are still there)
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `removing node_modules keeps a file outside the worktree that a link inside it points to` fails because `node_modules` is still there on the second call (one link to a file and one to a folder with a file, both outside; both files keep their content)
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `an install does not repeat when node_modules cannot be removed` fails on a second call (`fsFaults.refuseRemove` refuses the removal; exactly one call, the first try's status, and a log line with the reason)

<!-- bkit:task 6 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 3 findings

<!-- bkit:task 7 start -->

- [x] **TASK 7:** In a normal workspace, a package whose `node_modules` links to the main checkout gets its links there rewritten to point into the worktree, setup exits 0, and the main checkout's package breaks once the worktree is removed — accepted by owner
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1813` · **Round:** 3
  - **DONE WHEN:** either the install is not repeated when a workspace package's `node_modules` is a link that leads outside the worktree, or the owner accepts the rewrite and the Edge Cases row says so. No agent can settle it: the owner's decision `1367-repeat-install-without-ci-after-removing-own-node-modules` chose this way from a table that said "Outside files kept, install succeeds" for this case, without the fact that links there are rewritten, and it dropped the check of package folders. The owner decides between accepting this and a check of links only.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `an install does not repeat when a package's node_modules is a link to a folder outside the worktree` fails on a second call (the worktree has a `pnpm-workspace.yaml` naming `packages/*`, a real root `node_modules`, and `packages/app/node_modules` as a link to a scratch folder)
  - **TEST EXCEPTION:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `an install does not repeat when a package's node_modules is a link to a folder outside the worktree` — the test belongs to the fix I declined with Q25 A; answered as Q30 A, https://github.com/cbartens/bkit/issues/1367#issuecomment-8205171898 (owner, 2026-12-30)

<!-- bkit:task 7 end -->
<!-- bkit:group 4 end -->
