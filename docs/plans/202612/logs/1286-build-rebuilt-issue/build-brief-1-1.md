# Brief: group 1 — Move a closed build run's step files aside when a new run starts

Plan: Build: a rebuilt issue skips its coding; old task logs count as done Implementation Plan

## Why and what

### Context

A second `/bkit-build` run on an issue reads the first run's step files as its own: `loggedDone()` (`.bkit/core/engine/commands/workflow/context.ts:1078`), `bkit tasks open` (`tasks.ts:800`) and `groupHandoverClosed()` (`open-decision.ts:1012`) take every `DONE — TASK {n}` line from every `build-plan-tasks-*-log.md` in the log folder, so a re-planned issue that reuses task numbers looks done before any code exists. Seen on #985 run 2 (2026-12-20): `bkit context brief --next` printed `group: null`. This plan is the owner-approved change-shape issue #1286 (fix A, "yes rewrite 1286 with fix A, next:build") converted to task blocks: `bkit workflows start` moves the earlier build run's top-level `build-*` files into `build-run-{n}/` when a new build run opens.

**Related Issues:**

- #1286 — Build: a rebuilt issue skips its coding; old task logs count as done (open) — https://github.com/cbartens/bkit/issues/1286
- #985 — Install: settings merge cannot take back a permission bkit shipped (where it was found)
- #1283 — Feature: Close host parity gaps and gate them pre-release (each re-opened issue rebuilt under it would hit this)

---

### Narrative

When an issue gets a second `/bkit-build` run, the engine sets the first run's step files aside in `build-run-{n}/` before the new run starts, so the new run sees only its own files and `bkit context brief --next` returns the plan's first group with an unticked task.

### Success Criteria

- A new build run on an issue with an earlier build run starts with no top-level `build-*` file, and `bkit context brief --next` returns the plan's first group with an unticked task.
- The earlier run's files sit unchanged under `build-run-{n}/`, with `{n}` the earlier run's number.
- A resumed build run (latest build run `IN_PROGRESS`) moves nothing.
- `workflows start` reports each move in one log line naming the folder and the file count.
- Close-comment artifact links (`artifactLinks`) list only the current run's top-level files, not files under `build-run-*/`.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Moving step files of other workflows (`plan`, `debug`, `design`, `ship`) | `Exempt`: none has shown this bug | A follow-up issue if one does |
| A migration for existing log folders | `Exempt`: a folder is moved only when its issue gets a new build run | None; `bkit migrations` rule: engine code reads only the current shape |

### Sensitive-file changes

**Sensitive-file changes:** None

## Where it fits

- Group 1: Move a closed build run's step files aside when a new run starts — this group
  - TASK 1: Move the earlier build run's top-level `build-*` files into `build-run-{n}/` at a new run's start — open
  - TASK 2: Leave archived runs out of the close comment's artifact links — open
  - TASK 3: Describe the move in the workflow contract, then mirror and rebuild — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Move the earlier build run's top-level `build-*` files into `build-run-{n}/` at a new run's start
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

- [ ] **TASK 2:** Leave archived runs out of the close comment's artifact links
  - **UPDATE:** `artifactLinks` in `.bkit/core/engine/commands/workflow/workflows.ts`: keep only files directly in `logs/{FID}/`, so nothing under `build-run-*/` is linked
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: the case below, in a new `artifactLinks` describe
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the case passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `artifactLinks > leaves out files under build-run-*/` fails on a "build-run-1/build-summary.md" link being returned

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Describe the move in the workflow contract, then mirror and rebuild
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `workflow-started` row and the build Step 2 row say a new build run's `workflows start` moves an earlier run's `build-*` files into `build-run-{n}/` (it runs in Step 2 sub-step 3, not Step 1); the log-folder description names `build-run-{n}/`
  - **UPDATE:** `dist/commands/workflow/workflows.js`: `pnpm build` regenerates it from `workflows.ts`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders `.bkit/workflows.md` with the new text and `bkit check` exits 0
  - **TEST FIRST:** n/a — docs and rebuild only, no behaviour change

<!-- bkit:task 3 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Move an earlier build run's step files aside at a new run's start | `.bkit/core/engine/commands/workflow/workflows.ts` | `grep -n 'renameSync\|archive\|runNumber' workflows.ts`; `grep -rln 'build-run-' .bkit/core/engine`; read `previousRunWarning` and `runRowsOf`; `docs/capabilities.md` | `start` verb in `workflows.ts` — already counts runs (`fold`, `lastRun`, `runNumber`), knows `resumed` and appends the `workflow-started` row, missing the move; the canonical-doc archiving at `workflows.ts:2612` moves one plan file, not a run's files | EXTEND | Add the move to the `start` verb before the row is appended |
| Leave archived runs out of the close comment's links | `.bkit/core/engine/commands/workflow/workflows.ts` | `grep -n 'artifactLinks' workflows.ts` (call sites at `:2093`, `:3751`); `git grep -n 'ls-tree' .bkit/core/engine` | `artifactLinks` — lists `logs/{FID}/` recursively and filters by the workflow prefix, missing a depth filter | EXTEND | Keep only files directly in `logs/{FID}/` |
| Tests for the move and the filter | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` and `.bkit/core/engine/commands/workflow/workflows.test.ts` | `grep -n 'describe(' ` in both files; `grep -n 'artifactLinks' workflows.test.ts` | Both files exist, hold `workflows start` and close-comment suites, missing the new cases | EXTEND | Add a `workflows start` describe to the integration file and an `artifactLinks` describe to the unit file |
| Document the move in the workflow contract | `.bkit/core/.bkit/workflows.md` | `grep -n 'workflows start\|log folder\|build-run-' .bkit/core/.bkit/workflows.md` | The `workflow-started` row and the build Step 2 row describe `workflows start`; none mentions an earlier run's files | EXTEND | Add the move to those rows and name `build-run-{n}/` in the log-folder description |

### Architecture entries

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

#### [MODIFY] `.bkit/core/.bkit/workflows.md`

- **Existence Check:** the file exists.
- Names the move in the `workflow-started` row and the build Step 2 row, and `build-run-{n}/` in the log-folder description.
