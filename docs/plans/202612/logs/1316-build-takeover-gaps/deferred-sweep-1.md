Verdict: FAIL
Failures: 1
Lazy: 2

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

18 of the 19 tasks are `Delivered`. Task 6 is `Blocked`: see § Blocking Deferrals. Engine paths are relative to `.bkit/core/engine/commands/workflow/`.

<!-- prettier-ignore -->
| Task | Intended deliverable | Mark | Code | Planned tests |
| --- | --- | --- | --- | --- |
| 1 | `tasks takeover --pending` lists a `Fix now` takeover group until its tests are recorded | Delivered | `open-decision.ts:1153`, `:1184`, `:1217`, `:1269`, `:1274` | `open-decision.test.ts:4131`, `:4151` |
| 2 | A `test-wrong` gap reaches the tests step once through the `Loosened` line; the second time the owner decides | Delivered | `.bkit/core/prompts/bkit-build-plan-verify.md:97-98`, `:126`, `:140`; `bkit-build-plan-tests.md:84-85`; `bkit-build-plan-gaps-remediate.md:97`; `.bkit/core/workflows/bkit-build.md:248`, `:960-962` | `workflow-shape.test.ts:6017`, `:6049` |
| 3 | `tests plan-check --input` refuses a converted plan that lost an accepted condition, kind `accepted` | Delivered | `tests.ts:1405`, `:4482`; `bkit-build.md:638-649`; owner decision form in `.bkit/core/.bkit/trackers.md:173` | `tests.test.ts:3485`, `:3504`, `:3517`; `workflow-shape.test.ts:6058` |
| 4 | The kept fallback is recorded, and four ledger rows are closed | Delivered | `docs/decisions.jsonl:1252` `ACTIVE`; `docs/deferrals.jsonl:1108`, `docs/failures.jsonl:552`, `:553`, `:554` `CLOSED` | n/a — ledger rows only |
| 5 | A group gate red only on a later group's tests goes on; any other failing test in the gate's row starts a fix round. A failure that never reaches the row is the gap of Task 6. | Delivered | `loops.ts:41`, `:308`; `docs/failures.jsonl:555` `CLOSED`, `:556` `OPEN` as planned | `gate-rerun.integration.test.ts:418`, `:432` |
| 6 | A group gate that failed for any reason besides a later group's planned test starts a fix round. The part the owner chose with "Q50 A" works: a failed stage without a report writes a JUnit case, in both gate scripts. | Blocked | `scripts/gate/bkit-gate-changed.mjs:620`, `:637`; `.bkit/templates/scripts/ci/bkit-gate-changed.mjs:396`, `:414` | `scripts/gate/bkit-gate-changed.test.mjs:809`, `:924` |
| 7 | One planned test covers at most one failing test | Delivered | `loops.ts:41-88` | `gate-rerun.integration.test.ts:468` |
| 8 | Formatting differences pass, a missing or changed condition is refused, and an unreadable input is reported | Delivered | `tests.ts:1246-1395`, 104 lines of code against the limit of 105; `package.json:302` `marked` 18.4.4; `docs/technology.md:33` | `tests.test.ts:3569`, `:3587`, `:3604`, `:3650`, `:3666`, `:3691`, `:3717`, `:3750`, `:3782`, `:3793` |
| 9 | A condition with added words is refused; under `### Dropped` a link may follow it | Delivered | `tests.ts:1397`, `:1405` | `tests.test.ts:4080` |
| 10 | A fence left open in one part no longer hides a lost criterion: the check says it could not read the input | Delivered | `tests.ts:1382` | `tests.test.ts:3867` |
| 11 | Only the owner answers a `test-wrong` item | Delivered | `open-decision.ts:1552-1553` | `open-decision.test.ts:2079` |
| 12 | The same rule for a fence left open in the session prompt or a comment, with the line number | Delivered | `tests.ts:1382`, `:1407` | `tests.test.ts:3883`, `:3897` |
| 13 | Emphasis marks on part of a word change nothing | Delivered | `tests.ts:1263` | `tests.test.ts:3622`, `:3807`, `:3823`, `:3838` |
| 14 | The same rule for a code block in a list item | Delivered | `tests.ts:1255`, `:1382` | `tests.test.ts:3912`, `:3927` |
| 15 | A converted plan that was refused is compared again on a resume and in the next run | Delivered | `workflows.ts:3820`, `:3829`, `:3921`; `bkit-build.md:599` | `workflow-shape.test.ts:6082`; `workflows.test.ts:5240` |
| 16 | Absolute and package-relative report paths match the planned file; an ambiguous path starts a fix round | Delivered | `loops.ts:59`, `:74` | `gate-rerun.integration.test.ts:487`, `:500` |
| 17 | Two red `node --test` tests with one name in two suites count as two | Delivered | `junit.ts:780`, `loops.ts:69` | `gate-rerun.integration.test.ts:516`, `:525`; `junit.test.ts:67` |
| 18 | A deleted comment does not come back as the plan, and a plan that quotes the heading keeps its section | Delivered | `workflows.ts:3829`, `:3910` | `workflows.test.ts:5439`, `:5451` |
| 19 | A quoted plan heading stays a heading, so a complete plan is not refused | Delivered | `workflows.ts:3910` | `workflows.test.ts:5451`, taken over from Task 18 |

**Checks run in this step:**

- `tests plan-check` through the built `dist/cli.js`, on ten plan and input pairs in a scratch folder:
  - Exit 1, kind `accepted`: a lost criterion, a lost owner decision, a reworded criterion, and an input whose open code block hides the criteria.
  - Exit 0: a complete plan, other formatting, a criterion quoted under `### Dropped` with its link, an input with no accepted condition, and the lost criterion without `--input`.
  - Exit 2: an input file that does not exist.
- `pnpm -s bkit:text:ceiling check`: ok, prompts 89840 and workflows 59108.
- `tests run` and then `loops next` through the built `dist/cli.js`, in throwaway repositories with a real `node --test` run: the results are in § Blocking Deferrals.

**Read from the build's own records, not run again here:**

- `build-tests-green-final.md`: `PASS`, 44 planned tests green, 0 gaps, 0 unproven.
- `build-holistic-gate` attempt 4 and `build-run-tests` attempt 1: `PASS`, 0 failures. Later commits changed no code, test or prompt.
- `build-plan-verify-holistic-1-4.md`: `PASS`, Tasks 1-19 satisfied, 0 integration gaps. It did not find the gap of Task 6.

## Blocking Deferrals

**Task 6: a group's own failure stays hidden behind a later group's red test.** Open with the owner as [Q90](https://github.com/cbartens/bkit/issues/1316#issuecomment-8258417501). Nobody has accepted it.

- **Promise:** "a group gate that failed for any reason besides a later group's planned test starts a fix round" (plan, Task 6, `DONE WHEN`).
- **Result:** Node's JUnit report leaves out some failures. When a later group's planned test is red in the same run, `loops next` sees only that test and prints `continue`.
- **Blocking test:** the deliverable gives a wrong observable result. `dev` has no such route and always starts a fix round here, so this branch adds the fault.
- **Cause:** `stageRecorder` (`scripts/gate/bkit-gate-changed.mjs:637`) adds a case only when the stage's own report holds no failure. The planned test's failure is in the report, so nothing is added. `redOnLaterTestsOnly` (`loops.ts:41`) then reads an incomplete list.
- **Ledger row:** `docs/deferrals.jsonl:1243` `1316-build-takeover-gaps-node-junit-hides-second-error`, `MEDIUM`, `needs-decision`, `OPEN`.
- **Limit of the fault:** `continue` on a later group's test exists only in a group's verify loop (`loops.ts:304`), so the whole-build gate still has to pass.

Reproduced with Node 24.24.0, the shipped `stageRecorder` and `runnerCommand`, and the built `dist/cli.js`. A later group's planned test is red in every row:

<!-- prettier-ignore -->
| The group's own failure | `loops next` | Expected |
| --- | --- | --- |
| None | `continue` | `continue` |
| An ordinary failing test | `fix` | `fix` |
| A `test()` with a passing subtest that fails itself | `continue` | `fix` |
| A failing `t.after` hook of a `test()` with a subtest | `continue` | `fix` |
| A failing `after` hook inside a `describe` | `continue` | `fix` |
| An error thrown after its test ended, in the planned test's file | `continue` | `fix` |
| An error thrown after its test ended, in another file | `fix` | `fix` |
| A failing `after` hook at the top level of a file | `fix` | `fix` |

With the planned test green, the first and third wrong forms were also run, and both gave `fix`. The template gate runs Vitest only and was not tried.

## Test Coverage Review

None

- `bkit branches scan-diff --disabled-tests --base=dev` returned a complete result with no hit (`disabled: []`, exit 0).
- The same scan on a scratch repository found a removed assertion and an added `it.skip`, so the scanner works.
- A separate text search of the test files in `dev...HEAD` found one removed line, the helper signature `run: (files, fail = "") => {` in `scripts/gate/bkit-gate-changed.test.mjs`. It found no removed assertion, no added skip marker and no deleted test file.

## Exempt Deferrals

`bkit ledgers triage` ran on a copy with the same ledger and plan. It read 28 rows and put 26 in `Exempt` and 2 in `Lazy`.

- Its four tests do not apply to `low-severity` rows or to `out-of-goal` rows from the build challenge, so `Exempt` does not mean that a row was tested.
- One of the 26 is the row of Task 6 (line 1243). The triage finds its reason sound, because a human decision is missing. That does not meet the promise of Task 6, so the item stays in § Blocking Deferrals.

**Declared in the plan:**

<!-- prettier-ignore -->
| Item | Declared in | Leaves uncovered | Reason | Ledger row |
| --- | --- | --- | --- | --- |
| Graph finding `failures-33` | Plan § Out of Scope, and the issue | Nothing now: #1197 task 2 refreshes the graph after a tests step that changes code | `scope-declared` | `docs/failures.jsonl:408` `build-takeover-tests-leave-capability-graph-stale`, `CLOSED` |
| Holistic verify rounds do not use the `Loosened` line | Plan § Out of Scope, and the issue | A wrong planned test found in a holistic round still goes to the owner or the fixer | `scope-declared` | `docs/deferrals.jsonl:1240` `1316-build-takeover-gaps-holistic-rounds-skip-loosened-line`, `LOW`, `OPEN` |
| A type error inside a planned test names no failing test | Plan § Open Questions (Assumption), Task 5 | Such a red still starts a fix round | `scope-declared` | `docs/failures.jsonl:556` `later-group-takeover-invisible-to-gate-rerun`, `OPEN` |
| No recorded return group for an interrupted takeover | Plan § Open Questions, owner decision of 2026-12-29 | An interrupted takeover resumes at Step 7 of its own group | Owner decision | `docs/decisions.jsonl:1252`, `ACTIVE` |
| Known limits of the plan check's reader | Plan Tasks 8 and 12, owner answers "Q70 A" and "Q72 A" of 2026-12-30 | Two rare forms refuse a good plan, and criteria indented as a whole by four spaces pass when lost; an open code block stops the check | Owner decision | `docs/decisions.jsonl:1254`, `:1255`, `ACTIVE` |

**Open deferral rows from the build and its reviews (17).** Each is in `docs/deferrals.jsonl` at the line shown. Keys start with `1316-build-takeover-gaps-`. With line 1240 above, line 1243 in § Blocking Deferrals and the two rows in § Lazy Deferrals, 21 rows of this feature are open.

<!-- prettier-ignore -->
| Line | Key, without the prefix | Leaves uncovered | Reason |
| --- | --- | --- | --- |
| 1112 | `challenge-out-of-goal-bkit-core-engine-commands-workflow-tests-ts-1256-8f0e1aa1` | `MEDIUM`: anyone who can comment on the issue can add an accepted condition, or replace the owner's Success Criteria in the check | `out-of-goal` |
| 1236 | `challenge-out-of-goal-bkit-core-engine-commands-workflow-tests-ts-1349-8f0e1aa1` | The same finding as line 1112, recorded again in a later round | `out-of-goal` |
| 1229 | `challenge-out-of-goal-bkit-core-engine-commands-workflow-tests-ts-1311-d4a9a336` | `MEDIUM`: one long table row or many decision lines in a comment can stall the plan check | `out-of-goal` |
| 1109 | `challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-1194-0212acfd` | A replaced `Fix now` still runs the takeover group early | `low-severity` |
| 1113 | `takeover-under-test-exception-stays-pending` | A takeover group stays pending although a test exception covers its test | `low-severity` |
| 1121 | `landing-low-kept-conditions-refused-over-form` | Bare lines turned into bullets, and quote marks or `[check this first]` under `### Dropped`, are refused | `low-severity` |
| 1122 | `deep-list-nesting-crashes-plan-check` | About 1,000 nested list markers on one line crash the check | `low-severity` |
| 1125 | `plan-check-reader-known-limits` | Rare forms of a `Success Criteria` section are misjudged | `low-severity` |
| 1225 | `challenge-low-bkit-core-workflows-bkit-build-md-895-bff023ed` | A later re-convert puts back a criterion that the owner changed during the build | `low-severity` |
| 1226 | `challenge-low-bkit-core-workflows-bkit-build-md-642-323918e1` | An unreadable input starts a second conversion that cannot help | `low-severity` |
| 1227 | `challenge-low-bkit-core-engine-commands-workflow-tests-ts-1391-d3bc9cdc` | Many owner decisions make the check slow | `low-severity` |
| 1228 | `challenge-low-docs-templates-bkit-audit-dependencies-md-492-91619a88` | The dependency audit's list does not name `marked` | `low-severity` |
| 1232 | `challenge-low-bkit-core-engine-commands-workflow-loops-ts-77-32c770a6` | `loops next` is slow in a large repository after a red on many later tests | `low-severity` |
| 1233 | `challenge-low-bkit-core-engine-commands-workflow-tests-ts-1353-8a03435d` | Sub-items of an owner decision are not compared | `low-severity` |
| 1234 | `challenge-low-bkit-core-engine-commands-workflow-workflows-ts-3771-60d2c09e` | A session that ends before the converter's commit leaves a plan that is taken for a person's own | `low-severity` |
| 1237 | `relative-path-label-drops-suite` | A runner with relative paths that keeps the suite only in the class name still gives two tests one label | `low-severity` |
| 1244 | `bare-label-fits-planned-suite` | A red test outside any suite counts as a later group's planned test of the same name inside a suite. The row names Vitest only; a real `node --test` run gave `continue` as well. | `low-severity` |

Line 1244 breaks no `DONE WHEN`: Task 5 asks for `sameTestName`, which accepts a bare name, and Task 17 says that a test outside any suite keeps its label.

**Closed deferral rows (7):** lines 1108, 1118, 1119, 1120, 1230, 1231 and 1239. Their work landed in this build, or the owner's decision settled it. They leave nothing uncovered.

**Advisory process items, not part of the code:**

- The `Human Confirmation` box in the plan (line 125) is not ticked. The owner's "Q29 A" of 2026-12-30 accepted the plan (`build-decision-1-1.md`).
- `build-summary.md` counts 17 open deferrals. It was written before the five newest rows. 16 of its 17 belong to this feature; the other is `793-oos-ship-sweep-reads-whole-deferrals`, a row of another build that names no feature id.

**Faults of bkit itself that this build recorded, outside the plan.** All are `OPEN` in `docs/failures.jsonl`:

- Line 645, `decision-counter-ignores-decision-files-without-a-row`, `LOW`. Confirmed on a copy of the log: `counters derive` for the next decision file prints 12, although files 12, 13 and 14 exist.
- Line 557, `plan-task-ledger-rows-refused-for-build-execute-agent`, `MEDIUM`.
- Line 560, `second-used-up-verify-pause-refuses-its-own-gap-items`, `MEDIUM`.
- Line 561, `gate-changed-test-file-ends-before-its-last-tests`, `LOW`.

## Lazy Deferrals

The triage found that all four tests hold for both rows: `bounded-remediation`, `in-scope-surface`, `no-external-blocker` and `own-declaration`. Keys start with `1316-build-takeover-gaps-`.

<!-- prettier-ignore -->
| Line | Key, without the prefix | Leaves uncovered | Bounded remediation | `unjustified` row |
| --- | --- | --- | --- | --- |
| 1241 | `conditions-only-in-task-lines-unchecked`, `MEDIUM` | A converted plan can lose a condition that stands only in a task line, as in the build of #1234 | In `tests.ts`, also compare the conditions in the task lines of the accepted plan, with a rule that tells a condition from a work instruction | **Missing** |
| 1242 | `stopped-gate-chain-hides-later-steps`, `LOW` | A gate that stops at its first failing step leaves later steps unrun, and the later gates must catch what they hid | Let the gate report name the steps it did not run, and let `loops next` print `continue` only when every step ran | **Missing** |

- **Missing rows:** the triage writes an `unjustified` / `TRIAGED` row for each. It wrote them on the copy only, because the caller allows no ledger row here. A triage on the real ledger will append both.
- **Doubt about `own-declaration`:** the triage accepts a declaration only from an `Out of Scope` or non-goal section. The plan declares both items elsewhere, before the work started: line 132 with line 154, and line 145. The first also stands in the issue. The bucket follows the triage; whether that is fair is for a person to decide.

## Handover Notes

**Task 6, before the next ship.** The owner answers [Q90](https://github.com/cbartens/bkit/issues/1316#issuecomment-8258417501):

- **A, land with the gap:** record the owner's answer as a decision, name it in line 1243, and run this sweep again. The item then moves to § Exempt Deferrals.
- **B, fix it first:** each form marked `continue` in § Blocking Deferrals starts a fix round, and a planned red subtest inside a `test()` parent still gives `continue`. No planned test covers these forms today, so each needs one in `gate-rerun.integration.test.ts` with a real `node --test` run.
- **Not enough for B:** comparing Node's failure count with its report. For the `after` hook inside a `describe` and for the late error in the planned test's file, Node counts one failure and the report holds one.
