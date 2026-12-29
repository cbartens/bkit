Verdict: CONCERNS
Strategy: STANDARD
Fixed: 8

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 5a: TASK 5 bkit-build Decision Pause delegates to `decisions route` — bkit-build.md steps 6-7 merged, route table, `decisions skip`, `tasks tick`, `counters grant`, `--source-changed`, SOURCE_CHANGED and RERUN_FROM removed; verdict holds on gate re-run jumps (.bkit/core/workflows/bkit-build.md)
DONE — Gap 5b: TASK 5 fewer condition lines and index holds no route table — .bkit/core/.bkit/workflows.md § Decision Pause names `decisions route` and `DECISION_ROUTES` (.bkit/core/.bkit/workflows.md)
DONE — Gap 5c: TASK 5 bkit-debug Loop Question via `decisions counts --loop`, LOOP_FIX removed (.bkit/core/workflows/bkit-debug.md)
DONE — Gap 5d: TASK 5 Resume and Decision Pause read `verificationRecovery` at sub-step 1 before any open-decision branch (.bkit/core/workflows/bkit-build.md)
DONE — Task 5 side work: workflow-shape, counter-prose-audit, question-option-format and debug-ci-evidence tests updated; instructions.md local entries synced and `workflow-limit-question-stop` demoted to bkit-ship; `pnpm cli:sync`, `pnpm build`, `node dist/cli.js upgrade` and `check` (exit 0) run; docs/testing.md rows updated
DONE — Gap 1: TASK 1 ship-verdict.integration.test.ts — dropped `--source-changed`, debug record var renamed to LOOP_TREND; 9 tests pass (.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts)
DONE — Gap 2: TASK 2 one decision-tick rule — `decisionProblem` moved to open-decision.ts, used by `tasks tick --decision` and `tickDecisionTasks` (open-decision.ts, tasks.ts)
DONE — Gap 3: TASK 3 one recovery target — `recoveryTarget` in step-table.ts, called by `decisions route` and `verificationRecovery` (step-table.ts, decisions.ts, status.ts)
DONE — Gap 4: TASK 4 `gateRerunPause` reuses `gateRerunAtCounts`; its row filter now compares row text, not object identity (summary.ts, open-decision.ts)
BLOCKED — Text ceiling: `pnpm bkit:text:ceiling lower` counts staged text only and I may not `git add`; net words fell (bkit-build.md 16541 to 16175), so no overrun; caller stages the two workflow files and runs `lower`
DONE — Tests: 15 named files pass (tasks, summary, decisions, status, step-table, open-decision, ship-verdict, workflow-shape, counter-prose, question-option-format, 3 instructions tests, debug-ci-evidence, planned-test-lock) after `pnpm build`. Not run: agent-text-ceiling (needs staging), trackers snapshot, graphify, bkit:gate:static, scratch-consumer install
BLOCKED — Group gate: not run
