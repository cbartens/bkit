# Brief: group 5 — Take over instructions.test.ts timeout option under V8 coverage (tests)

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
- Group 2: Take over locked planned test defects and verify static gate — done
  - TASK 6: Rewrite locked planned test fixture in `decisions.test.ts` to use valid decision-file syntax — done
  - TASK 7: Widen workflow-shape test slice window in `workflow-shape.test.ts` to cover Step 9 sub-step 3 Context — done
  - TASK 8: Narrow `block.gapsRemediate` in `run-facts.test.ts` to clear `TS18048` under `tsconfig.test.json` — done
  - TASK 9: Verify `pnpm bkit:gate:static` passes once Task 8 clears `pnpm bkit:typecheck:tests` — done
- Group 3: Challenge round 1 findings — done
  - TASK 10: A `BLOCKED —` retry with zero source edits after an earlier partial fix (`5 → 2 → 2`) still reports `trend: "closing"`, bypassing Decision Pause and auto-entering Debug SOAK — done
  - TASK 11: Build Step 14 traps subagent invocation minting and `APPROVED_SENSITIVE` loading under a resume-only `TEST_ATTEMPT` guard, skipping `--agent` decision attribution and sensitive-file approvals on normal and `TESTS_LOOP` runs — done
  - TASK 12: `repeatTests()` leaks prior-run failures into a new active run when `current` is omitted (`build-failure-diagnose` / `debug-failure-diagnose`) and coerces `attempt: null` or `""` to `0` — done
  - TASK 13: `bkit-debug-failure-diagnose` Step 16 omits `BLOCKED —` from its `FAIL` verdict rule, overwriting Step 5's `Verdict: FAIL` with `CONCERNS` on a flawed-plan or upstream retry — done
  - TASK 14: Round-level `If / Else` in `bkit-build-plan-gaps-remediate` Step 6 and `bkit-debug-failure-diagnose` Step 5 drops per-item retry scoping for brand-new items on mixed rounds — done
- Group 4: Challenge round 2 findings — done
  - TASK 15: Crafted `parentSha` in `status.jsonl` injects `git diff` options in `loopProgress()` to silently create or truncate arbitrary writable files or crash on NUL bytes — done
  - TASK 16: Section-wide `BLOCKED —` guard in `bkit-debug-failure-remediate` Step 5 suppresses concrete fixes in mixed rounds and lacks a skip-to-next-remediation clause — done
- Group 5: Take over instructions.test.ts timeout option under V8 coverage — this group
  - TASK 17: Pass `CORPUS_CASE` timeout option to whole-corpus test `retired strategy clauses stay recorded and synced carriers match instructions.md` in `instructions.test.ts` — open

## The work

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** Pass `CORPUS_CASE` timeout option to whole-corpus test `retired strategy clauses stay recorded and synced carriers match instructions.md` in `instructions.test.ts`
  - **READ:** `docs/plans/202612/logs/907-fix-loops-drop/run-tests-2.md`: Step 12 V8 coverage timeout at `instructions.test.ts:2429`
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: pass `CORPUS_CASE` (defined at line 59) as the second argument to `it("retired strategy clauses stay recorded and synced carriers match instructions.md", CORPUS_CASE, () => {` at line 2429 with zero assertion changes
  - **DONE WHEN:** `.bkit/core/engine/tools/instructions.test.ts:2429` passes `CORPUS_CASE` with identical assertions and `pnpm bkit:test:file .bkit/core/engine/tools/instructions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `retired strategy clauses stay recorded and synced carriers match instructions.md` fails on omitting `CORPUS_CASE` timeout under V8 coverage or out-of-sync retired strategy clauses

<!-- bkit:task 17 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Retired strategy clauses in `.bkit/instructions.md` are recorded as `fullyRetired`, updated clauses carry retired wordings, and synced carriers match `.bkit/instructions.md` with zero drift | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 2 |
| retired strategy clauses stay recorded and synced carriers match instructions.md | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 17 |

### Planned tests taken over from earlier tasks

- TASK 17 `.bkit/core/engine/tools/instructions.test.ts` `retired strategy clauses stay recorded and synced carriers match instructions.md` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists
