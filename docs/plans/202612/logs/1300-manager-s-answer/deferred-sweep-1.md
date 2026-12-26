Verdict: FAIL
Failures: 4
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

The plan file is `docs/plans/202612/1300-manager-s-answer-plan.md` (owner plan review `Accept`, 2026-12-24, `docs/plans/202612/logs/1300-manager-s-answer/status.jsonl:102`). Checks run in this worktree at HEAD `c51c99ddf`:

- Unit: `vitest run` over the 17 touched unit test files (`migrate`, `version-file`, `lib`, `open-decision`, `counters`, `summary`, `decisions`, `ask-point-authority`, `workflow-shape`, `owner-wait-rows`, `counter-prose-audit`, `plans`, `tasks`, `workflows`, `challenge`, `checks/tips/index`, `ledgers/status`): 17 files, 1724 tests passed, 0 failed.
- Integration: `core.integration.test.ts`, `ship-verdict.integration.test.ts`, `workflows.integration.test.ts`: 3 files, 209 tests passed.
- Static: `pnpm bkit:gate:static` exit 0; `node scripts/gate/bkit-check-dist.mjs --ref=HEAD` exit 0; `pnpm bkit:text:ceiling check` ok (`scripts/gate/bkit-text-ceiling.json` unchanged against `dev`); `cli-doc.test.ts`, `instructions.test.ts` and the four `render/*.test.ts` files: 466 passed; `node dist/cli.js check` exit 1 (see B1).

Every row of the `Derived Test Matrix` (plan lines 133-201) whose type is Unit or Integration names a test that exists and passed in the runs above. Row 142's `%s` row is now three passing tests (`summary.test.ts:910`, `:916`, `:922`). The two Static rows (lines 184 and 196) are covered under the Task 10 and Task 16 rows below.

<!-- prettier-ignore -->
| Deliverable | Plan source | Status | Evidence |
| --- | --- | --- | --- |
| SC1 `--by=manager` records `by: manager`, `step`, `goal` | line 65 | Delivered | `decisions.ts:1626-1761`; `apply --by=manager answers a verify loop question in a bound managed run`, `apply --by=manager needs --step and --goal at step 6` pass |
| SC2 owner-only point or option refused, nothing written, point named | line 66 | Delivered | `whoMayAnswer` `open-decision.ts:1220`; `EXIT_OWNER_ONLY` `decisions.ts:120`, refusal `:1711-1722`; `apply --by=manager refuses a plan review and names ask:build.plan`, `apply --by=manager writes no row when one answer in the call is owner only`, `an unknown pause question is the owner's and reads unclassified` pass |
| SC3 `by` is `owner`, `manager` or `worker`; no `ask: true` point gets `why: ask:false` | line 67 | Delivered (engine) | worker rows `decisions.ts:598`, `why` `:1537`, attended `ask: true` refusal `:1513-1522`; `record` `by: "worker"` `:1354`; re-run `:553-554`; `apply --by=worker refuses an ask:true point in an attended run`, `apply --by=worker refuses a plan review passed with another build point when build.plan asks the owner`, `record writes by worker on every row` pass. `ship` stays (plan line 219). This repository's own data: B1 |
| SC4 owner-only readers ignore manager rows; manager `Try again` continues a loop | line 68 | Delivered | `counters.ts:564`; `apply --by=manager refuses an owner-only pause and route still waits for the owner` (2 rows), `a manager Accept is listed as assumed, not confirmed by you, at ship`, `a manager Try again at a used-up verify loop grants one more fix round` pass |
| SC5 `answers` honours a manager row only in a bound run | line 69 | Delivered | `decisions.ts:1883-1898`; `answers nulls a manager answer outside an active managed run and flags it`, `answers prints a manager answer inside a bound managed run` pass |
| Process Sketch, six bullets | lines 75-80 | Delivered | `whoMayAnswerParts` `decisions.ts:306-362` (host file `:339-361`); manager rows `:1736-1758`; `no active managed run lists` `:1629`; worker `why` and refusal as SC3; `migrateDecisionAnswerBy` `core.ts:550` reads `process.cwd()` only; matching `decisions.test.ts`, `core.integration.test.ts` tests pass |
| Concrete Example, steps 1-5 | lines 82-94 | Delivered | `counts shows who may answer each option in a bound managed run`; `apply --by=manager answers a verify loop question in a bound managed run`; `a manager Try again at a used-up verify loop grants one more fix round` (`granted: true`); `apply --by=manager refuses a plan review and names ask:build.plan`; `a manager answer in a managed run reaches the build summary` (`(manager, managed-run, LOCAL)`) pass |
| Edge Cases, 26 rows | lines 101-124 | Delivered | Marker missing or listing other FIDs `decisions.ts:1629` and the `managedRunFor` tests; owner-only questions and unclassified `settings.ts:112`, `open-decision.ts:1228-1234`; HIGH or unreadable severity, `Recommended: none`, `Sensitive files` `open-decision.ts:1235-1250`; whole-call refusal `decisions.ts:1709-1722`; `--step` / `--goal` / `--reason` through `stepFlags` / `lineFlag` `:1637-1642` (owner test-trim answer, plan line 776); assumed `Accept` `:1744-1754`; worker `ask: true` `:1513-1522`; retired values `:1618` and `apply refuses a retired --by value and names owner, manager and worker`; `route --rerun` writers `:553-554`; automatic `Stop` `open-decision.ts:302`; idempotent upgrade and old-copy drop `migrate.ts:118-152`; linked worktree untouched (integration test); stale marker sentence `.bkit/core/.bkit/workflows.md:1094`; show unchanged outside a run, host forms `decisions.ts:339-361`; flagged-item rule `.bkit/core/workflows/bkit-build.md:297`; `unknown flag --{name}` `decisions.ts:1501-1504` |
| TASK 1 DONE WHEN | line 611 | Delivered in part | Five tests pass; `docs/migrations.md:38` row; dist check exit 0; `.bkit/version` holds 0 `status.jsonl` paths; no other worktree read (`core.ts:550-558`, integration test). The clauses "the grep prints nothing", "a second upgrade logs no status-log rewrite" and "`bkit check` passes" are unmet: moved to B1 |
| TASK 2 DONE WHEN | line 632 | Delivered | Six tests pass; updated `summary` / `open-decision` / `counters` cases pass; dist check exit 0 |
| TASK 3 DONE WHEN | line 674 | Delivered in part | Ten tests and every UPDATE-line test pass; both `git grep` checks print nothing; text ceiling ok, JSON unchanged. "`bkit check` passing": B1 |
| TASK 4 DONE WHEN | line 698 | Delivered | Three tests and `route --rerun records Try again by owner with why rerun` pass; `managedRunFor` `lib.ts:1255` |
| TASK 5 DONE WHEN | line 748 | Delivered | Ten tests pass; `summary.ts:22` imports `SEVERITY` from `plan-blocks.ts:35`, no copy left |
| TASK 6 DONE WHEN | line 776 | Delivered in part | Five tests, `refuses --reason as an unknown flag` and both Task 3 summary tests pass; `decisions apply --help` lists `manager`. "`bkit check` passing": B1 |
| TASK 7 DONE WHEN | line 795 | Delivered in part | Four tests pass; `decisions apply --help` lists exit `7`. "`bkit check` passing": B1 |
| TASK 8 DONE WHEN | line 839 | Delivered in part | Both tests, `answers prints a manager answer inside a bound managed run` and `Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now` pass; ceiling ok. "`bkit check` passing": B1 |
| TASK 9 DONE WHEN | line 856 | Delivered | Five tests and `counts show is unchanged outside a managed run` pass |
| TASK 10 DONE WHEN | line 883 | Delivered in part | The doc `git grep` prints nothing; mirrors in sync (`bkit check` lists no mirror write); `pnpm bkit:gate:static`, `ask-point-authority`, `cli-doc`, `instructions` and the ceiling pass. Unmet: `bkit check` (B1) and the status row table at line 316 (B2) |
| TASK 11 DONE WHEN | line 722 | Delivered | Both tests pass; both `git grep` checks print nothing; `activeRoots` not exported; `docs/migrations.md:38` names the checkout the upgrade runs in only; the `node dist/cli.js check` dry run renames nothing outside this checkout |
| TASK 12 DONE WHEN | line 813 | Delivered | Two tests pass; no task-marker regex in `open-decision.ts`; `whoMayAnswer` reads `parsePlanBlocks(text).tasks` (`open-decision.ts:1247`) |
| TASK 13 DONE WHEN | line 898 | Delivered | `decisions.ts:1724-1734`; `apply --by=manager refuses a question the owner already answered` passes |
| TASK 14 DONE WHEN | line 907 | Delivered | `headerAskPoint` `decisions.ts:1516`; its test passes |
| TASK 15 DONE WHEN | line 916 | Delivered | `handoverShow` `decisions.ts:379`, `:424`; `.bkit/core/workflows/bkit-build.md:254`, `:379` quote `PAUSE_HANDOVER_SHOW`; `.bkit/core/.bkit/workflows.md:1094`; `.bkit/core/.bkit/cli.md:177-178`; five tests pass |
| TASK 16 DONE WHEN | line 938 | Delivered in part | Against merge base `d470d0d3a`, 37 other-feature logs changed, 222 rows (210 `headless` → `worker`, 12 `rerun` → `owner` + `why: rerun`), 0 other changed lines (line-by-line script). Unmet: "the grep prints nothing" and "`node dist/cli.js check` exits 0 with no `DRIFT DETECTED`": B1 |
| TASK 17 DONE WHEN | line 952 | Delivered | Told privately; `migrateStatusLogs leaves the target of a symbolic link at its temporary path unchanged` passes |
| TASK 18 DONE WHEN | line 961 | Delivered | `decisions.ts:338`; `counts in a linked worktree prints the owner command with the main checkout's bkit path` passes |
| TASK 19 DONE WHEN | line 970 | Delivered | `decisions.ts:1694` reads the plan from the decision file's checkout, as `:313` does; its test passes |
| TASK 20 DONE WHEN | line 979 | Delivered | `decisionRouted` `open-decision.ts:215`, checks `decisions.ts:1696-1708`; both tests pass |

## Blocking Deferrals

- **B1 — This repository's run logs still hold a retired `by` value, and `bkit check` reports drift.** Deliverables: TASK 16 (plan line 938), TASK 1 (line 611), the `bkit check` clauses of TASKS 3, 6, 7, 8 and 10, and the Static row at line 196 (`this repository's tracked run logs hold no retired by value and bkit check reports no drift`).
  - Test failed: the deliverable gives a wrong observable result, shown by a named file and a failing command.
  - `node dist/cli.js check` exits 1: `[bkit-check] [dry-run] core: docs/plans/202612/logs/1300-manager-s-answer/status.jsonl — 1 decision-answer row(s) renamed`, then `[bkit-check] check: 2 write(s) would occur — DRIFT DETECTED`. The second write is `write version pin: .bkit/version (6.3.0)`. This sweep did not test whether that pin write goes away once the row is rewritten.
  - `git grep -l -E '"by":"(headless|rerun)"' -- 'docs/plans/**/status.jsonl'` prints `docs/plans/202612/logs/1300-manager-s-answer/status.jsonl`. The same pattern finds the known hit `.bkit/core/engine/install/modules/core.integration.test.ts`. A JSON parse of all 172 tracked status logs finds exactly one such row.
  - The row is `docs/plans/202612/logs/1300-manager-s-answer/status.jsonl:682`: the `decision-answer` for `build-decision-1-9.md` Q1, `"by":"headless"`, `at` 2026-12-26T14:43:03Z. It was written after Task 16 by an engine that still takes `--by=headless`. This branch's `decisions apply` refuses that value (`decisions.ts:1618`).
  - `build-summary.md` § Migrated Run Logs says this grep prints nothing and `node dist/cli.js check` exits 0. That was true at Task 16 and is no longer true.
- **B2 — The shipped status row table still says a `decisions record` row has no `by`.** Deliverable: TASK 10's UPDATE for `.bkit/core/.bkit/workflows.md` status row table `decision-answer` (line 316, `by` and `why` values; plan line 869) and the `Documentation Updates` row (plan line 568).
  - Test failed: the deliverable gives a wrong observable result, shown by named files.
  - `.bkit/core/.bkit/workflows.md:316`, and its mirror `.bkit/workflows.md:316`, say a `bkit decisions record` row carries "none of `file`, `q`, `answer` or `by`".
  - `decisions record` now writes `by: "worker"` on every row (`.bkit/core/engine/commands/workflow/decisions.ts:1354`). `DecisionRecordRow.by` exists (`.bkit/core/engine/ledgers/status.ts`), and the passing test `record writes by worker on every row` asserts it. The plan's Breaking Changes row (line 222) and Data Schema Changes (line 404) make it the new contract.
  - The Task 10 `git grep` misses this, because the sentence holds none of its patterns.
- **B3 — Removed assertions leave the re-run row's shape untested.** Scanner hits: `decisions.test.ts:188` `records the re-run under Q1 and closes the file` and `records the re-run as a Q1 row and the pause reads DECIDED` (see Test Coverage Review).
  - Test failed: the hits are `Blocked`; neither preserved coverage nor a retirement that leaves nothing uncovered is proven.
  - The only writer left, `route --rerun` (`answerRerun`, `decisions.ts:529-556`), is checked by `decisions.test.ts:5057` and `:5068` for exit 0, one row, `by` and `why` only.
  - No enabled test asserts that the row is `q: 1`, that its answer reads `Try again — the owner resumed the run, so the gate runs again first ({date})`, that it follows the `decision-counts` row, that the decision file is unchanged, or that the pause reads `DECIDED` afterwards. `summary.ts:269` keys the gate re-run on `q === 1`, and the fold reads `Try again` from the answer text, but `summary.test.ts:833-842` only feeds a hand-written fixture row. A change to the written `q` or answer text would pass every test.
- **B4 — Removed assertions leave the `route --rerun` refusals untested.** Scanner hits: `decisions.test.ts:188` `refuses a file without Gate: FAIL or not OPEN`, `refuses a Gate: FAIL file whose Q1 is an item, not the loop question`, `refuses a loop file with an undecided item question` and `refuses a file whose only Gate: FAIL line is in an item body`; `decisions.test.ts:3152` and `:3173` (see Test Coverage Review).
  - Test failed: the hits are `Blocked`, as in B3.
  - Refusing a pause that does not qualify (exit 2, nothing written; `decisions.ts:2043-2052`) and a file `decisions check` refuses (exit 6, nothing written; `decisions.ts:2041-2042`) is current behaviour of `route --rerun`.
  - No enabled test runs `route --rerun` against such a pause. `git grep` finds no test that holds the refusal text `only asks to retry a red gate`. The four `route("--rerun")` calls (`decisions.test.ts:5059`, `:5073`, `:5540`, `:5575`) cover a qualifying pause and a missing or unknown `From` or `Group` header only.
  - The predicate is unit tested: `open-decision.test.ts:294-308` `gateRerun is false for %s` (gate not red, pause not open, undecided item, no loop question) and `open-decision.test.ts:496`. Those tests do not prove exit 2 or exit 6 with nothing written, and they do not cover a `Gate: FAIL` line inside an item body.
  - The removed `it.each` row `--by=rerun` of `apply %s on a file decisions check refuses writes no row and exits 6` left the same gap for a file no counts row names. The scanner did not report that row.

## Test Coverage Review

`bkit branches scan-diff --disabled-tests --base=dev` (run with `node dist/cli.js`) exited 1 and returned complete JSON: `found: true`, 45 `disabled` entries over 9 test names in 2 files. No disabling marker was added: every hit is a removed assertion. Base line numbers are from the merge base `d470d0d3a`, the base of the diff the scan read. The suites run through `pnpm test:coverage:unit` (`vitest.unit.config.ts`), part of `pnpm bkit:gate:static-unit`.

<!-- prettier-ignore -->
| Hit (current `file:line`, test, count) | Removed assertions (base `file:line`) | Disposition | Evidence |
| --- | --- | --- | --- |
| `summary.test.ts:892` `a fix round answered by the gate re-run`, 1 | the `it.each` `a gate-only Try again by %s clears the no-code fixer's FAIL when its gate passes directly` (base `summary.test.ts:891-911`): `expect(resolvedOf(s)).toContain(...)` and `expect(s.verdict).not.toBe("FAIL")` for `verify` and `holistic` | Preserved | `summary.test.ts:910` (owner), `:916` (worker, the former `headless` row with the same takeovers), `:922` (manager) run the same fixtures through the `gateOnlyTryAgain` helper (`:892`) and assert `outcomes.map((o) => o.resolved.includes(o.expected))` equals `[true, true]` and `outcomes.map((o) => o.verdict)` does not contain `FAIL`. All three pass |
| `decisions.test.ts:188` `records the re-run under Q1 and closes the file`, 8 | base `decisions.test.ts:248-264` | Preserved: `counted.code` 0 (`decisions.test.ts:1584`, `counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate`, `--loop=verify` with `--base-check`); counts row `gate: "FAIL"` (`decisions.test.ts:1706-1712`, `writes the attempt line, progress, base check and loop question into the engine file only`); writer exit 0 and `by` (`decisions.test.ts:5060`, `:5064-5065`, `route --rerun records Try again by owner with why rerun`). Blocked: `status: "DECIDED"`, no `Status:` in rows, `q: 1`, the answer text, the row order | B3 |
| `decisions.test.ts:188` `records the re-run as a Q1 row and the pause reads DECIDED`, 8 | base `decisions.test.ts:279-288` | Preserved: exit 0 and `by`, as above. Blocked: `status: "DECIDED"`, decision file unchanged, no engine file, `^Try again — `, the folded Q1 option, `pauseStatus` `DECIDED` | B3 |
| `decisions.test.ts:188` `refuses a file without Gate: FAIL or not OPEN`, 8 | base `decisions.test.ts:296-308` | Retired: the two `not.toContain("--by must be headless or owner")` checks. The owner accepted the plan on 2026-12-24 (`status.jsonl:102`, `Q125 A`); its Breaking Changes row (line 218) removes `apply --by=rerun`, and its Supersession row (line 544) lets these cases go. `decisions.test.ts:564` `apply refuses a retired --by value and names owner, manager and worker` covers the retired value. Blocked: exit 2, the message and the unchanged file, for both inputs | B4 |
| `decisions.test.ts:188` `refuses a Gate: FAIL file whose Q1 is an item, not the loop question`, 4 | base `decisions.test.ts:316-320` | Blocked: exit 2, message `Q1`, file unchanged and `Status: OPEN`, no re-run row | B4 |
| `decisions.test.ts:188` `refuses a loop file with an undecided item question`, 4 | base `decisions.test.ts:374-378` | Blocked: exit 2, message `Q2`, file unchanged, no re-run row | B4 |
| `decisions.test.ts:188` `refuses a file whose only Gate: FAIL line is in an item body`, 4 | base `decisions.test.ts:387-391` | Retired: the `not.toContain("--by must be headless or owner")` check, on the same approval and coverage as above. Blocked: exit 2, message, file unchanged and `Status: OPEN` | B4 |
| `decisions.test.ts:3152` `apply --by=rerun on a red-gate file whose loop question was built for a different question count writes no row and exits 6`, 4 | base `decisions.test.ts:3284-3289` | Blocked: `decisions check` exit 6 on this input, the writer's exit 6, the same `problem`, no row. `decisions.test.ts:3134` covers the owner forms on a different input (one item, loop built for none) | B4 |
| `decisions.test.ts:3173` `apply --by=rerun on a red-gate file a header line was added to after the check writes no row and exits 6`, 4 | base `decisions.test.ts:3318-3327` | Blocked: `decisions check` exit 0 before the edit, the writer's exit 6, `problem` naming `"Source changed:"`, no row | B4 |

## Exempt Deferrals

`bkit ledgers triage --fid=1300-manager-s-answer --plan=docs/plans/202612/1300-manager-s-answer-plan.md` (run with `node dist/cli.js`) exited 0: 18 rows, every `bucket` `Exempt`, 0 written. `docs/deferrals.jsonl` is byte-identical before and after. The whole-row ledger query paged to `nextCursor: null`: 924 rows, final `coverage.status` `clean`.

Ledger rows:

- `1300-oos-managed-run-marker-liveness` (`scope-declared`, MEDIUM, 2026-12-24; plan line 285 § Out of Scope). Leaves uncovered: no liveness contract for `<git-common>/bkit-outbox/manage/*/active`, so a leftover marker binds the run. Triage: `own-declaration` fails.
- `1300-oos-manager-attribution-readers-rest` (`scope-declared`, MEDIUM, 2026-12-24; plan line 286). Leaves uncovered: `via` / `words` checks, the harvest and `status.ts` split of manager-answered stops, and the `docs/observability.md` note. Triage: `own-declaration` fails.
- `1300-oos-later-group-takeover-gate-rerun` (`scope-declared`, MEDIUM, 2026-12-24; plan line 287). Leaves uncovered: a takeover task in a later group stays invisible to the gate re-run. Triage: `own-declaration` fails.
- `1300-oos-gate-opt-out-authority-reconcile` (`scope-declared`, LOW, 2026-12-24; plan line 288). Leaves uncovered: authority row `prompt:gate-opt-out-forbidden` still disagrees with `whoMayAnswer`, which fails closed to the owner. Triage: `own-declaration` fails.
- `1153-manager-answer-command-and-attribution-readers` (`scope-declared`, TRIAGED, first declared 2026-12-15 in the #1153 design and plan § Out of Scope). The plan builds its command and summary parts and re-defers the rest under `1300-oos-manager-attribution-readers-rest` (plan line 32). Triage: `in-scope-surface` and `own-declaration` fail.
- `1153-runtime-typescript-ask-policy-registry` (`scope-declared`, LOW, TRIAGED, 2026-12-15). Plan line 32 says this change closes it at ship. `MANAGER_ANSWER_POINTS` and `OWNER_ONLY_QUESTIONS` (`settings.ts:105`, `:112`) now exist, and the row is still open until ship closes it. Triage: `own-declaration` fails.
- `1153-may-answer-each-challenge-low-bkit-core-prompts-bkit-debug-failure-diagnose-md-79-b49646ba` (`low-severity`, TRIAGED, 2026-12-16). Plan line 32 says this change closes it at ship. `decisions answers` now flags an unbound manager answer (`decisions.ts:1883-1898`). Not tested (`low-severity`).
- `1335-other-ask-authority-and-attribution` (`scope-declared`, MEDIUM, 2026-12-22, #1335 plan § Out of Scope). It points the work at #1300. Triage: `in-scope-surface` and `own-declaration` fail.
- Seven `low-severity` LOW build challenge rows, not tested:
  - `…-decisions-ts-1650-80e796bf` and `…-decisions-ts-1692-80e796bf`: the manager's challenge `Accept` check read the plan from the caller's checkout. Task 19 now reads it from the decision file's checkout (`decisions.ts:1694`, as `:313` does), so ship may be able to close both rows.
  - `…-decisions-ts-342-2e1406aa` and `…-decisions-ts-344-2e1406aa`: told privately.
  - `…-decisions-ts-550-699d836a`: a manager re-run row's answer text says the owner resumed the run.
  - `…-bkit-build-md-297-1913652b`: a standalone resume with `ask` false, or headless, after the marker is gone.
  - `…-decisions-ts-1693-2a576e71`: told privately.
- Two `out-of-goal` MEDIUM build challenge rows, not tested: `…-decisions-ts-1584-d42640f3` and `…-decisions-ts-1626-d42640f3`, told privately.
- `1300-manager-s-answer-assumed-task-1-migratedecisionanswerby-leaves-a-linked-worktree-s-st` (`needs-decision`, MEDIUM, written by `ship-confirm-decisions` on 2026-12-26). Leaves uncovered: the owner's confirmation of decision 9's assumed `Accept` (a TEST EXCEPTION for Task 1). Triage: `in-scope-surface` and `no-external-blocker` fail.

Plan-declared items with no ledger row of their own:

- The run's `host` file writer (plan line 25, Assumption 8 at line 257, 2026-12-24): `/bkit-manage` (#1073) and the #260 manager prompt write it, and this plan plans neither. Leaves uncovered: until a writer exists, the `Who may answer` block prints both owner forms, each labelled with its host. That is the designed fallback, and `counts shows the manager command and both owner command forms with the absolute decision file path` tests it.
- `Suggested Scope Expansion` (plan lines 293-314, 20 rows, 2026-12-24) and Alternative Approaches item 10 (line 276): each row is left to an owner decision, kept separate or kept deferred.
  - Row at line 310, "Drop the manager prompt's own routing text … Keep as a #260 prompt revision after this lands; the prompt is not in this repository". The deferral to #260 survives the tests: the files are outside this cycle's diff, owned by the #260 workstream and declared before work started. Its premise no longer holds, though. Five committed copies of the manager prompt arrived through a `dev` sync after the plan base `36fd28bc7`: `.claude/commands/manage.md:173-174`, `.cursor/commands/manage.md:160-161`, `.opencode/commands/manage.md:155-156`, `.agents/skills/manage/SKILL.md:161-162` and `.agents/plugins/bkit/skills/manage/SKILL.md:167-168`.
  - Leaves uncovered: those copies still tell the manager to run `bkit decisions apply --by=headless --point={POINT} --file={FILE}` (with `--by=rerun` for load-only red gates). Once this change lands, both exit 2 with `--by must be owner, manager or worker` (`decisions.ts:1618`). The files are not in the npm package (`package.json` `files`), so no consumer receives them.
- `Manual Verification` steps 1-6 (plan lines 1027-1037): owner-run checks, advisory by the plan's own words.
- Unticked Human Confirmation boxes (lines 205, 240, 261) and the Gate 1-4 and Automated Tests checkboxes (lines 352-360, 987-1025): build-process conditions, advisory. The owner's plan review answer `Accept` is recorded (`status.jsonl:102`, 2026-12-24).
- Closing `1153-runtime-typescript-ask-policy-registry` and `1153-may-answer-each-challenge-low-…-79-b49646ba` at ship (plan line 32): a ship step, not yet run.

## Lazy Deferrals

None. Every intended deliverable is `Delivered` or moved to Blocking Deferrals, so no `Planned` item was left to mark `Lazy`, and this sweep appended no row. The triage found no lazy row and wrote none.

## Handover Notes

- **B1:** In this worktree, run this branch's upgrade (`pnpm tsx .bkit/core/engine/cli.ts upgrade`). It should rewrite `docs/plans/202612/logs/1300-manager-s-answer/status.jsonl:682` to `"by":"worker"` and change nothing else. Commit that one row change with the run logs.
  - Then check that `git grep -l -E '"by":"(headless|rerun)"' -- 'docs/plans/**/status.jsonl'` prints nothing and `node dist/cli.js check` exits 0 with no `DRIFT DETECTED`. If the `.bkit/version` pin write is still listed, find out why before landing.
  - Any later answer this run records must go through this branch's engine (`node dist/cli.js`). An engine that still takes `--by=headless` writes the old value again.
- **B2:** In the source `.bkit/core/.bkit/workflows.md:316`, change the `bkit decisions record` clause so the row carries `by` (`worker`) and none of `file`, `q` or `answer`.
  - Re-render `.bkit/workflows.md` with `pnpm tsx .bkit/core/engine/cli.ts upgrade`.
  - Run `pnpm bkit:text:ceiling check` (word-neutral) and `pnpm bkit:lint:prose`.
- **B3:** Add an enabled `route --rerun` test in `.bkit/core/engine/commands/workflow/decisions.test.ts` on a counted, open, gate-only red-gate pause. Assert:
  - the one new row has `q: 1`;
  - its answer matches `^Try again — the owner resumed the run, so the gate runs again first \(\d{4}-\d{2}-\d{2}\)$`;
  - it follows the `decision-counts` row;
  - the decision file is byte-identical;
  - the pause reads `DECIDED` afterwards (`decisions answers` status or `pauseStatus`).
  - Alternatively, record an owner retirement, with its date, that names these assertions.
- **B4:** Add enabled `route --rerun` refusal tests in the same file. Each must assert the exit code, an unchanged decision file and no new `decision-answer` row:
  - exit 2 for a pause with no `Gate: FAIL` header, a pause that is not `OPEN`, one whose Q1 is an item rather than the loop question, one with an undecided item beside the loop question, and one whose only `Gate: FAIL` line is in an item body;
  - exit 6 with `problem` equal to `decisions check`'s for a red-gate file whose loop question was built for another question count, one that gained a `Source changed:` header line after the check, and one no `decision-counts` row names.
  - Alternatively, record an owner retirement, with its date, that names these assertions.
