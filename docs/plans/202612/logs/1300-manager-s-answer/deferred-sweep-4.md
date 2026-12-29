Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

The plan is `docs/plans/202612/1300-manager-s-answer-plan.md`. Its intended deliverables are the 20 tasks' `DONE WHEN` lines (plan lines 611-979), the Success Criteria (lines 65-69), the Concrete Example (lines 84-94) and the 67 Unit and Integration rows of the Derived Test Matrix (lines 133-201). Every one is `Delivered`. The input diff `tmp/bkit-diff-1300-sweep.md` is byte-identical to a fresh `git diff dev...HEAD` at `6ec0aab7f`.

**Checks run in this sweep**

- **Unit:** `vitest run -c vitest.unit.config.ts` ran the 17 touched unit test files, `tools/instructions.test.ts`, `tools/cli-doc.test.ts` and `.bkit/core/engine/render`: 2203 tests in 328 suites, 2203 passed, 0 failed, 0 skipped, 0 todo. The first attempt never started: the machine test lock gave up after 60s while another repository's gate held it. The re-run waited for the lock and then ran.
- **Integration:** `core.integration.test.ts`, `ship-verdict.integration.test.ts` and `workflows.integration.test.ts` ran 209 tests: 209 passed.
- **Static:** `pnpm bkit:gate:static` exits 0. It runs `typecheck`, `lint`, `format:check`, `format:tables:check`, `bkit:lint:prose` and `bkit:slop:delta`. The prose lint gives 0 errors and 3 warnings, all on lines this branch does not change (`.agents/rules.md:36`, `.bkit/core/.agents/rules.md:36`, `.bkit/core/prompts/bkit-design-generate.md:42`). The slop delta adds 0 findings.
- **Other checks:**
  - `node scripts/gate/bkit-check-dist.mjs --ref=HEAD` exits 0.
  - `node scripts/gate/bkit-text-ceiling.mjs check` is ok (rules 5844, prompts 86558, workflows 58512), and `scripts/gate/bkit-text-ceiling.json` is unchanged in `dev...HEAD`.
  - `node dist/cli.js check` exits 0 with `0 write(s) would occur`, and prints no `decision-answer row(s) renamed` line.
- **Not run:** the full `pnpm bkit:gate:static-unit-integration`. The caller leaves it until after the `dev` merge. The last full run on this branch (`run-tests-1.md`, 2901 tests passed) predates commits `913b35360` through `6ec0aab7f`, so it does not cover them.
- **Matrix match:** a script matched every Unit and Integration row at plan lines 133-201 (67 rows) to a test of that exact title that passed in this sweep's runs. The `%s` row at line 142 matched the three split tests at `summary.test.ts:910`, `:916` and `:922`. Four plan titles end with a note in brackets (lines 146, 174, 180 and 181). Each matches the title before the note, which passes twice as an `it.each` over the two cases the note names.

**Tasks**

- **TASK 1** (line 611): `Delivered`.
  - Matrix rows 133-137 pass, and `docs/migrations.md:38` holds the row.
  - `git grep -l -E '"by":"(headless|rerun)"' -- 'docs/plans/**/status.jsonl'` prints nothing (exit 1). The same pattern finds `core.integration.test.ts`, and 37 status logs at the merge base `d470d0d3a`.
  - A second check parsed all 172 tracked status logs as JSON: 0 unreadable lines and 0 `decision-answer` rows with `by` `headless` or `rerun`.
  - `node dist/cli.js check` shows that a second upgrade has nothing to rewrite.
  - `.bkit/version` holds 261 hashes: 0 for a `status.jsonl` and 0 under `docs/plans`.
  - The linked-worktree test (row 137) passes.
- **TASK 2** (line 632): `Delivered`. Rows 138-142 pass. The rows before them in the matrix keep their assertions.
- **TASK 3** (line 674): `Delivered`.
  - Rows 143-152 pass, `ship rolls up a design grill assumption and a build assumed accept` passes in `ship-verdict.integration.test.ts`, and `decisions apply --help` reads `owner | manager | worker`.
  - The source grep prints nothing; the same pattern finds `shell-permissions.test.ts`.
  - The test grep prints nothing; the same pattern finds 2 lines in `core.integration.test.ts` and 4 in `migrate.test.ts`.
  - The ceiling file is unchanged.
- **TASK 4** (line 698): `Delivered`. Rows 153-155 pass, and `route --rerun records Try again by owner with why rerun` (`decisions.test.ts:5057`) passes.
- **TASK 11** (line 722): `Delivered`.
  - Rows 136 and 137 pass.
  - The `core.ts` grep prints nothing; the same pattern finds 4 lines in `plans.ts`, where `activeRoots` is not exported (`plans.ts:495`).
  - The test grep prints nothing.
  - `docs/migrations.md:38` names "the checkout the upgrade runs in only".
- **TASK 5** (line 748): `Delivered`. Rows 156-165 pass. `summary.ts:22` imports `SEVERITY` from `plan-blocks.ts:35` and declares no copy.
- **TASK 6** (line 776): `Delivered`.
  - Rows 166-170 pass, and `refuses --reason as an unknown flag` (`decisions.test.ts:2635`) passes.
  - Rows 150 and 151 pass.
  - `--reason` goes through `lineFlag` (`decisions.ts:664`), and `--step` and `--goal` through `stepFlags` (`decisions.ts:835`).
  - The help lists `--by=manager`, `--step`, `--goal` and `--reason`.
- **TASK 7** (line 795): `Delivered`. Rows 171-174 pass, and the help lists exit `7` for "an answer only the owner may give (or an unclassified pause)".
- **TASK 12** (line 813): `Delivered`. Rows 187 and 188 pass. The task-marker grep on `open-decision.ts` prints nothing; the same pattern finds 2 lines in `plan-blocks.ts`.
- **TASK 8** (line 839): `Delivered`. Rows 175-177 pass, and `Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now` passes. `bkit check` and the ceiling pass, with the ceiling file unchanged.
- **TASK 9** (line 856): `Delivered`. Rows 178-183 pass, and `counts show is unchanged outside a managed run` passes.
- **TASK 10** (line 883): `Delivered`.
  - The doc grep prints nothing. On `dev` the same pattern finds 1 line in `rules.md`, 1 in `cli.md`, 1 in `jsonl.md`, 1 in `providers.md`, 8 in `workflows.md`, 3 in `bkit-build.md` and 2 in `docs/testing.md`.
  - The rendered copies hold no retired flag: `git grep -l -E -- '--by=(headless|rerun)'` over `.claude`, `.cursor`, `.opencode`, `.codex`, `.agents` and the four rendered `.bkit` docs exits 1. The same pattern finds `workflow-shape.test.ts` and `decisions.test.ts`, whose hits are negative assertions.
  - Each of the five manager prompt copies holds `--by=worker` twice, `--by=manager` once, `decisions route --rerun` once and the `host` line once.
  - `pnpm bkit:gate:static` passes.
- **TASK 13** (line 898): `Delivered`. Row 189 passes.
- **TASK 14** (line 907): `Delivered`. Row 190 passes.
- **TASK 15** (line 916): `Delivered`. Rows 191-195 pass.
- **TASK 16** (line 938): `Delivered`.
  - The status grep prints nothing, and `node dist/cli.js check` exits 0 with no drift.
  - A script compared every changed line of the other-feature status logs between `d470d0d3a` and `HEAD`. It covered 37 files and 222 changed rows. 210 rows change only `by` `headless` to `worker`, and 12 change only `by` `rerun` to `owner` with `why` `rerun`. Each new line is byte for byte the compact JSON of that rewrite, no line count changed, and 0 other lines changed.
  - `build-plan-tasks-6-log.md:9` records the final 37 files and 222 rows against the plan's 36 and 210.
- **TASK 17** (line 952): `Delivered`. Told privately. Its test (row 197) passes in a temporary repository.
- **TASK 18** (line 961): `Delivered`. Row 198 passes.
- **TASK 19** (line 970): `Delivered`. Row 199 passes.
- **TASK 20** (line 979): `Delivered`. Rows 200 and 201 pass.
- **Success Criteria 1-5 and the Concrete Example** (lines 65-69 and 84-94): `Delivered` through Tasks 2, 3, 5, 6, 7 and 8 above.
  - **Criterion 1:** a manager answer is recorded `by: manager` with `why: managed-run` (row 166, `decisions.test.ts:7668`), and the step and the goal at step 6 are required (row 168).
  - **Criterion 2:** an owner-only answer exits 7 with nothing written, `build.plan` and an unclassified pause included (rows 171-174 and 179).
  - **Criterion 3:** `worker` replaces `headless` (rows 143-148), and an `ask: true` point is refused for a worker in an attended run (rows 145 and 190). The `ship` value from `decisions pending --defer` stays, as the plan's Breaking Changes row at line 219 and its data contract at line 402 set out.
  - **Criterion 4:** a manager `Try again` continues a loop (row 170). The owner-only readers ignore manager rows: ship lists a manager Accept as assumed (row 151), and `route` still waits for the owner on `UNSETTLED` and `CHECK_HARM` (row 174).
  - **Criterion 5:** `decisions answers` nulls a manager answer outside a bound run (rows 175 and 176).

**Sweep 3 findings, checked again**

- **B1, resolved.** `docs/observability.md:105` now says agent-written rows carry the key, step and deciding goal, and that a choice line built from a `decision-answer` row ends `({by}, {why}, {runtime})`. That matches `choiceLine` (`summary.ts:505-518`).
- **B2, resolved.** `.bkit/core/.bkit/workflows.md:539` now reads "An owner, worker or manager retry (a Q1 `Try again` whose `why` is not `rerun`)". That matches `gateRerunPause`, and the three `summary.test.ts:910-926` tests prove it.
- **Notes, resolved.**
  - `decisions.ts:1480` and `workflows.md:1017` now say every `--by` form passes an old file. That is true: the worker, manager and owner branches all call `pauseProblem`, which passes an old file.
  - The `workflows.md:316` cell names `owner`, `manager`, `worker` and `ship`, and each `why` value with its writer. That matches `answerRow` and `answerRerun` (`decisions.ts:529-555`).
  - The `it.each` title now at `decisions.test.ts:2914` says "a worker never answers its hard blocker".

**Items the caller asked to judge**

- **The two kept `headless` titles: keeping them is right.**
  - `docs/plans/202612/1214-build-recording-fix-plan.md:264` names `--fix-task alone on a headless Fix now keeps the headless answer and adds its task` (`decisions.test.ts:2479`).
  - `docs/plans/202612/909-build-ignores-plan-plan.md:479` names `hasOwnerPlanReview returns true after owner records a decision-answer row from build or ship even if an earlier headless row was assumed` (`open-decision.test.ts:1127`).
  - Both features are `BUILT`, not shipped, in `.bkit/issues.jsonl`. Their ship sweeps match tests by exact title, so a rename would make them report a planned test as missing.
  - Both tests pass, and their bodies assert the new `by: "worker"` shape.
- **The `retired` block at `.bkit/instructions.md:2186-2191`: right as it stands.**
  - The wording-sync tool (`syncRules` in `.bkit/core/engine/tools/instructions-sources.ts`) writes the old wording there on purpose, so it can recognise stale copies.
  - The live `text` block above it holds the `--by=worker` and `--by=manager` wording.
  - `instructions.test.ts` passes.

**Notes, not blocking**

- **Merge conflicts with `dev`:** `dev` (`545d03bb4`) is 19 commits past the merge base. `git merge-tree --write-tree dev HEAD` reports content conflicts in 9 files:
  - the five manager prompt copies (`.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md` and `.agents/plugins/bkit/skills/manage/SKILL.md`);
  - `.bkit/core/.bkit/workflows.md` and `.bkit/workflows.md`;
  - `.bkit/version`;
  - `docs/testing.md`.

  Per the caller, they are not counted as a failure.
- **Privacy:** in `docs/deferrals.jsonl`, three committed rows (lines 903, 928 and 929, from findings `…-decisions-ts-342-2e1406aa`, `…-decisions-ts-1693-2a576e71` and `…-decisions-ts-344-2e1406aa`) still need the owner's pending patch: told privately.
  - The patch is `tmp/patch-1300/deferrals-low-rows.patch`. It replaces all three rows in full and is not applied yet. The live file holds none of its three new rows and all three of the rows it removes.
  - The live file's uncommitted change, which is expected, already rewrites the summaries of lines 903 and 929. It also appends two `CLOSED` rows (lines 932 and 933) for `…-decisions-ts-1650-80e796bf` and `…-decisions-ts-1692-80e796bf`.
  - Earlier commits on the branch keep the older text: told privately.
- **Out of scope, left alone:** test titles that use `headless` in its remaining sense (a runtime or a `why` value) are correct and untouched, for example `decisions.test.ts:417`, `:3318`, `:4475` and `:6790`.
- **Rows without `by`:** 31 `decision-answer` rows written by `decisions record` before this change carry no `by`. The migration rewrites only `by` `headless` and `rerun`, so they are outside its scope and not a gap.
- **Skill install:** `skills-lock.json` and `.agents/skills/nodejs-core/**` come from the build's install-skills step (`build-install-skills.md`), not from a plan task.
- **Answer text of a manager re-run:** a manager re-run row still says "the owner resumed the run" (`decisions.ts:550`). That is the open `LOW` deferral `…-decisions-ts-550-699d836a`.

## Blocking Deferrals

None

## Test Coverage Review

`node dist/cli.js branches scan-diff --disabled-tests --base=dev --json` returned a complete result. It exited 1 with `found: true` and named 2 paths and 45 hits. No hit is an added disabling marker; every hit is a removed assertion. The hits' line numbers point at the deletion point in `HEAD`'s file. The original tests below are cited at the merge base `d470d0d3a`.

The covering tests all passed in this sweep's unit run. In CI they run through `pnpm test:coverage:unit` (`vitest.unit.config.ts`), which `pnpm bkit:gate:static-unit` calls (`package.json:60`).

**Approval for the retired parts**

- The owner accepted the plan on 2026-12-24 (`status.jsonl:102`, `build-decision-1-1.md` Q1 `PLAN_REVIEW`).
- At the merge base the plan already said that the `apply --by=rerun` cases "move to `route --rerun` or are removed" (lines 533 and 651 there; lines 544 and 662 now).
- The owner also answered decision `1300-rerun-answers-only-through-route` (`docs/decisions.jsonl:1149`, "answered by owner: q108 - B", 2026-12-24). It removes `bkit decisions apply --by=rerun` and makes `route --rerun` the only re-run writer.

**Hits from the removed `describe("bkit decisions apply --by=rerun")` (merge base `decisions.test.ts:195-393`), reported at `decisions.test.ts:188`**

- **`records the re-run under Q1 and closes the file`** (8 hits, merge base line 199): `Preserved`.
  - **Counts exit 0 and the row records `gate: "FAIL"`:** `countedPause` asserts the counts exit 0 (`:5136`). `:5144` asserts `gateRerun: true`, which needs a red gate (`open-decision.test.ts:295`). `:1828` asserts a red base check writes `gate: "FAIL"` on a verify pause's counts row.
  - **Exit 0:** `:5147`.
  - **The pause reads `DECIDED`:** `:5159-5161`.
  - **No row carries `Status:`:** exactly one answer row is written (`:5150`), its whole text matches a fixed pattern (`:5152-5154`), it is the last row (`:5156`), and the decision file is unchanged (`:5158`).
  - **`q: 1`:** `:5151`.
  - **The writer:** the old `by: "rerun"` is now `by: "owner"` with `why: "rerun"` (`:5064-5065`), or `by: "manager"` in a bound run (`:5077-5078`). The behaviour is the same in the new row shape.
  - **The answer text:** the same pattern at `:5152-5154`.
  - **After the counts row:** `:5155-5157`.
  - **The input:** the old test used a verify loop, the new one a holistic loop. `answerRerun` (`decisions.ts:529-555`) does not depend on the kind of loop, and `open-decision.test.ts:277` `re-runs a red-gate pause laid out in two files` proves `gateRerun` is true for a verify pause.
- **`records the re-run as a Q1 row and the pause reads DECIDED`** (8 hits, merge base line 267): 7 `Preserved`, 1 `Retired`.
  - **Exit 0:** `:5147`.
  - **`DECIDED`:** `:5161`, twice.
  - **The decision file is unchanged:** `:5158`.
  - **`q: 1` and the writer:** `:5151`, `:5064-5065`.
  - **The answer starts `Try again — `:** `:5152`.
  - **Q1's options contain the answer:** the answer starts `Try again` (`:5152`), and every loop question offers `Try again` (`:2143` and `:2166`, from `a used-up limit with failures also red on dev recommends Decide…` and `a second used-up pause with nobody to ask recommends Stop…`).
  - **`Retired`: no `-engine.md` file is created.** No engine source names an engine file: `git grep -l -e '-engine\.md' -- '.bkit/core/engine/**/*.ts' ':!*.test.ts'` exits 1, while the same pattern finds `decisions.test.ts`, `status.test.ts` and `workflows.test.ts`. `answerRerun` only appends a status row, so no current requirement is left uncovered.
- **`refuses a file without Gate: FAIL or not OPEN`** (8 hits, merge base line 291): 4 `Preserved`, 4 `Retired`.
  - **`Preserved`: exit 2 and nothing written, for a pause with no `Gate: FAIL` and for one that is not open:** `:5172` `route --rerun refuses with exit 2 a counted pause with no Gate: FAIL` and `:5178` `…a counted red pause that is no longer OPEN`, each `expect(after).toEqual(before)`. The pause at `:5172` differs from the passing `:5141` only in the red gate, so the gate is the reason it is refused.
  - **`Retired`: the error text checks** (`err` contains `Gate: FAIL` or `DECIDED`, and does not contain `--by must be headless or owner`).
    - `route --rerun` refuses these pauses through `gateRerun` (`decisions.ts:2041-2052`) with one message. Each reason is unit-tested at `open-decision.test.ts:294-307` (`is false for a gate that is not red`, `…a pause that is not open`).
    - The `--by` usage message went with the flag. Its replacement is covered by `decisions.test.ts:563` `apply refuses a retired --by value and names owner, manager and worker`.
- **`refuses a Gate: FAIL file whose Q1 is an item, not the loop question`** (4 hits, merge base line 311): `Preserved`, except the error text, which is `Retired`.
  - **Exit 2, the file unchanged and still open, no re-run row:** `:5192`, with `after` equal to `before` for both the decision text and the answer count. `open-decision.test.ts:303` covers `is false for a pause with no loop question`.
  - **`err` contains `Q1`:** `Retired`, on the same grounds as above.
- **`refuses a loop file with an undecided item question`** (4 hits, merge base line 323): `Preserved`, except the error text, which is `Retired`.
  - **Exit 2, the file unchanged, no re-run row:** `:5200`. Its pause differs from `:5141` only by the one item.
  - **The counts row is still there:** status logs are append-only, and the refusal throws before any write (`decisions.ts:2048-2052`).
  - **`err` contains `Q2`:** `Retired`. `open-decision.test.ts:299` covers `is false for an undecided item beside the loop question`.
- **`refuses a file whose only Gate: FAIL line is in an item body`** (4 hits, merge base line 381): `Preserved`, except the error text, which is `Retired`.
  - **Exit 2, the file unchanged and still open:** `:5229` `route --rerun refuses with exit 2 an old-layout pause whose only Gate: FAIL line is in an item body`. Its pair `:5244` moves the same line into the header and passes with exit 0.
  - **`err` contains `Gate: FAIL` and not the `--by` message:** `Retired`, on the same grounds as above.

**Hits from the two removed exit-6 tests**

- **`apply --by=rerun on a red-gate file whose loop question was built for a different question count writes no row and exits 6`** (4 hits, merge base line 3279, reported at `decisions.test.ts:3152`): `Preserved`.
  - **The same input:** no items, with a loop question built for items. `:5277` `route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide` asserts check exit 6, route exit 6, the same `problem` and nothing written.
  - **The related case:** `:5265` covers an item added after the count.
- **`apply --by=rerun on a red-gate file a header line was added to after the check writes no row and exits 6`** (4 hits, merge base line 3313, reported at `decisions.test.ts:3173`): `Preserved`. `:5291` `route --rerun refuses with exit 6 a red pause that gained a Source changed: header line after the check` asserts check exit 6 naming `"Source changed:" line`, route exit 6, the same `problem` and nothing written.

**Hit in `summary.test.ts`**

- **`a fix round answered by the gate re-run`** (1 hit, reported at `summary.test.ts:892`): `Preserved`.
  - **The removed assertions:** the `it.each` over `owner` and `headless` at merge base lines 891-911, which asserted `resolvedOf(s)` contains the resolved line and the verdict is not `FAIL`, for both verify and holistic.
  - **What covers them:** `summary.test.ts:910` (owner), `:916` (worker, with the same two pending takeovers the `headless` case had) and `:922` (manager). Each asserts the same resolved line for both kinds of pause, and a verdict that is not `FAIL`.

## Exempt Deferrals

**Triage:** `bkit ledgers triage --fid=1300-manager-s-answer --plan=…/1300-manager-s-answer-plan.md`.

- **Where it ran:** with `--root` on a scratch copy of the live `docs/deferrals.jsonl`, the plan, `.bkit/version` and `package.json`. The caller forbids edits to the live file, and the verb has no dry run.
- **Result:** exit 0. It matched 18 rows, every one with `bucket` `Exempt`, and wrote 0 rows.
- **Same answer in place:** the copy's sha1 (`8f8a0bbe33b7…`) equals the live file's, before and after the run. A run in place would have written nothing.

The rows below give the latest live line for each key, its status, its `reason` and what it leaves uncovered.

- **`1153-manager-answer-command-and-attribution-readers`** (line 802, `TRIAGED`, `scope-declared`): the attribution readers that #1300 does not build. The plan re-defers it (line 32) and does not close it. Tests: `no-external-blocker` holds; `bounded-remediation`, `in-scope-surface` and `own-declaration` fail.
- **`1153-runtime-typescript-ask-policy-registry`** (line 805, `TRIAGED`, `scope-declared`): plan line 32 closes it at ship. That is a ship step, so it is advisory here, and it is still `TRIAGED`. Tests: `in-scope-surface` and `no-external-blocker` hold; `bounded-remediation` and `own-declaration` fail.
- **`1153-may-answer-each-challenge-low-bkit-core-prompts-bkit-debug-failure-diagnose-md-79-b49646ba`** (line 809, `TRIAGED`, `low-severity`): settled, so no tests ran. Plan line 32 closes it at ship, which is advisory here.
- **`1335-other-ask-authority-and-attribution`** (line 873, `OPEN`, `scope-declared`): declared by #1335's plan. It points its ask-point authority and attribution work at #1300. Tests: `no-external-blocker` holds; the other three fail.
- **`1300-oos-managed-run-marker-liveness`** (line 885, `OPEN`, `scope-declared`): plan Out of Scope (line 285), declared 2026-12-24. It leaves who writes and removes a managed-run marker, and when, to #260 and #1073. Tests: `in-scope-surface` and `no-external-blocker` hold; `bounded-remediation` and `own-declaration` fail.
- **`1300-oos-manager-attribution-readers-rest`** (line 886, `OPEN`, `scope-declared`): plan Out of Scope (line 286). It covers the `via` / `words` checks, the harvest and `status.ts` split, and the `docs/observability.md` note. Tests: as for line 885.
- **`1300-oos-later-group-takeover-gate-rerun`** (line 887, `OPEN`, `scope-declared`): plan Out of Scope (line 287). It covers takeover scoping in `decisions route`. Tests: as for line 885.
- **`1300-oos-gate-opt-out-authority-reconcile`** (line 888, `OPEN`, `scope-declared`): plan Out of Scope (line 288). It reconciles authority row `prompt:gate-opt-out-forbidden` with `whoMayAnswer`, which fails closed to the owner. Tests: as for line 885.
- **`1300-manager-s-answer-challenge-low-…-decisions-ts-1650-80e796bf`** (line 932, `CLOSED`, `low-severity`): settled, so no tests ran. It is closed by `3a24b45a4` and `913b35360`. The test it names, `apply --by=manager reads the challenge task severity from the decision file's checkout when run from another checkout`, passes, and so does matrix row 199.
- **`1300-manager-s-answer-challenge-low-…-decisions-ts-342-2e1406aa`** (line 903, `OPEN`, `low-severity`): told privately. Settled, so no tests ran.
- **`1300-manager-s-answer-challenge-out-of-goal-…-decisions-ts-1584-d42640f3`** (line 904, `OPEN`, `out-of-goal`, `MEDIUM`): told privately. Settled, so no tests ran.
- **`1300-manager-s-answer-challenge-low-…-decisions-ts-550-699d836a`** (line 925, `OPEN`, `low-severity`): a manager re-run row's answer text still says the owner resumed the run. Settled, so no tests ran.
- **`1300-manager-s-answer-challenge-low-bkit-core-workflows-bkit-build-md-297-1913652b`** (line 926, `OPEN`, `low-severity`): a standalone resume after the marker is gone keeps the manager's flagged answer as the live one. Settled, so no tests ran.
- **`1300-manager-s-answer-challenge-low-…-decisions-ts-1692-80e796bf`** (line 933, `CLOSED`, `low-severity`): settled, so no tests ran. It is closed by the same commits as line 932.
- **`1300-manager-s-answer-challenge-low-…-decisions-ts-1693-2a576e71`** (line 928, `OPEN`, `low-severity`): told privately. Settled, so no tests ran.
- **`1300-manager-s-answer-challenge-low-…-decisions-ts-344-2e1406aa`** (line 929, `OPEN`, `low-severity`): told privately. Settled, so no tests ran.
- **`1300-manager-s-answer-challenge-out-of-goal-…-decisions-ts-1626-d42640f3`** (line 930, `OPEN`, `out-of-goal`, `MEDIUM`): told privately. Settled, so no tests ran.
- **`1300-manager-s-answer-assumed-task-1-migratedecisionanswerby-leaves-a-linked-worktree-s-st`** (line 931, `OPEN`, `needs-decision`, `MEDIUM`): a Task 1 assumed Accept from `build-decision-1-9.md`, made without the owner. It waits for the owner's confirmation at ship. Tests: `own-declaration` holds; the other three fail.

**Declared in the plan and advisory under step 6** (none of these block)

- **The run's `host` file writer** (plan line 25 and Assumption 8 at line 257, 2026-12-24): left to `/bkit-manage` (#1073) and, until then, to the #260 prompt.
- **`Suggested Scope Expansion`** (plan lines 293-314, 2026-12-24): each row is left to an owner decision or kept separate. No task folds in the two "Fold in by human decision" rows (lines 305 and 306); a grep of the plan finds them only in that table.
- **`Manual Verification` steps 1-6** (end of the plan): owner-run checks, advisory by the plan's own words.
- **Unticked boxes:** the Human Confirmation boxes, the Gate 1-4 boxes and the `Automated Tests` checklist, including the two checks at lines 999 and 1001. These are process steps. This sweep did the work of the two checks at lines 999 and 1001 (see the matrix match above).
- **The full gate suite:** the Verification Plan's `pnpm bkit:gate:static-unit-integration`, left by the caller until after the `dev` merge.
- **Closing two rows at ship** (plan line 32): `1153-runtime-typescript-ask-policy-registry` and `1153-may-answer-each-challenge-low-…-79-b49646ba`, both still `TRIAGED`.

## Lazy Deferrals

None. No deliverable is left `Planned`, and the triage found no row lazy. So no `unjustified` row was needed, and none was appended to `docs/deferrals.jsonl`.

## Handover Notes

None
