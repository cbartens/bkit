# Brief: group 3 — Challenge round 1 findings (tests)

Plan: Keep next:* labels across workflow closes and debuggable failures Implementation Plan

## Why and what

### Context & Goals

Make `next:*` the tracker queue filter for every issue waiting for a workflow, while `bkit:*` records its active or most recently run workflow. Extend the existing label engine, tracker adapters and workflow sources.

Fresh-run base: `5918893224da983dc4dfa222e0f6799d5342048f`. This plan uses the current source and accepted input; the test writer independently authors the named tests on that clean base before any implementation reuse. Existing passing behavior follows the workflow's evidence path. Run settings remain local: held close, `publish=false`, `skills=false`; no CI edits, publication, guard relaxation or test exceptions.

### Narrative

Today, workflow labels (`bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged`) and next-step labels (`next:design`, `next:plan`, `next:build`, `next:debug`, `next:ship`) are treated as mutually exclusive:

- When any workflow starts (Step 1), `bkit issues labels --phase=<phase>` strips every `next:*` label.
- When `/bkit-design`, `/bkit-plan`, `/bkit-build`, or `/bkit-debug` closes, only the board status / issue state moves to `In review` — no `next:*` label is added.
- `@bkit-utility-update-tracker` actively removes `next:*` whenever any `bkit:*` label is present.

This splits the tracker queue in two: issues that skipped planning carry `next:build`, while issues that finished `/bkit-plan` carry only `bkit:plan`. Filtering the tracker or project board by `next:build` misses planned issues, and `bkit:plan` alone does not distinguish a running plan from a completed plan waiting for build.

Separate the two label families into two orthogonal roles:

- **`bkit:*` labels** stay as the visual record of the active or most recently run workflow (and `bkit:merged` / `bkit:failed` / `bkit:auto`).
- **`next:*` labels** become the universal tracker/board queue filter for every issue waiting on a next workflow — whether or not it already carries a `bkit:*` workflow label.

Lifecycle rules:

1. Workflow start drops prior phase, every `next:*` and `bkit:failed`, preserving `bkit:auto` and unrelated labels.
2. Close retains phase and adds `next:plan` for design with 0–1 suggested plans (none for 2+); `next:build` for plan; `next:ship` for both build endings and PR-mode debug. Direct-dev debug has no next label. Ship sets `bkit:merged` and clears next labels.
3. Failure adds `bkit:failed`. `workflows fail` queues `next:debug` only for a `/bkit-debug` command target. Build Steps 7–14 code, test, gate, challenge, verify and CI failures supply that target; Steps 1–6, blockers, missing plans, lock, auth and argument failures do not. Ship supplies it for red PR checks, unregenerable red CI, exhausted merge attempts and red post-merge CI; missing token, lock and branch refusals do not. Design, plan, debug and auto failure paths add no next label. A failure before the run takes its lock or starts its phase keeps the `next:*` label the issue was waiting under (owner's exception, Decision Pause 2026-12-10).
4. Bare `/bkit-auto` keeps `bkit:*` routing precedence; next labels remain tracker filters.

### Success Criteria

- `bkit issues labels` supports setting or clearing a `next:*` label (`--next=<design|plan|build|debug|ship|none>`) without dropping the current `bkit:<phase>` label (refusing `--phase` combined with `--next`), while `--phase=<phase>` continues to drop every `next:*` label on workflow start and on `bkit:merged`.
- `bkit workflows fail` adds `next:debug` alongside `bkit:failed` ONLY when `--next-step` targets `/bkit-debug`; a non-debug failure of a run that took its lock leaves `next:*` absent, and a failure before the lock keeps the waiting `next:*` (owner's exception, Decision Pause 2026-12-10).
- Close Workflow and Failure Path in `bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, and `bkit-ship.md` apply the lifecycle rules above across all three trackers (GitHub, Linear, and Jira, including Linear's `save_issue_label` create-before-write contract).
- `.bkit/core/.agents/rules.md`, `.bkit/instructions.md` (synced via `pnpm instructions:sync`), `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/trackers.md`, `.bkit/core/prompts/bkit-utility-update-tracker.md`, and rendered mirrors (`bkit upgrade`) reflect the updated label rules consistently without changing bare `/bkit-auto` `bkit:*` precedence.
- Unit and integration tests cover label arithmetic, `workflows fail`, tracker writes (GitHub, Linear, Jira), shared wording sync, the workflow close and Failure Path text, and `@bkit-utility-update-tracker` behaviour.

### Out of Scope

- Changing bare `/bkit-auto` label precedence (keeps `bkit:*` over `next:*` per `984-workflow-label-wins-over-next-label` and [#984 — Auto: a bare bkit-auto picks its phase by the agent reading labels](https://github.com/cbartens/bkit/issues/984)).
- Changing `bkit-cloud.yml` CI auto-routing (`bkit:auto` opt-in gate).
- Backfilling `next:*` labels on already-open historical issues (handled later by running `@bkit-utility-update-tracker`).
- Updating [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080) and live GitHub label descriptions (manual post-ship follow-up).

## Where it fits

- Group 1: Orthogonal next:* transitions, workflow handoffs and synchronized documentation — done
  - TASK 1: Add `--next=<design|plan|build|debug|ship|none>` support to `bkit issues labels` and tracker writes — done
  - TASK 2: Add `next:debug` in `bkit workflows fail` strictly when `--next-step` targets `/bkit-debug` — done
  - TASK 3: Wire close next transitions and build Failure Path next step across the five phase workflows — done
  - TASK 4: Align rules, shared instructions, docs and tracker reconciliation with orthogonal next labels — done
  - TASK 5: Rebuild dist, refresh installed mirrors and verify bkit check — done
- Group 2: Verify the Jira label read with the corrected fixture — done
  - TASK 6: Correct the Jira fixture for the existing provider-write case — done
- Group 3: Challenge round 1 findings — this group
  - TASK 7: A build Failure Path that keeps the literal `--next-step="{NEXT_STEP}"` (any Steps 1-6 failure where the agent misses the drop) exits 6 before any write, and the Route sends exit 6 to STOP, so no `workflow-failed` row, no lock release, no `bkit:failed` label and no failure comment are written — open
  - TASK 8: When the engine cannot read labels (no `BKIT_LINEAR_API_KEY`, `gh` unavailable, a 403), every new close write `issues labels --write --next=<x>` prints `labels: null` because it passes no `--label` snapshot, the fallback is told to omit label writes, and the issue lands In review with no `next:plan|next:build|next:ship` queue label — open
  - TASK 9: A failure before the run starts its phase (build Step 1 open blocker at `.bkit/core/workflows/bkit-build.md:482`, ambiguous FID, a lock with no route, or any `/bkit-auto` Step 1 failure through `issues labels --write --failed=on`) now strips the issue's live queue label, so a planned `bkit:plan` + `next:build` issue becomes `bkit:plan` + `bkit:failed` with no `next:*` and drops out of every queue — open
  - TASK 10: A failed label read on any Failure Path or the ship close makes the MCP fallback overwrite the issue's labels with the Step 1 `--label` snapshot, re-adding a `bkit:auto` kill switch a human removed mid-run — open

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** A build Failure Path that keeps the literal `--next-step="{NEXT_STEP}"` (any Steps 1-6 failure where the agent misses the drop) exits 6 before any write, and the Route sends exit 6 to STOP, so no `workflow-failed` row, no lock release, no `bkit:failed` label and no failure comment are written
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:152` · **Round:** 1
  - **DONE WHEN:** The build Failure Path handles exit 6 the way `.bkit/core/workflows/bkit-ship.md:101` does (clear `NEXT_STEP`, run the `workflows fail` block again without `--next-step`, then route on that exit), so a refused `--next-step` never skips recording the failure, releasing the lock or writing the failed labels; decision row `911-ship-red-ci-next-step-flag` makes that retry part of the `--next-step` caller contract, and this diff makes build a new caller without it.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build Failure Path re-runs workflows fail without --next-step on exit 6` fails on `stepBody(workflow("build"), /Failure Path/)` having no line matching `/exit 6[^\n]*--next-step/` (today exit 6 falls to `Else → step 6`)

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** When the engine cannot read labels (no `BKIT_LINEAR_API_KEY`, `gh` unavailable, a 403), every new close write `issues labels --write --next=<x>` prints `labels: null` because it passes no `--label` snapshot, the fallback is told to omit label writes, and the issue lands In review with no `next:plan|next:build|next:ship` queue label
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-plan.md:506` · **Round:** 1
  - **DONE WHEN:** Each close `--next` write (`.bkit/core/workflows/bkit-design.md:602`, `.bkit/core/workflows/bkit-plan.md:506`, `.bkit/core/workflows/bkit-build.md:1391` and `:1520`, `.bkit/core/workflows/bkit-debug.md:923`) passes `{LABEL_FLAGS}` from a fresh `issues fetch` read (which has its own MCP read fallback), the way every phase start and the ship `--phase=merged` close already do, so a failed engine read still prints a full replacement set that the MCP fallback writes with the queue label; on a successful read the engine still uses the labels it read.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `close next-label writes carry a current label snapshot for the fallback` fails on any rendered github, linear or jira close line matching `issues labels --write --next=` in design, plan, build or debug that lacks `{LABEL_FLAGS}`

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** A failure before the run starts its phase (build Step 1 open blocker at `.bkit/core/workflows/bkit-build.md:482`, ambiguous FID, a lock with no route, or any `/bkit-auto` Step 1 failure through `issues labels --write --failed=on`) now strips the issue's live queue label, so a planned `bkit:plan` + `next:build` issue becomes `bkit:plan` + `bkit:failed` with no `next:*` and drops out of every queue
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:594` · **Round:** 1
  - **DONE WHEN:** Owner direction (Decision Pause Q1, `Fix now`, owner 2026-12-10; decision `1135-pre-lock-failure-keeps-next-label`): a failure before the run takes its lock or starts its phase keeps the `next:*` label the issue was waiting under and adds `bkit:failed` (`bkit:plan` + `next:build` → `bkit:plan` + `next:build` + `bkit:failed`). Concretely:
    - `bkit workflows fail` without `--token` and without a `/bkit-debug` `--next-step` leaves every `next:*` the issue carries; a `/bkit-debug` target still sets `next:debug` in place of other `next:*`; with `--token`, a non-debug failure still clears `next:*`.
    - `bkit issues labels --write --failed=on` (the `/bkit-auto` Step 1 failure route, `.bkit/core/workflows/bkit-auto.md:90`) leaves the `next:*` the issue carries.
    - `@bkit-utility-update-tracker`'s `bkit:failed` branch (`.bkit/core/prompts/bkit-utility-update-tracker.md:128`) keeps the `next:*` a failed issue carries instead of removing non-debug ones.
    - The shared failure-label wording (`.agents/rules.md` **Tracker failure label**, the `workflow-labels` clause, `.bkit/core/.bkit/workflows.md` § Tracker Integration) says a failure before the lock keeps the waiting `next:*`, synced with `pnpm instructions:sync`, mirrors regenerated.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail before the lock keeps the waiting next label` fails on `workflows fail --workflow=build --label=bkit:plan --label=next:build` with no `--token` and no `--next-step` printing `labels` `["bkit:plan","bkit:failed"]` instead of `["bkit:plan","next:build","bkit:failed"]`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail adds next:debug only when --next-step targets /bkit-debug` fails on a tokenless non-debug failure dropping `next:ship`, or a debug target omitting `next:debug` or keeping `next:ship` beside it
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `auto failure uses issues labels and preserves unrelated labels without next:debug` fails on the `--failed=on` write removing `next:build` (printed `labels` lacking it, or a Linear `removedLabelIds` naming it)
    - `.bkit/core/engine/tools/instructions.test.ts` `update-tracker keeps the waiting next label on a failed issue` fails on the utility's `bkit:failed` branch still removing non-debug `next:*`

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** A failed label read on any Failure Path or the ship close makes the MCP fallback overwrite the issue's labels with the Step 1 `--label` snapshot, re-adding a `bkit:auto` kill switch a human removed mid-run
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:648` · **Round:** 1
  - **DONE WHEN:** Owner direction (Decision Pause Q2, `Fix now`, owner 2026-12-10; decision `label-read-failure-applies-rule-delta`): reading the current labels is best effort, and a failed read never stops the run or skips the rule's label changes. Concretely:
    - After a failed engine label read, `bkit workflows fail --post` (`.bkit/core/engine/commands/workflow/workflows.ts:648`) and `bkit issues labels --write` (`.bkit/core/engine/commands/workflow/issues.ts:441`) print `labels: null` with the rule's `add` and `remove` lists, whether or not `--label` was passed. `workflows fail` prints `remove` beside `add`. A successful engine read keeps today's output and write.
    - The shared `workflow-labels-transition` clause (`.bkit/instructions.md` § Clauses, synced with `pnpm instructions:sync` into every carrier, mirrors regenerated) tells the fallback, on `labels: null` with `add`/`remove`: make one read of the issue's labels through the tracker MCP; if it works, write the labels read plus `add` minus `remove`; if it fails, write the Step 1 `--label` snapshot plus `add` minus `remove`; then apply state and board. No further read and no retry loop. A `gh` add/remove write may replace the full-set write where `gh` is available and was not the read that failed.
    - `.bkit/core/.bkit/trackers.md` § Interaction catalog fallback cells for `issue-update-review`, `issue-update-failed` and `issue-update-merged` describe the same read-then-delta write per tracker, keeping Linear's `save_issue_label` create-before-write and separate state call.
    - A label a person changed on the tracker since Step 1 (for example a removed `bkit:auto`) survives whenever the fallback's MCP read works; label combinations left by the snapshot write are accepted by the owner.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `fail --post prints the rule delta and no full set after a failed label read` fails on `--label=bkit:build --label=bkit:auto --label=next:ship --next-step=/bkit-debug --post` with every Linear request returning 403 printing a full `labels` set instead of `null` with `add` = `["bkit:failed","next:debug"]` and `remove` = `["next:ship"]`
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `issues labels --write --phase=merged prints the rule delta and no full set after a failed read` fails on `--label=bkit:ship --label=bkit:auto --label=next:ship` with the provider read failing printing `labels` = `["bkit:auto","bkit:merged"]` instead of `null` with `add` = `["bkit:merged"]` and `remove` = `["bkit:ship","next:ship"]`
    - `.bkit/core/engine/tools/instructions.test.ts` `workflow-labels-transition fallback applies the delta to one MCP read, else the Step 1 snapshot` fails on the clause text lacking the MCP read, the read-plus-delta write and the snapshot-plus-delta write, or still saying to omit label writes

<!-- bkit:task 10 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `transitionLabels` sets, replaces and clears next labels beside phase; CLI rejects phase plus next, invalid next and empty next, preserving auto/foreign labels and phase-start clearing | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 1 |
| `issues labels --write --next` emits correct labels and review writes for GitHub, Linear and Jira | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 1 |
| bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 6 |
| `workflows fail` queues debug only for the exact debug command target across supported workflows, including merged ship; non-debug failures remove stale next labels | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| Shared Rules, Clauses, workflow headers and tracker utility express consistent lifecycle and unchanged auto precedence | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |
| Close label commands and tracker fallbacks carry design count, plan, both build endings, debug mode and ship lifecycle | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| Build Failure Path forwards next step; Steps 7–14 retain debug routing and early/non-code failures do not | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| Auto's real `issues labels --write --failed=on` route preserves phase/auto/foreign labels and has no next label | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 2 |
| Merged ship failure retains deterministic merged/failed/debug label order while replacing stale next labels | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| Tracker utility preserves reviewed phase queue labels and excludes active nonfailed, merged and standing records without changing bkit labels or forcing reviewed issues to progress | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |
| build Failure Path re-runs workflows fail without --next-step on exit 6 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| close next-label writes carry a current label snapshot for the fallback | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |
| workflows fail before the lock keeps the waiting next label | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 9 |
| workflows fail adds next:debug only when --next-step targets /bkit-debug | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 9 |
| auto failure uses issues labels and preserves unrelated labels without next:debug | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 9 |
| update-tracker keeps the waiting next label on a failed issue | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 9 |
| fail --post prints the rule delta and no full set after a failed label read | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 10 |
| issues labels --write --phase=merged prints the rule delta and no full set after a failed read | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 10 |
| workflow-labels-transition fallback applies the delta to one MCP read, else the Step 1 snapshot | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 10 |

### Planned tests taken over from earlier tasks

- TASK 9 `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail adds next:debug only when --next-step targets /bkit-debug` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists
- TASK 9 `.bkit/core/engine/commands/workflow/issues.test.ts` `auto failure uses issues labels and preserves unrelated labels without next:debug` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists
