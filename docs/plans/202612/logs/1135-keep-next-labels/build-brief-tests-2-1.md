# Brief: group 2 — Verify the Jira label read with the corrected fixture (tests)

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
3. Failure adds `bkit:failed`. `workflows fail` queues `next:debug` only for a `/bkit-debug` command target. Build Steps 7–14 code, test, gate, challenge, verify and CI failures supply that target; Steps 1–6, blockers, missing plans, lock, auth and argument failures do not. Ship supplies it for red PR checks, unregenerable red CI, exhausted merge attempts and red post-merge CI; missing token, lock and branch refusals do not. Design, plan, debug and auto failure paths omit next labels.
4. Bare `/bkit-auto` keeps `bkit:*` routing precedence; next labels remain tracker filters.

### Success Criteria

- `bkit issues labels` supports setting or clearing a `next:*` label (`--next=<design|plan|build|debug|ship|none>`) without dropping the current `bkit:<phase>` label (refusing `--phase` combined with `--next`), while `--phase=<phase>` continues to drop every `next:*` label on workflow start and on `bkit:merged`.
- `bkit workflows fail` adds `next:debug` alongside `bkit:failed` ONLY when `--next-step` targets `/bkit-debug`, and leaves `next:*` absent for non-debug failures across all workflows.
- Close Workflow and Failure Path in `bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, and `bkit-ship.md` apply the lifecycle rules above across all three trackers (GitHub, Linear, and Jira, including Linear's `save_issue_label` create-before-write contract).
- `.bkit/core/.agents/rules.md`, `.bkit/instructions.md` (synced via `pnpm instructions:sync`), `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/trackers.md`, `.bkit/core/prompts/bkit-utility-update-tracker.md`, and rendered mirrors (`bkit upgrade`) reflect the updated label rules consistently without changing bare `/bkit-auto` `bkit:*` precedence.
- Unit and integration tests cover label arithmetic, `workflows fail`, tracker writes (GitHub, Linear, Jira), shared wording sync, the workflow close and Failure Path text, and `@bkit-utility-update-tracker` behaviour.

### Out of Scope

- Changing bare `/bkit-auto` label precedence (keeps `bkit:*` over `next:*` per `984-workflow-label-wins-over-next-label` and [#984 — Auto: a bare bkit-auto picks its phase by the agent reading labels](https://github.com/cbartens/bkit/issues/984)).
- Changing `bkit-cloud.yml` CI auto-routing (`bkit:auto` opt-in gate).
- Backfilling `next:*` labels on already-open historical issues (handled later by running `@bkit-utility-update-tracker`).
- Updating [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080) and live GitHub label descriptions (manual post-ship follow-up).

## Where it fits

- Group 1: Orthogonal next:* transitions, workflow handoffs and synchronized documentation — open
  - TASK 1: Add `--next=<design|plan|build|debug|ship|none>` support to `bkit issues labels` and tracker writes — open
  - TASK 2: Add `next:debug` in `bkit workflows fail` strictly when `--next-step` targets `/bkit-debug` — done
  - TASK 3: Wire close next transitions and build Failure Path next step across the five phase workflows — done
  - TASK 4: Align rules, shared instructions, docs and tracker reconciliation with orthogonal next labels — done
  - TASK 5: Rebuild dist, refresh installed mirrors and verify bkit check — open
- Group 2: Verify the Jira label read with the corrected fixture — this group
  - TASK 6: Correct the Jira fixture for the existing provider-write case — open

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Correct the Jira fixture for the existing provider-write case
  - **DEPENDS ON:** 1
  - **UPDATE:** `.bkit/core/engine/commands/workflow/issues.test.ts`: return existing issue labels from getJiraIssue; return transitions on the adapter's transition query. Preserve the original assertions and test name.
  - **DONE WHEN:** The corrected case fails on the preimplementation baseline and passes with the implemented label transition. All three providers retain their coverage.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira` fails on the baseline missing the queue transition

<!-- bkit:task 6 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, open): Add `--next=<design|plan|build|debug|ship|none>` support to `bkit issues labels` and tracker writes — `.bkit/core/engine/commands/workflow/issues.ts`, `.bkit/core/engine/commands/workflow/issues.test.ts`, `.bkit/core/engine/commands/workflow/tracker.test.ts`, `.bkit/core/engine/commands/workflow/tracker.integration.test.ts`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `transitionLabels` sets, replaces and clears next labels beside phase; CLI rejects phase plus next, invalid next and empty next, preserving auto/foreign labels and phase-start clearing | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 1 |
| `issues labels --write --next` emits correct labels and review writes for GitHub, Linear and Jira | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 1 |
| bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 6 |
| Auto's real `issues labels --write --failed=on` route preserves phase/auto/foreign labels and has no next label | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 2 |

### Planned tests taken over from earlier tasks

- TASK 6 `.bkit/core/engine/commands/workflow/issues.test.ts` `bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
