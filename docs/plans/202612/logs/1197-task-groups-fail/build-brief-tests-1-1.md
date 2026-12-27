# Brief: group 1 — Fix working-tree generation, finish failures and changed-file checks (tests)

Plan: Mechanical First-Verify Failures Implementation Plan

## Why and what

### Context

Issue #1197, v6.4, `publish=false`. Convert `docs/plans/202612/logs/1197-task-groups-fail/build-input-1.md`, applying its newest Q23 A scope and decision `1197-mechanical-verification-boundaries`.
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

**Sensitive-file changes:** None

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
  - **DONE WHEN:** Both worktree commands update outputs from unstaged edits without git add; defaults remain staged, growth still refuses, only the two graph documents change, and all four TEST FIRST cases plus affected existing tests pass.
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
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: exercise real temporary repositories and generation/refresh subprocesses, checking HEAD, package diagnostics, failure records, locks and the exact graph footprint.
  - **UPDATE:** `.bkit/core/engine/audits/repo/package-json.test.ts`: assert pipeline order and execute the declared command in isolated fixtures with controlled external commands, retaining real shell/filesystem effects.
  - **UPDATE:** `docs/deferrals.jsonl`: close `1051-build-code-step-challenge-low-bkit-core-engine-commands-workflow-steps-ts-1426`, `1140-graph-refresh-worktree-vs-staged-index-in-bkit-generate`, `1051-build-code-step-review-low-bkit-core-engine-commands-workflow-steps-ts-1861` and `1051-build-code-step-review-low-bkit-core-engine-commands-workflow-steps-ts-1592` through existing ledger tooling after verification.
  - **UPDATE:** `docs/failures.jsonl`: close `build-takeover-tests-leave-capability-graph-stale` with evidence that takeover edits refresh the graph.
  - **READ:** `docs/failures.jsonl`: check the evidence for `steps-finish-bkit-generate-exit-1-flaky` and report whether instruction sync caused the exit. Leave the row `TRIAGED` unless a regression test reproduces the cause and a deterministic fix lands. A successful retry or a refusal to commit is insufficient.
  - **READ:** `.agents/rules.md`: follow § Verify before complete. Run `pnpm build` in this worktree. From a fresh scratch consumer with Graphify available and no refresh script, run `node` with the absolute path to this worktree's `dist/cli.js` and the `TESTS` arguments from `steps.test.ts`. Check the commit and working tree for the planned test edit and no graph changes.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit check` passes after commit formatting. Sync findings allow the required renders and still fail generation. Finish refuses failed, timed-out or malformed generation before commit, records the existing friction key and identifies an unparseable package for both HEAD shapes. Affected normal and takeover steps refresh after locks and reject unexpected outputs. Unaffected steps skip refresh. All nine TEST FIRST cases, affected existing tests and the scratch consumer check pass. The four deferrals and takeover failure have verified fixes. The generator exit has an evidence-based assessment and may remain `TRIAGED`.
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

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `refresh --worktree` rebuilds capabilities and DETAILS from unstaged edits instead of HEAD | Integration | `tests/shell/bkit-graphify-refresh.bats` | TASK 1 |
| `lower --worktree` lowers ceilings from unstaged text without git add | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | TASK 1 |
| Worktree graph refresh preserves plain staged behavior and changes only the two graph documents | Integration | `tests/shell/bkit-graphify-refresh.bats` | TASK 1 |
| Worktree ceiling mode preserves plain staged behavior and refuses increases | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | TASK 1 |
| Failed generation leaves finish uncommitted with its existing failure record | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Generation formats before upgrade and continues upgrade/snapshots after instruction-sync findings, returning failure overall | Unit with real temporary shell/filesystem boundary | `.bkit/core/engine/audits/repo/package-json.test.ts` | TASK 2 |
| Malformed post-generation package metadata refuses with a parse diagnostic for both HEAD workflow shapes | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Generation timeout uses the same refusal and friction path without a commit | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Affected normal and takeover test steps refresh after current locks, with exactly two graph outputs; unaffected steps do not refresh | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| A successful refresh that writes a third file stops the step before commit | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| With Graphify available, an affected test step runs only a declared refresh script and succeeds without one | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Test-step refresh skips absent Graphify and reports refresh failure before a stale commit | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Generate preserves current lock environment and skips absent Graphify with a notice | Unit with real temporary shell/filesystem boundary | `.bkit/core/engine/audits/repo/package-json.test.ts` | TASK 2 |
| Matching changed files schedule instructions, mirror, graph, slop and Markdown table checks | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | TASK 3 |
| Gate CLI executes selected stages and reports their failures | Unit with real temporary subprocess/filesystem boundary | `scripts/gate/bkit-gate-changed.test.mjs` | TASK 3 |
| Gate skips graph check with a notice when Graphify is absent and avoids checks for unrelated files | Unit with real temporary subprocess/filesystem boundary | `scripts/gate/bkit-gate-changed.test.mjs` | TASK 3 |
| Tests finish accepts current-group open-task CREATE/UPDATE fixtures and keeps exit 15 for other source or fixture edits | Unit with real temporary Git/filesystem boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 5 |

## Deviations

publish=false
