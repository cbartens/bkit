Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4

## Integration Gaps

0. Seams checked between the groups:

- **Naming rows (groups 1, 2 and 4):** `rowsNamingPlan` keeps the group 1 order and status rule. The `ISSUE-N` and URL forms, the `file#symbol` form and the `source` path all feed the same ranking. A row that names the issue and also has a matching `source` ranks as an issue row, once.
- **Other callers:** `featureDeferrals`, `namesFeature` and `pathToken` are unchanged, and `ledgers triage` calls `namedPaths` without a cut. `source` is read only inside `rowsNamingPlan`.
- **Notice (groups 1 and 3):** `ledgers query --terms` and `context ledger-scan` share `cutNotice` and `SEARCH_KEEP`. The query counts the rows of all pages so far, and the scan counts the rows left in its file.
- **Imports:** `context.ts` imports `ledgers.ts`, and not the other way. `node dist/cli.js help` exits 0.
- **Workflows:** `/bkit-plan` Step 4 writes and requires the four files the reviewers read, and Step 5 holds no `ledgers query`, in the source and in five installed copies. The ship pending-items line is unchanged and works through the new search. `/bkit-design` still saves its own `related-decisions.md`, as `Out of Scope` says.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: PASS, 1 of 1 groups.
- `build-plan-verify-holistic-1-2.md`: PASS, 3 of 3 groups. Group 4 was added after it, from challenge round 2 and the owner's answer Q55. Since then only `ledgers.ts`, its `dist/` file, `context.test.ts`, one decision row and `.bkit/friction.jsonl` changed outside `docs/plans/`.

## Notes

All nine tasks meet their `DONE WHEN`. Every `Derived Test Matrix` row has its test, and every `Documentation Updates` row is done.

Checks run in this verification:

- Eight test files, among them the five planned ones: 1125 tests passed. They include the two shipped-line tests through the built CLI.
- 44 audit, render and tool test files that name the changed surfaces: 2987 passed, 9 skipped, 0 failed.
- `tsc --noEmit`, `pnpm bkit:text:ceiling check` (workflows 59128), `pnpm bkit:lint:prose` (0 errors, 3 warnings), `bkit check`, Prettier on the changed files and oxlint on the four engine files exit 0. The CLI doc and instruction tools, run without `--write`, report nothing to change.
- The four changed `dist/` files match their sources, compared in memory after both were minified.
- The #1156 replay on copies of the ledgers lists all three missed deferrals: 0 word matches and 75 rows named in 22 KB, uncut. A decision search past both cuts says `kept 25 of 330`.
- A probe of the built `rowsNamingPlan`: a `source` with `:12`, `:12-14` or `#L4`, or naming the folder, is listed. A `source` that is a number, null, a step name or another file is not listed, and does not crash.
- The search over the four ledgers takes 45.5 ms (sum of medians of 15), against 59.5 ms planned.

Not rerun, evidence kept from earlier steps:

- `pnpm build`, `pnpm bkit:generate` and the packed `bkit install` / `bkit upgrade`, because this step may not build or install. The packed run is from group 1. Groups 2 to 4 changed engine code, tests and ledger rows, but no install code, template, prompt or workflow.
- The proof that each of the three pinning tests of task 8 fails with its line broken, recorded in `build-plan-tasks-3-log.md`. All three pass here.
- The group 4 gate report says every stage passed (86 files, 6802 tests passed, 8 skipped). Its middle part is cut from the file.
- The full test run and the comparison in the next real `/bkit-plan` run belong to the manager. `docs/capabilities.md` is not refreshed, because `graphify` is missing.

Accepted by record:

- `build-decision-1-1.md` (`PLAN_REVIEW`, owner, A) lists the five sensitive-file changes, and the diff matches them. The text ceiling only goes down, 59159 to 59128, with no `reason` change.
- `793-plan-search-adds-rows-naming-issue-or-files` (owner, Q55) settles that `source` is read for rows of every severity.
- The literal-tab test is deleted as the `Supersession Inventory` says.
- The test-first audits of the four groups report 24 red-then-green tests, 0 gaps and 0 unproven.

Known and recorded, no gap: two `LOW` challenge findings are open rows in `docs/deferrals.jsonl` (a plan folder written with a trailing slash, and a search over rows with no `kind`). No `DONE WHEN` names either case.

## Identified Gaps Log

None

