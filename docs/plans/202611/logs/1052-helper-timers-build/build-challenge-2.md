Verdict: CONCERNS
Failures: 0
Coverage: partial diff coverage

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `withExclusiveFileLock` follows symlinked `.bkit-lock` files and dumps unbounded target file contents into thrown lock errors and stderr
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:313`
  - **DONE WHEN:** `withExclusiveFileLock` in `.bkit/core/engine/commands/workflow/tests.ts` inspects `lockPath` with `fs.lstatSync` (never `fs.statSync`), fails closed immediately without reading when `lockPath` is a symlink or non-regular file (FIFO, directory, device), bounds regular lock-file reads (e.g. `<= 256` bytes) and parses only the expected `<pid> [<hex-token>]` format instead of interpolating raw file contents into error messages, and `compatPublishLockPath` (`tests.ts:452`) places its `os.tmpdir()` fallback inside an owner-only `0o700` per-uid directory verified with `lstatSync` (per `docs/security.md` § Trust boundaries, § Input validation, § Secrets, and § Shell-Edit Inspection, and `docs/data-schema.md` § Checkout records / § Private outbox records), with `dist/commands/workflow/tests.js` rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `refuses symlinked lock files in withExclusiveFileLock without disclosing target contents` fails on `bkit tests run` following a pre-existing symlink at `${status}.bkit-lock` pointing to an external secret file via `fs.statSync` and `readLockText` and disclosing the target file's contents verbatim in the thrown lock error message (instead of failing closed immediately without reading it).

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Symlinked `--file` (`status.jsonl`) or symlinked checkout ancestor directory lets an untrusted branch append `test-run` rows to arbitrary host files during `tests run`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:2937`
  - **DONE WHEN:** Before running the gate or appending a status row in `.bkit/core/engine/commands/workflow/tests.ts` (and re-verified inside `appendTestRun` / `withStatusAppendLock` before `fs.appendFileSync` across all three `tests run` paths: CI round, empty `changed-since`, and local gate), validate `status` with `assertPublishTargetSafe(top, status, "file")` so `bkit tests run` exits non-zero without appending or creating a `.bkit-lock` file when `--file` is a symlink/non-regular file or traverses a symlinked ancestor directory inside `top`, while preserving OS-level symlinks above `top`, symlinked checkout aliases, and legitimate out-of-checkout status paths (per `docs/security.md` § Trust boundaries and § Input validation, and `docs/data-schema.md` § Checkout records), with `dist/commands/workflow/tests.js` rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `refuses to append to symlinked status file targets during tests run` fails on `bkit tests run --file=...` following a pre-existing leaf symlink at `docs/plans/202611/logs/1-x/sym-status.jsonl` and a symlinked ancestor `docs/plans/202611/linked-status-dir/status.jsonl` and appending `test-run` JSONL rows directly onto external and tracked target files.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `reportFailures` still follows symlinked report directories and `.xml` files (disclosing external XML cases in `tests base` and `tests run`) and throws `ENOENT` on dangling `.xml` symlinks
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/junit.ts:116`
  - **DONE WHEN:** `reportFailures` in `.bkit/core/engine/commands/workflow/junit.ts` checks `fs.lstatSync(dir)` (returning `null` when `dir` is a symlink or non-directory), preserves `fs.readdirSync(dir, { recursive: true })` recursive enumeration order for legitimate files (keeping Task 2's pinned nested-report baseline intact), and skips any entry whose leaf or intermediate ancestor inside `dir` is a symlink, dangling symlink, or non-regular file or whose `fs.realpathSync(full)` escapes `fs.realpathSync(dir)` (per `docs/security.md` § Input validation and `docs/testing.md` § Test data), with `dist/commands/workflow/junit.js` rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `reportFailures skips symlinked report directories, symlinked xml files, and dangling xml symlinks while preserving recursive order` fails on `reportFailures` following a symlinked `.xml` file and symlinked root directory to read external XML cases and throwing an uncaught `ENOENT` on a dangling `.xml` symlink.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `tests base` follows pre-existing symlinks at `{log}.base` or `{log}.base/{n}.log` and overwrites arbitrary host files during base test reruns
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:1153`
  - **DONE WHEN:** Before writing base-run logs under `logDir` (`${baseEvidenceLog}.base`) in `.bkit/core/engine/commands/workflow/tests-base.ts`, refuse (exiting non-zero without opening or overwriting) when `logDir` is a symlink/non-directory, when any target `path.join(logDir, "${n}.log")` is a symlink/non-regular file, or when a checkout-relative `logDir` traverses a symlinked ancestor directory inside `top`, while keeping legitimate OS-level symlinks above `top` and outbox paths working (per `docs/security.md` § Trust boundaries and § Input validation), with `dist/commands/workflow/tests-base.js` rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `refuses to overwrite symlink targets under the base rerun log directory` fails on `bkit tests base` following pre-existing symlinks at `{log}.base` and `{log}.base/0.log` under the checkout and overwriting external target files via `runToLog`.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** `verifyBoundCapture` checks `entry.sealedRel.startsWith("reports/")` before path normalization, letting `reports/../` read non-report files inside `evidenceDir` as JUnit reports
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:428`
  - **DONE WHEN:** `verifyBoundCapture` in `.bkit/core/engine/commands/workflow/tests-base.ts` normalizes both `entry.rel` and `entry.sealedRel` via `safeRelative` and requires `safeEntryRel === entry.rel` and `safeSealedRel === "reports/" + safeEntryRel` so `reports/../` segments cannot read sibling files inside `evidenceDir` as JUnit reports (per `docs/security.md` § Input validation and `docs/data-schema.md` § Private outbox records), with `dist/commands/workflow/tests-base.js` rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `rejects manifest report entries whose sealedRel traverses outside reports/` fails on `bkit tests base --diagnose` accepting a manifest entry with `rel: "gate.xml"` and `sealedRel: "reports/../gate.log"` (whose `sha256` and `bytes` match `gate.log` containing the failing testcase XML) as `evidenceStatus: "complete"` and `verdict: "PASS"` instead of `"unverified"` and `"unknown"`.

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** `tests base --out` writes directly via `fs.writeFileSync(outFull)` instead of atomic stage-and-rename, overwriting hard-linked files in place and leaving a symlink-swap TOCTOU window
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:1081`
  - **DONE WHEN:** `tests-base.ts:1078-1081` publishes `--out` atomically via an exclusive sibling stage file (`flag: "wx"`) followed by `assertSafeOutTarget(top, outFull)` and `fs.renameSync(stage, outFull)` (cleaning up the stage file in `finally`, matching `publishSafeFile` in `tests.ts`), so hard-linked targets and concurrent symlink swaps cannot overwrite an external inode in place (per `docs/security.md` § Trust boundaries and § Input validation), with `dist/commands/workflow/tests-base.js` rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `publishes --out atomically without overwriting a hard-linked target file` fails on `bkit tests base --out=...` mutating an external victim file in place via `fs.writeFileSync` when `--out` is a hard link to that file.

<!-- bkit:task 6 end -->
