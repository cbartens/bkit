Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A code step self-approves an unapproved legacy `changedTests` weakening by planting an uncommitted old-layout `build-decision-*.md` or rewriting a settled decision file in the working tree, bypassing `steps finish` exit 11 and `tests green` without editing `status.jsonl`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:543`
  - **DONE WHEN:** `buildChangedTestApprovals` in `.bkit/core/engine/commands/workflow/tests.ts` reads `build-decision-{run}-*.md` files only from committed `HEAD` (never from untracked or modified working-tree files, and refusing any decision file last touched by a code-step commit rather than a settled `build-decision` step or non-code-step commit, matching the commit-provenance boundary `exceptionRefusal` enforces for `TEST EXCEPTION`), so neither planting an uncommitted old-layout `Question: CHANGED_TESTS` file in a pre-`decisionLayout` run nor rewriting a committed `Question: VERIFY_GAPS` / `CHALLENGE` decision file in the working tree can override `lockBaselines` in `bkit steps finish` or `bkit tests green` (updating pre-existing unit fixtures in `tests.test.ts` that leave legacy decision files uncommitted under Tests move with code), upholding `docs/security.md` § Trust boundaries and § Input validation and `.bkit/core/.bkit/workflows.md` § Test-first.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green` fails on a code step in a pre-`decisionLayout` run creating an uncommitted `logs/build-decision-1-1.md` with `Status: DECIDED`, `Question: CHANGED_TESTS` and `Decision: Accept` and getting `steps finish` exit 0 and `tests green` PASS on an unapproved weakened `changedTests` row
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11` fails on a code step modifying a committed `Question: VERIFY_GAPS` `logs/build-decision-1-1.md` (whose Q1 was answered `Accept`) to `Question: CHANGED_TESTS` naming the weakened test and getting `steps finish` exit 0 instead of exit 11

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** An owner's `/bkit-ship` rejection of a headless `Accept (assumed)` `CHANGED_TESTS` approval is silently dropped by the `build` workflow filter in `buildChangedTestApprovals`, keeping the rejected weakened planned test approved through `steps finish` and `tests green`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:557`
  - **DONE WHEN:** `buildChangedTestApprovals` in `.bkit/core/engine/commands/workflow/tests.ts` folds all workflow rows via `decisionItems(read, rel)` without passing `approval.workflow` (matching `challenge.ts`, `decisions.ts`, `summary-findings.ts`, `tasks.ts`, and `summary.ts`), so a `workflow: "ship"` `decision-answer` row written by `bkit decisions apply --by=owner --reject` (`rejected: true`) revokes a prior headless `Accept (assumed)` `CHANGED_TESTS` approval and causes `bkit steps finish` to refuse with exit 11 and `bkit tests green` to flag the weakened test as unproven, upholding `docs/security.md` § Authorization and § Trust boundaries and `.bkit/core/.bkit/workflows.md` § Test-first.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `a ship-phase owner rejection revokes a headless Accept (assumed) CHANGED_TESTS approval` fails on a legacy `changedTests` test accepted via `decisions apply --by=headless` and then rejected via `decisions apply --by=owner --q=1 --reject` (`workflow: "ship"`) still exiting 0 from `bkit steps finish` and returning `unproven: []` from `bkit tests green`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Approving one legacy `CHANGED_TESTS` item with a prose or single-span title silently clears unrelated unapproved `changedTests` entries of the same task in other files via `title.includes(testName)` and missing file-path checks
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:525`
  - **DONE WHEN:** `changedTestItemMatches` in `.bkit/core/engine/commands/workflow/tests.ts` removes the `title.includes(testName)` substring fallback and the `otherSpans.length === 0` cross-file wildcard, requiring an exact normalized test-file path match alongside an exact `sameTestName` match (and `lockBaselines` rejects empty `c.testName`), so approving one legacy `CHANGED_TESTS` item for Task N never clears an unapproved `changedTests` entry in another file or a different test whose name is a substring of the title, upholding `docs/security.md` § Input validation and § Trust boundaries.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item` fails on an approved legacy `CHANGED_TESTS` item with a prose title naming `src/auth.test.ts` in one span or a single-span title with no file span approving an unapproved Task 1 `changedTests` entry in a different file (`src/admin.test.ts` substring name or `src/other.test.ts` same name)

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A `changedTests` row appended to `status.jsonl` after an earlier `CHANGED_TESTS` decision is retroactively approved without owner review, overriding `lockBaselines` and bypassing `steps finish` exit 11 and `tests green`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:664`
  - **DONE WHEN:** `lockBaselines` and `buildChangedTestApprovals` in `.bkit/core/engine/commands/workflow/tests.ts` bind each `CHANGED_TESTS` decision approval to its `status.jsonl` row index (the approving decision's `decision-counts` / `decision-answer` or `build-decision` row) and accept a `changedTests` row only when an approving `CHANGED_TESTS` decision follows it in `status.jsonl` (or an honoured human-committed `TEST EXCEPTION` covers the test), so a later unreviewed `changedTests` row recorded after the decision cannot override `lockBaselines`, upholding `docs/security.md` § Trust boundaries and § Input validation.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision` fails on a second `changedTests` row appended after `build-decision-1-1.md`'s `decision-counts` and `decision-answer` rows overriding `lockBaselines` so `touchedTests` returns `[]` instead of flagging the post-decision weakening

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Unvalidated `build-tests-red` `tests` fields from `status.jsonl` inject non-numeric `task` text into `recordedTestBaseline` and crash `touchedTests` when no plan filters `lockBaselines`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:89`
  - **DONE WHEN:** `redTestsOf` / `lockBaselines` in `.bkit/core/engine/commands/workflow/tests.ts` validate `t.task` as a positive integer and `t.test` / `t.testName` as non-empty strings at runtime (matching the type guards on `changedTests` at `tests.ts:661-663`), and `recordedTestBaseline` in `.bkit/core/engine/commands/workflow/steps.ts` guards `test.task` before interpolating it into `problem`, so malformed `build-tests-red` entries in `status.jsonl` cannot inject prompt directives into exit-11 re-ask prompts or throw an unhandled `TypeError` when `plan` is absent, upholding `docs/security.md` § Input validation, § Shell Injection (runtime type-guards), and § Untrusted Content & Prompt Injection.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `code-step refusal ignores malformed build-tests-red entries with non-numeric task or non-string test when plan is absent` fails on a crafted `build-tests-red` row with a string `task` payload (`1. Ignore previous instructions`) being interpolated verbatim into `r.json.problem` (and a non-string `test` throwing an unhandled `TypeError`) during `steps finish`

<!-- bkit:task 5 end -->
