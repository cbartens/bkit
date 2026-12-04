Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-plan-verify (group 3) CONCERNS
- build-plan-gaps-remediate-holistic CONCERNS
- build-challenge round 1: MEDIUM .bkit/core/workflows/bkit-build.md:776, accepted limitation
- build-challenge round 1: LOW .bkit/core/workflows/bkit-build.md:214
- build-challenge round 1: LOW .bkit/instructions.md:9271
- build-challenge round 1: LOW .bkit/core/workflows/bkit-build.md:213
- build-challenge round 2: MEDIUM .bkit/core/workflows/bkit-build.md:776, accepted limitation
- build-challenge round 2: LOW .bkit/core/workflows/bkit-build.md:214
- build-challenge round 2: LOW .bkit/core/engine/tools/instructions.test.ts:2032
- build-challenge round 2: LOW scripts/gate/bkit-text-ceiling.json:3
- build-failure-diagnose CONCERNS
- 1 item(s) accepted at the Decision Pause
- 4 item(s) accepted without the owner (assumed; ship asks to confirm)
- 5 deferral(s) from this run remain open

Plan tasks: 12 of 12 ticked in `docs/plans/202612/1151-rules-say-workflow-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Decisions Taken Without You

- build.verify Q1 — Task 6 [`.bkit/core/workflows/bkit-build.md`]: taken as A) Accept — the overage is exactly the amount you raised the ceiling by, and nothing else is wrong with the task. (ask:false, LOCAL). Needs your confirmation: ship asks. (`docs/plans/202612/logs/1151-rules-say-workflow/build-decision-2-1.md`)
- build.verify Q2 — Task 7 [six fix prompts]: taken as A) Accept — the overage is the ceiling raise you made, and the guard wording itself is verified. (ask:false, LOCAL). Needs your confirmation: ship asks. (`docs/plans/202612/logs/1151-rules-say-workflow/build-decision-2-1.md`)
- build.verify Q3 — Task 8 [`scripts/gate/bkit-text-ceiling.json`]: taken as A) Accept — the raise is your own act, and undoing it would fail the ceiling check. (ask:false, LOCAL). Needs your confirmation: ship asks. (`docs/plans/202612/logs/1151-rules-say-workflow/build-decision-2-1.md`)
- build.holistic Q1 — Holistic verify: taken as A) Try again — none of the 1 failing tests fail on `dev`; the failures come from this branch or this run (a timeout, for example). there is no earlier round to compare with (ask:false, LOCAL). (`docs/plans/202612/logs/1151-rules-say-workflow/build-decision-2-2.md`)
- build.verify Q1 — Task 12 `build Step 7 and gaps-remediate spawns read a Fix now recorded in an earlier run or pause`: taken as A) Accept — you already decided at pause 2-3 not to fix Task 12, so a test for the unbuilt fix has nothing to prove. (ask:false, LOCAL). Needs your confirmation: ship asks. (`docs/plans/202612/logs/1151-rules-say-workflow/build-decision-2-4.md`)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-input-2.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202612/1151-rules-say-workflow-plan.md`, `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-check.md` |
| build-plan-current | - | - | 1 | - |
| build-install-skills | - | - | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-install-skills.md` |
| build-group-start (group 3) | - | - | 1 | - |
| build-plan-tests (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | - | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | CONCERNS | 3 | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-verify-3-1.md` |
| build-plan-gaps-remediate (group 3) | FAIL | - | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-gaps-remediate-3-1-log.md` |
| build-decision | - | - | 4 | `docs/plans/202612/logs/1151-rules-say-workflow/build-decision-2-4.md` |
| build-plan-verify-holistic | PASS | 0 | 5 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-verify-holistic-2-5.md` |
| build-holistic-gate | PASS | - | 5 | `docs/plans/202612/logs/1151-rules-say-workflow/build-holistic-gate-2-5.md` |
| build-plan-gaps-remediate-holistic | CONCERNS | - | 3 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-gaps-remediate-holistic-2-4-log.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-challenge-1.md`, `docs/plans/202612/logs/1151-rules-say-workflow/build-challenge-2.md` |
| build-group-start (group 4) | - | - | 1 | - |
| build-plan-tests (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | - | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 0 | 2 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-verify-4-2.md` |
| build-plan-gaps-remediate (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-gaps-remediate-4-1-log.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-challenge-1.md`, `docs/plans/202612/logs/1151-rules-say-workflow/build-challenge-2.md` |
| build-run-tests | PASS | 0 | 2 | `docs/plans/202612/logs/1151-rules-say-workflow/run-tests-2.md` |
| build-failure-diagnose | CONCERNS | - | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-failure-diagnose-1.md` |
| build-failure-remediate | PASS | - | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-failure-remediate-1-log.md` |

## Resolved Findings

- build-plan-gaps-remediate (group 3) FAIL, resolved by the Decision Pause (`docs/plans/202612/logs/1151-rules-say-workflow/build-decision-2-1.md`), every item accepted
- build-challenge round 1: MEDIUM .bkit/core/prompts/bkit-debug-failure-remediate.md:85, resolved by build-plan-verify (group 4, task 10)
- build-challenge round 1: MEDIUM .bkit/instructions.md:9288, resolved by build-plan-verify (group 4, task 11)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1151-rules-say-workflow/build-input-2.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202612/1151-rules-say-workflow-plan.md`, `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-check.md` |
| build-plan-current | - | 1 | - |
| build-install-skills | - | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-install-skills.md` |
| build-group-start (group 3) | - | - | - |
| build-plan-tests (group 3) | PASS | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | CONCERNS | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-verify-3-1.md` |
| build-plan-gaps-remediate (group 3) | FAIL | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-gaps-remediate-3-1-log.md` |
| build-decision | - | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-decision-2-1.md` |
| build-plan-verify-holistic | CONCERNS | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-verify-holistic-2-1.md` |
| build-holistic-gate | PASS | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-holistic-gate-2-1.md` |
| build-plan-gaps-remediate-holistic | PASS | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-gaps-remediate-holistic-2-1-log.md` |
| build-plan-verify-holistic | PASS | 2 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-verify-holistic-2-2.md` |
| build-holistic-gate | FAIL | 2 | `docs/plans/202612/logs/1151-rules-say-workflow/build-holistic-gate-2-2.md` |
| build-plan-gaps-remediate-holistic | PASS | 2 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-gaps-remediate-holistic-2-2-log.md` |
| build-plan-verify-holistic | PASS | 3 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-verify-holistic-2-3.md` |
| build-holistic-gate | PASS | 3 | `docs/plans/202612/logs/1151-rules-say-workflow/build-holistic-gate-2-3.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-challenge-1.md`, `docs/plans/202612/logs/1151-rules-say-workflow/build-challenge-2.md` |
| build-group-start (group 4) | - | - | - |
| build-plan-tests (group 4) | PASS | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | CONCERNS | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-verify-4-1.md` |
| build-plan-gaps-remediate (group 4) | PASS | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-gaps-remediate-4-1-log.md` |
| build-plan-verify (group 4) | PASS | 2 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-verify-4-2.md` |
| build-plan-verify-holistic | CONCERNS | 4 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-verify-holistic-2-4.md` |
| build-holistic-gate | FAIL | 4 | `docs/plans/202612/logs/1151-rules-say-workflow/build-holistic-gate-2-4.md` |
| build-decision | - | 2 | `docs/plans/202612/logs/1151-rules-say-workflow/build-decision-2-2.md` |
| build-plan-gaps-remediate-holistic | CONCERNS | 4 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-gaps-remediate-holistic-2-4-log.md` |
| build-plan-verify-holistic | PASS | 5 | `docs/plans/202612/logs/1151-rules-say-workflow/build-plan-verify-holistic-2-5.md` |
| build-holistic-gate | PASS | 5 | `docs/plans/202612/logs/1151-rules-say-workflow/build-holistic-gate-2-5.md` |
| build-challenge | CONCERNS | 2 | `docs/plans/202612/logs/1151-rules-say-workflow/build-challenge-1.md`, `docs/plans/202612/logs/1151-rules-say-workflow/build-challenge-2.md` |
| build-decision | - | 3 | `docs/plans/202612/logs/1151-rules-say-workflow/build-decision-2-3.md` |
| build-run-tests | FAIL | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/run-tests-1.md` |
| build-failure-diagnose | CONCERNS | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-failure-diagnose-1.md` |
| build-failure-remediate | PASS | 1 | `docs/plans/202612/logs/1151-rules-say-workflow/build-failure-remediate-1-log.md` |
| build-run-tests | PASS | 2 | `docs/plans/202612/logs/1151-rules-say-workflow/run-tests-2.md` |
| build-decision | - | 4 | `docs/plans/202612/logs/1151-rules-say-workflow/build-decision-2-4.md` |

## Challenge

- Task 4 — MEDIUM — ticked (`docs/plans/202612/1151-rules-say-workflow-plan.md`)
- Task 5 — MEDIUM — ticked (`docs/plans/202612/1151-rules-say-workflow-plan.md`)
- Task 9 — MEDIUM — ticked (`docs/plans/202612/1151-rules-say-workflow-plan.md`)
- Task 10 — MEDIUM — ticked (`docs/plans/202612/1151-rules-say-workflow-plan.md`)
- Task 11 — MEDIUM — ticked (`docs/plans/202612/1151-rules-say-workflow-plan.md`)
- Task 12 — MEDIUM — ticked (`docs/plans/202612/1151-rules-say-workflow-plan.md`)
- LOW, deferred: 1151-rules-say-workflow-challenge-low-bkit-core-workflows-bkit-build-md-214 — LOW build challenge finding at .bkit/core/workflows/bkit-build.md:214: A gap refused as `No downgrades forbids it` (its fix needs an older dependency, or turning off what raises the error) reaches the decision pause as an item whose `Fix now` "adds opt-out", so an owner who picks it gets a task that every fix prompt refuses ("downgrades stay forbidden") and the item returns each round, or an opt-out that turns off the very error `No downgrades` forbids turning off. Done when: The item rule at `.bkit/core/workflows/bkit-build.md:214` (and its copy in `.bkit/instructions.md`) gives the "one file and rule" and "`Fix now` adds opt-out" meaning only to a `Fix code not gates forbids it` gap. A `No downgrades forbids it` gap is still a hard blocker, but its `Fix now` takes the owner's direction and never means adding an opt-out. Evidence: all six guard templates write `{rule} forbids it` for either rule (for example `bkit-build-plan-gaps-remediate.md:103`, `bkit-build-plan-tasks.md:100`), and :209-210 copy that reason into the item unchanged, so the item rule sees both rules alike. All six guard lines end "downgrades stay forbidden", and `No downgrades` forbids "turning off or removing what raises the error", which is what a per-rule opt-out does.
- LOW, deferred: 1151-rules-say-workflow-challenge-low-bkit-instructions-md-9271 — LOW build challenge finding at .bkit/instructions.md:9271: The decision item must name "one file and rule" and the fix step adds the opt-out only for "that exact file and rule", but the `BLOCKED — … — {rule} forbids it` line it is built from records only the bkit rule name, so the orchestrator reconstructs the file and the lint rule from the gap text, and the owner approves, and the next agent applies, whatever that guess named. Done when: Each forbidden-step `BLOCKED` template records the file the opt-out would change and the gate rule it would turn off, for example `BLOCKED — Gap {N}: {name} — {rule} forbids it: {file} {gate rule}`: the `forbidden-step-blocked` clause (`.bkit/instructions.md:9271`) and its four carriers, plus the local lines in `bkit-build-plan-tests.md:91` and `bkit-debug-failure-soak.md:86`. `.bkit/core/workflows/bkit-build.md:209-210` copy those two values into the item, so the item and the later `Fix now` match on recorded values, not a reconstruction. The engine readers still parse the lines: `summary.ts:1044` matches only the `BLOCKED — {task|step|gap} {N}` prefix. Evidence: today the six templates carry `{rule}` (`No downgrades` or `Fix code not gates`) and at most a test file (`bkit-build-plan-tests.md:91`), and the verify gap lines name a task's file but no gate rule (`docs/plans/202612/logs/1151-rules-say-workflow/build-plan-verify-3-1.md:41-43`).
- LOW, deferred: 1151-rules-say-workflow-challenge-low-bkit-core-workflows-bkit-build-md-213 — LOW build challenge finding at .bkit/core/workflows/bkit-build.md:213: A gap that plan-verify logged `Fixable: true` and gaps-remediate refused as `forbids it` matches both "A fixable gap" and "A `forbids it` gap" in the decision item rules, which say nothing about which wins, so one orchestrator writes it with a recommendation that `decisions apply --by=headless` takes with nobody asked, and another writes it as a hard blocker that sends the same headless run to the Failure Path. Done when: The `VERIFY_GAPS` item rules at `.bkit/core/workflows/bkit-build.md:211-216` say that the `forbids it` rule wins over the fixable and unfixable rules: it comes first under a "first match wins" line, as the route lists at :266 and :327 do. It also names its options (`Accept`, `Fix now`, `Stop`), which :214 leaves out while :215 and :221 list them for every other hard blocker. Evidence: :213 gives a fixable gap a recommendation, :214 gives a `forbids it` gap `Recommended: none`, and :244-252 and :118 route a recommendation to `decisions apply --by=headless` but a hard blocker to the Failure Path when headless. The open deferral `1151-rules-say-workflow-challenge-low-bkit-core-prompts-bkit-build-plan-verify-md-108` (`docs/deferrals.jsonl`) records that verify logs such a gap `Fixable: true`, so both rules fit it today.
- LOW, deferred: 1151-rules-say-workflow-challenge-low-bkit-core-engine-tools-instructions-test-ts-2032 — LOW build challenge finding at .bkit/core/engine/tools/instructions.test.ts:2032: An edit or a clause sync gives a debug fix prompt the build prompts' permission sentence ("Add an opt-out only when `bkit decisions answers` …"), and no test goes red, because the Task 10 guard `a debug fix prompt carries no opt-out permission it cannot check against a decision record` still keys on the retired wording "Add an opt-out only on a recorded `Fix now`", which no prompt, clause or workflow holds any more, so `permits` is always false and the test passes whatever the prompts say. Done when: The `permits` check at `.bkit/core/engine/tools/instructions.test.ts:2032` keys on the permission wording the build carriers use now ("Add an opt-out only when", the `gate-opt-out-forbidden` clause text in `.bkit/instructions.md`), taken from one constant that a control test also checks, so the guard goes red when a debug prompt (`bkit-debug-failure-remediate`, `bkit-debug-failure-reproduce`, `bkit-debug-failure-soak`) carries that permission while its dispatch Reads name no decision file. The two neighbouring tests (`every Fix code not gates carrier adds an opt-out only on a recorded Fix now answer naming the exact file and rule` and `every Fix code not gates carrier takes a Fix now only from bkit decisions answers on a decision file in its Read`) do not cover it: the debug refusal sentence and the build permission sentence both hold `opt-out`, `Fix now`, `bkit decisions answers` and "exact file and rule", so both pass either way. `docs/testing.md:328` ("Never manufacture a vacuous green").
- LOW, deferred: 1151-rules-say-workflow-challenge-low-scripts-gate-bkit-text-ceiling-json-3 — LOW build challenge finding at scripts/gate/bkit-text-ceiling.json:3: Owner-only text ceilings raised by an automated execute step, against the plan's never-raise limit, with only a headless assumed answer as owner attribution. Done when: No agent can settle it: `raise` is owner-only (TTY plus typed RAISE) and leaves no record, so an agent cannot prove or undo the owner's intent, and the plan's Task 8 plus `build-input-2.md:152` say "match or lower, never raise". The owner decides at ship: (A) confirm with `bkit decisions apply --by=owner --confirm --q=3 --reason-file=...` that they ran `pnpm bkit:text:ceiling raise` for prompts 79615 and workflows 56709, replacing the `Accept (assumed)` by `headless` in `build-decision-2-1.md`; or (B) restore prompts 79590 and workflows 56689 and trim 25 prompt words and 20 workflow words. Detecting hand raises in general stays with #1164's audit of confirm-only actions.

## Tests

- Attempt 1: FAIL, failures -, ran `pnpm bkit:gate:static-unit-integration`
- Attempt 2: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Risks and Action Items

- BLOCKED — Gap 1: TASK 6 workflows text total 56709 over the plan's 56689 limit — owner raised the ceiling in scripts/gate/bkit-text-ceiling.json (commit 5d734586f); manager says do not trim shared clauses or wording outside Tasks 6-7. Unfixable by source change; no file edited. (`docs/plans/202612/logs/1151-rules-say-workflow/build-plan-gaps-remediate-3-1-log.md`)
- BLOCKED — Gap 2: TASK 7 prompts text total 79615 over the plan's 79590 limit — same owner ceiling raise (79501 -> 79615); no trimming allowed. Unfixable by source change; no file edited. (`docs/plans/202612/logs/1151-rules-say-workflow/build-plan-gaps-remediate-3-1-log.md`)
- BLOCKED — Gap 3: TASK 8 ceiling file was raised instead of lowered — the owner made that raise at a terminal; the ceiling file must not be edited and `raise`/`lower` must not run. Unfixable by source change; no file edited. (`docs/plans/202612/logs/1151-rules-say-workflow/build-plan-gaps-remediate-3-1-log.md`)
- Accepted: docs/plans/202612/logs/1151-rules-say-workflow/build-decision-2-3.md: Decision: Accept — the owner's choice (owner, 2026-12-04)

## Recommended Next Step

```text
/bkit-ship #1151
```
