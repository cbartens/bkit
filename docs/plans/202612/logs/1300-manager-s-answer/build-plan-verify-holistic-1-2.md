Verdict: FAIL
Failures: 4
Fixable: true
Tasks: 2, 4, 5, 9, 11, 12, 13, 14
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

5 of 5. The plan has 5 groups.

## Integration Gaps

0 logged as `INTEGRATION:` lines. The groups' code fits together. The cross-group failures are gate and check failures, each logged once under the task that causes it, and each names the other tasks whose `DONE WHEN` it breaks:

- Group 1 and Group 2: the readers (Task 2) match the values the migration (Tasks 1 and 11) and the writers (Task 3) produce. In this checkout, though, the 37 other-feature status logs hold the old values again, because the manager directed a restore. `bkit check` now reports them as drift (`TASK 1` gap).
- Group 3 and Group 5: `apply --by=manager` runs three checks before it writes any row: the owner-answered check (Task 13), the `whoMayAnswer` refusal (Tasks 7 and 12) and the `managedRunFor` binding (Tasks 4 and 6). The worker refusal (Task 14) reads the header's point through `headerAskPoint`, whose map matches `MANAGER_ANSWER_POINTS` and `OWNER_ONLY_QUESTIONS` in `shared/settings.ts`. It restates that map rather than importing it. This is a duplicated fact, not a gap.
- Group 4 and Group 5: `handoverShow` (Task 15) is built from the same question lines as the Task 9 `Who may answer` block. `check` and `counts` print it. `bkit-build.md` holds it as `PAUSE_HANDOVER_SHOW` in step 2 and quotes it in step 7. The host mirrors, `.bkit/cli.md` and `.bkit/workflows.md` name it, and their `.bkit/version` hashes match the files. The Task 15 workflow edit broke the render snapshot and the word ceiling (two `TASK 15` gaps).

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: PASS, 0 gaps, Tasks 1-12. After it, the holistic gate needed `Try again` (`build-decision-1-5.md`, worker, recommended). The challenge round then added Group 5 (Tasks 13-15). `build-decision-1-6.md` Q1 is the owner's `Fix now` on route 1 for Task 15. The branch merged dev (`c4e7d51fa`), and the manager directed the other-feature status-log restore (`e745cc304`, then `54a7f1c08` and `07b84c928` at later finishes).
- Group 5: `build-plan-verify-5-1.md` (CONCERNS, 1 gap, `cli.md` did not name `handoverShow`, fixed by remediation 5-1) and `build-plan-verify-5-2.md` (PASS).

## Notes

- Partial diff coverage. `tmp/bkit-diff-1300-manager-s-answer.md` shows the 20 largest files. Every engine, workflow and doc file is under `not shown whole`, so those changes were read from the files and `git diff origin/dev...HEAD`. `scripts/gate/bkit-text-ceiling.json` has no change on the branch.
- Tests run under the private TMPDIR. Load average was 7.8 to 20.
  - `migrate.test.ts`, `version-file.test.ts`, `lib.test.ts`, `open-decision.test.ts`, `counters.test.ts`, `summary.test.ts`, `ask-point-authority.test.ts`, `workflow-shape.test.ts`, `owner-wait-rows.test.ts`, `counter-prose-audit.test.ts`: 1032 passed.
  - `decisions.test.ts`, `plans.test.ts`, `tasks.test.ts`, `challenge.test.ts`, `checks/tips/index.test.ts`, `ledgers/status.test.ts`, `workflows.test.ts`, `tools/cli-doc.test.ts`, `tools/instructions.test.ts`, `render/trackers.test.ts`, `render/hosts.test.ts`: 1101 passed and 1 failed. The failure is `render/trackers.test.ts` `bkit-build: the none render matches its baseline byte for byte` (gap).
  - `core.integration.test.ts`, `ship-verdict.integration.test.ts`: 194 passed.
  - `workflows.integration.test.ts`, the three Task 3 plan-review cases: 3 passed, 12 skipped by `-t`.
- Every `Derived Test Matrix` test name and every `TEST FIRST` name of Tasks 13-15 exists in its named file. A name search found all of them, and a control search with a made-up name returned 0.
- `DONE WHEN` searches all printed nothing, and each has a control search that does hit:
  - Task 3: code and test searches.
  - Task 11: `activeRoots` in `core.ts` and the test search. `activeRoots` is not exported from `plans.ts`.
  - Task 12: task-marker regex.
  - Task 10: catalog search.
  - The exception is Task 1's status-log search, which lists the 37 restored logs (gap).
- Other checks:
  - `node scripts/gate/bkit-check-dist.mjs --ref=HEAD` exits 0, so `dist/` matches the source.
  - `.bkit/version` holds no `status.jsonl` hash.
  - The `docs/migrations.md` row names the checkout the upgrade runs in only. Its `[dry-run]` rename lines all name paths in this checkout, so Task 11's last clause holds.
  - The eight `1300-*` decision rows and the four `1300-oos-*` deferral rows exist.
  - The `Documentation Updates` rows for `data-schema.md`, `testing.md`, `observability.md`, `migrations.md` and the catalogs are done.
- Not run, per the local-test rule: `pnpm bkit:gate:static` and `pnpm bkit:slop:delta`. The slop result comes from the manager's `tmp/1300-slop-delta.txt` (base `d470d0d3`, the merge-base). Neither flagged file changed after group 1.
- `TASK 1` is `Fixable: false`. The gap comes from the manager's direction, not from code. The status row `directed-fix` (episode `1300-restore-other-logs`, `by: manager`) restored 37 other-feature logs to dev's content, and remediation 5-1 restored them again after `bkit:generate`. The plan's `DONE WHEN` and the pre-push `bkit check` need those logs rewritten. No decision record accepts the drift, and that status row is not an owner decision.
- Tasks 3, 6, 7, 8 and 10 are left off the `Tasks` line because of the `bkit check` clause (the `TASK 1` gap). Tasks 3, 8 and 10 are also off because of the ceiling clause (`TASK 15`), and Task 10 because of the slop gate. Task 15's own `DONE WHEN` items hold. It is left off because its edit broke the render snapshot and the word ceiling.
- Test-first audits: none was supplied as input. Group 5's `build-plan-verify-5-2.md` read `build-tests-green-5-2.md`: `Enforced: true`, 0 gaps, 0 unproven. It recorded one takeover: Task 15 took over Task 9's `counts shows the manager command and both owner command forms with the absolute decision file path`, adding only `handoverShow` expectations, which matches Task 15's `DONE WHEN`. It also recorded one test as already landed: `counts and check write no absolute checkout path to the decision file or the status log in a bound managed run`. The tests step's reason: the code already wrote no absolute path, and the test guards that.
- Decision records: `build-decision-1-1.md` to `build-decision-1-6.md` accept no gap. 1-1 Q1 is the owner's plan acceptance. 1-6 Q1 is the owner's `Fix now` on route 1, which Task 15 follows. Every other answer is a worker `Fix now`, `Decide` or `Try again`.

## Identified Gaps Log

Gaps: 4
TASK 1: the 37 other-feature `docs/plans/**/status.jsonl` logs on the branch hold `"by":"headless"` / `"by":"rerun"` rows again, because of the manager's directed restore (status row `directed-fix`, episode `1300-restore-other-logs`, commits `e745cc304`, `54a7f1c08` and `07b84c928`, and the "restore to HEAD" rule the later finishes follow), so `git grep -l -E '"by":"(headless|rerun)"' -- 'docs/plans/**/status.jsonl'` lists them and `node dist/cli.js check` exits 1 with `38 write(s) would occur — DRIFT DETECTED` (37 `decision-answer row(s) renamed` lines and the `.bkit/version` pin write); Task 1's DONE WHEN (grep prints nothing, `bkit check` passes) fails, and so does the `bkit check` clause of Tasks 3, 6, 7, 8 and 10, and the `pnpm bkit check` steps in `.husky/pre-push:358` and `.github/workflows/bkit-ci.yml:513`; closing it means either committing the upgrade's rewrites, which reverses the manager's direction, or accepting the drift until landing, which pre-push refuses; neither choice has been made — Fixable: false
TASK 15: `.bkit/core/workflows/bkit-build.md` grew from 16640 to 16648 words in the group 5 code step (`e312c2640`), so `pnpm bkit:text:ceiling check` exits 1 (`workflows: 58520 words is above the ceiling of 58512, over the ceiling by 8 words`) with `scripts/gate/bkit-text-ceiling.json` unchanged; this breaks the ceiling clause of Tasks 3, 8 and 10 and the plan's word-neutral rule; trim 8 words of filler from `bkit-build.md`, as Tasks 3 and 8 did, then re-render the mirrors and the render snapshot — Fixable: true
TASK 15: the group 5 edit to Decision Pause step 2 and step 7 in `.bkit/core/workflows/bkit-build.md` did not regenerate `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`, so `.bkit/core/engine/render/trackers.test.ts` `none render baselines > bkit-build: the none render matches its baseline byte for byte` fails (the expected text still reads `set PAUSE_SHOW empty` and `quote PAUSE_SHOW and the decision file`); the task broke a test the group gate runs and did not fix it; regenerate the snapshot after the ceiling trim — Fixable: true
TASK 10: `pnpm bkit:slop:delta` (part of `pnpm bkit:gate:static`, which Task 10's DONE WHEN requires, and of pre-push and CI) fails with 2 added `defensive.error-obscuring` findings from this feature (`tmp/1300-slop-delta.txt`): `.bkit/core/engine/commands/lib.ts:1261` (`managedRunFor`, Task 4: the `readdirSync` of `manage/` swallows every error as `return null`) and `.bkit/core/engine/ledgers/migrate.ts:162` (`migrateStatusLogs` `dirs`, Task 1: a failed `readdirSync` returns `[]`, so an upgrade silently skips the rewrite); narrow both catches to `ENOENT` / `ENOTDIR` and rethrow other errors, as `isManagedRun` checks the code, which keeps the plan's fail-closed behaviour; then `pnpm build` — Fixable: true
