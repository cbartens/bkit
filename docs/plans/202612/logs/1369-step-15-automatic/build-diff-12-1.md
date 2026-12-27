diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 9c0bceb0e..0311616fa 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -505,7 +505,7 @@ These records live in a run's `status.jsonl` rather than a ledger. `bkit review
 | `finding-check` | `type`, `workflow`, `step`, `round`, `attempt`, `id`, `key`, `result` (`confirmed\|rejected\|unsettled`), `basis` (`ran\|read`), `why`, `evidence` (`{run, files}`), `sha`, `at` | Active-run status is derived on read from the latest `workflow-started` row. Identical union-merged duplicates collapse before budget counting. `why` and `evidence.run` are secret-scrubbed and capped at 500 characters. `sha` records `HEAD` at check time for stale-evidence detection. |
 | `test-replay-receipt` | `type`, `workflow`, `at`, `run`, `evidenceHash`, `task`, `originTask`, `test`, `testName`, `candidateBlob`, `candidateFileSha256`, `candidateBlock`, `originalRed`, `testDiff`, `preFixSha`, `replay`, `candidatePassed` | Engine-only moment row (`ENGINE_ROW_TYPES` & `MARK_ROWS`) appended incrementally by `bkit tests replay`; `status row` refuses it. Captured failure messages (500 chars), details (2,000 chars), and diffs (4,000 chars) are secret-scrubbed. `build-tests-red` `RedTest` entries may also carry optional scrubbed `failureMessage` (500 chars) and `failureDetail` (2,000 chars). |
 | `test-proof` | `type`, `workflow`, `at`, `run`, `proofId`, `evidenceHash`, `task`, `test`, `testName`, `candidateBlob`, `candidateFileSha256`, `candidateBlock`, `outcome` (`red-replayed\|history-equivalent`), `originalRed`, `testDiff`, `preFixSha`, `replayFailure`, `candidatePassed`, `reviewer` | Engine-only moment row (`ENGINE_ROW_TYPES` & `MARK_ROWS`) appended idempotently by `bkit tests replay --apply` after verifying the receipt floor and live hashes; `status row` refuses it. `red-replayed` folds in `tests.ts` without rewriting original `build-tests-red` rows. |
-| `test-proof-apply` | `type`, `workflow`, `at`, `run`, `artifact`, `ownerRequired`, `reviewerErrors`, `hashDriftRefusals` | Engine-only moment row (`ENGINE_ROW_TYPES` & `MARK_ROWS`) appended by `bkit tests replay --apply` when `OWNER_REQUIRED` verdicts, reviewer schema errors, or live/evidence hash-drift refusals occur; `run-facts.ts` folds it into `outcome.build.testProof`. |
+| `test-proof-apply` | `type`, `workflow`, `at`, `run`, `artifact`, `malformed`, `ownerRequired`, `reviewerErrors`, `hashDriftRefusals` | Engine-only moment row (`ENGINE_ROW_TYPES` & `MARK_ROWS`) appended on every `bkit tests replay --apply` call recording `malformed` (boolean), `OWNER_REQUIRED` verdict counts, reviewer schema errors, and live/evidence hash-drift refusals; `run-facts.ts` folds it into `outcome.build.testProof` and updates `verdictOwnerRequired` only from rows with `malformed !== true`. |
 | `challengeFindings` | `id`, `key`, `severity`, `location`, `title`, `goal`, `confidence` (`proven\|likely\|possible`), `confidenceMarked`, optional `prior`, `match` (`cited\|key\|text\|new`) | Stores parsed findings without derived status. Legacy entries containing only `severity`, `location`, `title` and `goal` remain valid on read, with missing `confidence` treated as unmarked `likely`. |
 | `reviewFindings`, `round` | `id`, `key`, `severity` (`CRITICAL\|OPTIONAL`), optional `location`, `title`, `confidence` (`proven\|likely\|possible`), `confidenceMarked`, optional `prior`, `match` (`cited\|key\|text\|new`), plus integer `round` on the `step-done` row | Written on `plan-review` and `design-review` `step-done` rows without derived status. Legacy rows without `reviewFindings` remain valid on read, with missing `confidence` treated as unmarked `likely`. |
 
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index 2c7de2642..fed679a32 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -505,7 +505,7 @@ These records live in a run's `status.jsonl` rather than a ledger. `bkit review
 | `finding-check` | `type`, `workflow`, `step`, `round`, `attempt`, `id`, `key`, `result` (`confirmed\|rejected\|unsettled`), `basis` (`ran\|read`), `why`, `evidence` (`{run, files}`), `sha`, `at` | Active-run status is derived on read from the latest `workflow-started` row. Identical union-merged duplicates collapse before budget counting. `why` and `evidence.run` are secret-scrubbed and capped at 500 characters. `sha` records `HEAD` at check time for stale-evidence detection. |
 | `test-replay-receipt` | `type`, `workflow`, `at`, `run`, `evidenceHash`, `task`, `originTask`, `test`, `testName`, `candidateBlob`, `candidateFileSha256`, `candidateBlock`, `originalRed`, `testDiff`, `preFixSha`, `replay`, `candidatePassed` | Engine-only moment row (`ENGINE_ROW_TYPES` & `MARK_ROWS`) appended incrementally by `bkit tests replay`; `status row` refuses it. Captured failure messages (500 chars), details (2,000 chars), and diffs (4,000 chars) are secret-scrubbed. `build-tests-red` `RedTest` entries may also carry optional scrubbed `failureMessage` (500 chars) and `failureDetail` (2,000 chars). |
 | `test-proof` | `type`, `workflow`, `at`, `run`, `proofId`, `evidenceHash`, `task`, `test`, `testName`, `candidateBlob`, `candidateFileSha256`, `candidateBlock`, `outcome` (`red-replayed\|history-equivalent`), `originalRed`, `testDiff`, `preFixSha`, `replayFailure`, `candidatePassed`, `reviewer` | Engine-only moment row (`ENGINE_ROW_TYPES` & `MARK_ROWS`) appended idempotently by `bkit tests replay --apply` after verifying the receipt floor and live hashes; `status row` refuses it. `red-replayed` folds in `tests.ts` without rewriting original `build-tests-red` rows. |
-| `test-proof-apply` | `type`, `workflow`, `at`, `run`, `artifact`, `ownerRequired`, `reviewerErrors`, `hashDriftRefusals` | Engine-only moment row (`ENGINE_ROW_TYPES` & `MARK_ROWS`) appended by `bkit tests replay --apply` when `OWNER_REQUIRED` verdicts, reviewer schema errors, or live/evidence hash-drift refusals occur; `run-facts.ts` folds it into `outcome.build.testProof`. |
+| `test-proof-apply` | `type`, `workflow`, `at`, `run`, `artifact`, `malformed`, `ownerRequired`, `reviewerErrors`, `hashDriftRefusals` | Engine-only moment row (`ENGINE_ROW_TYPES` & `MARK_ROWS`) appended on every `bkit tests replay --apply` call recording `malformed` (boolean), `OWNER_REQUIRED` verdict counts, reviewer schema errors, and live/evidence hash-drift refusals; `run-facts.ts` folds it into `outcome.build.testProof` and updates `verdictOwnerRequired` only from rows with `malformed !== true`. |
 | `challengeFindings` | `id`, `key`, `severity`, `location`, `title`, `goal`, `confidence` (`proven\|likely\|possible`), `confidenceMarked`, optional `prior`, `match` (`cited\|key\|text\|new`) | Stores parsed findings without derived status. Legacy entries containing only `severity`, `location`, `title` and `goal` remain valid on read, with missing `confidence` treated as unmarked `likely`. |
 | `reviewFindings`, `round` | `id`, `key`, `severity` (`CRITICAL\|OPTIONAL`), optional `location`, `title`, `confidence` (`proven\|likely\|possible`), `confidenceMarked`, optional `prior`, `match` (`cited\|key\|text\|new`), plus integer `round` on the `step-done` row | Written on `plan-review` and `design-review` `step-done` rows without derived status. Legacy rows without `reviewFindings` remain valid on read, with missing `confidence` treated as unmarked `likely`. |
 
diff --git a/.bkit/version b/.bkit/version
index 4c0413cd2..63577696e 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -207,7 +207,7 @@
     ".bkit/cloud.md": "fd3f9d6b81e4c9665e7722525c0c8c1c97b6b6f8497607a22331c710a757f4d1",
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
     ".bkit/install.md": "5f18e95edb30fbaeb20b0a35cc6ed392446668b8bdad7ed738a0848abeb24e26",
-    ".bkit/jsonl.md": "517104979481bca497f57d235654d0a0170c844769f10e99fef0d0b3e6a0dac3",
+    ".bkit/jsonl.md": "e0c10b2601d518360e0bc7cc83de9e966b87e16bc5233b9923fcd1f3f69c5609",
     ".bkit/providers.md": "a79b7d489c8a600a9fe7d3e8eebd819b501e29c7b0914f49f46d17c8acd05e0e",
     ".bkit/prompts.md": "f2fd4ed7998bb35cd300a5d6d68eac7894c279540baa82ec0a4bf55c7d1e2da9",
     ".bkit/trackers.md": "2ed2d6a5a93e9be022b93b86120cfb85f2103c06a179ec184b323aad8e8cd76e",
diff --git a/docs/capabilities.md b/docs/capabilities.md
index e9470d0a0..ebd2c9d13 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -539,6 +539,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_tracker
+  n_bkit_core_engine_commands_workflow_test_proof -->|9| n_bkit_core_engine_commands_workflow_scrub_secrets
   n_bkit_core_engine_commands_workflow_test_proof -->|9| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tracker -->|9| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_workflows -->|9| n_bkit_core_engine_shared_settings
@@ -558,7 +559,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_step_base -->|8| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|8| n_bkit_core_engine_commands_workflow_tasks
   n_bkit_core_engine_commands_workflow_tasks -->|8| n_bkit_core_engine_commands_workflow_tests
-  n_bkit_core_engine_commands_workflow_test_proof -->|8| n_bkit_core_engine_commands_workflow_scrub_secrets
   n_bkit_core_engine_commands_workflow_test_proof -->|8| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests_jump -->|8| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_antigravity -->|8| n_bkit_core_engine_install_write
diff --git a/docs/data-schema.md b/docs/data-schema.md
index dd301b53e..31ef75508 100644
--- a/docs/data-schema.md
+++ b/docs/data-schema.md
@@ -55,7 +55,7 @@ flowchart LR
 | Status `finding-check` `step`, `round`, `attempt`, `id`, `key`, `result`, `basis`, `why`, `evidence`, `sha` | Strings, numbers, `{run, files}` | One per active-run finding `id`/`key`. Identical retries replay. | Engine-only row appended by `bkit review check` (`status row` refuses it). `why` and `evidence.run` are secret-scrubbed and capped at 500 characters. `evidence.files` stores normalized repo-relative paths. `sha` records `HEAD` at check time for stale-evidence detection. |
 | Status `test-replay-receipt` `evidenceHash`, `task`, `originTask`, `test`, `testName`, `candidateBlob`, `candidateFileSha256`, `candidateBlock`, `originalRed`, `testDiff`, `preFixSha`, `replay`, `candidatePassed` | Strings, numbers, boolean, nested snapshot objects | Incremental per active-run unproven test | Engine-only moment row appended by `bkit tests replay` (`status row` refuses it; skipped in step timing via `MARK_ROWS`). Embeds secret-scrubbed bounded failure snapshots and diffs. `build-tests-red` `RedTest` entries may also carry optional scrubbed `failureMessage` (500 chars) and `failureDetail` (2,000 chars). |
 | Status `test-proof` `proofId`, `evidenceHash`, `task`, `test`, `testName`, `candidateBlob`, `candidateFileSha256`, `candidateBlock`, `outcome`, `originalRed`, `testDiff`, `preFixSha`, `replayFailure`, `candidatePassed`, `reviewer` | Strings, numbers, `true`, nested snapshot/reviewer objects | Idempotent per `proofId` (derived from `evidenceHash`) | Engine-only moment row appended by `bkit tests replay --apply` (`status row` refuses it; skipped in step timing via `MARK_ROWS`). `outcome` is `red-replayed` or `history-equivalent`; `red-replayed` clears live-matching tests in `bkit tests green` without mutating original `build-tests-red` rows. |
-| Status `test-proof-apply` `artifact`, `ownerRequired`, `reviewerErrors`, `hashDriftRefusals` | String and non-negative integers | One row per `--apply` call with non-zero counts | Engine-only moment row appended by `bkit tests replay --apply` (`ENGINE_ROW_TYPES` & `MARK_ROWS`) recording `OWNER_REQUIRED` verdict counts, reviewer schema errors, and hash-drift refusals for `outcome.build.testProof`. |
+| Status `test-proof-apply` `artifact`, `malformed`, `ownerRequired`, `reviewerErrors`, `hashDriftRefusals` | String, boolean, and non-negative integers | One row per `--apply` call | Engine-only moment row appended on every `bkit tests replay --apply` call (`ENGINE_ROW_TYPES` & `MARK_ROWS`) recording whether the artifact failed malformed-output checks (`malformed`), `OWNER_REQUIRED` verdict counts, reviewer schema errors, and hash-drift refusals for `outcome.build.testProof`. `run-facts.ts` updates `verdictOwnerRequired` only from rows with `malformed !== true`. |
 | Status `step-done` `challengeFindings` | Array of `{id, key, severity, location, title, goal, confidence, confidenceMarked, prior?, match?}` | Per `build-challenge` step-done row | Extended snapshot written by `steps finish --step=build-challenge`. It never stores derived status. Legacy entries carrying only `severity`, `location`, `title` and `goal` remain valid on read. |
 | Status `step-done` `reviewFindings`, `round` | Array of `{id, key, severity, location?, title, confidence, confidenceMarked, prior?, match?}` and integer `round` | Per `plan-review` or `design-review` step-done row | Snapshot written by `steps finish --step=plan-review` and `steps finish --step=design-review`, with `severity` in `CRITICAL\|OPTIONAL` and no derived status. Legacy rows without `reviewFindings` remain valid on read. |
 | `.bkit/version` | JSON object | One per checkout | Records the installed version and managed file hashes. The install configuration lives under `package.json` → `bkit`. |
