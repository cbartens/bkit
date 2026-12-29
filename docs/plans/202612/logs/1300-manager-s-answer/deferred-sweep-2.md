Verdict: FAIL
Failures: 3
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

The plan file is `docs/plans/202612/1300-manager-s-answer-plan.md`. The owner accepted the plan review on 2026-12-24 (`build-decision-1-1.md` Q1 `PLAN_REVIEW`, row `docs/plans/202612/logs/1300-manager-s-answer/status.jsonl:102`, `by: owner`). Checks were run in this worktree at HEAD `913b35360`. The supplied `tmp/bkit-diff-1300-sweep.md` is byte-identical to `git diff dev...HEAD` (`cmp`). The merge base is `d470d0d3a`.

- **Unit:** `vitest run -c vitest.unit.config.ts` over the 17 touched unit test files (`migrate`, `version-file`, `lib`, `open-decision`, `counters`, `summary`, `decisions`, `ask-point-authority`, `workflow-shape`, `owner-wait-rows`, `counter-prose-audit`, `plans`, `tasks`, `workflows`, `challenge`, `checks/tips/index`, `ledgers/status`) ran 1734 tests: 1734 passed, 0 failed, 0 skipped. That is 10 more than sweep 1's 1724: 9 from `965e1e434` and 1 from `913b35360`.
- **Integration:** `core.integration.test.ts`, `ship-verdict.integration.test.ts` and `workflows.integration.test.ts` ran 209 tests: 209 passed.
- **Static:** `pnpm bkit:gate:static` exits 1 at `pnpm lint`, with five oxlint errors (B1). The other steps were run one at a time:
  - `pnpm typecheck` passed (it runs before lint).
  - `pnpm format:check`, `pnpm format:tables:check`, `pnpm bkit:lint:prose` and `pnpm bkit:slop:delta` (`netScore: 0`) each exit 0.
  - `node scripts/gate/bkit-check-dist.mjs --ref=HEAD` exits 0.
  - `pnpm bkit:text:ceiling check` is ok (rules 5844, prompts 86558, workflows 58512).
  - `cli-doc.test.ts`, `instructions.test.ts` and `.bkit/core/engine/render` pass: 6 files, 466 tests.
  - `node dist/cli.js check` exits 0 with `0 write(s) would occur`.
- **Matrix match:** a script matched every Unit row of the `Derived Test Matrix` (plan lines 133-201) to a passing test of that exact title, `%s` rows included. Each of the eight Integration tests named by the matrix or by Task 3's UPDATE lines passed.

Sweep 1's blocking items, checked again:

- **Sweep-1 B1 (retired `by` value in a run log, `bkit check` drift): resolved.**
  - `3d0a1917f` rewrites `docs/plans/202612/logs/1300-manager-s-answer/status.jsonl:682` to `"by":"worker"`.
  - `git grep -l -E '"by":"(headless|rerun)"' -- 'docs/plans/**/status.jsonl'` prints nothing. The same pattern does find the known hit `.bkit/core/engine/install/modules/core.integration.test.ts`.
  - A JSON parse of all 172 tracked status logs finds 0 such rows and 0 unparseable lines.
  - `node dist/cli.js check` exits 0, and the `.bkit/version` pin write is gone.
- **Sweep-1 B2 (status row table said a `record` row has no `by`): resolved.** `c7fb9f14f` changes `.bkit/core/.bkit/workflows.md:316` and the mirror `.bkit/workflows.md:316`: a `record` row "carries `by` (`worker`) … and none of `file`, `q` or `answer`".
- **Sweep-1 B3 (shape of the re-run row): resolved.** See Test Coverage Review: `decisions.test.ts:5141` now checks `q`, the full answer text, the row order, the unchanged decision file and `DECIDED`.
- **Sweep-1 B4 (`route --rerun` refusals): mostly resolved.** There are new tests at `decisions.test.ts:5175`-`:5247`. Two problems remain. One scanner hit is still `Blocked` (B2). The new tests also fail `pnpm lint` (B1).

<!-- prettier-ignore -->
| Deliverable | Plan source | Status | Evidence |
| --- | --- | --- | --- |
| SC1 `--by=manager` records `by: manager`, `step`, `goal` | line 65 | Delivered | Manager branch `decisions.ts:1626-1761` (`why: "managed-run"` `:1748`). `apply --by=manager answers a verify loop question in a bound managed run` and `apply --by=manager needs --step and --goal at step 6` pass |
| SC2 owner-only point or option refused, nothing written, point named | line 66 | Delivered | `whoMayAnswer` `open-decision.ts:1220`; `EXIT_OWNER_ONLY` `decisions.ts:120`; refusal `:1709-1722`. `apply --by=manager refuses a plan review and names ask:build.plan`, `apply --by=manager writes no row when one answer in the call is owner only` and `an unknown pause question is the owner's and reads unclassified` pass |
| SC3 `by` is `owner`, `manager` or `worker`; no `ask: true` point gets `why: ask:false` | line 67 | Delivered | Worker rows `decisions.ts:598`; `why` `:1537`; attended `ask: true` refusal `:1521`; `record` `by: "worker"` `:1354`; re-run writer `:553`. This repository's logs hold 0 retired values (above) |
| SC4 owner-only readers ignore manager rows; manager `Try again` continues a loop | line 68 | Delivered | `counters.ts:564`. `apply --by=manager refuses an owner-only pause and route still waits for the owner` (2 rows), `a manager Accept is listed as assumed, not confirmed by you, at ship` and `a manager Try again at a used-up verify loop grants one more fix round` pass |
| SC5 `answers` honours a manager row only in a bound run | line 69 | Delivered | `decisions.ts:1883-1898`. `answers nulls a manager answer outside an active managed run and flags it` and `answers prints a manager answer inside a bound managed run` pass |
| Process Sketch, six bullets | lines 75-80 | Delivered | `whoMayAnswerParts` `decisions.ts:306` (host file read `:340-344`); `no active managed run lists` `:1629`; worker `why` and refusal as SC3; `migrateDecisionAnswerBy` `core.ts:550` reads `process.cwd()` only. The `core.integration.test.ts` linked-worktree test passes |
| Concrete Example, steps 1-5 | lines 82-94 | Delivered | The matching `counts`, `apply --by=manager`, `route` (`granted: true`) and summary tests pass. The refusal text reads `only the owner may answer: Q1 Accept: owner only (ask:build.plan)` (`decisions.ts:1719-1721`), not the example's `Q1 A (Accept) is owner only: ask:build.plan`. It names the same question, option and point, and Task 7 pins only that |
| Edge Cases, 26 rows | lines 101-124 | Delivered | As sweep 1 found, at the same source lines (no source file changed since `c51c99ddf`; `git show --stat` of the five later commits) |
| TASK 1 DONE WHEN | line 611 | Delivered | Five tests pass. `docs/migrations.md:38` holds the row. Dist check exits 0. The status-log grep prints nothing. `node dist/cli.js check` reports no pending status-log rewrite and exits 0. `.bkit/version` holds 0 `status.jsonl` and 0 `docs/plans` paths |
| TASK 2 DONE WHEN | line 632 | Delivered | Six tests and the updated cases pass |
| TASK 3 DONE WHEN | line 674 | Delivered | Ten tests and every UPDATE-line test pass. Both `git grep` checks print nothing; their patterns do hit `migrate.ts`, `migrate.test.ts` and `core.integration.test.ts`. `bkit check` and the ceiling pass, and `scripts/gate/bkit-text-ceiling.json` is unchanged |
| TASK 4 DONE WHEN | line 698 | Delivered | Three tests and `route --rerun records Try again by owner with why rerun` pass; `managedRunFor` `lib.ts:1255` |
| TASK 5 DONE WHEN | line 748 | Delivered | Ten tests pass. `SEVERITY` is exported from `plan-blocks.ts:35`, and `summary.ts:22` imports it |
| TASK 6 DONE WHEN | line 776 | Delivered | Five tests, `refuses --reason as an unknown flag` and both Task 3 summary tests pass. `decisions apply --help` lists `manager`, and `bkit check` passes |
| TASK 7 DONE WHEN | line 795 | Delivered | Four tests pass. `decisions apply --help` lists exit `7` |
| TASK 8 DONE WHEN | line 839 | Delivered | Both tests and both named existing tests pass. `bkit check` and the ceiling pass |
| TASK 9 DONE WHEN | line 856 | Delivered | Five tests and `counts show is unchanged outside a managed run` pass |
| TASK 10 DONE WHEN | line 883 | Blocked → B1, B3 | The doc `git grep` prints nothing (dev holds 17 hits of the same pattern). Mirrors are in sync, and `ask-point-authority`, `cli-doc`, `instructions` and the ceiling pass. Unmet: `pnpm bkit:gate:static` exits 1 (B1), and the `docs/testing.md` row it updated describes tests that do not exist (B3) |
| TASK 11 DONE WHEN | line 722 | Delivered | Both tests pass and both `git grep` checks print nothing. `activeRoots` is module-private (`plans.ts:495`) |
| TASK 12 DONE WHEN | line 813 | Delivered | Two tests pass. No task-marker regex is left in `open-decision.ts`; the pattern does hit `plan-blocks.ts` |
| TASK 13 DONE WHEN | line 898 | Delivered | `decisions.ts:1724-1734`; its test passes |
| TASK 14 DONE WHEN | line 907 | Delivered | `headerAskPoint` `decisions.ts:504`; its test passes |
| TASK 15 DONE WHEN | line 916 | Delivered | `handoverShow` `decisions.ts:379`, `:424`. `.bkit/core/workflows/bkit-build.md:254` and `:379` quote `PAUSE_HANDOVER_SHOW`. Five tests pass |
| TASK 16 DONE WHEN | line 938 | Delivered | Against merge base `d470d0d3a`, a line-by-line script finds 37 other-feature logs, 222 rewritten rows (210 `headless` → `worker`, 12 `rerun` → `owner` + `why: rerun`) and 0 other changes. The grep prints nothing, and `node dist/cli.js check` exits 0. `git diff dev` against the moved `dev` tip also shows `dev`'s own new lines in the `1293-feature-run-cloud` and `1305-compaction-re-read` logs, which hold 0 retired values |
| TASK 17 DONE WHEN | line 952 | Delivered | Told privately. Its test passes |
| TASK 18 DONE WHEN | line 961 | Delivered | `decisions.ts:338`; its test passes |
| TASK 19 DONE WHEN | line 970 | Delivered | `decisions.ts:1694` reads the plan from the decision file's own checkout. Its test passes, and so does the new `apply --by=manager reads the challenge task severity from the decision file's checkout when run from another checkout` (`decisions.test.ts:7840`) |
| TASK 20 DONE WHEN | line 979 | Delivered | `decisionRouted` `open-decision.ts:215`, checks `decisions.ts:1696-1708`; both tests pass |
| Static row: mirrors, `cli.md`, instructions and ceilings, via `pnpm bkit:gate:static` | line 184 | Blocked → B1 | The checks the row names pass. The command it runs exits 1 at `pnpm lint` |
| Static row: no retired `by` in tracked run logs, `bkit check` no drift | line 196 | Delivered | See sweep-1 B1 above |

Not a plan item, for the landing:

- `dev` has moved past the merge base, to `545d03bb4`.
- `git merge-tree --write-tree dev HEAD` reports conflicts in the five manager prompt copies, `.bkit/core/.bkit/workflows.md`, `.bkit/workflows.md`, `.bkit/version` and `docs/testing.md`.
- `9b72ce5ea` on `dev` edits the same manager-prompt lines as `0c2426bf7`.

## Blocking Deferrals

- **B1: `pnpm bkit:gate:static` fails at `pnpm lint`.** Deliverables: TASK 10 DONE WHEN (plan line 883, "`pnpm bkit:gate:static` passes") and the Static `Derived Test Matrix` row at line 184. The Verification Plan's full local gate (line 1015) stops at the same step.
  - Test failed: the path is known to be broken, as a failing command and named lines show.
  - `oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine` reports five errors, all in `.bkit/core/engine/commands/workflow/decisions.test.ts`:
    - `5175:3`, `5191:3` and `5195:3` raise `vitest(expect-expect)` "Test has no assertions". These are `route --rerun refuses with exit 2 a counted pause with no Gate: FAIL`, `… whose Q1 is an item, not the loop question` and `… with an undecided item beside the loop question`. Each test's only assertions sit in the `expectRefused` helper (`:5165`).
    - `5204:13` and `5213:23` raise `vitest(no-conditional-in-test)`. These are the `where === "header"` and `where === "body"` conditionals in `route --rerun refuses with exit 2 an old-layout pause whose only Gate: FAIL line is in an item body` (`:5199`).
  - `git blame` puts all five lines in `965e1e434`, the commit that fixed sweep-1 B3 and B4. Sweep 1 recorded `pnpm bkit:gate:static` exit 0 at `c51c99ddf`, so this commit brought the failure in.
  - The tests themselves run and pass. Only the lint gate fails.
- **B2: removed assertions leave half of the question-count check untested.** Scanner hit: `apply --by=rerun on a red-gate file whose loop question was built for a different question count writes no row and exits 6` (base `decisions.test.ts:3279-3289`; see Test Coverage Review).
  - Test failed: the hit is `Blocked`. Neither preserved coverage nor a retirement that leaves no current requirement uncovered is proven.
  - The removed test fed a pause with no item against a loop question that offers `Decide`. That is the `own === 0 && offersDecide` half of the count check at `.bkit/core/engine/commands/workflow/open-decision.ts:531`.
  - Its replacement, `decisions.test.ts:5235`, appends an item to a pause whose loop offers `Stop`, which is the other half (`own > 0 && offersStop`).
  - Every other enabled count-mismatch test also uses an item against a `Stop` loop: `decisions.test.ts:1264`, `:3026`, and the `it.each` at `:3134` through `outgrownPause` (`:3115-3120`).
  - The searches behind this:
    - `git grep -n -i 'question count' -- '.bkit/core/engine/**/*.test.ts'` finds only those four tests and `:5235`.
    - No test calls `checkProblem` or `pauseProblem` directly. The same `git grep` form does find the known hits `decisionItems` and `whoMayAnswer`.
    - The `loopFor(true)` and `["Try again", "Decide"]` fixtures (`:1157`, `:1163`, `:2143`, `:3156`, `:3177`, `:3192`) all hold an item or expect no refusal.
  - So nothing fails if the `own === 0 && offersDecide` clause is deleted.
  - The clause is current behaviour. The `.bkit/core/.bkit/workflows.md` Record bullet says `decisions check` refuses "one whose row's loop question was built for a different question count".
- **B3: `docs/testing.md` describes tests that do not exist.** Deliverables: TASK 10's `docs/testing.md` UPDATE (plan line 877) and the `Documentation Updates` row (line 565): "only the rows whose description this change makes wrong are updated".
  - Test failed: the deliverable gives a wrong observable result, shown by a named file.
  - `docs/testing.md:991`, the `commands/workflow/decisions.test.ts` row, says that `apply` on a file `check` refuses "writes no row and exits 6: each form (`--by=worker`; `--by=manager`; …) on a file no counts row names". No test runs `apply --by=manager` on a file `decisions check` refuses:
    - The `it.each` at `decisions.test.ts:3082-3104` covers the owner forms and `--fix-task` alone, and the worker case sits beside it.
    - The `bkit decisions apply --by=manager` describe (`:7533-7922`) holds no exit-6 assertion.
    - A scan of all 40 exit-6 assertion lines in the file finds none inside a test that calls `--by=manager`.
    - In the source, a bound manager call does reach the exit-6 refusal (`decisions.ts:1646-1651`), so the behaviour exists. Only the test is missing.
  - The same row says "each owner form and rerun on a counted file whose loop question no longer fits its item count (… rerun with no item against a `Decide` loop)". Two parts of this are wrong:
    - `rerun` is no longer an `apply` form.
    - The only rerun case is now `route --rerun` at `decisions.test.ts:5235`, which uses an item against a `Stop` loop (B2).
  - This branch wrote the `--by=manager` claim; `dev`'s row listed `--by=headless`, owner forms and `--by=rerun`. Task 10's `git grep` misses it, because the sentence holds none of its patterns.

## Test Coverage Review

`node dist/cli.js branches scan-diff --disabled-tests --base=dev --json` exited 1 and returned complete JSON: `found: true`, `paths` naming 2 files, and 45 `disabled` entries over 9 test names. These are the same hits sweep 1 read. No hit is an added disabling marker; every hit is a removed assertion. Base line numbers come from the merge base `d470d0d3a`.

Both suites run through `pnpm test:coverage:unit`: `vitest.unit.config.ts` merges the `.bkit/core/engine/**/*.test.ts` include in `vitest.config.ts`. That runner is part of `pnpm bkit:gate:static-unit`. Every covering test cited below passed in this sweep's unit run.

Three kinds of evidence back the `Retired` parts:

- **Approval:** the owner accepted the plan on 2026-12-24 (`status.jsonl:102`, `build-decision-1-1.md` Q1). The accepted plan holds the Breaking Changes row that removes `apply --by=rerun` (line 218) and the Supersession row (line 544): "Cases that call `apply --by=rerun` move to `route --rerun` or go".
- **Current source, `route --rerun`:** it checks `gateRerun` (`open-decision.ts:617-633`: `Gate` is `FAIL`, the pause is `OPEN`, there is a loop question, and no other question is undecided). It refuses every pause that fails that check with one message, at `decisions.ts:2048-2052`. So `answerRerun`'s own per-reason messages (`decisions.ts:532-547`) can no longer be reached from the CLI.
- **Current source, engine files:** no engine source names an `-engine.md` file. `git grep -n -e '-engine\.md' -- '.bkit/core/engine/**/*.ts' ':!*.test.ts'` exits 1, and the same pattern does hit `decisions.test.ts:1127` and `status.test.ts:1059`.

<!-- prettier-ignore -->
| Hit (current `file:line`, test, count) | Removed assertions (base `file:line`) | Disposition | Evidence |
| --- | --- | --- | --- |
| `summary.test.ts:892` `a fix round answered by the gate re-run`, 1 | the `it.each` `a gate-only Try again by %s clears the no-code fixer's FAIL when its gate passes directly` (base `summary.test.ts:891-911`): `resolvedOf(s)` contains the resolved line, and `s.verdict` is not `FAIL`, for `verify` and `holistic` | Preserved | `summary.test.ts:910` (owner), `:916` (worker, the former `headless` row with the same takeovers) and `:922` (manager) run the same fixtures through `gateOnlyTryAgain` (`:892`). They assert `[true, true]` for both checks and that no `FAIL` verdict appears |
| `decisions.test.ts:188` `records the re-run under Q1 and closes the file`, 8 | base `decisions.test.ts:248-264` | Preserved | `decisions.test.ts:5141` `route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED`. Counts exit 0 is checked in `countedPause` (`:5136`). The gate being red shows as `check` `gateRerun: true` (`:5144`). Route exit 0 is at `:5147`. There is one answer row with `q: 1` (`:5150-5151`), and its answer matches the same anchored `^Try again — the owner resumed the run, so the gate runs again first \(…\)$` (`:5152`). That full-text match also leaves no room for a `Status:` string in the row. The row is the last row, with the `decision-counts` row before it (`:5156-5157`), and `answers` reads `DECIDED` (`:5161`). The base input was a verify loop, but `answerRerun` (`decisions.ts:529-555`) never reads `From`. The base `by: "rerun"` is now `by: owner` with `why: rerun` (plan lines 219-221), asserted by `:5057` `route --rerun records Try again by owner with why rerun` |
| `decisions.test.ts:188` `records the re-run as a Q1 row and the pause reads DECIDED`, 8 | base `decisions.test.ts:279-288` | Preserved, one assertion Retired | Exit 0, `DECIDED`, the byte-identical decision file (`:5158`), `q: 1`, `^Try again — ` and the `DECIDED` pause status are all covered by `:5141`. The folded Q1 option (`Try again`, an option of the loop question) follows from the anchored answer text at `:5152` and the loop options that `decisions counts` builds, pinned at `:2143` and `:2167` (both start with `Try again`). Retired: `fs.existsSync(engineOf(out))` is `false`; no engine source writes an engine file (see above) |
| `decisions.test.ts:188` `refuses a file without Gate: FAIL or not OPEN`, 8 | base `decisions.test.ts:296-308` | Preserved, messages Retired | Exit 2 and the unchanged file, for both inputs, are covered by `:5175` (no `Gate: FAIL`) and `:5179` (no longer `OPEN` after an owner `Stop`). Both go through `expectRefused` (`:5165-5173`: exit code, a byte-identical file, an unchanged answer-row count). Each changes one thing in the `:5141` setup, which qualifies, so the refusal comes from that change. Retired: `err` contains `Gate: FAIL` and `err` contains `DECIDED` (per-reason messages no longer reached), and the two `not.toContain("--by must be headless or owner")` checks (retired `--by` values are covered by `:564` `apply refuses a retired --by value and names owner, manager and worker`) |
| `decisions.test.ts:188` `refuses a Gate: FAIL file whose Q1 is an item, not the loop question`, 4 | base `decisions.test.ts:316-320` | Preserved, message Retired | Exit 2, the unchanged file and no new answer row are covered by `:5191` through `expectRefused`. `Status: OPEN` holds because no answer row was added. Retired: `err` contains `Q1` |
| `decisions.test.ts:188` `refuses a loop file with an undecided item question`, 4 | base `decisions.test.ts:374-378` | Preserved, message Retired | Exit 2, the unchanged file and no new answer row are covered by `:5195`. It differs from `:5141` by one item. The counts row exists, checked in `countedPause` (`:5136`). Retired: `err` contains `Q2` |
| `decisions.test.ts:188` `refuses a file whose only Gate: FAIL line is in an item body`, 4 | base `decisions.test.ts:387-391` | Preserved, messages Retired | `:5199` uses the same old-layout input (`Status: OPEN`, `Gate: FAIL` only in an item body). It checks exit 2 and the unchanged file, and a control with the line in the header exits 0 and writes one row (`:5219-5223`). Retired: `err` contains `Gate: FAIL`, and `not.toContain("--by must be headless or owner")` |
| `decisions.test.ts:3152` `apply --by=rerun on a red-gate file whose loop question was built for a different question count writes no row and exits 6`, 4 | base `decisions.test.ts:3279-3289` (`decisions check` exit 6, writer exit 6, the same `problem`, no row; input: no item against a `Decide` loop) | Blocked | `:5235` asserts all four checks, but on the opposite input, an item against a `Stop` loop. No enabled test covers the `own === 0 && offersDecide` half of `open-decision.ts:531`. That half is current behaviour, so no retirement applies. → B2 |
| `decisions.test.ts:3173` `apply --by=rerun on a red-gate file a header line was added to after the check writes no row and exits 6`, 4 | base `decisions.test.ts:3318-3327` | Preserved | `:5241` adds a `Source changed:` header line after counting. It asserts `check` exit 6, route exit 6, the same `problem` containing `"Source changed:" line`, the unchanged file and no new row (`expectCheckRefused` `:5226-5233`). Any `Source changed:` header line is refused whatever its value (`open-decision.ts:511-514`). That `check` passes before the edit is shown by `:5141` on the same setup (`problem: null`). The base's removed `it.each` row `--by=rerun` (a file no counts row names), which the scanner did not report, is covered by `:5247` |

## Exempt Deferrals

`bkit ledgers triage --fid=1300-manager-s-answer --plan=docs/plans/202612/1300-manager-s-answer-plan.md` was run with `node dist/cli.js`:

- **Where it ran:** with `--root` on a scratch copy of the live `docs/deferrals.jsonl`, the plan, `.bkit/version` and `package.json`. The caller forbids edits to `docs/deferrals.jsonl`, and the verb has no dry run.
- **Result:** exit 0. 18 rows, every `bucket` `Exempt`, `written: 0`.
- **Same answer in place:** the copy's sha1 (`8f8a0bbe33b7…`) did not change during the run and equals the live file's. So a run in place would have written nothing too.
- **Ledger reads:** queries by `--key` return `coverage.status` `clean` and `nextCursor: null`.

Ledger rows:

- `1300-oos-managed-run-marker-liveness` (`scope-declared`, MEDIUM, 2026-12-24; plan line 285 § Out of Scope). It leaves this uncovered: there is no liveness contract for `<git-common>/bkit-outbox/manage/*/active`, so a leftover marker binds the run. Triage: `bounded-remediation` and `own-declaration` fail.
- `1300-oos-manager-attribution-readers-rest` (`scope-declared`, MEDIUM, 2026-12-24; plan line 286). It leaves the `via` / `words` checks, the harvest and `status.ts` split of manager-answered stops, and the `docs/observability.md` note uncovered. Triage: `bounded-remediation` and `own-declaration` fail.
- `1300-oos-later-group-takeover-gate-rerun` (`scope-declared`, MEDIUM, 2026-12-24; plan line 287). It leaves this uncovered: a takeover task in a later group stays invisible to the gate re-run. Triage: `bounded-remediation` and `own-declaration` fail.
- `1300-oos-gate-opt-out-authority-reconcile` (`scope-declared`, LOW, 2026-12-24; plan line 288). It leaves this uncovered: authority row `prompt:gate-opt-out-forbidden` still disagrees with `whoMayAnswer`, which falls back to the owner. Triage: `bounded-remediation` and `own-declaration` fail.
- `1153-manager-answer-command-and-attribution-readers` (`scope-declared`, TRIAGED, first declared 2026-12-15 in #1153). The plan builds its command and summary parts and re-defers the rest under `1300-oos-manager-attribution-readers-rest` (plan line 32). Triage: `bounded-remediation`, `in-scope-surface` and `own-declaration` fail.
- `1153-runtime-typescript-ask-policy-registry` (`scope-declared`, LOW, TRIAGED, 2026-12-15). Plan line 32 says ship closes it; `MANAGER_ANSWER_POINTS` and `OWNER_ONLY_QUESTIONS` now exist (`settings.ts:105`, `:112`). Triage: `bounded-remediation` and `own-declaration` fail.
- `1153-may-answer-each-challenge-low-bkit-core-prompts-bkit-debug-failure-diagnose-md-79-b49646ba` (`low-severity`, TRIAGED, 2026-12-16). Plan line 32 says ship closes it; `decisions answers` now flags an unbound manager answer (`decisions.ts:1883-1898`). Not tested (`low-severity`).
- `1335-other-ask-authority-and-attribution` (`scope-declared`, MEDIUM, 2026-12-22, #1335 plan § Out of Scope). It points the work at #1300. Triage: `bounded-remediation`, `in-scope-surface` and `own-declaration` fail.
- Seven `low-severity` LOW build challenge rows, not tested:
  - `…-decisions-ts-1650-80e796bf` and `…-decisions-ts-1692-80e796bf` are `CLOSED` in the live file, through the expected uncommitted closing rows. The fix and its proof are in place: `decisions.ts:1694` reads the `Plan:` file from the decision file's own checkout. `decisions.test.ts:7840` (`913b35360`) passes: a call from another checkout whose plan rates the task lower is still refused with exit 7.
  - `…-decisions-ts-342-2e1406aa`, `…-decisions-ts-344-2e1406aa` and `…-decisions-ts-1693-2a576e71`: told privately. All three are still `OPEN`.
  - `…-decisions-ts-550-699d836a`: a re-run row written with `by: manager` still says in its answer text that the owner resumed the run (`decisions.ts:552`).
  - `…-bkit-build-md-297-1913652b`: a standalone resume with `ask` false, or headless, after the marker is gone.
- Two `out-of-goal` MEDIUM build challenge rows, not tested: `…-decisions-ts-1584-d42640f3` and `…-decisions-ts-1626-d42640f3`, told privately.
- `1300-manager-s-answer-assumed-task-1-migratedecisionanswerby-leaves-a-linked-worktree-s-st` (`needs-decision`, MEDIUM, `OPEN`, written by `ship-confirm-decisions` on 2026-12-26). It leaves the owner's confirmation of decision 9's assumed `Accept` uncovered. Triage: `bounded-remediation`, `in-scope-surface` and `no-external-blocker` fail, because it waits on the owner.

Plan-declared items with no ledger row of their own:

- **The run's `host` file writer** (plan line 25, Assumption 8 at line 257, 2026-12-24). The plan leaves it to `/bkit-manage` (#1073) and, until then, the manager prompt.
  - Since `0c2426bf7`, the five manager prompt copies tell the manager to write the file (`.claude/commands/manage.md:122`, `.cursor/commands/manage.md:109`, `.opencode/commands/manage.md:104`, `.agents/skills/manage/SKILL.md:110`, `.agents/plugins/bkit/skills/manage/SKILL.md:116`). `/bkit-manage` itself stays #1073's work.
  - Until a manager writes the file, the block prints both owner forms. `counts shows the manager command and both owner command forms with the absolute decision file path` tests that fallback.
- **`Suggested Scope Expansion`** (plan lines 293-314, 20 rows, 2026-12-24) and Alternative Approaches item 10 (line 276). Each row is left to an owner decision, kept separate or kept deferred.
  - The row at line 310 asks to drop the manager prompt's own routing text once pauses print who may answer, and leaves that to a #260 prompt revision.
  - The copies now name `--by=worker`, `bkit decisions route --rerun --file={FILE}` and `--by=manager --step --reason [--goal]` (`.claude/commands/manage.md:174-175`). Each of those commands exists with those flags (`decisions route --help`, `decisions apply --help`).
  - The copies still carry their own routing text, and dropping it stays with #260. These files are not in the npm package (`package.json` `files`).
- **`Manual Verification` steps 1-6** (plan lines 1027-1037): owner-run checks, advisory by the plan's own words.
- **Unticked boxes:** the Human Confirmation boxes (lines 205, 240, 261), and the Gate 1-4 and Automated Tests checkboxes (lines 352-360, 987-1025). These are build-process conditions and advisory. The owner's plan-review `Accept` is recorded (`status.jsonl:102`). The Full Local Gate Suite box (line 1015) would fail today at B1's lint step.
- **Closing the two rows at ship:** closing `1153-runtime-typescript-ask-policy-registry` and `1153-may-answer-each-challenge-low-…-79-b49646ba` (plan line 32) is a ship step that has not run yet.

## Lazy Deferrals

None. Every intended deliverable is `Delivered` or has moved to Blocking Deferrals, so no `Planned` item was left to mark `Lazy`, and this sweep appended no row. Triage put all 18 rows in `Exempt` and wrote none.

## Handover Notes

- **B1:** In `.bkit/core/engine/commands/workflow/decisions.test.ts`, make the lint rules pass without weakening them. Do not disable either rule or add a lint exemption.
  - In `:5175`, `:5191` and `:5195`, put an assertion in each test body: for example, take the `route` result `expectRefused` returns and assert its `code` and its unchanged answer rows in the test itself.
  - In `:5199`, remove the two conditionals: build the body pause and the header control as two literal texts, or split the control into its own test.
  - Then `pnpm bkit:gate:static` must exit 0, and the same tests must still pass.
- **B2:** Add an enabled test in the same file that feeds `decisions route --rerun` (or another writer, with `decisions check`) a counted red pause with no items whose `decision-counts` loop question offers `Decide`. Assert:
  - `decisions check` exits 6, with a `problem` that contains "built for a different question count";
  - `route --rerun` exits 6 with the same `problem`;
  - the decision file is byte-identical, and no `decision-answer` row was added.
  - Deleting the `own === 0 && offersDecide` clause at `open-decision.ts:531` must then make the test fail. Only an owner retirement with a date that names this requirement would replace the test, and the requirement is current.
- **B3:** Correct `docs/testing.md:991` so that it describes only tests that exist:
  - Either add a bound-run `apply --by=manager` case to the exit-6 tests for a file no counts row names, or take `--by=manager` out of that list.
  - Rewrite the two `rerun` clauses as `route --rerun` cases with their real inputs: an item against a `Stop` loop (`:5235`), the `Decide` case once B2's test lands, and the `Source changed:` header line (`:5241`).
  - Run `pnpm bkit:lint:prose`.
- **At landing:** `dev` (`545d03bb4`) conflicts with this branch in the five manager prompt copies, both `workflows.md` copies, `.bkit/version` and `docs/testing.md` (`git merge-tree --write-tree dev HEAD`).
  - The resolution must keep `--by=worker`, `bkit decisions route --rerun`, `--by=manager` and the `host` line in each manager prompt copy.
  - After the merge, run the upgrade, then repeat this sweep's checks: `node dist/cli.js check` exit 0, the retired-`by` grep over `docs/plans/**/status.jsonl`, and `pnpm bkit:gate:static`.
- **Not blocking, outside the deliverables** (proposed separately, not part of any fix):
  - The `DecisionRecordRow` comment (`.bkit/core/engine/ledgers/status.ts:953`) says `decisions apply --by=worker` appends that shape "with no decision file, `q` or `answer`", but worker rows carry `file` and `q`.
  - The `OWNER_FORM_HOSTS` comment (`decisions.ts:298`) calls the list the `npx` hosts, but it lists all five.
  - `summary.test.ts:2780` and the title of `decisions.test.ts:3026` still say `headless` for the worker apply.
