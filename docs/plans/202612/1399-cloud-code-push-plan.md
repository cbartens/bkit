# Get a code push through the full checks from every cloud host Implementation Plan

## Context

[#1399](https://github.com/cbartens/bkit/issues/1399), managed run [#1147](https://github.com/cbartens/bkit/issues/1147). This build is TASK GROUP 1 only: remove the causes that stop a code push from a cloud machine. TASK GROUP 2 (live pushes from each host) follows after group 1 is on GitHub's `dev`.

## Narrative

Before a push, Git's pre-push hook runs bkit's checks. A commit with code gets the full test suite, and no cloud session has yet pushed one through it. The causes are on the cloud machines, not in the code under test: two on Codex depend on the machine's speed, and three on Claude on the web come from running as `root`, a stand-in `rm` first on `PATH` and late clearing of finished processes.

Measured before any change (`docs/plans/202612/logs/1399-cloud-code-push/before-evidence.md`): 20 tests fail on Claude on the web, one more than the issue's 19. The extra one is a 16th permission test, `run exits 73 naming the queue folder when no ticket can be written` in `machine-lock.integration.test.ts`.

That measurement left out the shell tests. The gate of 30 December 2026 found one more failure there, the 21st: `refresh --worktree cleans up its scratch index and prints its error when snapshotting fails` in `tests/shell/bkit-graphify-refresh.bats`. It locked a file with `chmod 000`, which `root` reads anyway. The start script does not cover it, because `bats` starts without that script. The test itself covers it: it now fails the snapshot with a nested repository without a commit, which Git refuses for `root` too.

The issue numbers its group 1 tasks 1, 2, 6, 7 and 8. This plan numbers them in build order, and each title names the issue task:

<!-- prettier-ignore -->
| This plan | Issue task |
| --- | --- |
| TASK 1 | TASK 1 |
| TASK 2 | TASK 2 |
| TASK 3 | TASK 6 |
| TASK 4 | TASK 7 |
| TASK 5 | TASK 8 |

**The wrapper change is taken out again.** TASKS 2, 6 and 7 changed `bkit-test-awake.mjs`. The Build Challenge found a `MEDIUM` fault in it, and the owner had decided for that case, with ["Q35 A"](https://github.com/cbartens/bkit/issues/1399#issuecomment-8207577156), that the wrapper goes back to its state at `723f2aa7f` and the rest lands without it. TASK 8 does that. Wherever this plan describes the changed wrapper, its 6.4.0 hash and fixture, or the rule of 5 seconds, it describes the state before TASK 8. What stays of those three tasks: the 6.2.0 hash (TASK 2), and the `PATH` lookup in `scripts/ci/bkit-test-powers.mjs` with its test (TASK 6).

## Success Criteria

- The open test cause from Codex in the guard test (TASK 1) no longer depends on the machine's speed. The second one, the wrapper's Ctrl-C test (issue TASK 2, 2 of 80 repeats), is not fixed: it stays open as `awake-cancel-shell-misses-worker-orphaned-before-first-ps` in `docs/failures.jsonl`.
- The 19 tests that failed on Claude on the web pass there, with no test skipped and no assertion removed. All 20 failures of the first measurement pass without the `setpriv` prefix, and so does the shell test found later, which its own change covers and not the start script.

The three criteria marked "After TASK GROUP 2" are under `Out of Scope` with that group.

## Out of Scope

From the issue, word for word:

- bkit's guards on Codex and Antigravity: [#1397 — Get bkit's guards running in Codex and Antigravity cloud sessions](https://github.com/cbartens/bkit/issues/1397)
- Starting, waking and stopping cloud workers: [#1293 — Feature: Let /bkit-manage run cloud workers alongside local ones](https://github.com/cbartens/bkit/issues/1293)
- Making the full suite faster

**TASK GROUP 2 (issue TASKS 3, 4 and 5) is out of scope for this build.** It needs group 1 on GitHub's `dev` first, because a cloud session clones from there, and the manager starts it later. The issue stays open after this build.

- TASK 3 pushes one code commit from each host. TASK 4 clears dead processes on Codex, if still needed. TASK 5 records the results in `.bkit/core/.bkit/cloud.md`.
- All five rows of the issue's `Edge Cases` table concern those live pushes and move with the group.

Success criteria that move with it, word for word:

- After TASK GROUP 2: on Codex, Claude, Cursor and Antigravity, a new cloud session set up from the generated `bkit-cloud.md` pushes one commit with code to a `feat/*` branch. The full pre-push checks run and pass, with no `--no-verify`, no pull request and no Actions run.
- After TASK GROUP 2: on Claude and Cursor, bkit's guard holds the first `git push` once, and the identical retry runs.
- After TASK GROUP 2: `.bkit/core/.bkit/cloud.md` says for each host whether a code push works, how long it takes, and anything the reader must do first.

No task edits these:

- The pattern that blocks force pushes (`git push * +*`): an open question for the owner.
- `.husky/pre-push`: its four trial-branch lines are removed by the run's ending (`git revert` of `723f2aa7f`), not by a task.
- `.github/workflows/*`. `.github/workflows/bkit-ci.yml` (Run Integration Tests) also starts Vitest directly, with `pnpm exec vitest run`, and stays unchanged. That is harmless: the job runs on `ubuntu-latest` with no `container:`, so it is not `root` (from memory: GitHub's hosted Linux runners run steps as the `runner` user), and CI passed the permission tests on `703c1a6c3`. The start script would change nothing there. A workflow moved to a `root` container would need the start script too.

## Breaking Changes & Naming Review

No database, route or API contract changes.

**New names:** `scripts/ci/bkit-test-powers.mjs` with its export `startCommand`, and `scripts/ci/bkit-test-powers.test.mjs`.

**Behaviour that reaches projects (TASK 2, after TASK 8):**

- The shipped wrapper is unchanged from 6.4.0.
- `bkit upgrade` replaces an unedited 6.2.0 copy of the wrapper that sits beside the machine-lock script. This extends an existing migration, and rewrites 0 files in this repository.

**Sensitive-file changes:**

The owner accepted these edits on 29 December 2026: ["Q19 A, Q20 A"](https://github.com/cbartens/bkit/issues/1399#issuecomment-8201310371).

- `.bkit/templates/scripts/ci/bkit-test-awake.mjs` (TASK 2, shipped): `runAwake` records a `--shell` chain's process tree from the start of the command, with the tracking `holdLimit` already does. `cancelShell` adds the recorded processes that still run, matched by pid and start time, to the ones its own lists find. When its own list cannot be had, it behaves as today. No `setpriv` start goes into this file.
- `scripts/ci/bkit-test-awake.mjs` (TASK 2): the same bytes as the template.
- `.bkit/core/engine/install/modules/core.ts` (TASK 2, shipped): two entries added to `SHIPPED_AWAKE_HASHES`: `"4e3f08ea380afcd93d46f194aa637b015cd47254cfc302b30fd18118bf88a202"`, the wrapper of release 6.2.0, and `"4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8"`, the hash of the template text that TASK 2 replaces.
- `dist/install/modules/core.js` (TASK 2): rebuilt by `pnpm build` from that change, with both hashes.
- `scripts/ci/bkit-test-powers.mjs` (TASK 5 = issue TASK 8, new): on Linux, as `root`, with `setpriv` on `PATH`, it starts a command as `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search <command>`. Everywhere else it starts the command unchanged.
- `package.json` (TASK 5 = issue TASK 8), five script keys. Each holds `vitest run` once, and only the part shown changes:
  - `test`: `node scripts/ci/bkit-test-awake.mjs vitest run` becomes `node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-powers.mjs vitest run`
  - `test:integration`: `node scripts/ci/bkit-test-awake.mjs vitest run integration.test` becomes `node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-powers.mjs vitest run integration.test`
  - `test:coverage:unit`: the start `node scripts/ci/bkit-test-awake.mjs vitest run -c vitest.unit.config.ts` becomes `node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-powers.mjs vitest run -c vitest.unit.config.ts`
  - `bkit:gate:min`: inside the `--shell` string, `&& vitest run .bkit/core/engine/audits/repo/ledger-integrity.test.ts` becomes `&& node scripts/ci/bkit-test-powers.mjs vitest run .bkit/core/engine/audits/repo/ledger-integrity.test.ts`
  - `bkit:generate`: `${BKIT_LOCK_WAIT_S:+env LOCAL_STACK_LOCK_WAIT_S=${LOCAL_STACK_LOCK_WAIT_S:-$BKIT_LOCK_WAIT_S}} vitest run .bkit/core/engine/render -u` becomes `${BKIT_LOCK_WAIT_S:+env LOCAL_STACK_LOCK_WAIT_S=${LOCAL_STACK_LOCK_WAIT_S:-$BKIT_LOCK_WAIT_S}} node scripts/ci/bkit-test-powers.mjs vitest run .bkit/core/engine/render -u`
- `package.json` (TASK 5 = issue TASK 8), the script key `bkit:test:awake`: `node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/ci/bkit-test-awake.test.mjs` becomes `node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-powers.test.mjs`
- `scripts/ci/bkit-test-file.mjs` (TASK 5 = issue TASK 8), function `runCli`: old `spawnSync(spec.cmd, spec.args, …)`. New: for the `vitest` kind, `spawnSync` gets the command and arguments from `startCommand(spec.cmd, spec.args)`. The `.bats` and `.mjs` kinds are unchanged. `runnerCommand` is unchanged.
- `scripts/gate/bkit-gate-changed.mjs` (TASK 5 = issue TASK 8), function `run`: old `spawnSync(cmd, args, …)`. New: when `cmd` is `bin("vitest")` (stages `unit`, `related` and the Vitest batch of `named`), `spawnSync` gets `startCommand(cmd, args)`. The printed stage line keeps the original command.
- `.bkit/version` and installed copies: no change expected, because no mirrored source changes. If `bkit:generate`, which the code step runs, rewrites one from the changes above, that rewrite only.
- Test files that decide whether a check passes. They are listed because `.agents/rules.md` § Sensitive files says to treat a file as sensitive when unsure:
  - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` (TASK 1): one guard test reads the controlled clock.
  - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`: one new test (TASK 2), and two `process.kill(pid, 0)` assertions become `isRunning` assertions, which count a finished process as stopped (TASK 4 = issue TASK 7).
  - `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` (TASK 3 = issue TASK 6): the helper `pathWithoutDirenv`.
  - `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` (TASK 4 = issue TASK 7): the helper `pidAlive` counts state `Z` as stopped.
  - `.bkit/core/engine/install/modules/core.integration.test.ts` and `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt` (TASK 2): one new test and its fixture.
  - `scripts/ci/bkit-test-powers.test.mjs` (TASK 5, new).
  - `scripts/gate/bkit-gate-changed.test.mjs` (TASK 5): the fixture's file list gains the new script.
  - `.bkit/core/engine/audits/repo/package-json.test.ts` (TASK 5): the `bkit:generate` fixture gains `node` and the two scripts. No assertion changes.

Corrections from the landing review of `6376d83ab` (TASK 6). The manager of run #1147 approved them on 29 December 2026, because they stay in files the owner accepted ("Q19 A, Q20 A", same link) and make the wrapper do what was accepted:

- `.bkit/templates/scripts/ci/bkit-test-awake.mjs` and `scripts/ci/bkit-test-awake.mjs` (TASK 6), the same bytes: a `PATH` folder that cannot be read counts as not holding `ps`; `readTable` gives `null` on any error; the process list also reads the process group; on a Ctrl-C at a terminal, a live shell's own children outside the wrapper's group get `SIGINT`. What happens to a process whose parent has ended is TASK 7.
- `scripts/ci/bkit-test-powers.mjs` (TASK 6): it searches for `setpriv` only on Linux as `root`, and a `PATH` folder that cannot be read counts as not holding it.
- `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs`, `scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-powers.test.mjs` (TASK 6): new tests for each rule in `DONE WHEN`. No existing assertion or time limit changes.

The rule after a Ctrl-C (TASK 7). The owner approved it on 30 December 2026: ["Q35 A"](https://github.com/cbartens/bkit/issues/1399#issuecomment-8207577156). The manager of run #1147 passed the answer on, and it is Q1 = B in `docs/plans/202612/logs/1399-cloud-code-push/build-decision-1-2.md`. It replaces the manager's two earlier versions of the rule:

- `.bkit/templates/scripts/ci/bkit-test-awake.mjs` and `scripts/ci/bkit-test-awake.mjs` (TASK 7), the same bytes: after a Ctrl-C at a terminal, a leftover process has 5 seconds to end by itself, then each one still there gets one `SIGTERM`. The code that tells shells from programs goes away, with its second `ps` call. When a chain ends through a `SIGINT`, the wrapper waits 50 ms, so that it handles its own `SIGINT` first.
- `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs` (TASK 7), the same bytes: new tests, and new expectations for tests that this build added. No test that existed at `723f2aa7f` changes.

The return to `723f2aa7f` (TASK 8). The owner decided it with the same "Q35 A", for a finding above `LOW`, and the manager of run #1147 confirmed on 30 December 2026 that the Build Challenge counts as such a review:

- `.bkit/templates/scripts/ci/bkit-test-awake.mjs` and `scripts/ci/bkit-test-awake.mjs`: the bytes of `723f2aa7f` again.
- `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`: the tests of TASKS 2, 6 and 7 go. The two `isRunning` assertions of TASK 4 and the test of TASK 8 are the only differences from `723f2aa7f`.
- `.bkit/core/engine/install/modules/core.ts` with `dist/install/modules/core.js`: the 6.4.0 hash goes, the 6.2.0 hash stays.
- `.bkit/core/engine/install/modules/core.integration.test.ts` and `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt`: the 6.4.0 upgrade test and its fixture go.
- `.bkit/core/.bkit/templates.md`, with `.bkit/templates.md` and `.bkit/version` as `bkit upgrade` renders them: the sentence on leftover processes goes.

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

The shell test found by the gate (no task). The manager of run #1147 directed this fix on 30 December 2026, as the smallest change:

- `tests/shell/bkit-graphify-refresh.bats`, test `refresh --worktree cleans up its scratch index and prints its error when snapshotting fails`: `git init -q nested` replaces the unreadable file and its two `chmod` lines. The test's name and its three assertions stay.
- `package.json`, `scripts/ci/bkit-test-file.mjs` and `scripts/gate/bkit-gate-changed.mjs` get no further change for it: `bats` still starts without the start script.

## Edge Cases

The issue's rows all move with TASK GROUP 2. These are the plan's rows for group 1:

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The wrapper's own process list fails after a signal | As today: report it and wait, with no signal to a process it could not list |
| `root` on Linux without `setpriv` | The command starts unchanged |
| A process already started without the two powers starts another through the script | It starts (checked on this machine: nested `setpriv` exits 0) |
| macOS, Windows or a non-`root` user | The command starts unchanged |
| A `PATH` folder may not be entered | `scripts/ci/bkit-test-powers.mjs` starts the command all the same (TASK 6) |
| Ctrl-C at a terminal while a background job runs | As at `723f2aa7f` (TASK 8): when the foreground command ends almost at once, as `sleep` does, the wrapper ends at once and the job keeps running. When that command needs longer (measured with 200 ms), the wrapper still waits for the job, as before this build (open deferral `1399-cloud-code-push-ctrl-c-rare-leftovers`) |
| Ctrl-C on a program that dies at once and gives the terminal back to the shell, while a background job runs | As the row above (TASK 8): the wrapper ends at once and leaves the job running only when the foreground command ends almost at once. When that command needs longer (measured with 200 ms), the wrapper still waits for the job, as before this build (open deferral `1399-cloud-code-push-ctrl-c-rare-leftovers`) |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The guard answers with a firm refusal for a 56 KB command that also writes a protected file, whatever the machine's speed | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| `bkit upgrade` from the packed package replaces an unedited 6.2.0 copy of the wrapper | Manual | none: the packed-package run of TASK 2 | 2 |
| The hook tests without `direnv` pass when a stand-in for `rm` comes first on `PATH` | Integration | `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` | 3 |
| A finished process that is not cleared yet counts as stopped | Integration | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` | 4 |
| As `root` on Linux bkit's own test commands start without the two file-permission powers, and for any other user or system the command is unchanged | Unit | `scripts/ci/bkit-test-powers.test.mjs` | 5 |
| A full check runs the new script's test | Manual | none: the output of `pnpm bkit:test:awake` names both tests | 5 |
| starts the command when a PATH folder may not be entered | Unit | `scripts/ci/bkit-test-powers.test.mjs` | 6 |
| a Ctrl-C ends the wrapper when the program that started it dies at once and the shell takes the terminal back | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 8 |

## Open Questions & Assumptions

From the issue, with the issue's own task numbers:

- **First step:** the three fixes from Codex are on GitHub since `703c1a6c3`. TASKS 1, 2, 6, 7 and 8 must be there too before TASK 3, because a cloud session clones from there. So this issue takes two rounds: the first build does TASK GROUP 1 and lands. TASK GROUP 2 follows after the next push of `dev`, and the issue stays open until then.
- Sensitive files: TASK 2 changes the wrapper that every check runs under, TASK 8 changes how bkit's own test commands start, and TASK 4 changes the Codex setup script. All three need the owner's approval of the exact change.
- **Open: the pattern that blocks force pushes.** `git push * +*` comes from `.bkit/core/engine/install/shell-permissions.ts:285` and `:293`, and it ships to every project. A narrower pattern must still stop `git push origin +dev`. Changing it touches a guard, so the owner decides.
- Proved: TASK 8 also works inside a whole push. The `setpriv` prefix is proven for the test command itself: a full run with it had only the four other failures from the table. The push of `4c5de0799` on 30 December 2026 did not prove it: its newest commit is a `git revert`, and the hook skips the test suites for such a push. The push of `cec4a6775` on the same day proved it: the hook ran `bkit:gate:static-unit-integration`, and all suites passed.
- **Assumption:** `cancelShell` explains the rare Ctrl-C failure on Codex (2 of 80 repeats under load). It is proved on macOS with a slowed `ps`. On Codex the failure's own message was not kept.

Found while planning:

- **Assumption:** one record per second is not enough for TASK 2. The existing Ctrl-C test signals within the first second, so the record must hold the worker by then. [check this first] A worker started after the last record, whose parent exits before `ps` answers, can still be missed.
- **Assumption:** `root` on Linux with `setpriv` may change its capability set. In a container that forbids that, `setpriv` fails and the tests do not start.
- **Files outside the session's first allowed list:** the owner allowed these three on 29 December 2026 (["Q19 A, Q20 A"](https://github.com/cbartens/bkit/issues/1399#issuecomment-8201310371)).
  - `.bkit/core/engine/audits/repo/package-json.test.ts`: without the fixture change, three `bkit:generate` tests fail on the new start.
  - `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt`: a byte copy of today's template, to prove the new hash.
  - `docs/migrations.md`: the migration's release range becomes `6.1.0-6.4.x` (TASK 8 sets it back to `6.1.0-6.2.x`).
- **Correction:** the issue names three `process.kill(pid, 0)` checks in the wrapper's test. The one near line 2000 is inside `isRunning`, which already reads `/proc/{pid}/stat` on Linux and counts `Z` as stopped. Two change, near lines 2337 and 2357. They then accept a finished process that is not cleared yet, which is what the task asks.
- **Limit:** the upgrade reaches the wrapper only where `scripts/ci/bkit-machine-lock.sh` exists.
- **Out of this build:** no full gate runs `scripts/ci/bkit-test-limits.test.mjs` or `scripts/gate/bkit-gate-changed.test.mjs`. The changed-files gate runs them when a changed file is named in them. The gap is recorded as one row in `docs/failures.jsonl`. The new script's test does run in the full gate, through `bkit:test:awake`.

## Alternative Approaches & Recommendations

- **Smallest approach:** fix only what fails on Claude on the web (issue TASKS 6, 7 and 8). It leaves out issue TASKS 1 and 2, and gives up the success criterion on the two Codex causes. Not taken: `Decision order` step 1 (`Completeness over shortcuts`).
  - Suggestion, "How it was found", word for word: "Seen on real runs: six test pushes from Codex Cloud on 29 December 2026, for [#1365 — Set up a bkit cloud environment for Claude, Codex and Cursor](https://github.com/cbartens/bkit/issues/1365). The dependency audit stopped the first, the full suite stopped the next four, and the docs commit went through. Owner, 2026-12-29: "any push issues remaining create one more follow up issue that covers all hosts". The causes on Claude on the web were found in the managed run of [#1147 — Manage: v7 milestone](https://github.com/cbartens/bkit/issues/1147), in the cloud builds of [#1318 — Protect the GitHub token in the Antigravity setup advice](https://github.com/cbartens/bkit/issues/1318) and [#1320 — Set a Node floor that excludes the worker crash](https://github.com/cbartens/bkit/issues/1320)."
  - Suggestion, owner choice, word for word: "Four lines in `.husky/pre-push` give this branch its short checks. The owner approved them for every cloud build branch of this run ("Q18 A", 29 December 2026). Leave them alone until the ending below."
- **`setpriv` inside `bkit-test-awake.mjs`:** rejected. It ships to every project, and a `root` container with files of another user would lose write access (step 1: the issue's newer revision).
- **`setpriv` in front of `git push`:** rejected. bkit's guard does not see a push behind it (step 2).
- **A literal `setpriv` prefix in `package.json`:** rejected. It fails where `setpriv` is missing, such as macOS (step 3).
- **Skipping the permission tests as `root`:** rejected (step 1: no skipped test).
- **Own process handling in the start script:** rejected. `runAwake` already forwards stop signals and the exit status (`Improve over duplicate`).
- **Recording the tree through the same `spawnSync` call that `cancelShell` uses:** not recommended. The test preload `lookupFailurePreload` counts those calls, so existing tests and projects' unedited test copies would break. An asynchronous `ps` avoids that (step 6: maintainability).

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes | `docs/architecture.md` § File placement | covered | None |
| Technology | `docs/technology.md` | yes | `docs/technology.md` § Build & Output, § Conventions | covered | None |
| Security | `docs/security.md` | yes | `docs/security.md` § Shell Injection | partial | Nothing on test process capabilities. The issue and a run on this machine are the evidence. The start script passes arguments without a shell |
| Testing | `docs/testing.md` | yes | `docs/testing.md` § Where tests live, § Test reports, § Local test sleep prevention, § Runner configuration, § Test first | partial | TASKS 2 and 5 add the new behaviour to § Local test sleep prevention |
| Data schema | `docs/data-schema.md` | no: no database | none | none | None |
| Design | `docs/design.md` | no: no UI | none | none | None |
| Observability | `docs/observability.md` | no: no log names change | none | none | None |
| Deployments | `docs/deployments.md` | no: CI and release are unchanged | none | none | None |
| Setup | `docs/setup.md` | no: the everyday commands keep their names | `docs/setup.md` command table | covered | None |
| Noise | `docs/noise.md` | no: no signal changes | none | none | None |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| A guard test independent of machine speed | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | `grep -n "cpuUsage\|deadline\|performance" …guardrails-tiers.test.ts`; `git grep -n "cpuUsage\|Date\.now" -- .bkit/core/hooks` | `classifyPastDeadline` — controls both clocks the guard reads | EXTEND | The test calls it with a deadline that never passes |
| Know a chain's process tree before a signal | `.bkit/templates/scripts/ci/bkit-test-awake.mjs` | `grep -n` for `holdLimit`, `cancelShell`, `processTable`; `git grep -ln "stat="` | `holdLimit` — records the tree with start times, only under a hold limit | EXTEND | Share its tracking with `--shell` chains |
| Update an unedited shipped wrapper | `.bkit/core/engine/install/modules/core.ts` | `grep -n "SHIPPED_AWAKE_HASHES"`; `sha256sum` of every git version of the template; `docs/migrations.md` | `migrateHoldSupervisor` and `SHIPPED_AWAKE_HASHES` | EXTEND | One hash |
| The old wrapper text for the upgrade test | `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt` | `git ls-files tests/fixtures`, filtered for `awake`; `grep -n "shippedAwake" …core.integration.test.ts` | `bkit-test-awake-6.1.1.mjs` holds another release's text | NEW | (a): no fixture holds the replaced text |
| A `PATH` without `direnv` | `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` | `git grep -ln "pathWithoutDirenv\|nodirenv"` | `pathWithoutDirenv` — links every tool into one folder | EXTEND | Link only a folder that holds `direnv` |
| Count a finished process as stopped | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` | `git grep -ln "stat="`; `grep -n "isRunning\|pidAlive"` | `isRunning` in `junit.test.ts` (not exported) and in the wrapper's test | EXTEND | `pidAlive` reads the state the same way. The wrapper's test uses its own `isRunning` |
| Start bkit's tests without the two powers | `scripts/ci/bkit-test-powers.mjs` | `git grep -ln -e setpriv -e dac_override -e capsh -- ':!docs/plans'` (no hit); `grep -i -e setpriv -e awake -e test-limits docs/capabilities.md` (no owner); Node has no call that drops a Linux capability (from memory) | `runAwake` — starts a command, forwards signals and status. Adding `setpriv` to it breaks projects whose `root` containers hold another user's files | NEW | (b): extending the wrapper breaks its consumers. The script reuses `runAwake` to start the command |

**Ledger rows:** None

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Remove the causes

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Take the machine's speed out of the guard test (issue TASK 1)
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`: the test `advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny` makes its `classifyShell` call through `classifyPastDeadline(() => false)`, the controlled CPU and wall clock that the deadline tests use
  - **READ:** `classifyPastDeadline` in `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`: it loads `FETCH_PARTS` and creates `.git`
  - **DONE WHEN:** the test passes when the real `process.cpuUsage` is made to jump past 200 ms on every read; its expected verdict (`deny`, `hard`, `live-file-write`) and its two `secretFileKind` time assertions are unchanged, so it still fails when the guard answers anything but the firm refusal
  - **TEST FIRST:** n/a — no behaviour change: the change is to the test itself

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Make the wrapper find every worker after Ctrl-C (issue TASK 2) — built, then taken out again by TASK 8, except the 6.2.0 hash
  - **UPDATE:** `cancelShell` in `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: know the process tree before the signal arrives. Add the recorded processes that still run (same pid and start time) to its own list; a record already being taken when the signal arrives counts. When its own list cannot be had, behave as today
  - **UPDATE:** `runAwake` in `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: record a `--shell` chain's tree from the start of the command, often enough to hold a worker signalled in the first second, and stop recording when the command closes
  - **UPDATE:** `holdLimit` in `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: share its tracking instead of copying it. Do not send the record's `ps` calls through `spawnSync` (see `lookupFailurePreload` in the test file)
  - **UPDATE:** `scripts/ci/bkit-test-awake.mjs`: the same bytes as the template
  - **UPDATE:** `scripts/ci/bkit-test-awake.test.mjs`: the same bytes as the template's test
  - **UPDATE:** `SHIPPED_AWAKE_HASHES` in `.bkit/core/engine/install/modules/core.ts`: add `4e3f08ea380afcd93d46f194aa637b015cd47254cfc302b30fd18118bf88a202` (the wrapper of release 6.2.0) and `4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8` (the text this task replaces), so that an unedited copy in a project is still updated
  - **UPDATE:** `dist/install/modules/core.js`: rebuilt by `pnpm build`
  - **CREATE:** `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt`: a byte copy of the template as it is before this task
  - **UPDATE:** `docs/testing.md`: § Local test sleep prevention says that a `--shell` chain's process tree is recorded from the start
  - **UPDATE:** `docs/migrations.md`: the row "Machine-lock copies without the hold limit" covers releases `6.1.0-6.4.x`
  - **DONE WHEN:**
    - the test `a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants` passes with a `ps` that takes 350 ms longer (a `ps` first on `PATH` that runs `sleep 0.35` and then the real `ps`)
    - every existing test in the wrapper's test file passes with its lines unchanged, among them the three `shell cancellation retries an unavailable first lookup` tests, `shell cancellation bounds persistent lookup failure and reports it`, `cancellation fixture reports captured wrapper diagnostics on failure`, `cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element` and `nested cancellation teardown does not signal exited wrapper pids after clean inner completion`. If one cannot, only the preload may change, no assertion
    - both copies of the wrapper and of its test are identical; `pnpm bkit:test:file .bkit/core/engine/install/modules/core.integration.test.ts`, `pnpm bkit:test:file .bkit/core/engine/audits/repo/test-file-script.integration.test.ts`, `pnpm bkit:test:awake` and `pnpm bkit:check:dist` pass
    - installed from the packed tarball in an empty folder, after `bkit install`, `bkit upgrade` replaces the fixture's text beside a machine-lock script with the new wrapper, and `bkit check` passes
    - the same packed run replaces an unedited 6.2.0 wrapper too, with the text from `git show v6.2.0:.bkit/templates/scripts/ci/bkit-test-awake.mjs` (hash `4e3f08ea380afcd93d46f194aa637b015cd47254cfc302b30fd18118bf88a202`); no second fixture is added
  - **TEST FIRST:** n/a — taken out again by TASK 8, with both of its tests; `build-tests-red-1-1.md` and `build-tests-green-1-1.md` keep their results

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Let the hook tests without `direnv` keep the machine's own `PATH` folders (issue TASK 6)
  - **UPDATE:** `pathWithoutDirenv` in `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts`: keep each `PATH` folder as it is, in order, and only for a folder that holds `direnv` use a folder of links to its other tools
  - **DONE WHEN:**
    - `direnv not on PATH → gates run, no warning` and `no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it` pass with Claude Code's stand-in for `rm` first on `PATH`, their assertions unchanged
    - the hook still finds no `direnv`: both tests also pass with a folder holding a stand-in `direnv` added to `PATH`
  - **TEST FIRST:** n/a — no behaviour change: the change is to the test helper itself

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Count a finished process as stopped before the machine clears it (issue TASK 7)
  - **UPDATE:** `pidAlive` in `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts`: read the process state with `ps` and count `Z` as stopped, as `isRunning` does in `junit.test.ts`
  - **READ:** `isRunning` in `.bkit/core/engine/commands/workflow/junit.test.ts`: the state check
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs`: the two `assert.throws(() => process.kill(pid, 0), …)` lines, in `forwards POSIX cancellation to the command and releases the assertion` and `holds a real macOS assertion only while the command runs`, become `assert.equal(isRunning(pid), false)`, one line for one line. `isRunning` itself already counts `Z` as stopped on Linux
  - **UPDATE:** `scripts/ci/bkit-test-awake.test.mjs`: the same bytes as the template's test
  - **DEPENDS ON:** 2
  - **DONE WHEN:**
    - `grandchildren of the command are stopped with it, and the wrapper's own caller is not signalled` and `a grandchild whose parent exited is stopped with the command at the hold limit` pass on Claude on the web
    - `pidAlive` still returns `true` for a sleeping process, so both tests still fail when a child process really survives; `pnpm bkit:test:awake` passes
  - **TEST FIRST:** n/a — no behaviour change: the change is to the test helper itself

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Run bkit's own tests without `root`'s file-permission powers (issue TASK 8)
  - **CREATE:** `scripts/ci/bkit-test-powers.mjs`: for bkit's own checkout only, with the same "never shipped" header as `bkit-test-limits.mjs`. It exports `startCommand(cmd, args, system)`, which returns `{ cmd, args }`: on Linux, as `root`, with `setpriv` on `PATH`, the `setpriv` start from `Breaking Changes & Naming Review`; else both unchanged. `system` holds the platform, user id and whether `setpriv` is there, so tests can set them. Run as a program (`node scripts/ci/bkit-test-powers.mjs <command> [args...]`), it starts that through `runAwake`, imported only on this path
  - **READ:** `runAwake` in `scripts/ci/bkit-test-awake.mjs`: start, signals and exit status
  - **UPDATE:** `package.json`: the five script keys `test`, `test:integration`, `test:coverage:unit`, `bkit:gate:min` and `bkit:generate`, exactly as listed under `Sensitive-file changes`
  - **UPDATE:** `package.json`: the script key `bkit:test:awake` gets `scripts/ci/bkit-test-powers.test.mjs` at its end, so that a full check runs the new script's test
  - **UPDATE:** `runCli` in `scripts/ci/bkit-test-file.mjs`: the `vitest` kind starts through `startCommand`
  - **UPDATE:** `run` in `scripts/gate/bkit-gate-changed.mjs`: a `bin("vitest")` command starts through `startCommand`; the printed stage line stays as it is
  - **UPDATE:** `mechanicalGateFixture` in `scripts/gate/bkit-gate-changed.test.mjs`: its copied file list gains `scripts/ci/bkit-test-powers.mjs`
  - **UPDATE:** `generationFixture` in `.bkit/core/engine/audits/repo/package-json.test.ts`: the temp folder holds `node`, `scripts/ci/bkit-test-powers.mjs` and `scripts/ci/bkit-test-awake.mjs`; assertions unchanged
  - **UPDATE:** `docs/testing.md`: § Local test sleep prevention says that as `root` on Linux bkit's own test commands start without the two file-permission powers, and that a new command that starts Vitest goes through this script
  - **DONE WHEN:**
    - as `root` and without the `setpriv` prefix, `pnpm bkit:test:file` passes all 16 permission tests in `.bkit/core/engine/commands/lib.test.ts`, `decisions.test.ts`, `ledgers.test.ts`, `run-facts.test.ts`, `steps.test.ts`, `tests-jump.test.ts`, `workflows-close.test.ts`, `worktrees.test.ts` (those under `commands/workflow/`) and `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts`
    - `pnpm bkit:test:file` passes `package-json.test.ts` and `test-file-script.integration.test.ts` under `.bkit/core/engine/audits/repo/`, and `pnpm bkit:test:file scripts/gate/bkit-gate-changed.test.mjs` passes as it did before the change
    - `bkit-test-awake.mjs` and every file under `.bkit/core`, `.bkit/shared`, `.bkit/templates` and `dist/` are untouched by this task, and nothing changes for any other user or system
    - the new test file imports the script inside each test, so a missing script fails the named tests
    - `pnpm bkit:test:awake` runs `scripts/ci/bkit-test-powers.test.mjs` too, and passes
  - **TEST FIRST:**
    - `scripts/ci/bkit-test-powers.test.mjs` `starts the tests without the file-permission powers when it runs as root on Linux` fails on the script not existing yet, so no command gets the `setpriv` start
    - `scripts/ci/bkit-test-powers.test.mjs` `leaves the command unchanged for any other user or system` fails on the script not existing yet, so nothing shows that other users and systems keep the command as given

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Fix what the landing review found

This is this plan's second group. It is not the issue's TASK GROUP 2, which stays out of this build.

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Keep the record of processes from changing a run, and signal every process the wrapper waits for — built, then taken out again by TASK 8, except the change to `scripts/ci/bkit-test-powers.mjs`
  - **UPDATE:** `psBinary` in `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: a `PATH` folder whose lookup throws counts as not holding `ps` (`statSync` with `throwIfNoEntry: false` still throws `EACCES` and `ELOOP`)
  - **UPDATE:** `readTable` in `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: resolve `null` on any error, a throw from starting `ps` included
  - **UPDATE:** `cancelShell` in `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: with its call in `forward`, read the process group in the same `ps` call. On a Ctrl-C at a terminal, send `SIGINT` to a live shell's own children outside the wrapper's group, and never a `SIGTERM` to the chain's own shell. TASK 7 holds the rule for a process whose parent has ended
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: the comment above `cancelShell` is true for a Ctrl-C at a terminal and for a passed-on signal
  - **UPDATE:** `scripts/ci/bkit-test-awake.mjs`: the same bytes as the template
  - **UPDATE:** `scripts/ci/bkit-test-awake.test.mjs`: the same bytes as the template's test
  - **UPDATE:** `scripts/ci/bkit-test-powers.mjs`: search for `setpriv` only on Linux as `root`, and count a folder whose lookup throws as not holding it
  - **UPDATE:** `docs/testing.md`: § Local test sleep prevention is true for both ways of cancelling
  - **DEPENDS ON:** 5
  - **DONE WHEN:**
    - keeping the record can never end a run or change its result: as a user without `root`'s file powers, `mkdir locked && chmod 000 locked`, then `PATH="$PWD/locked:$PATH" node scripts/ci/bkit-test-awake.mjs --shell "echo start; sleep 1; echo end"` prints both words and exits 0
    - a cancel stops every recorded process, on a Ctrl-C at a terminal as with `kill -TERM`; TASK 7 says when
    - a process in the wrapper's own group still gets the Ctrl-C once, and a normal end still leaves background processes alone
    - a foreground command that needs 2 seconds of cleanup after `SIGINT` finishes it and gets no `SIGTERM`: directly in the chain, inside a nested script and through `pnpm run`
    - each process gets at most one `SIGTERM` from the rule for orphans, and a reused process number gets none
    - the older test `a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants` passes unchanged
    - the wrapper's test file has a test for each of the points above; those that pass before the change guard it and are not in `TEST FIRST`
    - every existing test in both test files passes with its lines and time limits unchanged; both copies of the wrapper and of its test are identical; `pnpm bkit:test:awake` passes
    - `SHIPPED_AWAKE_HASHES` is unchanged, because `6376d83ab` was never released
    - a `ps` that hangs after the chain has ended (a LOW finding) is fixed only if the changes above fix it; otherwise it has one row in `docs/deferrals.jsonl`
  - **TEST FIRST:**
    - `scripts/ci/bkit-test-powers.test.mjs` `starts the command when a PATH folder may not be entered` fails on the script ending with an error instead of starting the command (the folders on `PATH` are one with mode 000 and one link to itself, which throws for `root` too)

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Give leftover processes 5 seconds after a Ctrl-C, then stop each with one `SIGTERM` — built, then taken out again by TASK 8
  - **UPDATE:** `cancelShell` in `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: after a Ctrl-C at a terminal, a tracked process whose parent has ended, never the chain's own shell, gets one `SIGTERM` once 5 seconds have passed. The 5 seconds are a fixed constant with no setting. The rule no longer asks whether the parent was a shell, which group the process is in, or what its parent got
  - **UPDATE:** `runAwake` in `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: when a `--shell` chain closes with exit code 130 or by the signal `SIGINT`, wait 50 ms before `await cleanup`, so that the wrapper handles its own `SIGINT` first. The cancel starts only from the signal, never from the exit code
  - **UPDATE:** `recordTree` in `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: record and return only the tree. Take out `noteParents`, `SHELL`, `noteShells` and what only they used, for example a `readPs` left with one caller
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: the comments above `cancelShell` and `recordTree` say what the code does now
  - **UPDATE:** `scripts/ci/bkit-test-awake.mjs`: the same bytes as the template
  - **UPDATE:** `scripts/ci/bkit-test-awake.test.mjs`: the same bytes as the template's test
  - **UPDATE:** `docs/testing.md`: § Local test sleep prevention says plainly that a leftover process has 5 seconds for its cleanup after a Ctrl-C at a terminal, and that a process that ignores `SIGTERM` is still waited for
  - **DEPENDS ON:** 6
  - **DONE WHEN:**
    - on a pseudo-terminal, a Ctrl-C ends each of these with exit 130 about 5 seconds later and leaves nothing running: `sleep 25 & sleep 60`; `sh nested.sh` (the script starts `sleep 25 &`, then `sleep 60`); a chain whose detached helper has lost its parent; `dash -c 'sleep 25 & sleep 60'` (or `zsh`; where the machine has neither, the skip names both); a nested script with `sleep 25 & exec sleep 60`
    - the same holds when the wrapper is stopped with `SIGSTOP` before the Ctrl-C and continued 0.3 seconds later, once with `sleep 25 & sleep 60` and once with `sh nested.sh`
    - a worker that needs 2 seconds of cleanup after `SIGINT` finishes it and gets no `SIGTERM`: directly in the chain, in a nested script, and as a nested script's background job
    - a chain that exits 130 by itself, with no Ctrl-C, leaves its background process alone
    - a Ctrl-C with nothing left behind takes as long as before, and each process gets at most one `SIGTERM`
    - the test of the old rule, `a Ctrl-C at a terminal waits for a nested background job when ps cannot read the commands`, is gone, because the owner's decision takes its rule away
    - `a normal end of a --shell chain sends a recorded background process no signal` learns from the process list, not from the call for the commands, that the job is recorded; its assertions stay
    - every test that existed at `723f2aa7f` passes with its lines and time limits unchanged; the slow cases run side by side
    - both copies of the wrapper and of its test are identical; `pnpm bkit:test:awake` passes; `SHIPPED_AWAKE_HASHES` is unchanged
    - each case ran at least 20 times on Linux, some of them under load, with nothing left running
    - limit accepted by the owner with "Q35 A": no further rule is added. If the manager's review finds anything above LOW, the wrapper goes back to its state at `723f2aa7f`
  - **TEST FIRST:** n/a — taken out again by TASK 8, with its tests; `build-tests-red-2-4.md` and `build-tests-green-2-3.md` keep their results

<!-- bkit:task 7 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 8 start -->

- [x] **TASK 8:** A Ctrl-C on a program that dies at once, as `git push` does while its hook runs, leaves the wrapper waiting in the background for as long as a leftover background job lives, which for a server is forever
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-test-awake.mjs:364` · **Round:** 1
  - **DONE WHEN:** the recorded owner decision "Q35 A" (Q1 = B in `build-decision-1-2.md`) settles this: after a finding above `LOW`, the wrapper goes back to its state at `723f2aa7f`, and no further rule is added. Both copies of the wrapper hold that text again (hash `4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8`). What only the changed wrapper needed goes with it: its tests in both copies of the test file, the 6.4.0 hash with its fixture and its upgrade test, and the sentences in `docs/testing.md`, `docs/migrations.md` and `.bkit/core/.bkit/templates.md` with its installed copy. The 6.2.0 hash and the two `isRunning` assertions of TASK 4 stay. After a Ctrl-C whose parent dies at once, the wrapper ends at once and leaves the background job running when the foreground command ends almost at once, as `sleep` does; when that command needs longer (measured with 200 ms), the wrapper still waits for the background job, as it did before this build, and that is the open deferral `1399-cloud-code-push-ctrl-c-rare-leftovers`
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C ends the wrapper when the program that started it dies at once and the shell takes the terminal back` fails on the wrapper still waiting for `sleep 25` 8 seconds after the Ctrl-C (`sleep 25 & sleep 60` on a pseudo-terminal; the wrapper's parent leads the terminal's foreground group with the default `SIGINT` action, and the session leader takes the terminal back as soon as that parent has died; the test asserts only that the wrapper ends, and stops the job itself)

<!-- bkit:task 8 end -->
<!-- bkit:group 3 end -->
