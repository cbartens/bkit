## Session Prompt — this run's, newer than everything below

/bkit-build #1135 publish=false

## Issue description — oldest

### Narrative

Today, workflow labels (`bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged`) and next-step labels (`next:design`, `next:plan`, `next:build`, `next:debug`, `next:ship`) are treated as mutually exclusive:

- When any workflow starts (Step 1), `bkit issues labels --phase=<phase>` strips every `next:*` label.
- When `/bkit-design`, `/bkit-plan`, `/bkit-build`, or `/bkit-debug` closes, only the board status / issue state moves to `In review` — no `next:*` label is added.
- `@bkit-utility-update-tracker` actively removes `next:*` whenever any `bkit:*` label is present.

This splits the tracker queue in two: issues that skipped planning carry `next:build`, while issues that finished `/bkit-plan` carry only `bkit:plan`. Filtering the tracker or project board by `next:build` misses planned issues, and `bkit:plan` alone does not distinguish a running plan from a completed plan waiting for build.

Separate the two label families into two orthogonal roles:

- **`bkit:*` labels** stay as the visual record of the active or most recently run workflow (and `bkit:merged` / `bkit:failed` / `bkit:auto`).
- **`next:*` labels** become the universal tracker/board queue filter for every issue waiting on a next workflow — whether or not it already carries a `bkit:*` workflow label.

Lifecycle rules (settled in `docs/decisions.jsonl` key `` `1109-1135-1137-bounded-defaults-skip-plan` ``):

1. **Workflow start (Step 1):** `bkit issues labels --phase=<phase>` continues to drop every `next:*` label (alongside prior `bkit:*` and `bkit:failed`), so an actively running issue never appears in a `next:*` queue.
2. **Workflow close:** Keep the `bkit:<phase>` label and add the next `next:*` label where a next workflow applies:
   - `/bkit-design` Close → reads `suggestedPlans` count (`parsePlans` / Step 11 `plans parse`) and emits `--next=plan` for 0–1 suggested plans; **no `next:*`** when the design splits into 2+ `Suggested Plans` child issues.
   - `/bkit-plan` Close → `--next=build` (`next:build`).
   - `/bkit-build` Close (both publish close and held local close) → `--next=ship` (`next:ship`).
   - `/bkit-debug` Close → `--next=ship` (`next:ship`) in PR mode; **no `next:*`** in direct `dev` mode (already landed on `dev`).
   - `/bkit-ship` Close → `bkit:merged`, **no `next:*`** (human verifies and closes; no workflow follows ship).
3. **Failure Path (`bkit:failed`):** `bkit workflows fail` adds `next:debug` alongside `bkit:<phase>` + `bkit:failed` **only** when `--next-step` targets `/bkit-debug`:
   - `/bkit-ship` Failure Path → adds `next:debug` when `--next-step` targets `/bkit-debug` (red PR checks, unregenerable red CI, merge-attempt exhaustion, red post-merge CI); omits `next:*` on non-debug failures (missing token, lock error, branch refusal).
   - `/bkit-build` Failure Path → accepts `--next-step="{NEXT_STEP}"`; Steps 7–14 post-code failures (code, test, gate, challenge, verify, or CI failures) hold `/bkit-debug {FID}` as `NEXT_STEP`, while Steps 1–6, open-blocker, missing-plan, lock, auth, and argument failures omit `NEXT_STEP` (no `next:*`).
   - `/bkit-design`, `/bkit-plan`, `/bkit-debug`, and `/bkit-auto` Failure Paths → omit `next:*` (require human triage rather than automatically queuing debug).
4. **Routing priority unchanged:** Bare `/bkit-auto` routing stays based on `bkit:*` per decision `984-workflow-label-wins-over-next-label`; `next:*` is strictly a tracker/board filter.

### Success Criteria

- `bkit issues labels` supports setting or clearing a `next:*` label (`--next=<design|plan|build|debug|ship|none>`) without dropping the current `bkit:<phase>` label (refusing `--phase` combined with `--next`), while `--phase=<phase>` continues to drop every `next:*` label on workflow start and on `bkit:merged`.
- `bkit workflows fail` adds `next:debug` alongside `bkit:failed` ONLY when `--next-step` targets `/bkit-debug`, and leaves `next:*` absent for non-debug failures across all workflows.
- Close Workflow and Failure Path in `bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, and `bkit-ship.md` apply the lifecycle rules above across all three trackers (GitHub, Linear, and Jira, including Linear's `save_issue_label` create-before-write contract).
- `.bkit/core/.agents/rules.md`, `.bkit/instructions.md` (synced via `pnpm instructions:sync`), `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/trackers.md`, `.bkit/core/prompts/bkit-utility-update-tracker.md`, and rendered mirrors (`bkit upgrade`) reflect the updated label rules consistently without changing bare `/bkit-auto` `bkit:*` precedence.
- Unit and integration tests cover label arithmetic, `workflows fail`, tracker writes (GitHub, Linear, Jira), shared wording sync, the workflow close and Failure Path text, and `@bkit-utility-update-tracker` behaviour.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Workflow starts (`--phase=<phase>`) on an issue with `bkit:plan` + `next:build` | Replaces `bkit:plan` with `bkit:build`, drops `next:build` and `bkit:failed`; keeps `bkit:auto` and foreign labels |
| `/bkit-design` closes with 2+ `Suggested Plans` | Keeps `bkit:design`, moves status to `In review`, adds no `next:*` label (child plan issues carry `next:*`) |
| `/bkit-build` finishes in held local mode (`publish: false`) | Keeps `bkit:build`, moves status to `In review`, adds `next:ship` |
| `/bkit-debug` closes in direct `dev` mode (no PR) | Keeps `bkit:debug`, moves status to `In review`, adds no `next:*` label |
| `/bkit-ship` closes cleanly | Swaps `bkit:ship` → `bkit:merged`, drops any `next:*`, moves status to `In review` |
| `/bkit-build` fails in Step 1 (open blocker, missing plan, auth/lock error) | Adds `bkit:failed` alongside `bkit:build`; does **not** add `next:debug` |
| `/bkit-build` fails after implementation on failing tests/gates/fix-loop exhaustion | Adds `bkit:failed` and `next:debug` alongside `bkit:build` |
| `/bkit-ship` fails on red CI checks (`--next-step="/bkit-debug …"`) | Adds `bkit:failed` and `next:debug` alongside `bkit:ship` (or alongside `bkit:merged` if post-merge CI is red) |
| `/bkit-debug` fails (max attempts exhausted or unverified) | Adds `bkit:failed` alongside `bkit:debug`; does **not** add `next:debug` |
| Linear or Jira Close step adds `next:*` | Linear runs `save_issue_label` for any new label, then updates `labels` and `state` in separate calls; Jira sends full label set via `editJiraIssue` before status transition |
| `@bkit-utility-update-tracker` audits an open issue with `bkit:plan` in `In review` and no `next:*` | Preserves `bkit:plan` and adds `next:build` (does not strip `next:*` from issues carrying `bkit:*`); leaves `In progress` issues without `bkit:failed`, `bkit:merged` issues, and standing audit/area/manage issues free of `next:*` |
| Issue carries both `bkit:plan` and `next:build` when bare `/bkit-auto` runs | `bkit:*` continues to win per decision `984-workflow-label-wins-over-next-label`; `next:*` is a tracker/board filter only |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `transitionLabels` supports `--next=<phase>` and `--next=none` alongside existing `bkit:<phase>`, replaces prior `next:*`, and refuses combining `--phase` with `--next` | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` |
| `bkit issues labels --write --next=<phase>` writes `next:*` on close for GitHub, Linear (`save_issue_label` + separate `labels`/`state` calls), and Jira (`editJiraIssue` + transition) | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` |
| `writeLabels` creates missing `next:*` labels on Linear and preserves existing phase labels across GitHub, Linear, and Jira | Unit | `.bkit/core/engine/commands/workflow/tracker.test.ts` |
| `bkit workflows fail` adds `next:debug` when `--next-step` targets `/bkit-debug` (including merged ship PRs) and omits `next:*` otherwise | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` |
| Shared rules and workflow header wording remain synced across `.bkit/instructions.md`, `.bkit/core/.agents/rules.md`, workflows, and `bkit-utility-update-tracker.md` | Unit | `.bkit/core/engine/tools/instructions.test.ts` |
| The close `issues labels` lines in `bkit-design.md`, `bkit-plan.md`, `bkit-build.md` and `bkit-debug.md` pass the `--next=` value the lifecycle rules name, and `bkit-ship.md` Step 12 passes none | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |
| The `bkit-build.md` Failure Path `workflows fail` line passes `--next-step="{NEXT_STEP}"`, and Steps 7–14 hold `/bkit-debug {FID}` as `NEXT_STEP` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Orthogonal next:* label transitions, workflow close/fail updates, docs, and mirror sync

<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Add `--next=<design|plan|build|debug|ship|none>` support to `bkit issues labels` and tracker writes
  - **READ:** `writeLabels` in `.bkit/core/engine/commands/workflow/tracker.ts`: verify GitHub, Linear (`issueLabelCreate` before `issueUpdate`), and Jira label-set writes
  - **UPDATE:** `LabelTransition` in `.bkit/core/engine/commands/workflow/issues.ts`: add optional `next?: string | null`
  - **UPDATE:** `transitionLabels` in `.bkit/core/engine/commands/workflow/issues.ts`: handle `next` without dropping existing `bkit:<phase>` (replace any prior `next:*`; `null` / `none` clears `next:*`; `--phase` continues to drop every `next:*`)
  - **UPDATE:** `labelTransition` in `.bkit/core/engine/commands/workflow/issues.ts`: parse and validate `--next=<design|plan|build|debug|ship|none>`, refusing `--phase` combined with `--next`
  - **UPDATE:** `issuesCommand` in `.bkit/core/engine/commands/workflow/issues.ts`: declare `--next` flag and update `labels` verb help/output descriptions
  - **DONE WHEN:** `bkit issues labels` and `labels --write` handle `--next=` across GitHub, Linear, and Jira without dropping `bkit:<phase>`, and `issues.test.ts` and `tracker.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `transitionLabels sets and clears next:* alongside bkit:<phase> and refuses combining --phase with --next` fails on unsupported `--next` option
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira` fails on omitting `next:*` from written labels
    - `.bkit/core/engine/commands/workflow/tracker.test.ts` `writeLabels creates missing next:* label on linear before updating issue labels and state` fails on missing Linear `next:*` coverage
<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Add `next:debug` in `bkit workflows fail` strictly when `--next-step` targets `/bkit-debug`
  - **DEPENDS ON:** 1
  - **READ:** `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: inspect `transition`, `failedSet`, `nextStep`, and `writeFailedLabels`
  - **UPDATE:** `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: add `next:debug` (replacing any prior `next:*`) alongside `bkit:failed` (and `bkit:merged` when a ship PR is already `MERGED`) ONLY when `nextStep` starts with `/bkit-debug` (`/^\/bkit-debug(?:\s|$)/`); omit `next:*` otherwise
  - **DONE WHEN:** `bkit workflows fail` adds `next:debug` iff `--next-step` targets `/bkit-debug`, leaves `next:*` absent otherwise, and `workflows.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail adds next:debug only when --next-step targets /bkit-debug` fails on omitting `next:debug` when `--next-step="/bkit-debug 1135-slug"` is passed
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI` fails on dropping `next:debug` when ship PR is already `MERGED`
<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Wire close `--next=` transitions and build Failure Path `--next-step` across the five phase workflows
  - **DEPENDS ON:** 1, 2
  - **READ:** `parsePlans` in `.bkit/core/engine/commands/workflow/plans.ts`: confirm how `suggestedPlans` count is emitted by `plans parse` / `workflows summary`
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: in Step 12 Close, pass `--next=plan` when `PLANS` (`suggestedPlans`) has 0–1 items and omit `--next` when 2+
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: in Step 8 Close, pass `--next=build` to `bkit issues labels --write --board=review`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: pass `--next=ship` in Step 16 (both Held close and Publish close); accept optional `--next-step="{NEXT_STEP}"` in Failure Path and hold `/bkit-debug {FID}` as `NEXT_STEP` on Steps 7–14 post-code failures while omitting it on Steps 1–6, blocker, lock, auth, and argument failures
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: in Step 11 Close, pass `--next=ship` in PR mode (`PR_NUMBER` set) and omit `--next` in direct `dev` mode
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: verify Step 12 Close `--phase=merged` drops `next:*` and Failure Path `--next-step` routes debuggable failures cleanly
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the two tests below; they read the workflow sources with the file's `workflow`, `section` and `commandLines` helpers
  - **DONE WHEN:** all five workflows apply the exact close/failure `next:*` rules, `workflow-shape.test.ts` passes, and `render/trackers.test.ts` passes after any `none` baseline in `.bkit/core/engine/render/__snapshots__/` whose tracker-independent text changed is refreshed (expected: `bkit-build.none.txt`, for the Failure Path `--next-step`)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `close issues labels lines pass the lifecycle --next value` fails on the `"{BKIT}" issues labels --write --board=review` lines in `bkit-design.md` Step 12, `bkit-plan.md` Step 8, `bkit-build.md` Step 16 and `bkit-debug.md` Step 11 carrying no `--next=` flag
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP` fails on the `bkit-build.md` Failure Path `"{BKIT}" workflows fail` line carrying no `--next-step`
<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Align rules, shared instructions, docs, and `@bkit-utility-update-tracker` with orthogonal `next:*` labels
  - **DEPENDS ON:** 3
  - **UPDATE:** `.bkit/core/.agents/rules.md`: update `Tracker next labels`, `Tracker workflow labels`, and `Tracker failure label` for orthogonal `bkit:*` + `next:*` roles while preserving bare `/bkit-auto` `bkit:*` precedence
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update `§ Tracker Integration` and `bkit issues labels` / `bkit workflows fail` CLI documentation
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: update `§ Interaction catalog` and `§ Issue shapes` label rules
  - **UPDATE:** `.bkit/core/prompts/bkit-utility-update-tracker.md`: stop stripping `next:*` when `bkit:*` is present on `In review` issues; preserve/add the expected `next:*` label for finished phases while keeping active `In progress` (without `bkit:failed`), `bkit:merged`, and standing audit/area/manage issues free of `next:*`
  - **UPDATE:** `.bkit/instructions.md`: update `tracker-next-labels`, `tracker-workflow-labels`, and workflow **Labels** clause text and run `pnpm instructions:sync`
  - **DONE WHEN:** rules, docs, `bkit-utility-update-tracker.md`, and `.bkit/instructions.md` are synced and `instructions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker` fails on unsynced label wording
<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Rebuild `dist/`, refresh installed mirrors via `bkit upgrade`, and verify `bkit check`
  - **DEPENDS ON:** 1, 2, 3, 4
  - **UPDATE:** `dist/cli.js`: rebuild compiled engine via `pnpm build`
  - **UPDATE:** `.bkit/workflows.md`: re-rendered alongside `.bkit/trackers.md`, `.agents/rules.md`, and host workflow/prompt mirrors via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DONE WHEN:** `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, and `bkit check` report zero drift and all affected unit/integration tests pass
  - **TEST FIRST:** n/a — build output and rendered mirror sync
<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Locked defaults (`docs/decisions.jsonl` key `` `1109-1135-1137-bounded-defaults-skip-plan` ``):**
  1. `/bkit-design` close reads `suggestedPlans` count (`parsePlans`): emits `next:plan` for 0–1 suggested plans and no `next:*` for 2+ suggested plans.
  2. `bkit workflows fail` adds `next:debug` ONLY when `--next-step` targets `/bkit-debug` (pass `--next-step="/bkit-debug {FID}"` from `/bkit-build` Steps 7–14 post-code failures; omit on Steps 1–6, open-blocker, missing-plan, lock, auth, and argument failures).
  3. Updating [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080) and live repository `next:*` / `bkit:*` label descriptions stays a manual post-ship follow-up.

### Out of Scope

- Changing bare `/bkit-auto` label precedence (keeps `bkit:*` over `next:*` per `984-workflow-label-wins-over-next-label` and [#984 — Auto: a bare bkit-auto picks its phase by the agent reading labels](https://github.com/cbartens/bkit/issues/984)).
- Changing `bkit-cloud.yml` CI auto-routing (`bkit:auto` opt-in gate).
- Backfilling `next:*` labels on already-open historical issues (handled later by running `@bkit-utility-update-tracker`).
- Updating [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080) and live GitHub label descriptions (manual post-ship follow-up).

### References

- Parent area: [#1084 — Area: Trackers and external evidence](https://github.com/cbartens/bkit/issues/1084)
- Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080)
- `docs/decisions.jsonl` keys `` `1109-1135-1137-bounded-defaults-skip-plan` `` and `` `984-workflow-label-wins-over-next-label` ``
- Related issues:
  - [#641 — Label issues by workflow stage and next best workflow](https://github.com/cbartens/bkit/issues/641)
  - [#948 — Show step progress and open questions as tracker labels](https://github.com/cbartens/bkit/issues/948)
  - [#984 — Auto: a bare bkit-auto picks its phase by the agent reading labels](https://github.com/cbartens/bkit/issues/984)
- `.bkit/core/engine/commands/workflow/issues.ts` (`PHASE_LABELS`, `NEXT_LABEL_PREFIX`, `LabelTransition`, `transitionLabels`, `labelTransition`, `labelsVerb`, `labelsWrite`, `issuesCommand`)
- `.bkit/core/engine/commands/workflow/tracker.ts` (`writeLabels`)
- `.bkit/core/engine/commands/workflow/workflows.ts` (`failVerb`, `writeFailedLabels`)
- `.bkit/core/engine/commands/workflow/plans.ts` (`parsePlans`)
- `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md`, `bkit-auto.md`
- `.bkit/core/.agents/rules.md` § Tracker next labels, § Tracker workflow labels, § Tracker failure label
- `.bkit/core/.bkit/workflows.md` § Tracker Integration
- `.bkit/core/.bkit/trackers.md` § Interaction catalog, § Issue shapes
- `.bkit/core/prompts/bkit-utility-update-tracker.md` § Process Step 8
- `.bkit/instructions.md` (`tracker-next-labels`, `tracker-workflow-labels`)

## Issue comment — posted 2026-12-01T08:06:54.000Z

2026-12-01 · Tightened into build-ready `change`-shape spec (`next:build`, board `Ready`) per decision `1109-1135-1137-bounded-defaults-skip-plan`. Verified against `dev` (`c12808aa7`) with `bkit tests plan-check --existence=report` (5 tasks in 1 group, 7 tests, 0 open questions).

## Issue comment — posted 2026-12-03T12:09:56.000Z

3 December 2026 · Raised to High for early v6.4 work. The manual manager needs a reliable way to find ready issues after workflow handoff. This can start now.

[Early v6.4 work order](https://github.com/cbartens/bkit/issues/1094#issuecomment-7377720864).

## Issue comment — posted 2026-12-04T08:44:36.000Z

4 December 2026 · Fixed Task 3's test so it can actually fail first.

Task 3's only TEST FIRST relied on the `render/trackers.test.ts` snapshots. Those snapshots are the no-tracker (`*.none.txt`) renders, which strip every `issues labels` line, so they could not go red for a missing `--next=` flag.

- Task 3 now names two tests in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, which reads the workflow source files directly. The first fails because the close `issues labels --write --board=review` lines in design Step 12, plan Step 8, build Step 16 and debug Step 11 carry no `--next=`. The second fails because the build Failure Path `workflows fail` line carries no `--next-step`.
- The Derived Test Matrix row for render snapshots is replaced by two rows for those tests.
- Task 3's DONE WHEN still runs `render/trackers.test.ts`, but now only expects the `bkit-build.none.txt` baseline to change (the Failure Path line is outside tracker blocks).
- One Success Criteria bullet now says "workflow close and Failure Path text" instead of "rendered workflow snapshots".

`bkit tests plan-check` shows only the expected 3-column matrix header refusal. Checked against `dev` at `976b8071b`.

## Issue comment — posted 2026-12-09T00:39:52.000Z

9 December planning check. Changed one test-matrix cell so its literal alternatives no longer split the row. The plan-form structural and reference check now passes.

## Issue comment — posted 2026-12-09T12:05:59.000Z

The owner approved **one fresh held build**, after #1157 lands, with the words “Approve one fresh held build.” The previous attempt reached its two-recovery limit and is preserved at `07bd9b813ca955adade1677856262967723dc545`. The same worker chat will start a fresh run from clean local `dev`, correct the auto failure fixture, rules lookup and unsupported TypeScript sorting, and prove the tests before reusing implementation. The issue stays In review until the new build starts. The existing publication and quota settings still apply.

## Issue comment — posted 2026-12-09T22:48:12.000Z

The owner approved the manager’s recommendation on 10 December: “1135 and 1148 as per your recommendations”. For this issue the decision is to correct the Jira label-preservation fixture through the supported test-writing step. Return the existing labels for getJiraIssue. Keep the assertion and production provider contract. Prove the corrected test against the preimplementation baseline and the implemented code. The existing held build has resumed.

## Plan — docs/plans/202612/1135-keep-next-labels-plan.md — last committed 2026-12-10T00:58:21.000Z

# Keep next:* labels across workflow closes and debuggable failures Implementation Plan

## Context & Goals

Make `next:*` the tracker queue filter for every issue waiting for a workflow, while `bkit:*` records its active or most recently run workflow. Extend the existing label engine, tracker adapters and workflow sources.

Fresh-run base: `5918893224da983dc4dfa222e0f6799d5342048f`. This plan uses the current source and accepted input; the test writer independently authors the named tests on that clean base before any implementation reuse. Existing passing behavior follows the workflow's evidence path. Run settings remain local: held close, `publish=false`, `skills=false`; no CI edits, publication, guard relaxation or test exceptions.

## Narrative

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
3. Failure adds `bkit:failed`. `workflows fail` queues `next:debug` only for a `/bkit-debug` command target. Build Steps 7–14 code, test, gate, challenge, verify and CI failures supply that target; Steps 1–6, blockers, missing plans, lock, auth and argument failures do not. Ship supplies it for red PR checks, unregenerable red CI, exhausted merge attempts and red post-merge CI; missing token, lock and branch refusals do not. Design, plan, debug and auto failure paths omit next labels.
4. Bare `/bkit-auto` keeps `bkit:*` routing precedence; next labels remain tracker filters.

## Success Criteria

- `bkit issues labels` supports setting or clearing a `next:*` label (`--next=<design|plan|build|debug|ship|none>`) without dropping the current `bkit:<phase>` label (refusing `--phase` combined with `--next`), while `--phase=<phase>` continues to drop every `next:*` label on workflow start and on `bkit:merged`.
- `bkit workflows fail` adds `next:debug` alongside `bkit:failed` ONLY when `--next-step` targets `/bkit-debug`, and leaves `next:*` absent for non-debug failures across all workflows.
- Close Workflow and Failure Path in `bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, and `bkit-ship.md` apply the lifecycle rules above across all three trackers (GitHub, Linear, and Jira, including Linear's `save_issue_label` create-before-write contract).
- `.bkit/core/.agents/rules.md`, `.bkit/instructions.md` (synced via `pnpm instructions:sync`), `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/trackers.md`, `.bkit/core/prompts/bkit-utility-update-tracker.md`, and rendered mirrors (`bkit upgrade`) reflect the updated label rules consistently without changing bare `/bkit-auto` `bkit:*` precedence.
- Unit and integration tests cover label arithmetic, `workflows fail`, tracker writes (GitHub, Linear, Jira), shared wording sync, the workflow close and Failure Path text, and `@bkit-utility-update-tracker` behaviour.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Start with `bkit:plan` + `next:build` | Replace phase with `bkit:build`, clear next and failed, retain auto and foreign labels |
| Design closes with 2+ Suggested Plans | Keep `bkit:design`, review state, no next label; child plans carry queue labels |
| Held build close | Keep `bkit:build`, review state, add `next:ship` |
| Direct-dev debug close | Keep `bkit:debug`, review state, no next label |
| Clean ship close | Replace ship with merged, clear next, review state |
| Early build failure | Keep build and add failed, no next label |
| Post-code build failure | Keep build, add failed and `next:debug` |
| Ship CI failure with debug next step | Keep ship, or merged after merge, and add failed and `next:debug` |
| Debug failure | Keep debug and add failed, no next label |
| Linear / Jira close | Create Linear labels before writing labels, write state separately; Jira writes full label set before transition |
| Tracker audit finds reviewed plan without next | Preserve plan and add `next:build`; active nonfailed, merged and standing audit/area/manage records remain outside next queues |
| Bare auto sees phase and next | Phase retains routing precedence |

## Out of Scope

- Changing bare `/bkit-auto` label precedence (keeps `bkit:*` over `next:*` per `984-workflow-label-wins-over-next-label` and [#984 — Auto: a bare bkit-auto picks its phase by the agent reading labels](https://github.com/cbartens/bkit/issues/984)).
- Changing `bkit-cloud.yml` CI auto-routing (`bkit:auto` opt-in gate).
- Backfilling `next:*` labels on already-open historical issues (handled later by running `@bkit-utility-update-tracker`).
- Updating [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080) and live GitHub label descriptions (manual post-ship follow-up).

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used | Coverage | Gap, alternative evidence and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | Package boundaries, Tracker reporting boundary, File placement | Existing command/adapter ownership and generated mirrors | No gap; extend sources and regenerate mirrors, no topology change |
| Technology | `docs/technology.md` | Yes | Stack, Build & Output, Conventions; `tsconfig.json` target | TypeScript, Vitest, pnpm and ES2022 | No gap; use existing runners and `[...values].sort()` where sorting is appropriate |
| Security | `docs/security.md` | Yes | Trust boundaries, Authentication, Authorization, Input validation | Tracker writes and argument validation | No gap; preserve credential handling, refuse invalid flags before writes, use offline fixtures |
| Testing | `docs/testing.md` | Yes | Stack, Tiers, Where tests live, Test data | Unit tests plus real CLI/temp-filesystem integration with offline service fixtures | No gap; assert resulting label payloads and state sequencing, not just exit status |
| Capabilities | `docs/capabilities.md` | Yes | Capability register and dependency edges | Existing tracker rendering and command/adapter owners | No new capability owner; extend current modules |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `transitionLabels` sets, replaces and clears next labels beside phase; CLI rejects phase plus next, invalid next and empty next, preserving auto/foreign labels and phase-start clearing | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 1 |
| `issues labels --write --next` emits correct labels and review writes for GitHub, Linear and Jira | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 1 |
| bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 6 |
| `writeLabels` creates missing Linear next labels before separate label/state writes; existing adapters preserve phase, auto and foreign labels | Unit | `.bkit/core/engine/commands/workflow/tracker.test.ts` | 1 |
| `workflows fail` queues debug only for the exact debug command target across supported workflows, including merged ship; non-debug failures remove stale next labels | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| Shared Rules, Clauses, workflow headers and tracker utility express consistent lifecycle and unchanged auto precedence | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |
| Close label commands and tracker fallbacks carry design count, plan, both build endings, debug mode and ship lifecycle | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| Build Failure Path forwards next step; Steps 7–14 retain debug routing and early/non-code failures do not | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| Real CLI next-label write crosses dispatcher/adapter/process boundary and persists phase, auto, foreign and next labels | Integration | `.bkit/core/engine/commands/workflow/tracker.integration.test.ts` | 1 |
| Auto's real `issues labels --write --failed=on` route preserves phase/auto/foreign labels and has no next label | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 2 |
| Merged ship failure retains deterministic merged/failed/debug label order while replacing stale next labels | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| Real dispatcher and filesystem failure handling produce debug labels only for a debug next step; invalid auto workflow is refused | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 2 |
| Tracker utility preserves reviewed phase queue labels and excludes active nonfailed, merged and standing records without changing bkit labels or forcing reviewed issues to progress | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |

## Reuse Inventory

Searches used `rg --files` to locate candidates, then capped `rg -n` symbol/text searches and targeted reads. `docs/capabilities.md` identifies the current command/adapter/render boundaries. Existing TypeScript Sets/arrays and the project's Vitest/CLI fixture helpers cover this change without new dependencies.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Orthogonal label arithmetic and flags | `.bkit/core/engine/commands/workflow/issues.ts` | `rg -n 'LabelTransition\|transitionLabels\|labelTransition\|issuesCommand'` and reads at the hits | Existing label command and Set-based transition | EXTEND | Add next to its existing contract; retain phase semantics |
| Provider label writes | `.bkit/core/engine/commands/workflow/tracker.ts` | `rg -n 'writeLabels'`; read existing GitHub, Linear and Jira branches | Existing create-before-write and separate state writes | EXTEND | Reuse adapter behavior; change only if new next coverage exposes a defect |
| Failure labels | `.bkit/core/engine/commands/workflow/workflows.ts` | `rg -n 'failVerb\|nextStep\|failedSet\|writeFailedLabels'` | Existing next-step validation and failed-set writer | EXTEND | Compute queue labels inside existing failure transition |
| Real CLI label evidence | `.bkit/core/engine/commands/workflow/tracker.integration.test.ts` | Located integration file; read process transport and durable fixture | Existing child-process CLI fixture | EXTEND | Add next-label persistence case using real dispatcher/adapter modules |
| Real failure boundary evidence | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | Located integration file; read real `runCommand` and temporary filesystem setup | Existing dispatcher integration | EXTEND | Add real failure/label evidence rather than another harness |
| Close and failure instructions | `.bkit/core/workflows/bkit-build.md` | `rg -n 'issues labels\|workflows fail\|NEXT_STEP'` across six workflows | Existing close/failure blocks; `parsePlans` in plans command | EXTEND | Apply each phase's accepted lifecycle in its own source |
| Shared lifecycle wording | `.bkit/instructions.md` | `rg -n 'tracker-next-labels\|tracker-workflow-labels\|tracker-failure-label\|workflow-labels'`; read Rules/Clauses | Existing rule masters and sync tool | EXTEND | Update masters and clause, then run existing sync |
| Tracker reconciliation | `.bkit/core/prompts/bkit-utility-update-tracker.md` | `rg -n 'next:\*\|bkit:\*'`; read Process 8 labels/status | Existing target-value reconciliation | EXTEND | Replace conflicting exclusion and status rule in place |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Orthogonal next:* transitions, workflow handoffs and synchronized documentation

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add `--next=<design|plan|build|debug|ship|none>` support to `bkit issues labels` and tracker writes
  - **READ:** `docs/architecture.md`: command/adapter ownership and mirror boundaries
  - **READ:** `docs/technology.md`: existing toolchain and ES2022-compatible sorting
  - **READ:** `docs/security.md`: tracker authorization and flag validation
  - **READ:** `docs/testing.md`: offline integration fixtures and boundary assertions
  - **READ:** `writeLabels` in `.bkit/core/engine/commands/workflow/tracker.ts`: retain GitHub, Linear create-before-write and separate labels/state, and Jira full-set/transition contracts
  - **UPDATE:** `LabelTransition` in `.bkit/core/engine/commands/workflow/issues.ts`: add optional `next?: string | null`
  - **UPDATE:** `transitionLabels` in `.bkit/core/engine/commands/workflow/issues.ts`: replace or clear next labels without removing phase, auto or foreign labels; retain phase-start and merged clearing
  - **UPDATE:** `labelTransition` in `.bkit/core/engine/commands/workflow/issues.ts`: validate next values and refuse phase plus next before writes
  - **UPDATE:** `issuesCommand` in `.bkit/core/engine/commands/workflow/issues.ts`: declare next flag and update label help/output
  - **UPDATE:** `.bkit/core/engine/commands/workflow/issues.test.ts`: land named arithmetic and three-provider command tests and fix affected existing cases
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tracker.test.ts`: land named Linear label creation test and preservation coverage for existing adapters
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tracker.integration.test.ts`: exercise actual CLI/adapter modules with a real child-process offline transport and durable label state, without mocking modules under test
  - **DONE WHEN:** `bkit issues labels` and `labels --write` handle next across all three trackers without dropping phase, auto or unrelated labels; issues/tracker unit tests and CLI integration pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `transitionLabels sets and clears next:* alongside bkit:<phase> and refuses combining --phase with --next` fails on unsupported next transitions or accepted incompatible flags
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira` fails on written labels omitting next or losing phase/foreign labels
    - `.bkit/core/engine/commands/workflow/tracker.test.ts` `writeLabels creates missing next:* label on linear before updating issue labels and state` fails on missing next-label creation or combined/out-of-order label/state writes
    - `.bkit/core/engine/commands/workflow/tracker.integration.test.ts` `CLI close persists next label alongside phase and unrelated labels` fails on the real CLI refusing next or the persisted remote label set missing next

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Add `next:debug` in `bkit workflows fail` strictly when `--next-step` targets `/bkit-debug`
  - **DEPENDS ON:** 1
  - **READ:** `.bkit/core/workflows/bkit-auto.md`: Auto uses issues labels failed-on; auto is not a supported workflows fail workflow
  - **UPDATE:** `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: derive next debug only from `/^\/bkit-debug(?:\s|$)/`, replace stale next labels, retain phase/failed/auto/foreign labels and merged-ship behavior
  - **UPDATE:** `.bkit/core/engine/commands/workflow/issues.ts`: ensure the actual auto failed-on transition leaves next labels absent while preserving unrelated labels
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: cover supported design/plan/build/debug/ship inputs, absent/empty/non-debug/prefix-lookalike targets, merged ship and order-sensitive merged labels; retain existing failures and assertions
  - **UPDATE:** `.bkit/core/engine/commands/workflow/issues.test.ts`: exercise Auto through its real issues labels write failed-on route
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: cross real dispatcher/filesystem boundaries without mocking failure/transition modules; retain invalid workflow auto rejection
  - **DONE WHEN:** workflows fail queues debug iff its next step targets debug, including merged ship; other failures and actual Auto failure have no next labels; workflows unit/integration and Auto label tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail adds next:debug only when --next-step targets /bkit-debug` fails on a debug next step omitting next:debug or non-debug failure retaining stale next labels
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI` fails on merged ship dropping its debug queue label
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `auto failure uses issues labels and preserves unrelated labels without next:debug` fails on the actual failed-on write retaining next labels or losing phase/auto/foreign labels
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `merged ship failure preserves label order while replacing stale next labels` fails on merged/failed/debug order or foreign-label preservation changing
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `real failure command queues debug only for a debug next step and rejects auto workflow` fails on the real dispatcher omitting debug labels, retaining stale next on non-debug failure or accepting workflow auto

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Wire close next transitions and build Failure Path next step across the five phase workflows
  - **DEPENDS ON:** 1, 2
  - **READ:** `parsePlans` in `.bkit/core/engine/commands/workflow/plans.ts`: use emitted suggested-plan count, including fallback workstreams
  - **READ:** `.bkit/instructions.md`: inspect shared wording with instructions:show before source edits
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: Step 12 adds next plan for 0–1 suggested plans and none for 2+
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: Step 8 review write adds next build
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: both Step 16 endings add next ship; Failure Path passes optional next step, with debug target on Steps 7–14 post-code failures and none on early, blocker, missing-plan, lock, auth and argument failures
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: Step 11 adds next ship only in PR mode, none in direct-dev mode
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: keep Step 12 merged clearing and debug-only failure targets, updating tracker fallback lifecycle text as needed
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: align phase entries and tracker handoff/Failure Path reference with changed sources
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: read workflow sources through existing helpers; cover all tracker blocks and both build endings
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: regenerate only changed tracker-independent output after source edits
  - **DONE WHEN:** all five sources and GitHub/Linear/Jira fallback paths follow the lifecycle, workflow-shape tests pass, and render/trackers.test.ts passes with only justified generated baseline changes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `close issues labels lines pass the lifecycle --next value` fails on close commands lacking conditional next values or fallback payloads losing the phase/next combination
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP` fails on the Failure Path command dropping next step or post-code failure routes lacking the debug target

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Align rules, shared instructions, docs and tracker reconciliation with orthogonal next labels
  - **DEPENDS ON:** 3
  - **READ:** `parseRuleEntries` in `.bkit/core/engine/tools/instructions-sources.ts`: parse Rules entries with heading Rules
  - **READ:** `parseClauses` in `.bkit/core/engine/tools/instructions.ts`: parse workflow-labels in Clauses separately; Rules entries are not Clauses
  - **UPDATE:** `.bkit/core/.agents/rules.md`: change Tracker next/workflow/failure labels for the accepted lifecycle, retaining bare-auto phase precedence
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update Tracker Integration, issues labels and workflows fail CLI contracts
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: update Interaction catalog and Issue shapes for phase plus next coexistence and provider write ordering
  - **UPDATE:** `.bkit/core/prompts/bkit-utility-update-tracker.md`: preserve/add next on reviewed completed phases; keep active nonfailed, merged and standing audit/area/manage issues outside next queues; preserve bkit labels and reviewed status
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: align tracker utility index description with changed reconciliation behavior
  - **UPDATE:** `.bkit/instructions.md`: synchronize Rules from their source and edit workflow-labels clause, inspect dry-run output then run pnpm instructions:sync
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: land lifecycle sync and utility behavior tests using the correct separate parsers and ES2022-supported sorting
  - **DONE WHEN:** rules, docs, tracker utility and instruction store agree; instructions.test.ts and source-sync checks pass; reviewed phase issues retain queue/status and auto routing precedence remains unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker` fails on the old mutually-exclusive lifecycle wording, using Rules and Clauses through their respective parsers
    - `.bkit/core/engine/tools/instructions.test.ts` `update-tracker preserves reviewed workflow queues and excludes active merged and standing issues` fails on the utility removing reviewed next labels or forcing reviewed phase issues into progress

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Rebuild dist, refresh installed mirrors and verify bkit check
  - **DEPENDS ON:** 1, 2, 3, 4
  - **READ:** `docs/architecture.md`: generated payload boundaries
  - **READ:** `docs/technology.md`: build output and source/mirror conventions
  - **UPDATE:** `dist/cli.js`: regenerate engine output with pnpm build, including affected compiled modules
  - **UPDATE:** `.bkit/workflows.md`: regenerate installed catalogs, rules and host workflow/prompt mirrors with pnpm tsx .bkit/core/engine/cli.ts upgrade
  - **DONE WHEN:** pnpm build, source CLI upgrade and bkit check report zero drift; affected unit/integration suites pass; built CLI on a fresh scratch consumer shows phase/next handoff and phase-start clearing on disk
  - **TEST FIRST:** n/a — generated build output, rendered mirrors and scratch-consumer verification; behavior tests land in tasks 1–4

<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Verify the Jira label read with the corrected fixture

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Correct the Jira fixture for the existing provider-write case
  - **DEPENDS ON:** 1
  - **UPDATE:** `.bkit/core/engine/commands/workflow/issues.test.ts`: return existing issue labels from getJiraIssue; return transitions on the adapter's transition query. Preserve the original assertions and test name.
  - **DONE WHEN:** The corrected case fails on the preimplementation baseline and passes with the implemented label transition. All three providers retain their coverage.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira` fails on the baseline missing the queue transition

<!-- bkit:task 6 end -->
<!-- bkit:group 2 end -->
