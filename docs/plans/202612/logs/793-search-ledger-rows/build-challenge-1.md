Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A plan that changes a file misses the open deferrals that name it only in `source`, the field where bkit stores each deferred challenge finding's file, so reviewers do not see most known open problems in that file
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:2983` · **Goal:** in · **Confidence:** proven · **Evidence:** `rowsNamingPlan` takes its paths from `namedPaths`, which reads only `remediation` and `references`. `challengeDeferrals` (`.bkit/core/engine/commands/workflow/challenge.ts:464`) writes the file as `source: f.location`, with `references: [fid]` and, on a `LOW` row, no `remediation`. With the built modules, a row with `source: "src/x.ts:12"` is not returned for `files: ["src/x.ts"]`. In `docs/deferrals.jsonl`, 371 of the 662 open rows have a `source` that names an existing file which neither their `references` nor their `remediation` names (22 are `MEDIUM`, the rest `LOW`). For the #1156 draft the list holds 30 rows, and 75 once `source` is read. Success criterion 4 and the Process Sketch say an open deferral that names a changed file is in `related-deferrals.md`. Reading `source` keeps the budget: over the 45 December drafts with readable task files, the median list grows from 29 to 72 rows (7 KB to 22 KB), the longest is 136 rows, and none passes 200 lines or 50 KB. The recorded decision `793-plan-search-adds-rows-naming-issue-or-files` rejects matching a file name in prose, and does not mention `source`.
  - **DONE WHEN:** `rowsNamingPlan` also reads the path in a row's `source`, with its `:line` or `#…` suffix cut, so such a row is listed as naming the exact file; `bkit ledgers triage` and `featureDeferrals` behave as before; and `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan lists a row that names a changed file only in its source field` fails on the row with the source `.bkit/core/workflows/bkit-plan.md:402`, and no path in `references` or `remediation`, being absent from the list

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A task that changes a folder written with a trailing slash, such as `dist/`, misses the rows that name files inside it
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:2972` · **Goal:** in · **Confidence:** proven · **Evidence:** the code is unchanged since round 1 and now sits on line 2973: `changed` keeps the trailing `/`, so `within("src/old/", "src/old/new.ts")` tests for `src/old//`. With the built modules, `files: ["src/old/"]` returns nothing for a row naming `src/old/new.ts`, and `files: ["src/old"]` returns it. Of 9,951 task files in the plans on disk, 4 are written this way (`dist/` in `docs/plans/202611/1019-git-rules-shell-plan.md`). It is recorded as an open deferral, `793-search-ledger-rows-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-2972-b40df878`. · **Prior:** C1-3
  - **DONE WHEN:** `rowsNamingPlan` cuts a trailing `/` from the plan's files as it does from the row's paths, and `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan lists a row naming a file inside a folder a task deletes` fails on the row naming `src/old/new.ts` being absent when a task deletes the folder `src/old/`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** In a ledger with two or more rows that have no `kind`, a word search drops the matching rows and returns an unrelated one
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/telemetry.ts:2736` · **Goal:** in · **Confidence:** proven · **Evidence:** the code is unchanged since round 1: rows with no known `kind` share one identity, so they share one hit and one fold winner. With the built modules, three rows without `kind`, two holding `zebra walrus` and the newest holding neither word, make `queryLedger` with `terms: "zebra walrus"` return only the newest row. Rated `LOW` because none of the four ledgers here holds a row without `kind` or `key`, so only a hand-written line reaches it. It is recorded as an open deferral, `793-search-ledger-rows-challenge-low-bkit-core-engine-ledgers-telemetry-ts-2736-04cd9369`. · **Prior:** C1-4
  - **DONE WHEN:** with `terms`, `queryLedger` returns every matching row that has no identity of its own, and never a row whose versions hold none of the words; its result without `terms` is unchanged; and `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `a word search returns each matching row without a kind and no unrelated one` fails on the unrelated newest row being returned in place of the two matching rows

<!-- bkit:task 3 end -->
