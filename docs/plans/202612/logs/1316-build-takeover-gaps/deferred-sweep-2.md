Verdict: PASS
Failures: 0
Lazy: 2

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

18 of the 19 tasks are `Delivered` in full. Task 6 is delivered except for four forms of failure that the owner accepted: see § Exempt Deferrals. Engine paths are relative to `.bkit/core/engine/commands/workflow/`.

<!-- prettier-ignore -->
| Task | Intended deliverable | Mark | Code | Planned tests |
| --- | --- | --- | --- | --- |
| 1 | `tasks takeover --pending` lists a `Fix now` takeover group until its tests are recorded | Delivered | `open-decision.ts:1153`, `:1184`, `:1217`, `:1269` | `open-decision.test.ts:4131`, `:4151` |
| 2 | A `test-wrong` gap reaches the tests step once through the `Loosened` line; the second time the owner decides | Delivered | `.bkit/core/prompts/bkit-build-plan-verify.md:97-98`, `:126`, `:140`; `bkit-build-plan-tests.md:84-85`; `bkit-build-plan-gaps-remediate.md:97`; `.bkit/core/workflows/bkit-build.md:248`, `:960-962` | `workflow-shape.test.ts:6017`, `:6049` |
| 3 | `tests plan-check --input` refuses a converted plan that lost an accepted condition, kind `accepted` | Delivered | `tests.ts:1405`, `:4482`; `bkit-build.md:638-649`; owner decision form in `.bkit/core/.bkit/trackers.md:173` | `tests.test.ts:3485`, `:3504`, `:3517`; `workflow-shape.test.ts:6058` |
| 4 | The kept fallback is recorded, and four ledger rows are closed | Delivered | `docs/decisions.jsonl:1252` `ACTIVE`; `docs/deferrals.jsonl:1108`, `docs/failures.jsonl:552`, `:553`, `:554` `CLOSED` | n/a — ledger rows only |
| 5 | A group gate red only on a later group's tests goes on; any other failing test in the gate's row starts a fix round | Delivered | `loops.ts:41`, `:308`; `docs/failures.jsonl:555` `CLOSED`, `:556` `OPEN` as planned | `gate-rerun.integration.test.ts:418`, `:432` |
| 6 | A group gate that failed for any reason besides a later group's planned test starts a fix round; every failed stage without a report writes a JUnit case, in both gate scripts | Delivered, with an accepted exception (`Exempt`) | `scripts/gate/bkit-gate-changed.mjs:620`, `:637`; `.bkit/templates/scripts/ci/bkit-gate-changed.mjs:396`, `:414`; `.bkit/core/.bkit/workflows.md:1885` | `scripts/gate/bkit-gate-changed.test.mjs:809`, `:924` |
| 7 | One planned test covers at most one failing test | Delivered | `loops.ts:41-88` | `gate-rerun.integration.test.ts:468` |
| 8 | Formatting differences pass, a missing or changed condition is refused, and an unreadable input is reported | Delivered | `tests.ts:1246-1395`, 104 lines of code against the limit of 105; `package.json:302` `marked` 18.4.4; `docs/technology.md:33` | `tests.test.ts:3569`, `:3587`, `:3604`, `:3650`, `:3666`, `:3691`, `:3717`, `:3750`, `:3782`, `:3793` |
| 9 | A condition with added words is refused; under `### Dropped` a link may follow it | Delivered | `tests.ts:1397`, `:1405` | `tests.test.ts:4080` |
| 10 | A fence left open in one part no longer hides a lost criterion: the check says it could not read the input | Delivered | `tests.ts:1382` | `tests.test.ts:3867` |
| 11 | Only the owner answers a `test-wrong` item | Delivered | `open-decision.ts:1552-1553` | `open-decision.test.ts:2079` |
| 12 | The same rule for a fence left open in the session prompt or a comment, with the line number | Delivered | `tests.ts:1382`, `:1405` | `tests.test.ts:3883`, `:3897` |
| 13 | Emphasis marks on part of a word change nothing | Delivered | `tests.ts:1263` | `tests.test.ts:3622`, `:3807`, `:3823`, `:3838` |
| 14 | The same rule for a code block in a list item | Delivered | `tests.ts:1382` | `tests.test.ts:3912`, `:3927` |
| 15 | A converted plan that was refused is compared again on a resume and in the next run | Delivered | `workflows.ts:3820`, `:3829`, `:3921`; `bkit-build.md:599` | `workflow-shape.test.ts:6082`; `workflows.test.ts:5240` |
| 16 | Absolute and package-relative report paths match the planned file; an ambiguous path starts a fix round | Delivered | `loops.ts:59` | `gate-rerun.integration.test.ts:487`, `:500` |
| 17 | Two red `node --test` tests with one name in two suites count as two | Delivered | `junit.ts:780`, `loops.ts:69` | `gate-rerun.integration.test.ts:516`, `:525`; `junit.test.ts:67` |
| 18 | A deleted comment does not come back as the plan, and a plan that quotes the heading keeps its section | Delivered | `workflows.ts:3829`, `:3910` | `workflows.test.ts:5439`, `:5451` |
| 19 | A quoted plan heading stays a heading, so a complete plan is not refused | Delivered | `workflows.ts:3910` | `workflows.test.ts:5451`, taken over from Task 18 |

**Checks run in this sweep:**

- No code, test, prompt or workflow changed after the last whole-build gate (`1c4fb33f4`) and the last full test run (`40cbcb683`). The commits since then touch only ledgers, run files, `docs/roadmap.md` and `.bkit/*.jsonl`.
- All 43 planned test names stand in their files.
- The six planned vitest files: 1202 of 1202 tests passed, exit 0.
- `scripts/gate/bkit-gate-changed.test.mjs`:
  - The two planned tests of Task 6, run by name: 2 of 2 passed, exit 0.
  - The whole file, run once: exit 1, 21 passed, 1 failed, and the run ended after 22 tests, before the planned ones. The failed test is `lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures`. Its message says that two other builds held the shared tests lock and that vitest gave up after 60 seconds. It is not counted against the build: in the build's own run, which held that lock, this test and the whole file passed (`run-tests-1.md`). The whole file was not run again here.
- `tests plan-check` through the built `dist/cli.js`, on scratch plans:
  - Exit 1, kind `accepted`: a lost criterion, a lost owner decision, a reworded criterion, and an input whose open code block hides the criteria, reported as "could not read the input" with line 10.
  - Exit 0: a complete plan, other list and bold marks, an input with no accepted condition, and the lost criterion without `--input`.
- `pnpm -s bkit:text:ceiling check`: ok, prompts 89840 and workflows 59108.
- The ledger rows of Tasks 4 and 5 were read with `bkit ledgers query`, which picks the newest row by time. `docs/failures.jsonl:576` and `:593` stand lower in the file, but they are older than `:556` and `:555`.

**Read from the build's own records:** `build-tests-green-final.md` `PASS` with 0 gaps, `build-holistic-gate` attempt 4 `PASS`, `build-run-tests` attempt 1 `PASS`, and `build-plan-verify-holistic-1-4.md` `PASS`.

## Blocking Deferrals

None

The gap of Task 6, which blocked `deferred-sweep-1.md`, moved to § Exempt Deferrals because the owner accepted it. The code is unchanged and still has the gap.

## Test Coverage Review

None

- `bkit branches scan-diff --disabled-tests --base=dev` returned a complete result with no hit (`disabled: []`, exit 0).
- A separate text search of the test files in `dev...HEAD` found one removed line, the helper signature `run: (files, fail = "") => {` in `scripts/gate/bkit-gate-changed.test.mjs`. It found no removed assertion and no deleted test file.

## Exempt Deferrals

`bkit ledgers triage` ran on a scratch copy of the committed tree only. It read 28 rows, put 26 in `Exempt` and 2 in `Lazy`, and wrote nothing. Its four tests do not apply to `low-severity` rows or to `out-of-goal` rows from the build challenge, so `Exempt` does not mean that such a row was tested.

**Task 6: a group's own `node --test` failure can stay hidden behind a later group's red test.**

- **Leaves uncovered:** when a later group's planned test is red in the same group gate, `loops next` prints `continue` instead of `fix` for four forms of failure, because Node's JUnit report leaves them out. `continue` for later tests exists only in a group's verify loop (`loops.ts:304-310`), so the whole-build gate still has to pass.
- **Declared:** `docs/deferrals.jsonl:1245` `1316-build-takeover-gaps-node-junit-hides-second-error`, `MEDIUM`, `needs-decision`, `OPEN`, written on 2026-12-31 and narrowed after the owner's answer.
- **Why it is exempt:** the owner accepted landing with the gap, "Q90 A" of 2026-12-31. `docs/decisions.jsonl:1352` `1316-node-report-gap-in-group-gate-accepted` is `ACTIVE` with `decided.by` = `owner`. This newer owner decision narrows the promise of Task 6.
- **How far the acceptance was checked:** three records agree: the decision row, the `Answered: A` line on [Q90](https://github.com/cbartens/bkit/issues/1316#issuecomment-8258417501), and the `owner-answer` row of 23:13:06 UTC in `status.jsonl`, `via: manager`. All three were written on the manager's side. The owner's own message was not seen in this sweep. If the owner did not give this answer, the verdict is `FAIL`.
- **Both rows are correct.** Q90 named three kinds of failure, and the four forms in the narrowed row all belong to them, so the row claims no more than the owner accepted. Reproduced here with Node 24.24.0, the shipped `stageRecorder` and `runnerCommand`, and the built `dist/cli.js`:

<!-- prettier-ignore -->
| The group's own failure, with a later group's planned test red | `loops next` | As the row says |
| --- | --- | --- |
| None | `continue` | yes |
| An ordinary failing test | `fix` | yes |
| A `test()` with a passing subtest that fails itself | `continue` | yes, accepted |
| A failing `t.after` hook of a `test()` with a subtest | `continue` | yes, accepted |
| A failing `after` hook inside a `describe` | `continue` | yes, accepted |
| An error thrown after its test ended, in the planned test's file | `continue` | yes, accepted |
| An error thrown after its test ended, in another file | `fix` | yes |
| A failing `after` hook at the top level of a file | `fix` | yes |

- With the planned test green, each of the four forms gives `fix`.
- The row's remark on the simple fix also holds. Node's failure count equals its report for the `after` hook inside a `describe` and for the late error, so comparing the two misses both. For a planned red subtest inside a `test()` parent Node counts 2 and reports 1, so the comparison would start a needless fix round.
- **Two remarks that block nothing:**
  - The triage puts the row in `Exempt` only because its reason is `needs-decision`. That decision is now made, so the exemption rests on the owner's acceptance, not on that test.
  - `.bkit/core/.bkit/workflows.md:1885` says that "any other failing test starts a fix round" and does not name the accepted exception.

**Declared in the plan:**

<!-- prettier-ignore -->
| Item | Declared in | Leaves uncovered | Reason | Ledger row |
| --- | --- | --- | --- | --- |
| Graph finding `failures-33` | Plan § Out of Scope | Nothing now | `scope-declared` | `docs/failures.jsonl:408` `build-takeover-tests-leave-capability-graph-stale`, `CLOSED` |
| Holistic verify rounds do not use the `Loosened` line | Plan § Out of Scope | A wrong planned test found in a holistic round still goes to the owner or the fixer | `scope-declared` | `docs/deferrals.jsonl:1240` `1316-build-takeover-gaps-holistic-rounds-skip-loosened-line`, `LOW`, `OPEN` |
| A type error inside a planned test names no failing test | Plan § Open Questions (Assumption), Task 5 | Such a red still starts a fix round | `scope-declared` | `docs/failures.jsonl:556` `later-group-takeover-invisible-to-gate-rerun`, `OPEN` |
| No recorded return group for an interrupted takeover | Plan § Open Questions, owner decision of 2026-12-29 | An interrupted takeover resumes at Step 7 of its own group | Owner decision | `docs/decisions.jsonl:1252`, `ACTIVE` |
| Known limits of the plan check's reader | Plan Tasks 8 and 12, "Q70 A" and "Q72 A" of 2026-12-30 | Two rare forms refuse a good plan, some rare forms of a `Success Criteria` section pass when an item is lost, and an open code block stops the check | Owner decision | `docs/decisions.jsonl:1254`, `:1255`, `ACTIVE`; `docs/deferrals.jsonl:1125`, `OPEN` |

**Other open deferral rows of the build and its reviews (17).** Each is in `docs/deferrals.jsonl` at the line shown. Keys start with `1316-build-takeover-gaps-`. With lines 1240 and 1245 above, 19 rows of this feature are `OPEN`; the two in § Lazy Deferrals are `TRIAGED`.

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
| 1244 | `bare-label-fits-planned-suite` | A red test outside any suite counts as a later group's planned test of the same name inside a suite | `low-severity` |

**Closed deferral rows (7):** lines 1108, 1118, 1119, 1120, 1230, 1231 and 1239. They leave nothing uncovered.

**Advisory process item:** the `Human Confirmation` box in the plan (line 125) is not ticked. The owner's "Q29 A" of 2026-12-30 accepted the plan (`build-decision-1-1.md`).

**Missing rows:** none. Every item above has a ledger row or an owner decision row.

## Lazy Deferrals

Both rows are already adjudicated in `docs/deferrals.jsonl`, with `reason` `unjustified` and `status` `TRIAGED`. All four tests held for both: `bounded-remediation`, `in-scope-surface`, `no-external-blocker` and `own-declaration`. Keys start with `1316-build-takeover-gaps-`.

<!-- prettier-ignore -->
| Key, without the prefix | Leaves uncovered | Bounded remediation | Declared, then `unjustified` |
| --- | --- | --- | --- |
| `conditions-only-in-task-lines-unchecked`, `MEDIUM` | A converted plan can lose a condition that stands only in a task line | In `tests.ts`, also compare the conditions in the task lines of the accepted plan, with a rule that tells a condition from a work instruction | Line 1241, then line 1246 |
| `stopped-gate-chain-hides-later-steps`, `LOW` | A gate that stops at its first failing step leaves later steps unrun, and the later gates must catch what they hid | Let the gate report name the steps it did not run, and let `loops next` print `continue` only when every step ran | Line 1242, then line 1247 |

- **Decision of the manager, not of the owner:** the plan and both rows stay as they are, and these two do not block the landing. The rules of this sweep give the same result, because a lazy deferral never blocks the merge.
- **Doubt about `own-declaration`:** the triage accepts a declaration only from an `Out of Scope` or non-goal section. The plan declares both items as assumptions, at lines 132 and 145, so the bucket follows the section they stand in.

## Handover Notes

None
