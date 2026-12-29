# Brief: group 1 — Honour plan ask and report assumptions without a second question (tests)

Plan: Honour plan-review ask settings Implementation Plan

## Why and what

### Context

The build already reads its plan-review setting, but the managed authority table and ship instructions impose another owner stop. This plan aligns managed builds with that setting, makes ship report and defer all unconfirmed assumed accepts without another question, and removes only the unused plan retry count. The issue's latest comment adds unconditional report-and-land behavior for local manager landing.

**Dependencies:** No prerequisite workstream or plan. The owner answered Q1–Q3 directly in the worker chat. Manager prompt publication requires separate authorization. The plan keeps `--by=headless`; if #1300 lands first, the build follows its `--by=worker` rename.

**Source:** `docs/plans/202612/logs/1335-plan-review-ignores/plan-input-1.md`. No design or canonical earlier plan exists. Invocation: `inv-0f0adfc951f576549f313f111cfefdb3`. Caps: 5 tasks and 25 tests per group; 10 tests across 3 files per task.

**Related Issues:**

- #1335 — Plan review ignores its ask setting in managed runs and at ship (open) — https://github.com/cbartens/bkit/issues/1335
- #909 — Build ignores the plan's unticked human-confirmation boxes (closed) — https://github.com/cbartens/bkit/issues/909
- #671 — Decision Pause: per-point ask and limits; headless goes ahead (closed) — https://github.com/cbartens/bkit/issues/671
- #1153 — Who may answer each ask-the-human rule in a managed run (closed) — https://github.com/cbartens/bkit/issues/1153
- #260 — Create and refine the bkit-manage prompt (open) — https://github.com/cbartens/bkit/issues/260
- #1347 — Feature: Coordinate milestone workstreams with /bkit-manage (open) — https://github.com/cbartens/bkit/issues/1347
- #1300 — A manager's answer can only be recorded as headless or owner (open) — https://github.com/cbartens/bkit/issues/1300
- #1211 — Unattended runs wait on open questions instead of failing (open) — https://github.com/cbartens/bkit/issues/1211

### Narrative

I choose whether a build asks me to review its plan. The build follows that setting, and ship and local landing report every open assumed accept and proceed without asking me again.

### Success Criteria

1. An enabled, attended build asks once about plan review; in a managed run the manager relays the question and only the owner answers.
2. A disabled or headless build continues with the plan recorded as unreviewed, retaining its issue summary, CONCERNS verdict and unreviewed-plan count.
3. Ship and local manager landing never ask about assumed accepts; both report every open item, and ship writes a needs-decision deferral for each unconfirmed item before continuing through existing merge safeguards.
4. New plan settings and run records contain ask only; resumed legacy runs and manifests with the retired key preserve the correct ask, while ship.merge settings and retries remain unchanged.
5. A revised manual manager prompt is prepared and, after separate authorization, published on #260 and read back to verify the conditional build hold and report-only landing instructions.

### Out of Scope

The issue has no separate Out of Scope heading. Its explicit exclusion and this assignment's publication restriction are recorded below.

<!-- prettier-ignore -->
| Excluded item | Why Exempt or pulled in | Where it belongs |
| --- | --- | --- |
| This leaves out who may answer the other ask points, and how a manager's answer is recorded ([#1300 — A manager's answer can only be recorded as headless or owner](https://github.com/cbartens/bkit/issues/1300)). | Exempt — explicit issue exclusion; deferral `1335-other-ask-authority-and-attribution`, `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-counters-ts-309-3e00ebeb`, `1335-unrelated-summary-formatting`, `1335-shell-edit-guard-defects`. | #1300. |
| Unrelated-answer merge allowance repair | Exempt — review-2 OUT OF SCOPE; existing deferral `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-counters-ts-309-3e00ebeb` remains open. | Its existing counter-authorization repair cycle; preserve merge retry policy here. |
| Existing summary formatting deferrals | Exempt — review-2 OUT OF SCOPE; deferral `1335-unrelated-summary-formatting`. | A separate summary-formatting cycle; this plan changes only review/report wording and preserves formatting. |
| Shell/edit guard defects | Exempt — review-2 OUT OF SCOPE; deferral `1335-shell-edit-guard-defects`. | Existing guard failures and their own repair cycle; keep guards active and report actual refusals. |
| Publishing a new manual manager prompt on #260 during planning | pulled in — issue § Smallest fix item 3 and the manager's scope clarification require preparing and delivering the revised prompt; publication is a later separately authorized action, not a planning action. | Task 5 prepares the revision and records publication and real GitHub read-back after authorization. The premature exclusion deferral `1335-manager-prompt-publication` is CLOSED, preserving its history. |

Changing other ask points, merge retry policy, dependency versions, credentials, release automation and Serena configuration adds no requirement needed by this issue.

### Sensitive-file changes

**Sensitive-file changes:** Q47 (worker Q2) approved the 54 original rows at `a2a84ed73340c213fe35f50b01f69722c6391519`. Q52 covers only the three `workflows.test.ts` expectations below. Q62 accepted `17d38048b`, including the five Task 1 cases in `workflows.integration.test.ts`. Task 1 leaves `repo.test.ts` untouched. Q72 adds only the two generated changes marked below. Q116 replaces the Q72 rules word bound with the `dev` limit at rebase.

## Where it fits

- Group 1: Honour plan ask and report assumptions without a second question — this group
  - TASK 1: Remove the unused plan retry limit without changing loop budgets — open
  - TASK 2: Seed and freeze only the plan ask and prove the upgrade boundary — open
  - TASK 3: Reuse ship's deferral route and remove promises of another question — open
  - TASK 4: Make the managed plan question conditional and landing reporting unconditional — open
  - TASK 5: Align references and regenerate approved outputs — no tests to write (code step still open)

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Remove the unused plan retry limit without changing loop budgets
  - **READ:** `docs/architecture.md`: engine and source boundaries.
  - **READ:** `docs/technology.md`: TypeScript and build conventions.
  - **READ:** `docs/security.md`: protected-file and owner authority boundaries.
  - **READ:** `docs/testing.md`: tier selection and real temporary-file fixtures.
  - **READ:** `docs/data-schema.md`: frozen status settings.
  - **READ:** `.bkit/core/engine/commands/workflow/decisions.ts`: callers read plan ask while challenge still needs max.
  - **UPDATE:** `.bkit/core/engine/shared/settings.ts`: represent plan ask without max; ignore the retired package key, validating ask independently.
  - **UPDATE:** `frozenAskSetting` in `.bkit/core/engine/commands/workflow/status.ts`: preserve valid saved plan ask in both old and new shapes without requiring max.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.ts`: emit ask/source without numeric plan-budget fields; all-points max returns ask-only plan and numeric loop entries. Reject build.plan on route and grant with the existing usage error before numeric arithmetic or any allowance write; remove that point from their numeric-point help. Preserve numeric loop points and merge grants.
  - **UPDATE:** `.bkit/core/engine/checks/before/repo.ts`: print the ask-only default.
  - **UPDATE:** `.bkit/core/engine/shared/settings.test.ts`: replace max-1 expectations and assert pure plan validation/defaults.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: assert the ask-only plan default separately from the numeric loop. Keep every numeric point and the existing merge allowance and grant cases.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: use real CLI calls and status files for the three counter cases. For both advisory cases, call `detectInvalidAskSettings` on a temporary consumer with a real `package.json` and check the returned finding and action or their absence.
  - **DONE WHEN:** Plan defaults and results have no retry limit, explicit and saved asks remain correct, every Task 1 matrix behavior passes with merge retry regressions intact, all-points output preserves numeric loop fields, route/grant reject plan without writes, and the actual advisory prints only the ask default.
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/settings.test.ts` `plan settings contain ask only and ignore retired maxAttempts` fails on the default retaining a plan max or validation rejecting a retired limit.
    - `.bkit/core/engine/shared/settings.test.ts` `plan validation ignores a malformed retired limit while rejecting malformed ask` fails on an invalid retired limit still being reported alongside the independently invalid ask; retain the existing malformed-ask preservation assertion.
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `plan max preserves legacy and ask-only frozen booleans` fails on a saved ask-only setting being discarded for the current package value.
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `all-points max emits ask-only plan alongside numeric loop allowances` fails on the plan retaining numeric fields or a loop losing numeric fields. Check the configured `ship.merge` values here. Use a separate `--point=ship.merge` call with the ship status file and workflow to verify the frozen ask, allowance and grants.
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `numeric route and grant reject ask-only plan without allowance writes` fails on the plan entering arithmetic, reporting a continue/grant result or appending an allowance row. Require the usage error and unchanged status bytes after each command.
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `malformed plan ask advisory prints ask-only default and ignores retired limit` fails on the emitted finding restoring maxAttempts or printing an undefined limit.
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `valid plan ask with invalid retired limit emits no finding` fails on the actual manifest-backed check reporting the retired limit.
  - **READ:** `.bkit/core/engine/commands/workflow/counters.test.ts`: run the existing merge allowance and grant cases as regression checks outside the planned red tests.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Seed and freeze only the plan ask and prove the upgrade boundary
  - **READ:** `docs/architecture.md`: install lifecycle.
  - **READ:** `docs/technology.md`: build output.
  - **READ:** `docs/testing.md`: CLI and consumer fixture requirements.
  - **READ:** `docs/security.md`: authorization and untrusted input.
  - **READ:** `docs/data-schema.md`: run state.
  - **UPDATE:** `askBlocks` in `.bkit/core/engine/install/modules/core.ts`: seed ask only for plan and align seeded build comments.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: freeze ask only for plan on new runs, without rewriting resumes.
  - **UPDATE:** `package.json`: remove `build.plan.maxAttempts` and verify the generated build comment against Sensitive-file changes.
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: fresh real consumer seed; preserve old consumer key harmlessly and explicit ask choices.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: real CLI, package files and status journals for all three issue cases and headless behavior.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: under Q52 A, in `takes the lock and opens run 1 with a workflow-started row carrying HEAD` and `workflow-started freezes ask false defaults for build and debug runs`, replace only the default `"build.plan": { ask: true, max: 1 }` with `"build.plan": { ask: true }`. Keep exact equality, the lock and row checks, and all other budgets.
  - **READ:** `.bkit/core/engine/install/modules/core.integration.test.ts`: check the two fresh install expectations at lines 1287 and 1491 against `plan: { ask: true }` without `maxAttempts`. Preserve the false migration case. In the planned CLI tests, exercise both saved booleans with a real old `workflow-started` row containing `max: 1` and a new row without it. Reverse the package ask before resume and verify the saved value wins in a session. Keep headless false, obsolete package keys and merge retries covered separately.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Fresh install writes plan ask without maxAttempts, a new workflow-started row holds ask only, legacy and new runs keep saved ask after package edits, old package keys have no effect, and headless ask is false.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `fresh install seeds plan ask without maxAttempts` fails on the installed manifest containing the retired plan key.
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `plan counters read new old-run and old-package ask values` fails on the real CLI losing an explicit ask or printing a plan retry allowance.
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `new and resumed plan runs freeze ask independently of package edits and headless override` fails on resumed ask changing with the package or a new run persisting max.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Reuse ship's deferral route and remove promises of another question
  - **READ:** `docs/architecture.md`: reporting boundaries.
  - **READ:** `docs/security.md`: owner acceptance remains explicit.
  - **READ:** `docs/testing.md`: real CLI and filesystem boundaries.
  - **READ:** `docs/observability.md`: summaries and failure signals.
  - **READ:** `docs/deployments.md`: preserve existing merge gates.
  - **READ:** `docs/data-schema.md`: existing needs-decision and owner-answer records.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: replace confirm/reject and owner wait with unconditional listing and pending --defer; preserve nonzero Failure Path and all merge safeguards.
  - **UPDATE:** `.bkit/instructions.md`: hand-delete or rewrite the corresponding build/ship Local Instructions entries for the removed question, wait, replies and confirmation gate; sync does not delete obsolete entries.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: replace later-ship-question promise with reporting/defer behavior; keep current plan-review routing.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: match ship step table and assumed-accept descriptions.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.ts`: change every ship-asks branch, including legacy items, while retaining honest owner/unreviewed state.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: review and legacy summary cases.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: execute the exact shipped listing/defer commands with the built CLI in a temporary consumer; inspect actual status and deferral bytes and summary output.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/question-option-format.test.ts`: replace ship Confirm/Reject and question-tool/reply assertions with report/defer assertions, preserving all remaining questions.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: under Q52 A, in `counts an assumed item in an engine file once`, change the exact build reason from `1 item(s) accepted without the owner (assumed; ship asks to confirm)` to `1 item(s) accepted without the owner (assumed)`, and use the same wording in the count renderer in `summary.ts`. Preserve the headless assumption, historical ship owner answer, ship-side unconfirmed count, missing engine-file check and negative Decision Pause assertion. A ship answer cannot become a build answer.
  - **READ:** `.bkit/core/engine/commands/workflow/summary.test.ts`: at line 2767, require the replacement report-only state instead of `Needs your confirmation: ship asks.` and retain the negative checks and historical confirmations.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** Every Task 3 matrix behavior passes; session ship writes no assumed owner-pause or manufactured owner acceptance, retains one keyed deferral per pending item, handles empty/repeated/error cases, preserves build CONCERNS and review counts, and the question-format audit passes without requiring the removed ship question.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `ship reports and defers assumed items without confirm reject or reply instructions` fails on the workflow retaining the owner question, confirmation choices or reply handling.
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `unreviewed and legacy assumed summaries retain concerns without promising ship questions` fails on a summary promising ship confirmation or losing the unreviewed-plan concern.
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `session ship lists and defers an unreviewed plan without owner pause` fails on the shipped session route requiring a question or leaving no persisted needs-decision deferral.
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `non-plan assumed items defer without owner acceptance and replay with stable keys` fails on an item being omitted, duplicated, confirmed as owner or converted into a test exception.
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `empty pending items skip writes and deferral errors retain the failure route` fails on a bogus empty deferral or a failed deferral command being treated as success.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Make the managed plan question conditional and landing reporting unconditional
  - **READ:** `docs/architecture.md`: shared source and mirror boundaries.
  - **READ:** `docs/security.md`: owner provenance and untrusted policy text.
  - **READ:** `docs/testing.md`: markdown contract audits.
  - **READ:** `.bkit/authoring.md`: shared clauses and source authoring.
  - **UPDATE:** `.bkit/instructions.md`: narrow only the shared Decide or ask clause's implied ship/landing confirmation requirement.
  - **UPDATE:** `.bkit/core/.agents/rules.md`: sync the approved shared clause.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: plan asks only when saved ask is true and not headless; only the owner answers through the manager; remove ship.confirm-assumed and add one sentence saying local landing follows ship's list-and-defer route.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: replace obsolete unconditional/removed-point assertions while preserving every other owner-only row.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: check the staged rules and workflows and apply only the reductions allowed in Sensitive-file changes.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: replace ship owner-apply and merges-either-way assertions with unconditional listing/defer, checked failure handling and unchanged merge safeguards.
  - **READ:** `.bkit/providers.md`: render the approved generated paths listed in Sensitive-file changes through instruction sync dry-run, approved sync and upgrade before the authority audit; inspect rendered authority and ship/build instructions for Claude, Cursor, Codex, Antigravity and OpenCode.
  - **DEPENDS ON:** 3
  - **DONE WHEN:** The authority audit passes for enabled/disabled/headless plan routes, rejects manager substitution for an enabled owner question, recognizes the landing sentence that points to ship's list-and-defer route, and no longer requires the retired ship confirmation point; workflow-shape and instruction checks pass, obsolete Local Instructions entries are absent, and every installed authority table matches the source after rendering.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `ship lists and defers assumed items before unchanged merge safeguards` fails on a remaining owner apply requirement or absent checked defer route.
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `plan review is owner-only only when saved ask is enabled` fails on authority prose requiring an owner hold with ask false or delegating an enabled question to the manager.
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `ship and local landing report assumptions without another question` fails on a remaining ship confirmation authority row or a landing instruction that holds for confirmation.

<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A ship in a session with an unreviewed plan writes no `owner-pause` row with `reason=assumed` and still lists the plan. | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 3 |
| The authority audit accepts `ask:build.plan` as owner-only only when `ask` is true. | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 4 |
| A fresh install seeds `build.plan` with `ask` and no `maxAttempts`. | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 2 |
| `counters max --point=build.plan` prints the right `ask` for a new run, for a run that saved the old limit, and for a `package.json` that still holds the old key. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 2 |
| Plan settings retain the true ask default, ignore retired limits, and still reject malformed ask through pure validation. | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| New workflow-started rows freeze plan ask only; resumed old and new rows keep their ask after package edits; headless overrides it to false. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 2 |
| The plan counter reads the saved boolean from legacy and ask-only rows even when the manifest disagrees. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 1 |
| Build summaries retain CONCERNS and unreviewed-plan listing without promising another ship question, including legacy assumed rows. | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 3 |
| A session ship with non-plan assumed accepts persists needs-decision deferrals without owner-pause, owner acceptance or TEST EXCEPTION; repeat listing reuses keys. | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 3 |
| Ship with no pending items writes no deferral; a deferral failure preserves the Failure Path. | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 3 |
| The managed authority contract retains owner-only answers when enabled, removes the retired ship question and reports all open assumptions at landing. | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 4 |
| The manifest-backed advisory for malformed plan ask prints an ask-only default and ignores an invalid retired limit. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 1 |
| A valid plan ask with an invalid retired limit emits no preflight finding. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 1 |
| All-points max returns ask-only plan fields alongside unchanged numeric loop entries, including the configured `ship.merge` settings. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 1 |
| Numeric route and grant reject build.plan as a usage error without numeric results or allowance writes. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 1 |
| The ship question-format audit requires reporting/defer and no removed confirmation choices or reply handling. | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 3 |
| The workflow-shape audit requires checked defer before unchanged merge gates, with no owner-apply requirement. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
