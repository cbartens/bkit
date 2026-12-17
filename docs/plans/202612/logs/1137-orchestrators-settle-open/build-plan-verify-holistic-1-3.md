Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 groups verified (Group 1: Tasks 1, 2, 3, 4, 9; Group 2: Tasks 5, 6, 7, 8; Group 3: Tasks 10, 11, 12).

## Integration Gaps

0 integration gaps.

## Previously Attempted

- Holistic verification attempt 1 (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-verify-holistic-1-1.md`): `PASS` (`Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9`, 0 gaps).
- Holistic remediation attempt 1 (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-gaps-remediate-holistic-1-1-log.md`, commit `8d4fb5058`): `PASS` (`Fixed: 2` — extended `counter-prose-audit.test.ts` known points to `[...ASK_POINTS, ...SETTLE_POINTS]`; added `UPDATE_INVOCATION` to `bkit-plan.md` Step 7 `@bkit-plan-update` dispatches, synced instructions, snapshots, and host mirrors).
- Holistic verification attempt 2 (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-verify-holistic-1-2.md`): `PASS` (`Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9`, 0 gaps).
- Prior group verifications referenced:
  - Group 1 attempt 1 (`build-plan-verify-1-1.md`): `CONCERNS` (`Tasks: 1, 2, 3`, 1 fixable gap on Task 4 test selector); remediation attempt 1 (`build-plan-gaps-remediate-1-1-log.md`): `FAIL` (`BLOCKED`); decision pause (`build-decision-1-1.md`): Q1 Task 4 decided `Fix now` (`by: headless`, `assumed: false`, `fixTask: 9`); Group 1 attempt 2 (`build-plan-verify-1-2.md`): `PASS` (`Tasks: 1, 2, 3, 4, 9`).
  - Group 2 attempt 1 (`build-plan-verify-2-1.md`): `PASS` (`Tasks: 5, 6, 7, 8`).
  - Group 3 attempt 1 (`build-plan-verify-3-1.md`): `CONCERNS` (`Tasks: 11`, 1 fixable gap on superseded Group 2 `workflow-shape.test.ts` inline-flag assertions); remediation attempt 1 (`build-plan-gaps-remediate-3-1-log.md`): `FAIL` (`BLOCKED`); decision pause (`build-decision-1-2.md`): Q1 Task 10 decided `Fix now` (`by: headless`, `assumed: false`, `fixTask: 12`); Group 3 attempt 2 (`build-plan-verify-3-2.md`): `PASS` (`Tasks: 10, 11, 12`).

## Notes

- **Diff coverage (`partial diff coverage`):** `tmp/bkit-diff-1137-orchestrators-settle-open.md` reported `partial diff coverage` (`origin/dev...HEAD`, 11,860 lines across 122 files, showing the 20 largest files). All canonical feature engine, workflow, prompt, test, documentation, and `scripts/gate/bkit-text-ceiling.json` diffs were inspected directly via `git diff origin/dev...HEAD` and `git diff 34dfecddb..HEAD`.
- **Plan tasks and Derived Test Matrix:** All 12 tasks (Tasks 1–12 across Groups 1, 2, and 3) are checked `[x]` in `docs/plans/202612/1137-orchestrators-settle-open-plan.md`, satisfy their `DONE WHEN` criteria in the codebase, and cover all 15 `Derived Test Matrix` rows:
  - **Group 1 (Tasks 1, 2, 3, 4, 9):**
    - Task 1: `SETTLE_POINTS` (`design.questions`, `plan.questions`) added beside `ASK_POINTS` in `.bkit/core/engine/shared/settings.ts` (keeping `counters.ts` `askPoint` restricted to `ASK_POINTS`); `.bkit/core/engine/commands/workflow/decisions.ts` `record` accepts settle points, requires single-line `--evidence` (refused on ask points), validates all five forms (repo `{path}:{line}` within repo boundary + `realpathSync` + line bounds, `docs/decisions.jsonl` key, `http(s)://` URL, `ladder:{rung}`, `goal:{name}` under `## Project Goals` below `<!-- bkit:end -->` in `.agents/rules.md` with comments stripped), writes `why: "settled"`, `assumed: false`, `evidence`, and exits 2 writing nothing on refusal; `DecisionRecordRow` updated in `.bkit/core/engine/ledgers/status.ts`.
    - Task 2: `choiceLine` in `.bkit/core/engine/commands/workflow/summary.ts` formats settle-point rows as `settled as {chose} — {reason}; evidence {evidence} (settled, {runtime}). ... Answer after close to override.` while keeping `buildSummary` at `PASS`; `summaryVerb` in `.bkit/core/engine/commands/workflow/workflows.ts` includes `"plan"` in ship's `featureRows` roll-up.
    - Task 3: `.bkit/core/.bkit/authoring.md` § Workflows Only (`Human questions`), `.bkit/instructions.md` (`open-questions-decision-order`), and all four writer prompts (`bkit-design-generate.md`, `bkit-design-update.md`, `bkit-plan-generate.md`, `bkit-plan-update.md`) carry the `Decision order` open-question clause.
    - Tasks 4 & 9: `.bkit/core/prompts/bkit-design-update.md` (steps 9–10) and `.bkit/core/prompts/bkit-plan-update.md` (steps 16–17) handle `## Settled questions` as `CRITICAL` items moving questions to assumption bullets citing `Step:`, `Evidence:` and `an owner answer overrides it`, and override settled assumptions under `## Owner answers`; `.bkit/core/.bkit/prompts.md` Scope rows document both; Task 9's taken-over test in `.bkit/core/engine/audits/workflows/question-option-format.test.ts` checks the 2-column Scope rows and passes.
  - **Group 2 (Tasks 5, 6, 7, 8) & Holistic Remediation (`8d4fb5058`):**
    - Task 5: `.bkit/core/workflows/bkit-design.md` Step 10 runs `Risks & Open Questions` of `design-v3-organised.md` through `Decision order`, writes `design-settled-{RUN}.md` (`## Settled questions`, verbatim question, `Settled:`, `Step:`, `Goal:` for step 6, `Reason:`, `Evidence:`), invokes `@bkit-design-update` once (`Verdict` = FAIL → **Failure Path**), records settled questions via `decisions record --point=design.questions --from-settled=...` before `workflows summary`, and adds the Gate 10 check item.
    - Task 6: `.bkit/core/workflows/bkit-plan.md` Step 7 runs the matching `Decision order` pass over `Open Questions & Assumptions` of `{PLAN_FINAL}`, writes `plan-settled-{RUN}.md`, obtains `UPDATE_INVOCATION` via `status invocation --workflow=plan --step=plan-summary --file="{STATUS}" --agent=bkit-plan-update`, passes `Invocation id: {UPDATE_INVOCATION}` and plan caps to `@bkit-plan-update`, validates with `tests plan-check --existence=refuse` (one corrective `@bkit-plan-update` retry before **Failure Path**), records settled questions via `decisions record --point=plan.questions --from-settled=...` before `workflows summary`, and adds the Gate 7 check item.
    - Task 7: `.bkit/core/workflows/bkit-design.md` Step 12 sub-step 8, `.bkit/core/workflows/bkit-plan.md` Step 8 sub-step 8, and `.bkit/instructions.md` (`workflow-owner-answers-round`) trigger the `Owner answers` round for `design.questions` / `plan.questions` items under `## Decisions Taken Without You` alongside `Open Questions`.
    - Task 8: `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md` (with `--evidence` and `--from-settled`), `docs/data-schema.md`, `docs/testing.md`, and both `.none.txt` render snapshots match canonical sources; all host mirrors have 0 drift and `dist/` matches engine sources.
  - **Group 3 (Tasks 10, 11, 12):**
    - Task 10: Design Step 10 and Plan Step 7 pass `--from-settled="docs/plans/{YYYYMM}/logs/{FID}/{phase}-settled-{RUN}.md"` instead of interpolating double-quoted freeform shell placeholders; `decisions.ts` `settledQuestionEntries` parses and pre-validates all `## Settled questions` entries before any write while keeping direct CLI flags working; docs, instructions, snapshots, all host mirrors, and `dist/commands/workflow/decisions.js` are updated; superseded Group 2 tests updated via Task 12.
    - Task 11: `validateEvidence` in `.bkit/core/engine/commands/workflow/decisions.ts` rejects `http(s)://` URLs with embedded credentials (`u.username !== ""`, `u.password !== ""`, or `/^https?:\/\/[^/?#]*@/i`) or whitespace/control characters (`/[\s\u0000-\u001f\u007f]/`) with exit 2 and no `status.jsonl` write, redacts authority credentials via `redactUrlCredentials` on all URL error paths, and `dist/commands/workflow/decisions.js` is rebuilt.
    - Task 12: Both rewritten Group 2 tests in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` assert `--from-settled=` for Design Step 10 and Plan Step 7 (preserving all other assertions) and pass.
- **Taken over & Unproven (from group test-first audits):**
  - *Taken over (3, all checked against `DONE WHEN` and `Derived Test Matrix`, no gaps):* Task 9 took over Task 4's `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it` (replacing only the broken `.at(-1)` row selector); Task 12 took over Task 5's `design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary` and Task 6's `plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary` in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` (replacing only the three superseded inline-flag assertions with `--from-settled=`).
  - *Unproven (1, owner answers once at end of build):* Task 4 `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it` (`vacuous` in `build-tests-green-1-2.md` after Task 9 takeover).
- **Cross-group integration verified:**
  - *Engine CLI (`--from-settled`, `validateEvidence`, `SETTLE_POINTS`) ↔ Workflows:* Design Step 10 and Plan Step 7 write `{phase}-settled-{RUN}.md` under `## Settled questions` with verbatim question, `Settled:`, `Step:`, `Goal:` (step 6), `Reason:`, and `Evidence:`, matching `settledQuestionEntries` in `decisions.ts` (which validates all entries via `lineFlag`, `validateEvidence` including URL credential/whitespace rejection with redaction, and `stepFlags` before writing any row, and derives repo-relative `artifact` from `--from-settled`). Direct CLI flags remain intact for existing callers.
  - *Workflows ↔ Update prompts & Telemetry:* `## Settled questions` produced by Design Step 10 and Plan Step 7 feeds `bkit-design-update.md` (step 10) and `bkit-plan-update.md` (step 17) to convert questions into assumption bullets; Plan Step 7 passes `Invocation id: {UPDATE_INVOCATION}` on both initial and plan-check retry `@bkit-plan-update` dispatches; Design Step 12 sub-step 8 and Plan Step 8 sub-step 8 feed post-close overrides of `design.questions` / `plan.questions` items under `## Decisions Taken Without You` into `bkit-design-update.md` (step 9) and `bkit-plan-update.md` (step 16).
  - *Summary & Ship roll-up ↔ Workflows:* `workflows summary --workflow=design` reads `design-v3-organised.md`, `workflows summary --workflow=plan --plan={PLAN_FINAL}` reads `{PLAN_FINAL}`, `choiceLine` renders settle-point rows with `Answer after close to override.`, `buildSummary` keeps settled rows at `PASS`, and ship's `featureRows` rolls up `"plan"` rows alongside `"design"`, `"build"`, and `"debug"`.
  - *Audit suites, mirrors & `dist/`:* `counter-prose-audit.test.ts` validates `[...ASK_POINTS, ...SETTLE_POINTS]` while `counters.ts` `askPoint` remains strictly `ASK_POINTS`; shared clauses, snapshots, all five host mirrors, and `dist/` are in sync.
- **Decision records:** Checked via `node dist/cli.js decisions answers`:
  - `docs/plans/202612/logs/1137-orchestrators-settle-open/build-decision-1-1.md`: `status: DECIDED`, Q1 Task 4 `Fix now` (`by: headless`, `assumed: false`, `fixTask: 9`) — resolved by Task 9.
  - `docs/plans/202612/logs/1137-orchestrators-settle-open/build-decision-1-2.md`: `status: DECIDED`, Q1 Task 10 `Fix now` (`by: headless`, `assumed: false`, `fixTask: 12`) — resolved by Task 12.
- **Text ceiling (`scripts/gate/bkit-text-ceiling.json`):** Checked via `git diff origin/dev...HEAD -- ':(glob)**/bkit-text-ceiling.json'`. Both `prompts` (`84040 → 84267`, `"1137: Decision order open-questions and settled-questions clauses in design/plan prompts"`, commit `5008ee81f`) and `workflows` (`56163 → 56579`, `"1137: settle open questions by Decision order in bkit-design Step 10 and bkit-plan Step 7"`, commit `19ce3ec6a`) carry owner-approved `reason` updates → no gap. Live check passes at exact ceilings (`prompts 84267, workflows 56579`).
- **Verification checks run (every command run after verifying 1-minute load < 10 via `sysctl -n vm.loadavg`):**
  - Unit tier (`pnpm exec vitest run` on 11 named test files, load `8.49`): `.bkit/core/engine/commands/workflow/decisions.test.ts` (202), `.bkit/core/engine/commands/workflow/summary.test.ts` (112), `.bkit/core/engine/commands/workflow/workflows.test.ts` (267), `.bkit/core/engine/audits/workflows/question-option-format.test.ts` (77), `.bkit/core/engine/tools/instructions.test.ts` (147), `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` (394), `.bkit/core/engine/tools/cli-doc.test.ts` (7), `.bkit/core/engine/render/trackers.test.ts` (110), `.bkit/core/engine/render/hosts.test.ts` (148), `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` (81), `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` (19) — **11/11 files, 1,564/1,564 tests passed** (exit 0).
  - `pnpm bkit:text:ceiling check` (load `7.79`) — exit 0 (`ok — prompts 84267, workflows 56579`).
  - `pnpm bkit:check:dist` & `pnpm tsx .bkit/core/engine/cli.ts check` (load `7.79`) — exit 0 (`0 write(s) would occur.`).
  - `pnpm instructions:show open-questions-decision-order` & `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (load `8.12`) — exit 0 (lists all 4 writer prompts, no pending sync).

## Identified Gaps Log

None
