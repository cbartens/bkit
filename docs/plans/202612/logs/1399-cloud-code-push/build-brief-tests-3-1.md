# Brief: group 3 — Challenge round 1 findings (tests)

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

**The wrapper change is taken out again.** TASKS 2, 6 and 7 changed `bkit-test-awake.mjs`. The Build Challenge found a `MEDIUM` fault in it, and the owner had decided for that case, with ["Q35 A"](https://github.com/cbartens/bkit/issues/1399#issuecomment-8207577156), that the wrapper goes back to its state at `723f2aa7f` and the rest lands without it. TASK 8 does that. Wherever this plan describes the changed wrapper, its 6.4.0 hash and fixture, or the rule of 5 seconds, it describes the state before TASK 8. What stays of those three tasks: the 6.2.0 hash (TASK 2), and the `PATH` lookup in `scripts/ci/bkit-test-powers.mjs` with its test (TASK 6).

### Success Criteria

- The open test cause from Codex in the guard test (TASK 1) no longer depends on the machine's speed. The second one, the wrapper's Ctrl-C test (issue TASK 2, 2 of 80 repeats), is not fixed: it stays open as `awake-cancel-shell-misses-worker-orphaned-before-first-ps` in `docs/failures.jsonl`.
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
  - TASK 2: Make the wrapper find every worker after Ctrl-C (issue TASK 2) — built, then taken out again by TASK 8, except the 6.2.0 hash — done
  - TASK 3: Let the hook tests without `direnv` keep the machine's own `PATH` folders (issue TASK 6) — done
  - TASK 4: Count a finished process as stopped before the machine clears it (issue TASK 7) — done
  - TASK 5: Run bkit's own tests without `root`'s file-permission powers (issue TASK 8) — done
- Group 2: Fix what the landing review found — done
  - TASK 6: Keep the record of processes from changing a run, and signal every process the wrapper waits for — built, then taken out again by TASK 8, except the change to `scripts/ci/bkit-test-powers.mjs` — done
  - TASK 7: Give leftover processes 5 seconds after a Ctrl-C, then stop each with one `SIGTERM` — built, then taken out again by TASK 8 — done
- Group 3: Challenge round 1 findings — this group
  - TASK 8: A Ctrl-C on a program that dies at once, as `git push` does while its hook runs, leaves the wrapper waiting in the background for as long as a leftover background job lives, which for a server is forever — open

### Skills to read

None.

## The work

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** A Ctrl-C on a program that dies at once, as `git push` does while its hook runs, leaves the wrapper waiting in the background for as long as a leftover background job lives, which for a server is forever
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-test-awake.mjs:364` · **Round:** 1
  - **DONE WHEN:** the recorded owner decision "Q35 A" (Q1 = B in `build-decision-1-2.md`) settles this: after a finding above `LOW`, the wrapper goes back to its state at `723f2aa7f`, and no further rule is added. Both copies of the wrapper hold that text again (hash `4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8`). What only the changed wrapper needed goes with it: its tests in both copies of the test file, the 6.4.0 hash with its fixture and its upgrade test, and the sentences in `docs/testing.md`, `docs/migrations.md` and `.bkit/core/.bkit/templates.md` with its installed copy. The 6.2.0 hash and the two `isRunning` assertions of TASK 4 stay. After a Ctrl-C whose parent dies at once, the wrapper ends within 8 seconds
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C ends the wrapper when the program that started it dies at once and the shell takes the terminal back` fails on the wrapper still waiting for `sleep 25` 8 seconds after the Ctrl-C (`sleep 25 & sleep 60` on a pseudo-terminal; the wrapper's parent leads the terminal's foreground group with the default `SIGINT` action, and the session leader takes the terminal back as soon as that parent has died; the test asserts only that the wrapper ends, and stops the job itself)

<!-- bkit:task 8 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| a Ctrl-C ends the wrapper when the program that started it dies at once and the shell takes the terminal back | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 8 |

## Deviations

Scope of this build:

- Only TASK GROUP 1: TASKS 1, 2, 6, 7 and 8. TASK GROUP 2 (TASKS 3, 4 and 5) needs this work on GitHub's `dev` first, and the manager starts it later. The plan names it as out of scope for this build, with that reason, and the success criteria marked "After TASK GROUP 2" move there with it. The issue stays open after this build.
- The pattern that blocks force pushes stays as it is: it is an open question for the owner.
- No test is skipped, no assertion is removed or loosened, and no time limit is raised.
- TASK 8 stays inside this repository's own files. `bkit-test-awake.mjs` ships to every project, so it must not carry the `setpriv` start.

Allowed files: those in TASK GROUP 1, the test files next to them, the installed copies and `dist/` that the repo's own commands rebuild, `docs/testing.md` and other docs that describe how the tests start, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Anything else: stop and report the file, the exact change and the reason.

Until issue TASK 8 (plan TASK 5) works, put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. It works now, so leave the prefix out everywhere, because that is the proof.

- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- Report any refusal word for word, and never try the refused thing another way.

From the manager's second message, 29 December 2026:

Q20 A means: accept the plan of commit 64e1990e1 with its listed protected edits, with the three files you recommended outside my first instructions (the setup in `package-json.test.ts`, the fixture `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs`, one row in `docs/migrations.md`), and with exactly these two additions:

1. `package.json`, the script `bkit:test:awake`: `scripts/ci/bkit-test-powers.test.mjs` is added at its end, so that a full check runs the new script's test.
2. `.bkit/core/engine/install/modules/core.ts`, `SHIPPED_AWAKE_HASHES`: one more hash, `4e3f08ea380afcd93d46f194aa637b015cd47254cfc302b30fd18118bf88a202`, the wrapper of release 6.2.0, with its rebuilt copy in `dist/`. This goes into TASK 2.

Prove in a test, or in the packed-package run of TASK 2, that an unedited 6.2.0 copy is replaced as well. If it is not replaced for another reason, stop and report it.

Nothing beyond the listed edits is approved.

## Newest instruction, 30 December 2026: it replaces everything above that describes the 5-second rule

Word for word from the run's manager:

> 1. Finish `challenge merge`. TASK 1 of the first report becomes the fix round, exactly as its DONE WHEN says: both copies of `bkit-test-awake.mjs` byte for byte as at `723f2aa7f` (sha256 4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8, I checked it), and everything that only the changed wrapper needed goes too. The 6.2.0 hash and the two `isRunning` assertions stay. No other test, hash or rule changes.
> 2. The two SIGTERM (LOW) close with it. The two LOW points in `scripts/ci/bkit-test-powers.mjs` (a refused `setpriv`, the missing `--`) go into one deferral row, reason `low-severity`. Do not change that file.
> 3. Mark the older rows honestly: the ledger rows, the plan tasks and the docs of this build that describe the 5-second rule must not say it exists. The LOW fault of issue TASK 2 (one Codex test, 2 of 80 tries) stays OPEN.

"TASK 1 of the first report" is TASK 8 of the plan. How the work is split:

- **Tests step:** only `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs`. It becomes the text of `git show 723f2aa7f:.bkit/templates/scripts/ci/bkit-test-awake.test.mjs`, plus the two `assert.equal(isRunning(pid), false)` lines of TASK 4 in place of the two `process.kill(pid, 0)` lines, plus the one new test of TASK 8 with only the helper code and imports that it needs. Every other test that this build added goes. The step refuses a change to any other file, `scripts/ci/bkit-test-awake.test.mjs` included.
- **Code step:** everything else, `scripts/ci/bkit-test-awake.test.mjs` as a byte copy of the template's test included. Get the old wrapper's bytes with `git show 723f2aa7f:<path>`, written to the file. Do not use `git checkout`, `git restore` or `git stash`: the guard refuses them.
- `docs/testing.md` keeps the paragraph on `scripts/ci/bkit-test-powers.mjs`; the other text that this build added to § Local test sleep prevention goes. `docs/migrations.md` equals `723f2aa7f` again. `.bkit/core/.bkit/templates.md` equals `723f2aa7f` again, and `pnpm tsx .bkit/core/engine/cli.ts upgrade` rebuilds `.bkit/templates.md` and `.bkit/version`.
- `dist/` is rebuilt with `pnpm build`.
- **Ledger rows:** the orchestrator writes them all. List what you find wrong; do not append any.
