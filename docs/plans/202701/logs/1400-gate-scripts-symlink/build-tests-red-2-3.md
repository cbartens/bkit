Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 3

Plan: `docs/plans/202701/1400-gate-scripts-symlink-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `scripts/gate/bkit-gate-changed.test.mjs` "both gates leave a file out only when every project passed it" | red | failure: template gate without a report folder: [bkit:gate:changed] related: vitest related --run --passWithNoTests --reporter=default --reporter=json --outputFile.json=/tmp/bkit-related-UyOTGT/related.json subject.js [bkit:gate:changed] format: prettier --check --ignore-unknown subject.js [bkit:gate:changed] every stage passed + actual - expected + [ + '--reporter=default', + '--reporter=json', + '--outputFile.json=/tmp/bkit-related-UyOTGT/related.json' + ] - [] |
| 7 | `scripts/gate/bkit-gate-changed.test.mjs` "the template gate leaves out only what a passing related run reported" | red | failure: template gate without a report folder: [bkit:gate:changed] related: vitest related --run --passWithNoTests --reporter=default --reporter=json --outputFile.json=/tmp/bkit-related-9NTmlz/related.json subject.js [bkit:gate:changed] format: prettier --check --ignore-unknown subject.js [bkit:gate:changed] every stage passed + actual - expected + [ + '--reporter=default', + '--reporter=json', + '--outputFile.json=/tmp/bkit-related-9NTmlz/related.json' + ] - [] |
| 7 | `scripts/gate/bkit-gate-changed.test.mjs` "both gates leave a file out only when every project passed it" | red | failure: template gate without a report folder: [bkit:gate:changed] related: vitest related --run --passWithNoTests --reporter=default --reporter=json --outputFile.json=/tmp/bkit-related-UyOTGT/related.json subject.js [bkit:gate:changed] format: prettier --check --ignore-unknown subject.js [bkit:gate:changed] every stage passed + actual - expected + [ + '--reporter=default', + '--reporter=json', + '--outputFile.json=/tmp/bkit-related-UyOTGT/related.json' + ] - [] |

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

✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (43.35858ms)
✔ changed gate executes selected checks and propagates failures (999.059543ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (208.756501ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (37.744412ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (44.200811ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (132.77337ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (90.350078ms)
✔ format skips a changed symlink instead of failing on it (1008.055348ms)
✔ format still fails a changed regular file prettier would rewrite (1160.033207ms)
✔ passes the limit args to the node --test stage (1365.695736ms)
✔ a changed workflow or prompt file runs the text ceiling test (91518.971793ms)
✔ a changed or deleted rules master runs the text ceiling test (44.140704ms)
✔ a deleted tracked prompt file runs the text ceiling test (24.87061ms)
✔ a missing ceiling test file fails the named stage when a text path changed (17.876939ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (45.496675ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (28.136832ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (28.510913ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1392.391469ms)
✔ prose stage passes on a clean changed covered .md file (1410.273519ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1271.925776ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1307.215768ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (4410.031458ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2397.990154ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (2436.41168ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (10.768867ms)
✔ every failing stage writes a JUnit case (1682.313932ms)
✔ the template gate writes a JUnit case for a failing stage without a report (519.687426ms)
✔ both gates stay green with a folder named like a report in the report folder (263.90596ms)
✔ the gate ends with an error when git's list of tracked files is cut (271.413845ms)
✔ the gate ends with an error when git's list of deleted ceiling files is cut (256.159254ms)
✔ the gate fails its named stage when git grep's list of tests is cut (330.200831ms)
✔ the template gate fails its named stage when git grep's list of tests is cut (365.857534ms)
✔ a test reported by related is left out of named (903.844281ms)
✔ the gate leaves out only what a passing related run reported (2745.593837ms)
✖ the template gate leaves out only what a passing related run reported (1180.985485ms)
✔ the template gate keeps the reporters the project configures (1185.240005ms)
✔ both gates run a file again that one of its projects has not run (2946.764266ms)
✖ both gates leave a file out only when every project passed it (3923.392072ms)
ℹ tests 38
ℹ suites 0
ℹ pass 36
ℹ fail 2
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 128230.944275

✖ failing tests:

test at scripts/gate/bkit-gate-changed.test.mjs:1301:1
✖ the template gate leaves out only what a passing related run reported (1180.985485ms)
  AssertionError [ERR_ASSERTION]: template gate without a report folder: 
  [bkit:gate:changed] related: vitest related --run --passWithNoTests --reporter=default --reporter=json --outputFile.json=/tmp/bkit-related-9NTmlz/related.json subject.js
  
  [bkit:gate:changed] format: prettier --check --ignore-unknown subject.js
  
  [bkit:gate:changed] every stage passed
  
  + actual - expected
  
  + [
  +   '--reporter=default',
  +   '--reporter=json',
  +   '--outputFile.json=/tmp/bkit-related-9NTmlz/related.json'
  + ]
  - []
  
      at assertRunsEveryFileWithoutReportFolder (file:///home/user/bkit/scripts/gate/bkit-gate-changed.test.mjs:1265:10)
      at TestContext.<anonymous> (file:///home/user/bkit/scripts/gate/bkit-gate-changed.test.mjs:1311:3)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: [ '--reporter=default', '--reporter=json', '--outputFile.json=/tmp/bkit-related-9NTmlz/related.json' ],
    expected: [],
    operator: 'deepStrictEqual',
    diff: 'simple'
  }

test at scripts/gate/bkit-gate-changed.test.mjs:1428:1
✖ both gates leave a file out only when every project passed it (3923.392072ms)
  AssertionError [ERR_ASSERTION]: template gate without a report folder: 
  [bkit:gate:changed] related: vitest related --run --passWithNoTests --reporter=default --reporter=json --outputFile.json=/tmp/bkit-related-UyOTGT/related.json subject.js
  
  [bkit:gate:changed] format: prettier --check --ignore-unknown subject.js
  
  [bkit:gate:changed] every stage passed
  
  + actual - expected
  
  + [
  +   '--reporter=default',
  +   '--reporter=json',
  +   '--outputFile.json=/tmp/bkit-related-UyOTGT/related.json'
  + ]
  - []
  
      at assertRunsEveryFileWithoutReportFolder (file:///home/user/bkit/scripts/gate/bkit-gate-changed.test.mjs:1265:10)
      at TestContext.<anonymous> (file:///home/user/bkit/scripts/gate/bkit-gate-changed.test.mjs:1474:33)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: [ '--reporter=default', '--reporter=json', '--outputFile.json=/tmp/bkit-related-UyOTGT/related.json' ],
    expected: [],
    operator: 'deepStrictEqual',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```
