Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

The plan is `docs/plans/202612/1015-completeness-audit-flags-plan.md`. Judged at `0f47ac441` against local `dev` (`d86e2acd8`). The three planned test files pass: 209 of 209 tests in `lib.test.ts`, `status-holes.test.ts` and `completeness.test.ts`. "Replay" means the built checkers of the branch and of `dev`, run on made-up rows and on the 199 recorded logs.

**Success criteria (§ Acceptance Scenario)**

- **Run lookup by branch, lock and changed log** — `Delivered`. `resolveActiveRun` at `.bkit/core/engine/commands/lib.ts:727` onwards, `lockedRuns` `:614`, `changedLogs` `:647`. Tests `lib.test.ts:935`, `:945`, `:956`, `:964`, `:986`, `:1074`. In a scratch clone on the feature branch, a `bkit branches scan-diff` call without `--file` or `--fid` added one `engine-call` row to this feature's own log.
- **Three November 2026 build logs closed** — `Delivered`. `git diff --numstat dev HEAD` shows `1 0` for each log. The added row is `workflow-failed` at `2026-12-29T23:11:37Z`, later than the row before it. Test `status-holes.test.ts:2622`.
- **Step 8 and Step 10 calls judged per writer** — `Delivered`. `writerSplit` `.bkit/core/engine/checks/status-holes.ts:331`, `CALL_SPLIT` `:245`, `required` `:1014`. Tests `status-holes.test.ts:2409`, `:2415`, `:2421`, `:2461`, `:2469`. Replay on 192 recorded build runs: `dev` names 1,147 calls without a noun, the branch names none.
- **Repeat verify round of a group owes no second `status route`** — `Delivered`. `routedGroups` `status-holes.ts:946`. Test `status-holes.test.ts:2432`. A new group, or a group that starts again, still owes the call.
- **The check still only warns** — `Delivered`. Test `completeness.test.ts:261` gets exit 0 for `CLEAN` and for `HOLEY`. The replay of recorded run 915 is `HOLEY` with exit 0.

**Edge cases (§ Acceptance Scenario)**

- **All rows of the table** — `Delivered`. The tests above and below cover them, except Step 8 "verify, restart, gate", which only the replay covers: no hole on the branch.

**Runbook `DONE WHEN` lines**

- **TASK 1** — `Delivered`. The six named tests exist and pass, at the `lib.test.ts` lines of the first criterion.
- **TASK 2** — `Delivered`. See the second criterion.
- **TASK 3** — `Delivered`. The nine named tests exist and pass: `status-holes.test.ts:2409` to `:2491` and `completeness.test.ts:261`.
- **TASK 4** — `Delivered`. `docs/testing.md:882`, `docs/testing.md:989`, `docs/observability.md:180` and `docs/capabilities.md` match the code. `bkit-check-dist.mjs --ref=HEAD`, `format:tables:check`, the graph check, `prettier --check` on the changed files and the prose check on `docs/*.md` and `*.md` exit 0.
- **TASK 5** — `Delivered`. `resumedSince` `status-holes.ts:933`. Tests `status-holes.test.ts:2515`, `:2521`, `:2532`, `:2546`, with the two guards `:2562` and `:2569`. The built checkers from before and after the task (`3450273f7`, `8d6fa7c54`) give the same verdict object on all 192 recorded build runs.
- **TASK 7** — `Delivered`. Tests `status-holes.test.ts:2577`, `:2588`, `:2604`, `:2612`. `docs/testing.md:882` states that a restart alone never clears a code or fix step.
- **TASK 9** — `Delivered`. Test `lib.test.ts:1002`. TASK 10 replaced the "nearest merge base" wording on purpose; the promised outcome holds.
- **TASK 10** — `Delivered`. `changedLogs` compares with every trunk branch that exists. Test `lib.test.ts:1020`.
- **TASK 11** — `Delivered`. `heldElsewhere` `lib.ts:617`. Test `lib.test.ts:1045`.

Task numbers 6 and 8 are unused. Both items are judged under `Exempt Deferrals`.

## Blocking Deferrals

None

## Test Coverage Review

None. `bkit branches scan-diff --disabled-tests --base=origin/dev` ran in the scratch clone, where `origin/dev` is local `dev`, and returned `found: false`, `disabled: []`, exit 0.

- **The scanner works here:** with the wider base `origin/dev~25` it lists hits in 13 test files.
- **Second search:** no added line of the branch diff holds a skip, `todo` or `only` marker, and the three test files hold none. The same pattern finds skip markers in other engine tests.
- **Two changed lines in existing tests, neither a scanner hit:**
  - `status-holes.test.ts`, literal count: the expected value now leaves out a `"{BKIT}"` that is a flag's value. The assertion stays and follows the planned rule.
  - `status-holes.test.ts`, `replay()`: it leaves out the row of a second writer when branches are off. TASK 3 names this change.

## Exempt Deferrals

`bkit ledgers triage` ran in the scratch clone: 14 rows, all `Exempt`, none written.

**Declared in the plan (§ Out of Scope and § Suggested Scope Expansion)**

- **`384-promote-status-hole-detector-from-advisory-to-gate`** (`scope-declared`): the check does not block a close or CI yet. Declared before the work started, by decisions `384-tier3-promotion` and `1015-fix-resolve-active-run-keep-advisory-one-release`.
- **`894-completeness-contract-version-gating`** (`scope-declared`): an unclosed run is judged against today's workflow text. Left out by the owner on 27 December. Effect seen in the replay: gate-only Step 10 visits in older runs are now reported for `loops next`, which the workflow text gained on 27 December.
- **`1018-subagent-commits-makes-challenge-low-bkit-core-engine-commands-workflow-step-base-ts-19`** (`low-severity`): `step-base.ts` keeps its own branch lookup without a name check. In the plan since it landed on 1 December.
- **`branchLines` reads "Step 4 sub-step 2" as a local sub-step** (no ledger row): in the plan since 1 December. What it leaves uncovered: a Step 8 visit that skips `tests green` is reported `CLEAN`, on the branch and on `dev`. The plan sends it to a "Dedicated follow-up issue", but no row in `docs/deferrals.jsonl` or `docs/failures.jsonl` covers it, and a tracker search found no issue.
- **False reports in Steps 7, 13, 14 and 15** (under key `384-promote-status-hole-detector-from-advisory-to-gate` and #910): in the plan since 1 December. Step 15 reports `prs probe` for every held build, although the workflow skips that call when `PUBLISH` = false. No ledger row names this case.
- **Bookkeeping calls inside `bkit steps finish`**: belongs to #910.
- **`1035-ledger-commit-outbox-challenge-low-bkit-core-engine-commands-lib-ts-575`**: the plan calls it deferred, but its row is `CLOSED`.

**Left out during the build by the manager (former tasks 6 and 8)**

- **`1015-completeness-takeover-round-step-7-false-holes`** (`needs-decision`, `MEDIUM`): a takeover test round after a pause is reported for five Step 7 calls. Reproduced on the branch and on `dev`, so the build did not cause it. The reason holds: the owner's approvals for `status-holes.ts` name Steps 8, 9 and 10, and the plan put Step 7 out of scope before the work started.
- **`1015-completeness-holistic-round-cut-off-by-restart-false-holes`** (`needs-decision`, `MEDIUM`): a holistic round cut off by a restart is reported for `tests run` and `loops next`. Reproduced on the branch and on `dev`. The reason holds: the owner's answer Q21 A names two other false alarms at Step 10, and decision `1147-sensitive-file-list-approved` sends any other protected edit back to the owner.

**`LOW` build challenge findings (`low-severity`)**

- **`1015-completeness-audit-flags-challenge-low-bkit-core-engine-commands-lib-ts-590-71e4af09`**: the lookup follows a run folder that is a symbolic link. Reproduced on a `feat/*` branch: the branch build returns the log outside the checkout, `dev` returns no run. This is the one deferral that makes something worse than on `dev`. It does not block, because no planned deliverable covers links and the challenge rated it `LOW`: a row holds only command and flag names, and the linked log must already hold an unfinished run.
- **`1015-completeness-audit-flags-challenge-low-bkit-core-engine-commands-lib-ts-628-a902210a`**: a lock file dated in the future never goes stale.
- **`1015-completeness-audit-flags-challenge-low-bkit-core-engine-commands-lib-ts-620-733f4ab8`**: a lock file that disappears before it is read raises an error.
- **`1015-completeness-audit-flags-challenge-low-bkit-core-engine-commands-lib-ts-723-a2fdca37`**: a feature id with a double hyphen finds no run. The signed plan asks for that pattern.
- **`1015-completeness-audit-flags-challenge-low-bkit-core-engine-checks-status-holes-ts-922-c5ce079c`**: a verify round skipped after a Step 9 test restore and a restart is not named.
- **`1015-completeness-audit-flags-challenge-low-bkit-core-engine-commands-lib-ts-590-0e7559d8`** and **`1015-completeness-audit-flags-challenge-low-bkit-core-engine-commands-lib-ts-725-a2fdca37`**: `CLOSED`, replaced by the rows ending in `590-71e4af09` and `723-a2fdca37`.

**`LOW` landing review points (`low-severity`)**

`.bkit/jsonl.md` § Deferral Reason keeps `low-severity` for rows that `bkit challenge merge` writes. These three come from the landing reviews, so the verb left them untested because of a reason that does not strictly fit.

- **`1015-completeness-changed-logs-stale-dev-restored-log-failed-merge-base`**: `changedLogs` misjudges a log in three rare Git states.
- **`1015-completeness-changed-logs-quoted-file-names`**: `changedLogs` misses paths that Git prints in quotes. Older than this build.
- **`1015-completeness-skipped-verify-rule-landing-review-low-points`**: no test covers the order pause, fix, pause, gate. The replay gives no hole for it, so the code is right today.

**Plan checkboxes, advisory only**

- **Unticked:** Gate 1 to Gate 4, the Pre-Flight and Mandatory Tasks lists and the Verification Plan. The three owner confirmations are ticked.
- **Full suite not proven:** `run-tests-1.md` covers `pnpm bkit:gate:changed` (11 changed files). No report in this log folder shows `pnpm bkit:gate:static-unit-integration`, `pnpm test:coverage:unit` or `pnpm test:integration`.
- **Manual Step 1:** run 915 without its stored verdict lists no `build-group-gate` or `build-plan-verify` hole and exits 0.

## Lazy Deferrals

None

## Handover Notes

None
