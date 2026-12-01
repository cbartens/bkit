Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None.

## Integration Gaps

None.

## Previously Attempted

None.

## Notes

Verified the five tasks in `build-brief-1-2.md` against the complete 968-line group diff and the current sources. The newer brief moves the seven planned tests into three boundary test files and adds directory refusal to Task 1. The group has five tasks and seven test-first cases, within its caps. Each Derived Test Matrix row maps to its task's done condition.

<!-- prettier-ignore -->
| Task | Verification |
| --- | --- |
| 1 | `commitOnePath` uses literal Git selection for add, cached diff and commit. Index, HEAD and filesystem checks refuse present or removed directories, directory replacements and tracked file ancestors before staging. The two planned tests check missing literal spellings, real punctuation-bearing filenames, preserved index bytes and neighboring changes. Existing ledger tests cover deleted files, unchanged files, `..notes` and dangling symlinks. The recorded ledger-file recheck passes all 145 cases. |
| 2 | `checkOnlyBookkeeping` defaults to a six-digit month. Its sole production `allowAnyMonth: true` caller is `bookkeepingPush`. The ledger command, runs wrapper and branches coverage caller retain ordinary validation. Gate and revalidate validate before their external lookups. The three planned tests pass with refusal and positive controls, and the normal-permissions CI file passes all 103 cases. |
| 3 | `resolveActiveRun` checks supplied identifiers before the explicit-file branch, Git lookup and directory scan. Both tests use fail-fast filesystem and process spies for invalid inputs, preserve status bytes, and exercise valid resolution. The dispatch control appends the expected engine-call row. Existing resolver tests passed in the affected-file run. |
| 4 | The revised pending test uses `INVALID`, checks exit 2 and the flag diagnostic, asserts no decision lookup or items, preserves the decision and status bytes, and confirms no deferral ledger was created. Its valid control lists the planted pending item. `build-pending-mutation.md` records the isolated guard omission failing at `unexpected decision lookup`, and the task log records restoration. The restored decisions file passes all 133 cases. |
| 5 | The source and rendered catalogs state the accepted lock recreation race and the next commit's deletion after release, plus literal-file selection and the CI-only month allowance. The group diff includes regenerated distribution files and the catalog hash. The task log records successful generation and ceilings of 79,210 prompt words and 57,977 workflow words. `build-dogfood.md` records the built CLI committing only `literal*.md`, preserving `staged.md` in the index and leaving neighboring changes present. |

The engine test-first audit reports PASS, seven current passes, zero gaps, zero unproven cases and no changed or loosened test bodies. The final copied-baseline evidence in `build-final-fixture-red.md` shows all seven corrected fixtures failing at their intended boundaries. Helper corrections clear setup history, preserve the original process launcher and recognize the fixture's intentional lookup error. Their assertions retain the required behavior.

Independent `bkit ledgers query` calls confirm all five named deferrals fold to `CLOSED`, each with `updates: 2` and clean coverage. The lock-race closure cites the owner's accepted decision. The source changes keep the dispatcher diagnostic path and existing JSONL record shapes. Their command errors use the established reporting contract.

The changed-files gate remains recorded FAIL because the existing workflow test `a second refused close for one FID reuses the open ship-close PR` exceeded 30 seconds. Its unchanged isolated retry passed in 27.80 seconds. The gate recorded 6,364 related-test passes and 7,729 named-test passes, with three skips in each pass, plus passing Node, Bats, lint, format and type checks. This test is outside the five tasks' named done conditions. Under the group-verification contract, the workflow routes that gate result through the later holistic and final checks. This report verifies the group deliverables from the supplied evidence.

Documentation consultation covered the index, architecture, technology, security, testing, observability, data schema and deployment contracts. No missing or starter-only document affected this verification. Rows 6–8 remain outside these five implementation tasks. Verification used source inspection and recorded evidence.

## Identified Gaps Log

None.
