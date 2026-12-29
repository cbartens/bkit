# Brief: group 2 — Take over locked planned test defects and verify static gate (tests)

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

- Group 1: Drop fix-loop strategy labels across engine, workflows, prompts, and docs — done
  - TASK 1: Replace `repeatStrategy` with `repeatTests` in `ledgers/status.ts` and drop strategy fields from `bkit status route`, `bkit counters progress`, and `bkit decisions counts` / `pauseDisplay` — gaps carried by TASK 6 — done
  - TASK 2: Remove fix-loop `Strategy` from workflows, specialist and utility prompts, `.bkit/core/.agents/context.md`, and `.bkit/instructions.md`, lower `scripts/gate/bkit-text-ceiling.json`, and update workflow, notation, and instruction tests — gaps carried by TASK 7 — done
  - TASK 3: Remove `--strategy`, header `Strategy`, and `Step["strategy"]` from `steps.ts` and `ledgers/status.ts`, and update step and workflow integration tests — done
  - TASK 4: Remove `--strategy` from `bkit issues comment` and `strategy` from `run-facts.ts` `gapsRemediate` — gaps carried by TASK 8 — done
  - TASK 5: Update `.bkit` catalogs and `docs/testing.md`, sync CLI and instruction catalogs, rebuild `dist/`, refresh `docs/capabilities.md`, `DETAILS.md`, and render snapshots, and re-render all host mirrors — gaps carried by TASK 9 — done
- Group 2: Take over locked planned test defects and verify static gate — this group
  - TASK 6: Rewrite locked planned test fixture in `decisions.test.ts` to use valid decision-file syntax — open
  - TASK 7: Widen workflow-shape test slice window in `workflow-shape.test.ts` to cover Step 9 sub-step 3 Context — open
  - TASK 8: Narrow `block.gapsRemediate` in `run-facts.test.ts` to clear `TS18048` under `tsconfig.test.json` — open
  - TASK 9: Verify `pnpm bkit:gate:static` passes once Task 8 clears `pnpm bkit:typecheck:tests` — no tests to write (code step still open)

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Rewrite locked planned test fixture in `decisions.test.ts` to use valid decision-file syntax
  - **READ:** `docs/plans/202612/logs/907-fix-loops-drop/build-plan-verify-1-2.md`: Task 1 gap details
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: rewrite `decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly` to use valid decision-file syntax (`Question: VERIFY_GAPS`, `From: verify`, `Pause step: 8`, `Plan: ...`, `Group: 1`, `Verify attempt: 2`, `**Q2 — ...:**`, `A) ...`, `Recommended: ...`, `Default if unanswered: ...`) instead of invalid `Gate: verify` / `## Q2` / `- **A)` so `decisions counts` and `pauseDisplay` run and assert omission of `lastStrategy`, `nextStrategy`, `finalSpent`, and `Strategy:`
  - **DONE WHEN:** `pnpm bkit:test:file .bkit/core/engine/commands/workflow/decisions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly` fails on invalid decision-file syntax or strategy fields appearing in `decision-counts` / `pauseDisplay`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Widen workflow-shape test slice window in `workflow-shape.test.ts` to cover Step 9 sub-step 3 Context
  - **READ:** `docs/plans/202612/logs/907-fix-loops-drop/build-plan-verify-1-2.md`: Task 2 gap details
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: widen the window in `workflows pass Repeat tests without Strategy, --strategy, or --require=strategy` from 1500 chars to the step section (or >= 4000 chars) so Step 9 sub-step 3 Context (`Repeat tests`) is included
  - **DONE WHEN:** `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `workflows pass Repeat tests without Strategy, --strategy, or --require=strategy` fails on workflow lines still referencing fix-loop `Strategy`, `--strategy`, or `--require=strategy` or omitting `Repeat tests`

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Narrow `block.gapsRemediate` in `run-facts.test.ts` to clear `TS18048` under `tsconfig.test.json`
  - **READ:** `docs/plans/202612/logs/907-fix-loops-drop/build-plan-verify-1-2.md`: Task 4 gap details
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: narrow `block.gapsRemediate` (`block.gapsRemediate![0]!` or `expect(block.gapsRemediate).toBeDefined()`) in `buildBlock omits strategy from gapsRemediate entries` so `pnpm bkit:typecheck:tests` (`tsc -p tsconfig.test.json`) exits 0
  - **DONE WHEN:** `pnpm bkit:typecheck:tests` and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/run-facts.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `buildBlock omits strategy from gapsRemediate entries` fails on `TS18048` or `gapsRemediate` entries carrying `strategy`

<!-- bkit:task 8 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit decisions counts` and `pauseDisplay` omit `lastStrategy`, `nextStrategy`, `finalSpent`, and the `Strategy:` progress line while rendering legacy `decision-counts` rows cleanly | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| Workflows omit fix-loop `Strategy`, `--strategy`, and `--require=strategy`, and all four fix-loop route sites hold `repeatTests` and pass `Repeat tests` when non-empty | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| Fix and handover prompts carry no `Strategy` header or column and enforce the unified retry + `BLOCKED —` escape-hatch rule | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| `.bkit/core/.agents/context.md` triggers the `web` context-fetch block on retry rounds (`attempt > 1`) or `DEBUG_MODE = SOAK` without referencing `Strategy`, `PIVOT`, or `FINAL` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| `buildBlock` in `run-facts.ts` records `gapsRemediate` rounds as `{ group, attempt, verdict }` without a `strategy` key | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| `decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| `workflows pass Repeat tests without Strategy, --strategy, or --require=strategy` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| `buildBlock omits strategy from gapsRemediate entries` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 8 |

### Planned tests taken over from earlier tasks

- TASK 6 `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
- TASK 7 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `workflows pass Repeat tests without Strategy, --strategy, or --require=strategy` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists
- TASK 8 `.bkit/core/engine/commands/workflow/run-facts.test.ts` `buildBlock omits strategy from gapsRemediate entries` — taken over from TASK 4; rewrite that test case so it fails until this task's code exists
