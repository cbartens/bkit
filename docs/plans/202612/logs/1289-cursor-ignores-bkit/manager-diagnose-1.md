Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

Both causes are localised from the logs and the code. The five git `ETIMEDOUT` cases are tests that ran out of their own time budget under machine load. The `format [directly changed]: prettier` case is a JUnit report that leaked from a nested gate a test started, and dev already fixes that test. Requested mode label: `load-only` for the five `ETIMEDOUT` cases plus `test-isolation` for the format case, which is already fixed on dev. There is no code defect in this branch.

## CI Run

NOT CHECKED: local holistic gate only. The branch carries no CI run for this step, and the brief names only the local gate logs.

## Prior Attempts Reviewed

The gate (`pnpm bkit:gate:changed`, 47 changed files) ran three times. None of the runs changed code that the failures touch.

- Run 1, `build-holistic-gate` attempt 1 (artifact at commit `98da8c424`, `build-holistic-gate-1-1.md`). It failed in the `named` stage with 2 shared-checkout `spawnSync git ETIMEDOUT` cases (`two records on dev…` and `close commit tree excludes foreign files`), and printed `[bkit:gate:changed] failed: named`. The base check (`status.jsonl:177`) printed `failing 3, branch 2, undetermined 1` and `"1 case(s) with no resolvable file"`. That unresolvable case is the leaked format case described below.
- Run 2, `build-holistic-gate-fix` (`build-plan-gaps-remediate-holistic-1-1-gate.log`). The lock hold limit killed it: `reached the LOCAL_STACK_LOCK_HOLD_S limit of 3600s`, exit 124 (`status.jsonl:166-167`). It had already marked 7 shared-checkout cases and `keeps a newer remote feature tip…` as failed (`×`). Three later fix attempts gave up waiting for the lock (`status.jsonl:192,194,196`, `"outcome":"gave-up"`).
- Run 3, `build-holistic-gate` run 2 (`build-holistic-gate-1.log`, `status.jsonl:186`). It failed with 5 `ETIMEDOUT` cases in the `related` stage and printed `[bkit:gate:changed] failed: related`. The engine counted 6 failures because it also counted the leaked format report. The base check (`base-check.json`, `status.jsonl:205`) printed `verdict some, baseRed 1, branch 4, undetermined 1`. The run then stopped (`status.jsonl:207`).
- Why the reruns kept failing: each one was a plain rerun on a loaded machine (2 slots held, other repos queued on the lock, per the `[machine-lock]` line at `build-holistic-gate-1.log:4`). Nothing removed the leaked report, so `undetermined 1` came back each time.

## Prior Knowledge

- gate-changed-test-leaks-outer-report-dir-into-nested-gate: CLOSED failure row on dev (commit `d9257a726`). It says the nested gates in `scripts/gate/bkit-gate-changed.test.mjs` inherited the outer `BKIT_TEST_REPORT_DIR`, "so their expected format failure counted as a real failure of the outer gate". Applied as the root cause and fix of the `format [directly changed]: prettier` case.
- worktrees-integration-remote-feature-tip-remotedeleted-null-under-load: OPEN/TRIAGED failure row (dev `docs/failures.jsonl:359-361`). It records that 'keeps a newer remote feature tip' "failed once after 360 s at load ~30… it passed alone and in a later full-file run (117/117)". Applied as earlier proof that this case is load-sensitive.
- workflow-command-tests-child-spawn-etimedout-under-load: OPEN failure row. It records "child spawnSync ETIMEDOUT when the 1-minute load is 14 to 27". Applied as the same failure class.
- local-pnpm-test-full-parallelism-integration-timeouts-flake: ACTIVE knowledge row. Heavy integration suites time out at full parallelism on a constrained machine. Applied as the load explanation.
- Decision rows `914-holistic4-unrelated-load-flakes`, `1030-holistic-gate-timeouts-under-load-get-one-more-round` and `1225-load-wait-shares-host-budget-exit-81`: earlier holistic load flakes outside a feature were treated as non-blocking, or got one more round. The test verbs now wait for machine load to drop. Applied as the precedent for a rerun, not a code change, for the `ETIMEDOUT` cases.
- Reverted commits: none found that touch the failing files. Web research was not needed, because both causes are internal and proven from the repo.

## Related Issues

- #1328 — Diagnose the unsettled test and tooling failures, keeping their output (OPEN) — https://github.com/cbartens/bkit/issues/1328

## Failures

Six cases came from run 3, the latest one (`build-holistic-gate-1.log:31141-31304`, `base-check.json`).

1. `shared-checkout.integration.test.ts` › `feature-mode push on dev with a record never pushes the foreign commit`. The error is `git merge-base --is-ancestor … origin/dev did not finish within 5 ms (the running test's remaining time)`, caused by `spawnSync git ETIMEDOUT` (`:31143-31171`).
2. to 4. `shared-checkout.integration.test.ts` › `a local dev one remote commit behind origin/dev lands by replay…`, `with the record gone…` and `two records on dev…`. The error is `git branch --show-current did not finish within 1 ms`, through `closeRun` at `shared-checkout.integration.test.ts:225` (`:31174-31267`).
5. `worktrees.integration.test.ts` › `keeps a newer remote feature tip while closing the landed local tip`. The error is `git ls-tree -r --name-only dev -- docs/plans/202610/ did not finish within 1 ms`. It came after the case had run for 507761 ms (`:537`, `:31270-31300`). The same error happens on base (`build-holistic-gate-1.log.base/1.log:157-185`, after 376592 ms).
6. `format [directly changed]: prettier` on `scripts/gate/probe-2Dd8QK/probe-61697-unformatted.md`. It exists only in `build-holistic-gate-1.log.reports/format-62498.xml` (`tests="1" failures="1"`). The outer gate's own format stage passed: `build-holistic-gate-1.log:64481-64483` printed `All matched files use Prettier code style!`, and its report `format-50125.xml` lists 46 files with `failures="0"`.

How they relate: cases 1 to 5 are the same failure class. A git-heavy integration test used up its own time limit, and the next git call got the 1 to 5 ms the test had left. Case 6 has a different cause, and the gate's exit code does not include it (`failed: related` only).

## Root Cause

**A. The five git `ETIMEDOUT` cases: machine load only.**
- Proximate cause: `vitest.child-deadline.ts:30-64` gives each synchronous child call the time the running test has left. If that time runs out, the call fails with `spawnSync … ETIMEDOUT`. Each failing case had already spent almost its whole budget: 60068 to 102135 ms per shared-checkout case, and 507761 ms for the worktrees case. The worktrees case's budget is `localLimit(60_000)` (`worktrees.integration.test.ts:353`), scaled by `vitest.timeout-budget.ts:37-38`. So the last git call got 1 to 5 ms.
- Proof it is only load:
  1. In the same gate run, the `named` stage ran the same two files on the same branch code a few minutes later, and every case passed: `shared-checkout.integration.test.ts (10 tests) 362326ms` (`:31321`) and `worktrees.integration.test.ts (117 tests) 645039ms` (`:31586`). The worktrees case passed in 320612 ms (`:31588`).
  2. The worktrees case fails on base `078cab0f` with the same error, stack and git arguments (`.base/1.log:157-185`).
  3. On base, the shared-checkout file passed when it ran alone (`.base/0.log`: 10 passed in 266101 ms). On the branch it ran next to 126 other files (`Affected 127 of 278 test files`, `:31306`).
  4. Every failing stack frame is in code this branch does not change: `lib.ts:1055` `runGit`, `branches.ts:1106,1334-1338`, `workflows.ts:1812-1813,2122,2489,3648`. The branch-only diff (`git diff dev...HEAD`) touches `checks/before/{files,index}.ts`, `install/{manifest,write}.ts`, `install/modules/cursor.ts`, docs, skills and `dist/` only. `vitest related` picked the two files only because the files pull the changed modules in indirectly, through `../registry` (`shared-checkout.integration.test.ts:16`).
- Weak point in the design: these tests make hundreds of real git subprocess calls inside one fixed per-test budget. Under a 1-minute load of 20 to 36 they come close to the limit even when they pass (the worktrees case took 320 to 550 s).
- Contributing factor: the machine was shared, with 2 test slots held and another repository's run queued (`build-holistic-gate-1.log:4`).

**B. The `format [directly changed]: prettier` case: test isolation, a leaked JUnit report.**
- Proximate cause: in this branch's copy of `scripts/gate/bkit-gate-changed.test.mjs:50-60`, the `gate()` helper starts a nested `bkit-gate-changed.mjs` with `{ ...process.env, ...env }`. It therefore passes on the outer gate's `BKIT_TEST_REPORT_DIR`. The engine sets that variable at `.bkit/core/engine/commands/workflow/tests.ts:3387`. The test `format still fails a changed regular file prettier would rewrite` (`:73-80`) writes `probe-${process.pid}-unformatted.md` with deliberately bad formatting. It writes it into a scratch folder made by `scratch()` (`:44-46`): `mkdtempSync(join(root, "scripts", "gate", "probe-"))`, which is in the real worktree tree on purpose, because prettier skips git-ignored paths (`:40-41`). The test expects the nested gate to fail. The nested gate writes `format-<pid>.xml` with `failures="1"` into the outer report folder (`bkit-gate-changed.mjs:521-523`). Then `junit.ts:403-410` counts every `*.xml` in that folder as part of the outer gate's result.
- It is not a file left in the tree. `t.after` deletes the probe folder (`:46`). The outer format stage checks only the outer gate's own file list, which has no probe path (`format-50125.xml`), and that stage passed. Only the report leaked.
- Other sibling tests in that file leak passing reports the same way: `format-63718.xml`/`node-63718.xml` (`probe-61697-limit.test.mjs`), `format-26062/26170.xml` (`probe-<hex>.md`), `format-26282.xml` (`probe-61697-uncovered.md`), and `format-64706/95457.xml` (the ceiling test's workflow and prompt files).
- Why this branch runs it: the `named` stage selects any test file whose text contains a changed path or basename (`bkit-gate-changed.mjs:497-513`). The branch changes `.bkit/prompts.md`, and the test file contains `prompts.md` (`:110,113,145,148`). So `scripts/gate/bkit-gate-changed.test.mjs` is in the `named: node --test` list (`build-holistic-gate-1.log:64140`).
- It is deterministic, not load-related. It happened in run 1 (`undetermined 1`, `status.jsonl:177`) and in run 3 (`base-check.json`). A rerun on the current branch tip hits it again every time.
- It is already fixed on dev: commit `d9257a726` changes `gate()` to `const { BKIT_TEST_REPORT_DIR: _outerReportDir, ...inherited } = process.env; const mergedEnv = { ...inherited, ...env };`. The branch's merge base `078cab0f` is older than that commit.

## Rot Signals

tests — `worktrees.integration.test.ts` › `keeps a newer remote feature tip while closing the landed local tip` takes 320612 to 550809 ms even when it passes, against a `localLimit(60_000)` base budget (`:353`). The shared-checkout cases take 30 to 166 s each. At a load of about 20 to 36 these tests run out of their own budget, both on base and on the branch.

## Recommended Remediation

1. Bring dev into `feat/1289-cursor-ignores-bkit` through the workflow's normal resume rebase or merge onto dev, so that the branch picks up `d9257a726`. Do not hand-copy the hunk: dev already owns the fix, and a copy would only conflict later (Decision order step 2: the existing fix on dev stands). Afterwards, `scripts/gate/bkit-gate-changed.test.mjs:50-52` must read `const { BKIT_TEST_REPORT_DIR: _outerReportDir, ...inherited } = process.env;` / `const mergedEnv = { ...inherited, ...env };`. That file is not a sensitive file.
2. Make no code change for the five `ETIMEDOUT` cases. Rerun the holistic gate (`bkit tests run`, `build-holistic-gate`) after the merge, at a moment of lower load. The test verb's load wait (exit 81 when the load stays high) is the intended guard. Do not lengthen test budgets or edit `vitest.child-deadline.ts` in this feature: both are outside its scope.
3. What the rerun must prove:
   - The `{log}.reports/` folder contains no `format-*.xml` or `node-*.xml` that names a `scripts/gate/probe-*` path. Only the outer gate's own reports, with a single PID per stage, may be present.
   - The base check shows `undetermined 0`.
   - The gate passes. If any of the five cases fails again, it must be with `spawnSync git ETIMEDOUT` from the same unchanged frames (`lib.ts:1055` through `branches.ts` / `workflows.ts`). The same case must pass in that run's `named` stage or on base. Any other error, or a failure inside a changed file (`checks/before/*`, `install/{manifest,write}.ts`, `install/modules/cursor.ts`), means this load-only diagnosis is wrong.

## Out-of-Scope Recommendations

- `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts:347-353`: this case is slow enough (5 to 9 min) to time out under load on any branch. It should be split or sped up, under the existing OPEN row `worktrees-integration-remote-feature-tip-remotedeleted-null-under-load`.
- `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts`: its per-case run time (30 to 166 s) under load matches the OPEN row `workflow-command-tests-child-spawn-etimedout-under-load`. Its 4 to 7 `ETIMEDOUT` failures across runs 1 to 3 should be recorded as flaky-test rows. This step's output is limited to this file, so the caller should append them with `bkit ledgers append`.
- `.bkit/core/engine/commands/workflow/junit.ts:403-410`: it counts every `*.xml` under the report folder, with no check that the report came from this gate's own processes. That guard against leaked nested reports would be separate work.

## Blast Radius

Localised. The fix is a merge of an existing dev commit that changes one test helper. `gate()` in `scripts/gate/bkit-gate-changed.test.mjs` is used only inside that file, and the tests that pass their own `BKIT_TEST_REPORT_DIR` (`:333-410`) still set it through the `env` argument. The merge also brings in the other dev-side changes, which the post-merge holistic gate covers.

## Suggested Tests

- After the merge, run `scripts/gate/bkit-gate-changed.test.mjs` under an outer `BKIT_TEST_REPORT_DIR=<scratch>` and check that no `format-*`/`node-*` XML appears in `<scratch>`. This is the regression check for the leak. It belongs on dev, if dev's `d9257a726` does not already cover it.
- No new test is needed for the `ETIMEDOUT` cases in this feature.

## Verification Commands

- `git -C /Users/christian/Documents/GitHub/bkit/.worktrees/1289-cursor-ignores-bkit merge-base --is-ancestor d9257a726 HEAD && echo fix-present`
- `sed -n '50,53p' /Users/christian/Documents/GitHub/bkit/.worktrees/1289-cursor-ignores-bkit/scripts/gate/bkit-gate-changed.test.mjs`
- Rerun the holistic gate through the workflow (`bkit tests run`, step `build-holistic-gate`).
- `command grep -l 'probe-' /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1289-cursor-ignores-bkit/build-holistic-gate-1.log.reports/*.xml` must print nothing.
- `command grep -n -a -E '^ FAIL |Serialized Error|failed: ' /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1289-cursor-ignores-bkit/build-holistic-gate-1.log`
- `cat /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1289-cursor-ignores-bkit/base-check.json` must show `"undetermined": 0`.

## Hypotheses

### Hypothesis 1: The five git ETIMEDOUT cases come from machine load alone, and nothing this branch changed is involved

#### Reason

All five failures are `spawnSync git ETIMEDOUT` in long-running git integration tests. The machine load was about 20 to 36. One case also fails on base.

#### Act

Read the failure blocks in `build-holistic-gate-1.log:31141-31304`, and compared them with the same files in the `named` pass of the same run (`:31321`, `:31586`) and with the base logs `.base/0.log` and `.base/1.log`. Read `vitest.child-deadline.ts:30-64`. Compared the stack frames with `git diff dev...HEAD --stat`.

#### Observe

- `Error: git branch --show-current did not finish within 1 ms (the running test's remaining time)`
- ` ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 362326ms` (the named pass of the same run)
- `     ✓ keeps a newer remote feature tip while closing the landed local tip 320612ms` (the named pass of the same run)
- The base run: `     × keeps a newer remote feature tip while closing the landed local tip 376592ms` with `Serialized Error: { errno: -60, code: 'ETIMEDOUT', syscall: 'spawnSync git', path: 'git', spawnargs: [ 'ls-tree', '-r', '--name-only', 'dev', '--', 'docs/plans/202610/' ] }`
- The branch-only diff touches `checks/before/*`, `install/manifest.ts`, `install/write.ts`, `install/modules/cursor.ts`, docs, skills and `dist/`. No failing frame (`lib.ts:1055`, `branches.ts`, `workflows.ts`) is in it.

#### Result

CONFIRMED — the same code passes in the same run when the load differs, the base fails the same way, and no failing frame is in changed code.

### Hypothesis 2: A test left the probe-61697-unformatted.md file in the tree, and the outer gate's format stage scanned it

#### Reason

The manager's first reading: the case names `scripts/gate/probe-2Dd8QK/probe-61697-unformatted.md`.

#### Act

Read the outer format stage output (`build-holistic-gate-1.log:64481-64483`) and every report XML under `build-holistic-gate-1.log.reports/`. Read `scripts/gate/bkit-gate-changed.test.mjs:36-110`.

#### Observe

- `[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/skills/node/SKILL.md …` / `All matched files use Prettier code style!`
- `format-50125.xml`: `<testsuite name="format" tests="46" failures="0">`, with no probe path
- `format-62498.xml`: `<testcase classname="format" file="scripts/gate/probe-2Dd8QK/probe-61697-unformatted.md" name="format [directly changed]: prettier">`
- `t.after(() => rmSync(dir, { recursive: true, force: true }));` (`:46`)

#### Result

REFUTED — the probe file is deleted after its test, and the outer format stage passed on its own file list. The failing case is a report that a different process (PID 62498) wrote.

### Hypothesis 3: A nested gate inside bkit-gate-changed.test.mjs inherits the outer BKIT_TEST_REPORT_DIR and writes its expected format failure into the outer report folder

#### Reason

The reports folder holds `format-*.xml` files from many PIDs other than the outer gate's 50125, and their file paths are probe paths.

#### Act

Read `gate()` at `scripts/gate/bkit-gate-changed.test.mjs:50-60`, `bkit-gate-changed.mjs:521-523`, `tests.ts:3387` and `junit.ts:403-410`. Ran `git diff HEAD...dev -- scripts/gate/bkit-gate-changed.test.mjs` and `git show d9257a726`.

#### Observe

- The branch: `  const mergedEnv = { ...process.env, ...env };`
- dev: `+  const { BKIT_TEST_REPORT_DIR: _outerReportDir, ...inherited } = process.env;` / `+  const mergedEnv = { ...inherited, ...env };`
- The `d9257a726` body: `It also fixes a gate test that leaked the outer gate's report folder into a nested gate (scripts/gate/bkit-gate-changed.test.mjs).`
- The failure row on dev: `"key":"gate-changed-test-leaks-outer-report-dir-into-nested-gate"` … `"status":"CLOSED"`
- `git merge-base HEAD dev` = `078cab0f80c1830c6bf9a586f0595e30eeece7f6` (older than `d9257a726`)

#### Result

CONFIRMED — the case is deterministic whenever the `named` stage selects this test file (it does here, through `prompts.md`). dev fixes it, and the branch does not have that commit yet.

### Hypothesis 4: The candidate fix repeats an earlier attempt without new evidence

#### Reason

Required check for a gate that has already been retried (step 5 and step 14).

#### Act

Read `status.jsonl:160-207` and the three gate runs.

#### Observe

- `"answer":"Try again — recommended; applied without asking (LOCAL)"` (`:180`) was followed by run 3, which failed the same way. No attempt merged dev, and no attempt touched the leaked report.

#### Result

REFUTED — merging dev is new. The earlier attempts were plain reruns. The new evidence is the leaked `format-62498.xml` and commit `d9257a726` on dev.

## Addendum — 2026-12-25, `check.integration.test.ts` alone

- **Why:** holistic gate attempt 2 (`build-holistic-gate-2.log`) stopped at the tests-lock hold limit with no verdict. Its related stage listed one failure outside the git `ETIMEDOUT` pattern: `.bkit/core/engine/commands/install/check.integration.test.ts` › "bkit check — antigravity detected from any plugin file › deleted plugin.json + neutered guardrails command + deleted guardrails hook → check exits 1 naming each", which failed with `Test timed out in 1080000ms` at a peak 1-minute load of about 82.
- **Run:** `bash scripts/ci/bkit-machine-lock.sh run --lock tests -- pnpm exec vitest run .bkit/core/engine/commands/install/check.integration.test.ts` on branch HEAD `567fc612c`. The first entry exited 75 because another build held the tests lock, and it was re-entered within 120 s.
- **Result:** PASS. 1 file, 43 of 43 tests passed, duration 107.43 s, 1-minute load 21.92 at the start and 21.15 at the end.
- **Reading:** the 18-minute timeout was load, not this branch's `detectCursorHooksUnknownEvent` change. Under normal load the whole file, including that case, passes in under 2 minutes.
