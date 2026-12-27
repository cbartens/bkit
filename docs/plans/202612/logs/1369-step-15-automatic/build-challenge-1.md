Verdict: CONCERNS
Failures: 0
Coverage: partial diff coverage

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `testsReplayVerb` propagates takeover state onto earlier tasks in `redByKey`, diverging from `tests green` and skipping unproven takeover origins or falsely replaying already-proven tasks
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:1296` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/test-proof.ts:1296-1384` vs `.bkit/core/engine/commands/workflow/tests.ts:740-758`, `897-909`, `4012-4150`
  - **DONE WHEN:** `testsReplayVerb` tracks each task's own `build-tests-red` state separately from its takeover-propagated lock baseline (`blob`/`block`), matching `tests.ts` `redEntries()` and `lockBaselines()`, so `bkit tests replay` evaluates the exact same unproven task set as `bkit tests green` on takeover chains
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `replays vacuous originating task taken over as taken-over without misclassifying proven origins` fails on `bkit tests replay` returning `needsReview: false` and `unprovenCount: 0` when Task 1 recorded `vacuous` and takeover Task 2 recorded `taken-over` on the same test, and falsely marking a `state: "red"` Task 1 unproven when takeover Task 2 recorded `vacuous`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `runApplyMode` still flags stale active-run receipts as `omitted active receipt` (`repairable: true`) when an earlier unproven test is resolved outside the latest receipt's `evidenceHash`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:837` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/test-proof.ts:837-861`, `1161-1173`, `1338-1341` · **Prior:** C2-3
  - **DONE WHEN:** `runApplyMode` excludes any `(task, test, testName)` already covered by a live-matching `red-replayed` `test-proof` row regardless of intermediate stale receipts, and scopes omitted-receipt errors to receipts whose candidate hashes are still live and sealed into the current active packet (or still unproven at apply time), so tests resolved via revert, fix-group `build-tests-red`, or `TEST EXCEPTION` before a later Step 15 pass never trigger spurious `omitted active receipt` failures or retries
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `does not flag stale receipts as omitted when a test reverted to a live red-replayed proof or drifted before a later apply pass` fails on `bkit tests replay --apply` returning `repairable: true` and `omitted active receipt` for Task 1 when an intermediate stale receipt exists after Task 1's live `red-replayed` proof or when Task 1's pass-1 receipt hashes no longer match disk while applying Task 2's verdict

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `testsReplayVerb` reuses stale `existingReceipts` across file/implementation edits and `candidatePassed: false` failures, and skips `distinctShas` budget accounting for reused checkouts across `EXIT.AGENT_WAIT` retries
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:1410` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/test-proof.ts:1406-1412`, `1548-1575` · **Prior:** C1-5
  - **DONE WHEN:** `testsReplayVerb` keys `existingReceipts` by whole-file `candidateBlob` and `candidateFileSha256` alongside `candidateBlock`, only reuses a receipt when the whole test file still matches disk and `candidatePassed === true` (re-verifying when `candidatePassed === false` or a transient skip occurred), and records every reused detached-checkout `preFixSha` in `distinctShas` so `EXIT.AGENT_WAIT` retries enforce the 4-checkout replay budget cap
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `re-runs replay when file-level helper or candidate pass state changes and enforces the 4-checkout budget across reused EXIT.AGENT_WAIT receipts` fails on `bkit tests replay` reusing a stale `candidatePassed: false` receipt after editing a top-of-file helper or implementation without changing `testBlock`, and scheduling a 5th distinct `preFixSha` checkout when 4 prior checkouts already have persisted receipts

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `runApplyMode` skips receipt existence and `evidenceHash` verification on `OWNER_REQUIRED` verdicts, silently accepting stale hashes and hallucinated tasks with `repairable: false` and inflated `verdictOwnerRequired`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:1016` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/test-proof.ts:1015-1052`, `.bkit/core/prompts/bkit-build-test-proof.md:30`
  - **DONE WHEN:** `runApplyMode` verifies `receipt !== undefined` (`missing-receipt`) and `receipt.evidenceHash.toLowerCase() === item.evidenceHash` (`evidence-hash-mismatch`) before accepting `OWNER_REQUIRED` into `ownerRequiredKeys`, so mismatched or hallucinated `OWNER_REQUIRED` blocks fail closed as `repairable: true` without inflating `outcome.build.testProof.verdictOwnerRequired`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `rejects OWNER_REQUIRED verdicts with mismatched evidenceHash or missing receipt as repairable without inflating ownerRequired` fails on `bkit tests replay --apply` returning `rejected: []`, `repairable: false`, and `ownerRequired: 2` when an `OWNER_REQUIRED` block carries a wrong `evidenceHash` or names a nonexistent Task 99

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** `runApplyMode` emits `malformed: false` on body-level reviewer errors (empty body or unparsed headings), causing `buildBlock` to wipe prior `verdictOwnerRequired` to `0` on malformed-body retries
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:1183` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/test-proof.ts:1175-1189`, `.bkit/core/engine/commands/workflow/run-facts.ts:652-659`, `docs/data-schema.md:58` · **Prior:** C2-5
  - **DONE WHEN:** `runApplyMode` sets `malformed: true` on `test-proof-apply` whenever `reviewerErrors > 0 && parsed.items.length === 0` so `buildBlock()` preserves prior valid `verdictOwnerRequired` counts across empty-body or wholly unparsed-heading retries while still resetting stale counts to `0` on clean parsed retries
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `preserves verdictOwnerRequired across empty-body and unparsed-heading malformed retries` fails on `buildBlock` returning `verdictOwnerRequired: 0` when a valid `OWNER_REQUIRED` pass is followed by a retry carrying `Verdict: CONCERNS`, `<!-- verdict:end -->`, and an empty body or unparsed `### Task 1` heading

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** `sweepStaleReplayWorktrees` follows symlinks in shared `os.tmpdir()` and passes them to `dropLandTree` (`git worktree remove --force --force`), allowing a planted symlink on a shared `/tmp` to destroy an active linked git worktree
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:1197` · **Goal:** out · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/tests-base.ts:1174-1202`, `docs/security.md` § Shell-Edit Inspection · **Prior:** C1-15
  - **DONE WHEN:** `sweepStaleReplayWorktrees` checks each matching `tmpRoot` entry with `fs.lstatSync`, skips symlinks, non-directories, entries with `pid <= 0`, and entries whose `uid` does not match `process.getuid()` (on POSIX), and only invokes `dropLandTree` on verified user-owned non-symlink replay directories
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `skips symlinks in tmpRoot during sweepStaleReplayWorktrees without removing the symlink or target worktree` fails on `sweepStaleReplayWorktrees` passing a `bkit-replay-<hash>-0-*` symlink to `dropLandTree`, removing the symlink and invoking `git worktree remove --force --force` on its linked-worktree target

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** `testsReplayVerb` discards completed sibling file replay results in a `preFixSha` batch when a later file in the batch hits `res.lockWait`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:1770` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/test-proof.ts:1770-1823`, `.bkit/core/engine/commands/workflow/tests-base.ts:1461-1474` · **Prior:** C1-6
  - **DONE WHEN:** When `proveAtParent` returns `res.lockWait: true` with completed entries in `res.files`, `testsReplayVerb` evaluates and persists receipts for those completed sibling files before returning `EXIT.AGENT_WAIT` or recording `wait-budget-exceeded` for the remaining unrun files
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `persists completed sibling file replay receipts when a later file in the same preFixSha batch hits lockWait` fails on `bkit tests replay` marking both files `wait-budget-exceeded` and discarding file 1's `red` replay result when file 1 completes red and file 2 triggers `lockWait` after retry cap exhaustion

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** `verifyCandidate` in `test-proof.ts` omits `appendTestSpan` on non-lock-wait candidate test runs, misattributing live candidate test time and acquired lock wait to `agentWork`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:1464` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/test-proof.ts:1464-1490`, `docs/observability.md:434` · **Prior:** C1-9
  - **DONE WHEN:** `verifyCandidate()` appends a `step: "tests-replay"` `test-span` row for every `runTestFile` invocation (both `acquired` and `lock-wait`/`load-high`), matching `docs/observability.md` § Step 15 test-proof replay observability
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `records tests-replay test-span rows for acquired candidate test runs in verifyCandidate` fails on `bkit tests replay` omitting `test-span` rows for live candidate `runTestFile` invocations that complete without hitting `lock-wait`

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Unguarded `replaySkippedByReason` aggregation on plain `{}` objects in `run-facts.ts`, `analysis.ts`, and `scripts/harvest/bkit-harvest.mjs` allows prototype property corruption on malformed rows
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:630` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/run-facts.ts:613,630`, `.bkit/core/engine/commands/analysis.ts:254,280`, `scripts/harvest/bkit-harvest.mjs:3728,3744` · **Prior:** C1-16
  - **DONE WHEN:** `run-facts.ts`, `analysis.ts`, and `scripts/harvest/bkit-harvest.mjs` accumulate `replaySkippedByReason` counts only for keys in the closed `REPLAY_SKIP_REASONS` set using a `Map` or null-prototype object, preventing `Object.prototype` property concatenation (`toString`, `constructor`) on malformed rows
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `ignores non-allowlisted prototype keys in replaySkippedByReason aggregation` fails on `buildBlock` coercing `Object.prototype.toString` to `"function toString() { [native code] }1"` when a `test-replay-receipt` row carries `skipReason: "toString"`

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** `buildSummary` does not fold superseded active-run `test-proof` rows by `(task, test, testName)`, rendering stale duplicate rows in `build-summary.md` `## Test Proofs`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/summary.ts:1161` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/summary.ts:1161-1223`, `.bkit/core/engine/commands/workflow/run-facts.ts:602-612`
  - **DONE WHEN:** `buildSummary` folds active-run `test-proof` rows by `(task, test, testName)` (latest wins, matching `run-facts.ts` `buildBlock`) before rendering `## Test Proofs`, so superseded proof rows do not duplicate in `build-summary.md`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `folds superseded test-proof rows by task, test, and testName in Test Proofs table` fails on `buildSummary` rendering two rows in `## Test Proofs` when `status.jsonl` contains a `history-equivalent` row followed by a superseding `red-replayed` row for the same `(task, test, testName)`

<!-- bkit:task 10 end -->
