Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** In a container whose `root` may not drop powers, every command that starts Vitest ends with exit 127 before the first test, so no code push gets through
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/ci/bkit-test-powers.mjs:42` · **Goal:** out · **Confidence:** proven · **Evidence:** `startCommand` uses `setpriv` whenever it is on `PATH` and never checks that it works. The file is unchanged since round 1. As `root`, with a stand-in `setpriv` first on `PATH` that prints `Operation not permitted` and exits 127, both `node scripts/ci/bkit-test-powers.mjs echo started` and `node scripts/ci/bkit-test-file.mjs` with a Vitest file exited 127, and neither command started. `LOW`, because no known host refuses it. The open row `1399-cloud-code-push-challenge-low-scripts-ci-bkit-test-powers-mjs-42-42ff413e` in `docs/deferrals.jsonl` records it · **Prior:** C1-3
  - **DONE WHEN:** as `root` on Linux, a `setpriv` that is refused no longer stops the tests: the command starts unchanged, and one line on stderr says that the permission tests may fail. The run's manager (not the owner) directed on 30 December 2026 that this point stays in the deferral row and that this build does not change the file, so the fix belongs to whoever takes that row
  - **TEST FIRST:**
    - `scripts/ci/bkit-test-powers.test.mjs` `starts the command unchanged when setpriv may not drop the powers` fails on the script exiting 127 without starting its command (a stand-in `setpriv` first on `PATH` prints an error and exits 127; skipped with a reason unless run as `root` on Linux)

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A command whose name starts with `-` is read by `setpriv` as its own option, so as `root` on Linux it can change the user the tests run as, or stop the run
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/ci/bkit-test-powers.mjs:45` · **Goal:** out · **Confidence:** proven · **Evidence:** the argument list holds no `--` before the command. As `root`, `node scripts/ci/bkit-test-powers.mjs --reuid=65534 id -u` printed `65534` and exited 0, and `--shell "echo chain"` ended with `unrecognized option '--shell'` and exit 1. With `--` in front, `setpriv` treats the same word as a command name (checked). `LOW`, because every caller in this repository passes `vitest` or the full path of it. The same open deferral row as TASK 1 records it · **Prior:** C1-4
  - **DONE WHEN:** the `setpriv` start holds `--` directly before the command, and the expected list in `starts the tests without the file-permission powers when it runs as root on Linux` holds it too. The run's manager (not the owner) directed on 30 December 2026 that this point stays in the deferral row and that this build does not change the file
  - **TEST FIRST:**
    - `scripts/ci/bkit-test-powers.test.mjs` `a command that starts with a dash is not read as an option of setpriv` fails on `startCommand("--reuid=65534", args, { platform: "linux", uid: 0, hasSetpriv: true })` returning no `--` before the command

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** On a machine whose `ps` refuses `-p`, the eight checks that a stopped command is really gone pass while that command still runs
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts:2541` · **Goal:** in · **Confidence:** proven · **Evidence:** `pidAlive` now reads only the output of `ps` and ignores its exit code, so any `ps` that fails with empty output counts as "stopped". A copy of its body returned `true` for a live `sleep` with the real `ps`, and `false` for a live `sleep` with a `ps` that prints an error and exits 1. The `process.kill(pid, 0)` that it replaced needs no `ps`. All eight uses in the file expect `false`, and none expects `true` for a live process, so nothing would show the fault. `LOW`, because the known hosts have a full `ps`, while the same file already plays a BusyBox `ps` in `pathWithFailingPs`
  - **DONE WHEN:** `pidAlive` returns `false` only when the process is gone (`ESRCH` from `process.kill(pid, 0)`) or `ps` reports state `Z`. When `ps` fails for a process that is still there, it returns `true`. A finished process that is not cleared yet still counts as stopped, and the eight assertions stay as they are
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` `a live process counts as running when ps cannot read its state` fails on `pidAlive` returning `false` for a running `sleep` (the test sets `process.env.PATH` to `pathWithFailingPs()` for the call and restores it)

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `root` in a container that mounts another user's checkout can no longer write there once Vitest starts through the new script, so tests that use the checkout's `tmp/` folder fail with a permission error
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/ci/bkit-test-powers.mjs:41` · **Goal:** out · **Confidence:** likely · **Evidence:** `startCommand` never looks at who owns the checkout. In a folder of user 65534 with mode 755, `touch` worked as plain `root`, and through the script it ended with `Permission denied` and exit 1. Tests write in the checkout, for example `.bkit/core/engine/commands/ci/push-gate.test.ts:40`. The test suite itself was not run in such a checkout. The plan gives this very loss as the reason to keep `setpriv` out of the shipped wrapper, but names it nowhere for this repository's own checkout. `LOW`, because on Claude on the web the checkout belongs to `root` (checked), and no known host mounts another user's
  - **DONE WHEN:** as `root` on Linux in a checkout that belongs to another user, the command starts unchanged, as it did before this build, and one line on stderr says that the permission tests may fail
  - **TEST FIRST:**
    - `scripts/ci/bkit-test-powers.test.mjs` `leaves the command unchanged for root in a checkout of another user` fails on `startCommand` returning the `setpriv` start for a `system` whose checkout owner is 1000 while `uid` is 0

<!-- bkit:task 4 end -->
