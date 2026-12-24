Verdict: CONCERNS
Failures: 5
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

- **Task 1:** `parseStatusLines` (`.bkit/core/engine/ledgers/status.ts:979`), the shared parser for 12 callers: `decisions.ts:351`, `:384`; `open-decision.ts:207`, `:786`, `:860`, `:930`, `:1202`; `plans.ts:597`; `review.ts:79`; `runtime.ts:60`; `status.ts:145` (`readStatusRows`, used by `counters.ts`, `ledgers.ts`, `branches.ts`, `workflows.ts`). `isAutomaticStop` (`open-decision.ts:285`), used by `loopAutoStopped` and `foldDecision:352`. `gateRerunPause` (`summary.ts:252`; exact-value matches at `:270` and `:311`), reached through `buildSummary`, whose `rows` arrive unparsed in `summary.test.ts`. `continuedByOwner` (`counters.ts:522`; branches at `:563` and `:611`), used by `grantLoopAllowance:976`. `docs/migrations.md`.
- **Task 2:** `apply` (`decisions.ts:1299-1631`): the `--by=headless` branch (`:1366`), the `--by=rerun` branch (`:1485`) and the usage messages (`:1467`, `:1470`). `applyRecommendations` (`:451`, which writes `by: "headless"` at `:481`). `HeadlessAnswer` (`:442`). `answerRerun` (`:413`), whose callers are `route --rerun` (`:1815`) and `apply` (`:1486`). `record` (`:1115`). `DecisionRecordRow` (`status.ts:954`). `choiceLine` (`summary.ts:505`), used for build, debug, design and ship summaries and for the ship `featureRows` roll-up (`workflows.ts:2808`). Workflow lines `bkit-build.md:113`, `:265` and `:400`, mirrored in the render snapshot `bkit-build.none.txt:87`, `:237` and `:372`, with local entries in `.bkit/instructions.md:11227`. `cli.md`. Callers of the changed CLI: `decisions.test.ts` (77 hits), `workflows.integration.test.ts:735`, `:878` and `:940`, `ship-verdict.integration.test.ts:504` and `:700`, `owner-wait-rows.test.ts` and `counter-prose-audit.test.ts`.
- **Task 3:** `shared/settings.ts` (new lists next to `ASK_POINTS:88`; the defaults at `:252-262` set `build.plan` ask true). `open-decision.ts` (new `whoMayAnswer`, which reads the `Plan:` header and plan meta lines in the format `challenge.ts:165` writes). `SEVERITY` (`summary.ts:150`). `ask-point-authority.test.ts` against the table at `.bkit/core/.bkit/workflows.md:1115-1148`.
- **Task 4:** the `apply` dispatch (`decisions.ts:1445-1476`). `EXIT_OWNER_ONLY`, where 7 is free (`decisions.ts:106`, `:192`; `lib.ts:61-62`). `managedRunFor`, next to `outboxRoot` and `isManagedRun` (`lib.ts:1219-1249`; `isManagedRun` keeps its caller at `workflows.ts:792`). Rows from Task 4 feed `continuedByOwner:563`, `grantLoopAllowance:977`, `choiceRowsOf` and `stateAtBuild` / `stateAtShip` (`summary.ts:402`, `:437`, `:486`). The marker `<git-common>/bkit-outbox/manage/*/active` has another reader in the hook `.bkit/core/hooks/guardrails-context.js:42`.
- **Task 5:** the `answers` output contract (`decisions.ts:1632-1665`). Its consumers are `bkit-build.md:77`, `:296`, `:309` and `:311` (guarded by `workflow-shape.test.ts:1664`), and the prompts `bkit-build-plan-gaps-remediate.md:101`, `bkit-build-plan-tasks.md:101`, `bkit-build-plan-tests.md:91`, `bkit-build-plan-verify.md:104`, `bkit-debug-failure-diagnose.md:79` and `bkit-debug-failure-remediate.md:82`.
- **Task 6:** `pauseDisplay` (`decisions.ts:284`, with an early return at `:296` for pauses without a loop). Its callers are `check` (`:915`) and `counts` (`:1110`). `show` becomes `PAUSE_SHOW`, which `bkit-build.md:254` and `:274` show word for word. `resolveBkitBinary` (`repo.ts:69`).
- **Task 7:** `.bkit/core/.bkit/workflows.md` (`:316`, `:539`, `:1005`, `:1017`, `:1020`, `:1024`, `:1025`, `:1054`, `:1115-1148`), `jsonl.md:462`, `providers.md:323`, `.bkit/core/.agents/rules.md:167` (store text `.bkit/instructions.md:2143-2156`), `docs/data-schema.md`, `docs/testing.md:806` and `:985`, `docs/observability.md`, and the text ceilings (`scripts/gate/bkit-text-ceiling.json`: rules, prompts and workflows).
- **Review gaps:** `plan-related-issues.md` (426 KB) was not read, because it is larger than the read limit. `related-knowledge.md` was searched by key and term, not read in full. No command or test was run: this review only reads the plan and the code.

## CRITICAL

- **Task 1's DONE WHEN cannot pass: existing summary tests feed `rerun` and `headless` rows past the parser.** `summary.test.ts` passes its rows straight into `buildSummary`, so the `parseStatusLines` mapping never runs on them. The new matches at `summary.ts:270` (`owner` + `why: rerun`) and `:311` (`owner`, `worker` or `manager`) then reject the gate re-run tests built with `answer("rerun")` and the `headless` case of the in-session retry test. Task 1 should add an UPDATE line that switches those cases to `by: "owner", why: "rerun"` and `by: "worker"`, or the mapping should also apply where `buildSummary` receives rows. Either way the DONE WHEN line "existing tests that seed `by: "headless"` or `by: "rerun"` rows still pass" has to be corrected. (plan edit)
  **Location:** `.bkit/core/engine/commands/workflow/summary.ts:270`
  **Confidence:** likely
  **Evidence:** `summary.test.ts:833-841` (`answer(by)` helper), `:850-858` (`rows: all` passed to `buildSummary` unparsed), `:891-895` (`it.each` `["headless", …]` "a gate-only Try again by %s clears the no-code fixer's FAIL…"), `:992-1015` and `:1017-1034` (`answer("rerun")`, asserting "resolved by … on the gate re-run"). The same helper is used at `:1059`, `:1084`, `:1100`, `:1116`, `:1135`, `:1158` and `:1167`. The DONE WHEN line is in plan Task 1.
- **Task 2's new ask:true refusal breaks eight existing plan-review tests, and renaming the flag does not fix them.** These tests run `apply --by=headless --point=build.plan` without pinning the runtime. `build.plan` defaults to `ask: true`, so once the flag becomes `--by=worker` they get exit 2 on a local gate. They still pass in CI, where `GITHUB_ACTIONS` makes the run headless. Task 2 only renames the `decisions.test.ts` cases and never names `workflows.integration.test.ts`. Task 2 should name each case and pin it, either with `BKIT_RUNTIME=GITHUB_ACTION` or with frozen `limits` that set `build.plan` to `ask: false`. (plan edit)
  **Location:** `.bkit/core/engine/commands/workflow/decisions.test.ts:6956`
  **Confidence:** likely
  **Evidence:** `decisions.test.ts:6956`, `:6979`, `:7037`, `:7137` and `:7212`, where `checkout()` (`:47-54`) writes no `package.json`, `seedStatus` (`:134-142`) writes no `limits`, and the "From: plan Decision Pause" describe sets no `BKIT_RUNTIME`. `workflows.integration.test.ts:735`, `:878` and `:940`, where `cliEnv` (`:591-597`) inherits the environment and the fixture `package.json` (`:637-641`) has no asks. The default is `shared/settings.ts:254` (`"build.plan": { ask: true, max: 1 }`). Headless means `GITHUB_ACTION` only (`runtime.ts:145`).
- **Task 2 breaks existing tests it does not name, once the workflow line and the summary line change.** Two cases. First, `ship-verdict.integration.test.ts` finds the workflow line with `lineStarting(…, '"{BKIT}" decisions apply --by=headless')` in the shared helper `recordDesignAndBuild` (`:504`), which tests `:567` and `:636` use, and inline at `:700` in test `:657`. Task 2 names only test `:567`. Second, `summary.test.ts` test "renders a build row with its point, choice, reason, why, runtime and file" asserts `(headless, GITHUB_ACTION)` on a row that has `by: "headless"`. The new `choiceLine` prints `(headless, headless, GITHUB_ACTION)`. Task 2 should name these tests on TEST FIRST or UPDATE lines, so the build does not flag them as changed tests. (plan edit)
  **Location:** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts:504`
  **Confidence:** likely
  **Evidence:** `ship-verdict.integration.test.ts:497-505`, `:636-655`, `:657-700`. `summary.test.ts:2709-2725` (`buildRow` with `by: "headless"`) and `:2754-2763`. `summary.ts:515` (`who`). Plan Task 2, TEST FIRST item 9.
- **Task 5 changes the `decisions answers` output that `/bkit-build` itself reads, and the plan names only two prompts.** In Decision Pause step 5, `bkit-build.md:296`, `:309` and `:311` decide whether an answer or a `Fix now` is already recorded from `decisions answers`. When the managed run no longer lists the FID (for example, a standalone resume after the marker is gone), the manager's `Fix now` now prints `answer: null`. Step 5 then sets `{ANSWER_FLAGS}` to `--by=owner --answer=…` and records the manager's choice as the owner's. That is the misattribution the closed failure rows `decisions-fix-task-keeps-headless-answerer` and `bkit-build-lone-fix-task-flag-reads-as-owner-stamp` fixed through this exact `answers` check (`a61c513d7`). Task 5 should keep the orchestrator's read correct: either flag the row without nulling it for the step-5 read, or update `bkit-build.md` step 5 and `workflow-shape.test.ts:1664` to handle an unbound manager answer. It should also add a matrix row for that resume path and list `bkit-build-plan-tasks.md:101`, `bkit-build-plan-tests.md:91` and `bkit-build-plan-verify.md:104` as consumers. (plan edit)
  **Location:** `.bkit/core/workflows/bkit-build.md:311`
  **Confidence:** likely
  **Evidence:** `bkit-build.md:296`, `:309`, `:311-314`. `workflow-shape.test.ts:1664` ("Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now"). The plan's Breaking Changes row for `decisions answers` names only `bkit-build-plan-gaps-remediate` and `bkit-debug-failure-diagnose`. `related-failures.md` rows 5 and 6.
- **The plan's recommended Q3 option B writes a re-run row that Task 1's reader does not accept.** Under B, `answerRerun` writes `by: manager, why: rerun` in a managed run. Task 1 changes `gateRerunPause` to match only `by === "owner"` with `why === "rerun"`, so a fix-round FAIL that a managed-run gate re-run cleared is still reported as a failure. The text of option B lists only the `answerRerun` branch and one test. Task 1 should match `why === "rerun"` whatever `by` says, which works under both A and B, and add a matrix row for a manager re-run clearing the gate. (plan edit)
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:215`
  **Confidence:** likely
  **Evidence:** Plan Q3 (`plan-v1-draft.md:213-217`, recommended B). Task 1 UPDATE on `gateRerunPause` (`plan-v1-draft.md:518`). `summary.ts:268-279`. `continuedByOwner:563` already skips on `why`, so only the summary reader is affected.

## OPTIONAL

- **`parseStatusLines` is a high-risk shared parser.** It has 12 callers and the summary re-parses its own output (`summary.ts:320`). Add a test that only `decision-answer` rows are mapped, that other row types and other `by` values pass through unchanged, and that mapping twice gives the same result.
  **Location:** `.bkit/core/engine/ledgers/status.ts:979`
  **Confidence:** likely
  **Evidence:** the 12 `parseStatusLines(` callers listed in the Surface-Area Map. `gateRerunAtCounts` compares stringified rows (`open-decision.ts:709-714`).
- **`by: "ship"` is a fourth value the plan does not list.** `decisions pending --defer` writes `by: "ship"`. The plan's Data Schema Changes and Task 7 list only `owner | manager | worker`. Keep `ship` in the docs and out of the mapping, or settle its name with the owner.
  **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:2121`
  **Confidence:** proven
  **Evidence:** `decisions.ts:2121-2122`. `.bkit/core/.bkit/workflows.md:316` ("`owner`, `headless`, `rerun` or `ship`").
- **Two `UNSETTLED` readers cannot see `why`.** The UNSETTLED-branch change in `continuedByOwner` has no matrix row. The UNSETTLED route check at `decisions.ts:1846` reads `DecisionItem.by`, which carries no `why` (`open-decision.ts:56-57`). Today a re-run cannot reach an UNSETTLED pause: `route --rerun` needs `From` to be verify, holistic or tests (`open-decision.ts:608`), and `apply --by=rerun` is deleted. Note this in the task, or add a test, so a later re-run writer does not count as the owner continuing.
  **Location:** `.bkit/core/engine/commands/workflow/counters.ts:611`
  **Confidence:** likely
  **Evidence:** `counters.ts:599-613`, `decisions.ts:1842-1846`.
- **`whoMayAnswer` coverage is partial.** No matrix row covers a `TESTS_LOOP` loop question or its Sensitive-files items, a holistic gap, the point names for `CHECK_HARM` / `UNSETTLED` / `UNPROVEN` / `CHANGED_TESTS`, a `MEDIUM` challenge with `**Fixable:** false`, or an overflow item with no `Task {N}` (`bkit-build.md:231-234`). All of these fail closed to the owner, so the risk is a wrong point name in the refusal, not a wrong answer.
  **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts`
  **Confidence:** likely
  **Evidence:** Derived Test Matrix rows for Task 3. `bkit-build.md:221-241`.
- **The DONE WHEN greps miss some old wording.** They miss `.bkit/core/.bkit/workflows.md:316` ("`owner`, `headless`, `rerun` or `ship`"), `:539` ("`by` = `rerun` records a resume", which describes the summary reader Task 1 changes) and `:1024-1025` ("`by` `headless`"). `providers.md:323` and `bkit-build.md:113` are matched by the greps but are not named on any UPDATE line. Name them on Task 2 and Task 7.
  **Location:** `.bkit/core/.bkit/workflows.md:539`
  **Confidence:** proven
  **Evidence:** Task 2 and Task 7 DONE WHEN patterns. Grep hits listed in the Surface-Area Map.
- **`managedRunFor` has no linked-worktree test.** Builds run in `.worktrees/{FID}`, while the marker sits under the main `.git` (`--git-common-dir`, `lib.ts:1220`). Add a `lib.test.ts` case whose cwd is a linked worktree.
  **Location:** `.bkit/core/engine/commands/lib.ts:1219`
  **Confidence:** possible
  **Evidence:** Matrix row "managedRunFor matches a marker line naming the FID or its issue number" does not name a worktree layout.
- **Task 6's command-path test can depend on the machine.** `resolveBkitBinary` falls back to searching `PATH`, so a test that asserts the exact bkit path varies by machine. Assert the shape of the command or pin `node_modules/.bin/bkit`.
  **Location:** `.bkit/core/engine/commands/workflow/repo.ts:69`
  **Confidence:** possible
  **Evidence:** `repo.ts:70-82`.
- **`--by=worker` would keep silently ignoring `--answer` and `--fix-task`.** The headless branch returns before those checks run (`decisions.ts:1366-1437`). Failure `later-group-takeover-invisible-to-gate-rerun` records a worker passing `--answer=Q1=A` with headless. Now that `--by=manager` takes `--answer`, refuse `--answer` on `--by=worker`. Deferral `1214-…` is already offered in Suggested Scope Expansion.
  **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1366`
  **Confidence:** likely
  **Evidence:** `related-failures.md` row 1. `related-deferrals.md` row 4.
- **Deferral `1001-build-engine-routes-challenge-low-…` keys on "the `rerun` answer".** This change makes re-run rows read `by: owner, why: rerun`. Note on that row that it should key on `why`.
  **Location:** `.bkit/core/workflows/bkit-build.md:75`
  **Confidence:** likely
  **Evidence:** `related-deferrals.md` row 8.
- **A session that already holds the old workflow text will fail once.** A session loaded before the upgrade calls `--by=headless`, gets exit 2 and takes the Failure Path (`bkit-build.md:272`). The error message names the new values, so the risk is low.
  **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1470`
  **Confidence:** possible
  **Evidence:** `bkit-build.md:263-272`.

## OUT OF SCOPE

- Failure `later-group-takeover-invisible-to-gate-rerun` (`pendingTakeovers` limited to the current group in `decisions route`). The plan does not change that code. It stays with its own fix.
- Authority row `prompt:gate-opt-out-forbidden` (`.bkit/core/.bkit/workflows.md:1111`, Group 2) lets workers accept a manager `Fix now` for an opt-out. `whoMayAnswer` makes the `forbids it` hard blocker (`bkit-build.md:226`) owner-only for every option. Reconcile the table and the rule in a later change.
