# Brief: group 1 — Fix working-tree generation, finish failures and changed-file checks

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

- Group 1: Fix working-tree generation, finish failures and changed-file checks — this group
  - TASK 1: Add worktree graph refresh and ceiling lowering — open
  - TASK 2: Correct generation ordering and refuse failed or stale finish output — open
  - TASK 3: Add the omitted changed-file checks — open
- Group 2: Carry documentation rows, allow planned fixtures and clarify verify wording — next
  - TASK 4: Include matching Documentation Updates in group briefs — open
  - TASK 5: Permit exact planned test fixtures in the tests step — open
  - TASK 6: Add the verify Threat-model wording and its shape assertion — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add worktree graph refresh and ceiling lowering
  - **READ:** `docs/architecture.md`: package and generated-output boundaries.
  - **READ:** `docs/technology.md`: shell, Node and package-script conventions.
  - **READ:** `docs/testing.md`: temporary repositories, runners and test-first contracts.
  - **UPDATE:** `scripts/graphify/bkit-graphify.sh`: add `refresh --worktree`, preserving staged default, existing non-generated document text and exactly `docs/capabilities.md` / `DETAILS.md` as generated graph outputs.
  - **UPDATE:** `.bkit/templates/scripts/graphify/bkit-graphify.sh`: mirror the authorized worktree refresh option and usage.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.mjs`: add `lower --worktree`; keep staged default, current refusal rules and owner-only ceiling raises.
  - **UPDATE:** `tests/shell/bkit-graphify-refresh.bats`: add worktree regressions using real temporary Git/filesystem operations; retain staged cases.
  - **UPDATE:** `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`: cover unstaged lowering, default staged selection and refusal of growth using the existing fixture runner.
  - **UPDATE:** `docs/capabilities.md`: regenerate its existing generated region when graph inputs change.
  - **UPDATE:** `DETAILS.md`: regenerate its graph embed from the same tree.
  - **UPDATE:** `docs/testing.md`: in the `Text ceiling` bullet, where it says `lower` and `update` count the files as staged in the index, add the explicit `lower --worktree` mode that counts the files on disk. Keep the staged default for plain `lower`.
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: in the `pnpm bkit:graph:refresh` row, which says the refresh reads the staged files, add the explicit `refresh --worktree` mode. Keep the staged default.
  - **UPDATE:** `.bkit/templates.md`: regenerate the installed copy from `.bkit/core/.bkit/templates.md` and refresh its `.bkit/version` hash.
  - **DONE WHEN:** Both worktree commands update outputs from unstaged edits without git add; defaults remain staged, growth still refuses, only the two graph documents change, and all four TEST FIRST cases plus affected existing tests pass. `docs/testing.md` and both `templates.md` copies describe the worktree modes beside the staged defaults.
  - **TEST FIRST:**
    - `tests/shell/bkit-graphify-refresh.bats` `refresh --worktree reflects unstaged code edits instead of reverting to HEAD` fails on the generated register retaining the staged code instead of the unstaged edit.
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `lower --worktree updates ceilings from unstaged prompt edits without git add` fails on the saved ceiling retaining the staged word count.
    - `tests/shell/bkit-graphify-refresh.bats` `worktree refresh preserves staged defaults and writes only graph documents` fails on worktree output using staged input instead of updating capabilities and DETAILS from disk.
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `worktree lower preserves staged defaults and refuses increases` fails on the explicit mode ignoring the lower disk count while the staged default stays unchanged.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Correct generation ordering and refuse failed or stale finish output
  - **READ:** `.husky/pre-commit`: align source formatting before rendering with lint-staged.
  - **READ:** `docs/architecture.md`: keep producer tooling behind package scripts.
  - **READ:** `docs/technology.md`: build/output conventions and current lock wrappers.
  - **READ:** `docs/security.md`: preserve current workflow, source and test locks.
  - **READ:** `docs/observability.md`: retain existing step diagnostics and friction reporting.
  - **READ:** `docs/testing.md`: real temporary Git/process fixtures and test-first ownership.
  - **UPDATE:** `package.json`: format sources before upgrade; continue upgrade and render snapshot refresh after instruction-sync findings while retaining non-zero overall status; use graph refresh worktree mode only when Graphify is available and preserve current lock settings.
  - **UPDATE:** `finish` in `.bkit/core/engine/commands/workflow/steps.ts`: stop before committing failed generation; bound generation time; explicitly reject malformed working package.json after generation for both HEAD workflow shapes; use the existing failure record and retain workflow restoration and locks.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: after the existing locks pass, run `bkit:graph:refresh` only for normal or takeover test steps that change graph inputs when Graphify is available and the consumer declares the script.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: compare the tree immediately before and after refresh to distinguish generated changes from the planned test edits. Refuse a failed refresh or any change outside `docs/capabilities.md` and `DETAILS.md` before committing.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: reconcile the six existing matrix cases in place (line numbers at `c9707f208`). Rename misleading titles and `landsDespiteFailedGenerate` to describe refusal. Keep all nine planned tests intact.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: report `generate=failed`, the original verdict, the child exit / signal / error and the last 20 output lines. Preserve one `steps-finish-generate/<step>` record per failure with journaling enabled. Correct the stale landing claim in diagnostics, friction detail and command help.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: for each refusal assert nonzero finish, unchanged HEAD and byte-identical status, no completion row or commit, retained source edits and failure evidence. Keep `generate-boom` and one friction row in the shared helper. Use real temporary Git and subprocesses. Repair generation in the fixture and finish the same attempt once, checking current output, one commit and one completion with the original verdict. Keep existing routing and attempt limits.
  - **READ:** `.bkit/core/engine/commands/workflow/steps.ts`: preserve package restoration before returning. Keep exit 13 and original bytes or structured restoration where applicable, including explicit `EISDIR` / `EACCES` write failures. Preserve parse diagnostics, independent hook exit 8, source and test locks and their existing assertions. Use the existing failure path for ordinary generation refusals without adding an exit code or automatic retry.
  - **UPDATE:** `.bkit/core/engine/audits/repo/package-json.test.ts`: assert pipeline order and execute the declared command in isolated fixtures with controlled external commands, retaining real shell/filesystem effects.
  - **UPDATE:** `docs/deferrals.jsonl`: close `1051-build-code-step-challenge-low-bkit-core-engine-commands-workflow-steps-ts-1426`, `1140-graph-refresh-worktree-vs-staged-index-in-bkit-generate`, `1051-build-code-step-review-low-bkit-core-engine-commands-workflow-steps-ts-1861` and `1051-build-code-step-review-low-bkit-core-engine-commands-workflow-steps-ts-1592` through existing ledger tooling after verification.
  - **UPDATE:** `docs/failures.jsonl`: close `build-takeover-tests-leave-capability-graph-stale` with evidence that takeover edits refresh the graph.
  - **READ:** `docs/failures.jsonl`: check the evidence for `steps-finish-bkit-generate-exit-1-flaky` and report whether instruction sync caused the exit. Leave the row `TRIAGED` unless a regression test reproduces the cause and a deterministic fix lands. A successful retry or a refusal to commit is insufficient.
  - **READ:** `.agents/rules.md`: follow § Verify before complete. Run `pnpm build` in this worktree. From a fresh scratch consumer with Graphify available and no refresh script, run `node` with the absolute path to this worktree's `dist/cli.js` and the `TESTS` arguments from `steps.test.ts`. Check the commit and working tree for the planned test edit and no graph changes.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit check` passes after commit formatting. Sync findings allow the required renders and still fail generation. Finish refuses failed, timed-out or malformed generation before commit, records the existing friction key and identifies an unparseable package for both HEAD shapes. Affected normal and takeover steps refresh after locks and reject unexpected outputs. Unaffected steps skip refresh. All nine TEST FIRST cases, the six existing refusal and recovery cases, other affected tests and the scratch consumer check pass. The four deferrals and takeover failure have verified fixes. The generator exit has an evidence-based assessment and may remain `TRIAGED`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses failing bkit:generate instead of silently landing stale outputs` fails on finish committing stale output after generation exits 1.
    - `.bkit/core/engine/audits/repo/package-json.test.ts` `bkit:generate formats before upgrade and keeps running upgrade when instructions:sync exits non-zero` fails on rendering being skipped after sync findings or reading sources before formatting.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish rejects malformed post-generation package for both HEAD workflow shapes` fails on a broken package being committed or reported as a workflow-key change instead of a parse failure.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish bounds generation and records timeout without committing` fails on an unbounded generation call or a timed-out generation reaching commit without its failure record.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `affected normal and takeover tests refresh exactly two graph outputs after existing locks` fails on changed test inputs leaving the graph stale or an unaffected step causing an extra refresh.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses a third output from a successful graph refresh` fails unless the refresh runs, writes both graph documents and an extra file, exits zero and finish returns non-zero with HEAD unchanged.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish skips an undeclared graph refresh script with Graphify available` fails unless two otherwise identical affected steps both commit the planned test edit. Assert one refresh and updated graph files with the script, and no invocation attempt or graph changes without it.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `test graph refresh skips missing Graphify and refuses failed refresh` fails on absent Graphify breaking finish or failed refresh allowing a stale commit.
    - `.bkit/core/engine/audits/repo/package-json.test.ts` `generate retains lock settings and skips missing Graphify with a notice` fails on the generated pipeline dropping lock settings or treating absent Graphify as a failing stage.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Add the omitted changed-file checks
  - **READ:** `docs/technology.md`: existing script names and tool ownership.
  - **READ:** `docs/testing.md`: affected checks, existing locks and script-runner fixtures.
  - **UPDATE:** `planChanged` in `scripts/gate/bkit-gate-changed.mjs`: schedule slop delta for changed code, instructions dry-run and bkit check for agent sources/templates/hooks, graph check for engine TypeScript and table formatting for changed tracked Markdown.
  - **UPDATE:** `runCli` in `scripts/gate/bkit-gate-changed.mjs`: execute selected stages through current checks and locks, propagate failures, and skip graph check cleanly with a notice when Graphify is absent.
  - **UPDATE:** `scripts/gate/bkit-gate-changed.test.mjs`: extend stage selection and CLI regressions using real temporary subprocess/filesystem fixtures with controlled external commands.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** Matching changes trigger the five checks and expose slop, mirror, instruction, graph and table drift before verify; unrelated changes avoid extra stages, missing Graphify skips cleanly, and all three TEST FIRST cases plus affected existing tests pass.
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files` fails on the matching stage being absent from the selected plan.
    - `scripts/gate/bkit-gate-changed.test.mjs` `changed gate executes selected checks and propagates failures` fails on selected mechanical checks not running or their failure being reported as success.
    - `scripts/gate/bkit-gate-changed.test.mjs` `changed gate skips missing Graphify and avoids unrelated stages` fails on missing Graphify failing the gate or unrelated files triggering extra checks.

<!-- bkit:task 3 end -->

Reuse Inventory rows left out: 7; Architecture entries left out: 0 — read them in docs/plans/202612/1197-task-groups-fail-plan.md § Reuse Inventory and § Architecture & Component Changes.
