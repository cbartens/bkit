Verdict: FAIL
Failures: 1
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (`TASK GROUP 1`, `TASK GROUP 2`, `TASK GROUP 3`).

## Integration Gaps

1. **Group 1 (`TASK 1` / `build-decision-1-1.md`) and Group 3 (`TASK 6`) conflict on `scripts/gate/bkit-text-ceiling.json` in `.bkit/core/prompts/bkit-build-plan-verify.md:106` (`Fixable: false`):**
   - Group 1 (`TASK 1`) and `build-decision-1-1.md` intentionally used the bare filename `bkit-text-ceiling.json` so `.bkit/core/engine/audits/templates/template-path-refs.test.ts` (which forbids any shipped workflow or prompt line from naming `scripts/`) stayed green with no `ALLOWED` opt-out.
   - Group 3 (`TASK 6`) added `-- scripts/gate/bkit-text-ceiling.json` to `.bkit/core/prompts/bkit-build-plan-verify.md:106` and locked that literal pathspec in its Group 3 `TEST FIRST` test at `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:3771-3777` (`expect(bullet).toContain("-- scripts/gate/bkit-text-ceiling.json")` and `expect(bullet).toMatch(/git diff\b[^.\n]*--\s+scripts\/gate\/bkit-text-ceiling\.json/)`).
   - As a result, `.bkit/core/engine/audits/templates/template-path-refs.test.ts` fails 1 of 52 tests (`no workflow or prompt names a template path > .bkit/core/prompts/bkit-build-plan-verify.md names no template path` at line 237: `106: scripts/`).
   - In `build-decision-1-3.md`, the owner explicitly directed Option 1 (`use portable git pathspec instead of scripts/ opt-out`), rejecting a `scripts/` opt-out in `template-path-refs.test.ts`. However, switching line 106 to a portable git pathspec breaks TASK 6's locked `TEST FIRST` test at `workflow-shape.test.ts:3771-3777`, which no holistic remediation step can edit (`bkit steps finish` rejects edits to locked planned tests with exit 11), and the plan neither specifies the portable pathspec nor includes a takeover task to rewrite the locked TASK 6 test. Closing this gap requires a takeover task / plan revision (`Fixable: false`).

## Previously Attempted

- `docs/plans/202612/logs/1215-verifiers-flag-owner/build-plan-verify-1-1.md` (Group 1, attempt 1): `FAIL`, 1 `Fixable: false` gap on TASK 1 (bare `bkit-text-ceiling.json` vs `scripts/gate/bkit-text-ceiling.json`).
- `docs/plans/202612/logs/1215-verifiers-flag-owner/build-decision-1-1.md`: Q1 answered `A) Accept` (`by: headless`, `assumed: true`).
- `docs/plans/202612/logs/1215-verifiers-flag-owner/build-plan-verify-holistic-1-1.md` (Holistic, attempt 1, before Challenge round 1): `PASS`, `Tasks: 1`, `Groups Verified: 1 of 1`.
- `docs/plans/202612/logs/1215-verifiers-flag-owner/build-decision-1-2.md`: Q1 answered `B) Fix now` (`fixTask: 5`) for Challenge round 1 former TASK 5; subsequently re-graded LOW by the owner on 2026-12-14 and moved to `Out of Scope` and `docs/deferrals.jsonl`.
- `docs/plans/202612/logs/1215-verifiers-flag-owner/build-plan-verify-2-1.md` (Group 2, attempt 1): `PASS`, `Tasks: 2, 3, 4`.
- `docs/plans/202612/logs/1215-verifiers-flag-owner/build-plan-verify-holistic-1-2.md` (Holistic, attempt 2, before Challenge round 2): `PASS`, `Tasks: 1, 2, 3, 4`, `Groups Verified: 2 of 2`.
- `docs/plans/202612/logs/1215-verifiers-flag-owner/build-plan-verify-3-1.md` (Group 3, attempt 1): `FAIL`, 1 `Fixable: false` gap on TASK 5 (locked Group 2 test at `workflow-shape.test.ts:3717-3727` unchanged), `Tasks: 6`; noted `template-path-refs.test.ts` failure (not logged in Group mode per Step 6).
- `docs/plans/202612/logs/1215-verifiers-flag-owner/build-decision-1-3.md`: Q1 answered `A) Accept` (`by: owner`, `assumed: false`) for TASK 5, with owner note choosing Option 1 (`use portable git pathspec instead of scripts/ opt-out`) for `template-path-refs.test.ts`.
- No `build-plan-gaps-remediate-*-log.md` files exist.

## Notes

- **TASK 1 (Group 1):** Satisfied. `.bkit/core/prompts/bkit-build-plan-verify.md:106` carries the step 9 ceiling bullet naming `bkit-text-ceiling.json` (plus `-- scripts/gate/bkit-text-ceiling.json` added by TASK 6), `reason`, the lowered case (`A lowered ceiling is no gap.`), and the unchanged-file case (`and a task needing a raise with the file unchanged, keep their gap status.`). Group 1's bare-filename deviation is accepted by `docs/plans/202612/logs/1215-verifiers-flag-owner/build-decision-1-1.md` (`bkit decisions answers` Q1 `Accept (assumed)`, `by: headless`, `assumed: true` — assumed, not the owner's acceptance).
- **TASK 2 (Group 2):** Satisfied. `.bkit/core/prompts/bkit-build-plan-verify.md:87` exempts a reason-carrying ceiling raise in Step 7 using `bkit-text-ceiling.json`, `` `reason` ``, and `no gap` (never `not a gap`, preserving `group-mode verify logs no gap for a test the group gate runs`), and passes `holistic integration step exempts a reason-carrying ceiling raise` (`workflow-shape.test.ts:3717-3727`).
- **TASK 3 (Group 2):** Satisfied. `.bkit/core/prompts/bkit-build-plan-verify.md:106` states `A lowered ceiling is no gap.` in its own sentence apart from `A raise with no \`reason\` change, and a task needing a raise with the file unchanged, keep their gap status.`, and passes `verify's ceiling bullet says a lowered ceiling is no gap` (`workflow-shape.test.ts:3729-3738`).
- **TASK 4 (Group 2):** Satisfied. `.bkit/core/prompts/bkit-build-plan-verify.md:106` retains `not shown whole` and `` `git diff` `` for partial-diff lookup, matching `.bkit/core/engine/commands/workflow/context.ts:1003-1005`, and passes `verify reads the ceiling record from git when a partial diff leaves it out` (`workflow-shape.test.ts:3740-3744`).
- **TASK 5 (Group 3):** Satisfied. `.bkit/core/prompts/bkit-build-plan-verify.md:87` reads `A \`reason\` change in \`bkit-text-ceiling.json\` is no gap (apply Step 9's ceiling rule).`, pointing to Step 9's ceiling rule while preserving `bkit-text-ceiling.json`, `` `reason` ``, and `no gap` (and no `not a gap`), and passes `holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet` (`workflow-shape.test.ts:3746-3769`). The Group 3 gap on the unchanged locked Group 2 test (`workflow-shape.test.ts:3717-3727`) is explicitly accepted by the owner in `docs/plans/202612/logs/1215-verifiers-flag-owner/build-decision-1-3.md` (`bkit decisions answers` Q1 `Accept — the owner's choice (owner, 2026-12-14)`, `by: owner`, `assumed: false`) and recorded in `docs/decisions.jsonl` (`1215-accept-task-5-locked-group-2-test`).
- **TASK 6 (Group 3):** Literal `DONE WHEN` and `TEST FIRST` satisfied (`workflow-shape.test.ts:3771-3777` passes; line 106 triggers on `partial diff coverage`, notes `not shown whole` truncates, scopes `git diff` with `<range> -- scripts/gate/bkit-text-ceiling.json`, omits `origin/dev`, preserves Task 4's test, and keeps all mirrors, `.bkit/instructions.md`, and the word ceiling in sync), but its `-- scripts/gate/bkit-text-ceiling.json` pathspec breaks `.bkit/core/engine/audits/templates/template-path-refs.test.ts` and conflicts with Group 1's `build-decision-1-1.md` and the owner's `build-decision-1-3.md` Option 1 directive — logged under `Integration Gaps` and `Identified Gaps Log` at `Fixable: false`.
- **Ceiling record (`scripts/gate/bkit-text-ceiling.json`):** `prompts.ceiling` lowered from `84102` to `84100` (`workflows.ceiling` unchanged at `56337`, both `reason` fields unchanged). Lowering needs no owner (`lower`, not `update`), so no gap.
- **Decision record `build-decision-1-2.md`:** Recorded `Fix now` (`by: headless`, `assumed: false`, `fixTask: 5`) for Challenge round 1's former TASK 5; later re-graded LOW by the owner on 2026-12-14 under `.agents/rules.md` Project Rules § Threat model and deferred in `docs/deferrals.jsonl` (`reason: low-severity`).
- **Host mirrors & `.bkit/instructions.md`:** All five host mirrors (`.claude/agents/bkit-build-plan-verify.md`, `.cursor/agents/bkit-build-plan-verify.md`, `.opencode/agents/bkit-build-plan-verify.md`, `.codex/agents/bkit-build-plan-verify.toml`, `.agents/plugins/bkit/agents/bkit-build-plan-verify.md`), `.bkit/version`, and `.bkit/instructions.md` (`#### bkit-build-plan-verify`) match `.bkit/core/prompts/bkit-build-plan-verify.md` verbatim.
- **Test-first audits:** `build-tests-green-1-1.md`, `build-tests-green-2-1.md`, and `build-tests-green-3-1.md` all report `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, with no `Taken over`, `Updated tests`, or `Already landed` sections; all five planned tests (Tasks 2–6) went `red` → `passed`.
- **Mandatory tasks:** All six `Derived Test Matrix` rows map 1:1 to Tasks 1–6 (Task 1 is `n/a` agent-read wording; Tasks 2–6 unit tests exist and pass). All `Documentation Updates` rows are `None`. `docs/observability.md` does not apply (no logging paths changed). Existing broken test `.bkit/core/engine/audits/templates/template-path-refs.test.ts` is logged as the `INTEGRATION` gap above.
- **Live checks run (all gated by `uptime` 1-minute load < 10: `9.23` / `9.93` before static checks, `9.83` before unit tests):**
  - `pnpm bkit:text:ceiling check`: exited 0 (`[bkit:text:ceiling] ok — prompts 84100, workflows 56337`).
  - `node dist/cli.js check`: exited 0 (`[bkit-check] 0 write(s) would occur.`).
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`: exited 0 with no output (zero findings).
  - Unit tier (`pnpm exec vitest run .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/templates/template-path-refs.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/audits/workflows/local-gate-audit.test.ts`): exited 1 — 4 passed, 1 failed (5 files); 677 passed, 1 failed, 3 skipped (681 tests):
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: 378 passed.
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`: 54 passed.
    - `.bkit/core/engine/tools/instructions.test.ts`: 145 passed (including `has no findings` and `sync has nothing left to rewrite`).
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: 52 total (49 passed, 3 skipped).
    - `.bkit/core/engine/audits/templates/template-path-refs.test.ts`: 52 total (51 passed, 1 failed — `.bkit/core/prompts/bkit-build-plan-verify.md names no template path`: `106: scripts/`).
- **Diff items outside task fields (`tmp/bkit-diff-1215-verifiers-flag-owner.md`):** `.bkit/instructions.md` carries synced wording updates for `Close squash`, `bkit-build`, and `bkit-build-plan-current`; `DETAILS.md` and `docs/capabilities.md` carry regenerated symbol counts; `.bkit/friction.jsonl`, `docs/deferrals.jsonl`, and `docs/decisions.jsonl` hold workflow-appended ledger rows.

## Identified Gaps Log

INTEGRATION: Group 1 (TASK 1 / build-decision-1-1.md) and Group 3 (TASK 6) conflict on scripts/gate/bkit-text-ceiling.json in .bkit/core/prompts/bkit-build-plan-verify.md:106 — TASK 6 added -- scripts/gate/bkit-text-ceiling.json (locked by workflow-shape.test.ts:3771-3777), which fails .bkit/core/engine/audits/templates/template-path-refs.test.ts:237 (106: scripts/); implementing the owner's build-decision-1-3.md Option 1 directive (use portable git pathspec instead of scripts/ opt-out) requires choosing the portable pathspec and adding a takeover task so the tests step can rewrite the locked TASK 6 test in workflow-shape.test.ts:3771-3777 — Fixable: false
