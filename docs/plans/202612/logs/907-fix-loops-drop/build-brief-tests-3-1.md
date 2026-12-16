# Brief: group 3 — Challenge round 1 findings (tests)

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
- Group 3: Challenge round 1 findings — this group
  - TASK 10: A `BLOCKED —` retry with zero source edits after an earlier partial fix (`5 → 2 → 2`) still reports `trend: "closing"`, bypassing Decision Pause and auto-entering Debug SOAK — open
  - TASK 11: Build Step 14 traps subagent invocation minting and `APPROVED_SENSITIVE` loading under a resume-only `TEST_ATTEMPT` guard, skipping `--agent` decision attribution and sensitive-file approvals on normal and `TESTS_LOOP` runs — open
  - TASK 12: `repeatTests()` leaks prior-run failures into a new active run when `current` is omitted (`build-failure-diagnose` / `debug-failure-diagnose`) and coerces `attempt: null` or `""` to `0` — open
  - TASK 13: `bkit-debug-failure-diagnose` Step 16 omits `BLOCKED —` from its `FAIL` verdict rule, overwriting Step 5's `Verdict: FAIL` with `CONCERNS` on a flawed-plan or upstream retry — open
  - TASK 14: Round-level `If / Else` in `bkit-build-plan-gaps-remediate` Step 6 and `bkit-debug-failure-diagnose` Step 5 drops per-item retry scoping for brand-new items on mixed rounds — open

## The work

<!-- bkit:task 10 start -->
- [ ] **TASK 10:** A `BLOCKED —` retry with zero source edits after an earlier partial fix (`5 → 2 → 2`) still reports `trend: "closing"`, bypassing Decision Pause and auto-entering Debug SOAK
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:507` · **Round:** 1
  - **DONE WHEN:** `loopProgress()` in `.bkit/core/engine/commands/workflow/counters.ts` also checks whether source files changed between the immediately preceding same-scope / same-gate-state round (`prev`) and `last` when 3+ comparable rounds exist: if git confirms zero source edits on the latest round (`prev.parentSha..last.parentSha` clean over `SOURCE_PATHS`), `codeChanged` reports `false` and `trend` reports `"stuck"` (`recommend: "stop"`, with `trendLine` stating no source code changed) unless `last > first` (`"worse"`), so `bkit decisions counts --loop=fix|soak` sets `askNow: true` and `/bkit-build` Step 12 enters Decision Pause (aligning with `.bkit/core/.bkit/workflows.md` § Progress report and `#907` Success Criterion 2 / Process Sketch / Out of Scope row 1), and `pnpm build` / `node dist/cli.js upgrade` keep `dist/` and catalogs synced.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress reports stuck when the latest round makes no source change after an earlier closing round` fails on `loopProgress` comparing only `first.parentSha` to `last.parentSha` and returning `codeChanged: true`, `trend: "closing"`, `recommend: "try-again"` for a 3-round `[5, 2, 2]` sequence whose second fix round made zero source edits
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round` fails on `debugLoopQuestion` returning `askNow: false` and `trend: "closing"` instead of pausing at Loop Question after a zero-source-edit `BLOCKED —` retry
<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->
- [ ] **TASK 11:** Build Step 14 traps subagent invocation minting and `APPROVED_SENSITIVE` loading under a resume-only `TEST_ATTEMPT` guard, skipping `--agent` decision attribution and sensitive-file approvals on normal and `TESTS_LOOP` runs
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:1235` · **Round:** 1
  - **DONE WHEN:** In `.bkit/core/workflows/bkit-build.md` Step 14 (`Failure Remediate`), both `Hold invocation of "{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate as INVOCATION.` and `Hold as APPROVED_SENSITIVE ... or empty when none.` run unconditionally outside the `**If** TEST_ATTEMPT is not held (resumed into this step) →` guard — preserving `docs/security.md` § Input validation writer attribution (`decidedByWriter` in `.bkit/core/engine/ledgers/telemetry.ts` and the owner-decision protection in `.bkit/core/engine/commands/workflow/ledgers.ts`) and `.agents/rules.md` § Sensitive files on both normal Step 12→13→14 runs and `TESTS_LOOP` `Fix now` → Step 14 routes (preventing skipped/stale `INVOCATION` or reuse of an orchestrator invocation that attributes subagent decision rows as `decided.by = "owner"`, and preventing skipped/stale `APPROVED_SENSITIVE`) — rendered snapshots and all five host mirrors match, and both audit tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` `build Step 14 mints the subagent invocation unconditionally outside the resume-only TEST_ATTEMPT guard` fails on Step 14 sub-step 1 starting with a resume-only TEST_ATTEMPT guard while enclosing status invocation for bkit-debug-failure-remediate
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build Step 14 computes APPROVED_SENSITIVE unconditionally outside the resume-only TEST_ATTEMPT guard` fails on Step 14 sub-step 1 starting with a resume-only TEST_ATTEMPT guard while enclosing APPROVED_SENSITIVE calculation
<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->
- [ ] **TASK 12:** `repeatTests()` leaks prior-run failures into a new active run when `current` is omitted (`build-failure-diagnose` / `debug-failure-diagnose`) and coerces `attempt: null` or `""` to `0`
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/status.ts:1307` · **Round:** 1
  - **DONE WHEN:** `repeatTests()` in `.bkit/core/engine/ledgers/status.ts` checks `latest.run !== run` unconditionally (returning `[]` whenever a newer `workflow-started` opened an active run with no `test-run` row yet, whether or not `current` is passed, while still supporting synthetic logs with no `workflow-started` row where `run === 0`), and validates `current` with strict numeric equality (`typeof latest.attempt !== "number" || latest.attempt !== current`) instead of `Number(latest.attempt) !== current` so `null`, `""`, or `false` never match `current === 0` (matching `.bkit/core/.bkit/workflows.md` § Routing state), with `dist/` rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route returns empty repeatTests for build-failure-diagnose and debug-failure-diagnose when the active run has no test-run row` fails on `repeatTests` skipping `latest.run !== run` when `current` is `undefined` and returning prior-run failures as current repeats
    - `.bkit/core/engine/ledgers/status.test.ts` `repeatTests ignores null or empty attempt when current is 0 and returns empty when latest test-run belongs to an earlier run` fails on `Number(null) === 0` matching `current === 0` and on `latest.run !== run` being bypassed when `current` is omitted
<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->
- [ ] **TASK 13:** `bkit-debug-failure-diagnose` Step 16 omits `BLOCKED —` from its `FAIL` verdict rule, overwriting Step 5's `Verdict: FAIL` with `CONCERNS` on a flawed-plan or upstream retry
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-debug-failure-diagnose.md:118` · **Round:** 1
  - **DONE WHEN:** `.bkit/instructions.md` and `.bkit/core/prompts/bkit-debug-failure-diagnose.md` Step 16 include `Recommended Remediation` carrying `BLOCKED —` in the `FAIL` verdict condition so sequential execution preserves Step 5's `Verdict: FAIL` (matching Plan Edge Cases row 3 and `.bkit/core/.bkit/prompts.md` § Debug Phase), with `pnpm instructions:sync`, `scripts/gate/bkit-text-ceiling.json` (if tightened), and `node dist/cli.js upgrade` synced cleanly.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-debug-failure-diagnose Step 16 FAIL rule includes BLOCKED Recommended Remediation` fails on Step 16's `FAIL` line omitting `BLOCKED —` in `Recommended Remediation`, contradicting Step 5
<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->
- [ ] **TASK 14:** Round-level `If / Else` in `bkit-build-plan-gaps-remediate` Step 6 and `bkit-debug-failure-diagnose` Step 5 drops per-item retry scoping for brand-new items on mixed rounds
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:94` · **Round:** 1
  - **DONE WHEN:** Step 6 of `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, Step 5 of `.bkit/core/prompts/bkit-debug-failure-diagnose.md`, and their synced clauses in `.bkit/instructions.md` explicitly apply the retry rule (why earlier attempts failed, different approach, `BLOCKED —` when the plan or problem is wrong) only to items named in `Repeat tests` or already attempted in an earlier log of the loop, while applying targeted first-attempt fixing or diagnosis to every other (brand-new) gap or failing test in a mixed round (restoring `#963` scoping and matching Plan Edge Cases rows 1–2, Plan Assumption 3, and `.bkit/core/.bkit/prompts.md` § Build Phase), with `pnpm instructions:sync` and `node dist/cli.js upgrade` synced cleanly.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `gaps remediate and failure diagnose scope retry rules to repeated items and keep targeted first-attempt handling for new items in mixed rounds` fails on Step 6 of `bkit-build-plan-gaps-remediate.md` and Step 5 of `bkit-debug-failure-diagnose.md` applying a round-level `If / Else` without per-item scoping for brand-new items in a mixed round
<!-- bkit:task 14 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `status route` returns `repeatTests` across runs and groups without emitting `strategy` or `nextStrategy` | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| `status route` rejects `--require=strategy` as an unknown field (exit 2) | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| Pre-upgrade `status.jsonl` rows carrying `strategy` (`STANDARD`, `PIVOT`, or `FINAL`) fold, route, and resume cleanly without error | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| `bkit counters progress` computes counts, `codeChanged`, `trend`, `trendLine`, and `recommend` without `lastStrategy`, `nextStrategy`, or `finalSpent` while still accepting `--fix` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 1 |
| `bkit decisions counts` and `pauseDisplay` omit `lastStrategy`, `nextStrategy`, `finalSpent`, and the `Strategy:` progress line while rendering legacy `decision-counts` rows cleanly | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| Workflows omit fix-loop `Strategy`, `--strategy`, and `--require=strategy`, and all four fix-loop route sites hold `repeatTests` and pass `Repeat tests` when non-empty | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| Fix and handover prompts carry no `Strategy` header or column and enforce the unified retry + `BLOCKED —` escape-hatch rule | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| `.bkit/core/.agents/context.md` triggers the `web` context-fetch block on retry rounds (`attempt > 1`) or `DEBUG_MODE = SOAK` without referencing `Strategy`, `PIVOT`, or `FINAL` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| `decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| `workflows pass Repeat tests without Strategy, --strategy, or --require=strategy` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| loopProgress reports stuck when the latest round makes no source change after an earlier closing round | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 10 |
| decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 10 |
| build Step 14 mints the subagent invocation unconditionally outside the resume-only TEST_ATTEMPT guard | Unit | `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` | 11 |
| build Step 14 computes APPROVED_SENSITIVE unconditionally outside the resume-only TEST_ATTEMPT guard | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 11 |
| status route returns empty repeatTests for build-failure-diagnose and debug-failure-diagnose when the active run has no test-run row | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 12 |
| repeatTests ignores null or empty attempt when current is 0 and returns empty when latest test-run belongs to an earlier run | Unit | `.bkit/core/engine/ledgers/status.test.ts` | 12 |
| bkit-debug-failure-diagnose Step 16 FAIL rule includes BLOCKED Recommended Remediation | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 13 |
| gaps remediate and failure diagnose scope retry rules to repeated items and keep targeted first-attempt handling for new items in mixed rounds | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 14 |
