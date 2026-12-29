# Brief: group 2 — Carry documentation rows, allow planned fixtures and clarify verify wording

Plan: Mechanical First-Verify Failures Implementation Plan

## Why and what

### Context

Issue #1197, v6.4, `publish=false`. Convert `docs/plans/202612/logs/1197-task-groups-fail/build-input-1.md`, applying its Q23 A scope, decision `1197-mechanical-verification-boundaries` and the [Q118 A](https://github.com/cbartens/bkit/issues/1197#issuecomment-8033382464) revision.
Keep six tasks in the issue's two groups. `bkit.workflows.plan.tasks` caps: 5 tasks and 25 `TEST FIRST` tests per group; 10 tests across 3 test files per task.

### Narrative

Fix the six direct causes of mechanical first-verify failures: staged-only generation, swallowed generation failures, omitted changed-file checks, missing documentation brief rows, unavailable planned fixtures and the verifier's missing Threat-model wording. Reuse current checks and locks. Workflow routing and narrower verification remain separate issues.

### Success Criteria

- `refresh --worktree` and `lower --worktree` read unstaged files without `git add`; plain commands retain staged-index behavior. The shipped graph script carries the same option.
- `bkit:generate` formats before upgrade, refreshes mirrors and render snapshots despite instruction-registration findings, then returns non-zero for any failed stage. Missing Graphify produces a notice and skips its stage.
- `steps finish` refuses generation failure, timeout and malformed post-generation `package.json` before committing; failures use the existing `steps-finish-generate` record. Existing workflow and test locks remain effective.
- After the existing source and test locks pass, affected test steps, including takeovers, refresh the graph only when Graphify is available and the consumer declares `bkit:graph:refresh`. Unaffected steps skip the refresh.
- A refresh may change only `docs/capabilities.md` and `DETAILS.md`. Any other output stops the step before commit, even when the script exits successfully.
- The changed-file gate schedules slop, instruction, mirror, graph and Markdown-table checks for their matching inputs, preserving existing lock settings.
- Briefs include matching `Documentation Updates` rows for open tasks. Missing or unmatched sections produce no empty subsection.
- Tests steps accept only the planned `tests/fixtures/` paths named on the current group's open tasks' `CREATE` / `UPDATE` lines; unlisted source or fixture edits still return exit 15.
- Verify wording sends adversarial-only spellings outside `DONE WHEN` / `TEST FIRST` to `Notes`; explicitly named requirements still block when unmet. Task 6 changes wording and its shape assertion only, with required register/catalog generation.

### Out of Scope

- Changing `bkit-build.md` multi-step workflow routing (short-circuiting Step 7 `FAIL` / Step 8 pre-verify checks before Opus verify, and running `build-holistic-gate` before Step 10 Opus holistic verify) — split into [#1271 — Route mechanical build failures to fix before Opus verify](https://github.com/cbartens/bkit/issues/1271) (`v6.5`, `next:plan`).
- Narrowing verify scope on post-fix re-checks or post-challenge holistic verifies — tracked in [#1236 — Build verify: narrower re-checks and post-challenge holistic checks](https://github.com/cbartens/bkit/issues/1236) (`v6.5`, `next:design`).
- Model or effort changes for verify helpers — tracked in [#1202 — Investigate lower effort and cheaper models in workflow loops](https://github.com/cbartens/bkit/issues/1202).

### Sensitive-file changes

**Sensitive-file changes:**
- `scripts/graphify/bkit-graphify.sh` — Add `refresh --worktree` for unstaged edits. Keep plain `refresh` staged. Update only `docs/capabilities.md` and `DETAILS.md`.
- `.bkit/templates/scripts/graphify/bkit-graphify.sh` — Mirror that refresh option and its limits.
- `scripts/gate/bkit-text-ceiling.mjs` — Add `lower --worktree` for working-tree counts. Keep plain `lower` staged and preserve refusal of increases.
- `package.json` — In `bkit:generate`, format sources before `pnpm bkit upgrade`. Run upgrade and refresh render snapshots even after `instructions:sync` findings. Use `refresh --worktree` when Graphify is installed. Return nonzero for any failed stage.
- `.bkit/core/engine/commands/workflow/steps.ts` — Bound code-step generation. Record failure, timeout or malformed post-generation `package.json` under `steps-finish-generate` and stop before commit. After source and test locks pass, refresh only test steps that change graph inputs, including takeovers, through a declared `bkit:graph:refresh` with Graphify available. Refuse failed refreshes or changes outside the two graph outputs. In `sourceTouched`, allow `build-plan-tests` to create or update only the exact `tests/fixtures/` paths on current-group open tasks’ `CREATE` / `UPDATE` lines alongside planned tests. Keep exit 15 for unlisted edits.
- `scripts/gate/bkit-gate-changed.mjs` — Have `planChanged` schedule `bkit:slop:delta` for code, the instructions dry-run and `bkit check` for agent sources, templates or hooks, `bkit:graph:check` for engine TypeScript and `format:tables:check` for changed tracked Markdown. Have `runCli` execute those checks and propagate failures. Skip the graph check with a notice when Graphify is absent.
- `.bkit/core/engine/commands/workflow/steps.test.ts` — Pending confirmation. Task 2 updates only the six existing cases and shared helper mapped in the matrix, and adds only its seven planned `steps.test.ts` cases named in its `TEST FIRST` and the Derived Test Matrix. Task 5 adds only its planned fixture case.
- `.bkit/core/engine/commands/workflow/context.ts` — Pending confirmation. Select documentation rows for open tasks and referenced docs within the existing brief budget. Omit empty sections.
- `.bkit/core/engine/commands/workflow/context.test.ts` — Pending confirmation. Add only Task 4’s three selection and omission cases.
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` — Pending confirmation. Assert only Task 6’s wording and explicit limits.
- `dist/commands/workflow/steps.js` — Pending confirmation. Compile only the Task 2 and 5 changes to `steps.ts`.
- `dist/commands/workflow/context.js` — Pending confirmation. Compile only Task 4’s brief change.
- `.bkit/core/prompts/bkit-build-plan-tests.md` — Pending confirmation. Describe only the exact Task 5 fixture allowance.
- `.bkit/core/prompts/bkit-build-plan-verify.md` — Pending confirmation. Apply Task 6’s `Notes` rule only outside explicit `DONE WHEN` / `TEST FIRST` requirements.
- `.bkit/core/.bkit/prompts.md` — Pending confirmation. Update only those two catalog entries.
- `.bkit/instructions.md` — Pending confirmation. Register only their changed lines. Preserve shared clauses.
- `.bkit/prompts.md` — Pending confirmation. Regenerate only the catalog changes and refresh this path’s existing hash.
- `scripts/gate/bkit-text-ceiling.json` — Pending confirmation. Lower only `prompts` through the prescribed command when the staged total falls. Keep reasons and other ceilings unchanged.
- `.claude/agents/bkit-build-plan-tests.md` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.claude/agents/bkit-build-plan-verify.md` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.cursor/agents/bkit-build-plan-tests.md` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.cursor/agents/bkit-build-plan-verify.md` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.opencode/agents/bkit-build-plan-tests.md` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.opencode/agents/bkit-build-plan-verify.md` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.codex/agents/bkit-build-plan-tests.toml` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.codex/agents/bkit-build-plan-verify.toml` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.agents/plugins/bkit/agents/bkit-build-plan-tests.md` — Pending confirmation. Regenerate only this prompt copy.
- `.agents/plugins/bkit/agents/bkit-build-plan-verify.md` — Pending confirmation. Regenerate only this prompt copy.
- `.bkit/core/.bkit/workflows.md` — Pending confirmation. Task 5 only: in the § Test-first `Write (Step 7, per group)` row, say that `steps finish --step=build-plan-tests` accepts the exact `tests/fixtures/` files the group's open tasks name on `CREATE` / `UPDATE` lines. Keep exit 15 for every other file.
- `.bkit/workflows.md` — Pending confirmation. Regenerate only Task 5's sentence from `.bkit/core/.bkit/workflows.md` and refresh this path's existing hash.
- `.bkit/core/.bkit/templates.md` — Pending confirmation. Task 1 only: in the `pnpm bkit:graph:refresh` row, add the explicit `refresh --worktree` mode. Keep the staged default.
- `.bkit/templates.md` — Pending confirmation. Regenerate only Task 1's row from `.bkit/core/.bkit/templates.md` and refresh this path's existing hash.
- `.bkit/version` — Pending confirmation. Update only eleven existing `canonicalHashes` keys: the catalog, the eight hashed prompt paths above, `.bkit/workflows.md` and `.bkit/templates.md`. Take every value from the tree rebased onto `dev`. Four of the nine keys moved on `dev` at `f483e8207`: `.bkit/prompts.md`, `.opencode/agents/bkit-build-plan-verify.md`, `.codex/agents/bkit-build-plan-tests.toml` and `.codex/agents/bkit-build-plan-verify.toml`. Add no plugin or template hashes. Preserve all other fields.

## Where it fits

- Group 1: Fix working-tree generation, finish failures and changed-file checks — done
  - TASK 1: Add worktree graph refresh and ceiling lowering — done
  - TASK 2: Correct generation ordering and refuse failed or stale finish output — done
  - TASK 3: Add the omitted changed-file checks — done
  - TASK 7: Correct the staged-blob check in Task 1's worktree-lowering test — done
- Group 2: Carry documentation rows, allow planned fixtures and clarify verify wording — this group
  - TASK 4: Include matching Documentation Updates in group briefs — done
  - TASK 5: Permit exact planned test fixtures in the tests step — done
  - TASK 6: Add the verify Threat-model wording and its shape assertion — done
  - TASK 8: Restore the prompt wording cut to fit the prompts ceiling — open

## The work

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Restore the prompt wording cut to fit the prompts ceiling
  - **READ:** `.bkit/authoring.md`: applicable All Agent-Read Files, Prompts and Workflows and Before You Save sections before editing the prompts.
  - **READ:** `.bkit/instructions.md`: inspect applicable shared clauses with instructions:show.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: restore, word for word as on `dev`, the Step 4 line "Each entry ends `— Fixable: true` or `— Fixable: false`." and the full Step 6 group-gate bullet ("…names it, because the workflow routes that gate. The holistic gate and the final run cover it after the last group."). Keep Task 6's added Notes line.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: restore, word for word as on `dev`, "; the rest of each block says what the test is for", "as the state says" and the Mandate sentence "A test that imports a module not on disk yet is the normal shape of your work; the code step writes that module after you, and the engine proves each test red before it starts." Keep Task 5's `tests/fixtures/` allowance clause.
  - **UPDATE:** `.bkit/instructions.md`: register the restored wording through preview/sync, so it matches both prompts.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: set the `prompts` ceiling back to `dev`'s 86042 and keep its `reason`; never raise it, because only the owner raises a ceiling.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: assert the restored verify and tests prompt wording only.
  - **DEPENDS ON:** 5, 6
  - **DONE WHEN:** `git diff dev...HEAD` on `.bkit/core/prompts/bkit-build-plan-verify.md` shows only Task 6's added Notes line, and on `.bkit/core/prompts/bkit-build-plan-tests.md` only Task 5's `tests/fixtures/` allowance clause; the `prompts` ceiling is 86042; the planned shape test, instructions.test.ts, instructions-coverage.test.ts and bkit check pass, with generated mirrors re-rendered. The text ceiling check may stay over 86042 until the owner runs `pnpm bkit:text:ceiling update`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan-verify and plan-tests prompts keep the Fixable entry line and the wording restored after Task 6` fails on the verify prompt lacking "Each entry ends `— Fixable: true` or `— Fixable: false`." and the tests prompt lacking "the engine proves each test red before it starts".

<!-- bkit:task 8 end -->

### Earlier tasks this group depends on

- TASK 5 (group 2, done): Permit exact planned test fixtures in the tests step — `.bkit/core/engine/commands/workflow/steps.ts`, `.bkit/core/prompts/bkit-build-plan-tests.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/workflows.md`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`, `.bkit/core/engine/commands/workflow/steps.test.ts`
- TASK 6 (group 2, done): Add the verify Threat-model wording and its shape assertion — `.bkit/core/prompts/bkit-build-plan-verify.md`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/.bkit/prompts.md`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Fixture instruction | `.bkit/core/prompts/bkit-build-plan-tests.md` | Scoped `rg -l 'fixtures'`; read Mandate | Existing tests-only contract | EXTEND | Clarify the authorized exception without widening other files; TASK 5. |
| Verify Threat-model wording | `.bkit/core/prompts/bkit-build-plan-verify.md` | Scoped `rg -l 'plan-verify'`; read task checks and current threat rule | Existing task verification and Notes | EXTEND | Add the issue's wording only; TASK 6. |
