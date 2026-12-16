# Brief: group 1 — Drop fix-loop strategy labels across engine, workflows, prompts, and docs

Plan: Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels Implementation Plan

## Why and what

### Narrative

A fix agent is told one thing: whether this is the first attempt or a retry, and every retry follows one rule. When the plan or the problem is wrong, the retry agent returns `BLOCKED —` with the reason and the orchestrator's loop or decision pause surfaces the step-back choice to the owner without an extra advisor agent.

### Success Criteria

1. No workflow passes a strategy label, and no prompt requires or emits a `Strategy` header or `Strategy` table column.
2. A retry prompt tells the agent to name why each earlier attempt failed, not to repeat it, and to return `BLOCKED —` with the reason when the plan or the problem is wrong, handing step-back decisions to the orchestrator's loop or decision pause.
3. `.agents/context.md` triggers the `web` context-fetch block on every retry round (`attempt > 1`) or when `DEBUG_MODE` = `SOAK`, without referencing strategy labels.
4. A run that started with strategy labels in `status.jsonl` (including `step-done` `strategy` fields and `decision-counts` `loop.progress` strategy fields) resumes, routes, and summarises cleanly after the upgrade without rewriting existing log files.
5. `strategy`, `nextStrategy`, `lastStrategy`, `finalSpent`, `--strategy`, and `--require=strategy` are removed from engine CLI outputs, flags, and telemetry writers, so a missing `Strategy` field can never fail a diagnosis or remediation step.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Short-circuiting Build Steps 13–14 and Debug Steps 6–7 directly to **Decision Pause** or **Loop Question** on `BLOCKED —` without running `@bkit-debug-failure-remediate` and a test round | `Exempt` — logging `BLOCKED —` with zero source edits already triggers `codeChanged = false` (`trend = stuck`) on the existing loop check (`Q1b=A`), so early workflow branch short-circuiting only saves a turn and is not required by any `Success Criteria` or `Derived Test Matrix` row | Separate workflow-routing improvement issue |
| Removing the now-unused `--fix` CLI flag from `bkit counters progress` | `Exempt` — keeping `--fix` accepted preserves CLI compatibility with `bkit-build.md:1192`, `bkit-debug.md:143`, `decisions.ts:509`, and `workflow-shape.test.ts:2802,2812` while all strategy fields are removed | Separate CLI flag cleanup cycle |
| Re-scoping `#1067` (`Engine writes the fix strategy and checks that code steps changed code`) to drop its strategy-label slice | `Exempt` — `#907` removes strategy labels in bkit first; updating `#1067`'s issue scope and implementation belongs to `#1067`'s own workflow cycle | `#1067 — Engine writes the fix strategy and checks that code steps changed code` (https://github.com/cbartens/bkit/issues/1067) |
| Re-evaluating `/design`, `/plan`, and `/debug` model pins and rewriting the `/design` and `/plan` `Role` cells in `.bkit/core/.bkit/prompts.md` beyond removing `/debug`'s retired `Standard / Pivot / Final escalation` text | `Exempt` — `#907` removes retired strategy-label wording on `.bkit/core/.bkit/prompts.md:215,269`, while the broader orchestrator-pin and `Role`-column rewrite spans `/design` and `/plan` outside fix-loop strategy labels | Existing open `docs/failures.jsonl` row `prompts-orchestrator-table-role-names-agent-work` |

## Where it fits

- Group 1: Drop fix-loop strategy labels across engine, workflows, prompts, and docs — this group
  - TASK 1: Replace `repeatStrategy` with `repeatTests` in `ledgers/status.ts` and drop strategy fields from `bkit status route`, `bkit counters progress`, and `bkit decisions counts` / `pauseDisplay` — open
  - TASK 2: Remove fix-loop `Strategy` from workflows, specialist and utility prompts, `.bkit/core/.agents/context.md`, and `.bkit/instructions.md`, lower `scripts/gate/bkit-text-ceiling.json`, and update workflow, notation, and instruction tests — open
  - TASK 3: Remove `--strategy`, header `Strategy`, and `Step["strategy"]` from `steps.ts` and `ledgers/status.ts`, and update step and workflow integration tests — open
  - TASK 4: Remove `--strategy` from `bkit issues comment` and `strategy` from `run-facts.ts` `gapsRemediate` — open
  - TASK 5: Update `.bkit` catalogs and `docs/testing.md`, sync CLI and instruction catalogs, rebuild `dist/`, refresh `docs/capabilities.md`, `DETAILS.md`, and render snapshots, and re-render all host mirrors — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Replace `repeatStrategy` with `repeatTests` in `ledgers/status.ts` and drop strategy fields from `bkit status route`, `bkit counters progress`, and `bkit decisions counts` / `pauseDisplay`
  - **READ:** `docs/architecture.md`: engine command and ledger boundaries
  - **READ:** `docs/data-schema.md`: `status.jsonl` compatibility rules
  - **READ:** `docs/testing.md`: unit test conventions for `status.test.ts`, `counters.test.ts`, and `decisions.test.ts`
  - **READ:** `fixTestStep` in `.bkit/core/engine/commands/workflow/loops.ts`: fix-loop test-step lookup
  - **UPDATE:** `repeatStrategy` in `.bkit/core/engine/ledgers/status.ts`: replace `repeatStrategy` with `repeatTests(rows, workflow, step, current): string[]` returning only repeated failing test names (retaining `Step["strategy"]` and `Strategy` until Task 3 updates `steps.ts`)
  - **UPDATE:** `lastDoneStepAllRuns` in `.bkit/core/engine/ledgers/status.ts`: delete dead helper once `status.ts` and `counters.ts` stop reading prior-run strategy
  - **UPDATE:** `DecisionCountsLoop` in `.bkit/core/engine/ledgers/status.ts`: remove `lastStrategy`, `nextStrategy`, and `finalSpent` from `progress`
  - **UPDATE:** `STRATEGIES` in `.bkit/core/engine/commands/workflow/status.ts`: remove `STRATEGIES`, remove `"strategy"` from `ROUTE_FIELDS`, remove `strategy` and `nextStrategy` from `route` output and help, remove `lastDoneStepAllRuns` import, and wire `repeatTests` directly
  - **UPDATE:** `LoopProgress` in `.bkit/core/engine/commands/workflow/counters.ts`: remove `lastStrategy`, `nextStrategy`, and `finalSpent` from `LoopProgress`, `loopProgress`, and `counters progress` output help, prefix `_fix: string` and drop unused `fixes` while keeping `--fix` accepted on the CLI, and remove unused `repeatStrategy` / `lastDoneStepAllRuns` / `fixTestStep` / `gatedCheckStep` imports
  - **UPDATE:** `pauseDisplay` in `.bkit/core/engine/commands/workflow/decisions.ts`: remove the `Strategy:` line from `## Progress` and omit `lastStrategy`, `nextStrategy`, and `finalSpent` when writing `decision-counts` rows
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.test.ts`: add the planned tests and update existing `strategy` / `nextStrategy` assertions to `repeatTests`-only while retaining legacy `strategy`-row resume and route coverage
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: add the planned test and update existing `loopProgress` expectations
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: add the planned test and update `decision-counts` expectations
  - **DONE WHEN:** `repeatTests` in `.bkit/core/engine/ledgers/status.ts` returns `string[]` and `lastDoneStepAllRuns` is removed, `bkit status route` emits `repeatTests` with no `strategy` or `nextStrategy` keys and rejects `--require=strategy`, legacy `status.jsonl` rows carrying `strategy` fold and resume with exit 0, `bkit counters progress` and `bkit decisions counts` emit no `lastStrategy`, `nextStrategy`, or `finalSpent` keys while `--fix` stays accepted, `pauseDisplay` prints no `Strategy:` line (including on legacy `decision-counts` rows), and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route returns repeatTests without strategy or nextStrategy fields` fails on `strategy` or `nextStrategy` still appearing in `status route` output
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route rejects --require=strategy as an unknown field` fails on `--require=strategy` still being accepted instead of exiting with a usage error
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route and status resume read legacy status rows carrying strategy cleanly` fails on `strategy` or `nextStrategy` still being emitted when routing over legacy rows
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loop progress omits lastStrategy, nextStrategy, and finalSpent` fails on `counters progress` JSON still containing `lastStrategy`, `nextStrategy`, or `finalSpent`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly` fails on `decision-counts` `loop.progress` containing strategy keys or `## Progress` containing `Strategy:`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Remove fix-loop `Strategy` from workflows, specialist and utility prompts, `.bkit/core/.agents/context.md`, and `.bkit/instructions.md`, lower `scripts/gate/bkit-text-ceiling.json`, and update workflow, notation, and instruction tests
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Prompts Only, § Workflows Only, § Docs
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection for `context=web`
  - **READ:** `docs/testing.md`: markdown-invariant test conventions
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: drop `strategy` from `**Status:**`, hold `repeatTests` only without `--require=strategy` or `Strategy` in Steps 9, 10, and 13, add `glob docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md` and `glob docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-*-log.md` to Step 13 `Read:`, drop `--strategy={STRATEGY}` in Step 13 `steps finish`, drop strategy read and `Strategy` in Step 14, remove strategy gate checkboxes, and update Gate 14 `Source files modified` via `workflow-gate-source-modified`
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: drop `strategy` from `**Status:**`, hold `repeatTests` only without `--require=strategy`, `--strategy`, or `Strategy` in Step 6, drop Step 7 sub-step 1 strategy read and `Strategy` in Context, remove strategy gate checkboxes, and update Gates 7 and 8 `Source files modified` via `workflow-gate-source-modified`
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: remove `, strategy (STANDARD|PIVOT|FINAL)` from `**Status:**`
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: remove `, strategy (STANDARD|PIVOT|FINAL)` from `**Status:**`
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: remove `, strategy (STANDARD|PIVOT|FINAL)` from `**Status:**`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: replace `STANDARD / PIVOT / FINAL` with the first-attempt vs retry rule (for `Repeat tests` or previously attempted gaps: name why earlier attempts failed, do not repeat, log `BLOCKED — Gap {N}: … — {reason}` when the plan or problem is wrong) and remove `Strategy` from Process and Output format
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-diagnose.md`: replace `STANDARD / PIVOT / FINAL` with the first-attempt vs retry rule (`Prior Attempts Reviewed`, no repeat without new evidence, write `BLOCKED — {reason}` in `Recommended Remediation` with `Verdict: FAIL` when the plan or problem is wrong) and remove `Strategy` from `FAIL`
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-remediate.md`: remove `Strategy` from Process (steps 5 and 12 and line 84 `strategy's framing` wording) and Output format, and log `BLOCKED — Step {N}: … — {reason}` without source edits (`Verdict: FAIL`) when `Recommended Remediation` carries `BLOCKED —`
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-abort-handover.md`: drop `Strategy` column from `## Attempt History` (`attempt`, what was tried, why it failed)
  - **UPDATE:** `.bkit/core/prompts/bkit-utility-compress-markdown.md`: remove `` `**Strategy:**`, `` from the example bold field labels list on line 47
  - **UPDATE:** `.bkit/core/.agents/context.md`: change `web` context-fetch trigger on line 34 to retry rounds (`attempt` > 1) or when `DEBUG_MODE` = `SOAK`
  - **UPDATE:** `.bkit/instructions.md`: retire removed strategy clauses, add the replacement shared clauses `workflow-repeat-tests-held` and `fix-retry-blocked` (required by `SHARED_MIN` in `.bkit/core/engine/tools/instructions.ts:90-95,916-940`), update `workflow-status` (`{{extra?}}`), `workflow-gate-source-modified` (`Source files modified, or BLOCKED logged on FAIL`), `decision-record-owner-words`, `remediate-verdict-fail`, and `steps-finish-derives`, update local workflow/prompt instruction blocks (including `bkit-utility-compress-markdown.md`), and run `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-current.md`: synced via `pnpm instructions:sync` to drop `Strategy` from `steps-finish-derives`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: synced via `pnpm instructions:sync` to drop `Strategy` from `steps-finish-derives`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: synced via `pnpm instructions:sync` to drop `Strategy` from `steps-finish-derives`
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-reproduce.md`: synced via `pnpm instructions:sync` to drop `Strategy` from `steps-finish-derives`
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-soak.md`: synced via `pnpm instructions:sync` to drop `Strategy` from `steps-finish-derives`
  - **UPDATE:** `.bkit/core/prompts/bkit-ship-conflict-resolve.md`: synced via `pnpm instructions:sync` to drop `Strategy` from `steps-finish-derives`
  - **UPDATE:** `.bkit/core/prompts/bkit-ship-deferred-sweep.md`: synced via `pnpm instructions:sync` to drop `Strategy` from `steps-finish-derives`
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: edit `prompts.ceiling` and `workflows.ceiling` directly to the new working-tree word counts while preserving each folder's `reason` string
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the three planned tests covering workflow `repeatTests` routing, prompt retry + `BLOCKED —` rules, and `.bkit/core/.agents/context.md` `web` trigger, replacing `status route --require=strategy` assertions
  - **UPDATE:** `.bkit/core/engine/audits/workflows/prompt-notation.test.ts`: add the planned test and remove `STANDARD`, `PIVOT`, and `FINAL` from the vocabulary set
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: add the planned test and update the `fullyRetired` clause list
  - **DEPENDS ON:** 1
  - **DONE WHEN:** no workflow or prompt declares or passes a fix-loop `Strategy` header, `Context:` field, `Strategy` table column, `--strategy`, `--require=strategy`, or `STANDARD` / `PIVOT` / `FINAL` strategy token, `.bkit/core/.agents/context.md` triggers `web` on `attempt > 1` or `DEBUG_MODE = SOAK` without strategy labels, `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and `pnpm bkit:text:ceiling check` exit 0, and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/audits/workflows/prompt-notation.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions-sources.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `workflows pass Repeat tests without Strategy, --strategy, or --require=strategy` fails on workflow lines still referencing fix-loop `Strategy`, `--strategy`, or `--require=strategy`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `fix and handover prompts enforce retry rule, BLOCKED escape hatch, and drop Strategy` fails on prompts still declaring a `Strategy` header or column or lacking the retry and `BLOCKED —` rules
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `context.md triggers web block on retry rounds or SOAK without strategy labels` fails on `.bkit/core/.agents/context.md` still gating `web` on `Strategy`, `PIVOT`, or `FINAL` instead of `attempt > 1` or `DEBUG_MODE = SOAK`
    - `.bkit/core/engine/audits/workflows/prompt-notation.test.ts` `prompt notation excludes retired STANDARD, PIVOT and FINAL tokens` fails on `STANDARD`, `PIVOT`, or `FINAL` remaining in prompts or the closed-vocabulary allowlist
    - `.bkit/core/engine/tools/instructions.test.ts` `retired strategy clauses stay recorded and synced carriers match instructions.md` fails on retired strategy clauses missing from `fullyRetired` or out-of-sync prompt/workflow carriers

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Remove `--strategy`, header `Strategy`, and `Step["strategy"]` from `steps.ts` and `ledgers/status.ts`, and update step and workflow integration tests
  - **READ:** `docs/architecture.md`: CLI command boundaries
  - **READ:** `docs/security.md`: CLI flag validation rules
  - **READ:** `docs/testing.md`: unit and integration test rules
  - **UPDATE:** `Step` in `.bkit/core/engine/ledgers/status.ts`: remove `strategy` property from `Step` and delete `Strategy` type alias while keeping `fold` permissive on legacy rows
  - **UPDATE:** `ROW_FIELDS` in `.bkit/core/engine/commands/workflow/steps.ts`: remove `STRATEGIES`, remove `"strategy"` from `RowField`, `ROW_FIELDS`, and `CORE_ROW_KEYS`, remove `--strategy` from `steps done` and `steps finish`, and drop header `Strategy` extraction and comment forwarding
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: add the planned test, drop `agentWritesStrategy` / `--strategy` from `workflowRowFields`, and remove `Strategy:` headers from remediate test stubs
  - **UPDATE:** `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`: add the planned integration test and remove `STRATEGY` and `Strategy: STANDARD` from the simulated debug workflow harness
  - **UPDATE:** `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`: code step — remove `Strategy: STANDARD` from mock remediate artifact header
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: code step — replace the `--require=strategy` continuation line (`:168-169`) with a retained route field such as `--require=verdict` (never delete the line, and keep the `flags: ["step", "require"]` assertion at `:189` valid) while keeping legacy `strategy: "STANDARD"` row fixtures readable
  - **READ:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: verify closed `ship-failure-diagnose-invoked-without-strategy` regression guard remains green
  - **READ:** `.bkit/core/engine/commands/workflow/step-table.test.ts`: verify legacy `strategy: "STANDARD"` row fixtures and `ship-failure-diagnose-invoked-without-strategy` guard continue passing
  - **READ:** `.bkit/core/engine/commands/workflow/summary.test.ts`: verify legacy `strategy: "STANDARD"` row fixtures continue summarising cleanly
  - **READ:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: verify legacy `strategy: "STANDARD"` row fixtures continue summarising cleanly
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `Step["strategy"]` and `Strategy` are removed from `.bkit/core/engine/ledgers/status.ts`, `bkit steps done` and `bkit steps finish` reject `--strategy` and require no `Strategy` header, `bkit steps gate` requires `attempt` without `strategy` on fix and diagnose steps, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/commands/workflow/step-table.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps gate requires no strategy on fix or diagnose rows and steps done/finish reject --strategy` fails on `ROW_FIELDS` still requiring `strategy` or `--strategy` still being accepted
    - `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` `debug workflow completes diagnosis and remediation without Strategy flags or row fields` fails on `steps finish` invocations or `status.jsonl` `step-done` rows still carrying `--strategy` or `strategy`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Remove `--strategy` from `bkit issues comment` and `strategy` from `run-facts.ts` `gapsRemediate`
  - **READ:** `docs/architecture.md`: tracker comment and telemetry boundaries
  - **READ:** `docs/testing.md`: unit test conventions for `issues.test.ts` and `run-facts.test.ts`
  - **READ:** `.bkit/jsonl.md`: `build.gapsRemediate` shared block contract
  - **READ:** `BuildBlock` in `.bkit/core/engine/ledgers/telemetry.ts`: permissive `gapsRemediate` array validation for historical stats rows
  - **UPDATE:** `FIELD_LABELS` in `.bkit/core/engine/commands/workflow/issues.ts`: remove `strategy` label mapping and remove `--strategy` flag from `issues comment`
  - **UPDATE:** `buildBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: omit `strategy` from `gapsRemediate` entries
  - **UPDATE:** `.bkit/core/engine/commands/workflow/issues.test.ts`: add the planned test and remove `--strategy` from step-comment assertions
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: add the planned test and update `gapsRemediate` expectations to `{ group, attempt, verdict }`
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `bkit issues comment` rejects `--strategy` (exit 2) and formats step comments without `Strategy`, `buildBlock` omits `strategy` on `gapsRemediate` entries, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/issues.test.ts .bkit/core/engine/commands/workflow/run-facts.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `issues comment rejects the removed --strategy flag` fails on `bkit issues comment` still accepting `--strategy`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `buildBlock omits strategy from gapsRemediate entries` fails on `gapsRemediate` entries still carrying `strategy`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Update `.bkit` catalogs and `docs/testing.md`, sync CLI and instruction catalogs, rebuild `dist/`, refresh `docs/capabilities.md`, `DETAILS.md`, and render snapshots, and re-render all host mirrors
  - **READ:** `docs/architecture.md`: `dist/` and host-mirror regeneration rules
  - **READ:** `docs/technology.md`: build, formatting, prose-lint, and table-check conventions
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files and § Docs
  - **READ:** `substituteWorkflow` in `.bkit/core/engine/render/trackers.test.ts`: `none`-tracker workflow snapshot verification
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: remove `strategy`, `nextStrategy`, `lastStrategy`, and `finalSpent` from `status.jsonl`, `status route`, `counters progress`, Build Steps 9/10/13/14, Debug Steps 6/7, and loop-context sections, including the retired `STANDARD → PIVOT → FINAL` ladder text at `:1022` (§ Decision Pause → `Fixer reads the answer`) and `:1075` (§ `/bkit-debug` → `Ladder + cutover`)
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: run `pnpm cli:sync` and update prose (`Step endings`) to remove `--strategy`, `strategy`, and `nextStrategy`
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: remove `Standard / Pivot / Final`, `Final-strategy`, and header `Strategy` references from `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-diagnose` (line 215), `bkit-debug-failure-remediate`, `/debug` orchestrator `Role` (line 269), `Loop context accumulation`, and `Flat append-only log`
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: update `build.gapsRemediate` shape and example to `{ group, attempt, verdict }`
  - **UPDATE:** `.bkit/core/.bkit/pipeline.md`: replace `Standard → Pivot → Final` and `strategy-aware` descriptions with repeat-test retry routing
  - **UPDATE:** `.bkit/core/.bkit/comparison.md`: replace `strategy escalation` description in the `Routing` row with repeat-test retry routing
  - **UPDATE:** `docs/testing.md`: update test-inventory rows for `counters.test.ts`, `status.test.ts`, `steps.test.ts`, and `workflow-shape.test.ts`
  - **UPDATE:** `.bkit/instructions.md`: sync `header-bullets` and catalog copies via `pnpm instructions:sync` after `.bkit/core/.bkit/*.md` updates
  - **UPDATE:** `docs/capabilities.md`: refresh symbol counts from the working tree via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`
  - **UPDATE:** `DETAILS.md`: refresh embedded capability diagram symbol counts from the working tree via `bash scripts/graphify/bkit-graphify.sh register`
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `steps finish` runs `bkit:generate` (`pnpm bkit:graph:refresh`, a staged-index snapshot; `.bkit/core/engine/commands/workflow/steps.ts:1727-1757`) before the Group 1 commit and can revert the unstaged `docs/capabilities.md` and `DETAILS.md` edits to pre-removal counts, so after the Group 1 commit lands `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` is re-run and any resulting diff is committed before pre-push or CI, and `pnpm cli:sync`, `pnpm instructions:sync`, `pnpm build`, `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`, `pnpm bkit:test:file .bkit/core/engine/render/trackers.test.ts .bkit/core/engine/tools/cli-doc.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions-sources.test.ts`, `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check`, `pnpm bkit:text:ceiling check`, and `node dist/cli.js upgrade` succeed; `node dist/cli.js check` exits 0 with no `DRIFT DETECTED` output; and `pnpm bkit:gate:static` passes
  - **TEST FIRST:** n/a — documentation, generated catalogs, compiled `dist/` output, and regenerated host mirrors and render snapshots

<!-- bkit:task 5 end -->

Reuse Inventory rows left out: 5; Architecture entries left out: 20 — read them in docs/plans/202612/907-fix-loops-drop-plan.md § Reuse Inventory and § Architecture & Component Changes.
