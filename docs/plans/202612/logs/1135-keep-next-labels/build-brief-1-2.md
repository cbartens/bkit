# Brief: group 1 — Orthogonal next:* transitions, workflow handoffs and synchronized documentation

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
  - TASK 2: Add `next:debug` in `bkit workflows fail` strictly when `--next-step` targets `/bkit-debug` — done
  - TASK 3: Wire close next transitions and build Failure Path next step across the five phase workflows — done
  - TASK 4: Align rules, shared instructions, docs and tracker reconciliation with orthogonal next labels — done
  - TASK 5: Rebuild dist, refresh installed mirrors and verify bkit check — open
- Group 2: Verify the Jira label read with the corrected fixture — next
  - TASK 6: Correct the Jira fixture for the existing provider-write case — open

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

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Rebuild dist, refresh installed mirrors and verify bkit check
  - **DEPENDS ON:** 1, 2, 3, 4
  - **READ:** `docs/architecture.md`: generated payload boundaries
  - **READ:** `docs/technology.md`: build output and source/mirror conventions
  - **UPDATE:** `dist/cli.js`: regenerate engine output with pnpm build, including affected compiled modules
  - **UPDATE:** `.bkit/workflows.md`: regenerate installed catalogs, rules and host workflow/prompt mirrors with pnpm tsx .bkit/core/engine/cli.ts upgrade
  - **DONE WHEN:** pnpm build, source CLI upgrade and bkit check report zero drift; affected unit/integration suites pass; built CLI on a fresh scratch consumer shows phase/next handoff and phase-start clearing on disk
  - **TEST FIRST:** n/a — generated build output, rendered mirrors and scratch-consumer verification; behavior tests land in tasks 1–4

<!-- bkit:task 5 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Orthogonal label arithmetic and flags | `.bkit/core/engine/commands/workflow/issues.ts` | `rg -n 'LabelTransition\|transitionLabels\|labelTransition\|issuesCommand'` and reads at the hits | Existing label command and Set-based transition | EXTEND | Add next to its existing contract; retain phase semantics |
| Real CLI label evidence | `.bkit/core/engine/commands/workflow/tracker.integration.test.ts` | Located integration file; read process transport and durable fixture | Existing child-process CLI fixture | EXTEND | Add next-label persistence case using real dispatcher/adapter modules |

## Deviations

Read .agents/rules.md and tmp/manage-1094/worker-rules.md v9. Start the one owner-approved fresh bkit-build #1135 publish=false [skills=false] in this chat. Original issue https://github.com/cbartens/bkit/issues/1135 and verbatim fresh-build decision https://github.com/cbartens/bkit/issues/1135#issuecomment-7550420193. Medium effort; no other worker is building. Current canonical local ref feat/1135-keep-next-labels equals clean dev 5918893224da983dc4dfa222e0f6799d5342048f, contains #1157 and none of the failed implementation. The old archive remains intact at 580fd0771. GitHub verified In progress, bkit:build without bkit:failed, no open blockers. Weekly 88% (cutoff 90), 43 GiB free and two test slots. Start a genuine new run, verify created worktree from this local commit and resumed=false, use new journal/outbox/session. Scope remains the five-task tracker-label change. Before importing ANY prior implementation or test bytes, fresh test writer must independently author corrected named cases: actual auto issues labels failure route, Rules via the Rules parser and Clauses via the Clauses parser, and sorting supported by the project's TypeScript target. Prove the missing behavior red on the clean base with the real commands. Any pre-existing passing behavior must use the workflow’s actual evidence path. Then reuse only scoped implementation known correct from the archived attempt. Preserve existing feature/CI contracts and no test exception or relaxed guard. For the approved word-neutral/ceiling work, stage the actual workflow source before any ordinary ceiling lower; raises stay owner-only. Freeze the local starting SHA for checks that need an explicit local base. Record actual gate evidence and normalize genuine personal paths and private consumer shorthand in all outgoing additions, including fetched extracts and generated logs. This is one fresh held run, not permission for extra unstick episodes, nonshrinking review or a push. If a new out-of-workflow recovery is required, pause and report. Use the ordinary workflow through Step 16 held close. Report stop/candidate to the original manager.
