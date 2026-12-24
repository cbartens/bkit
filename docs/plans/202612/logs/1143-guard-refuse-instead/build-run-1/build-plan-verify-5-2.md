Verdict: FAIL
Failures: 2
Fixable: true
Tasks: 15, 16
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

`build-plan-verify-5-1.md` (attempt 1, `FAIL`, 5 gaps, `Tasks: 15`); fix round `build-plan-gaps-remediate-5-1-log.md` (`Fixed: 3`); takeover group 9 (`build-plan-tests-9-log.md`, TASK 28) and commit `151ac70e1` (fixture file).

## Notes

Mode `Group`, attempt 2 (last). Judged against `build-diff-5-2.md` and HEAD `9d904f4ef`. The brief has no `Deviations` section. Decision records `build-decision-1-1.md` to `build-decision-1-4.md` answer only earlier `Verify` retries; none accepts a group 5 gap. Load stayed at or below 5.74 before each run. No host refusal hit this run. The test-first audit `build-tests-green-5-2.md` is `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, with no `Taken over`, `Unproven`, `Updated tests` or `Already landed` section.

**Round 1 gaps, one by one:**

- Gap 1 (`npm publish`): closed. Takeover TASK 28 (`9d904f4ef`, group 9) moved `npm publish` from the test's refused-once list to its hard list; the diff is that one line move and nothing else. The test passes. It now belongs to TASK 28 (Derived Test Matrix row at plan line 277), so it no longer holds TASK 14 back.
- Gap 2 (13 ask rows in the root `.claude/settings.json`): still open, on purpose, `Fixable: false`. The file still holds exactly the 13 rows. `settings-ask-rules.test.ts` `.claude/settings.json has no curl/wget ask row` fails with "expected [ 'Bash(git push:*)', …(12) ] to be undefined". It is the only failure in the static gate. Nobody edited the file.
- Gap 3 (fixture file not tracked): closed. `git ls-files tests/fixtures/local-asks-6.2.0` lists `.claude/settings.local.json`, `.codex/rules/local.rules` and `opencode.json`. `git check-ignore -v --no-index` matches `.gitignore:121:!/tests/fixtures/local-asks-6.2.0/.claude/settings.local.json`, which sits below `# <!-- bkit:end -->` at line 112. The remediation log says line 75; the actual line is 121. Commit `151ac70e1` tracks the file.
- Gap 4 (matrix coverage): narrowed, not closed. The matrix now reads every `tests/fixtures/guard-tiers/*.json` file and most of their lists, and 103 of 103 tests pass. Not run: `recoverable` (3 of its 7 commands have no row: `git reset HEAD~1 --soft`, `git stash pop`, `git filter-branch --tree-filter true`), `skipCi` (1), `cleanup` (`git reset`; its other 3 commands run through other lists) and `limits.depth` (2). TASK 17's DONE WHEN asks for "one row per fixture command", so leaving `recoverable` and `cleanup` out does not meet it. The reason given ("verdict depends on the command, not on its list") does not stop it: the block already takes per-command `overrides` and explicit `matrix` entries with their own `expect`. Leaving out `limits.deadline` is reasonable, since it is a parse deadline that a row cannot trigger reliably. A second point: the expected verdict of a plain list item (for example `hard.json` `forceWithLease` → `deny`) lives in the test's `MATRIX_LISTS`, not in the fixture. So the UPDATE line "each case gains the expected verdict per location, state and context" holds only for `matrix` entries and for `tier`-carrying items. I fold this into the same gap rather than logging it separately.
- Gap 5 (7 lint errors): closed. `oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings` on `guardrails-parity.integration.test.ts` returns `"diagnostics": []` (5 rules, the test override included). Known-hit check: the round-1 copy of the file (`7691b8114`), linted in the scratchpad with the same config, reports the same 7 `vitest(no-conditional-in-test)` errors at lines 1880, 1890, 1892, 1897, 1900, 1908 and 1913. The gate's `lint` step passes too.

**Tests run now** (`pnpm bkit:test:file`, files named):

- `shell-permissions.test.ts`, `write.test.ts`, `opencode.integration.test.ts`, `settings-ask-rules.test.ts`, `instructions-sources.test.ts`, `guard.integration.test.ts`, `guard.test.ts`, `local-asks.test.ts`: 221 of 222 pass. The only failure is `settings-ask-rules.test.ts` `.claude/settings.json has no curl/wget ask row` (gap 2).
- `index.integration.test.ts`, `guardrails-cursor.integration.test.ts` (T6 included), `upgrade.integration.test.ts`: 462 of 462 pass, the `#1143` and `#1006` upgrade tests included.
- `guardrails-parity.integration.test.ts`: 103 of 103 pass (100.6 s).
- Static gate `node dist/cli.js tests changed --base=32527dc6b --fallback=bkit:gate:static`: ran `bkit:gate:changed` over 52 changed files and ended `verdict: FAIL`, `failed: related, named`. `related` had 1 failed, 7539 passed and 3 skipped; vitest `named` had 1 failed, 8527 passed and 3 skipped. Both failures are the same gap-2 test. The `node --test` and `bats` named runs passed. `lint` is clean, `format` printed "All matched files use Prettier code style!", and `types` (`pnpm typecheck`) is not in the failed list. Non-blocking setup notes, verbatim: "[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB" and "provision 'cli' failed (non-blocking): exit 1".
- `node dist/cli.js check`: `0 write(s) would occur`, so the mirrors match the sources (TASK 14's `bkit upgrade` re-render).

**Per task:**

- TASK 14: not satisfied, because only gap 2's test fails. All nine planned tests that still belong to it pass, and so do the DONE WHEN files apart from `settings-ask-rules.test.ts`. The `docs/migrations.md` row "Retired v6.2.0 shipped Claude asks removed" exists, and `write.test.ts` passes.
- The permission-mode tool deny row is still left out and is not silently dropped. Neither `shell-permissions.ts` nor `.bkit/shared/.claude/settings.json` names a permission-mode tool. The test allows at most one non-`Bash(` deny row. DONE WHEN allows leaving the row out when the build tells the owner, so I surface it again here: the owner names the tool (checked against `claude` 2.1.317) or confirms it stays out. It is not a gap.
- TASK 15: satisfied. Its six planned tests pass. `pnpm exec tsx .bkit/core/engine/cli.ts guard retries --since=yesterday` printed `[bkit-guard] --since "yesterday" is not an ISO 8601 time with a zone` and exited 2. The roll-up runs inside `withTargetLock(rollupFile, …)`. The `docs/data-schema.md` rows (lines 64-65), the `docs/observability.md` `Guard retries` row (line 45) and the `cli.md` `### guard` section are all present. As in round 1, I did not run a valid `--since` in this checkout, because the main checkout's outbox holds live retries. The integration test runs the real command in a temp repo with a linked worktree.
- TASK 16: satisfied. Its seven planned tests pass, the fixture file is tracked, the migration is idempotent (`a second run changes nothing` passes), and `docs/migrations.md` has the "Local ask rules removed or moved" row.
- TASK 17: not satisfied, because of gap 4 above. The matrix that exists passes, and by construction it fails on a changed expected verdict (`got !== want`, `rows === cases.length * 12`).

**Mandatory checks:**

- Every Derived Test Matrix row owned by tasks 14-17 (plan lines 240-262) has its test in that task's DONE WHEN; row 242 moved to TASK 28 (line 277).
- The group 5 Documentation Updates rows are done: `docs/data-schema.md`, `docs/observability.md`, `docs/migrations.md` (two rows) and `.bkit/core/.bkit/cli.md`.
- Observability: hook failures stay fail-open, and the roll-up throws on a failed friction or cursor write instead of hiding it.

**Uncommitted `guard.test.ts` (round 1 observation):** resolved. HEAD holds `expect(JSON.stringify(spec!.verbs.retries.flags)).toContain('"since"');` (line 17), `git status` shows no change to the file, and the test passes.

**Not recorded, per the caller's "edit nothing but your report":** the remediation log reports a flake, a 180 s spawn timeout in `guardrails-cursor.integration.test.ts` under load that passed alone. It needs a `docs/failures.jsonl` row; the plan already lists the related key `guardrails-cursor-linear-time-test-1s-budget-under-load`. The caller or a later step appends it.

## Identified Gaps Log

Gaps: 2
TASK 14: `.bkit/core/engine/audits/templates/settings-ask-rules.test.ts` `.claude/settings.json has no curl/wget ask row` — still fails ("expected [ 'Bash(git push:*)', …(12) ] to be undefined"): bkit's own root `.claude/settings.json` still holds the 13 dev-era ask rows (git push, gh pr merge, git reset, git stash forms) that no release shipped; `bkit upgrade` keeps them, the live-permission-file guard refuses an agent edit, and registering them as retired breaks the planned `write.test.ts` pin of 12 + 41 entries; left open on purpose for the owner, who removes the rows by hand or picks another route — Fixable: false
TASK 17: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `guardrails tier matrix — all five hosts` — DONE WHEN "one row per fixture command" is still not met: `MATRIX_LISTS` leaves out `refuse-once.json` `recoverable` (`git reset HEAD~1 --soft`, `git stash pop`, `git filter-branch --tree-filter true` get no row; its other four commands run through `matrix`), `refuse-once.json` `skipCi` (the allowed `bkit [skip ci]` commit), `lost-work.json` `cleanup` (`git reset` gets no row) and the `limits.depth` commands; the "verdict depends on the command" reason does not hold, because the block already takes per-command `overrides` and explicit `matrix` entries with `expect` — Fixable: true
