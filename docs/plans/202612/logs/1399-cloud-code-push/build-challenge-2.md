Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A command whose name starts with `-` is read by `setpriv` as its own option, so as `root` on Linux it can change the user the tests run as, or stop the run
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/ci/bkit-test-powers.mjs:45` · **Goal:** out · **Confidence:** proven · **Evidence:** `scripts/ci/bkit-test-powers.mjs:45` puts `cmd` right after the two `setpriv` options with no `--` between them. Seen on this machine as `root`: `node scripts/ci/bkit-test-powers.mjs --reuid=65534 id -u` prints 65534 instead of refusing the name, and `--shell` as the command ends with exit 1 and "unrecognized option", while the same call as another user runs the chain. LOW because no path in the repo produces it: `package.json:58`, `:67`, `:82`, `:85` and `:86` pass `vitest`, and `scripts/ci/bkit-test-file.mjs:100` and `scripts/gate/bkit-gate-changed.mjs:325` pass an absolute path. The script is never shipped. `docs/security.md` § Shell Injection asks for arguments without a shell, which holds here, and says nothing on option separators
  - **DONE WHEN:** `startCommand` puts `--` directly before the command in the `setpriv` start, so `setpriv` reads no part of the command as its own option; `setpriv` here accepts it (`setpriv --inh-caps=… --bounding-set=… -- echo separator-ok` exits 0). The exact-arguments assertion in `starts the tests without the file-permission powers when it runs as root on Linux` (plan TASK 5) gains the same `--`, and the start under `Sensitive-file changes` in the plan is updated with the owner's approval of the new text
  - **TEST FIRST:**
    - `scripts/ci/bkit-test-powers.test.mjs` `a command that starts with a dash is not read as a setpriv option` fails on the start for `--reuid=65534`, as `root` on Linux with `setpriv`, having no `--` directly before the command

<!-- bkit:task 1 end -->
