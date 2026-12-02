# Guard `bkit tests red` Against Code-Step Re-Recording Implementation Plan

## Context & Goals

`bkit tests red` currently lacks a workflow state guard, allowing a shell-capable build code agent (`bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-gaps-remediate-holistic`, or failure remediation) to rewrite a locked planned test of its own group or an earlier open group, invoke `bkit tests red` directly to record the rewritten test as the new lock baseline, and pass `bkit steps finish` without triggering exit 11. This plan restricts `bkit tests red` in workflow-managed runs so only an open, unconsumed `build-plan-tests` step for the target group can record or advance planned-test baselines, while preserving legitimate orchestrator calls and standalone unit-test fixtures.

**Related Issues:**

- [#1062 — A code step can re-record its own rewritten test with bkit tests red](https://github.com/cbartens/bkit/issues/1062) (open)
- [#1061 — A takeover after an unbuilt planned takeover leaves two test locks](https://github.com/cbartens/bkit/issues/1061) (closed)
- [#1002 — Build: one planned-test lock instead of four mechanisms](https://github.com/cbartens/bkit/issues/1002) (related context)

---

## Acceptance Scenario

### Narrative

When the `/bkit-build` orchestrator runs `bkit tests red --group={GROUP}` immediately after `bkit steps finish --step=build-plan-tests --group={GROUP}` (including retries, handovers, pending takeovers, and `VERIFY_LOOSENED` restores), the command records the group's planned-test baselines as before; if a code or remediation step invokes `bkit tests red` after `build-tests-red` has already consumed the group's `build-plan-tests` row or for any group without an open `build-plan-tests` row, the command exits non-zero and writes nothing.

### Success Criteria

1. Calling `bkit tests red --group={GROUP}` in a workflow-managed run without an unconsumed `step-done` `build-plan-tests` row for `{GROUP}` exits non-zero (not 0, 1, or 3) before storing git blobs, running tests, writing `--log`, or appending to `status.jsonl`.
2. Refusal holds both during attempt 1 of `bkit-build-plan-tasks` (right after `build-tests-red` consumed `build-plan-tests` and before any `build-plan-tasks` row exists, including against another open group) and after `build-plan-tasks`, `build-plan-gaps-remediate`, `build-plan-gaps-remediate-holistic`, or failure remediation rows.
3. Legitimate orchestrator calls preceded by an unconsumed `step-done` `build-plan-tests` row for `--group` (Step 7 sub-step 6, `WRITE_RETRIED`, `WRITE_RESUMED`, retry after exit 4, `Pending takeovers`, and Step 9 sub-step 2 `VERIFY_LOOSENED`) and bare unit-test status fixtures (containing neither `workflow-started`, `build-plan-tests`, nor code/remediation step rows) continue to succeed.

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Refuses `tests red` after a group code step (`build-plan-tasks` / `build-plan-gaps-remediate`, even with a `--writer-log` `PASSES` line) without mutating `status.jsonl` or `--log`, until a new `build-plan-tests` row reopens the group | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 1 |
| Refuses `tests red` in an active `workflow-started` run once `build-tests-red` has consumed `--group`'s `build-plan-tests` row (attempt 1 of `bkit-build-plan-tasks`, and against another open group without `build-plan-tests`), while allowing a group with an unconsumed `build-plan-tests` row | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 1 |
| Refuses `tests red` after `build-plan-gaps-remediate-holistic` or `build-failure-remediate` when no subsequent `build-plan-tests` row reopened `--group` | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 1 |
| End-to-end CLI check: a code step that rewrites a locked planned test and runs `bkit tests red` (with `--writer-log` `PASSES`) is refused with `status.jsonl` unchanged, so `bkit steps finish --step=build-plan-tasks` still exits 11 | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 1 |
| blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 2 |
| refuses tests red when the only open build-plan-tests row is uncommitted | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 4 |
| refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 5 |
| blocks a code step from reopening tests red with a committed steps done build-plan-tests row | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 6 |
| refuses steps done for build-plan-tests in the build workflow | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 6 |
| blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 7 |
| refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 7 |
| does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| Take over blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row from TASK 2 | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 9 |

---

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes — CLI command package boundary | `docs/architecture.md` § Containers, § Package boundaries | covered | None; command logic stays in `.bkit/core/engine/commands/workflow/tests.ts`. |
| Technology | `docs/technology.md` | yes — TypeScript engine, Vitest tiers, CLI doc sync | `docs/technology.md` § Stack, § Conventions | covered | None; unit tests stay in `*.test.ts` and integration tests in `*.integration.test.ts`. |
| Security | `docs/security.md` | yes — CLI validation of workflow status invariants against untrusted subagent shell calls | `docs/security.md` § Trust boundaries, § Input validation | covered | None; no trust-boundary topology change, only closing a command state check gap. |
| Testing | `docs/testing.md` | yes — unit vs CLI subprocess integration boundary | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live | covered | None; pair unit coverage in `tests.test.ts` with real-CLI subprocess coverage in `planned-test-lock.integration.test.ts`. |
| CLI catalog | `.bkit/core/.bkit/cli.md` | yes — `bkit tests red` verb summary and exit codes | `.bkit/core/.bkit/cli.md` § `tests` | covered | Keep the `red` row aligned with `red.summary` in `tests.ts` if exit-code wording changes. |
| Data schema | `docs/data-schema.md` | no — no new ledger row kind or schema field | `none` | none | Not applicable; `status.jsonl` row shapes are unchanged. |
| Design | `docs/design.md` | no — CLI engine check with no UI surface | `none` | none | Not applicable. |
| Observability | `docs/observability.md` | no — no new telemetry pipeline or span | `none` | none | Not applicable. |
| Deployments | `docs/deployments.md` | no — no CI workflow or release change | `none` | none | Not applicable. |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Active-run tests-step state guard in `bkit tests red` | `.bkit/core/engine/commands/workflow/tests.ts` | `git grep -n "RED_STEP\|PLAN_TESTS_STEP\|CODE_STEPS"`, `workflowRows` and `lockBaselines` in `tests.ts`, `PLAN_TESTS_STEP` in `steps.ts`, `docs/capabilities.md` | `.bkit/core/engine/commands/workflow/tests.ts` (`red` verb, `workflowRows`, `CODE_STEPS`) and `.bkit/core/engine/commands/workflow/steps.ts` (`PLAN_TESTS_STEP`) — already read `status.jsonl` rows per workflow and group, missing the open-`build-plan-tests` check before `red` executes | EXTEND | Add an active-run status guard at the top of `testsCommand.subcommands.red.run` in `tests.ts` reusing `PLAN_TESTS_STEP` and `workflowRows`. |
| Unit tests for `bkit tests red` guard and fixture alignment | `.bkit/core/engine/commands/workflow/tests.test.ts` | `git grep -n "tests red"` in `.bkit/core/engine/commands/workflow/tests.test.ts` | `.bkit/core/engine/commands/workflow/tests.test.ts` (`describe("bkit tests red / green")`) — already exercises `red` states, `changedTests`, and takeovers | EXTEND | Add guard unit cases in `tests.test.ts` and insert `build-plan-tests` rows in existing `changedTests` and `runStarted` takeover fixtures where `red` is called inside a managed run. |
| End-to-end planned-test lock CLI integration check | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | Read `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` — spawns real `bkit` CLI over a temporary git repo for `steps finish` exit 11 checks | EXTEND | Add an integration case verifying a code step cannot re-record a tampered planned test via `bkit tests red` to clear `steps finish`. |
| CLI reference documentation for `bkit tests red` | `.bkit/core/.bkit/cli.md` | `git grep -n "\| \`red\` \|"` in `.bkit/core/.bkit/cli.md` | `.bkit/core/.bkit/cli.md` § `tests` | EXTEND | Update the `red` table row if `tests.ts` updates `red.summary` for the refusal exit code. |

## Architecture & Component Changes

**Ledger rows:** None

### Workflow Engine & CLI Docs

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/tests.ts` exists.
- Import `PLAN_TESTS_STEP` from `./steps.js` (or share the step constants) and inspect the active run's rows in `status.jsonl` (rows from the latest `workflow-started` of `workflow` onward, or all `workflowRows(status, workflow)` when no `workflow-started` row exists) before `red` hashes files, runs tests, writes `--log`, or appends `build-tests-red`.
- Treat the run as workflow-managed whenever the active run contains `workflow-started`, a `step-done` `build-plan-tests` row, or any `step-done` code/remediation row (`build-plan-tasks`, `build-plan-gaps-remediate`, `build-plan-gaps-remediate-holistic`, `build-failure-remediate`). In a workflow-managed run, require an unconsumed `step-done` `build-plan-tests` row for `--group` (one with no later `step-done` `build-tests-red` row for `--group` and no later code/remediation `step-done` row); otherwise fail with a non-zero refusal exit (such as `CommandError(EXIT.USAGE, ...)` / exit 2, never 0, 1, or 3) without mutating `status.jsonl`, `--log`, or git objects. Bare unit-test status files lacking those rows remain allowed.

#### [MODIFY] `.bkit/core/.bkit/cli.md`

- **Existence Check:** `.bkit/core/.bkit/cli.md` exists.
- Keep the `tests` `red` row's description synchronized with `red.summary` in `.bkit/core/engine/commands/workflow/tests.ts`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests.test.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/tests.test.ts` exists.
- Add unit coverage for refusing `tests red` after group code steps, during attempt 1 of `bkit-build-plan-tasks` once `build-tests-red` consumed `build-plan-tests` (including targeting another open group), and after holistic or failure remediation, while allowing reopened `build-plan-tests` calls; update the existing `changedTests` test (`tests.test.ts:4101-4171`) and `runStarted` takeover helpers (`tests.test.ts:4382-4507`) to record `build-plan-tests` rows before legitimate managed-run `red` calls.

#### [MODIFY] `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` exists.
- Add an integration test spawning the CLI over a temporary git repository to confirm that rewriting a planned test and invoking `bkit tests red` (including `--writer-log` `PASSES`) fails without changing `status.jsonl`, and `bkit steps finish --step=build-plan-tasks` still exits 11.

## Supersession Inventory

None.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Guard `bkit tests red` against code-step re-recording

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Refuse `bkit tests red` outside an open `build-plan-tests` step in workflow-managed runs
  - **READ:** `PLAN_TESTS_STEP` in `.bkit/core/engine/commands/workflow/steps.ts`: tests-step name written by `steps finish` before every legitimate orchestrator `tests red` call
  - **READ:** `lockBaselines` in `.bkit/core/engine/commands/workflow/tests.ts`: how `build-tests-red` rows advance per-task and taken-over planned-test locks
  - **READ:** `workflowRows` in `.bkit/core/engine/commands/workflow/tests.ts`: status-row reader for a workflow's `status.jsonl` entries
  - **READ:** `.bkit/core/workflows/bkit-build.md`: legitimate orchestrator `bkit tests red` call sites in Step 7 sub-step 6, `Pending takeovers`, and Step 9 sub-step 2 `VERIFY_LOOSENED`
  - **READ:** `docs/security.md`: CLI validation boundary for subagent shell invocations
  - **READ:** `docs/testing.md`: unit and CLI subprocess integration tier rules
  - **UPDATE:** `CODE_STEPS` in `.bkit/core/engine/commands/workflow/tests.ts`: cover build code and remediation steps when checking active-run status rows
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: refuse `bkit tests red` with a non-zero exit code (not 0, 1, or 3) and zero writes to `status.jsonl`, `--log`, or git objects whenever the active run is workflow-managed (`workflow-started`, `build-plan-tests`, or any code/remediation step row present) and `--group` has no unconsumed `step-done` `build-plan-tests` row, while allowing unconsumed `build-plan-tests` runs and bare unit-test fixtures
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: keep the `tests` `red` table row aligned with `red.summary` in `tests.ts` if `red.summary` changes
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: add unit tests for the new guard and record `build-plan-tests` rows before managed-run `red` calls in `red keeps a test standing whose lines match a code step's recorded change` and the `runStarted` takeover suite
  - **UPDATE:** `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`: add an end-to-end subprocess integration test proving a code step cannot re-record a rewritten planned test via `bkit tests red` to bypass `steps finish` exit 11
  - **DONE WHEN:** `bkit tests red` exits non-zero (not 0, 1, or 3) without writing `--log`, git blobs, or a `status.jsonl` row whenever called in a workflow-managed run without an unconsumed `step-done` `build-plan-tests` row for `--group`, succeeds when preceded by an unconsumed `build-plan-tests` row for `--group` or in bare unit-test fixtures, and both `.bkit/core/engine/commands/workflow/tests.test.ts` and `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `refuses tests red after a group code step until a new build-plan-tests row reopens the group` fails on `tests red` succeeding and appending a `build-tests-red` row after `build-plan-tasks`
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row` fails on `tests red` succeeding during attempt 1 of `bkit-build-plan-tasks` without an unconsumed `build-plan-tests` row
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `refuses tests red after holistic or failure remediation without an open build-plan-tests row` fails on `tests red` succeeding after a holistic or failure remediation row
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish` fails on `tests red` overwriting the recorded planned-test baseline so `steps finish` accepts the tampered test

<!-- bkit:task 1 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Code step bypasses `requireOpenPlanTestsStep` by appending an uncommitted `build-plan-tests` row with `bkit steps done --commit=none` and re-recording a tampered planned test via `bkit tests red`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:933` · **Round:** 1
  - **DONE WHEN:** `requireOpenPlanTestsStep` in `.bkit/core/engine/commands/workflow/tests.ts` ignores `build-plan-tests` `step-done` rows carrying `uncommitted: true` (`r.uncommitted !== true`), so running `bkit steps done --workflow=build --step=build-plan-tests --group={GROUP} --commit=none` (which skips `steps finish`'s `sourceTouched` and `touchedTests` checks at `steps.ts:1799` and sets `uncommitted: true` at `steps.ts:845`) cannot reopen `bkit tests red` to overwrite a planned-test lock baseline and clear `steps finish` exit 11, while committed `bkit steps finish --step=build-plan-tests` calls and unit-test fixtures without `uncommitted: true` continue to succeed. Cross-ref: `docs/security.md` § Trust boundaries, § Input validation, and § Untrusted Content & Prompt Injection; `.agents/rules.md` § Project Goals (Checks over instructions).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row` fails on `bkit steps done --workflow=build --step=build-plan-tests --group=2 --commit=none` writing an `uncommitted: true` row that `bkit tests red` accepts as open, letting a rewritten planned test overwrite the baseline so `bkit steps finish --step=build-plan-tasks` exits 0 instead of 11
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `refuses tests red when the only open build-plan-tests row is uncommitted` fails on `tests red` returning exit 0 and appending `build-tests-red` when the active `build-plan-tests` row carries `uncommitted: true`

<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->

- [x] **TASK 3:** `bkit tests red` succeeds after `workflow-failed` or `workflow-done` closes a run with an unconsumed `build-plan-tests` row, mutating a closed run and injecting a live lock baseline
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:932` · **Round:** 1
  - **DONE WHEN:** `requireOpenPlanTestsStep` in `.bkit/core/engine/commands/workflow/tests.ts` closes `open` (`open = false`) whenever it encounters a `workflow-failed` or `workflow-done` row in `activeRows` (e.g. after `bkit tests red` exits 4 and Failure Path records `workflow-failed`), so invoking `bkit tests red` after a run has ended exits 2 without creating `--log`, storing git blobs, or appending an orphaned `build-tests-red` row that `lockBaselines` reads in later runs. Cross-ref: `.bkit/core/.bkit/cli.md` § `tests` (`red` exit 2: "no unconsumed build-plan-tests row for the group in an active run"); `.bkit/core/engine/ledgers/status.ts` (`workflow-done` / `workflow-failed` terminate the active run); `docs/security.md` § Input validation.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row` fails on `tests red` returning exit 0 and appending a `build-tests-red` row past `workflow-failed` or `workflow-done`

<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->

- [x] **TASK 4:** Closed runs (`workflow-done` / `workflow-failed`) and later non-code `step-done` rows leave an unconsumed `build-plan-tests` window open for `bkit tests red`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:931` · **Round:** 1
  - **DONE WHEN:** `requireOpenPlanTestsStep` in `.bkit/core/engine/commands/workflow/tests.ts` sets `open = false` on `workflow-done`, `workflow-failed`, and any `step-done` row other than a matching `build-plan-tests` row for `group`, so `bkit tests red` exits 2 without writing `--log` or `status.jsonl` once the run closes or progresses to any later step (such as `build-plan-verify`, `build-group-gate`, `build-run-tests`, `build-failure-diagnose`, or another group's `build-plan-tests`) instead of allowing a post-close or later-step `build-tests-red` row to poison `lockBaselines`. Cross-ref: `docs/security.md` § Trust boundaries, § Input validation; `.bkit/core/.bkit/cli.md` § `tests` (`red` exit 2).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window` fails on `tests red` exiting 0 and appending `build-tests-red` when `workflow-failed`, `workflow-done`, `build-plan-verify`, or another group's `build-plan-tests` follows group 1's `build-plan-tests` row

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** Git `merge=union` duplicate or out-of-order `build-plan-tests` and `workflow-started` rows in `status.jsonl` reopen a consumed tests step and bypass `requireOpenPlanTestsStep`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:915` · **Round:** 1
  - **DONE WHEN:** `requireOpenPlanTestsStep` in `.bkit/core/engine/commands/workflow/tests.ts` deduplicates rows and orders timestamped rows by `at` (preserving file order for synthetic rows that omit `at`) consistently with `fold` and `activeRunStart` before slicing the active run and checking whether `build-plan-tests` for `group` is unconsumed, so a `merge=union`-duplicated or older-timestamp `build-plan-tests` or `workflow-started` row appended at EOF cannot reopen `bkit tests red` (exits 2 with zero writes). Cross-ref: `docs/security.md` § Trust boundaries, § Input validation; `.bkit/core/engine/ledgers/status.ts` (`fold` union-merge contract).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order` fails on `requireOpenPlanTestsStep` scanning raw file order and exiting 0 when an earlier-timestamp duplicate `build-plan-tests` row sits at EOF after `build-tests-red` and `build-plan-tasks`

<!-- bkit:task 5 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Code step bypasses `requireOpenPlanTestsStep` and `steps finish` guards by committing a forged `build-plan-tests` row with default `bkit steps done --commit=auto` and re-recording a tampered planned test via `bkit tests red`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2240` · **Round:** 2
  - **DONE WHEN:** `stepsCommand.verbs.done.run` in `.bkit/core/engine/commands/workflow/steps.ts` refuses `workflow === "build" && step === PLAN_TESTS_STEP` with `CommandError(EXIT.USAGE, ...)` (exit 2) before calling `writeStepRow` or committing, so a code step cannot use `bkit steps done --workflow=build --step=build-plan-tests --group={GROUP} --message="..."` (whose default `--commit=auto` skips `steps finish`'s `sourceTouched` and `touchedTests` checks at `steps.ts:1799-1850` and writes a committed row without `uncommitted: true` at `steps.ts:845`) to reopen `bkit tests red` and clear `bkit steps finish --step=build-plan-tasks` exit 11; `requireOpenPlanTestsStep` keeps its `r.uncommitted === true` guard (`tests.ts:979`) for `bkit steps finish --step=build-plan-tests --commit=none`, and the Task 2 integration test in `planned-test-lock.integration.test.ts` exercises an uncommitted `steps finish --step=build-plan-tests --commit=none` row (or asserts `steps done` exit 2) accordingly. Cross-ref: `docs/security.md` § Trust boundaries and § Input validation; `.bkit/core/.bkit/cli.md` § `tests` (`red` exit 2); `.agents/rules.md` § Project Goals (Checks over instructions).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `blocks a code step from reopening tests red with a committed steps done build-plan-tests row` fails on `bkit steps done --workflow=build --step=build-plan-tests --file=... --group=2 --message=...` exiting 0 and committing a row without `uncommitted: true`, letting `bkit tests red` overwrite the planned-test baseline so `bkit steps finish --step=build-plan-tasks` exits 0 instead of 11
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `refuses steps done for build-plan-tests in the build workflow` fails on `steps done --workflow=build --step=build-plan-tests` exiting 0 and writing a `step-done` row instead of exiting 2 with nothing written or committed

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** Code step bypasses `requireOpenPlanTestsStep` by calling `bkit steps finish --step=build-plan-tests` on its own group before editing source files, reopening `bkit tests red` to overwrite a proven-red planned-test baseline
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1799` · **Round:** 2
  - **DONE WHEN:** `finish` in `.bkit/core/engine/commands/workflow/steps.ts` persists `extras.loosened = fields.Loosened` on `build-plan-verify` rows (matching `steps.ts:1597`) and refuses `workflow === "build" && step === PLAN_TESTS_STEP` with `CommandError(EXIT.USAGE, ...)` (writing no `status.jsonl` row and creating no commit) whenever the active workflow-managed run already has a `build-tests-red` row for `group`, every open task's `TEST FIRST` test in `group` already has a proven baseline in `lockBaselines` (or the latest `build-tests-red` row for `group` recorded `enforced: false`), and no subsequent `build-plan-verify` row for `group` in the active run records a `Loosened` value other than `"none"` (checking `row.loosened` or the verify artifact's `Loosened:` header); legitimate first runs, `WRITE_RESUMED` (`HANDOVER`), `WRITE_RETRIED` (unproven red gaps), exit-4 retries, `Pending takeovers`, newly added tasks in the group, Step 9 `VERIFY_LOOSENED` restores, and bare unit-test fixtures continue to succeed. Cross-ref: `docs/security.md` § Trust boundaries, § Input validation, and § Untrusted Content & Prompt Injection; `.bkit/core/workflows/bkit-build.md` Step 7 sub-steps 5–6 and Step 9 sub-step 2.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven` fails on `bkit steps finish --workflow=build --step=build-plan-tests --group=2 ...` exiting 0 before source edits and reopening `bkit tests red` to overwrite the recorded planned-test baseline as `red` so `bkit steps finish --step=build-plan-tasks` exits 0 instead of 11
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore` fails on `steps finish --step=build-plan-tests` exiting 0 and committing a new `build-plan-tests` row after an active run's `build-tests-red` proved the group's planned tests with no subsequent `build-plan-verify` `Loosened` restore (while still allowing retries after an unproven red gap or a `build-plan-verify` `Loosened` header)

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** `statusRowIdentity` omits `group`, `status`, and `uncommitted` from `step-done` keys, causing same-second uncommitted rows to drop legitimate committed `build-plan-tests` rows and distinct group/status rows to fail open or closed
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:916` · **Round:** 2
  - **DONE WHEN:** `statusRowIdentity` in `.bkit/core/engine/commands/workflow/tests.ts` includes `group`, `status`, and `uncommitted` in its `step-done` deduplication key so verbatim `merge=union` duplicate lines still collapse while (1) a committed `build-plan-tests` row written in the same 1-second `statusTimestamp()` window and on the same `parentSha` after an `uncommitted: true` row is not silently dropped (preventing a false exit-2 refusal on legitimate `bkit tests red`), and (2) a same-second, same-`parentSha` `build-plan-tests` row for another group or with `status: "FAILED"` is not dropped (preventing group 1's window from staying falsely open and group 2's from staying falsely closed). Cross-ref: `.bkit/core/engine/ledgers/status.ts` (`statusTimestamp` 1-second precision and `fold` union-merge contract); `.bkit/core/.bkit/cli.md` § `tests` (`red` exit 2); `docs/security.md` § Input validation.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second` fails on `tests red` exiting 2 when a same-second committed `build-plan-tests` row follows an `uncommitted: true` row with the same `parentSha`, and exiting 0 for group 1 when a same-second `build-plan-tests` row for group 2 or with `status: "FAILED"` follows it

<!-- bkit:task 8 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Planned tests the build took over

<!-- bkit:task 9 start -->

- [x] **TASK 9:** Take over `blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row` from TASK 2
  - **DEPENDS ON:** 8
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row` fails until TASK 8's code exists: build-plan-tasks in group 3 changed the recorded planned test from TASK 2 at blob cf0aebef3791406969cb7d7f6eac21ab23aeac4b

<!-- bkit:task 9 end -->

<!-- bkit:group 4 end -->
