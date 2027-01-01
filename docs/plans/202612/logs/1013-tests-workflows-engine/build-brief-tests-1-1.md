# Brief: group 1 — Derive test-step verdicts from `test-run` rows and judge progress by prior-round failing test sets (tests)

Plan: Tests in workflows: engine reads the verdict and routes the round Implementation Plan

## Why and what

### Narrative

After each test round, in build and in debug, `bkit steps finish` reads the verdict, scope and failures from the recorded `test-run` row instead of taking them from the workflow. A fix round that makes an earlier failing test pass counts as progress, even when it exposes new failures.

### Success Criteria

- For the build's and debug's test steps (`build-group-gate`, `build-holistic-gate`, `build-run-tests`, and `debug-run-tests`), `bkit steps finish` reads verdict, scope, and failures from the `test-run` row of the same step and attempt, refuses when the row is missing, and rejects `--verdict`; the `--verdict` flag on test steps and `bkit-build.md`'s "Decide `TEST_VERDICT`" lines are gone.
- Progress compares the sets of failing test names against the previous comparable round (not round 1): when at least one test that failed in the previous round now passes ("A fixed, B exposed") and source code changed, the round counts as progress (`closing`), while the existing cap on rounds still ends a loop that goes in circles.
- `bkit-build.md` and `bkit-debug.md` are shorter than before the change, and `.bkit/core/.bkit/workflows.md` is updated in the same change.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Blocking newly skipped, deleted, or silenced tests during workflow test steps | `Exempt` — explicitly declared out of scope in `#1013` § Constraints and non-goals because the owner ordered clean engine verdict reading and round routing ahead of test-quality hardening; no `Success Criteria` or `Derived Test Matrix` row depends on it | Follow-up test-hardening cycle; deferral `1013-test-quality-hardening-post-1013` |

## Where it fits

- Group 1: Derive test-step verdicts from `test-run` rows and judge progress by prior-round failing test sets — this group
  - TASK 1: Derive `verdict`, `scope`, and `failures` from active-run `test-run` rows in `bkit steps finish` across build and debug test steps, refusing missing rows and removing `--verdict` on test steps — open
  - TASK 2: Switch `loopProgress` in `counters.ts` to previous-round failing-test set comparison — open
  - TASK 3: Update `bkit-build.md` and `bkit-debug.md` to use engine-derived test verdicts, sync `.bkit/instructions.md` and `scripts/gate/bkit-text-ceiling.json`, and update workflow and integration tests — open
  - TASK 4: Update `.bkit/core/.bkit/workflows.md` and `docs/testing.md`, regenerate `.bkit/core/.bkit/cli.md`, `docs/capabilities.md`, `DETAILS.md`, compiled `dist/`, render snapshots, and host mirrors, and verify drift-free install output — no tests to write (code step still open)

### Skills to read

- `.agents/skills/vitest/SKILL.md`
  - `.agents/skills/vitest/references/core-config.md`
  - `.agents/skills/vitest/references/core-cli.md`
  - `.agents/skills/vitest/references/core-test-api.md`
  - `.agents/skills/vitest/references/core-describe.md`
  - `.agents/skills/vitest/references/core-expect.md`
  - `.agents/skills/vitest/references/core-hooks.md`
  - `.agents/skills/vitest/references/features-mocking.md`
  - `.agents/skills/vitest/references/features-snapshots.md`
  - `.agents/skills/vitest/references/features-coverage.md`
  - `.agents/skills/vitest/references/features-context.md`
  - `.agents/skills/vitest/references/features-concurrency.md`
  - `.agents/skills/vitest/references/features-filtering.md`
  - `.agents/skills/vitest/references/features-test-tags.md`
  - `.agents/skills/vitest/references/features-reporters.md`
  - `.agents/skills/vitest/references/features-benchmarking.md`
  - `.agents/skills/vitest/references/advanced-vi.md`
  - `.agents/skills/vitest/references/advanced-environments.md`
  - `.agents/skills/vitest/references/advanced-type-testing.md`
  - `.agents/skills/vitest/references/advanced-projects.md`
- `.agents/skills/node/SKILL.md`
  - `.agents/skills/node/rules/typescript.md`
  - `.agents/skills/node/rules/graceful-shutdown.md`
  - `.agents/skills/node/rules/error-handling.md`
  - `.agents/skills/node/rules/flaky-tests.md`
  - `.agents/skills/node/rules/stuck-processes-and-tests.md`
  - `.agents/skills/node/rules/profiling.md`
  - `.agents/skills/node/rules/performance.md`
  - `.agents/skills/node/rules/streams.md`
  - `.agents/skills/node/rules/caching.md`
  - `.agents/skills/node/rules/async-patterns.md`
  - `.agents/skills/node/rules/modules.md`
  - `.agents/skills/node/rules/testing.md`
  - `.agents/skills/node/rules/node-modules-exploration.md`
  - `.agents/skills/node/rules/logging.md`
  - `.agents/skills/node/rules/environment.md`
- `.agents/skills/typescript-advanced-types/SKILL.md`
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Derive `verdict`, `scope`, and `failures` from active-run `test-run` rows in `bkit steps finish` across build and debug test steps, refusing missing rows and removing `--verdict` on test steps
  - **READ:** `docs/architecture.md`: CLI command dispatch and `status.jsonl` ownership boundaries
  - **READ:** `docs/security.md`: § Input validation for CLI flag refusal
  - **READ:** `.bkit/core/engine/commands/lib.ts`: `parseFlags`, `CommandError`, and `structuredError` define parse-time refusals and the stderr-only generic error contract; leave shared parsing and correction permissions unchanged
  - **READ:** `testsCommand.verbs.run` in `.bkit/core/engine/commands/workflow/tests.ts`: `PASS` / `FAIL` / null verdicts, unknown failure counts, local / CI evidence, 0-changed-file success, and exits `3`, `4`, `5`, and `81`
  - **READ:** `docs/testing.md`: unit test conventions for `steps.test.ts`
  - **READ:** `docs/data-schema.md`: `status.jsonl` checkout record conventions
  - **READ:** `ROW_FIELDS` in `.bkit/core/engine/commands/workflow/steps.ts`: required `attempt` and `scope` row fields on `build-group-gate`, `build-holistic-gate`, `build-run-tests`, and `debug-run-tests`
  - **UPDATE:** `stepsCommand` in `.bkit/core/engine/commands/workflow/steps.ts`: on `build/build-group-gate`, `build/build-holistic-gate`, `build/build-run-tests`, and `debug/debug-run-tests`, reject present `--verdict`, `--scope`, `--field=scope=...`, and `--failures` (including empty values) with generic `CommandError(EXIT.USAGE, ...)`, resolve `evidenceStep` from the requested step and group (`build-group-gate-{group}` for the build group gate, otherwise `step`), reject a mismatched clamp step or attempt and use matching logs only for artifact evidence, require `--group` on `build-group-gate` and a matching active-run `test-run` row for `(workflow, evidenceStep, attempt)` with exactly `PASS` or `FAIL` and non-empty string `scope` regardless of `--allowed` (`EXIT.USAGE` when absent or malformed), populate `verdict`, `extras.scope`, and numeric `failures` (omitting `null` failure counts) before `failuresProblem` and `missingRowFields`, preserve local / CI evidence checks and shared parser behavior, and update `finish` flag help strings
  - **UPDATE:** `workflowRowFields` in `.bkit/core/engine/commands/workflow/steps.test.ts`: recognize engine-derived `scope` on `build-group-gate`, `build-holistic-gate`, `build-run-tests`, and `debug-run-tests` without `--scope` flags on workflow lines, update test-step completion fixtures (`localFinishFixture`, `ciFinishFixture`, 0-changed-file `build-group-gate`, and `build-holistic-gate`), and add unit tests for `test-run` derivation and missing-row / `--verdict` refusals
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: in the existing test `requires local evidence for the Build producer named by its clamp log`, pass `--group=1` for the group gate, and change the `build-group-gate-1-fix` producer from a success case to an exit-`2` refusal that writes no completion row. Signed rule (success criterion 1, `1013-steps-finish-reads-test-run-verdict-scope-failures`): a test step reads the `test-run` row of the same step and attempt, and `build-group-gate-1-fix` is the fix run's step, not the group gate's. The other three producers keep their success and missing-artifact cases
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: in the existing test `refuses (exit 12) an attempt below the highest saved artifact, writing nothing`, seed the active run and the `build-group-gate-3` `test-run` row for attempt 2, and replace "`logs/status.jsonl` does not exist" with "`logs/status.jsonl` is unchanged". Signed rule (the same criterion and decision): a test step without its `test-run` row is refused with exit `2`, so without the seed the test would never reach exit `12`. Exit `12`, the `later` list and the unchanged `HEAD` stay
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: in the three `build-group-gate` finishes, drop `--verdict=PASS` and the scope flag and seed the matching `build-group-gate-{group}` `test-run` row (`PASS`, non-empty `scope`, same attempt). `quoted review coverage or handover headings inside code fences do not block production finish` and `open takeover group finishes verify and gate without clearing unrelated pending full review` still expect success, and `steps finish enforces pending full review when invoked from a checkout subdirectory` still expects the pending-full-review refusal
  - **UPDATE:** `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts`: drop `--verdict` and `--scope` from the `finish` helper in `failedGateWithPassingFix`, whose gate runs already record the `test-run` rows, and keep both tests' expected verdicts, scopes and artifacts. Leave the eight `redGroupGate` tests of `#1316` in this file unchanged: they run `tests run` and `loops next`, never `steps finish`
  - **DONE WHEN:** `bkit steps finish` populates `verdict`, `scope`, and `failures` from the active run's matching `test-run` row on all four test steps (handling `failures: null` and 0-changed-file gate runs cleanly), exits `2` with the matching stderr diagnostic and no completion row, tracker post, or commit when `--group` is missing on `build-group-gate`, the `test-run` row is missing or malformed (including `CONCERNS` or null verdicts regardless of `--allowed`), or `--verdict` / `--scope` / `--field=scope=...` / `--failures` is passed (including empty values), `workflowRowFields()` matches `ROW_FIELDS` without `--scope` in workflow prose, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/review.integration.test.ts .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish derives verdict, scope, and failures from the matching test-run row across build-group-gate, build-holistic-gate, and build-run-tests` fails on `steps finish` requiring `--verdict` or `--scope` or leaving `verdict` null when omitted on build test steps
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish derives verdict, scope, and failures from local and CI test-run rows on debug-run-tests including null failure counts` fails on `steps finish` leaving `verdict` or `scope` unset or misreading `failures: null` on `debug-run-tests` without `--verdict` and `--scope`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses build and debug test steps with exit 2 when no test-run row matches the active run, step, and attempt` fails because a flagless build call with no matching `test-run` row exits `1` with `row would miss scope` and writes no `step-done` row, while the test requires exit `2` for missing evidence with no completion, post, or commit. In the same case seed groups 1 and 2 with opposite verdicts at the same attempt. Request group 2 with group 1’s clamp reference, then with a group 2 reference for an earlier attempt. Require exit `2` and no completion, post, or commit for both. With the correct clamp reference, verify group 2 completes with its own verdict.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses --verdict, --scope, and --failures on build and debug test steps with exit 2` fails on `steps finish` accepting `--verdict` (or manual `--scope` / `--field=scope=...` / `--failures` overrides, including empty values) on `build-run-tests`, `build-group-gate`, `build-holistic-gate`, or `debug-run-tests`; also assert the command-specific stderr diagnostic and absence of completion/post/commit, preserving parser diagnostics for malformed flags
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses missing group and malformed or non-result test-run rows before completing test steps` fails on `steps finish` completing `build-group-gate` without `--group`, accepting a `CONCERNS`, unknown, or null verdict (even with `--allowed`), or accepting missing/empty `scope`; assert exit `2` and no completion row, tracker post, or commit
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `workflowRowFields recognizes engine-derived scope on build and debug test steps without --scope flags` fails on `workflowRowFields` omitting `scope` when a test-step `steps finish` line carries no `--scope=` flag

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Switch `loopProgress` in `counters.ts` to previous-round failing-test set comparison
  - **READ:** `docs/plans/202612/1000-build-one-engine-plan.md`: how `bkit loops next` reads `loopProgress`'s `trend`, `trendLine`, and `recommend`
  - **READ:** `docs/architecture.md`: workflow command and `status.jsonl` query boundaries
  - **READ:** `docs/security.md`: § Input validation and `runGit` argv safety
  - **READ:** `docs/testing.md`: unit test conventions for `counters.test.ts`
  - **READ:** `.bkit/core/engine/commands/workflow/decisions.ts`: `decisions counts --loop` caller expectations on `loopProgress` (`trend`, `trendLine`, `recommend`)
  - **UPDATE:** `loopProgress` in `.bkit/core/engine/commands/workflow/counters.ts`: select the immediately preceding comparable round (`prev`) instead of the first one, compute `codeChanged` with the existing `changed(prev, last)` helper so a plan-only verify or holistic fix still counts (`#1216`), leave `loopTrend` and `loopTier` unchanged, compare active-run `test-run` `failedTests` sets (`closing` when >= 1 prior failure passes with source changes or when an unnamed test-step failure compiles into named test cases; `stuck` on unchanged sets or zero source diff; `worse` when no prior failure passes and new named failures appear; `unknown` with `recommend: null` when the latest `FAIL` names no tests or truncated `failedTests` hide whether a test passed), fall back to `loopTrend([prev, last], codeChanged)` when neither round carries `failedTests`, and update `trendLine` to cite the previous round and to say when the list of failing tests was cut at 100 names. The unnamed-to-named `closing` case narrows `912-unknown-count-is-an-unknown-trend`, which stays for every other round without a count
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: add unit tests for previous-round failing-test set progress ("A fixed, B exposed", multi-round chains, compile-to-tests recovery, test-to-compile breaks, gated rounds, truncated sets, and zero-diff passes), update existing `trendLine` assertions for previous-round wording, and rename `compares the last round with the earliest round of the same scope` to the previous-round rule, with an earlier same-scope round that would give another trend
  - **UPDATE:** `tierFixture` in `.bkit/core/engine/commands/workflow/counters.test.ts`: let `check` write a row without `failedTests`. Signed rule (success criterion 2, `1013-fix-round-progress-is-any-earlier-failure-gone`): a round in which an earlier failing test is gone is progress. The fixture names a new failing test each round (`round-N`) when a test passes no names, so a round meant as `stuck` or `worse` would now read `closing`. Use the nameless row for both compared rounds of the `stuck` and `worse` cases in `counters progress sums build-group-gate failures with loop verify and preserves legacy check/fix including build-failure-remediate`, `counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds`, `counters progress selects normal on round one and raises on stuck or worse in all four eligible loops` (which names `recurring`, then `different`) and Scenario A of `counters progress keeps holistic completedRounds active-run scoped while resetting alreadyRaised after clean PASS`. Rounds without names keep the count comparison, so every expected trend and tier stays. Keep the `round-N` default for the other tests
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: in the existing test `counters progress raises on repeats during closing or unknown after round one`, change the `closing` case of the `tests` and `fix` loops. The same one test fails in both rounds, so under the same signed rule no earlier failure is gone and the round would read `stuck`. Give the first round extra failing names that the second round no longer has, and keep the expected `closing`, `repeatTests` and tier. Leave the `unknown` case unchanged: a round without a count reads `unknown`, also when the same test names fail again
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: in the three-round case of the existing test `loopProgress rejects option-like and NUL-bearing parentSha values without invoking git`, expect `codeChanged` null instead of true. Signed rule (success criterion 2): progress compares with the previous round, not round 1, and that previous round holds the unusable `parentSha`. The `closing` trend and the untouched sentinel file stay
  - **UPDATE:** `docs/decisions.jsonl`: append two rows with `bkit ledgers append`, each reusing its existing `key`. For `912-loop-trend-compares-same-scope-rounds`, set `status: "SUPERSEDED"` and name `1013-fix-round-progress-is-any-earlier-failure-gone` and `1013-loop-progress-compares-previous-round-failed-tests` as its replacements. For `912-unknown-count-is-an-unknown-trend`, keep `status: "ACTIVE"` and add the one exception: a `FAIL` with no test names followed by named failures or a `PASS` after a code change, which reads `closing`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `loopProgress` compares failing test sets against the previous comparable round (`"A fixed, B exposed"` and compile recovery return `closing` on code change), the existing plan-only test (`loopProgress reports trend closing when a plan-only fix reduces verify failures`) still passes, the existing fixer `tier` tests pass with the fixture changes above and their expected tiers unchanged, a latest `FAIL` round with no test names reads `unknown` and never recommends `Stop`, `bkit ledgers query --ledger=decisions --key=912-loop-trend-compares-same-scope-rounds` prints `SUPERSEDED`, the same query for `912-unknown-count-is-an-unknown-trend` prints `ACTIVE` with the exception, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/loops.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress marks A fixed and B exposed as closing when at least one prior failing test now passes and code changed` fails on `loopProgress` returning `worse` or `stuck` when `failures` rises from 1 to 2 after round 1's failing test passes
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress compares against the immediately preceding comparable round rather than round 1` fails on round 3 (`["B"]` after round 1 `["A", "B"]` and round 2 `["B"]`) returning `closing` by comparing against round 1 instead of `stuck` against round 2
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress marks unnamed-to-named compile recovery as closing on code change, and named-to-unnamed failures and truncated sets as unknown` fails on `loopProgress` not returning `closing` when a compile failure turns into 3 named failures, or claiming `closing` on a `failedTestsTruncated` set; it also requires the `trendLine` of the truncated case to say that the list was cut at 100 names and not that a round recorded no count, and pins today's `unknown` and `recommend: null` for a named failure followed by a `FAIL` with no test names
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress marks unchanged failing sets and zero-diff passes as stuck and superset failing sets as worse` fails on `loopProgress` returning `closing` without source changes or misclassifying unchanged vs superset `failedTests`. The zero-diff case goes from `["A"]` to `["B", "C"]` with no source change and expects `stuck`: today it reads `worse`, because the count rose, and it is the case that proves the test red. The unchanged, superset and falling zero-diff cases already pass today
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress keeps the normal fixer when a prior failing test now passes and raises it when none does` fails on `tier: "raised"` after a round that fixes test A and exposes tests B and C, because the count rose from 1 to 2
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress judges gated verify and holistic rounds by the gate's failing tests before the verify-gap count` fails on a red gate that turns green beside more open verify gaps reading `worse` instead of `closing`, or a green gate that turns red with a named test while verify gaps fall reading `closing` instead of `worse`; it also covers fewer verify gaps under an unchanged red gate reading `closing`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Update `bkit-build.md` and `bkit-debug.md` to use engine-derived test verdicts, sync `.bkit/instructions.md` and `scripts/gate/bkit-text-ceiling.json`, and update workflow and integration tests
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Workflows Only
  - **READ:** `docs/testing.md`: unit and integration test rules for `workflow-shape.test.ts` and `debug-ci-evidence.integration.test.ts`
  - **READ:** `testsCommand.verbs.run` in `.bkit/core/engine/commands/workflow/tests.ts`: result exits `0` / `1`, command-error exits `3` / `4` / `5`, and confirmed-lock-wait exit `81`
  - **READ:** `.bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts`: `EXEMPT_COMPUTED` rules for `TEST_VERDICT` and `GATE_VERDICT`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: drop `--verdict={GATE_VERDICT} --scope="{TEST_SCOPE}"` (and unused `GATE_VERDICT` / `TEST_SCOPE` holds on `tests run`) from Steps 8 (`build-group-gate`) and 10 (`build-holistic-gate`), and delete `Hold scope as TEST_SCOPE and failures as TEST_FAILURES.`, `Decide TEST_VERDICT:`, `{FAILURES_FLAG}`, and `--verdict={TEST_VERDICT} {FAILURES_FLAG} --scope="{TEST_SCOPE}"` from Step 12 (`build-run-tests`), preserving exit-only routing so only `tests run` exits `0` or `1` advance to completion, the header handles confirmed lock waits, and command errors enter `Failure Path`
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: drop `--verdict={TEST_VERDICT}`, `{FAILURES_FLAG}`, and `--scope="{TEST_SCOPE}"` from Step 3 sub-step 2's `steps finish` call, delete the `{FAILURES_FLAG}` definition sentence, and leave the rest of the file unchanged
  - **UPDATE:** `.bkit/instructions.md`: remove the `workflow-failures-flag` clause, remove the single-carrier `workflow-test-scope-decide` and `workflow-test-verdict-fail` clauses (moving `bkit-debug`'s lines to `## Local Instructions`), and run `pnpm instructions:sync`
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: Stage the intended counted workflow edits after instruction sync, run `pnpm bkit:text:ceiling lower`, stage the generated `scripts/gate/bkit-text-ceiling.json` together with those edits, and run `pnpm bkit:text:ceiling check`.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: update build Step 12 and debug Step 3 sub-step 2 shape assertions and add tests verifying removal of test-step `--verdict` / `--scope` / `--failures` and of build's `Decide TEST_VERDICT`, and preservation of build's result-versus-command-error exit routing
  - **UPDATE:** `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`: update round helper and add integration tests exercising flagless `steps finish --step=debug-run-tests` on local and CI rounds
  - **DEPENDS ON:** 1
  - **DONE WHEN:** neither `bkit-build.md` nor `bkit-debug.md` passes `--verdict`, `--scope`, or `--failures` on test steps, `bkit-build.md` contains no ``Decide `TEST_VERDICT` ``, build's test blocks finish only after `tests run` exits `0` or `1` (confirmed lock waits retain the header retry; command errors enter `Failure Path`), a one-time `wc -lw` of both files against their copies at the group's start commit (`git show {sha}:{path}`) shows fewer lines and words in `bkit-build.md` and fewer words in `bkit-debug.md` (no permanent test, because the word ceiling guards the total), `pnpm instructions:sync` and `pnpm bkit:text:ceiling check` pass, and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts .bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts .bkit/core/engine/tools/instructions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md and bkit-debug.md omit --verdict, --scope, and --failures on test-step finishes and bkit-build.md omits Decide TEST_VERDICT` fails on any `steps finish` call for `build-group-gate`, `build-holistic-gate`, `build-run-tests`, or `debug-run-tests` passing `--verdict`, `--scope`, or `--failures`, or on `bkit-build.md` keeping `Decide TEST_VERDICT`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build test blocks preserve result and command-error exit routing without deciding a verdict` fails on a workflow-decided `TEST_VERDICT` remaining in `bkit-build.md`, its removal also deleting the route that admits only `tests run` exits `0` / `1` to completion, or changing the header lock-wait retry and command-error `Failure Path` routes
    - `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` `multi-round debug simulation finishes local and CI test rounds without --verdict or --scope` fails on `steps finish --step=debug-run-tests` rejecting local or CI rounds in a real temporary consumer repo

<!-- bkit:task 3 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit steps finish` derives `verdict`, `scope`, and `failures` from the matching active-run `test-run` row across `build-group-gate`, `build-holistic-gate`, and `build-run-tests` (including 0-changed-file gate runs) | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 1 |
| `bkit steps finish` derives `verdict`, `scope`, and `failures` from local and CI `test-run` rows on `debug-run-tests`, omitting `failures` when `round.failures` is `null` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 1 |
| `bkit steps finish` refuses build and debug test steps with exit `2` when no `test-run` row matches the active run, step, and attempt | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 1 |
| `bkit steps finish` refuses `--verdict`, `--scope`, `--field=scope=...`, and `--failures` overrides on build and debug test steps with exit `2`, including empty values; existing parse-time refusals remain intact | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 1 |
| `bkit steps finish` refuses `build-group-gate` without `--group` and refuses malformed or non-result `test-run` rows (`CONCERNS`, unknown or null `verdict`, even with `--allowed`, or missing/empty `scope`) with exit `2`, writing no completion row | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 1 |
| `loopProgress` marks "A fixed, B exposed" rounds as `closing` (`recommend: "try-again"`) when at least one test from the previous round now passes and source code changed, even if total failure count rose | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 2 |
| `loopProgress` compares failing test sets and counts against the immediately preceding comparable round rather than round 1 | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 2 |
| `loopProgress` marks unnamed-`FAIL`-`test-run`-to-named-tests transitions as `closing` when code changed, and named-tests-to-unnamed-`FAIL` rounds and truncated `failedTests` sets with missing prior names as `unknown` (`recommend: null`) | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 2 |
| `loopProgress` marks unchanged failing test sets and zero-source-diff test passes as `stuck`, and strict superset failing test sets as `worse` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 2 |
| `loopProgress` handles gated `verify` and `holistic` rounds across gate `FAIL`-to-`PASS` recovery (`failedTests` omitted on `PASS`) beside open verify gaps, gate `PASS`-to-`FAIL` regression, and verify-gap count drops under an unchanged red gate | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 2 |
| `bkit counters progress` keeps the normal fixer when a prior failing test now passes and no test fails again, and raises it when none passes | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 2 |
| `bkit-build.md` and `bkit-debug.md` omit `--verdict`, `--scope`, and `--failures` on all test-step `steps finish` calls, and `bkit-build.md` omits ``Decide `TEST_VERDICT` `` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| Build test blocks advance to completion only on `tests run` exit `0` or `1`, retain the header's confirmed-lock-wait retry for `81`, and route no-gate, could-not-run, and artifact/output errors to `Failure Path` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| Multi-round `/bkit-debug` simulation finishes local and CI `debug-run-tests` rounds without `--verdict` or `--scope` | Integration | `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` | 3 |
