Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A plan for an issue misses the open deferrals that name it as `ISSUE-N` or by its URL, so reviewers never see work already deferred to that issue
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:2976` · **Goal:** in · **Confidence:** proven · **Evidence:** `namesFeature` accepts only `N` / `#N` at the start of a reference (or the whole FID), while `.bkit/core/.bkit/jsonl.md` § Key & References documents `ISSUE-217` as the tracker id form. Run on a copy of `docs/deferrals.jsonl` with the built CLI, `context ledger-scan --plan` leaves out `1236-model-effort-separate` for `--fid=1202-model-effort`, `1236-mechanical-fixes-separate` for `1197-task-groups-fail` and `1236-mechanical-routing-separate` for `1271-routing`: each is `TRIAGED` and names that issue only as `https://github.com/cbartens/bkit/issues/N`. `rowsNamingPlan` also returns nothing for `["ISSUE-131"]` with FID `131-install-snippet`, and nothing for a Linear or Jira issue URL of `ENG-123` with FID `eng-123-install`. Success criterion 4 says open deferrals naming the plan's issue reach the file.
  - **DONE WHEN:** `rowsNamingPlan` ranks a row as an issue row when a `references` entry names the issue as `N`, `#N`, `ISSUE-N`, the Linear or Jira key, or the issue's tracker URL (`issueRefs` in `fids.ts` already reads `ISSUE-N` and the three trackers' URLs); a longer number and a URL to another repository's issue still do not match; `featureDeferrals` and `bkit ledgers triage` behave as before; and `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan lists the open rows that name the issue as ISSUE-N or by its tracker URL` fails on the rows with `ISSUE-1156`, `https://github.com/o/r/issues/1156` and, for `eng-123-slug`, `https://linear.app/acme/issue/ENG-123/title` being absent from the list

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A plan that changes a file misses the open deferrals that name it as `file#symbol`, so known open problems in that file stay hidden from reviewers
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:2977` · **Goal:** in · **Confidence:** proven · **Evidence:** `pathToken` cuts a `:line` suffix but keeps `#symbol`, so `.bkit/core/engine/commands/workflow/decisions.ts#counts` never equals the changed file. With the built CLI, a plan whose task updates `.bkit/core/engine/commands/workflow/decisions.ts` does not list the open row `1038-gate-only-loop-question-wording`. `1038-pending-takeover-interruption` is missed the same way for `bkit-build.md`, `tasks.ts` and `step-table.ts`.
  - **DONE WHEN:** `rowsNamingPlan` cuts a `#…` suffix from a row's path before it compares it, so such a row is listed as naming the exact file; `pathToken` and `bkit ledgers triage` behave as before; and `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan lists a row that names a symbol or heading of a changed file after a #` fails on the row with the reference `.bkit/core/workflows/bkit-plan.md#Step 4` being absent from the list

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A task that changes a folder written with a trailing slash, such as `dist/`, misses the rows that name files inside it
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:2972` · **Goal:** in · **Confidence:** proven · **Evidence:** the trailing `/` is cut from the row's paths but not from the plan's files, so `within("dist/", "dist/x.js")` tests for `dist//`. `rowsNamingPlan` with `files: ["src/old/"]` returns nothing for a row naming `src/old/new.ts`, and returns it for `src/old`. Of 357 plan files on disk, 3 kinds of folder reference occur, and `docs/plans/202611/1019-git-rules-shell-plan.md` (`dist/`) misses 2 open deferrals today.
  - **DONE WHEN:** `rowsNamingPlan` cuts a trailing `/` from the plan's files as it does from the row's paths, and `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan lists a row naming a file inside a folder a task deletes` fails on the row naming `src/old/new.ts` being absent when a task deletes the folder `src/old/`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** In a ledger with two or more rows that have no `kind`, a word search drops the matching rows and returns an unrelated one
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/telemetry.ts:2736` · **Goal:** in · **Confidence:** proven · **Evidence:** `identity` returns `undefined` for a row with no known `kind`, so all such rows share one hit and one fold winner. With the built CLI, three rows without `kind` (two holding `zebra walrus`, the newest holding neither word) make `context ledger-scan --terms='zebra walrus'` write only the unrelated newest row. Keyed kinds with neither `key` nor `ts` collapse the same way: of two matching rows only the last is written. The plan's Edge Cases say a row with a bad timestamp or no key is reported and still searched and written. Rated `LOW` because `bkit ledgers append` refuses such rows and none of the four ledgers here holds one, so only a hand-written line reaches it.
  - **DONE WHEN:** with `terms`, `queryLedger` returns every matching row that has no identity of its own, and never a row whose versions hold none of the words; its result without `terms` is unchanged; and `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `a word search returns each matching row without a kind and no unrelated one` fails on the unrelated newest row being returned in place of the two matching rows

<!-- bkit:task 4 end -->
