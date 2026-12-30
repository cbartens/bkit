Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A Ctrl-C on a program that dies at once, as `git push` does while its hook runs, leaves the wrapper waiting in the background for as long as a leftover background job lives, which for a server is forever
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-test-awake.mjs:364` · **Goal:** in · **Confidence:** proven · **Evidence:** `foreground()` asks who has the terminal only after the Ctrl-C. When the program that the user started dies at once, the user's shell has the terminal back within about 6 ms, before that `ps` runs. `atTerminal` is then false, so the 5-second rule at line 239 never applies: the leftover job gets a second `SIGINT`, which an `&` job ignores, and the loop at line 222 waits for it. Measured on a pseudo-terminal under an interactive `bash`, with the chain `sleep 40 & sleep 60`: behind `flock` and `find -exec` the wrapper still waited after 6 to 6.5 s in 14 of 14 runs (8 of them with a copy that also logged `atTerminal=false`), and behind a small parent with the default `SIGINT` action after 7 to 14 s in 10 of 10. The wrapper of `723f2aa7f` ended after 0.02 s in 7 of 7 timed runs behind that small parent, and left the job running. Behind `pnpm run`, `npm run` and `make`, which wait for their child, the 5-second rule works. While it waits, the wrapper keeps calling `ps` (0.53 s of processor time in 5 s), ignored a later `kill -TERM`, and keeps the scripts above it alive. On macOS it also keeps the Mac awake (read, not run). `git push` itself was not run, because this review may not start one; `git ls-remote` had the default `SIGINT` action while its child ran, and `bash` had the terminal back after 6 ms. The deferred row `1399-cloud-code-push-ctrl-c-rare-leftovers` (3) covers this wait only for a `SIGINT` sent to the wrapper alone. Here it follows an ordinary Ctrl-C, and `723f2aa7f` does not wait. The owner's question Q35 called the same endless wait, reached another way, a medium fault
  - **DONE WHEN:** the recorded owner decision "Q35 A" (Q1 = B in `build-decision-1-2.md`) settles this: after a finding above `LOW`, the wrapper goes back to its state at `723f2aa7f`, and no further rule is added. Both copies of the wrapper hold that text again (hash `4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8`). What only the changed wrapper needed goes with it: its tests in both copies of the test file, the 6.4.0 hash with its fixture and its upgrade test, and the sentences in `docs/testing.md`, `docs/migrations.md` and `.bkit/core/.bkit/templates.md` with its installed copy. The 6.2.0 hash and the two `isRunning` assertions of TASK 4 stay. After a Ctrl-C whose parent dies at once, the wrapper ends within 8 seconds
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C ends the wrapper when the program that started it dies at once and the shell takes the terminal back` fails on the wrapper still waiting for `sleep 25` 8 seconds after the Ctrl-C (`sleep 25 & sleep 60` on a pseudo-terminal; the wrapper's parent leads the terminal's foreground group with the default `SIGINT` action, and the session leader takes the terminal back as soon as that parent has died; the test asserts only that the wrapper ends, and stops the job itself)

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** With one wrapped chain inside another, a leftover process gets two `SIGTERM` about 10 ms apart after a Ctrl-C, so a program that takes the second one as "stop now" cuts its cleanup short
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-test-awake.mjs:240` · **Goal:** in · **Confidence:** proven · **Evidence:** each wrapper records the same process and starts its own 5 seconds. On a pseudo-terminal, with a `--shell` chain that runs a second `--shell` chain with a background job, the job logged two `SIGTERM` 1 to 20 ms apart in 8 of 9 runs. In the ninth it logged one. TASK 7 asks for at most one. `LOW`, because no script in this repository nests two `--shell` chains, the process has already had its 5 seconds, and `kill -TERM` sends two at `723f2aa7f` as well (3 of 3 runs)
  - **DONE WHEN:** after a Ctrl-C at a terminal, a leftover process below two nested `--shell` wrappers gets at most one `SIGTERM`. The recorded owner decision "Q35 A" adds no further rule to this file, so the return to `723f2aa7f` in TASK 1 closes this too: that wrapper sends no signal after a Ctrl-C at a terminal
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal sends a leftover process below two nested chains at most one TERM` fails on the job logging two `SIGTERM` (the job ignores `SIGINT` and lives on for 1 second after its first `SIGTERM`; only the outer wrapper gets a `ps` that takes 200 ms longer, so that the two signals never arrive as one)

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** In a container whose `root` may not drop powers, every command that starts Vitest ends with exit 127 before the first test, so no code push gets through
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/ci/bkit-test-powers.mjs:42` · **Goal:** out · **Confidence:** proven · **Evidence:** `startCommand` uses `setpriv` whenever it is on `PATH`, and never checks that it works. Run as `root` without `cap_setpcap`, the script printed `setpriv: apply bounding set: Operation not permitted` and exited 127. It did the same where the two file powers were already missing and there was nothing to drop. Before this change Vitest started there. The plan names this as an assumption, and no task or test covers it. `LOW`, because no known host is affected: Claude on the web may drop the powers, and Codex and Antigravity do not run as `root` (`.bkit/core/.bkit/cloud.md`)
  - **DONE WHEN:** as `root` on Linux, a `setpriv` that is refused no longer stops the tests: the command starts unchanged, and one line on stderr says that the permission tests may fail
  - **TEST FIRST:**
    - `scripts/ci/bkit-test-powers.test.mjs` `starts the command unchanged when setpriv may not drop the powers` fails on the script exiting 127 without starting its command (a stand-in `setpriv` first on `PATH` prints an error and exits 127; skipped with a reason unless run as `root` on Linux)

<!-- bkit:task 3 end -->
