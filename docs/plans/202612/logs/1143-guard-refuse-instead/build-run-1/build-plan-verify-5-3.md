Verdict: PASS
Failures: 0
Fixable: false
Tasks: 14, 15, 16, 17
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 5

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

`build-plan-verify-5-1.md` (attempt 1, `FAIL`, 5 gaps, `Tasks: 15`) with fix round `build-plan-gaps-remediate-5-1-log.md`; `build-plan-verify-5-2.md` (attempt 2, `FAIL`, 2 gaps, `Tasks: 15, 16`) with decision record `build-decision-1-5.md` (Q1 "Try again", owner) and fix round `build-plan-gaps-remediate-5-2-log.md` (`Fixed: 2`).

## Notes

Mode `Group`, attempt 3. Judged against `build-diff-5-3.md` (52 files since `32527dc6b`) and HEAD `458e9a97f`; the fix-round changes since the round-2 commit `9d904f4ef` were read with `git diff 9d904f4ef HEAD`. The brief has no `Deviations` section. Decision record `build-decision-1-5.md` (`bkit decisions answers`): Q1 "Try again — the owner's choice (owner, 2026-12-04)", `assumed: false`; Q2 (Task 14) and Q3 (Task 17) carry no answer, so no record accepts a gap, and none is needed. Records `build-decision-1-1.md` to `1-4.md` answer earlier groups only. Load stayed at or below 6.67 before each run. No host refusal hit this run. The test-first audit `build-tests-green-5-3.md` is `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, with no `Taken over`, `Updated tests` or `Already landed` section.

**Round 2 gaps, one by one:**

- TASK 14 gap (13 ask rows in the root `.claude/settings.json`): closed. Commit `602fd8fe2` deletes the whole `"ask"` block (the 13 rows) by hand; `.bkit/version` carries the new hash. `grep -c '"ask"'` finds 0 lines in `.claude/settings.json`, `.bkit/shared/.claude/settings.json`, `.bkit/shared/.opencode/opencode.json` and `.opencode/opencode.json`. Known-hit checks: `"deny"` hits all four files (1, 1, 3, 76 lines), and the same ask search finds the key in `602fd8fe2~1:.claude/settings.json`. `settings-ask-rules.test.ts` passes, both tests.
- The permission-mode tool deny row is still left out, on purpose: neither `shell-permissions.ts` nor `.bkit/shared/.claude/settings.json` names a permission-mode tool (search for `permission-mode`, `ExitPlanMode`, `EnterPlanMode` empty; known hit `deny` in the same file found). The plan names no tool, and the manager decided it stays out. Surfaced again, not a gap: DONE WHEN allows the row to be left out when the build tells the owner.
- TASK 17 gap (matrix rows missing): closed. `MATRIX_LISTS` now takes dotted list paths and adds `refuse-once.json` `recoverable`, `skipCi` and `limits.depth`, and `lost-work.json` `cleanup`. I listed every array in the five `tests/fixtures/guard-tiers/*.json` files against `MATRIX_LISTS`: every list command now has a row. `hard.json`: `matrix` plus all six lists. `secret.json`: `matrix`, `fetch`, `envReads` and `envUploads`. `production.json`: `matrix`, `commands` and `sweeps`; both `probes` commands are `matrix` commands. `lost-work.json`: `matrix`, `lostWork`, `mainCheckout` and `cleanup`. `refuse-once.json`: `matrix`, `recoverable`, `skipCi`, `limits.depth`, `machineWide`, `stashRead` and `chained`.
- Left out of the matrix, and not counted as gaps: `limits.deadline` (one string; a test row cannot reliably trigger a parse timeout, as round 2 also judged); `retry.command` and `retry.other`, which are the inputs of the same-command and other-command retry tests, and `retry.command` is a `matrix` command anyway; and the `redaction.*.input` strings, which test secret redaction in the retry log, not a tier.
- No expected verdict was loosened. The fix round changed only the test file, with 19 lines, all additions apart from one doc-comment line and the `doc[list]` read becoming the dotted-path reduce. No fixture changed, no existing `matrix` `expect` changed, and no existing `MATRIX_LISTS` entry changed. The new rows match the tier model. `git reset HEAD~1 --soft` and `lost-work` `git reset` copy the `git stash push -m wip` rows: allowed in a clean feature worktree, refused once when work is at risk or in the main checkout. `git stash pop` and `git filter-branch --tree-filter true` are refused once on every row, the `bkit [skip ci]` commit is allowed on every row, and `limits.depth` is denied on every row (the plan's "depth and length hard").
- Still open, though I do not count it as a gap: a list item with a fixed `like` (for example `hard` lists → `deny`, `skipCi` → `allow`) keeps its expected verdict in the test's `MATRIX_LISTS`, not in the fixture. So the UPDATE wording "each case gains the expected verdict" holds for `matrix` entries, `tier` items and lists copied from a `matrix` command. The DONE WHEN gate is met: every fixture command has its 12 rows on each host, and changing any verdict a fixture holds fails the test (`mismatches` must equal `[]`, `rows === cases.length * 12`).

**Tests run now** (`pnpm bkit:test:file`, files named):

- `shell-permissions.test.ts`, `write.test.ts`, `opencode.integration.test.ts`, `settings-ask-rules.test.ts`, `instructions-sources.test.ts`, `guard.integration.test.ts`, `guard.test.ts`, `local-asks.test.ts`: 8 files, 222 of 222 pass.
- `index.integration.test.ts`, `guardrails-cursor.integration.test.ts` (T6 included), `upgrade.integration.test.ts`: 3 files, 462 of 462 pass (104.4 s).
- `guardrails-parity.integration.test.ts`: 103 of 103 pass (99.5 s), the 25 `guardrails tier matrix — all five hosts` tests included.
- Static gate `node dist/cli.js tests changed --base=32527dc6b --fallback=bkit:gate:static`: exit 0, `gate: bkit:gate:changed`, `verdict: PASS`, "[bkit:gate:changed] every stage passed". Vitest `related`: 131 of 131 files, 7540 passed and 3 skipped. Vitest `named`: 144 of 144 files, 8528 passed and 3 skipped. The two `node --test` runs printed "13 passed, 0 failed", and the third passed 17 of 17. `bats` passed 22 of 22. `lint` (oxlint `--deny-warnings`) passed, `format` printed "All matched files use Prettier code style!", and `types` (`pnpm typecheck`) passed. Non-blocking setup lines, verbatim: "[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB" and "[cloud-setup] provision 'cli' failed (non-blocking): exit 1".
- `node dist/cli.js check`: "0 write(s) would occur.", so the mirrors match the sources (TASK 14's `bkit upgrade` re-render). It wrote the git-ignored `.bkit/advisories.md`, and `git status` shows no tracked change.

**Per task:**

- TASK 14: satisfied. All nine planned tests pass, the DONE WHEN test files pass, `write.test.ts` passes with the "Retired v6.2.0 shipped Claude asks removed" row in `docs/migrations.md` (line 53), and the mirrors are in sync. The permission-mode row is surfaced, as above.
- TASK 15: satisfied, unchanged since round 2. Its six planned tests and `guard.test.ts` pass. The `docs/data-schema.md` rows (lines 64-65), the `docs/observability.md` `Guard retries` row (line 45) and the `cli.md` `### guard` section are present. Round 2 ran the bad `--since` exit 2 live; I did not run a valid `--since` in this checkout, because the main checkout's outbox holds live retries.
- TASK 16: satisfied, unchanged since round 2. Its seven planned tests pass, and `docs/migrations.md` line 54 holds the "Local ask rules removed or moved" row.
- TASK 17: satisfied, as above.

**Mandatory checks:** every Derived Test Matrix row owned by tasks 14-17 has its test in that task's DONE WHEN (row 242 moved to TASK 28). Every task's tests pass, and the group gate passes. The group 5 Documentation Updates rows are done (`docs/data-schema.md`, `docs/observability.md`, both `docs/migrations.md` rows, `.bkit/core/.bkit/cli.md`). Observability: the roll-up throws on a failed friction or cursor write instead of hiding it.

**Not recorded, per the caller's "edit nothing but your report":** round 2's note still stands. The round-1 remediation log reports a flake, a 180 s spawn timeout in `guardrails-cursor.integration.test.ts` under load that passed alone. It needs a `docs/failures.jsonl` row, and the plan already lists the related key `guardrails-cursor-linear-time-test-1s-budget-under-load`. It did not recur in this run.

## Identified Gaps Log

None

