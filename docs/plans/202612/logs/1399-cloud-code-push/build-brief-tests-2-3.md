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
  - TASK 6: Keep the record of processes from changing a run, and signal every process the wrapper waits for — open

### Skills to read

None.

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Keep the record of processes from changing a run, and signal every process the wrapper waits for
  - **UPDATE:** `psBinary` in `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: a `PATH` folder whose lookup throws counts as not holding `ps` (`statSync` with `throwIfNoEntry: false` still throws `EACCES` and `ELOOP`)
  - **UPDATE:** `readTable` in `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: resolve `null` on any error, a throw from starting `ps` included
  - **UPDATE:** `cancelShell` in `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: with its call in `forward`, read the process group in the same `ps` call. On a Ctrl-C at a terminal, send `SIGINT` to a live shell's own children outside the wrapper's group, and one `SIGTERM` to each recorded process whose parent has ended, never to the chain's own shell. Exception, where the wrapper only waits: the process is in the terminal's group, its parent was a program and not a shell, and this rule had not sent that parent a `SIGTERM`. This is the loop's rule for orphans, and it replaces the separate rule for the shell's `&` jobs
  - **UPDATE:** `recordTree` in `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: with `cancelShell`, know for each recorded process whether its parent is a shell. A second small call at the same moment, `ps -o pid= -o args= -p {pids}`, reads only the recorded processes, each time again. Keep one yes or no per process (the last part of the first word is `sh`, `bash`, `dash`, `zsh`, `ksh`, `ash` or `fish`, with or without a leading `-`), and store and print no command line. `TABLE_ARGS` gets no command column. When the call fails, or a parent was never recorded, the parent counts as a program
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: the comment above `cancelShell` is true for a Ctrl-C at a terminal and for a passed-on signal
  - **UPDATE:** `scripts/ci/bkit-test-awake.mjs`: the same bytes as the template
  - **UPDATE:** `scripts/ci/bkit-test-awake.test.mjs`: the same bytes as the template's test
  - **UPDATE:** `scripts/ci/bkit-test-powers.mjs`: search for `setpriv` only on Linux as `root`, and count a folder whose lookup throws as not holding it
  - **UPDATE:** `docs/testing.md`: § Local test sleep prevention is true for both ways of cancelling
  - **DEPENDS ON:** 5
  - **DONE WHEN:**
    - keeping the record can never end a run or change its result: as a user without `root`'s file powers, `mkdir locked && chmod 000 locked`, then `PATH="$PWD/locked:$PATH" node scripts/ci/bkit-test-awake.mjs --shell "echo start; sleep 1; echo end"` prints both words and exits 0
    - a cancel stops every recorded process, on a Ctrl-C at a terminal as with `kill -TERM`, and the wrapper never waits for a process that got no signal: on a pseudo-terminal, a chain that starts a detached 25-second helper and then runs `sleep 60` ends within 2 seconds of a Ctrl-C with exit 130, and the helper is gone
    - a process in the wrapper's own group still gets the Ctrl-C once, and a normal end still leaves background processes alone
    - on a pseudo-terminal, a Ctrl-C ends `--shell 'sh nested.sh'` (the script starts `sleep 25 &`, then `sleep 60`) and `sleep 25 & sleep 60` within about a second, and nothing is left running
    - a foreground command that needs 2 seconds of cleanup after `SIGINT` finishes it and gets no `SIGTERM`: directly in the chain, inside a nested script and through `pnpm run`
    - each process gets at most one `SIGTERM` from the rule for orphans, and a reused process number gets none
    - the older test `a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants` passes unchanged
    - a background program that ignores `SIGINT`, with a child that ignores it too: both end within about a second after the Ctrl-C
    - when the call for the commands fails, a Ctrl-C still ends the chain, and the wrapper waits for what is left
    - limit set by the manager: if one of these points fails again, no further rule is added. The rule before goes back in (only the shell's own `&` jobs get a `SIGTERM`), the comment and `docs/testing.md` say that a nested background job is waited for, and the build stops
    - the wrapper's test file has a test for each of the points above; those that pass before the change guard it and are not in `TEST FIRST`
    - every existing test in both test files passes with its lines and time limits unchanged; both copies of the wrapper and of its test are identical; `pnpm bkit:test:awake` passes
    - `SHIPPED_AWAKE_HASHES` is unchanged, because `6376d83ab` was never released
    - a `ps` that hangs after the chain has ended (a LOW finding) is fixed only if the changes above fix it; otherwise it has one row in `docs/deferrals.jsonl`
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a PATH folder that may not be entered changes nothing about a --shell run` fails on the wrapper ending with exit 1 while its chain goes on (the folders on `PATH` are one with mode 000 and one link to itself, which throws for `root` too)
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal also stops a recorded process outside the terminal's group` fails on the detached helper, whose parent has ended, not getting one `SIGTERM` (a real pseudo-terminal; where the system has no tool for one, the skip names the missing tool)
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM` fails on the wrapper waiting for a job that ignores `SIGINT` and got no `SIGTERM` (the same pseudo-terminal)
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal lets a worker finish its cleanup after its runner has exited, with no TERM` fails on the worker getting a `SIGTERM` during its cleanup (the same pseudo-terminal)
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal waits for a nested background job when ps cannot read the commands` fails on the job getting a `SIGTERM` although nothing says that a shell started it (the same pseudo-terminal)
    - `scripts/ci/bkit-test-powers.test.mjs` `starts the command when a PATH folder may not be entered` fails on the script ending with an error instead of starting the command (the same two folders)
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once` fails on the unedited 6.4.0 copy being left as it is (taken over from TASK 2 only because its stored copy is now named `.mjs.txt`; TASK 2 already makes it pass, so its failure is shown by the replay against the old code)

<!-- bkit:task 6 end -->

### Earlier tasks this group depends on

- TASK 5 (group 1, done): Run bkit's own tests without `root`'s file-permission powers (issue TASK 8) — `scripts/ci/bkit-test-powers.mjs`, `package.json`, `scripts/ci/bkit-test-file.mjs`, `scripts/gate/bkit-gate-changed.mjs`, `scripts/gate/bkit-gate-changed.test.mjs`, `.bkit/core/engine/audits/repo/package-json.test.ts`, `docs/testing.md`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| After Ctrl-C the wrapper waits for a worker whose parent exits before `ps` answers | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 2 |
| `bkit upgrade` replaces an unedited copy of the wrapper text that TASK 2 replaces | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 2 |
| As `root` on Linux bkit's own test commands start without the two file-permission powers, and for any other user or system the command is unchanged | Unit | `scripts/ci/bkit-test-powers.test.mjs` | 5 |
| replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 6 |
| a PATH folder that may not be entered changes nothing about a --shell run | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 6 |
| a Ctrl-C at a terminal also stops a recorded process outside the terminal's group | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 6 |
| a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 6 |
| a Ctrl-C at a terminal lets a worker finish its cleanup after its runner has exited, with no TERM | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 6 |
| a Ctrl-C at a terminal waits for a nested background job when ps cannot read the commands | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 6 |
| starts the command when a PATH folder may not be entered | Unit | `scripts/ci/bkit-test-powers.test.mjs` | 6 |

### Planned tests that already exist

- TASK 6 `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a PATH folder that may not be entered changes nothing about a --shell run` — exists at `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2326`; update that test in place: add expectations, never remove or loosen one
- TASK 6 `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal also stops a recorded process outside the terminal's group` — exists at `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2524`; update that test in place: add expectations, never remove or loosen one
- TASK 6 `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM` — exists at `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2568`; update that test in place: add expectations, never remove or loosen one
- TASK 6 `scripts/ci/bkit-test-powers.test.mjs` `starts the command when a PATH folder may not be entered` — exists at `scripts/ci/bkit-test-powers.test.mjs:45`; update that test in place: add expectations, never remove or loosen one

### Planned tests taken over from earlier tasks

- TASK 6 `.bkit/core/engine/install/modules/core.integration.test.ts` `replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists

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

From the manager's answer on the nested background job, 30 December 2026 (TASK 6 carries it out; it replaces the earlier rule for the shell's own `&` jobs):

- After a Ctrl-C at a terminal, each tracked process whose parent has ended (and each child of the chain's own shell that outlives that shell) gets one `SIGTERM`. One rule, no `ps` column, no time limit, no difference between macOS and Linux.
- What must hold, each with a test in the wrapper's test file:
  1. `--shell 'sh nested.sh'`, where the script starts `sleep 25 &` and then `sleep 60`: Ctrl-C at a terminal ends within about a second, and nothing is left running.
  2. `sleep 25 & sleep 60`: the same.
  3. A foreground command that needs 2 seconds of cleanup after `SIGINT` finishes it and gets no `SIGTERM`, directly in the chain, inside a nested script and through `pnpm run`.
  4. Each process gets at most one `SIGTERM` from this rule, and a reused process number gets none, as today.
  5. Findings 1, 2 and 3 of the landing review stay fixed.
- If 3 fails on Linux, stop and post the numbers instead of adding another rule.
- Use the terminal helper you already have for the tests. If a test needs a pseudo-terminal that a normal test run does not have, say so and skip only that case with its reason.
- Update the comment of `cancelShell` and the sentence in `docs/testing.md` to this rule.

From the manager's second answer on the same rule, 30 December 2026 (it corrects the rule above; TASK 6 carries it out):

- The rule: after a Ctrl-C at a terminal, a recorded process whose parent has ended gets one `SIGTERM`, except when all three hold: it is in the terminal's group, its parent was a program and not a shell, and this rule had not sent that parent a `SIGTERM`. Then the wrapper only waits for it. (An ignored `SIGINT` is inherited: a program started with `&` passes it on to its children. Node hides this, because Node resets the signals of what it starts.)
- Leave `TABLE_ARGS` without a command column: the whole table with command lines is ten times larger, and one long command line could make it unreadable and break every cancel.
- Read the command only for the recorded processes, with a second small call at the same moment: `ps -o pid= -o args= -p {pids}`. Refresh it each time, because a process can change its program after its start.
- Keep only one yes or no per process: is it a shell (`sh`, `bash`, `dash`, `zsh`, `ksh`, `ash`, `fish`, by the last part of the first word, with or without a leading `-`). Store and print no command line, because it can hold a secret. `args` and not `ucomm`: on Linux a script that is run directly shows its own file name there, not its shell.
- When that call fails, or a parent was never recorded, treat the parent as a program: the wrapper only waits. The table and every other cancel work on.
- What must hold, each with a test in the wrapper's test file:
  1. The older test `a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants` passes unchanged.
  2. The five cases of the message before hold.
  3. A background program that ignores `SIGINT` and has a child that ignores it too: both end within about a second after the Ctrl-C. With Node, give both a `SIGINT` handler that does nothing.
  4. When the call for the commands fails, the Ctrl-C still ends the chain and the wrapper waits for what is left.
- The stand-in `ps` of the test for a reused process number should need no change. If it does, change only that new test.
- The limit: if one of the four points fails again, add no further rule. Go back to the rule before (only the shell's own `&` jobs), say so in the comment of `cancelShell` and in `docs/testing.md`, post the numbers and stop.
