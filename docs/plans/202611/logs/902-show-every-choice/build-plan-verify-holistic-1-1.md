Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4 (the plan has 4 groups: Group 1 Tasks 1-3, Group 2 Tasks 4-7, Group 3 Tasks 8-10, Group 4 Tasks 11-13).

## Integration Gaps

1 integration gap.

- The decision ledger does not match what was built. Groups 1 and 2 built the choice record as the existing `decision-answer` row, per the brief's `Deviations`. Three ACTIVE rows in `docs/decisions.jsonl` still describe the planned `auto-decision` design: `902-auto-decision-status-row`, `902-apply-headless-point-flag` and `902-ship-rollup-own-status-file`. They describe an `auto-decision` type, a `needsConfirm` field, `apply --by=headless` writing the decision file, and `parseDecisionItems`. The code has none of these. The shipped contract in `.bkit/core/.bkit/workflows.md:315` documents the `decision-answer` shape. A later agent that reads the ledger would expect a row type that does not exist. The fix is mechanical, because the Deviations already decide the shape, so it is `Fixable: true`.

The engine, summary, workflow lines and docs work together, which closes every other cross-group boundary:

- **Engine record (Group 1) and summary renderer (Group 2):** `choiceRowsOf` (`summary.ts`) reads `decision-answer` rows that have `point`, `question` and `chose`. That is exactly what `decisions record` (`decisions.ts:685-719`) and `apply --by=headless` (`decisions.ts:818-832`) write. `choiceLine` reads `artifact ?? file`, because a record row carries `artifact` and a headless row carries `file`.
- **Other readers of `decision-answer`:** the decision-file fold (`open-decision.ts:175-184`) and the `tests.ts:998` reader key on `typeof r.file === "string"`, so record rows, which have no `file`, never leak into a decision file's fold.
- **Workflow lines (Group 2) and engine flags (Group 1):** the build line uses `--point={PAUSE_POINT}`. The debug `set --` block passes `--point=debug.fix|debug.soak`, `--question`, the optional quoted `--artifact` and `--chose`/`--reason`. The design line uses `--from-grill` under the `- **If** nobody was asked →` arm. Task 8's tests run each exact line through `dist/cli.js` under `BKIT_RUNTIME=GITHUB_ACTION`, and they pass.
- **Ship roll-up (Group 2) and existing ship rows:** `featureRows` keeps only design, build and debug choice rows from before ship started (`workflows.ts:2265-2276`). Ship's own `pending --defer` and `--by=owner` rows carry no `point`, so they are not listed as choices. `stateAtShip` folds those rows through `decisionItems`. The legacy path skips an item that a row already covers. Both the row and the legacy item key on `file` + `q`, and both paths are repo-relative, from `path.resolve(ctx.cwd, flags.file)` and from `rel(path.join(logDir, f))`.
- **Docs (Group 3) and code:** `.bkit/core/.bkit/workflows.md` (event row, `Recorded and shown`, Accept (assumed), Grill and Confirm Assumed Items rows), `.bkit/core/.bkit/cli.md`, `docs/testing.md` and `.bkit/instructions.md` match the code, as checked claim by claim in `build-plan-verify-3-4.md`. Group 4 changed only `docs/plans/**` (`git diff --stat 089a21ba0 HEAD`). The last `dist/` commit and the last engine-source commit are both `a6540a92b`. The last commit to the workflow sources and the last to the mirrors are both `79523ba4c`.

## Previously Attempted

None for the holistic scope. Group-level reports: `build-plan-verify-1-1.md` (CONCERNS, 2 gaps) and `-1-2.md` (PASS); `-2-1.md` (CONCERNS, 5 gaps) and `-2-2.md` (PASS); `-3-1.md`, `-3-2.md` and `-3-3.md` (CONCERNS, 1 gap each, all on Task 9 docs) and `-3-4.md` (PASS); `-4-1.md` (PASS). Every group-level gap is closed in the current code.

## Notes

- **Deviations:** the plan was judged under the briefs' `Deviations`. Plan currency FAILED (`build-plan-current.md`, advisory per the caller), and the plan was not revised. So the plan's `auto-decision` row is read as the extended `decision-answer` row, `OWN_VERB_TYPES` as `ENGINE_ROW_TYPES`, `appendLine` as `appendLocked`, `parseDecisionItems` as `decisionItems`, and the seven `ASK_POINTS` as eight (`build.holistic` is classified in `RECORD_LINE`). Test names that still say `auto-decision` are as planned.
- **Tests I ran in this worktree:**
  - One `vitest run` over 12 named files passed (12 files, 1450 tests): `decisions.test.ts`, `status.test.ts`, `run-facts.test.ts`, `summary.test.ts`, `workflows.test.ts`, `owner-wait-rows.test.ts`, `status-holes.test.ts`, `workflow-shape.test.ts`, `trackers.test.ts`, `instructions.test.ts`, `cli-doc.test.ts` and `counter-prose-audit.test.ts` (left untouched on purpose, per the caller).
  - `pnpm bkit:test:file .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: 9/9 passed.
  - `pnpm bkit:test:file .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`: 23/23 passed.
  - `pnpm typecheck`: exit 0.
  - `pnpm test:harvest`: 77 passed, 0 failed.
- **Checks I did not run:** `bkit:gate:static-unit-integration` (rules § Local tests forbid `bkit:gate:*` runs), `bkit check` (it writes `.bkit/advisories.md`) and `bkit:graph:check`. For these I rely on `build-plan-verify-3-4.md` and `build-plan-tasks-3-log.md`. Their inputs have not changed since: Group 4 touched only `docs/plans/**`. The slop finding in `.bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts:176` is baseline, as the caller states and as attempts 3-1 to 3-4 showed (`SLOP_BASE_REF=8a140eaec…` delta `added: 0`).
- **Tasks 1-13 are each satisfied:** every `DONE WHEN` test exists and passes, and every named check holds (see the group reports for the per-task evidence; I re-ran their test files above). Task 7's precondition (#911 on `dev`, `b46431c0d`) holds. The `ship.merge goes only to the Failure Path` guard passes.
- **Derived Test Matrix:** every row maps to a named test in exactly one task's `TEST FIRST`/`DONE WHEN`. Rows 169-171 map to Tasks 11-13, which took over Task 6's rewritten debug tests.
- **Mandatory tasks:**
  - Broken tests were fixed in the task that broke them: the `apply --by=headless` cases and `assumed()` (Task 3), `planned-test-lock.integration.test.ts` (Group 1 remediation), harvest `MARK_ROWS` parity (Task 1), and the render snapshots (Tasks 6-7).
  - Observability: refusals go through `CommandError`, which the dispatcher prints as `${logTag(noun)} {message}` on stderr (`lib.ts:992-993`), so the prefix is `[bkit-decisions]`, per `docs/observability.md` § Log Format.
  - Every `Documentation Updates` row is done, except the content of the `docs/decisions.jsonl` rows (the gap above).
- **Test-first audit:** no holistic audit report was supplied, so step 8 had nothing to decide. The group audits (`build-tests-green-*-*.md`) all report `Enforced: true` and `Gaps: 0`. The taken-over tests (Tasks 11-13) were judged in `build-plan-verify-4-1.md`.
- **Decision records:** none was supplied (`build-decision-*.md` does not exist), so no gap is accepted by one.
- **Observations, not gaps (no `DONE WHEN` gates them):**
  - The ship state lines read `Not confirmed at ship, written as a needs-decision deferral.` and `Rejected by you at ship, written as a needs-decision deferral.` The plan's Concrete Example has `Not confirmed (Recommended: none — only you can accept it); written as …`, and decision row `902-wording-follows-895-default-line` still names that wording. `build-plan-verify-2-1.md` already judged this not a gap.
  - The legacy ship line (`summary.ts`, `unconfirmedItems` legacy map) says `…; each is a needs-decision deferral.` for one item. That is different wording from `stateAtShip` for the same state.
  - The design concern reads `{n} grill answer(s) assumed without the owner`, without the planned `(confirm at the plan's Acceptance Scenario box)`. The grill line itself carries that pointer.
  - The out-of-plan prose cuts in `bkit-build.md`, `bkit-debug.md`, `bkit-design.md` and `bkit-ship.md` were made to meet the `bkit:text:ceiling` gate (workflows ceiling 56692 → 56689). `build-plan-verify-2-1.md` already noted them.
  - The plan's Suggested Scope Expansion row 2 still applies: a resumed `From: summary` pause sets `PAUSE_POINT` = `build.summary` and exits 2. The defect predates this build and is out of scope.

## Identified Gaps Log

Gap count: 1
INTEGRATION: Group 1 (Tasks 1, 3) and Group 2 (Task 5) built the choice record as the existing `decision-answer` row (brief § Deviations), but the ACTIVE `docs/decisions.jsonl` rows written for this plan (Documentation Updates row `docs/decisions.jsonl`) still record the unbuilt design: `902-auto-decision-status-row` (an `auto-decision` row type with `needsConfirm`, `status row --type=auto-decision` refused), `902-apply-headless-point-flag` (appends `auto-decision` rows, then writes the decision file; `needsConfirm` = assumed) and `902-ship-rollup-own-status-file` (`featureRows` = `auto-decision` events, state at ship through `parseDecisionItems`); the code has no `auto-decision` type (`decisions.ts` `record` and `apply --by=headless` append `decision-answer` rows with `assumed`, `apply --by=headless` writes no decision file, `summary.ts` `stateAtShip` reads `decisionItems`, `workflows.ts` `summaryVerb` filters `decision-answer` rows with a `point`), and `.bkit/core/.bkit/workflows.md:315` documents the `decision-answer` shape; append updated rows under the same three keys with `bkit ledgers append` describing the `decision-answer` shape as built — Fixable: true
