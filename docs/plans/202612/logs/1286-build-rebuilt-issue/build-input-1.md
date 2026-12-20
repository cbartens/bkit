## Session Prompt — this run's, newer than everything below

/bkit-build #1286 publish=false

A build slot is free (#688 landed), so this is Build #1286: "Build: a rebuilt issue skips its coding; old task logs count as done", https://github.com/cbartens/bkit/issues/1286.

There's no plan file. The issue body is a change-shape issue the owner approved ("yes rewrite 1286 with fix A, next:build"): one group, 3 tasks, 6 tests. Step 4 converts it.
- Check the two assumptions in its Open Questions section first.
- Its TEST FIRST names use " > " as the suite separator, which is the only one the engine matches (tests.ts:1536).

Rules:
- Follow tmp/manage-1094/worker-rules.md v15.
- Merge dev into the new worktree before your first step.
- Tracker calls use `env -u GH_TOKEN -u BKIT_GH_TOKEN`; the GitHub MCP is still 401.
- Never run `bkit decisions apply --by=owner`; send me the ready command instead.
- Restore the earlier plan run's plan-related-issues.md log (issue 910) from dev as your last commit before the close.
- Load is high (about 17), so test steps wait on load as usual.
- Send me `Build 1286:` at every question, stop or phase end.

## Issue description — oldest

### Narrative

A second `/bkit-build` run on an issue reads the first run's step files as its own. `loggedDone()` in `.bkit/core/engine/commands/workflow/context.ts:1078` takes every `DONE — TASK {n}` line from every `build-plan-tasks-*-log.md` in the issue's log folder. `bkit tasks open` (`.bkit/core/engine/commands/workflow/tasks.ts:800`) and `groupHandoverClosed()` (`.bkit/core/engine/commands/workflow/open-decision.ts:1012`) read `build-plan-tasks-{group}-log.md` the same way. A re-planned issue reuses task numbers, so the new tasks look done before any code exists, and the new run's step files (`build-brief-1-1.md`, `build-tests-red-1-1.md` and the rest) share names with the old run's.

Seen on #985 — Install: settings merge cannot take back a permission bkit shipped, run 2 on 2026-12-20: `bkit context brief --next` printed `group: null` with all five new tasks unticked, so the workflow as written would have skipped to Step 10 with no code written. The worker unblocked it by hand by moving run 1's 62 step files into `build-run-1/` (`dd0261c75` on `feat/985-install-settings-merge`).

Fix, chosen by the owner on 2026-12-20 ("yes rewrite 1286 with fix A, next:build"): when `bkit workflows start` opens a new build run (not a resume) and an earlier build run exists in `status.jsonl`, the engine moves every top-level `build-*` file in the log folder into `build-run-{n}/`, where `{n}` is the number of the run that wrote them. Step 1 calls `workflows start` before Step 2 writes `build-input-{RUN}.md`, so at that point every top-level `build-*` file belongs to an earlier run. One move fixes all three readers and the file-name collisions, with no reader changed.

### Success Criteria

- A new build run on an issue with an earlier build run starts with no top-level `build-*` file, and `bkit context brief --next` returns the plan's first group with an unticked task.
- The earlier run's files sit unchanged under `build-run-{n}/`, with `{n}` the earlier run's number.
- A resumed build run (latest build run `IN_PROGRESS`) moves nothing.
- `workflows start` reports each move in one log line naming the folder and the file count.
- Close-comment artifact links (`artifactLinks`) list only the current run's top-level files, not files under `build-run-*/`.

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

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| A new build run moves the earlier run's top-level `build-*` files into `build-run-1/` and leaves `plan-*` and `status.jsonl` in place | integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` |
| A resumed build run moves nothing | integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` |
| A third run moves run 2's files into `build-run-2/` and leaves `build-run-1/` unchanged | integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` |
| A name clash inside `build-run-{n}/` fails the start and moves nothing | integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` |
| After the move, `bkit context brief --next` returns group 1 for a plan whose task numbers match the earlier run's `DONE` lines | integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` |
| `artifactLinks` leaves out files under `build-run-*/` | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` |

### Tasks

### TASK GROUP 1: Move a closed build run's step files aside when a new run starts

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Move the earlier build run's top-level `build-*` files into `build-run-{n}/` at a new run's start
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, § Test first
  - **READ:** `previousRunWarning` and `runRowsOf` in `.bkit/core/engine/commands/workflow/workflows.ts`: how runs are counted from `status.jsonl`
  - **UPDATE:** `start` verb in `.bkit/core/engine/commands/workflow/workflows.ts`: for `workflow === "build"` and not `resumed`, when an earlier build run exists, move every top-level `build-*` file beside `status.jsonl` into `build-run-{n}/` before appending the `workflow-started` row; refuse the whole move on a name clash; log one line with the folder and file count
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: the five cases below
  - **DONE WHEN:** the five integration cases pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start > a new build run moves the earlier run's build files into build-run-1` fails on `build-plan-tasks-1-log.md` still at the top level
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start > a resumed build run moves nothing` fails if any file moves
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start > a third run moves run 2's files into build-run-2` fails on `build-run-2/` missing
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start > a name clash in build-run-n fails the start and moves nothing` fails on the start succeeding
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start > context brief --next returns group 1 after the move` fails on `group: null`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Leave archived runs out of the close comment's artifact links
  - **UPDATE:** `artifactLinks` in `.bkit/core/engine/commands/workflow/workflows.ts`: keep only files directly in `logs/{FID}/`, so nothing under `build-run-*/` is linked
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: the case below
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the case passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `artifactLinks > leaves out files under build-run-*/` fails on a `build-run-1/build-summary.md` link

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Describe the move in the workflow contract, then mirror and rebuild
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the build Step 1 row says a new run moves an earlier run's `build-*` files into `build-run-{n}/`; the log-folder description names `build-run-{n}/`
  - **UPDATE:** `dist/`: `pnpm build`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders `.bkit/workflows.md` with the new text and `bkit check` exits 0
  - **TEST EXCEPTION:** n/a — docs and rebuild only

<!-- bkit:task 3 end -->

### Open Questions & Assumptions

- **Assumption:** at `workflows start` for a new build run, no top-level `build-*` file belongs to the new run, because Step 2 writes `build-input-{RUN}.md` after Step 1. Check this first in `.bkit/core/workflows/bkit-build.md`.
- **Assumption:** no reader outside `artifactLinks` lists `logs/{FID}/` recursively. Check `git grep -n "ls-tree" .bkit/core/engine` before building.

### Breaking Changes & Naming

- New folder name `build-run-{n}/` inside `docs/plans/{YYYYMM}/logs/{FID}/`. No existing file moves until a new build run starts on that issue.

### Out of Scope

- Moving step files of other workflows (`plan`, `debug`, `design`, `ship`); none has shown this bug.
- A migration for existing log folders: a folder is moved only when its issue gets a new build run.

### Smallest fix

The move at a new run's start, plus the artifact-link filter. It leaves the three readers unchanged; it gives up reading the earlier run's files at the top level, which no step does.

### How it was found

Seen on a real run: #985 run 2, worker under #1094 — Manage: v6.4 milestone, 2026-12-20.

### References

- `docs/failures.jsonl` key `build-logged-done-tasks-not-scoped-to-run`
- #1283 — Feature: Close host parity gaps and gate them pre-release: each re-opened issue rebuilt under it would hit this.

## Issue comment — posted 2026-12-19T23:32:54.000Z

**Rewritten as a build-ready change (owner, 2026-12-20).** The owner's words, relayed by the #1094 manager: "yes rewrite 1286 with fix A, next:build".

Changes to the body:
- Shape: bug → change (Narrative, Success Criteria, Edge Cases, Derived Test Matrix, Tasks).
- Fix A chosen: when a new build run starts, `bkit workflows start` moves the earlier run's top-level `build-*` files into `build-run-{n}/`. Option B (teach each of the three readers to skip earlier runs) was not chosen: three changes instead of one, and it leaves the step-file name collisions.
- Tasks: 1 group, 3 tasks, 6 tests (5 integration, 1 unit).
- Label: `next:debug` → `next:build`.

### Dropped
- `Steps to reproduce`, `How often` and `Affected area`: folded into the Narrative and the test matrix.
- The `/bkit-debug [repro]` route: the cause is known from the #985 run, and the build's TEST FIRST step writes the failing tests.
