# Brief: group 2 — Fix what the landing review found (tests)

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

- Group 1: Remove the causes — done
  - TASK 1: Take the machine's speed out of the guard test (issue TASK 1) — done
  - TASK 2: Make the wrapper find every worker after Ctrl-C (issue TASK 2) — done
  - TASK 3: Let the hook tests without `direnv` keep the machine's own `PATH` folders (issue TASK 6) — done
  - TASK 4: Count a finished process as stopped before the machine clears it (issue TASK 7) — done
  - TASK 5: Run bkit's own tests without `root`'s file-permission powers (issue TASK 8) — done
- Group 2: Fix what the landing review found — this group
  - TASK 6: Keep the record of processes from changing a run, and signal every process the wrapper waits for — done
  - TASK 7: Give leftover processes 5 seconds after a Ctrl-C, then stop each with one `SIGTERM` — open

### Skills to read

None.

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Give leftover processes 5 seconds after a Ctrl-C, then stop each with one `SIGTERM`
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
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal also stops a recorded process outside the terminal's group` fails on the detached helper getting its `SIGTERM` at once instead of 5 seconds after the Ctrl-C (taken over from TASK 6)
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM` fails on the job getting its `SIGTERM` at once instead of 5 seconds after the Ctrl-C (taken over from TASK 6)
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running` fails on the wrapper ending at once instead of 5 seconds after the Ctrl-C
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal stops a background program and its child that both ignore INT, with one TERM each` fails on the program getting its `SIGTERM` at once instead of 5 seconds after the Ctrl-C
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal stops the job of a shell that replaced itself with exec` fails on the wrapper still waiting for `sleep 25` 8 seconds after the Ctrl-C (`sleep 25 & exec sleep 60` in a nested script)
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal lets a nested script's background job finish its cleanup, with no TERM` fails on the job getting a `SIGTERM` during its 2 seconds of cleanup

<!-- bkit:task 7 end -->

### Earlier tasks this group depends on

- TASK 6 (group 2, done): Keep the record of processes from changing a run, and signal every process the wrapper waits for — `.bkit/templates/scripts/ci/bkit-test-awake.mjs`, `scripts/ci/bkit-test-awake.mjs`, `scripts/ci/bkit-test-awake.test.mjs`, `scripts/ci/bkit-test-powers.mjs`, `docs/testing.md`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| After Ctrl-C the wrapper waits for a worker whose parent exits before `ps` answers | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 2 |
| a PATH folder that may not be entered changes nothing about a --shell run | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 6 |
| a Ctrl-C at a terminal also stops a recorded process outside the terminal's group | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 6 |
| a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 6 |
| a Ctrl-C at a terminal lets a worker finish its cleanup after its runner has exited, with no TERM | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 6 |
| a Ctrl-C at a terminal also stops a recorded process outside the terminal's group | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 7 |
| a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 7 |
| a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 7 |
| a Ctrl-C at a terminal stops a background program and its child that both ignore INT, with one TERM each | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 7 |
| a Ctrl-C at a terminal stops the job of a shell that replaced itself with exec | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 7 |
| a Ctrl-C at a terminal lets a nested script's background job finish its cleanup, with no TERM | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 7 |

### Planned tests that already exist

- TASK 7 `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running` — exists at `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2674`; update that test in place: add expectations, never remove or loosen one
- TASK 7 `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal stops a background program and its child that both ignore INT, with one TERM each` — exists at `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2892`; update that test in place: add expectations, never remove or loosen one

### Planned tests taken over from earlier tasks

- TASK 7 `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal also stops a recorded process outside the terminal's group` — taken over from TASK 6; rewrite that test case so it fails until this task's code exists
- TASK 7 `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM` — taken over from TASK 6; rewrite that test case so it fails until this task's code exists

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

From the manager's message on the landing review, 29 December 2026 (TASK 6 carries it out):

- Must hold: keeping the record can never end or change the result of a run. A folder that throws counts as "not here", and `readTable` gives `null` on any error.
- Must hold: a cancel stops every recorded process, at a terminal as with `kill -TERM`, and the wrapper never waits for a process that got no signal.
- Must hold: anywhere but on Linux as `root` the command starts unchanged.
- Failing tests first: one with a locked `PATH` folder for each script, and one on a pseudo-terminal with a detached helper. The locked-folder tests need the prefix here, or `root` ignores the lock. If the pseudo-terminal needs a tool that is missing on one of the systems, skip nothing silently: say which system cannot run it.
- Both copies of the wrapper and of its test stay identical. Keep every existing assertion and time limit. The comment above `cancelShell` and the new text in `docs/testing.md` must be true for both ways of cancelling.
- What the review confirmed, so leave it as it is: no wrong process is signalled, a normal end leaves background processes alone, all hashes match the releases, no assertion or limit was loosened, and only accepted files changed.

From the manager's message of 30 December 2026, after the owner's "Q35 A" (https://github.com/cbartens/bkit/issues/1399#issuecomment-8207577156). TASK 7 carries it out, and it replaces every earlier rule for a leftover process:

- **The rule the owner chose:** after a Ctrl-C at a terminal, the wrapper gives leftover processes 5 seconds to end by themselves, then sends each one still there one `SIGTERM`. It no longer tells shells from programs, and the code for that goes away.
- The two faults it ends: (1) When the chain closes before the wrapper has handled its own `SIGINT`, `cleanup` is still undefined, nothing is cancelled and a background job stays. This is also why `sleep 25 & sleep 60` is unstable in the test file. (2) `dash -c 'job & command'` and `zsh -c 'job & command'` replace themselves with the last command, so the parent counts as a program and the wrapper waits for the job without a signal.
- A chain can end with exit code 130 or by the signal itself (`code` null, `signal` `SIGINT`), so both are named. Do not start the cancel from the exit code alone: a chain that exits 130 by itself, with no Ctrl-C, leaves its background processes alone, as today.
- Take out what only the old rule used, for example a `readPs` that only one caller needs. Correct the comment above `cancelShell` and `docs/testing.md`: say plainly that a leftover process has 5 seconds for its cleanup, and that a process that ignores `SIGTERM` is still waited for. Keep both copies of the wrapper and of its tests identical.
- Tests: take out the test that a nested background job is waited for when `ps` cannot read the commands. Its rule is gone by the owner's decision. List it, and every other test of 2d5085280 whose expectation changes, with the old and the new expectation.
- Every test that existed at 723f2aa7f passes with its lines and time limits unchanged.
- Keep these cases, each on a pseudo-terminal, with nothing left running: `sleep 25 & sleep 60`; `sh nested.sh`; a detached helper; a worker that needs 2 seconds of cleanup, directly and nested, which finishes and gets no `SIGTERM`.
- Add two: `dash -c 'sleep 25 & sleep 60'` (or `zsh`; where the machine has neither, the skip names them), and the wrapper stopped with `SIGSTOP` before the Ctrl-C and continued 0.3 seconds later, once with a plain job and once with `sh nested.sh`.
- Add one that a chain which exits 130 by itself leaves its background process alone.
- The 5 seconds are a fixed constant in the wrapper, with no setting for it. Run the slow cases side by side where the test file allows it, so that the file does not get much slower.
- Add no further rule of your own. If one of the points above cannot hold, stop and report it.

Measured by the orchestrator on this machine (Linux, dash 0.5.12), 30 December 2026:

- `tmp/q35/new.mjs` is a scratch copy of the wrapper with the manager's diff on it. All cases above held in 7 runs each, 4 of them under load. Read it, do not trust it: comments and leftovers in it still need the work of TASK 7.
- This `dash` does not replace itself, so the `dash -c` case passes with the old rule too, and is a guard. `sleep 25 & exec sleep 60` in a nested script shows the same fault every time.
- The two `SIGSTOP` cases fail with the old rule only in about 1 of 4 runs, so they are guards and not in `TEST FIRST`.
- The test file took 33.8 s before this change.
