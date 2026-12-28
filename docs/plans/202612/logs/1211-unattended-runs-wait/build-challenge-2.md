Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `waitingPause` classifies an owner-only `debug` Step 8 sensitive-file handover as manager-eligible after Step 6's `Switch to soak` `decision-answer`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1900` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/workflows.ts:1900-1930` sets `headlessDecision` to the latest `decision-answer` with any `point` after `lastStepDone` without requiring a worker `Stop` decision or stopping at an intervening owner-only `owner-pause`; when `.bkit/core/workflows/bkit-debug.md:638-641` records `{ type: "decision-answer", point: "debug.fix", chose: "A) Switch to soak" }` after `debug-failure-diagnose` (`step-done`) and Step 8 sub-step 2 (`.bkit/core/workflows/bkit-debug.md:711`) hands over an owner-only sensitive-file block (`question-handover` headless or after `owner-pause` `reason: "decision"` + owner `Stop`), `pauseIndex` selects `question-handover`, `headlessDecision` matches `Switch to soak`, and `managerEligible` flips to `true` — verified against `dist/cli.js workflows waiting --check-answered`, which returned `{"waiting":false,"answered":true}` for a manager `owner-answer` (`by: "manager"`, `step: 3`, `answer: "Approve"`) in both headless and live-Stop paths (contradicts `docs/security.md` § Authorization and `.agents/rules.md` Sensitive files / Manager Rules)
  - **DONE WHEN:** `waitingPause` derives `headlessDecision` only from a worker `Stop` `decision-answer` (`/^(?:[A-Z]\)[ \t]*)?Stop\b/i` on `chose ?? answer`) with no later `owner-pause` or `owner-answer` between it and `pauseIndex`, and honors the latest `owner-pause` `reason` when `question-handover` or `engine-action` follows an owner-only `owner-pause`, so sensitive-file, `decision`, and `escalate` pauses never become manager-eligible.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak` fails on `workflows waiting --check-answered` returning `answered: true, waiting: false` when a bound managed run records a manager `Approve` `owner-answer` after a Step 6 `Switch to soak` `decision-answer` and Step 8 sensitive-file `question-handover` (both headless and after an owner-only `owner-pause` `reason: "decision"`)

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `waitingPause` passes formatted `row.answer` text to `whoMayAnswer`, neutralizing Group 4 manager `Accept` restrictions on forged or hand-edited `status.jsonl` rows
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1805` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/workflows.ts:1805-1806` passes `optionAnswer(String(row.answer), item.options)` directly to `whoMayAnswer` (`.bkit/core/engine/commands/workflow/open-decision.ts:1197`), which checks `bareName(option.trim()) !== "Accept"` and immediately returns `manager`; because formatted `Accept (assumed) — ...` rows retain their suffix, `whoMayAnswer` skips its `VERIFY_GAPS` and `CHALLENGE` severity/fixability checks — verified against `dist/cli.js workflows waiting --check-answered`, which returned `{"waiting":false,"answered":true}` for a manager `Accept (assumed)` row on `VERIFY_GAPS` (rated `LOW` under `.agents/rules.md` Threat model and `docs/security.md` § Authorization because `decisions apply --by=manager` enforces `whoMayAnswer` on bare option names at write time, so exploiting this requires a forged or edited `status.jsonl` row) · **Prior:** C1-16
  - **DONE WHEN:** `waitingPause` normalizes `answer` to its bare option name (stripping ` (assumed)` and any ` — ...` rationale suffix) before calling `whoMayAnswer`, so manager `Accept` rows on owner-only `VERIFY_GAPS`, `TESTS_LOOP`, and `HIGH`/`CRITICAL` or unfixable `CHALLENGE` items are rejected.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting rejects manager Accept (assumed) rows on owner-only VERIFY_GAPS and CRITICAL CHALLENGE items` fails on `workflows waiting --check-answered` returning `answered: true, waiting: false` for a bound managed run with a formatted manager `Accept (assumed)` row on a `VERIFY_GAPS` item

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `waitingVerb` passes unvalidated `status.jsonl` `workflow` names into `new RegExp` and `path.join`, allowing `*-handover.md` path traversal and regex crashes on crafted `status.jsonl` rows
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:2061` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/workflows.ts:2061` collects raw `run.workflow` strings from `fold(events)` without checking `Object.hasOwn(FEATURE_STATUS, workflow)` and passes them into `waitingPause`, which builds a filesystem path at `.bkit/core/engine/commands/workflow/workflows.ts:1764` (`path.join(..., `${workflow}-handover.md`)`) and interpolates unescaped `workflow` into `new RegExp` at `.bkit/core/engine/commands/workflow/open-decision.ts:1423` — verified against `dist/cli.js workflows waiting --check-answered`, which read `leaked-handover.md` from repo root outside `logDir` when `status.jsonl` held a traversal `workflow` name (rated `LOW` under `.agents/rules.md` Threat model and `docs/security.md` § Input validation / § CI Auto-Route Trust because exploiting this requires a forged `status.jsonl` row) · **Prior:** C1-17
  - **DONE WHEN:** `waitingVerb` filters `fold(events).map((run) => run.workflow)` with `Object.hasOwn(FEATURE_STATUS, name)` so only valid workflow names (`design`, `plan`, `build`, `debug`, `ship`) reach `waitingPause`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting ignores unknown or path-traversal workflow names in status.jsonl` fails on `workflows waiting` reading a `*-handover.md` file outside the feature log folder or throwing a `SyntaxError` when `status.jsonl` contains a crafted `workflow-started` workflow name

<!-- bkit:task 3 end -->
