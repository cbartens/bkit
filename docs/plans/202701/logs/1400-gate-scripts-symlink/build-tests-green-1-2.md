Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202701/1400-gate-scripts-symlink-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` "every template script with a start check runs through a symlinked folder" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` "every bkit-own script with a start check runs through a symlinked folder" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` "a start check that cannot resolve its path does not pass" | red | passed |
| 2 | `scripts/gate/bkit-gate-changed.test.mjs` "a test reported by related is left out of named" | red | passed |
| 2 | `scripts/gate/bkit-gate-changed.test.mjs` "the gate leaves out only what a passing related run reported" | red | passed |
| 2 | `scripts/gate/bkit-gate-changed.test.mjs` "the template gate leaves out only what a passing related run reported" | red | not passed |
| 3 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "slop settings ignore the spike folder" | red | passed |
| 4 | `.bkit/core/engine/install/modules/core.integration.test.ts` "replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, once" | red | passed |

## Gaps

- Task 2 `not-green` — the named test "the template gate leaves out only what a passing related run reported" did not run; the report holds "planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files", "changed gate executes selected checks and propagates failures", "changed gate skips missing Graphify and avoids unrelated stages", "planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it", "planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md", … — Fixable: true — log: TASK 2: `scripts/gate/bkit-gate-changed.test.mjs` `the template gate leaves out only what a passing related run reported` — not-green — Fixable: true

## Runner output — `scripts/gate/bkit-gate-changed.test.mjs`

```
✔ changed gate skips missing Graphify and avoids unrelated stages (214.155297ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (39.523408ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (44.482602ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (131.774856ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (76.533753ms)
✔ format skips a changed symlink instead of failing on it (1063.811345ms)
✔ format still fails a changed regular file prettier would rewrite (1196.355499ms)
✔ passes the limit args to the node --test stage (1397.245003ms)
✔ a changed workflow or prompt file runs the text ceiling test (96151.7128ms)
✔ a changed or deleted rules master runs the text ceiling test (42.14713ms)
✔ a deleted tracked prompt file runs the text ceiling test (32.610164ms)
✔ a missing ceiling test file fails the named stage when a text path changed (20.256966ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (43.327491ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (27.702803ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (25.802073ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1451.687389ms)
✔ prose stage passes on a clean changed covered .md file (1356.231517ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1250.877555ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1372.844655ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (4337.959457ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2598.192802ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (2399.697433ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (9.041999ms)
✔ every failing stage writes a JUnit case (1737.79673ms)
✔ the template gate writes a JUnit case for a failing stage without a report (536.094261ms)
✔ both gates stay green with a folder named like a report in the report folder (264.97467ms)
✔ the gate ends with an error when git's list of tracked files is cut (238.192505ms)
✔ the gate ends with an error when git's list of deleted ceiling files is cut (233.527706ms)
✔ the gate fails its named stage when git grep's list of tests is cut (310.514953ms)
✔ the template gate fails its named stage when git grep's list of tests is cut (210.459434ms)
✔ a test reported by related is left out of named (631.978036ms)
✔ the gate leaves out only what a passing related run reported (2675.035402ms)
ℹ tests 34
ℹ suites 0
ℹ pass 34
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 124211.979522
```
