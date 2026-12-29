# Build: a rebuilt issue skips its coding; old task logs count as done Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

A second `/bkit-build` run on an issue reads the first run's step files as its own: `loggedDone()` (`.bkit/core/engine/commands/workflow/context.ts:1078`), `bkit tasks open` (`tasks.ts:800`) and `groupHandoverClosed()` (`open-decision.ts:1012`) take every `DONE — TASK {n}` line from every `build-plan-tasks-*-log.md` in the log folder, so a re-planned issue that reuses task numbers looks done before any code exists. Seen on #985 run 2 (2026-12-20): `bkit context brief --next` printed `group: null`. This plan is the owner-approved change-shape issue #1286 (fix A, "yes rewrite 1286 with fix A, next:build") converted to task blocks: `bkit workflows start` moves the earlier build run's top-level `build-*` files into `build-run-{n}/` when a new build run opens.

**Related Issues:**

- #1286 — Build: a rebuilt issue skips its coding; old task logs count as done (open) — https://github.com/cbartens/bkit/issues/1286
- #985 — Install: settings merge cannot take back a permission bkit shipped (where it was found)
- #1283 — Feature: Close host parity gaps and gate them pre-release (each re-opened issue rebuilt under it would hit this)

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When an issue gets a second `/bkit-build` run, the engine sets the first run's step files aside in `build-run-{n}/` before the new run starts, so the new run sees only its own files and `bkit context brief --next` returns the plan's first group with an unticked task.

### Success Criteria

- A new build run on an issue with an earlier build run starts with no top-level `build-*` file, and `bkit context brief --next` returns the plan's first group with an unticked task.
- The earlier run's files sit unchanged under `build-run-{n}/`, with `{n}` the earlier run's number.
- A resumed build run (latest build run `IN_PROGRESS`) moves nothing.
- `workflows start` reports each move in one log line naming the folder and the file count.
- Close-comment artifact links (`artifactLinks`) list only the current run's top-level files, not files under `build-run-*/`.

### Process Sketch

- **WHEN** `bkit workflows start --workflow=build` opens a new run and an earlier build run exists in `status.jsonl` **→ THEN** every top-level `build-*` file beside `status.jsonl` moves into `build-run-{n}/`, one log line names the folder and the file count, and the `workflow-started` row is appended.
- **WHEN** `bkit workflows start --workflow=build` finds the latest build run `IN_PROGRESS` (a resume) **→ THEN** nothing moves and no new row is written.
- **IF** `build-run-{n}/` already holds a file with the same name as one to move **→ THEN** the start fails with a usage error naming the file, nothing moves and no `workflow-started` row is written.
- **WHEN** `workflows close` builds the close comment **→ THEN** `artifactLinks` links only files directly in `logs/{FID}/`, never files under `build-run-*/`.

### Concrete Example

**Setup:** Issue #985 has a closed build run 1 whose log folder holds 62 top-level `build-*` files (among them `build-plan-tasks-1-log.md` with `DONE — TASK 1` lines), plus `plan-*` files and `status.jsonl`. The issue is re-planned with the same task numbers and rebuilt.

**Steps:**

1. Owner runs `/bkit-build #985` → Step 2 sub-step 3 calls `bkit workflows start --workflow=build`; the engine moves the 62 files into `build-run-1/`, logs `build-run-1/ ← 62 files`, and appends the `workflow-started` row for run 2.
2. Step 2 sub-step 4 writes `build-input-2.md` at the top level → it is the only top-level `build-*` file.
3. `bkit context brief --next` runs → it returns group 1 with unticked tasks.

**Outcome:** Run 2 starts with no top-level `build-*` file except its own; run 1's files are unchanged under `build-run-1/`; plan files and `status.jsonl` stay where they were.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| First build run on the issue (no earlier `workflow-started` row for build) | Nothing moves |
| Resume of an `IN_PROGRESS` build run | Nothing moves |
| Third run, `build-run-1/` already present | Run 2's files go to `build-run-2/`; `build-run-1/` is untouched |
| `build-run-{n}/` already holds a file with the same name | Start fails with a usage error naming the file; nothing moves |
| Non-build files in the folder (`plan-*`, `design-*`, `debug-*`, `ship-*`, `status.jsonl`, `related-*`) | Left at the top level |
| Earlier build run that closed held and never shipped | Its files move like any other; the new run replaces it |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A new build run moves the earlier run's top-level `build-*` files into `build-run-1/` and leaves `plan-*` and `status.jsonl` in place | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 1 |
| A resumed build run moves nothing | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 1 |
| A third run moves run 2's files into `build-run-2/` and leaves `build-run-1/` unchanged | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 1 |
| A name clash inside `build-run-{n}/` fails the start and moves nothing | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 1 |
| After the move, `bkit context brief --next` returns group 1 for a plan whose task numbers match the earlier run's `DONE` lines | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 1 |
| `artifactLinks` leaves out files under `build-run-*/` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- New folder name `build-run-{n}/` inside `docs/plans/{YYYYMM}/logs/{FID}/`, where `{n}` is the number of the build run that wrote the files. No existing file moves until a new build run starts on that issue.
- No other name, route, table or contract changes.

**Sensitive-file changes:** None

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption (checked, holds, one wording correction):** at `workflows start` for a new build run, no top-level `build-*` file belongs to the new run → if wrong, the move would take the new run's own files. Checked in `.bkit/core/workflows/bkit-build.md`: `workflows start` runs in build Step 2 sub-step 3 (`:533`), not Step 1, and `workflows input` writes `build-input-{RUN}.md` in sub-step 4 (`:549`), so at `workflows start` no top-level `build-*` file belongs to the new run. The issue's "Step 1" wording is corrected to "Step 2" in Task 3.
- **Assumption (checked, holds):** no reader outside `artifactLinks` lists `logs/{FID}/` recursively → if wrong, that reader would also pick up `build-run-*/` files. Checked: the only recursive listing that would pick up `build-run-*/` files is `artifactLinks` (`.bkit/core/engine/commands/workflow/workflows.ts:1778`). `loggedOnDev` (`fids.ts:252`) and `canonicalDocs` (`branches.ts:3085`) match with anchored regexes; `workflows.ts:2221` is a case-fold path check; `tools/grammar-density.ts` lists only `.bkit/core/prompts` and `.bkit/core/workflows`.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest fix (taken):** the move at a new run's start, plus the artifact-link filter. It leaves the three readers unchanged; it gives up reading the earlier run's files at the top level, which no step does. Chosen by the owner on 2026-12-20 ("yes rewrite 1286 with fix A, next:build"). Decision order: Quality code out (a re-planned issue gets its code written), then Engine over agents (one engine move, no agent step).
- **Option B (rejected by the owner):** teach each of the three readers (`loggedDone`, `bkit tasks open`, `groupHandoverClosed`) to skip earlier runs. Three changes instead of one, and it leaves the step-file name collisions (`build-brief-1-1.md` and the rest).
- **Hand move (what the #985 worker did):** moving run 1's files into `build-run-1/` by hand (`dd0261c75`). Rejected: it is a hand repair, and `Runs finish unattended` counts hand repairs as defects.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Moving step files of other workflows (`plan`, `debug`, `design`, `ship`) | `Exempt`: none has shown this bug | A follow-up issue if one does |
| A migration for existing log folders | `Exempt`: a folder is moved only when its issue gets a new build run | None; `bkit migrations` rule: engine code reads only the current shape |

## Suggested Scope Expansion

None

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. The move renames files inside the run's own log folder under a fixed name pattern (`build-*` files, `build-run-{n}` with `{n}` an integer from the folded `status.jsonl`); no path comes from user input.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** the packages are declared, and the manifest and lockfile are in sync. No new dependency.
- [ ] **Dependency Versions:** outdated dependencies and the toolchain and stack CLI versions are checked. No dependency change.
- [ ] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [ ] **User Context:** access to the files is confirmed, and missing user information is listed in `Open Questions & Assumptions`.
- [ ] **Project Context:** the relevant `docs/knowledge.jsonl` and `docs/decisions.jsonl` rows are read.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index, and the plan's strategy matches `docs/testing.md`. Each source is in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None

### Conditional

- [ ] **Observability:** the start log line follows `docs/observability.md` (one `ctx.log` line, as the other start messages).
- [ ] **Deployments & Setup:** no release, CI or setup change.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | no — the change adds no component, package or placement; it changes one engine verb's behaviour | `docs/architecture.md` § File placement (headings read) | covered | None |
| technology | `docs/technology.md` | no — no framework, library or convention change | `docs/technology.md` (headings read: Stack, Conventions) | covered | None |
| security | `docs/security.md` | no — no new route, secret, input or trust boundary; the move stays in the run's own log folder | `docs/security.md` § Trust boundaries, § Input validation (headings read) | covered | None |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Which tier does a behaviour need?, § Test first | covered | Cross-file behaviour of a real CLI start needs Integration tier; the pure link filter needs Unit tier |
| workflow contract | `.bkit/workflows.md` (source `.bkit/core/.bkit/workflows.md`) | yes | `.bkit/core/.bkit/workflows.md` § Status log (`workflow-started` row, build Step 2 row) | covered | Task 3 updates it |

## Data Schema Integration

None — no database. `status.jsonl` rows keep their shape; the `workflow-started` row is unchanged.

### Data Schema Usage

None

### Data Schema Changes

None

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Move an earlier build run's step files aside at a new run's start | `.bkit/core/engine/commands/workflow/workflows.ts` | `grep -n 'renameSync\|archive\|runNumber' workflows.ts`; `grep -rln 'build-run-' .bkit/core/engine`; read `previousRunWarning` and `runRowsOf`; `docs/capabilities.md` | `start` verb in `workflows.ts` — already counts runs (`fold`, `lastRun`, `runNumber`), knows `resumed` and appends the `workflow-started` row, missing the move; the canonical-doc archiving at `workflows.ts:2612` moves one plan file, not a run's files | EXTEND | Add the move to the `start` verb before the row is appended |
| Leave archived runs out of the close comment's links | `.bkit/core/engine/commands/workflow/workflows.ts` | `grep -n 'artifactLinks' workflows.ts` (call sites at `:2093`, `:3751`); `git grep -n 'ls-tree' .bkit/core/engine` | `artifactLinks` — lists `logs/{FID}/` recursively and filters by the workflow prefix, missing a depth filter | EXTEND | Keep only files directly in `logs/{FID}/` |
| Tests for the move and the filter | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` and `.bkit/core/engine/commands/workflow/workflows.test.ts` | `grep -n 'describe(' ` in both files; `grep -n 'artifactLinks' workflows.test.ts` | Both files exist, hold `workflows start` and close-comment suites, missing the new cases | EXTEND | Add a `workflows start` describe to the integration file and an `artifactLinks` describe to the unit file |
| Document the move in the workflow contract | `.bkit/core/.bkit/workflows.md` | `grep -n 'workflows start\|log folder\|build-run-' .bkit/core/.bkit/workflows.md` | The `workflow-started` row and the build Step 2 row describe `workflows start`; none mentions an earlier run's files | EXTEND | Add the move to those rows and name `build-run-{n}/` in the log-folder description |

## Architecture & Component Changes

**Ledger rows:** None

### Database Migrations

None

### Engine (`.bkit/core/engine/commands/workflow`)

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** the file exists; the `start` verb's `run` handler, `previousRunWarning`, `runRowsOf` and `artifactLinks` were read.
- `start` verb: for `workflow === "build"`, not `resumed`, and an earlier build run in the folded `status.jsonl` (count `n`), move every top-level file named `build-*` beside `status.jsonl` (files only, not the `build-run-*` folders) into `build-run-{n}/`, before the `workflow-started` row is appended. Check every target first; a name clash in `build-run-{n}/` throws a `CommandError(EXIT.USAGE, ...)` naming the file, with nothing moved. Log one line with the folder and the file count.
- `artifactLinks`: keep only files whose directory is `docs/plans/{month}/logs/{fid}`, so nothing under `build-run-*/` is linked.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`

- **Existence Check:** the file exists.
- A new `workflows start` describe with the five integration cases of Task 1.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.test.ts`

- **Existence Check:** the file exists.
- A new `artifactLinks` describe with the case of Task 2.

### Workflow contract

#### [MODIFY] `.bkit/core/.bkit/workflows.md`

- **Existence Check:** the file exists.
- Names the move in the `workflow-started` row and the build Step 2 row, and `build-run-{n}/` in the log-folder description.

### Cron Jobs & Scheduled Tasks

None

## Supersession Inventory

None

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | A new build run moves an earlier run's `build-*` files into `build-run-{n}/`; the log folder holds `build-run-{n}/` (Task 3) |
| `docs/testing.md` | None — the new tests follow the existing patterns |
| `docs/knowledge.jsonl` | None |
| `docs/decisions.jsonl` | None |

## Rollback Strategy

Code-only — `git revert` sufficient. Folders already moved to `build-run-{n}/` stay valid: no reader looks at them.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Move a closed build run's step files aside when a new run starts

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Move the earlier build run's top-level `build-*` files into `build-run-{n}/` at a new run's start
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, § Test first
  - **READ:** `previousRunWarning` in `.bkit/core/engine/commands/workflow/workflows.ts`: how runs are counted from `status.jsonl`
  - **READ:** `runRowsOf` in `.bkit/core/engine/commands/workflow/workflows.ts`: how a run's rows are split
  - **UPDATE:** `start` in `.bkit/core/engine/commands/workflow/workflows.ts`: the `start` verb; for `workflow === "build"` and not `resumed`, when an earlier build run exists, move every top-level `build-*` file beside `status.jsonl` into `build-run-{n}/` before appending the `workflow-started` row; refuse the whole move on a name clash; log one line with the folder and file count
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: the five cases below, in a new `workflows start` describe
  - **DONE WHEN:** the five integration cases pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start > a new build run moves the earlier run's build files into build-run-1` fails on `build-plan-tasks-1-log.md` still at the top level
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start > a resumed build run moves nothing` fails on `build-run-1/` missing after the setup start of run 2, the step before the resume: a stub that moves nothing never fills it
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start > a third run moves run 2's files into build-run-2` fails on `build-run-2/` missing
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start > a name clash in build-run-n fails the start and moves nothing` fails on the start succeeding
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start > context brief --next returns group 1 after the move` fails on "group: null"

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Leave archived runs out of the close comment's artifact links
  - **UPDATE:** `artifactLinks` in `.bkit/core/engine/commands/workflow/workflows.ts`: keep only files directly in `logs/{FID}/`, so nothing under `build-run-*/` is linked
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: the case below, in a new `artifactLinks` describe
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the case passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `artifactLinks > leaves out files under build-run-*/` fails on a "build-run-1/build-summary.md" link being returned

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Describe the move in the workflow contract, then mirror and rebuild
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `workflow-started` row and the build Step 2 row say a new build run's `workflows start` moves an earlier run's `build-*` files into `build-run-{n}/` (it runs in Step 2 sub-step 3, not Step 1); the log-folder description names `build-run-{n}/`
  - **UPDATE:** `dist/commands/workflow/workflows.js`: `pnpm build` regenerates it from `workflows.ts`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders `.bkit/workflows.md` with the new text and `bkit check` exits 0
  - **TEST FIRST:** n/a — docs and rebuild only, no behaviour change

<!-- bkit:task 3 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** the move's one log line is printed as `docs/observability.md` describes.
- [ ] **Update documentation:** `.bkit/core/.bkit/workflows.md` is rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script and `bkit check` pass.
- [ ] **Test Synchronization:** no existing E2E test changes; existing `workflows start` suites in `workflows.test.ts` still pass.
- [ ] **Build Configuration:** `pnpm build && git add dist/` after the engine edit (`.agents/rules.md` § Engine builds).
- [ ] **Integration (`.bkit/core/engine/commands/workflow/workflows.integration.test.ts`):** the five `workflows start` cases, each on a scratch repo from `repo()`.
- [ ] **Unit (`.bkit/core/engine/commands/workflow/workflows.test.ts`):** the `artifactLinks` case.
- [ ] **Run all tests:** the local unit and integration suites pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** On a scratch consumer with a closed build run, run `node dist/cli.js workflows start --workflow=build ...` and check the earlier run's `build-*` files sit under `build-run-1/` and the log line names the folder and count.
