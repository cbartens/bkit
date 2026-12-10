# Brief: group 1 — Orthogonal next:* transitions, workflow handoffs and synchronized documentation (tests)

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

- Group 1: Orthogonal next:* transitions, workflow handoffs and synchronized documentation — this group
  - TASK 1: Add `--next=<design|plan|build|debug|ship|none>` support to `bkit issues labels` and tracker writes — open
  - TASK 2: Add `next:debug` in `bkit workflows fail` strictly when `--next-step` targets `/bkit-debug` — open
  - TASK 3: Wire close next transitions and build Failure Path next step across the five phase workflows — open
  - TASK 4: Align rules, shared instructions, docs and tracker reconciliation with orthogonal next labels — open
  - TASK 5: Rebuild dist, refresh installed mirrors and verify bkit check — done

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add `--next=<design|plan|build|debug|ship|none>` support to `bkit issues labels` and tracker writes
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

- [ ] **TASK 2:** Add `next:debug` in `bkit workflows fail` strictly when `--next-step` targets `/bkit-debug`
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

- [ ] **TASK 3:** Wire close next transitions and build Failure Path next step across the five phase workflows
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

- [ ] **TASK 4:** Align rules, shared instructions, docs and tracker reconciliation with orthogonal next labels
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

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `transitionLabels` sets, replaces and clears next labels beside phase; CLI rejects phase plus next, invalid next and empty next, preserving auto/foreign labels and phase-start clearing | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 1 |
| `issues labels --write --next` emits correct labels and review writes for GitHub, Linear and Jira | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 1 |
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

## Deviations

Read .agents/rules.md and tmp/manage-1094/worker-rules.md v9. Start the one owner-approved fresh bkit-build #1135 publish=false [skills=false] in this chat. Original issue https://github.com/cbartens/bkit/issues/1135 and verbatim fresh-build decision https://github.com/cbartens/bkit/issues/1135#issuecomment-7550420193. Medium effort; no other worker is building. Current canonical local ref feat/1135-keep-next-labels equals clean dev 5918893224da983dc4dfa222e0f6799d5342048f, contains #1157 and none of the failed implementation. The old archive remains intact at 580fd0771. GitHub verified In progress, bkit:build without bkit:failed, no open blockers. Weekly 88% (cutoff 90), 43 GiB free and two test slots. Start a genuine new run, verify created worktree from this local commit and resumed=false, use new journal/outbox/session. Scope remains the five-task tracker-label change. Before importing ANY prior implementation or test bytes, fresh test writer must independently author corrected named cases: actual auto issues labels failure route, Rules via the Rules parser and Clauses via the Clauses parser, and sorting supported by the project's TypeScript target. Prove the missing behavior red on the clean base with the real commands. Any pre-existing passing behavior must use the workflow’s actual evidence path. Then reuse only scoped implementation known correct from the archived attempt. Preserve existing feature/CI contracts and no test exception or relaxed guard. For the approved word-neutral/ceiling work, stage the actual workflow source before any ordinary ceiling lower; raises stay owner-only. Freeze the local starting SHA for checks that need an explicit local base. Record actual gate evidence and normalize genuine personal paths and private consumer shorthand in all outgoing additions, including fetched extracts and generated logs. This is one fresh held run, not permission for extra unstick episodes, nonshrinking review or a push. If a new out-of-workflow recovery is required, pause and report. Use the ordinary workflow through Step 16 held close. Report stop/candidate to the original manager.
