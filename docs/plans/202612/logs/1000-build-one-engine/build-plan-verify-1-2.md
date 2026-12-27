Verdict: CONCERNS
Failures: 11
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

`build-plan-verify-1-1.md`; remediation evidence in `build-plan-gaps-remediate-1-1-log.md`.

## Notes

Verified the supplied Group 1 diff and both briefs against the current worktree on `feat/1000-build-one-engine`. All five tasks remain unsatisfied: Tasks 1–4 have failing named tests; Task 5 lacks its passing completion gate. No source, test, plan or generated file was edited. No build or test suite was rerun by this verifier. Test outcomes below come from the fresh supplied `build-tests-green-1-2.md` and preserved remediation output, not a claimed independent rerun.

The fresh enforced audit reports seven `not-green` gaps, zero unproven tests and no updated-test loosening. Preserve those seven as takeover work with the same behavioral expectations. No `test-loosened` finding or owner choice is needed merely because a recorded fixture requires correction. Task 3's `decisions route recovers missing verification commits without an allowance or tick` was already passing at red and accepted by the tests step because the recovery behavior had landed; this is no gap.

The matrix has 25 rows mapped to Tasks 1–4 and their named test files in DONE WHEN. The four added resume regressions exist with real Git or persisted-file coverage. The new router, five-entry definitions leaf, registry, step-table move, holistic-attempt field, recovery suppression and lone-rerun restoration are present. The former invalid gate-command flags and pause discriminator/step defects are corrected in the supplied diff. The added parser-contract and pause-field regressions are recorded passing. Error paths use CommandError and the existing dispatcher diagnostics.

Actual verifier checks: `direnv exec . node dist/cli.js loops next --help` exited 0. `direnv exec . pnpm bkit:text:ceiling check` exited 0: rules 5591, prompts 86042, workflows 57422. The ceiling diff lowers only workflows from 58512 to 57422, preserving its reason and other ceilings (1090 words lower). `decisions answers --file=docs/plans/202612/logs/1000-build-one-engine/build-decision-2-1.md` returned owner acceptance with `assumed: false`; it approves the revised plan and measured lowering rule, not failing tests. The implementation evidence records the original workflow total as 58512. The partial intermediate saving of 60 words is superseded by the final measured total.

Authoring: the consolidated Loop output binds LOOP_NEXT only for routing, keeps resume-only reads distinct, preserves PAUSE_ATTEMPT quoting, and Step 9 has separate mode selection and GROUP_FLAG instructions, branch-specific Read/Create fields, engine SCOPE, helper identity and the sensitive-file read. The fresh audit passes condition budgets, duplicate holistic-remediation removal and the new counter-routing test. Two instruction-store failures below are genuine regressions; the successful instructions synchronization command does not establish that its invariant tests pass.

The Limits paragraph does not name `decisions route`, but Decision Pause step 6 still invokes it and owns grants; the omission alone is not a demonstrated behavior gap. Step 4 has no explicit PAUSE_LOOP clear. The existing null-output/continue clear and Decision Pause exit clear prevent treating that textual absence alone as a proven stale-state leak; the remediation caveat is retained as uncertainty, not an additional failure.

Documentation and generated-output changes exist for the workflow/CLI catalogs, testing inventory, dist, mirrors, snapshot and capability graph. Completion evidence records generation exit 0 (4 files, 308 tests) and drift check exit 0 (0 writes), but not the full Task 5 gate. The supplied diff includes generated repetitions; those were not all independently read line-for-line, and no independent provider run or fresh-consumer dogfood was performed. No absence is inferred from unread generated sections. Tracker, clock and package-run failures are not attributed to this change.

Failure-ledger recording was attempted for the two instruction-store regressions using `/private/tmp/1000-verify2-failures.json`. It wrote nothing and exited 8: `[bkit-ledgers] row 1: subagent bkit-build-plan-verify row missing by.model (its prompt's frontmatter model:)`. No retry or manual ledger append was made. The caller subsequently confirmed recording both rows with Codex model metadata.

## Identified Gaps Log
TASK 1: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff` — not-green: `verify none 1: expected 'continue' to be 'pause' // Object.is equality`. The none fixture writes root notes.md, which SOURCE_PATHS includes; targets[changed] also fails TS7053. Use a takeover task to select an excluded non-plan path and type the fixture key, preserving the pause expectation and SOURCE_PATHS. — Fixable: true
TASK 1: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows` — not-green: `promise resolved "{ code: 2, json: {}, …(1) }" instead of rejecting`. The dispatcher returns code 2 with `[bkit-loops] post-fix git diff failed`; use a takeover task to assert that contract or invoke the handler to assert CommandError. Preserve error behavior. — Fixable: true
TASK 2: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance` — not-green: `verify owner PASS 1: expected 'pause' to be 'continue' // Object.is equality`. The recorded fixture authors Q1 while decision-counts.loop owns that question, invalidating gateRerunAtCounts. Take over the fixture to retain only the engine-owned loop question and preserve both rerun paths and green/red expectations. — Fixable: true
TASK 3: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps` — not-green: `expected undefined to match object { number: 8, subStep: 7 }`. The rerun fixture has already answered Try again; take it over to leave the loop unanswered before --rerun, preserving Step 8/7 and Step 10/4 assertions. The same named file also retains the counts-based red-gate resume failure at line 1719 in the supplied green output, so its full DONE WHEN file gate remains unsatisfied. — Fixable: true
TASK 4: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values` — not-green: the blanket verdict-condition ban matches Step 8's preserved pre-router gate-eligibility check. It also expects unquoted NEXT_STEP and APPROVED_SENSITIVE in Step 9 although the preserved contracts place the quoted header there and sensitive approvals in Step 14. Take over the test to check the routing boundary and correct contract locations without weakening no-redecision or sensitive-file coverage. — Fixable: true
TASK 4: `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists` — not-green: `expected -1 to be greater than 0`. Its Step 1 regex requires ### while the existing heading is ##. Take over that parser assumption while keeping single-home, nine-site and non-shadowing assertions. — Fixable: true
TASK 4: `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate` — not-green: generated command lacks literal `Group gate`. The command now uses supported flags, while human gate titles are Context labels. Take over the test to verify executable parser/argument semantics and the Context handoff without restoring unsupported flags. — Fixable: true
TASK 4: `.bkit/instructions.md:6383` `workflow-question-no-reset` — dropping build leaves one active debug carrier below SHARED_MIN.workflow = 2. The required instructions.test.ts test `every clause reaches the cut-off of one surface it applies to` fails with `[ 'workflow-question-no-reset' ]`. Move the remaining debug sentence into its local inventory under the existing single-home rule. — Fixable: true
TASK 4: `.bkit/instructions.md` `workflow-strategy-held` — the diff deletes a fully retired record that the required instructions.test.ts tests `the removed clauses stay on record, and the cut-off skips them` and `retired strategy clauses stay recorded and synced carriers match instructions.md` require. Preserve retirement history without restoring active strategy output; the recorded plan-currency report already distinguishes retired strategy history from the active repeat-tests clause. — Fixable: true
TASK 4: Existing affected audit updates remain incomplete. The supplied diff only adds tests to workflow-shape.test.ts, local-gate-audit.test.ts and counter-prose-audit.test.ts while the task explicitly requires adapting old route/Context/exit-81 assertions and sensitive-files/status-holes coverage. Fresh named evidence still reports workflow-shape 18 failures and local-gate 12 failures, including old per-site exit-81 and literal Context-command assumptions. Update those existing tests to the approved engine-owned contracts and retain behavior coverage; a passing new counter test does not satisfy the full named-file gates. — Fixable: true
TASK 5: Required completion evidence remains missing or failing. The remediation changed-files check exited 1 with related 37 failures and named 81 failures; the recorded fixture typing failure remains. Generation and zero-drift evidence do not establish the DONE WHEN named test files or full static-unit-integration gate, nor a passing final graph check after the final generation. Finish the approved validation after resolving the named task gaps; preserve unattributed environment failures without asserting their cause. — Fixable: true
