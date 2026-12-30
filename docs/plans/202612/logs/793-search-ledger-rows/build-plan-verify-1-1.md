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

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

All five tasks meet their `DONE WHEN`, judged against the group diff and commit `61ec2c0f2`. The test-first audit reports 20 red-then-green tests, 0 gaps and 0 unproven.

Checks run in this verification:

- The five planned test files plus the instruction-store, CLI doc and render tests: 11 files, 1244 tests passed. All 20 planned tests are among them.
- 55 audit test files that read the changed surfaces, plus `check.integration.test.ts`: 3383 tests passed, 0 failed.
- `pnpm bkit:text:ceiling check` (workflows 59128) and `pnpm bkit:lint:prose` pass. The instruction and CLI doc tools, run without `--write`, exit 0 and report nothing to change. `node dist/cli.js help` exits 0. Prettier on the changed files, `tsc --noEmit` and oxlint on the three engine files are clean.
- The #1156 replay on the real ledger and plan draft lists all three missed deferrals, with 0 word matches and 30 rows named. A decision search past both cuts says `kept 33 of 144`.
- Old and new scan compared for 7 searches on the deferrals and failures ledgers: no key of the old top 40 is missing.
- The four-ledger search takes 42.0 ms (sum of medians of 15), against 59.5 ms planned.
- The packed install the code step left in the scratch folder has the same `dist/`, workflows, prompts and catalogs as the commit. `bkit check` exits 0 there and `ledgers query --terms` finds a row.

Not run here, evidence retained from the code step:

- `pnpm bkit:generate` and `pnpm build` write files, so they were not repeated. `dist/` was compared with the sources by reading the diff, not by a fresh compile.
- `bkit install` and `bkit upgrade` from the tarball: their logs in the scratch folder end normally; their exit codes are not in the logs.
- `docs/capabilities.md` was not regenerated, because `graphify` is missing on this machine. No task requires it.

Accepted by record or instruction:

- `build-decision-1-1.md` (`PLAN_REVIEW`, owner, A) lists the five sensitive-file changes. The diff matches them. The ceiling only goes down, 59159 to 59128.
- `keeps a literal tab inside a matching JSONL line intact` is deleted as the plan's `Supersession Inventory` says. The malformed-line test replaces it.
- The brief's `Deviations` name four tests that fail on this machine: two direnv tests in `husky-pre-push.integration.test.ts` and two in `machine-lock.integration.test.ts`. They were not rerun here. The code step's logs show only those four red, in files this group does not touch.
- The comparison in the next real `/bkit-plan` run is not run: it belongs to the manager.

## Identified Gaps Log

None
