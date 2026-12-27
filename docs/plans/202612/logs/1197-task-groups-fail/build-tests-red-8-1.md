Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 8, attempt 1

Plan: `docs/plans/202612/1197-task-groups-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 22 | `tests/shell/bkit-graphify-refresh.bats` "refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched" | red | failure |
| 23 | `scripts/gate/bkit-gate-changed.test.mjs` "planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md" | red | failure: .bkit/workflows.md: expected bkitCheck=true false !== true |
| 24 | `scripts/gate/bkit-gate-changed.test.mjs` "planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs" | red | failure: scripts/harvest/bkit-harvest.mjs: expected graphCheck=true false !== true |

## Gaps

None.

## Lint output — `tests/shell/bkit-graphify-refresh.bats`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern tests/shell/bkit-graphify-refresh.bats

Finished in 4ms on 0 files with 5 rules using 10 threads.
```

## Runner output — `tests/shell/bkit-graphify-refresh.bats`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs tests/shell/bkit-graphify-refresh.bats

1..8
ok 1 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 271 ms
ok 2 worktree refresh preserves staged defaults and writes only graph documents # in 417 ms
ok 3 refresh builds the register from the staged files, not HEAD or unstaged edits # in 237 ms
ok 4 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 242 ms
ok 5 refresh drops a file deleted in the index from the build # in 189 ms
ok 6 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 252 ms
ok 7 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 150 ms
not ok 8 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 369 ms
# (in test file tests/shell/bkit-graphify-refresh.bats, line 175)
#   `[ "$rc" -eq 1 ]' failed
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `scripts/gate/bkit-gate-changed.test.mjs`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern scripts/gate/bkit-gate-changed.test.mjs

Found 0 warnings and 0 errors.
Finished in 59ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `scripts/gate/bkit-gate-changed.test.mjs`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/gate/bkit-gate-changed.test.mjs

✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (66.882208ms)
✔ changed gate executes selected checks and propagates failures (865.8955ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (203.104583ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (55.005208ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (41.949542ms)
✖ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (13.858958ms)
✖ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (7.350167ms)
✔ format skips a changed symlink instead of failing on it (492.379625ms)
✔ format still fails a changed regular file prettier would rewrite (678.04025ms)
✔ passes the limit args to the node --test stage (970.593334ms)
✔ a changed workflow or prompt file runs the text ceiling test (86686.532833ms)
✔ a changed or deleted rules master runs the text ceiling test (66.187792ms)
✔ a deleted tracked prompt file runs the text ceiling test (48.669666ms)
✔ a missing ceiling test file fails the named stage when a text path changed (39.83325ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (46.548208ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (59.169833ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (31.999916ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (963.167042ms)
✔ prose stage passes on a clean changed covered .md file (1020.565834ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (698.209584ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (817.742209ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (3044.888291ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1516.616458ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (2079.431833ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (11.292ms)
ℹ tests 25
ℹ suites 0
ℹ pass 23
ℹ fail 2
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 100634.816791

✖ failing tests:

test at scripts/gate/bkit-gate-changed.test.mjs:210:1
✖ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (13.858958ms)
  AssertionError [ERR_ASSERTION]: .bkit/workflows.md: expected bkitCheck=true
  
  false !== true
  
      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail/scripts/gate/bkit-gate-changed.test.mjs:221:12)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: false,
    expected: true,
    operator: 'strictEqual',
    diff: 'simple'
  }

test at scripts/gate/bkit-gate-changed.test.mjs:236:1
✖ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (7.350167ms)
  AssertionError [ERR_ASSERTION]: scripts/harvest/bkit-harvest.mjs: expected graphCheck=true
  
  false !== true
  
      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail/scripts/gate/bkit-gate-changed.test.mjs:245:12)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: false,
    expected: true,
    operator: 'strictEqual',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```
