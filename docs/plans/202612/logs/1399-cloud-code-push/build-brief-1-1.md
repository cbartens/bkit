# Brief: group 1 — Remove the causes

Plan: Get a code push through the full checks from every cloud host Implementation Plan

## Why and what

### Context

[#1399](https://github.com/cbartens/bkit/issues/1399), managed run [#1147](https://github.com/cbartens/bkit/issues/1147). This build is TASK GROUP 1 only: remove the causes that stop a code push from a cloud machine. TASK GROUP 2 (live pushes from each host) follows after group 1 is on GitHub's `dev`.

### Narrative

Before a push, Git's pre-push hook runs bkit's checks. A commit with code gets the full test suite, and no cloud session has yet pushed one through it. The causes are on the cloud machines, not in the code under test: two on Codex depend on the machine's speed, and three on Claude on the web come from running as `root`, a stand-in `rm` first on `PATH` and late clearing of finished processes.

Measured before any change (`docs/plans/202612/logs/1399-cloud-code-push/before-evidence.md`): 20 tests fail on Claude on the web, one more than the issue's 19. The extra one is a 16th permission test, `run exits 73 naming the queue folder when no ticket can be written` in `machine-lock.integration.test.ts`.

The issue numbers its group 1 tasks 1, 2, 6, 7 and 8. This plan numbers them in build order, and each title names the issue task:

<!-- prettier-ignore -->
| This plan | Issue task |
| --- | --- |
| TASK 1 | TASK 1 |
| TASK 2 | TASK 2 |
| TASK 3 | TASK 6 |
| TASK 4 | TASK 7 |
| TASK 5 | TASK 8 |

### Success Criteria

- The two open test causes from Codex no longer depend on the machine's speed.
- The 19 tests that failed on Claude on the web pass there, with no test skipped and no assertion removed. All 20 measured failures pass without the `setpriv` prefix.

The three criteria marked "After TASK GROUP 2" are under `Out of Scope` with that group.

### Out of Scope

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

## Where it fits

- Group 1: Remove the causes — this group
  - TASK 1: Take the machine's speed out of the guard test (issue TASK 1) — open
  - TASK 2: Make the wrapper find every worker after Ctrl-C (issue TASK 2) — open
  - TASK 3: Let the hook tests without `direnv` keep the machine's own `PATH` folders (issue TASK 6) — open
  - TASK 4: Count a finished process as stopped before the machine clears it (issue TASK 7) — open
  - TASK 5: Run bkit's own tests without `root`'s file-permission powers (issue TASK 8) — open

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
- `.agents/skills/systematic-debugging/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Take the machine's speed out of the guard test (issue TASK 1)
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`: the test `advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny` makes its `classifyShell` call through `classifyPastDeadline(() => false)`, the controlled CPU and wall clock that the deadline tests use
  - **READ:** `classifyPastDeadline` in `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`: it loads `FETCH_PARTS` and creates `.git`
  - **DONE WHEN:** the test passes when the real `process.cpuUsage` is made to jump past 200 ms on every read; its expected verdict (`deny`, `hard`, `live-file-write`) and its two `secretFileKind` time assertions are unchanged, so it still fails when the guard answers anything but the firm refusal
  - **TEST FIRST:** n/a — no behaviour change: the change is to the test itself

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Make the wrapper find every worker after Ctrl-C (issue TASK 2)
  - **UPDATE:** `cancelShell` in `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: know the process tree before the signal arrives. Add the recorded processes that still run (same pid and start time) to its own list; a record already being taken when the signal arrives counts. When its own list cannot be had, behave as today
  - **UPDATE:** `runAwake` in `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: record a `--shell` chain's tree from the start of the command, often enough to hold a worker signalled in the first second, and stop recording when the command closes
  - **UPDATE:** `holdLimit` in `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: share its tracking instead of copying it. Do not send the record's `ps` calls through `spawnSync` (see `lookupFailurePreload` in the test file)
  - **UPDATE:** `scripts/ci/bkit-test-awake.mjs`: the same bytes as the template
  - **UPDATE:** `scripts/ci/bkit-test-awake.test.mjs`: the same bytes as the template's test
  - **UPDATE:** `SHIPPED_AWAKE_HASHES` in `.bkit/core/engine/install/modules/core.ts`: add `4e3f08ea380afcd93d46f194aa637b015cd47254cfc302b30fd18118bf88a202` (the wrapper of release 6.2.0) and `4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8` (the text this task replaces), so that an unedited copy in a project is still updated
  - **UPDATE:** `dist/install/modules/core.js`: rebuilt by `pnpm build`
  - **CREATE:** `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs`: a byte copy of the template as it is before this task
  - **UPDATE:** `docs/testing.md`: § Local test sleep prevention says that a `--shell` chain's process tree is recorded from the start
  - **UPDATE:** `docs/migrations.md`: the row "Machine-lock copies without the hold limit" covers releases `6.1.0-6.4.x`
  - **DONE WHEN:**
    - the test `a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants` passes with a `ps` that takes 350 ms longer (a `ps` first on `PATH` that runs `sleep 0.35` and then the real `ps`)
    - every existing test in the wrapper's test file passes with its lines unchanged, among them the three `shell cancellation retries an unavailable first lookup` tests, `shell cancellation bounds persistent lookup failure and reports it`, `cancellation fixture reports captured wrapper diagnostics on failure`, `cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element` and `nested cancellation teardown does not signal exited wrapper pids after clean inner completion`. If one cannot, only the preload may change, no assertion
    - both copies of the wrapper and of its test are identical; `pnpm bkit:test:file .bkit/core/engine/install/modules/core.integration.test.ts`, `pnpm bkit:test:file .bkit/core/engine/audits/repo/test-file-script.integration.test.ts`, `pnpm bkit:test:awake` and `pnpm bkit:check:dist` pass
    - installed from the packed tarball in an empty folder, after `bkit install`, `bkit upgrade` replaces the fixture's text beside a machine-lock script with the new wrapper, and `bkit check` passes
    - the same packed run replaces an unedited 6.2.0 wrapper too, with the text from `git show v6.2.0:.bkit/templates/scripts/ci/bkit-test-awake.mjs` (hash `4e3f08ea380afcd93d46f194aa637b015cd47254cfc302b30fd18118bf88a202`); no second fixture is added
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `waits for a worker whose parent exits before ps answers` fails on the wrapper ending while its worker still cleans up, "the wrapper returned before its worker finished" (only the wrapper under test gets the slowed `ps`; the signal is sent after the record had time to see the worker; no time limit is raised)
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once` fails on the unedited 6.4.0 copy being left as it is

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Let the hook tests without `direnv` keep the machine's own `PATH` folders (issue TASK 6)
  - **UPDATE:** `pathWithoutDirenv` in `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts`: keep each `PATH` folder as it is, in order, and only for a folder that holds `direnv` use a folder of links to its other tools
  - **DONE WHEN:**
    - `direnv not on PATH → gates run, no warning` and `no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it` pass with Claude Code's stand-in for `rm` first on `PATH`, their assertions unchanged
    - the hook still finds no `direnv`: both tests also pass with a folder holding a stand-in `direnv` added to `PATH`
  - **TEST FIRST:** n/a — no behaviour change: the change is to the test helper itself

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Count a finished process as stopped before the machine clears it (issue TASK 7)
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

- [ ] **TASK 5:** Run bkit's own tests without `root`'s file-permission powers (issue TASK 8)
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

Reuse Inventory rows left out: 7; Architecture entries left out: 0 — read them in docs/plans/202612/1399-cloud-code-push-plan.md § Reuse Inventory and § Architecture & Component Changes.

## Deviations

Scope of this build:

- Only TASK GROUP 1: TASKS 1, 2, 6, 7 and 8. TASK GROUP 2 (TASKS 3, 4 and 5) needs this work on GitHub's `dev` first, and the manager starts it later. The plan names it as out of scope for this build, with that reason, and the success criteria marked "After TASK GROUP 2" move there with it. The issue stays open after this build.
- The pattern that blocks force pushes stays as it is: it is an open question for the owner.
- No test is skipped, no assertion is removed or loosened, and no time limit is raised.
- TASK 8 stays inside this repository's own files. `bkit-test-awake.mjs` ships to every project, so it must not carry the `setpriv` start.

Allowed files: those in TASK GROUP 1, the test files next to them, the installed copies and `dist/` that the repo's own commands rebuild, `docs/testing.md` and other docs that describe how the tests start, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Anything else: stop and report the file, the exact change and the reason.

Until TASK 8 works, put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. After TASK 8 works, leave it out everywhere, because that is the proof.

- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- Report any refusal word for word, and never try the refused thing another way.

From the manager's second message, 29 December 2026:

Q20 A means: accept the plan of commit 64e1990e1 with its listed protected edits, with the three files you recommended outside my first instructions (the setup in `package-json.test.ts`, the fixture `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs`, one row in `docs/migrations.md`), and with exactly these two additions:

1. `package.json`, the script `bkit:test:awake`: `scripts/ci/bkit-test-powers.test.mjs` is added at its end, so that a full check runs the new script's test.
2. `.bkit/core/engine/install/modules/core.ts`, `SHIPPED_AWAKE_HASHES`: one more hash, `4e3f08ea380afcd93d46f194aa637b015cd47254cfc302b30fd18118bf88a202`, the wrapper of release 6.2.0, with its rebuilt copy in `dist/`. This goes into TASK 2.

Prove in a test, or in the packed-package run of TASK 2, that an unedited 6.2.0 copy is replaced as well. If it is not replaced for another reason, stop and report it.

Nothing beyond the listed edits is approved.
