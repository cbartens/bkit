Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 3

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202701/1400-gate-scripts-symlink-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 5 | `scripts/gate/bkit-gate-changed.test.mjs` "the template gate keeps the reporters the project configures" | missing | "the template gate keeps the reporters the project configures" did not run; the report holds "planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files", "changed gate executes selected checks and propagates failures", "changed gate skips missing Graphify and avoids unrelated stages", "planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it", "planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md", … |
| 6 | `scripts/gate/bkit-gate-changed.test.mjs` "both gates run a file again that one of its projects has not run" | missing | "both gates run a file again that one of its projects has not run" did not run; the report holds "planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files", "changed gate executes selected checks and propagates failures", "changed gate skips missing Graphify and avoids unrelated stages", "planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it", "planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md", … |
| 6 | `scripts/gate/bkit-gate-changed.test.mjs` "both gates leave a file out only when every project passed it" | missing | "both gates leave a file out only when every project passed it" did not run; the report holds "planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files", "changed gate executes selected checks and propagates failures", "changed gate skips missing Graphify and avoids unrelated stages", "planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it", "planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md", … |

## Gaps

- TASK 5 `scripts/gate/bkit-gate-changed.test.mjs` "the template gate keeps the reporters the project configures" `missing` — "the template gate keeps the reporters the project configures" did not run; the report holds "planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files", "changed gate executes selected checks and propagates failures", "changed gate skips missing Graphify and avoids unrelated stages", "planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it", "planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md", …
- TASK 6 `scripts/gate/bkit-gate-changed.test.mjs` "both gates run a file again that one of its projects has not run" `missing` — "both gates run a file again that one of its projects has not run" did not run; the report holds "planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files", "changed gate executes selected checks and propagates failures", "changed gate skips missing Graphify and avoids unrelated stages", "planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it", "planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md", …
- TASK 6 `scripts/gate/bkit-gate-changed.test.mjs` "both gates leave a file out only when every project passed it" `missing` — "both gates leave a file out only when every project passed it" did not run; the report holds "planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files", "changed gate executes selected checks and propagates failures", "changed gate skips missing Graphify and avoids unrelated stages", "planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it", "planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md", …

## Lint output — `scripts/gate/bkit-gate-changed.test.mjs`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern scripts/gate/bkit-gate-changed.test.mjs

```

## Runner output — `scripts/gate/bkit-gate-changed.test.mjs`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/gate/bkit-gate-changed.test.mjs

✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (43.35561ms)
✔ changed gate executes selected checks and propagates failures (900.444989ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (217.937334ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (45.156446ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (44.549544ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (134.0289ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (80.858905ms)
✔ format skips a changed symlink instead of failing on it (1118.779219ms)
✔ format still fails a changed regular file prettier would rewrite (1209.40735ms)
✔ passes the limit args to the node --test stage (1313.941567ms)
✔ a changed workflow or prompt file runs the text ceiling test (93004.516848ms)
✔ a changed or deleted rules master runs the text ceiling test (44.069286ms)
✔ a deleted tracked prompt file runs the text ceiling test (23.002713ms)
✔ a missing ceiling test file fails the named stage when a text path changed (18.218447ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (43.152664ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (28.017936ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (25.342691ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1376.286936ms)
✔ prose stage passes on a clean changed covered .md file (1448.38418ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1211.294838ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1354.381956ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (4220.57485ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2437.736154ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (2397.846849ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (8.292542ms)
✔ every failing stage writes a JUnit case (1684.723554ms)
✔ the template gate writes a JUnit case for a failing stage without a report (516.44635ms)
✔ both gates stay green with a folder named like a report in the report folder (264.810503ms)
✔ the gate ends with an error when git's list of tracked files is cut (267.882043ms)
✔ the gate ends with an error when git's list of deleted ceiling files is cut (267.6633ms)
✔ the gate fails its named stage when git grep's list of tests is cut (323.233074ms)
✔ the template gate fails its named stage when git grep's list of tests is cut (226.294142ms)
✔ a test reported by related is left out of named (647.457806ms)
✔ the gate leaves out only what a passing related run reported (2571.189615ms)
✔ the template gate leaves out only what a passing related run reported (902.451176ms)
✖ scripts/gate/bkit-gate-changed.test.mjs (122026.418654ms)
ℹ tests 36
ℹ suites 0
ℹ pass 35
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 122034.974142

✖ failing tests:

test at scripts/gate/bkit-gate-changed.test.mjs:1:1
✖ scripts/gate/bkit-gate-changed.test.mjs (122026.418654ms)
  'test failed'
 ELIFECYCLE  Command failed with exit code 1.
```
