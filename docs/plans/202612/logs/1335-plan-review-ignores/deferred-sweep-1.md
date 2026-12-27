Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

Plan: `docs/plans/202612/1335-plan-review-ignores-plan.md` (Success Criteria 1–6 and Tasks 1–19 `DONE WHEN`). Full suite verified in `docs/plans/202612/logs/1335-plan-review-ignores/run-tests-1.md` (74/74 files, 2914/2914 tests) and `docs/plans/202612/logs/1335-plan-review-ignores/build-plan-verify-holistic-1-6.md` (`PASS`, 0 gaps).

1. **SC 1 & Tasks 4, 11, 16, 18 — Enabled plan review ask and Group `2` manager authority:** `Delivered`. `.bkit/core/engine/shared/settings.ts` moves `PLAN_REVIEW` into `MANAGER_ANSWER_POINTS` (`PLAN_REVIEW: "build.plan"`); `.bkit/core/engine/commands/workflow/open-decision.ts:1244` returns `manager` for `PLAN_REVIEW`; `.bkit/core/.bkit/workflows.md:1143` classifies `ask:build.plan` as Group `2` `manager` (escalating only when unsure); `.bkit/instructions.md` and synced `.bkit/core/.agents/rules.md` / `.agents/rules.md` remove plan review from `Owner-only questions` and list the escalation cases. Proven by `open-decision.test.ts` (`a plan review's Accept is the manager's and names ask:build.plan`), `decisions.test.ts:7779` (`apply --by=manager records a plan review's Accept and names ask:build.plan`), and `ask-point-authority.test.ts:1216,1329`.
2. **SC 2 & Tasks 1, 2, 3, 6 — Disabled or headless build records unreviewed plan with CONCERNS:** `Delivered`. `.bkit/core/engine/shared/settings.ts`, `status.ts`, `counters.ts`, `workflows.ts`, and `summary.ts` preserve explicit/saved `ask`, override headless to `false`, and retain CONCERNS and unreviewed-plan counts without promising another ship question. Proven by `workflows.integration.test.ts`, `workflows.test.ts`, and `summary.test.ts:3421`.
3. **SC 3 & Tasks 3, 9, 10, 14, 15, 19 — Ship and local manager landing report and defer without asking:** `Delivered`. `.bkit/core/workflows/bkit-ship.md` replaces `Confirm Assumed Items` with `List and Defer Assumed Items` (`decisions pending --defer` with non-zero Failure Path, no owner-pause/confirm/reject); `.bkit/core/engine/commands/workflow/decisions.ts:2345-2373` appends deferral rows before writing `deferred` answer rows so failed writes remain listed for retry; `.bkit/core/.bkit/workflows.md:1083,1159` and `docs/observability.md:42` document `bkit decisions pending --defer --root=<worktree> --fid=<FID> --month=<YYYYMM>` with non-zero exit stopping local landing. Proven by `ship-verdict.integration.test.ts` (16/16 passing, including Task 19's `--by=worker` update), `question-option-format.test.ts:819`, and `workflow-shape.test.ts:4699`.
4. **SC 4 & Tasks 1, 2, 6, 8 — Ask-only plan settings, legacy resume compatibility, unchanged merge limits:** `Delivered`. `settings.ts:151-174,288,418,483-493` defines `PlanAskSetting` (`ask` only), ignores retired `build.plan.maxAttempts`, and preserves loop `maxAttempts` including `ship.merge`; `status.ts:232` reads legacy and ask-only frozen plan rows; `counters.ts` emits ask-only `build.plan` and rejects numeric route/grant with usage error; `checks/before/repo.ts` prints ask-only advisory default; `install/modules/core.ts` seeds `plan: { ask: true }`. Proven by `settings.test.ts`, `counters.test.ts`, `core.integration.test.ts`, `workflows.integration.test.ts`, and `scratch-consumer-check.md`.
5. **SC 5 & Tasks 5, 7 — Prepared manager prompt, #260 publication read-back, aligned references and snapshots:** `Delivered`. `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-readback.md` records six new #260 comments (`8065447191`–`8065451644`) verified byte-identical (modulo `gh --jq` trailing newline) under Q139 B. `.bkit/core/.bkit/README.md`, `authoring.md`, `cli.md`, `workflows.md`, `docs/testing.md`, `docs/data-schema.md`, `docs/observability.md`, `docs/plans/202612/1300-manager-s-answer-plan.md`, `dist/`, host mirrors, `.bkit/version`, `scripts/gate/bkit-text-ceiling.json` (lowered only), and `bkit-build.none.txt` / `bkit-ship.none.txt` snapshots are aligned.
6. **SC 6 & Tasks 11, 12, 18 — Safety items stay owner-only; manager-answered verdicts read CONCERNS:** `Delivered`. `settings.ts:113-118` keeps `CHECK_HARM`, `UNSETTLED`, `UNPROVEN`, and `CHANGED_TESTS` in `OWNER_ONLY_QUESTIONS`; `summary.ts:822` floors any build verdict resting on a `by: manager` decision answer to `CONCERNS` and lists each item. Proven by `open-decision.test.ts:1477-1498`, `ask-point-authority.test.ts`, and `summary.test.ts:3450`.
7. **Tasks 13 & 17 — Committed log redaction and retired-block cleanup:** `Delivered`. Consumer checkout paths in committed holistic-gate logs redacted to `a consumer checkout`; both challenge out-of-goal deferral keys closed (`status: CLOSED`); `.bkit/instructions.md` `Owner-only questions` retired block cleaned to `dev`'s earlier line.

## Blocking Deferrals

None

## Test Coverage Review

Scanner command: `node dist/cli.js branches scan-diff --disabled-tests --base=856b71ea6` (13 hits across 3 files, all removed assertions from owner-approved policy changes; 0 added `.skip`/`.only`/`.todo` markers).

1. **`.bkit/core/engine/audits/workflows/question-option-format.test.ts:821` (4 hits — `bkit-ship: the assumed-item question gives each option its effect` [2], `bkit-ship: only the owner can accept an assumed item` [1], `bkit-ship: the owner confirms assumed items in their own section` [1]):** `Retired`.
   - Original assertions checked `A) Confirm — \S`, `B) Reject — \S`, `**Owner only:** `, and `## 🤖 Confirm Assumed Items` in `bkit-ship.md`.
   - Approval: Owner Q2 (plan `Owner answers`, `Breaking Changes & Naming Review` row for `.bkit/core/engine/audits/workflows/question-option-format.test.ts`, and `Supersession Inventory`) retired ship's confirmation question in favour of unconditional report-and-defer.
   - Current source proof: `.bkit/core/workflows/bkit-ship.md` has no confirmation question; replacement test `ship reports and defers assumed items without confirm reject or reply instructions` at `.bkit/core/engine/audits/workflows/question-option-format.test.ts:819-833` asserts `decisions pending`, `--defer`, non-zero Failure Path, and absence of removed prompts (run via Vitest unit suite in `pnpm bkit:gate:static-unit-integration`). The remaining ship question test `bkit-ship: the merge question gives each option its effect` stays intact at line 834.
2. **`.bkit/core/engine/audits/workflows/workflow-shape.test.ts:4699` (5 hits — `bkit-ship Confirm Assumed Items covers unreviewed plans alongside other assumed items`):** 3 assertions `Preserved`, 2 assertions `Retired`.
   - Original assertions: `decisions pending`, `decisions pending[^\n]*--defer`, `unreviewed plans?|plan reviews?` (`Preserved` verbatim in replacement test `ship lists and defers assumed items before unchanged merge safeguards` at `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:4699-4719`, run via Vitest unit suite in `pnpm bkit:gate:static-unit-integration`); `decisions apply --by=owner` and `merges either way` (`Retired` under owner Q2 approval, plan `Breaking Changes & Naming Review` row for `workflow-shape.test.ts` and `Supersession Inventory`).
   - Current source proof: `.bkit/core/workflows/bkit-ship.md` no longer runs `decisions apply --by=owner` or asks to confirm; lines 4706–4718 explicitly guard checked defer failure routing and surviving merge safeguards (`Merge Question`, `Base Check`, `MERGE_ATTEMPT`).
3. **`.bkit/core/engine/commands/workflow/decisions.test.ts:7795` (4 hits — `apply --by=manager refuses a plan review and names ask:build.plan`):** `Retired`.
   - Original assertions: `expect(r.code).toBe(7)`, `expect(said(r)).toContain("ask:build.plan")`, `expect(said(r)).toContain("Q1")`, `expect(answerRows(file)).toEqual([])`.
   - Approval: Owner approval on 2026-12-26 (`https://github.com/cbartens/bkit/issues/1300#issuecomment-8087431709`, recorded in plan `Sensitive-file changes for Task 18`: "I approve these exact code and test changes. CHECK_HARM, UNSETTLED, UNPROVEN and CHANGED_TESTS stay owner-only.").
   - Current source proof: `settings.ts:106` moved `PLAN_REVIEW` to `MANAGER_ANSWER_POINTS` and `decisions.test.ts:7779-7806` (`apply --by=manager records a plan review's Accept and names ask:build.plan`) proves the new manager-answer contract. The four surviving owner-only questions (`CHECK_HARM`, `UNSETTLED`, `UNPROVEN`, `CHANGED_TESTS`) remain covered at `.bkit/core/engine/commands/workflow/open-decision.test.ts:1477-1498` (`each owner-only pause question names its table point`) and `decisions.test.ts:6616-7150` (run via Vitest unit suite in `pnpm bkit:gate:static-unit-integration`).

## Exempt Deferrals

### Plan-declared Out of Scope & Post-Landing Advisory Conditions

- **Other ask-point authority and manager answer attribution (`#1300`):** Leaves other ask points and general manager attribution to `#1300`. Declared in plan § `Out of Scope` (and ledger key `1335-other-ask-authority-and-attribution`). `reason`: `scope-declared`.
- **Unrelated-answer merge allowance repair:** Leaves `counters grant` unrelated-answer check to its own cycle. Declared in plan § `Out of Scope` (ledger key `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-counters-ts-309-3e00ebeb`). `reason`: `low-severity` / `scope-declared`.
- **Existing summary formatting deferrals:** Leaves unrelated summary formatting changes to a separate cycle. Declared in plan § `Out of Scope` (ledger key `1335-unrelated-summary-formatting`). `reason`: `scope-declared`.
- **Shell/edit guard defects:** Leaves pre-existing guard failures to their own repair cycle. Declared in plan § `Out of Scope` (ledger key `1335-shell-edit-guard-defects`). `reason`: `scope-declared`.
- **Post-landing deletion of `bkit.workflows.build.plan.maxAttempts` in `package.json`:** Plan `Breaking Changes & Naming Review` and Task 2 `DONE WHEN` (Q135) specify the build branch keeps the key and the manager deletes it on `dev` in a separate commit after squash-landing (advisory merge condition).
- **Later #260 manager prompt revision for Q156 B.1 / Q157 A:** Plan Success Criterion 5 and Task 10 `DONE WHEN` assign publishing the follow-up #260 prompt version (manager-answered plan review + local landing `--defer`) to the manager, not this build.
- **Task 16 owner-accepted test (`a manager-answered plan review is recorded as the manager's and keeps the build at CONCERNS`):** Accepted by owner in `build-decision-1-6.md` Q2; subsequent Task 18 delivered the engine manager-writer and proved it with three red-then-green tests.

### `bkit ledgers triage` Results (8 rows, 0 written unjustified)

Command: `node dist/cli.js ledgers triage --fid=1335-plan-review-ignores --plan=docs/plans/202612/1335-plan-review-ignores-plan.md --json`.

- `1335-other-ask-authority-and-attribution` (`OPEN`, `MEDIUM`, `reason: scope-declared`) — `Exempt` (`in-scope-surface` fails, `own-declaration` fails).
- `1335-manager-prompt-publication` (`CLOSED`, `MEDIUM`, `reason: scope-declared`) — `Exempt` (closed; pulled into Tasks 5 & 7).
- `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-counters-ts-309-3e00ebeb` (`OPEN`, `LOW`, `reason: low-severity`) — `Exempt` (`LOW` challenge finding).
- `1335-unrelated-summary-formatting` (`OPEN`, `LOW`, `reason: scope-declared`) — `Exempt` (`in-scope-surface` fails, `own-declaration` fails).
- `1335-shell-edit-guard-defects` (`OPEN`, `LOW`, `reason: scope-declared`) — `Exempt` (`in-scope-surface` fails, `own-declaration` fails).
- `1335-plan-review-ignores-challenge-out-of-goal-docs-plans-202612-logs-1335-plan-review-ignores-build-holistic-gate-1-1-md-10-8f796fde` (`CLOSED`, `MEDIUM`, `reason: out-of-goal`) — `Exempt` (closed as fixed in Task 13).
- `1335-plan-review-ignores-challenge-low-bkit-core-engine-commands-workflow-summary-ts-822-84407f45` (`OPEN`, `LOW`, `reason: low-severity`) — `Exempt` (`LOW` challenge finding: managed debug loop summary CONCERNS rule).
- `1335-plan-review-ignores-challenge-out-of-goal-docs-plans-202612-logs-1335-plan-review-ignores-build-holistic-gate-1-3-md-5-9b478540` (`CLOSED`, `MEDIUM`, `reason: out-of-goal`) — `Exempt` (closed as fixed in Task 17).

## Lazy Deferrals

None

## Handover Notes

None

