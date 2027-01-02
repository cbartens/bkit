Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A command whose name starts with `-` is read by `setpriv` as its own option, so as `root` on Linux it can change the user the tests run as, or stop the run
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/ci/bkit-test-powers.mjs:45` · **Goal:** out · **Confidence:** proven · **Evidence:** `scripts/ci/bkit-test-powers.mjs:45` puts `cmd` right after the two `setpriv` options with no `--` between them, unchanged since round 1. Seen again on this machine as `root`: `node scripts/ci/bkit-test-powers.mjs --reuid=65534 id -u` prints 65534 instead of refusing the name. LOW because no path in the repo produces it: `package.json:58`, `:67`, `:82`, `:85` and `:86` pass `vitest`, `scripts/ci/bkit-test-file.mjs:100` and `scripts/gate/bkit-gate-changed.mjs:325` pass an absolute path, and the script is never shipped. `docs/security.md` § Shell Injection asks for arguments without a shell, which holds here, and says nothing on option separators. Already deferred: `docs/deferrals.jsonl` key `1399-cloud-code-push-challenge-low-scripts-ci-bkit-test-powers-mjs-42-42ff413e`, point 2 · **Prior:** C1-4
  - **DONE WHEN:** `startCommand` puts `--` directly before the command in the `setpriv` start, so `setpriv` reads no part of the command as its own option; `setpriv` here accepts it (`setpriv --inh-caps=… --bounding-set=… -- echo separator-ok` exits 0). The exact-arguments assertion in `starts the tests without the file-permission powers when it runs as root on Linux` (plan TASK 5) gains the same `--`, and the start under `Sensitive-file changes` in the plan is updated with the owner's approval of the new text
  - **TEST FIRST:**
    - `scripts/ci/bkit-test-powers.test.mjs` `a command that starts with a dash is not read as a setpriv option` fails on the start for `--reuid=65534`, as `root` on Linux with `setpriv`, having no `--` directly before the command

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Called by absolute path through a linked folder, the start script runs nothing and exits 0, so a test run that never started reads as passed
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/ci/bkit-test-powers.mjs:49` · **Goal:** out · **Confidence:** proven · **Evidence:** `scripts/ci/bkit-test-powers.mjs:49` starts the command only when `path.resolve(process.argv[1])` equals the script's real path, and a linked folder makes the two differ. Seen on this machine with a link to the checkout: `node {link}/scripts/ci/bkit-test-powers.mjs false` by absolute path exits 0, and by its real path exits 1. LOW because every caller in the repo uses the relative path, which exits 1 from inside the linked folder too: `package.json:58`, `:67`, `:82`, `:85` and `:86`. `docs/failures.jsonl` key `symlink-entrypoint-noop` (HIGH) records the same fault for the shipped templates and does not name this new script. `scripts/gate/bkit-text-ceiling.mjs:634` already compares real paths. `docs/security.md` has no rule on it
  - **DONE WHEN:** the start check at the end of `scripts/ci/bkit-test-powers.mjs` compares real paths on both sides, so the script starts its command and returns that command's exit code by absolute path through a linked folder, as it does by its real path; importing the script still starts nothing. The file is under `Sensitive-file changes` in the plan, so the owner approves the edit first
  - **TEST FIRST:**
    - `scripts/ci/bkit-test-powers.test.mjs` `a failing command still fails when the script is called through a linked folder` fails on exit code 0, with nothing started, for a command that exits 1, called by absolute path through a link to the checkout

<!-- bkit:task 2 end -->
