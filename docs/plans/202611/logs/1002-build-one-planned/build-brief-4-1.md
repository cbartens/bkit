# Brief: group 4 — Challenge round 1 findings

Plan: One Planned-Test Lock Implementation Plan

## Why and what

### Context & Goals

Keep the exit-11 lock as the engine's enforcement of planned-test immutability. A refused code or fix step hands the required test rewrite to the tests step through a takeover, including a test whose owner task is still open. Remove the planned-test `BLOCKED` escape, the new `CHANGED_TESTS` question and its held variable, and the workflow's pasted re-ask instructions.

The input is `logs/1002-build-one-planned/build-input-1.md`, supplemented by the dispatch brief and version 7 build rules. The owner decisions are `1002-planned-test-lock-no-escape` and `1002-takeover-also-covers-a-planned-test-whose-owner-task-is-open` in `docs/decisions.jsonl`. The verified implementation base is `c441e352b642e85f4c953729a58764994f29a0cf`. This is a held build with `publish=false`.

## Where it fits

- Group 1: Enforce the lock and allocate takeovers — done
  - TASK 1: Allocate takeover tests within the configured caps and reuse their later owner. — done
  - TASK 2: Refuse every planned-test code edit and hand its rewrite to the tests step. — done
  - TASK 3: Identify the recorded red in tests-step and code-step refusals. — done
  - TASK 4: Preserve continuation of persisted changed-test pauses. — done
- Group 2: Align workflow contracts and published instructions — done
  - TASK 5: Use the lock and engine refusal text throughout the build workflow. — done
- Group 3: Challenge round 1 findings — done
  - TASK 6: Reusing a regular future group's planned task as a takeover target causes Pending takeovers to rewrite the current group's test to the future group's unwritten behavior and skip `build-group-start`, deadlocking Step 8 — done
  - TASK 7: `addTakeoverTasks` writes a `DEPENDS ON` pointing to a later group when a refusal mixes an earlier-group reused owner with a missing test, corrupting the plan so `tests plan-check` fails — done
  - TASK 8: Comparing task numbers instead of plan order breaks open-owner reuse and latest-owner selection whenever a Decision Pause added a higher-numbered task to an earlier group — done
  - TASK 9: Suite-path to bare-name takeover chains fail to collapse in `steps.ts` and `tasks.ts`, allocating duplicate takeover tasks and mutating `contradicts` on exit-11 retry — done
  - TASK 10: Pending takeovers runs only once and picks the highest group first, stranding earlier unrecorded takeover groups after cap-overflow group splitting — done
- Group 4: Challenge round 1 findings — this group
  - TASK 11: Unvalidated status.jsonl baseline blob injects shell commands and prompt directives into exit-11 re-asks and takeover records — open
  - TASK 12: A code step raising bkit.workflows.tasks in package.json bypasses EXIT_WORKFLOWS_CHANGED to persist oversized takeover groups — open
  - TASK 13: Backtracking bin-packer memoization keys on every historical filename, causing exponential state explosion and CLI hang on infeasible multi-file refusal batches — open
  - TASK 14: Infeasible 25-test 15-file takeover refusal under default caps triggers unbounded exponential backtracking and memory exhaustion — open
  - TASK 15: Retained changedTests records silently override the planned-test lock baseline without verify loosening review or owner approval — open

## The work

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Unvalidated status.jsonl baseline blob injects shell commands and prompt directives into exit-11 re-asks and takeover records
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:102` · **Round:** 1
  - **DONE WHEN:** `recordedTestBaseline` and the takeover `reason` builder in `.bkit/core/engine/commands/workflow/steps.ts` validate `test.text` against a strict Git object hash pattern (`/^[0-9a-f]{40}(?:[0-9a-f]{24})?$/`) before interpolating it into `git show` commands, `problem`, `plan.md`, or `build-takeover` rows (falling back to the no-recorded-blob message and omitting `at blob ...` for any non-SHA or missing value), and `blobText` in `.bkit/core/engine/commands/workflow/tests.ts` rejects non-SHA blobs before invoking `git cat-file`, upholding `docs/security.md` § Trust boundaries, § Shell Injection, and § Untrusted Content & Prompt Injection.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason` fails on a crafted `blob` payload (`deadbeef; touch pwned #` or `--output=pwned HEAD`) in `status.jsonl` being interpolated verbatim into `r.json.problem` (`git show ...`), `build-takeover` `reason`, and `plan.md`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show` fails on a crafted `blob` payload in `status.jsonl` being interpolated verbatim into `r.json.problem` during a `build-plan-tests` exit-11 refusal

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** A code step raising bkit.workflows.tasks in package.json bypasses EXIT_WORKFLOWS_CHANGED to persist oversized takeover groups
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1830` · **Round:** 1
  - **DONE WHEN:** `bkit steps finish` enforces `EXIT_WORKFLOWS_CHANGED` (and reads committed `HEAD` `bkit.workflows.tasks` caps when allocating takeovers) before invoking `addTakeoverTasks`, so a code step editing `bkit.workflows.tasks` in working-tree `package.json` alongside a planned-test edit exits 13 with byte-identical `plan.md` and `status.jsonl` instead of persisting an oversized takeover group and exiting 11, upholding `docs/security.md` § Trust boundaries and § Input validation.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status` fails on a code step that raises `bkit.workflows.tasks.maxTestsPerGroup` in `package.json` while editing more planned tests than HEAD allows returning exit 11 and writing the oversized takeover tasks into `plan.md` and `status.jsonl`

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** Backtracking bin-packer memoization keys on every historical filename, causing exponential state explosion and CLI hang on infeasible multi-file refusal batches
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:433` · **Round:** 1
  - **DONE WHEN:** `pack()` in `tasks.ts` sorts `byFile` with deterministic code-point order (guaranteeing contiguous runs per file regardless of locale) and keys bin memoization (`shape`) and symmetry breaking (`tried`) on `(items.length, distinctFileCount, hasCurrentFile)` instead of the full list of historical filenames, so infeasible multi-file refusal batches terminate promptly with a conflict error and no writes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `pack rejects an infeasible multi-file refusal batch without exponential backtracking` fails by timing out (> 2 seconds) on 27 infeasible tests across 15 files under `maxPerGroup: 5`, `maxTestsPerGroup: 30`, `maxTestsPerTask: 6`, `maxTestFilesPerTask: 3`.

<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** Infeasible 25-test 15-file takeover refusal under default caps triggers unbounded exponential backtracking and memory exhaustion
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:409` · **Round:** 1
  - **DONE WHEN:** `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts` checks `size.tests + missing.length > caps.maxTestsPerGroup` before invoking `pack`, rejects batches whose split-file slot lower bound (`sum(ceil(count / maxTestsPerTask))`) exceeds `slots * maxTestFilesPerTask`, canonicalizes memoization state without finished filenames, and enforces a bounded search budget that fails closed with a `takeover allocation conflict` (leaving `plan.md` and `status.jsonl` byte-identical) so infeasible batches terminate cleanly in milliseconds, aligning with `docs/security.md` § Input validation and bounded-analysis practice.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking` fails on `addTakeoverTasks` with default caps and 14 single-test files plus one 11-test file (25 tests total) hanging or exhausting memory in unbounded `place` backtracking instead of throwing `takeover allocation conflict` promptly with untouched plan and status

<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** Retained changedTests records silently override the planned-test lock baseline without verify loosening review or owner approval
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:536` · **Round:** 1
  - **DONE WHEN:** `lockBaselines` in `.bkit/core/engine/commands/workflow/tests.ts` stops overriding the recorded planned-test baseline from `changedTests` entries on `step-done` rows in `status.jsonl` unless an answered `CHANGED_TESTS` decision (`Accept` or `Accept (assumed)`) in `build-decision-*.md` or a human-committed `TEST EXCEPTION` in the plan approves that test; unapproved `changedTests` rows no longer allow a modified planned test to bypass exit 11 in `bkit steps finish` or pass `bkit tests green` unreviewed, while approved legacy `CHANGED_TESTS` decisions continue to work and existing pre-run `legacyChange` tests are updated under Tests move with code.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `an unapproved legacy changedTests row cannot silently clear a weakened planned test through green` fails on an unapproved `build-plan-tasks` `changedTests` row in `status.jsonl` overriding `lockBaselines` so `bkit steps finish` exits 0 and `bkit tests green` passes without an answered `CHANGED_TESTS` decision or human-committed `TEST EXCEPTION`, whereas an approved legacy `CHANGED_TESTS` decision still allows the run to proceed.

<!-- bkit:task 15 end -->
