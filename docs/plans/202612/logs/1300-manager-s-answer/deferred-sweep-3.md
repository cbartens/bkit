Verdict: FAIL
Failures: 2
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

The plan file is `docs/plans/202612/1300-manager-s-answer-plan.md`. The owner accepted the plan review on 2026-12-24 (`build-decision-1-1.md` Q1, `docs/plans/202612/logs/1300-manager-s-answer/status.jsonl:102`, `by: owner`). Checks ran in this worktree at HEAD `a01e5b61f`. The supplied `tmp/bkit-diff-1300-sweep.md` is byte-identical to `git diff dev...HEAD` (`cmp`). The merge base is `d470d0d3a`.

- **Unit:** `vitest run -c vitest.unit.config.ts` over the 17 touched unit test files, plus `tools/instructions.test.ts` and `.bkit/core/engine/render`, ran 2196 tests: 2196 passed, 0 failed, 0 skipped. The 17 touched files account for 1737 of them, 3 more than sweep 2's 1734, from the three tests `b2c04da22` adds.
- **Integration:** `core.integration.test.ts`, `ship-verdict.integration.test.ts` and `workflows.integration.test.ts` ran 209 tests: 209 passed. `tools/cli-doc.test.ts` ran 7: 7 passed.
- **Static:** `pnpm bkit:gate:static` exits 0. It runs `typecheck`, `lint`, `format:check`, `format:tables:check`, `bkit:lint:prose` (0 errors, 3 warnings on lines this branch does not touch) and `bkit:slop:delta` (`netScore: 0`).
- **Other checks:** `node scripts/gate/bkit-check-dist.mjs --ref=HEAD` exits 0. `pnpm bkit:text:ceiling check` is ok (rules 5844, prompts 86558, workflows 58512), and `scripts/gate/bkit-text-ceiling.json` is unchanged against `dev`. `node dist/cli.js check` exits 0 with `0 write(s) would occur` and no status-log line. `.bkit/version` holds 0 `status.jsonl` and 0 `docs/plans` paths.
- **Not run:** the whole `pnpm bkit:gate:static-unit-integration` (the full unit suite with coverage, `bkit:test:bats`, `bkit:test:awake` and every integration file). The build's `run-tests-1.md` ran it before `b2c04da22`, `0e04627fa` and `a01e5b61f`, which change tests, two comments, `dist/` for one comment, `docs/testing.md` and the graph register only.
- **Matrix match:** a script matched every Unit row of the `Derived Test Matrix` (plan lines 133-201) to a passing test of that exact title, `%s` rows included. Each Integration test that the matrix or Task 3's UPDATE lines name passed.

Sweep 2's blocking items, checked again:

- **Sweep-2 B1 (`pnpm lint` failed): resolved.** `b2c04da22` puts each `route --rerun` refusal's assertions in its own test body (`decisions.test.ts:5172`, `:5178`, `:5192`, `:5200`) and splits the old-layout case into two tests without conditionals (`:5229`, `:5244`). `pnpm bkit:gate:static` exits 0.
- **Sweep-2 B2 (`own === 0 && offersDecide` untested): resolved.** `decisions.test.ts:5277` counts a pause with one item, so the loop question offers `Decide` (asserted at `:5280`), then rewrites the file to hold no item. `decisions check` and `route --rerun` must both exit 6 with `built for a different question count`, and the file and answer count must stay the same. That message has one source, `open-decision.ts:532`. With no item and a `Decide` loop, only the `own === 0 && offersDecide` clause at `:531` can return it, so deleting the clause fails the test. This sweep did not run a mutation: the caller allows no source edit.
- **Sweep-2 B3 (`docs/testing.md` described missing tests): resolved.** The `decisions.test.ts` row at `docs/testing.md:991` now lists only tests that exist and pass. The bound `--by=manager` exit-6 case is `decisions.test.ts:7696`. The owner forms on an outgrown loop use an item against a `Stop` loop. The nine `route --rerun` cases are `:5141` to `:5303`.
- **Sweep 2's non-blocking notes: resolved.** The `DecisionRecordRow` comment (`status.ts:953`) and the `OWNER_FORM_HOSTS` comment (`decisions.ts:298`) now match the code. The titles at `decisions.test.ts:3006`, `:3013`, `:3026` and the `buildRow` comment at `summary.test.ts:2780` say `worker`.
- **The kept title `headless apply and record carry the step` (`decisions.test.ts:4475`): keeping it is right.** The test sets `BKIT_RUNTIME=GITHUB_ACTION`, a headless run, so `headless` describes the run and not the retired flag. `docs/plans/202612/1180-rules-one-decision-plan.md:537` names it as a `TEST FIRST` test. Feature `1180-rules-one-decision` is `BUILT` in `.bkit/issues.jsonl`, landed on `dev` (`236b4b60b`) and not shipped, so its own ship sweep will still look the test up by that title.

<!-- prettier-ignore -->
| Deliverable | Plan source | Status | Evidence |
| --- | --- | --- | --- |
| SC1 `--by=manager` records `by: manager`, `step`, `goal` | line 65 | Delivered | Manager branch `decisions.ts:1626-1761`, `why: "managed-run"` at `:1748`. `apply --by=manager answers a verify loop question in a bound managed run` and `apply --by=manager needs --step and --goal at step 6` pass |
| SC2 owner-only point or option refused, nothing written, point named | line 66 | Delivered | `whoMayAnswer` `open-decision.ts:1220`; `EXIT_OWNER_ONLY` `decisions.ts:120`; refusal `:1709-1722`. `apply --by=manager refuses a plan review and names ask:build.plan`, `apply --by=manager writes no row when one answer in the call is owner only` and `an unknown pause question is the owner's and reads unclassified` pass |
| SC3 `by` is `owner`, `manager` or `worker`; no `ask: true` point gets `why: ask:false` | line 67 | Delivered | Worker rows `decisions.ts:598`; attended `ask: true` refusal `:1521`; `record` `by: "worker"` `:1354`; re-run writer `:553`. A JSON parse of all 172 tracked status logs finds 403 `decision-answer` rows, 0 with a retired `by` and 0 unparseable lines |
| SC4 owner-only readers ignore manager rows; a manager `Try again` continues a loop | line 68 | Delivered | `counters.ts:564`. `apply --by=manager refuses an owner-only pause and route still waits for the owner` (2 rows), `a manager Accept is listed as assumed, not confirmed by you, at ship` and `a manager Try again at a used-up verify loop grants one more fix round` pass |
| SC5 `answers` honours a manager row only in a bound run | line 69 | Delivered | `decisions.ts:1882-1898`. `answers nulls a manager answer outside an active managed run and flags it` and `answers prints a manager answer inside a bound managed run` pass |
| Process Sketch, six bullets | lines 75-80 | Delivered | `whoMayAnswerParts` `decisions.ts:306` reads the `host` file; `no active managed run lists` at `:1629`; worker `why` and refusal as SC3; `migrateDecisionAnswerBy` `core.ts:550` reads `process.cwd()` only. `migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged` passes |
| Concrete Example, steps 1-5 | lines 82-94 | Delivered | The matching `counts`, `apply --by=manager`, `route` (`granted: true`) and summary tests pass. The row's `point` is `build.verify` (`decisions.ts:1749`). The refusal reads `only the owner may answer: Q1 Accept: owner only (ask:build.plan)` (`:1719-1721`), not the example's wording. It names the same question, option and point, and Task 7 pins only the point |
| Edge Cases, 26 rows | lines 101-124 | Delivered | Each row maps to a passing test or the code path named above; for example `managedRunFor matches a marker line naming the FID or its issue number` covers a marker that lists other FIDs only (`lib.test.ts:1560`, assertion at `:1573`). No source file changed since sweep 2 except the comment at `decisions.ts:298` |
| TASK 1 DONE WHEN | line 611 | Delivered | Five tests pass. `docs/migrations.md:38` holds the row. The dist check exits 0. The status-log `git grep` prints nothing; the same pattern hits `core.integration.test.ts`. `node dist/cli.js check` reports no status-log rewrite and exits 0. `.bkit/version` holds no `status.jsonl` hash |
| TASK 2 DONE WHEN | line 632 | Delivered | Six tests and the updated cases pass |
| TASK 3 DONE WHEN | line 674 | Delivered | Ten tests and every UPDATE-line test pass. Both `git grep` checks print nothing; their patterns hit `guardrails-tiers.test.ts` and `migrate.test.ts`. `bkit check` and the ceiling pass, with `scripts/gate/bkit-text-ceiling.json` unchanged |
| TASK 4 DONE WHEN | line 698 | Delivered | Three tests and `route --rerun records Try again by owner with why rerun` pass; `managedRunFor` `lib.ts:1255` |
| TASK 5 DONE WHEN | line 748 | Delivered | Ten tests pass. `plan-blocks.ts:35` exports `SEVERITY`, `summary.ts:22` imports it, and `summary.ts` declares no copy |
| TASK 6 DONE WHEN | line 776 | Delivered | Five tests, `refuses --reason as an unknown flag` and both Task 3 summary tests pass. `decisions apply --help` lists `manager`, and `bkit check` passes |
| TASK 7 DONE WHEN | line 795 | Delivered | Four tests pass. `decisions apply --help` lists exit `7` |
| TASK 8 DONE WHEN | line 839 | Delivered | Both tests and both named existing tests pass. Step 5's `flag` rule is `.bkit/core/workflows/bkit-build.md:297` |
| TASK 9 DONE WHEN | line 856 | Delivered | Five tests and `counts show is unchanged outside a managed run` pass |
| TASK 10 DONE WHEN | line 883 | Delivered | The doc `git grep` prints nothing; `dev` holds 17 hits of the same pattern. `bkit check` reports 0 writes, so the mirrors are in sync. `pnpm bkit:gate:static`, `cli-doc.test.ts`, `instructions.test.ts`, `ask-point-authority.test.ts` and the ceiling pass |
| TASK 10 UPDATE `docs/observability.md` | lines 878, 566 | Blocked → B1 | The new text puts "who decided (`worker` or `manager`)" on agent-written ledger rows, which the summary prints without any writer (`summary.ts:952-957`). The choice lines that do name who decided (`summary.ts:515-516`) are not described |
| TASK 10 UPDATE `.bkit/core/.bkit/workflows.md` coverage row on re-runs | lines 869, 568 | Blocked → B2 | Line 539 still says "An owner or headless retry". `gateRerunPause` now accepts `owner`, `worker` or `manager` (`summary.ts:310`) |
| TASK 11 DONE WHEN | line 722 | Delivered | Both tests pass, and both `git grep` checks print nothing. `activeRoots` is module-private (`plans.ts:495`) |
| TASK 12 DONE WHEN | line 813 | Delivered | Two tests pass. No task-marker pattern is left in `open-decision.ts`; the same pattern hits `plan-blocks.ts` |
| TASK 13 DONE WHEN | line 898 | Delivered | `decisions.ts:1724-1734`; its test passes |
| TASK 14 DONE WHEN | line 907 | Delivered | `headerAskPoint` `decisions.ts:504`; its test passes |
| TASK 15 DONE WHEN | line 916 | Delivered | `handoverShow` `decisions.ts:379` and `:424`. `bkit-build.md:254` and `:379` quote `PAUSE_HANDOVER_SHOW`. Five tests pass |
| TASK 16 DONE WHEN | line 938 | Delivered | Against the merge base, a line-by-line script finds 37 other-feature logs, 222 rewritten rows (210 `headless` → `worker`, 12 `rerun` → `owner` with `why: rerun`) and 0 other changes. Against the moved `dev` tip it also shows `dev`'s own new lines in the `1293-feature-run-cloud` and `1305-compaction-re-read` logs, which hold no retired value. The grep prints nothing, and `node dist/cli.js check` exits 0 |
| TASK 17 DONE WHEN | line 952 | Delivered | Told privately. Its test passes |
| TASK 18 DONE WHEN | line 961 | Delivered | `decisions.ts:338`; its test passes |
| TASK 19 DONE WHEN | line 970 | Delivered | `decisions.ts:1694` reads the plan from the decision file's own checkout. Its test passes, and so does `apply --by=manager reads the challenge task severity from the decision file's checkout when run from another checkout` (`decisions.test.ts:7929`) |
| TASK 20 DONE WHEN | line 979 | Delivered | `decisionRouted` `open-decision.ts:215`; the checks at `decisions.ts:1696-1708`; both tests pass |
| Static row: mirrors, `cli.md`, instructions and ceilings | line 184 | Delivered | `pnpm bkit:gate:static` exits 0, and each check the row names passes |
| Static row: no retired `by` in tracked run logs, `bkit check` no drift | line 196 | Delivered | As TASK 1 and TASK 16 |

Not a plan item, for the landing:

- `dev` has moved 19 commits past the merge base, to `545d03bb4`. `git merge-tree --write-tree dev HEAD` reports conflicts in 9 files: the five manager prompt copies, `.bkit/core/.bkit/workflows.md`, `.bkit/workflows.md`, `.bkit/version` and `docs/testing.md`. The owner is still deciding the merge, so these do not count against this branch.
- `dev` changed two run logs since the merge base (`1293-feature-run-cloud`, `1305-compaction-re-read`), and its added lines hold 0 retired `by` values, so the merge brings none back in.
- The five manager prompt copies name `--by=worker`, `bkit decisions route --rerun --file={FILE}`, `--by=manager … --step={N} --reason="{why}"` and the `host` file (`.claude/commands/manage.md:122`, `:174-175`). Each command exists with those flags (`decisions apply --help`, `decisions route --help`).

## Blocking Deferrals

- **B1: `docs/observability.md` says the wrong summary lines name who decided.** Deliverables: TASK 10's `docs/observability.md` UPDATE (plan line 878, "`## Decisions Taken Without You` lines name who decided") and the `Documentation Updates` row (line 566).
  - Test failed: the deliverable gives a wrong observable result, shown by a named file and named symbols.
  - This branch changed `docs/observability.md:105` (§ Bookkeeping effects and receipts, **Decision rows in the run summary**). It now says the summary lists the run's agent-written ledger rows "each with its key, step, deciding goal and who decided (`worker` or `manager`)".
  - Those lines come from `agentLines` (`.bkit/core/engine/commands/workflow/summary.ts:952-957`), which prints only the key, `decided.step` and `decided.goal`. A ledger row's `decided.by` is `agent` or `owner`, never `worker` or `manager` (`.bkit/core/.bkit/jsonl.md` § Ledgers & Writers, **Decisions go to two records**). The passing test `agent-written decision rows are listed for the owner` (`summary.test.ts:2945`) builds these rows with `decided.by: "agent"`.
  - The lines that do name who decided are the choice lines from `decision-answer` rows: `choiceLine` prints `({by}, {why}, {runtime})` (`summary.ts:515-516`), pinned by `a choice line names who decided before how` (`summary.test.ts:2837`). No sentence in `docs/observability.md` describes them.
  - Task 10's `git grep` misses this, because the sentence holds none of its patterns.
- **B2: the shipped catalog still names the old writers of a gate retry.** Deliverables: TASK 10's `.bkit/core/.bkit/workflows.md` UPDATE of the verify-pause coverage row on re-runs (plan line 869, line 539 of the file) and the `Documentation Updates` row (line 568).
  - Test failed: the deliverable gives a wrong observable result, shown by named files and a named symbol.
  - `.bkit/core/.bkit/workflows.md:539`, and its mirror `.bkit/workflows.md:539`, say "An owner or headless retry instead needs a previous FAIL of the same gate and attempt …".
  - On `dev`, `gateRerunPause` accepted exactly `by` `owner` or `headless` (`dev:summary.ts:311`), which is what the sentence lists. This branch changed it to accept `owner`, `worker` or `manager` rows whose `why` is not `rerun` (`summary.ts:310-311`). `headless` is no longer a `by` value, and a manager `Try again` now clears the FAIL, as `a gate-only Try again by manager clears the no-code fixer's FAIL when its gate passes directly` (`summary.test.ts:922`) proves.
  - Task 10 changed the same row's earlier sentence (`` `by` = `rerun` `` to `` `why` = `rerun` ``) but left this one. An agent that reads it would conclude that a manager's or an attended worker's `Try again` cannot settle the FAIL.
  - Task 10's `git grep` misses this, because "headless retry" matches none of its patterns.

## Test Coverage Review

`node dist/cli.js branches scan-diff --disabled-tests --base=dev --json` exited 1 and returned complete JSON: `found: true`, `paths` naming 2 files, and 45 `disabled` entries over 9 test names. These are the same hits sweeps 1 and 2 read. No hit is an added disabling marker; every hit is a removed assertion. Base line numbers come from the merge base `d470d0d3a`.

Both suites run through `pnpm test:coverage:unit`: `vitest.unit.config.ts` merges `vitest.config.ts`, whose include covers `.bkit/core/engine/**/*.test.ts`. That runner is part of `pnpm bkit:gate:static-unit`. Every covering test cited below passed in this sweep's unit run.

Three kinds of evidence back the `Retired` parts:

- **Approval:** the owner accepted the plan on 2026-12-24 (`status.jsonl:102`, `build-decision-1-1.md` Q1). The plan as it stood at the merge base already held the Breaking Changes row "`bkit decisions apply --by=rerun` is removed" and the Supersession row "`describe("bkit decisions apply --by=rerun")` cases … `route --rerun` cases" (now plan lines 218 and 544: "Cases that call `apply --by=rerun` move to `route --rerun` or go").
- **Current source, `route --rerun`:** it checks `gateRerun` (`open-decision.ts:617-633`: the gate is `FAIL`, the pause is `OPEN`, there is a loop question, and no other question is undecided). It refuses every pause that fails that check with one message (`decisions.ts:2050-2053`). So `answerRerun`'s per-reason messages (`decisions.ts:532-547`) can no longer be reached from the CLI.
- **Current source, engine files:** no engine source names an `-engine.md` file. `git grep -n -e '-engine\.md' -- '.bkit/core/engine/**/*.ts' ':!*.test.ts'` exits 1, and the same pattern hits `decisions.test.ts:1127` and `.bkit/core/engine/commands/workflow/status.test.ts:1059`. Other enabled tests still assert that no engine file appears (`decisions.test.ts:1052`, `:1165`).

<!-- prettier-ignore -->
| Hit (current `file:line`, test, count) | Removed assertions (base `file:line`) | Disposition | Evidence |
| --- | --- | --- | --- |
| `summary.test.ts:892` `a fix round answered by the gate re-run`, 1 | the `it.each` `a gate-only Try again by %s clears the no-code fixer's FAIL when its gate passes directly` (base `summary.test.ts:891-911`): `resolvedOf(s)` contains the resolved line, and `s.verdict` is not `FAIL`, for `verify` and `holistic` | Preserved | `summary.test.ts:910` (owner), `:916` (worker, the former `headless` row with the same takeovers) and `:922` (manager) run the same fixtures through `gateOnlyTryAgain` (`:892`). Each asserts `[true, true]` for the resolved line and that no verdict is `FAIL` |
| `decisions.test.ts:188` `records the re-run under Q1 and closes the file`, 8 | base `decisions.test.ts:248-264` | Preserved | `decisions.test.ts:5141`. Counts exit 0 is checked in `countedPause` (`:5136`); the red gate shows as `check` `gateRerun: true` (`:5144`); route exit 0 (`:5147`); one answer row with `q: 1` (`:5150-5151`), whose answer matches the same anchored `^Try again — the owner resumed the run, so the gate runs again first \(…\)$` (`:5152`); that row is last, with the `decision-counts` row before it (`:5156-5157`); `answers` reads `DECIDED` (`:5161`). The re-run writes only that row, and its text is anchored, so no `Status:` string can enter the rows; the file stays byte-identical (`:5158`). `answerRerun` (`decisions.ts:529-555`) never reads `From`, so the holistic input stands for the base's verify input. The base `by: "rerun"` is now `by: owner` with `why: rerun` (plan lines 219-221), asserted at `:5064-5065` |
| `decisions.test.ts:188` `records the re-run as a Q1 row and the pause reads DECIDED`, 8 | base `decisions.test.ts:279-288` | Preserved, one assertion Retired | Exit 0, `DECIDED`, the byte-identical file, `q: 1` and `^Try again — ` are covered by `:5141`. The folded Q1 option follows from the anchored answer text and the loop options `decisions counts` builds, which start with `Try again` (`:2143`, `:2167`). Retired: `fs.existsSync(engineOf(out))` is `false`; no engine source writes an engine file (see above) |
| `decisions.test.ts:188` `refuses a file without Gate: FAIL or not OPEN`, 8 | base `decisions.test.ts:296-308` | Preserved, messages Retired | Exit 2 with the file and answer count unchanged: `:5172` (no `Gate: FAIL`) and `:5178` (not `OPEN` after the owner's `Stop`). Each changes one thing in the `:5141` setup, so the refusal comes from that change. The base made the file not `OPEN` through an old-layout `Status:` line; the current test reaches the same `status !== "OPEN"` condition through an answer row, and the predicate's not-open case is also unit tested (`open-decision.test.ts:306`). Retired: `err` contains `Gate: FAIL` and `DECIDED` (per-reason messages no longer reached), and the two `not.toContain("--by must be headless or owner")` checks (retired `--by` values are covered by `:564` `apply refuses a retired --by value and names owner, manager and worker`) |
| `decisions.test.ts:188` `refuses a Gate: FAIL file whose Q1 is an item, not the loop question`, 4 | base `decisions.test.ts:316-320` | Preserved, message Retired | `:5192`: exit 2, and the file and answer count unchanged, so `Status` stays `OPEN` and no re-run row exists. Retired: `err` contains `Q1` |
| `decisions.test.ts:188` `refuses a loop file with an undecided item question`, 4 | base `decisions.test.ts:374-378` | Preserved, message Retired | `:5200`: one item beside the loop question, otherwise the `:5141` setup; exit 2, file and answer count unchanged. The counts row exists (`countedPause`, `:5136`). Retired: `err` contains `Q2` |
| `decisions.test.ts:188` `refuses a file whose only Gate: FAIL line is in an item body`, 4 | base `decisions.test.ts:387-391` | Preserved, messages Retired | `:5229`: an old-layout `Status: OPEN` pause whose only `Gate: FAIL` line sits in an item body; exit 2, file and answer count unchanged. The control `:5244` puts the same line in the header and is answered (exit 0, one more answer row). Retired: `err` contains `Gate: FAIL`, and `not.toContain("--by must be headless or owner")` |
| `decisions.test.ts:3152` `apply --by=rerun on a red-gate file whose loop question was built for a different question count writes no row and exits 6`, 4 | base `decisions.test.ts:3279-3289`: `decisions check` exit 6, the writer exit 6, the same `problem`, no row; input: no item against a `Decide` loop | Preserved | `:5277` feeds no item against a `Decide` loop (asserted at `:5280`). `decisions check` exits 6 with `built for a different question count`, `route --rerun` exits 6 with the same `problem`, and the file and answer count stay the same. This closes sweep 2's B2 |
| `decisions.test.ts:3173` `apply --by=rerun on a red-gate file a header line was added to after the check writes no row and exits 6`, 4 | base `decisions.test.ts:3318-3327` | Preserved | `:5291` adds a `Source changed:` header line after counting. `check` exits 6 with `"Source changed:" line`, route exits 6 with the same `problem`, and the file and answer count stay the same. Any `Source changed:` header line is refused whatever its value (`open-decision.ts:511-513`), so `true` stands for the base's `false`. `:5141` shows `check` passes on the same setup before the edit (`problem: null`). The base's removed `it.each` row `--by=rerun` (a file no counts row names), which the scanner did not report, is covered by `:5303` |

## Exempt Deferrals

`bkit ledgers triage --fid=1300-manager-s-answer --plan=docs/plans/202612/1300-manager-s-answer-plan.md` was run with `node dist/cli.js`:

- **Where it ran:** with `--root` on a scratch copy of the live `docs/deferrals.jsonl`, the plan, `.bkit/version` and `package.json`. The caller forbids edits to `docs/deferrals.jsonl`, and the verb has no dry run.
- **Result:** exit 0. 18 rows, every `bucket` `Exempt`, `written: 0`.
- **Same answer in place:** the copy's sha1 (`8f8a0bbe33b7…`) equals the live file's and did not change during the run, so a run in place would have written nothing either.
- **Live file:** it holds the expected uncommitted change. Two existing lines are rewritten (the `summary` of `…-decisions-ts-342-2e1406aa` and `…-decisions-ts-344-2e1406aa` now read "told privately"), and two closing rows are appended (`…-decisions-ts-1650-80e796bf`, `…-decisions-ts-1692-80e796bf`, both `CLOSED`). The caller's note speaks of three reworded rows; the file shows two.

Ledger rows:

- `1300-oos-managed-run-marker-liveness` (`scope-declared`, MEDIUM, 2026-12-24; plan line 285 § Out of Scope). It leaves this uncovered: there is no liveness contract for `<git-common>/bkit-outbox/manage/*/active`, so a leftover marker binds the run. Triage: `bounded-remediation` and `own-declaration` fail.
- `1300-oos-manager-attribution-readers-rest` (`scope-declared`, MEDIUM, 2026-12-24; plan line 286). It leaves the `via` / `words` checks, the harvest and `status.ts` split of manager-answered stops, and the `docs/observability.md` note on that split uncovered. Triage: `bounded-remediation` and `own-declaration` fail.
- `1300-oos-later-group-takeover-gate-rerun` (`scope-declared`, MEDIUM, 2026-12-24; plan line 287). It leaves this uncovered: a takeover task in a later group stays invisible to the gate re-run. Triage: `bounded-remediation` and `own-declaration` fail.
- `1300-oos-gate-opt-out-authority-reconcile` (`scope-declared`, LOW, 2026-12-24; plan line 288). It leaves this uncovered: authority row `prompt:gate-opt-out-forbidden` still disagrees with `whoMayAnswer`, which falls back to the owner. Triage: `bounded-remediation` and `own-declaration` fail.
- `1153-manager-answer-command-and-attribution-readers` (`scope-declared`, TRIAGED, first declared 2026-12-15 in #1153). The plan builds its command and summary parts and re-defers the rest under `1300-oos-manager-attribution-readers-rest` (plan line 32). Triage: `bounded-remediation`, `in-scope-surface` and `own-declaration` fail.
- `1153-runtime-typescript-ask-policy-registry` (`scope-declared`, LOW, TRIAGED, 2026-12-15). Plan line 32 says ship closes it; `MANAGER_ANSWER_POINTS` and `OWNER_ONLY_QUESTIONS` exist (`settings.ts:105`, `:112`). Triage: `bounded-remediation` and `own-declaration` fail.
- `1153-may-answer-each-challenge-low-bkit-core-prompts-bkit-debug-failure-diagnose-md-79-b49646ba` (`low-severity`, TRIAGED, 2026-12-16). Plan line 32 says ship closes it; `decisions answers` flags an unbound manager answer (`decisions.ts:1882-1898`). Not tested (`low-severity`).
- `1335-other-ask-authority-and-attribution` (`scope-declared`, MEDIUM, 2026-12-22, #1335 plan § Out of Scope). It points the work at #1300. Triage: `bounded-remediation`, `in-scope-surface` and `own-declaration` fail.
- Seven `low-severity` LOW build challenge rows, not tested:
  - `…-decisions-ts-1650-80e796bf` and `…-decisions-ts-1692-80e796bf` are `CLOSED` in the live file, through the expected uncommitted closing rows. The fix is in place: `decisions.ts:1694` reads the `Plan:` file from the decision file's own checkout, and `decisions.test.ts:7929` passes.
  - `…-decisions-ts-342-2e1406aa`, `…-decisions-ts-344-2e1406aa` and `…-decisions-ts-1693-2a576e71`: told privately. All three are `OPEN`.
  - `…-decisions-ts-550-699d836a`: a re-run row written with `by: manager` still says in its answer text that the owner resumed the run (`decisions.ts:552`).
  - `…-bkit-build-md-297-1913652b`: a standalone resume with `ask` false, or headless, after the marker is gone.
- Two `out-of-goal` MEDIUM build challenge rows, not tested: `…-decisions-ts-1584-d42640f3` and `…-decisions-ts-1626-d42640f3`, told privately.
- `1300-manager-s-answer-assumed-task-1-migratedecisionanswerby-leaves-a-linked-worktree-s-st` (`needs-decision`, MEDIUM, `OPEN`, written by ship's confirm step on 2026-12-26). It leaves the owner's confirmation of decision 9's assumed `Accept` uncovered. Triage: `bounded-remediation`, `in-scope-surface` and `no-external-blocker` fail, because it waits on the owner.

Plan-declared items with no ledger row of their own:

- **The run's `host` file writer** (plan line 25 and Assumption 8 at line 257, 2026-12-24). The plan leaves it to `/bkit-manage` (#1073) and, until then, the manager prompt. The five manager prompt copies tell the manager to write it (`.claude/commands/manage.md:122` and the four other copies). Until a manager writes it, the block prints both owner forms, which `counts shows the manager command and both owner command forms with the absolute decision file path` tests.
- **`Suggested Scope Expansion`** (plan lines 293-314, 20 rows, 2026-12-24) and Alternative Approaches item 10 (line 276). Each row is left to an owner decision, kept separate or kept deferred. Dropping the manager prompt's own routing text (line 310) stays with #260.
- **`Manual Verification` steps 1-6** (plan lines 1027-1037): owner-run checks, advisory by the plan's own words.
- **Unticked boxes:** the Human Confirmation boxes (lines 205, 240, 261), and the Gate 1-4 and Automated Tests checkboxes (lines 352-360, 987-1025). These are build-process and merge conditions, so they are advisory here. The owner's plan-review `Accept` is recorded (`status.jsonl:102`).
- **Closing two rows at ship:** closing `1153-runtime-typescript-ask-policy-registry` and `1153-may-answer-each-challenge-low-…-79-b49646ba` (plan line 32) is a ship step that has not run yet.

## Lazy Deferrals

None. Every intended deliverable is `Delivered` or has moved to Blocking Deferrals, so no `Planned` item was left to mark `Lazy`, and this sweep appended no row. Triage put all 18 rows in `Exempt` and wrote none.

## Handover Notes

- **B1:** In `docs/observability.md:105`, put the writer on the lines that print it.
  - Give the agent-written ledger rows back their own list: "each with its key, step and deciding goal".
  - Add one sentence for the choice lines: each `## Decisions Taken Without You` line built from a `decision-answer` row ends `({by}, {why}, {runtime})`, so it names who decided (`worker` or `manager`) before how (`summary.ts:515-516`).
  - Run `pnpm bkit:lint:prose`.
- **B2:** In `.bkit/core/.bkit/workflows.md:539`, replace "An owner or headless retry" with the writers `gateRerunPause` accepts: an owner, worker or manager Q1 `Try again` whose `why` is not `rerun` (`summary.ts:310-311`).
  - Re-render the mirror `.bkit/workflows.md` with `pnpm tsx .bkit/core/engine/cli.ts upgrade`.
  - Then run `pnpm bkit:lint:prose` and `pnpm bkit:text:ceiling check`, and check that `node dist/cli.js check` exits 0.
- **At landing:** `dev` (`545d03bb4`) conflicts with this branch in 9 files: the five manager prompt copies, both `workflows.md` copies, `.bkit/version` and `docs/testing.md` (`git merge-tree --write-tree dev HEAD`).
  - The resolution must keep `--by=worker`, `bkit decisions route --rerun`, `--by=manager` and the `host` line in each manager prompt copy.
  - After the merge, run the upgrade, then repeat this sweep's checks: `node dist/cli.js check` exit 0, the retired-`by` grep over `docs/plans/**/status.jsonl`, and `pnpm bkit:gate:static`.
- **Privacy, before anything is pushed:** in the live `docs/deferrals.jsonl`, the `description` of `…-decisions-ts-342-2e1406aa` and `…-decisions-ts-344-2e1406aa`, and the `summary` and `description` of `…-decisions-ts-1693-2a576e71`, still describe a security weakness in public text: told privately. The pending patch rewords only the two `summary` fields, and the committed copies of these rows on this branch hold the same text.
- **Not blocking, outside the deliverables** (proposed separately, not part of any fix):
  - Three more test titles say `headless` for a `--by=worker` call in an attended run: `decisions.test.ts:2479`, the `it.each` at `decisions.test.ts:2917`, and `open-decision.test.ts:1127`.
  - `.bkit/core/.bkit/workflows.md:1017` says "(owner passes an old file)", and the `problem` help at `decisions.ts:1483` says the same. `--by=manager` goes through the same `pauseProblem` check (`decisions.ts:1646`), so it passes an old file too.
  - The `decision-answer` cell at `.bkit/core/.bkit/workflows.md:316` lists `settled` among the `why` values of an answer to question `q`, though only a `decisions record` row carries it. It also ties `why` to worker or manager answers, though an owner's re-run row carries `why: rerun`.
