Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 2

Plan: `docs/plans/202701/1400-gate-scripts-symlink-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 5 | `scripts/gate/bkit-gate-changed.test.mjs` "the template gate keeps the reporters the project configures" | red | failure: [bkit:gate:changed] related: vitest related --run --passWithNoTests --reporter=default --reporter=json --outputFile.json=/tmp/bkit-related-Mb2PUx/related.json thing.js RUN v5.1.2 /home/user/bkit/tmp/gate-changed-git-1rkcz5 ↓ thing.test.ts (1 test \| 1 skipped) Test Files 1 skipped (1) Affected 1 of 1 test files (related to thing.js) Tests 1 skipped (1) Start at 04:43:28 Duration 118ms (import 59%, worker 28%, transform 12%, environment 1%) JSON report written to /tmp/bkit-related-Mb2PUx/related.json [bkit:gate:changed] format: prettier --check --ignore-unknown thing.js Checking formatting... All matched files use Prettier code style! [bkit:gate:changed] every stage passed 0 !== 1 |
| 6 | `scripts/gate/bkit-gate-changed.test.mjs` "both gates run a file again that one of its projects has not run" | red | failure: repo gate: [bkit:gate:changed] related: vitest related --run --passWithNoTests --reporter=default --reporter=json --outputFile.json=/tmp/bkit-related-h7O0D9/related.json impl.a.js RUN v5.1.2 /home/user/bkit/tmp/gate-changed-git-E1jVsg ✓ \|a\| two.test.ts (1 test) 3ms Test Files 1 passed (1) Affected 1 of 2 test files (related to impl.a.js) Tests 1 passed (1) Start at 04:43:29 Duration 104ms (import 54%, worker 21%, tests 16%, transform 8%, environment 1%) JSON report written to /tmp/bkit-related-h7O0D9/related.json [bkit:gate:changed] format: prettier --check --ignore-unknown impl.a.js Checking formatting... All matched files use Prettier code style! [bkit:gate:changed] every stage passed 0 !== 1 |
| 6 | `scripts/gate/bkit-gate-changed.test.mjs` "both gates leave a file out only when every project passed it" | red | failure: repo gate, fewer passed entries than listed: [bkit:gate:changed] related: vitest related --run --passWithNoTests --reporter=default --reporter=json --outputFile.json=/tmp/bkit-related-nqyHyb/related.json subject.js [bkit:gate:changed] format: prettier --check --ignore-unknown subject.js [bkit:gate:changed] every stage passed + actual - expected + [] - [ - [ - 'alpha.test.ts' - ] - ] |

## Gaps

None.

## Lint output — `scripts/gate/bkit-gate-changed.test.mjs`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern scripts/gate/bkit-gate-changed.test.mjs

```

## Runner output — `scripts/gate/bkit-gate-changed.test.mjs`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/gate/bkit-gate-changed.test.mjs

✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (42.115772ms)
✔ changed gate executes selected checks and propagates failures (889.95518ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (207.302605ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (36.080085ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (40.933994ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (126.298779ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (71.588073ms)
✔ format skips a changed symlink instead of failing on it (1066.577632ms)
✔ format still fails a changed regular file prettier would rewrite (1188.201148ms)
✔ passes the limit args to the node --test stage (1303.473445ms)
✔ a changed workflow or prompt file runs the text ceiling test (93267.918992ms)
✔ a changed or deleted rules master runs the text ceiling test (40.90944ms)
✔ a deleted tracked prompt file runs the text ceiling test (20.882195ms)
✔ a missing ceiling test file fails the named stage when a text path changed (17.608298ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (41.360961ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (26.712626ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (26.479908ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1339.639578ms)
✔ prose stage passes on a clean changed covered .md file (1400.220288ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1220.218502ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1404.00755ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (4288.550484ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2574.966295ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (2524.72303ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (9.226956ms)
✔ every failing stage writes a JUnit case (1774.727781ms)
✔ the template gate writes a JUnit case for a failing stage without a report (555.561585ms)
✔ both gates stay green with a folder named like a report in the report folder (254.554213ms)
✔ the gate ends with an error when git's list of tracked files is cut (267.575164ms)
✔ the gate ends with an error when git's list of deleted ceiling files is cut (253.483258ms)
✔ the gate fails its named stage when git grep's list of tests is cut (334.323953ms)
✔ the template gate fails its named stage when git grep's list of tests is cut (250.129677ms)
✔ a test reported by related is left out of named (643.804579ms)
✔ the gate leaves out only what a passing related run reported (2715.148146ms)
✔ the template gate leaves out only what a passing related run reported (916.452603ms)
✖ the template gate keeps the reporters the project configures (582.769022ms)
✖ both gates run a file again that one of its projects has not run (646.78641ms)
✖ both gates leave a file out only when every project passed it (168.968064ms)
ℹ tests 38
ℹ suites 0
ℹ pass 35
ℹ fail 3
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 122746.341586

✖ failing tests:

test at scripts/gate/bkit-gate-changed.test.mjs:1341:1
✖ the template gate keeps the reporters the project configures (582.769022ms)
  AssertionError [ERR_ASSERTION]: 
  [bkit:gate:changed] related: vitest related --run --passWithNoTests --reporter=default --reporter=json --outputFile.json=/tmp/bkit-related-Mb2PUx/related.json thing.js
  
   RUN  v5.1.2 /home/user/bkit/tmp/gate-changed-git-1rkcz5
  
   ↓ thing.test.ts (1 test | 1 skipped)
  
   Test Files  1 skipped (1)
     Affected  1 of 1 test files (related to thing.js)
        Tests  1 skipped (1)
     Start at  04:43:28
     Duration  118ms (import 59%, worker 28%, transform 12%, environment 1%)
  
  JSON report written to /tmp/bkit-related-Mb2PUx/related.json
  
  [bkit:gate:changed] format: prettier --check --ignore-unknown thing.js
  Checking formatting...
  All matched files use Prettier code style!
  
  [bkit:gate:changed] every stage passed
  
  
  0 !== 1
  
      at TestContext.<anonymous> (file:///home/user/bkit/scripts/gate/bkit-gate-changed.test.mjs:1372:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: 0,
    expected: 1,
    operator: 'strictEqual',
    diff: 'simple'
  }

test at scripts/gate/bkit-gate-changed.test.mjs:1377:1
✖ both gates run a file again that one of its projects has not run (646.78641ms)
  AssertionError [ERR_ASSERTION]: repo gate: 
  [bkit:gate:changed] related: vitest related --run --passWithNoTests --reporter=default --reporter=json --outputFile.json=/tmp/bkit-related-h7O0D9/related.json impl.a.js
  
   RUN  v5.1.2 /home/user/bkit/tmp/gate-changed-git-E1jVsg
  
   ✓ |a| two.test.ts (1 test) 3ms
  
   Test Files  1 passed (1)
     Affected  1 of 2 test files (related to impl.a.js)
        Tests  1 passed (1)
     Start at  04:43:29
     Duration  104ms (import 54%, worker 21%, tests 16%, transform 8%, environment 1%)
  
  JSON report written to /tmp/bkit-related-h7O0D9/related.json
  
  [bkit:gate:changed] format: prettier --check --ignore-unknown impl.a.js
  Checking formatting...
  All matched files use Prettier code style!
  
  [bkit:gate:changed] every stage passed
  
  
  0 !== 1
  
      at TestContext.<anonymous> (file:///home/user/bkit/scripts/gate/bkit-gate-changed.test.mjs:1404:12)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: 0,
    expected: 1,
    operator: 'strictEqual',
    diff: 'simple'
  }

test at scripts/gate/bkit-gate-changed.test.mjs:1409:1
✖ both gates leave a file out only when every project passed it (168.968064ms)
  AssertionError [ERR_ASSERTION]: repo gate, fewer passed entries than listed: 
  [bkit:gate:changed] related: vitest related --run --passWithNoTests --reporter=default --reporter=json --outputFile.json=/tmp/bkit-related-nqyHyb/related.json subject.js
  
  [bkit:gate:changed] format: prettier --check --ignore-unknown subject.js
  
  [bkit:gate:changed] every stage passed
  
  + actual - expected
  
  + []
  - [
  -   [
  -     'alpha.test.ts'
  -   ]
  - ]
  
      at check (file:///home/user/bkit/scripts/gate/bkit-gate-changed.test.mjs:1418:14)
      at TestContext.<anonymous> (file:///home/user/bkit/scripts/gate/bkit-gate-changed.test.mjs:1422:5)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: [],
    expected: [ [ 'alpha.test.ts' ] ],
    operator: 'deepStrictEqual',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```
