Verdict: CONCERNS
Failures: 0
Coverage: partial diff coverage

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `withExclusiveFileLock` follows symlinked status locks to leak target file contents in stderr, crashes with uncaught `EISDIR` on directory locks, and hangs on FIFOs
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:313`
  - **DONE WHEN:** `withExclusiveFileLock` in `.bkit/core/engine/commands/workflow/tests.ts` inspects `lockPath` with `fs.lstatSync(lockPath, { throwIfNoEntry: false })`, sets `disappeared = true` when absent (closing the release-before-stat deadline race), fails closed immediately without sleeping or reading when `lockPath` is a symlink or non-regular file (directory, FIFO, socket, or device), and `readLockText` verifies `fs.lstatSync(lockPath, { throwIfNoEntry: false })?.isFile()` before reading so timeout and `finally` paths never follow symlinks, disclose external file contents, throw `EISDIR`, or block on FIFOs (matching `docs/security.md` § Trust boundaries, § Input validation, and § Secrets in output, `docs/data-schema.md` § Checkout records, and `docs/observability.md` § Log Format), with `dist/commands/workflow/tests.js` rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR` fails on `withStatusAppendLock` following a symlink at `${status}.bkit-lock` to embed external target file contents in the thrown error message and throwing an uncaught `EISDIR` when `${status}.bkit-lock` is a directory.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `reportFailures` follows leaf `.xml` symlinks and crashes uncaught with `ENOENT` on dangling `.xml` symlinks, breaking formal-count vs sealed-capture agreement
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/junit.ts:116`
  - **DONE WHEN:** `reportFailures` in `.bkit/core/engine/commands/workflow/junit.ts` verifies `dir` is an existing non-symlink directory, preserves `fs.readdirSync(dir, { recursive: true })` recursive enumeration order, and filters each `*.xml` entry with `fs.lstatSync(full, { throwIfNoEntry: false })?.isFile()` plus canonical containment (`fs.realpathSync(full) === path.join(realDir, ...relSegments)`), so dangling `.xml` symlinks neither crash `bkit tests run` with uncaught `ENOENT` nor drop valid sibling reports in plain `bkit tests base`, and live leaf `.xml` symlinks cannot leak external testcase names or diverge formal `failures`/`failedTests` from `inventoryJunitReports` (matching `docs/security.md` § Input validation, `docs/testing.md` § JUnit reports for bkit, and `docs/data-schema.md` § Private outbox records), with `dist/commands/workflow/junit.js` rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `reportFailures skips live and dangling symlinked xml files while preserving recursive order` fails on `reportFailures` throwing an uncaught `ENOENT` on a dangling `.xml` symlink and reading failing testcases from an external `.xml` file through a live leaf symlink.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `runTestFile` crashes with uncaught `EISDIR` and leaks `bkit-test-report-*` temp directories when `$BKIT_TEST_REPORT` is a directory or symlink
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/junit.ts:434`
  - **DONE WHEN:** `runTestFile` in `.bkit/core/engine/commands/workflow/junit.ts` wraps execution and report reading in `try { ... } finally { fs.rmSync(dir, { recursive: true, force: true }); }` and checks `fs.lstatSync(report, { throwIfNoEntry: false })?.isFile()` before reading `$BKIT_TEST_REPORT`, returning `cases: null` without crashing with `EISDIR`, following symlinks, or leaking `bkit-test-report-*` temp directories (matching `docs/security.md` § Input validation and `docs/testing.md` § Test reports), with `dist/commands/workflow/junit.js` rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `runTestFile returns null cases and cleans up temp dir when report path is a directory or symlink` fails on `runTestFile` throwing uncaught `EISDIR` and leaking `os.tmpdir()/bkit-test-report-*` when `bkit:test:file` creates a directory at `$BKIT_TEST_REPORT`, and reading external XML when it writes a symlink.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `readPriorDiagOutputs` calls `fs.lstatSync` outside its `try/catch`, crashing `tests base --diagnose` with uncaught `ENOTDIR` when an outbox diagnostic parent is a file
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:521`
  - **DONE WHEN:** `readPriorDiagOutputs` in `.bkit/core/engine/commands/workflow/tests-base.ts` moves `fs.lstatSync(receiptsDir, { throwIfNoEntry: false })` inside its `try/catch` block so a non-directory `gate-diagnostics` or `gate-diagnostics/{id}` file in the private outbox logs a bounded warning and returns `{ ok: false, outputs }` (`sourceStatus: "changed"`, `verdict: "unknown"`, exit 0) instead of crashing `bkit tests base --diagnose` with an uncaught `ENOTDIR` (matching `docs/observability.md` § Correlation and `docs/data-schema.md` § Private outbox records), with `dist/commands/workflow/tests-base.js` rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `treats a non-directory gate-diagnostics outbox ancestor as changed source instead of throwing ENOTDIR` fails on `tests base --diagnose` throwing an uncaught `ENOTDIR` when `<outbox>/gate-diagnostics/<evidenceId>` is a regular file instead of a directory.

<!-- bkit:task 4 end -->
