Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

Plan: `docs/plans/202612/793-search-ledger-rows-plan.md`. Diff base: local `dev` at `5a8e5ab74`. Branch head: `75b9ff8b0`.

Scope: gap B1 of `deferred-sweep-1.md`, the fix `4a7e1854b` and the merge `75b9ff8b0`. The other deliverables keep the evidence of `deferred-sweep-1.md`; I checked that the merge did not change them.

## Planned vs Delivered

### Gap B1 and success criterion 3: `Delivered`

"`related-deferrals.md`, `related-failures.md` and `ship-pending-items.md` … still contain every row they contain today."

- **Replay of the recorded searches:** 135 searches of 45 plan runs, the old build with its own cut against the new build with its own cut.

  <!-- prettier-ignore -->
  | Ledgers of | Entries before | Entries lost |
  | --- | --- | --- |
  | `75b9ff8b0`, the merged branch | 1,293 | 0 |
  | `4a7e1854b`, the fix | 1,295 | 0 |
  | `5281c6ab2`, the state of sweep 1 | 1,295 | 0 |
  | `5a8e5ab74`, local `dev` | 1,289 | 0 |
  | `703c1a6c3`, the plan's base | 1,249 | 0 |

- **Control:** the same replay with the build before the fix finds the 10 lost entries in 5 searches that sweep 1 lists.
- **Through the command itself:** 104 searches with `compare.sh` lose 0 entries, repeat none, and no call fails.
- **Limit that stays, not blocking:** an entry can still drop off the end when a stronger entry was updated and its current text is longer than the older version the old build wrote.
  - I found it only with made-up searches: 7 of 54,920 entries in 7 of 3,000 searches of common ledger words. Without the fix, the same searches lose 237.
  - Example: `files medium stops utility` on `docs/deferrals.jsonl` keeps 20 rows, not 21, because one row grew from 2,398 to 2,521 bytes.
  - No cut can avoid this while the file holds current rows only and 50 KB. The owner chose current rows (Q1, "Q40 A"), and the plan's edge case "The 40 rows exceed 50 KB" keeps the cut. The file says that it was cut.

### The fix `4a7e1854b`: `Delivered`

- **Correct:** `selectLedger` (`.bkit/core/engine/commands/workflow/context.ts:1835`) lowers the row count by one until the rows fit. The running size only grows, so the result is the largest count that fits 200 lines and 51,200 bytes. It never keeps fewer rows than the old estimate. A first row that is too large on its own is still kept, as before.
- **Complete:** `selectLedger` is the only place that estimated a row count. The list of naming rows (`context.ts:2205`) already adds rows until the limit.
- **Its test fails without it:** in a scratch copy with the old code, `context.test.ts:253` fails with 26 rows kept, not 30, and the other 155 tests pass. With the fix, all 156 pass. This agrees with `directed-fix-1-red.md`. The second new test, `:269`, pins behaviour that already worked, so it passes both ways.
- **Nothing else changed:** the commit holds the loop, two tests, the built file, one decision row, one deferral row that now names #1434, and the run's log and status rows.
- **Wording to correct, not blocking:** the new row of `793-search-matches-every-version-writes-current-row` in `docs/decisions.jsonl` says two things that are not exact.
  - "0 of 1,349 entries" counts the old search with the new cut, because `probe.mjs` cuts both sides with the new build. Against the real old build the number is 0 of 1,295.
  - "After the cut it also drops none, because the cut keeps every leading row that fits" reads as a guarantee. It holds for the 135 recorded searches, not for every search.

### The merge `75b9ff8b0`: `Delivered`

- **Both sides are whole:** the branch changed 106 files and `dev` changed 282. The merge carries every one, and no other file. Every line that a side added or removed is there, except in the four files that conflicted.
- **The four conflicts hold generated values only**, and each new value is right:
  - `scripts/gate/bkit-text-ceiling.json`: 59103 is the base's 59147, less the 31 words this branch cut and the 13 words `dev` cut. `pnpm bkit:text:ceiling check` passes.
  - `.bkit/version`: `bkit check` on a scratch copy exits 0.
  - `docs/capabilities.md` and `DETAILS.md`: `pnpm bkit:graph:check` says `docs/capabilities.md matches a rebuild at 75b9ff8b0`, and `DETAILS.md` holds the same figures.
- **Ledgers:** decisions 1,332 lines, deferrals 1,168, failures 619, knowledge 204. No line is lost, repeated or unreadable.
- **`dist/`:** a fresh compile of the merged source equals the committed files.
- **Tests I ran on the merged branch:** 21 named files, 2,608 tests, all passed. They cover the search, the cut, the shipped plan and ship lines, the instruction texts, the renders, and the code #1376 brought in.

### The other deliverables: `Delivered`

- Criteria 1, 2, 4 and 5 and Tasks 1 to 9 stay as `deferred-sweep-1.md` records them. `dev` did not touch the search code (`context.ts`, `ledgers.ts`, `telemetry.ts`).
- `bkit ledgers check` finds all 10 keys of the plan's `Ledger rows` line, `missing: []`.

## Blocking Deferrals

None

## Test Coverage Review

The scan against `5a8e5ab74` completed and returned one hit, the same as in sweep 1.

- **`.bkit/core/engine/commands/workflow/context.test.ts:745`, `keeps a literal tab inside a matching JSONL line intact`: `Retired`.**
  - **Removed assertion:** a matching line with a raw tab inside a JSON string is written unchanged.
  - **Approval:** the owner accepted the plan on 30 December 2026 ("Q39 A", https://github.com/cbartens/bkit/issues/793#issuecomment-8208168636). Its `Supersession Inventory` names this test for deletion.
  - **No current requirement left uncovered:** `context.test.ts:1064`, `ledger-scan reports a malformed matching line and does not write it, and still writes a row with a bad timestamp`, expects the tabbed line to be absent from the file and its line number in the log. It passed in my run of the file (156 tests).

## Exempt Deferrals

`bkit ledgers triage` ran on a scratch copy, so it could not write to the repository. It matched 8 rows: all `Exempt`, 0 written.

- **`793-oos-one-merged-ledger-file`**, `scope-declared`: one merged ledger file belongs to #795.
- **`793-oos-search-by-meaning`**, `scope-declared`: search by meaning belongs to #794.
- **`546-fts5-until-measured-ranking-gap`**, `scope-declared`: no search index until a recorded lookup shows a ranking gap.
- **`793-oos-design-related-decisions-reader`**, `scope-declared`: `/bkit-design` still saves every active decision; #1381 replaces that file.
- **`793-oos-ship-sweep-reads-whole-deferrals`**, `scope-declared`: the ship sweep still reads the whole deferrals ledger. The row now names #1434, which is open.
- **`1156-oos-fetch-context-deferrals-fold-incomplete`**, `scope-declared`: criterion 4 delivers it. The row is still `TRIAGED`, and the landing change closes it.
- **`793-search-ledger-rows-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-2972-b40df878`**, `low-severity`: a plan folder written with a trailing slash misses the rows that name files inside it.
- **`793-search-ledger-rows-challenge-low-bkit-core-engine-ledgers-telemetry-ts-2736-04cd9369`**, `low-severity`: a search over two or more rows with no `kind` returns a wrong row.

Open process steps of the plan, advisory only:

- **Manual Verification, Step 3:** the comparison in the next real `/bkit-plan` run is not this build's work. Its box stays open.
- **Gates 1 to 4, the three `Human Confirmation` boxes and the `Automated Tests` boxes** are not ticked.
- **Test gate:** the logs show no gate run after the fix and the merge. `run-tests-1.md` is older than both. I was told not to run one.

## Lazy Deferrals

None

## Handover Notes

None
