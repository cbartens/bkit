Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A task that changes a folder written with a trailing slash, such as `dist/`, misses the rows that name files inside it
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:2972` · **Goal:** in · **Confidence:** proven · **Evidence:** the code is unchanged since round 1 and now sits on line 2974: `changed` keeps the trailing `/`, so `within("src/old/", "src/old/new.ts")` tests for `src/old//`. With the built modules, `files: ["src/old/"]` returns nothing for a row naming `src/old/new.ts`, and `files: ["src/old"]` returns it. The rows this round's fix reads from `source` are missed the same way. In this repo, `dist/` lists 0 open deferrals and `dist` lists 2. Three promoted plans name a changed folder this way (`docs/plans/202611/1019-git-rules-shell-plan.md`, `docs/plans/202612/1208-record-each-workflow-plan.md` and an archived plan of #1143). It is recorded as an open deferral, `793-search-ledger-rows-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-2972-b40df878`. · **Prior:** C1-3
  - **DONE WHEN:** `rowsNamingPlan` cuts a trailing `/` from the plan's files as it does from the row's paths, and `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan lists a row naming a file inside a folder a task deletes` fails on the row naming `src/old/new.ts` being absent when a task deletes the folder `src/old/`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** In a ledger with two or more rows that have no `kind`, a word search drops the matching rows and returns an unrelated one
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/telemetry.ts:2736` · **Goal:** in · **Confidence:** proven · **Evidence:** the code is unchanged since round 1: `identity` returns `undefined` for a row with no known `kind`, so such rows share one hit and one fold winner. With the built modules, three rows without `kind`, two holding `zebra walrus` and the newest holding neither word, make `queryLedger` with `terms: "zebra walrus"` return only the newest row. Rated `LOW` because no row in the seven ledgers that `bkit ledgers query` reads here lacks a `kind`, so only a hand-written line reaches it. On those seven ledgers, six searches each returned the same number of entries as a line-by-line count. It is recorded as an open deferral, `793-search-ledger-rows-challenge-low-bkit-core-engine-ledgers-telemetry-ts-2736-04cd9369`. · **Prior:** C1-4
  - **DONE WHEN:** with `terms`, `queryLedger` returns every matching row that has no identity of its own, and never a row whose versions hold none of the words; its result without `terms` is unchanged; and `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `a word search returns each matching row without a kind and no unrelated one` fails on the unrelated newest row being returned in place of the two matching rows

<!-- bkit:task 2 end -->
