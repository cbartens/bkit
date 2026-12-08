Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 14: `withExclusiveFileLock` follows symlinked status locks to leak target file contents in stderr, crashes with uncaught `EISDIR` on directory locks, and hangs on FIFOs — guarded `withExclusiveFileLock` and `readLockText` with `lstatSync` regular-file checks, immediate non-regular fail-closed refusal, and bounded PID-only holder formatting (.bkit/core/engine/commands/workflow/tests.ts)
DONE — TASK 15: Symlinked `--file` (`status.jsonl`) or symlinked checkout ancestor directory lets an untrusted branch append `test-run` rows to arbitrary host files during `tests run` — validated `--file` upfront and re-verified inside `withStatusAppendLock` and `appendTestRun` across CI round, empty `changed-since`, and local gate paths (.bkit/core/engine/commands/workflow/tests.ts)
DONE — TASK 16: `reportFailures` follows leaf `.xml` symlinks and crashes uncaught with `ENOENT` on dangling `.xml` symlinks, breaking formal-count vs sealed-capture agreement — verified directory non-symlink lstat, preserved recursive enumeration order, and enforced regular-file lstat plus realpath containment on `.xml` entries (.bkit/core/engine/commands/workflow/junit.ts)
DONE — TASK 17: `tests base` follows pre-existing symlinks at `{log}.base` or `{log}.base/{n}.log` and overwrites arbitrary host files during base test reruns — validated `logDir` and `${n}.log` targets against symlinks, non-directory/non-regular entries, and symlinked checkout ancestors before and during base reruns (.bkit/core/engine/commands/workflow/tests-base.ts)
