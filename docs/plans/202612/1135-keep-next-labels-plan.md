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
3. Failure adds `bkit:failed`. `workflows fail` queues `next:debug` only for a `/bkit-debug` command target. Build Steps 7–14 code, test, gate, challenge, verify and CI failures supply that target; Steps 1–6, blockers, missing plans, lock, auth and argument failures do not. Ship supplies it for red PR checks, unregenerable red CI, exhausted merge attempts and red post-merge CI; missing token, lock and branch refusals do not. Design, plan, debug and auto failure paths add no next label. A failure before the run takes its lock or starts its phase keeps the `next:*` label the issue was waiting under (owner's exception, Decision Pause 2026-12-10).
4. Bare `/bkit-auto` keeps `bkit:*` routing precedence; next labels remain tracker filters.

## Success Criteria

- `bkit issues labels` supports setting or clearing a `next:*` label (`--next=<design|plan|build|debug|ship|none>`) without dropping the current `bkit:<phase>` label (refusing `--phase` combined with `--next`), while `--phase=<phase>` continues to drop every `next:*` label on workflow start and on `bkit:merged`.
- `bkit workflows fail` adds `next:debug` alongside `bkit:failed` ONLY when `--next-step` targets `/bkit-debug`; a non-debug failure of a run that took its lock leaves `next:*` absent, and a failure before the lock keeps the waiting `next:*` (owner's exception, Decision Pause 2026-12-10).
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
| Early build failure after the lock | Keep build and add failed, no next label |
| Failure before the lock (`bkit:plan` + `next:build`) | Keep phase and `next:build`, add failed |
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
| build Failure Path re-runs workflows fail without --next-step on exit 6 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| close next-label writes carry a current label snapshot for the fallback | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |
| workflows fail before the lock keeps the waiting next label | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 9 |
| workflows fail adds next:debug only when --next-step targets /bkit-debug | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 9 |
| auto failure uses issues labels and preserves unrelated labels without next:debug | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 9 |
| update-tracker keeps the waiting next label on a failed issue | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 9 |
| fail --post prints the rule delta and no full set after a failed label read | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 10 |
| issues labels --write --phase=merged prints the rule delta and no full set after a failed read | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 10 |
| workflow-labels-transition fallback applies the delta to one MCP read, else the Step 1 snapshot | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 10 |
| auto failure label fallback reads labels before applying the delta | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 11 |
| Tracker Integration label fallback matches the workflow-labels-transition clause | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 12 |
| workflow-labels-transition fallback writes only the rule additions from an empty snapshot | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 13 |
| phase-start label write keeps the snapshot when labels is null | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 13 |
| auto Linear failure fallback writes labels and state in separate calls | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 14 |
| Take over auto Linear failure fallback writes labels and state in separate calls from TASK 14 | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 15 |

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

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 7 start -->

- [x] **TASK 7:** A build Failure Path that keeps the literal `--next-step="{NEXT_STEP}"` (any Steps 1-6 failure where the agent misses the drop) exits 6 before any write, and the Route sends exit 6 to STOP, so no `workflow-failed` row, no lock release, no `bkit:failed` label and no failure comment are written
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:152` · **Round:** 1
  - **DONE WHEN:** The build Failure Path handles exit 6 the way `.bkit/core/workflows/bkit-ship.md:101` does (clear `NEXT_STEP`, run the `workflows fail` block again without `--next-step`, then route on that exit), so a refused `--next-step` never skips recording the failure, releasing the lock or writing the failed labels; decision row `911-ship-red-ci-next-step-flag` makes that retry part of the `--next-step` caller contract, and this diff makes build a new caller without it.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build Failure Path re-runs workflows fail without --next-step on exit 6` fails on `stepBody(workflow("build"), /Failure Path/)` having no line matching `/exit 6[^\n]*--next-step/` (today exit 6 falls to `Else → step 6`)

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** When the engine cannot read labels (no `BKIT_LINEAR_API_KEY`, `gh` unavailable, a 403), every new close write `issues labels --write --next=<x>` prints `labels: null` because it passes no `--label` snapshot, the fallback is told to omit label writes, and the issue lands In review with no `next:plan|next:build|next:ship` queue label
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-plan.md:506` · **Round:** 1
  - **DONE WHEN:** Each close `--next` write (`.bkit/core/workflows/bkit-design.md:602`, `.bkit/core/workflows/bkit-plan.md:506`, `.bkit/core/workflows/bkit-build.md:1391` and `:1520`, `.bkit/core/workflows/bkit-debug.md:923`) passes `{LABEL_FLAGS}` from a fresh `issues fetch` read (which has its own MCP read fallback), the way every phase start and the ship `--phase=merged` close already do, so a failed engine read still prints a full replacement set that the MCP fallback writes with the queue label; on a successful read the engine still uses the labels it read.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `close next-label writes carry a current label snapshot for the fallback` fails on any rendered github, linear or jira close line matching `issues labels --write --next=` in design, plan, build or debug that lacks `{LABEL_FLAGS}`

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** A failure before the run starts its phase (build Step 1 open blocker at `.bkit/core/workflows/bkit-build.md:482`, ambiguous FID, a lock with no route, or any `/bkit-auto` Step 1 failure through `issues labels --write --failed=on`) now strips the issue's live queue label, so a planned `bkit:plan` + `next:build` issue becomes `bkit:plan` + `bkit:failed` with no `next:*` and drops out of every queue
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

- [x] **TASK 10:** A failed label read on any Failure Path or the ship close makes the MCP fallback overwrite the issue's labels with the Step 1 `--label` snapshot, re-adding a `bkit:auto` kill switch a human removed mid-run
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:648` · **Round:** 1
  - **DONE WHEN:** Owner direction (Decision Pause Q2, `Fix now`, owner 2026-12-10; decision `label-read-failure-applies-rule-delta`): reading the current labels is best effort, and a failed read never stops the run or skips the rule's label changes. Concretely:
    - After a failed engine label read, `bkit workflows fail --post` (`.bkit/core/engine/commands/workflow/workflows.ts:648`) and `bkit issues labels --write` (`.bkit/core/engine/commands/workflow/issues.ts:441`) print `labels: null` with the rule's `add` and `remove` lists, whether or not `--label` was passed. `workflows fail` prints `remove` beside `add`. A successful engine read keeps today's output and write.
    - The shared `workflow-labels-transition` clause (`.bkit/instructions.md` § Clauses, synced with `pnpm instructions:sync` into every carrier, mirrors regenerated) tells the fallback, on `labels: null` with `add`/`remove`: make one read of the issue's labels through the tracker MCP; if it works, write the labels read plus `add` minus `remove`; if it fails, write the Step 1 `--label` snapshot plus `add` minus `remove`; then apply state and board. No further read and no retry loop.
    - `.bkit/core/.bkit/trackers.md` § Interaction catalog fallback cells for `issue-update-review`, `issue-update-failed` and `issue-update-merged` describe the same read-then-delta write per tracker, keeping Linear's `save_issue_label` create-before-write and separate state call.
    - A label a person changed on the tracker since Step 1 (for example a removed `bkit:auto`) survives whenever the fallback's MCP read works; label combinations left by the snapshot write are accepted by the owner.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `fail --post prints the rule delta and no full set after a failed label read` fails on `--label=bkit:build --label=bkit:auto --label=next:ship --next-step=/bkit-debug --post` with every Linear request returning 403 printing a full `labels` set instead of `null` with `add` = `["bkit:failed","next:debug"]` and `remove` = `["next:ship"]`
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `issues labels --write --phase=merged prints the rule delta and no full set after a failed read` fails on `--label=bkit:ship --label=bkit:auto --label=next:ship` with the provider read failing printing `labels` = `["bkit:auto","bkit:merged"]` instead of `null` with `add` = `["bkit:merged"]` and `remove` = `["bkit:ship","next:ship"]`
    - `.bkit/core/engine/tools/instructions.test.ts` `workflow-labels-transition fallback applies the delta to one MCP read, else the Step 1 snapshot` fails on the clause text lacking the MCP read, the read-plus-delta write and the snapshot-plus-delta write, or still saying to omit label writes

<!-- bkit:task 10 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 2 findings

<!-- bkit:task 11 start -->

- [x] **TASK 11:** A `/bkit-auto` Step 1 failure whose engine label read fails (for example a 403 from an expired Linear API key while the MCP works) makes the auto fallback replace every label on the issue with `bkit:failed` alone, wiping the phase, type, `bkit:auto` and waiting `next:*` labels
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-auto.md:88` · **Round:** 2
  - **DONE WHEN:** The `/bkit-auto` Failure Path step 2 (`.bkit/core/workflows/bkit-auto.md:88`-`101`) handles a printed `labels: null` the way the `workflow-labels-transition` clause does: one read of the issue's labels through the tracker MCP, then the GitHub `issue_write` / Linear `save_issue` / Jira `editJiraIssue` fallback writes the labels read plus `add` minus `remove`, never `[{LABELS}]` from the null `labels` and never `add` on its own. The call passes no `--label`, so the engine computes `add` = `["bkit:failed"]` against an empty set (`.bkit/core/engine/commands/workflow/issues.ts:434`-`440`) and every one of those writes replaces the whole label set. The diff changed this line to "(null `labels`: apply `add`/`remove`)", which names no base set, and auto does not carry the **Labels fallback** clause, so this is the replace-from-empty-set wipe that `docs/failures.jsonl` key `1135-label-fallback-replacement-after-failed-read` (HIGH, CLOSED) records as fixed. Mirrors regenerated.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `auto failure label fallback reads labels before applying the delta` fails on the `/bkit-auto` Failure Path step 2 text in `.bkit/core/workflows/bkit-auto.md` lacking a one-read-through-the-tracker-MCP instruction and a "labels read plus `add` minus `remove`" write (today it says only "null `labels`: apply `add`/`remove`" and its three fallbacks write `labels: [{LABELS}]`)

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** An agent that follows `.bkit/workflows.md` § Tracker Integration (the home `.bkit/trackers.md:66` names for "unavailable-label fallback") skips the label write after a failed engine read, so a merged issue keeps `bkit:ship` + `next:ship` and never gets `bkit:merged`, and a failed run never gets `bkit:failed`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.bkit/workflows.md:1453` · **Round:** 2
  - **DONE WHEN:** `.bkit/core/.bkit/workflows.md:1453` (and its installed copy `.bkit/workflows.md:1453`) states the Task 10 behaviour: `issues labels --write` and `workflows fail --post` print `labels: null` with `add` / `remove` after any failed engine read, whether or not `--label` was passed, and the fallback makes one MCP read and writes the labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. The text added by this diff ("has no supplied `--label` snapshot, it prints `labels: null`. Omit fallback label writes in that case") is gone, because it contradicts both the engine (`.bkit/core/engine/commands/workflow/issues.ts:438`-`440` prints null even with `--label`) and the **Labels fallback** header bullet. A same-key row in `docs/knowledge.jsonl` corrects ACTIVE key `tracker-fallback-replacement-needs-authoritative-labels`, whose remediation still reads "omit fallback label writes".
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `Tracker Integration label fallback matches the workflow-labels-transition clause` fails on `.bkit/core/.bkit/workflows.md` § Tracker Integration still containing "Omit fallback label writes" and "has no supplied `--label` snapshot", and lacking the one-MCP-read plus delta write

<!-- bkit:task 12 end -->
<!-- bkit:task 13 start -->

- [x] **TASK 13:** After the phase-start label read fails, the workflow holds the printed `labels: null` as `LABELS` (`.bkit/core/workflows/bkit-build.md:512`; same at design `:178`, plan `:189`, debug `:316`, ship `:228`), so a later Failure Path passes no `--label`; if its fallback MCP read then also fails, the **Labels fallback** writes the empty "Step 1 `--label` snapshot" plus `add`, replacing every label on the issue with `bkit:failed` (and `next:debug`) alone
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/workflows/bkit-build.md:113` · **Round:** 2
  - **DONE WHEN:** Per the owner's direction (b) at Decision Pause 3 (decision `1135-unknown-labels-write-rule-adds-only`): the `workflow-labels-transition` clause in `.bkit/instructions.md` § Clauses names the empty-snapshot branch. When the engine read and the one MCP read both fail and the run holds no `--label` snapshot, the fallback writes the rule-named additions alone (`add`: `bkit:failed`, plus `next:debug` where the rules name it), and on a replace-only tracker that dropping of the other labels is accepted. The phase-start writes in build (`.bkit/core/workflows/bkit-build.md:512`), design (`:178`), plan (`:189`), debug (`:316`) and ship (`:228`) keep the passed-in `--label` snapshot in `LABELS` when the printed `labels` is null, so later Failure Paths still pass it. Wording synced with `pnpm instructions:sync`; mirrors regenerated.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `workflow-labels-transition fallback writes only the rule additions from an empty snapshot` fails on the clause in `.bkit/instructions.md` having no branch for a failed MCP read with an empty or null `--label` snapshot (today it writes "the Step 1 `--label` snapshot plus `add` minus `remove`" unconditionally)
    - `.bkit/core/engine/tools/instructions.test.ts` `phase-start label write keeps the snapshot when labels is null` fails on `.bkit/core/workflows/bkit-build.md` Step 1 sub-step 8 holding `labels` as `LABELS` with no rule for a printed `labels: null`

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** Split the `/bkit-auto` Failure Path Linear fallback into a labels write and a state write
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-auto.md:98`
  - **DONE WHEN:** The `/bkit-auto` Failure Path step 2 Linear fallback writes `labels: [{LABELS_OUT}]` and `state: "{TRACKER_STATE}"` in two `mcp__linear__save_issue` calls, labels first, as `.bkit/core/.bkit/trackers.md:270` and row `issue-update-failed` (`:140`) require, keeping the `save_issue_label` create step, so a Linear team without the review state still gets `bkit:failed`. The workflows text ceiling in `scripts/gate/bkit-text-ceiling.json` holds without being raised; mirrors regenerated.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `auto Linear failure fallback writes labels and state in separate calls` fails on `.bkit/core/workflows/bkit-auto.md` Failure Path step 2 carrying one `mcp__linear__save_issue` call that sets both `labels` and `state`

<!-- bkit:task 14 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Planned tests the build took over

<!-- bkit:task 15 start -->

- [x] **TASK 15:** Take over `auto Linear failure fallback writes labels and state in separate calls` from TASK 14
  - **DONE WHEN:** `.bkit/core/engine/tools/instructions.test.ts` `auto Linear failure fallback writes labels and state in separate calls` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `auto Linear failure fallback writes labels and state in separate calls` fails until the change that contradicts it exists: build-plan-gaps-remediate in group 4 changed the recorded planned test from TASK 14 at blob 44ba635293bd0032611e711ffca43479fabcfd8b

<!-- bkit:task 15 end -->

<!-- bkit:group 5 end -->
