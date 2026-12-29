Verdict: CONCERNS
Failures: 14
Fixable: true
Tasks: none
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None for this build run. The supplied task log preserves earlier implementation handovers.

## Notes

- Judged Tasks 1–5 against the supplied group diff and briefs. No task satisfies its complete `DONE WHEN`. No source, test, plan, generated file or protected configuration was edited.
- Test results are from `build-tests-green-1-1.md` and `build-plan-tasks-1-log.md`; no tests were rerun by this verifier. The enforced audit reports 10 planned tests not green. Its remaining 15 cases passed in that recorded run; this is not a fresh passing gate. Unrelated group-gate failures are not separately counted.
- All 25 Derived Test Matrix rows map to Tasks 1–4 and files in their `DONE WHEN` checks. The post-fix pause-field expectations and executable gate-command contract still need adequate assertions in those planned cases. Real temporary Git repositories and persisted files cover the state boundaries; there is no application database.
- `bkit decisions answers --file=docs/plans/202612/logs/1000-build-one-engine/build-decision-2-1.md` exited 0: owner acceptance, `assumed: false`. It approves revised scope and the measured ceiling reduction, not outstanding implementation gaps. The supplied diff lowers workflows.ceiling from 58512 to 58452 with its reason unchanged; that lowering is no gap.
- Already landed: `decisions.test.ts` `decisions route recovers missing verification commits without an allowance or tick` passed at red and green; the tests step records that the existing recovery precedes grants and ticking. No unproven, taken-over or loosened-test section was supplied. `Loosened` is therefore `none`; the defective planned fixtures require the normal takeover route, not restoration of removed assertions.
- Confirmed fixture conflicts from their code: `notes.md` matches `SOURCE_PATHS`; `runCommand` catches `CommandError` and returns its code; the Gate rerun fixture duplicates the engine-owned Q1; the decisions rerun fixture already answers the loop. Preserve dispatcher, source-path and error semantics when correcting these tests.
- The dispatcher logs command errors to stderr with `[bkit-loops]`, consistent with `docs/observability.md`. Read-only CLI checks run here: `decisions answers` and `tests run --help`, both exit 0. The latter independently exposes the invalid generated gate-command contract.
- Documentation Updates remain incomplete: workflow index Steps 8–10 and 13–14, shared-clause retirement, and the remaining test inventory descriptions still reflect old routing. Task 5's final generation, graph, drift and gate evidence is incomplete. The last task-log entry records a successful build after replacing unsupported array methods, but does not supersede the other failures.
- New gate-command and pause-field findings are reported to the orchestrator for the required failures-ledger entries; this assignment permits only the verification report to change.

## Identified Gaps Log

TASK 1: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff` — not-green: `verify none 1: expected 'continue' to be 'pause' // Object.is equality`. The none fixture changes root notes.md, which SOURCE_PATHS includes; use an excluded non-plan path through a takeover task, preserving the expectation. The recorded TS7053 at targets[changed] also needs a typed key. — Fixable: true
TASK 1: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows` — not-green: `promise resolved "{ code: 2, json: {}, …(1) }" instead of rejecting`. The fixture invokes runCommand, whose catch converts CommandError into an exit code; a takeover must test the handler throw directly or assert dispatcher code 2 and the diagnostic, preserving the error contract. — Fixable: true
TASK 2: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance` — not-green: `verify owner PASS 1: expected 'pause' to be 'continue' // Object.is equality`. The fixture authors Q1 and also persists decision-counts.loop; pauseProblem rejects that duplicate. A takeover must retain the recorded expectations and use only the engine-owned loop question. — Fixable: true
TASK 3: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps` — not-green: `expected undefined to match object { number: 8, subStep: 7 }`. Its --rerun fixture already answers the loop Try again; use an unanswered loop through takeover and retain Step 8/7 and Step 10/4 expectations. The same named DONE WHEN file also retains the recorded counts red-gate resume failure at line 1719, and the implementation log records lint failures in decisions.test.ts and step-table.test.ts. — Fixable: true
TASK 4: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values` — not-green: Step 8 does not match /loops next/. Steps 8–10 retain their old routing; shared Step 9 remediation and its literal finish fences remain unfinished. — Fixable: true
TASK 4: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Steps 8, 9 and 10 each have fewer condition occurrences (26, 19, 27) and condition lines (26, 14, 24) than at 138a8e9e1` — not-green: `expected 15 to be less than 14`. Complete the planned routing consolidation within all six condition bounds. — Fixable: true
TASK 4: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Step 10 deletes sub-steps 8-11, HOLISTIC_ATTEMPT resume checks, GATE_VERDICT resume read-backs, and dead Gate rerun overrides` — not-green: Step 10 still matches /^(?:8|9|10|11)\. /m. Remove the specified duplicate remediation and read-backs while retaining the required gate and decision behavior. — Fixable: true
TASK 4: `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists` — not-green: `expected [ 'exit 81 → end turn, re-run', …(9) ] to have a length of 1 but got 10`. Complete the nine-site deduplication and corresponding workflow catalog update. — Fixable: true
TASK 4: `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate` — not-green: the required Invoke/gateCommand match fails. Wire the engine command into the unified Step 9 Context and retain helper fallback and sensitive-file Read contracts. — Fixable: true
TASK 4: `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` `bkit-build routes verify, holistic, and tests via loops next with zero counters route calls while keeping ask points, exhausted-limit pauses, and attempt counters live` — not-green: workflow still contains counters route. Complete the engine-driven routes and update affected existing audit assertions without weakening planned tests. — Fixable: true
TASK 1: `.bkit/core/engine/commands/workflow/loops.ts` gateCommand — generated tests run uses unsupported --name, --outbox and --group-base, omits required --gate and --log, and omits --workflow needed with --file. The live local tests run --help confirms the mismatch. Build executable Group gate and Holistic gate commands using the established CLI contract; cover execution or parser acceptance in the matrix's gate-command test. — Fixable: true
TASK 1: `.bkit/core/engine/commands/workflow/loops.ts` pause fields — pauseQuestion uses display titles Tests/Verify/Holistic verify instead of TESTS_LOOP/VERIFY_GAPS, while Task 4 passes it directly to Decision Pause. Post-fix verify pauseStep is always derived from the check (8), contradicting the matrix's remediation step 9; holistic pauseAttempt is always the check attempt instead of completed fix rounds. Correct these fields under the approved routing contract and retain explicit assertions in the planned post-fix test. — Fixable: true
TASK 4: `.bkit/core/workflows/bkit-build.md` and `.bkit/instructions.md` remaining output contract — Step 12 routes directly on next without the planned LOOP_NEXT binding; Steps 13–14 still need loop-state restoration, Decision Pause needs PAUSE_ATTEMPT wiring and independent PAUSE_LOOP clears, and open-decision restoration needs holisticAttempt. workflow-test-verdict-pass remains a one-carrier shared clause instead of moving to debug local instructions; the remaining planned clause and standing-line synchronization is unfinished. — Fixable: true
TASK 5: Documentation, generated outputs and completion checks — the diff updates only part of the workflow and test catalogs. Remaining Documentation Updates rows and final synchronized mirrors, snapshots, compiled output validation, graph refresh/check, zero-drift check and passing named/full task gates are not established. The implementation log explicitly marks these incomplete and records required changed-files failure; the later successful build alone does not satisfy this task. Complete the approved documentation and generated-output work and obtain its required evidence. — Fixable: true
