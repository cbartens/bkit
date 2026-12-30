Verdict: PASS
Failures: 0
Fixable: false
Tasks: 6, 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-2-1.md`: `FAIL` with 2 gaps, a missing approval and a missing test for a normal end. The test was added after it.
- `build-plan-verify-2-2.md`: `FAIL` with 1 gap, the missing approval of the cancel rule. The owner's answer closes it.

## Notes

TASK 6 and TASK 7 are both satisfied. No gap is open.

**The approval gap is closed.** `build-decision-1-2.md` records Q1 as `Fix now` by `owner` ("Q35 A"), titled with the template wrapper, and its question names the installed copy too. I read the linked comment on the issue: it holds the owner's answer to A, and A is the rule that is built (5 seconds, then one `SIGTERM`, no telling shells from programs). The first corrections in the wrapper and in `scripts/ci/bkit-test-powers.mjs` (folder lookup, `readTable`, process group) are approved only by the manager. As in attempts 1 and 2, that is no gap, because they make the accepted behaviour true.

**Checks run for this report** (Linux, as `root`, without the `setpriv` prefix unless named):

- `pnpm bkit:test:awake`: exit 0, 60 tests, 59 passed, 1 skipped (macOS only), 21.8 s. All pseudo-terminal tests ran.
- `ledger-integrity.test.ts`, `core.integration.test.ts`, `dogfood-templates.test.ts` and `test-file-script.integration.test.ts`: 323 passed. `bkit-gate-changed.test.mjs`: 25 passed. Prettier passes on the wrapper, its tests, the `scripts/ci/bkit-test-*.mjs` files and `docs/testing.md`.
- Locked folder first on `PATH`, with the `setpriv` prefix: the wrapper prints `start` and `end` and exits 0, and `bkit-test-powers.mjs` starts its command and exits 0.
- Both copies of the wrapper and of its test are identical. This group does not change `SHIPPED_AWAKE_HASHES`. `noteParents`, `SHELL`, `noteShells` and `readPs` are gone.
- Against `723f2aa7f`, three existing lines of the test file differ: the helper's name pattern, and the two `process.kill` assertions that the owner accepted for TASK 4. No existing time limit changed.

**Ctrl-C on a pseudo-terminal, measured with my own script** (12 calm runs and 12 beside 8 busy loops, unless named). Every run exited 130 and left nothing running:

<!-- prettier-ignore -->
| Case | Seconds after the Ctrl-C |
| --- | --- |
| `sleep 25 & sleep 60`; `sh nested.sh`; `dash -c 'sleep 25 & sleep 60'`; a nested script with `sleep 25 & exec sleep 60` | 5.07 to 5.13 |
| The wrapper stopped for 0.3 s, with a plain job and with `sh nested.sh` | 5.38 to 5.45 |
| `sleep 25 & exec sleep 60` directly in the chain, normal and with the wrapper stopped (12 loaded runs each) | 5.08 to 5.45 |
| Nothing left behind (12 calm runs each, direct and nested) | 0.06 to 0.07 |

- The wrapper of `2d5085280` still waited after 14 s in 6 of 6 runs of the nested `exec` case. The wrapper of `723f2aa7f` left the plain job running in 8 of 8 runs.
- `kill -TERM`: exit 143 after 0.07 to 0.13 s for four chains, nothing left running.

**At least 20 runs of each case:** `ctrl-c-runs-linux.md` has 24 runs of each of its cases. Its `exec` case is written as `dash -c`, not as a nested script, and my 24 runs cover the nested script. I did not repeat 20 runs of the detached helper, the three cleanup cases and the chain that exits 130 by itself. For those I rely on that file and on one pass of their tests.

**Limits and finds outside the tasks:**

- A Ctrl-C with nothing left behind now takes about 0.06 s instead of 0.01 s. That is the 50 ms wait that TASK 7 asks for.
- `.bkit/core/.bkit/templates.md` § Local test sleep prevention, which ships to every project, does not mention the 5 seconds or the `SIGTERM` after a Ctrl-C. No task names this file. Proposal: add one sentence in a separate change.
- Nothing was run on macOS.
- The manager's review, which TASK 7 names as the owner's limit, comes after this report.

**Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven. Taken over:

- From TASK 2 by TASK 6: `replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once`. Only its fixture's file name changed, and it passes.
- From TASK 6 by TASK 7: `a Ctrl-C at a terminal also stops a recorded process outside the terminal's group` and `a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM`. Both now expect the exit between 4.5 and 8 seconds after the Ctrl-C, as TASK 7 says, and keep their signal assertions.

Three more tests that this build added have a new time for the owner's rule, and the test of the old rule is removed, as `DONE WHEN` asks. `build-plan-tests-2-log.md` lists each with its old and new expectation.

## Identified Gaps Log

None

