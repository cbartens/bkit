Verdict: FAIL
Failures: 1
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

Plan: `docs/plans/202612/793-search-ledger-rows-plan.md`. Diff base: `59c853333db8221b4d435b410ef2d5cab0ce8f18`. Branch head: `5281c6ab2`.

## Planned vs Delivered

### Success criteria

- **Criterion 1, one search command with a notice: `Delivered`.**
  - `--terms` is at `.bkit/core/engine/commands/workflow/ledgers.ts:1079`, the search at `.bkit/core/engine/ledgers/telemetry.ts:2701`, the notice at `ledgers.ts:2571`.
  - The built command, run on a copy of this repository's ledgers with `--ledger=decisions --status=ACTIVE --terms="keyword search ledger" --brief`, returned 18 rows, strongest first, coverage `clean`.
  - Tests: `ledgers.test.ts:3458`, `:3479`, `:3509`, `:3529`, `:3548`.
- **Criterion 2, `related-knowledge.md` and `related-decisions.md` hold matches only and say when they were cut: `Delivered`.**
  - `.bkit/core/workflows/bkit-plan.md:363-364` writes both by search, and Step 5 holds no `ledgers query`.
  - Run on the copied ledgers, the decisions file said `kept 22 of 198 matching lines` and the knowledge file `kept 21 of 29 matching lines`.
  - The knowledge file also lists lessons that name the plan's files, as the owner answered ("Q41 A", 30 December 2026).
- **Criterion 3, the other three files still contain every row they contain today: `Blocked`.** See `Blocking Deferrals`. The part "written through the same search" is delivered (`context.ts:3226`, `bkit-plan.md:361-362`, `bkit-ship.md:590`), and `ship-pending-items.md` lost no row in 45 replayed searches.
- **Criterion 4, open deferrals on the touched surfaces or naming the issue: `Delivered`.**
  - `rowsNamingPlan` is at `ledgers.ts:2968`; the fixture test is at `context.test.ts:884`.
  - The replay of the #1156 run on the copied ledger found 0 word matches and listed 77 rows, all three missed rows among them.
  - One `LOW` case stays open, a plan folder written with a trailing slash. See `Exempt Deferrals`.
- **Criterion 5, search time measured, no runtime beyond Node: `Delivered`.**
  - The decision row `793-no-search-index-measured` records 59.5 ms and that no index is needed.
  - The built search takes 24.2 ms here (sum of four medians of 15 runs), below the plan's limit of 120 ms.
  - `package.json` is unchanged.

### Tasks

- **Tasks 1 to 9: `Delivered`** against their own `DONE WHEN` lines.
  - All 27 planned test names exist in their files. `build-tests-green-final.md` reports 0 gaps and 0 unproven.
  - `run-tests-1.md:7864` says `every stage passed` (159 files, 10,932 tests passed, 3 skipped). I did not run it again.
- **Task 4:** five installed copies of `/bkit-plan` hold four `ledger-scan` calls and no `ledgers query --ledger` call. Ten installed copies of the two reviewer prompts hold the new line.
- **Task 5:** the packed-package run is taken from `build-plan-tasks-1-log.md`, not repeated.
- **Documentation Updates:** every row is done. The plan names five passages of `workflows.md`. Four exist and are updated. The fifth, a step table for `/bkit-plan`, is not in the file at the diff base, so nothing is left to change.
- **Ledger rows:** `bkit ledgers check` finds all 10 keys of the plan's `Ledger rows` line, `missing: []`.

## Blocking Deferrals

### B1: `related-failures.md` and `related-deferrals.md` can hold fewer rows than before

- **Deliverable:** success criterion 3, "still contain every row they contain today" (plan line 89, and the issue's own text). Declared 30 December 2026.
- **Blocking test met:** the deliverable produces a wrong observable result.
- **What happens:** for the same ledger and the same words, the build at the diff base writes rows that this branch leaves out.

I replayed the recorded search words of 45 December plan runs on the branch's ledgers, old build against new build: 45 deferral searches, 45 failure searches, and 45 ship searches by feature id.

<!-- prettier-ignore -->
| Recorded run | File | Entries before | Entries now | Entries lost |
| --- | --- | --- | --- | --- |
| `1143-guard-refuse-instead` | failures | 15 | 11 | `test-timeout-a9b674d15883354c`, `test-timeout-06d2e77b1cb732ed`, `claude-opencode-deny-misses-force-flag-after-two-short-flags`, `nested-repo-shell-write-to-outer-ledger-not-hard-denied` |
| `688-stats-run-tokens` | failures | 8 | 5 | `bkit-cloud-opencode-job-never-installs-repo-deps`, `codex-guard-allows-commands-other-hosts-ask-on`, `steps-placeholder-gate-false-positive-on-derived-issue-dump` |
| `1177-build-challenge-judge` | failures | 6 | 5 | `outside-finding-no-route` |
| `995-hand-every-subagent` | failures | 13 | 12 | `runs-context-ref-labels-timeout-under-full-gate` |
| `1237-shared-findings-engine` | deferrals | 33 | 32 | `883-oos-measure-check-quality` |

Total: 10 of 1,295 entries, in 5 of 135 searches.

- **Reproduce**, once with the diff base's `dist/cli.js` and once with the branch's:

  ```bash
  node dist/cli.js context ledger-scan --terms="context codex antigravity opencode subagent stats" --source=docs/failures.jsonl --artifact=tmp/out.md --fid=688-stats-run-tokens --step=plan-fetch-context
  ```

  The old file keeps 11 lines (22 KB). The new one keeps 5 (9 KB), although the next three rows would bring it only to 15 KB of the 50 KB allowed.

- **Cause:** the search itself loses nothing; before the cut, 0 entries are missing. `selectLedger` (`.bkit/core/engine/commands/workflow/context.ts:1828`, estimate at `:1836`) does not keep the rows that fit. It estimates a row count from the average row size. The search now writes each key once, so rows from further down the ranking enter the 40. `docs/failures.jsonl` has three rows of about 39 KB each. When they enter, the average rises, and the cut drops small, stronger rows above them.
- **Not caused by newer rows alone:** on the ledgers at the plan's base (`703c1a6c3`), 2 of 1,249 entries are lost. The plan's sentence "drops 0 of 1,359 keys, before and after the 50 KB cut" (plan line 46) does not hold in this replay.
- **Why the checks missed it:** no test compares the files after the cut. The group 1 verification compared 7 searches (`build-plan-verify-1-1.md`).
- **Owner's words:** the Q40 question, answered "A" on 30 December 2026, says of this choice: "Nothing that reviewers find today is lost."
- **Limit of the finding:** the affected files carry a notice that they were cut. `ship-pending-items.md` lost nothing in the replay.

## Test Coverage Review

The scan completed and returned one hit.

- **`.bkit/core/engine/commands/workflow/context.test.ts:721`, `keeps a literal tab inside a matching JSONL line intact`: `Retired`.**
  - **Removed assertion:** a matching line with a raw tab inside a JSON string is written unchanged.
  - **Approval:** the owner accepted the plan on 30 December 2026 ("Q39 A", https://github.com/cbartens/bkit/issues/793#issuecomment-8208168636). The plan version linked there (`f5062003a`) names this test for deletion in `Supersession Inventory`, and the changed behaviour under `Changed behaviour`. The question's own text does not name the test.
  - **No current requirement left uncovered:** a raw tab makes the line invalid JSON, and the requirement is now to report it and not write it. `context.test.ts:1040`, `ledger-scan reports a malformed matching line and does not write it, and still writes a row with a bad timestamp`, uses the same tabbed line, expects it to be absent from the file, and expects its line number in the log.
  - **Runner:** `pnpm bkit:gate:changed` ran `context.test.ts`, 154 tests passed (`run-tests-1.md:1408`).

## Exempt Deferrals

`bkit ledgers triage` ran on a scratch copy of the branch, so it could not write to the repository. It matched 8 rows: all `Exempt`, 0 written.

- **`793-oos-one-merged-ledger-file`**, `scope-declared`, plan § Out of Scope, 30 December 2026. Leaves out one merged ledger file, which belongs to #795.
- **`793-oos-search-by-meaning`**, `scope-declared`, plan § Out of Scope, 30 December 2026. Leaves out search by meaning, which belongs to #794.
- **`546-fts5-until-measured-ranking-gap`**, `scope-declared`, plan § Out of Scope. Leaves out a search index until a recorded lookup shows a ranking gap.
- **`793-oos-design-related-decisions-reader`**, `scope-declared`, plan § Out of Scope, 30 December 2026. `/bkit-design` still saves every active decision; #1381 replaces that file.
- **`793-oos-ship-sweep-reads-whole-deferrals`**, `scope-declared`, plan § Out of Scope and Q3, accepted by the owner ("Q39 A"). The ship sweep still reads the whole deferrals ledger. The follow-up is filed as #1434, and the row does not name it yet.
- **`1156-oos-fetch-context-deferrals-fold-incomplete`**, `scope-declared`, declared by #1156. Criterion 4 delivers it. The row is still `TRIAGED`, and the plan closes it in the landing change.
- **`793-search-ledger-rows-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-2972-b40df878`**, `low-severity`. A plan folder written with a trailing slash, such as `dist/`, misses the rows that name files inside it.
- **`793-search-ledger-rows-challenge-low-bkit-core-engine-ledgers-telemetry-ts-2736-04cd9369`**, `low-severity`. A search over two or more rows with no `kind` returns a wrong row. The challenge report found no such row in the ledgers.

Open process steps of the plan, advisory only:

- **Manual Verification, Step 3:** the comparison in the next real `/bkit-plan` run is not this build's work. Its box stays open.
- **Gates 1 to 4, the three `Human Confirmation` boxes and the `Automated Tests` boxes** are not ticked. The owner's acceptance is recorded in `build-decision-1-1.md`.
- **Full suites:** the plan names `pnpm bkit:gate:static-unit-integration`, `pnpm test:coverage:unit` and `pnpm test:integration`. The branch logs show `pnpm bkit:gate:changed` only.

## Lazy Deferrals

None

## Handover Notes

**B1, before the next ship:**

- Make `selectLedger` keep the longest run of leading rows that fits 200 lines and 51,200 bytes, and rebuild `dist/`. In the same replay, that cut loses 0 of 1,295 entries on the branch's ledgers, and 0 on the ledgers at the plan's base.
- Add the missing coverage: a test in `.bkit/core/engine/commands/workflow/context.test.ts` where small matching rows stand above one row of about 40 KB. It must fail on the small rows being cut although they fit.
- The other way to settle it is an owner answer that accepts the lost rows, because criterion 3 and the Q40 question both promise none.

**For the landing, not blocking:**

- A trial merge with local `dev` conflicts in `.bkit/version`, `DETAILS.md`, `docs/capabilities.md` and `scripts/gate/bkit-text-ceiling.json`. All but the word limit file are generated.
- The workflow word limit is 59116 on the branch and 59134 on local `dev`. Run `pnpm bkit:text:ceiling lower` again after the merge.
- Close `1156-oos-fetch-context-deferrals-fold-incomplete`, and add #1434 to `793-oos-ship-sweep-reads-whole-deferrals`.
