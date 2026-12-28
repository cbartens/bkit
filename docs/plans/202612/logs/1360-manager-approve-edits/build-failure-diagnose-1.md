Verdict: PASS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

NORMAL — The failure is localized to a single deterministic Oxlint violation at `.bkit/core/engine/commands/workflow/step-table.test.ts:160:11` with an exact, conflict-free fix already proven on local `dev` (`854c4d545`).

## CI Run

NOT CHECKED: failure occurred in a local Step 12 gate run (`docs/plans/202612/logs/1360-manager-approve-edits/run-tests-1.md`, `source: "local"` in `status.jsonl`); no remote CI run is involved.

## Prior Attempts Reviewed

None

## Prior Knowledge

- `612-test-lint-oxlint-type-aware` (`docs/decisions.jsonl`): Test files are linted by Oxlint with `oxlint-tsgolint` running five test-quality rules (`vitest/no-conditional-in-test` included) as errors with no baseline and no ignore list — applied as ruling out any linter opt-out or `.oxlintrc.json` change and requiring a direct fix in `.bkit/core/engine/commands/workflow/step-table.test.ts`.
- `docs/knowledge.jsonl` (159 active rows, `coverage.status: clean`, `nextCursor: null`): no matching entry.
- Reverted-commit scan on `.bkit/core/engine/commands/workflow/step-table.test.ts` (full non-shallow history, corroborated against positive control `git log --grep=Revert -n 3`): no reverted commits.

## Related Issues

- #1369 — Step 15 automatic pre-fix test replay and test-proof review (CLOSED) — https://github.com/cbartens/bkit/issues/1369
- #612 — Adopt a linter for test files (@vitest/eslint-plugin) (CLOSED) — https://github.com/cbartens/bkit/issues/612

## Failures

Single static-gate failure in `run-tests-1.md` (`pnpm bkit:gate:static-unit-integration` → `pnpm bkit:gate:static` → `pnpm lint`):

- `oxlint` (`vitest(no-conditional-in-test)`) reported 0 warnings and 1 error across 420 files in `.bkit/core/engine`:
  - `.bkit/core/engine/commands/workflow/step-table.test.ts:160:11`: `position.step === "build-plan-gaps-remediate-holistic" ? 10 : position.number;` inside `it("workflow progress runProgress all workflow numbers", ...)`.
- `pnpm typecheck` (`tsc --noEmit && pnpm bkit:typecheck:tests`) passed immediately before `pnpm lint`; remaining static checks (`format:check`, `format:tables:check`, `bkit:lint:prose`, `bkit:slop:delta`) and unit/integration tiers did not execute because `bkit:gate:static` exited 1 at `pnpm lint` (confidence is capped to the static `typecheck` and `lint` stages until Step 12 re-runs).

## Root Cause

- **Proximate cause:** Line 160 of `.bkit/core/engine/commands/workflow/step-table.test.ts` places a ternary expression (`position.step === "build-plan-gaps-remediate-holistic" ? 10 : position.number`) directly inside the `it("workflow progress runProgress all workflow numbers", ...)` test body. `.oxlintrc.json` enables `vitest/no-conditional-in-test: "error"` for all `**/*.test.ts` files (`612-test-lint-oxlint-type-aware`), which flags any conditional expression inside a test callback.
- **Origin and contributing factors:**
  1. Commit `01d6c55c9` (`feat(1369-step-15-automatic): automatic pre-fix test replay and test-proof review at Step 15`, landed locally on `dev` under `#1369`) introduced lines 158–161 in `.bkit/core/engine/commands/workflow/step-table.test.ts`.
  2. Branch `feat/1360-manager-approve-edits` merged `dev` at commit `8c5051e09` (`81060890e Merge branch 'dev' into feat/1360-manager-approve-edits`), inheriting `01d6c55c9` before local `dev` subsequently fixed this exact lint violation in commit `854c4d545` (`fix(1369): extract expectedProgressStep helper to clear oxlint no-conditional-in-test`).
  3. `#1360` made no edits to `.bkit/core/engine/commands/workflow/step-table.test.ts` (`git diff dev...HEAD -- .bkit/core/engine/commands/workflow/step-table.test.ts` is empty). Earlier group and holistic gates ran `pnpm bkit:gate:changed`, which only lints files changed on the branch, so the inherited lint failure surfaced only when Step 12 ran full-repo `pnpm bkit:gate:static-unit-integration`.
- **Decision record checked:** `bkit decisions answers --file=docs/plans/202612/logs/1360-manager-approve-edits/build-decision-1-4.md` holds only Q1 (`Fix now` by `owner`, `fixTask: 19`, approving `scripts/gate/bkit-text-ceiling.json` for Group 5) and does not affect `step-table.test.ts`.

## Rot Signals

None

## Recommended Remediation

1. **Priority 1 — Extract `expectedProgressStep` helper in `.bkit/core/engine/commands/workflow/step-table.test.ts`** (non-sensitive unit test file; matches local `dev` commit `854c4d545` byte-for-byte so future merge/rebase onto `dev` has zero conflict; decided by `Decision order` step 2 — existing `dev` fix `854c4d545` and `612-test-lint-oxlint-type-aware` — and step 5 — minimal moving parts with no linter suppression):
   - Above `describe("workflow progress", () => {` (after line 93, `const setUp = ...;`), add:
     ```ts
     function expectedProgressStep(position: { step?: string; number: number }): number {
       return position.step === "build-plan-gaps-remediate-holistic" ? 10 : position.number;
     }
     ```
   - At lines 159–160 inside `it("workflow progress runProgress all workflow numbers", ...)`, replace:
     ```ts
     const progressStep =
       position.step === "build-plan-gaps-remediate-holistic" ? 10 : position.number;
     ```
     with:
     ```ts
     const progressStep = expectedProgressStep(position);
     ```
   - Do **not** modify `.oxlintrc.json` or add any disable comment (`Fix code not gates`, `612-test-lint-oxlint-type-aware`).

## Out-of-Scope Recommendations

None

## Blast Radius

Localised — Editing `.bkit/core/engine/commands/workflow/step-table.test.ts` adds a file-local test helper and changes no production source, exported symbol, public contract, `dist/` output, or lint configuration.

## Suggested Tests

No new test case is needed. Existing test `workflow progress runProgress all workflow numbers` (and the top-level holistic `runProgress` test at lines 20–45) in `.bkit/core/engine/commands/workflow/step-table.test.ts` already asserts every workflow step's percentage and progress line; re-running that file under Vitest confirms the helper preserves identical assertions.

## Verification Commands

1. Targeted Oxlint check on the modified test file:
   ```bash
   pnpm exec oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/step-table.test.ts
   ```
2. Targeted Vitest run on the modified test file:
   ```bash
   pnpm bkit:test:file .bkit/core/engine/commands/workflow/step-table.test.ts
   ```
3. Full engine test lint check:
   ```bash
   pnpm lint
   ```
4. Remediator verification command (`bkit tests changed --fallback=bkit:gate:static-unit`), followed by Step 12 re-running `pnpm bkit:gate:static-unit-integration`.

## Hypotheses

### Hypothesis 1: Branch `#1360` changes introduced the `vitest(no-conditional-in-test)` error at `step-table.test.ts:160:11`

#### Reason

Step 12 (`run-tests-1.md`) failed on `oxlint` `vitest(no-conditional-in-test)` at `.bkit/core/engine/commands/workflow/step-table.test.ts:160:11` after `#1360`'s task groups completed. The first check is whether `#1360` modified that test file.

#### Act

Ran `git diff dev...HEAD -- .bkit/core/engine/commands/workflow/step-table.test.ts` and `git blame -L 150,170 .bkit/core/engine/commands/workflow/step-table.test.ts`.

#### Observe

```text
warning: dev...HEAD: multiple merge bases, using 8c5051e0947c1daa9e5086a675a09e34f07ebc50
```
(Empty diff for `.bkit/core/engine/commands/workflow/step-table.test.ts`.)

```text
01d6c55c9 (Christian Bartens 2026-12-28 09:10:26 +1000 158)         const result = runProgress({ workflow, step: position.step, number: position.number });
01d6c55c9 (Christian Bartens 2026-12-28 09:10:26 +1000 159)         const progressStep =
01d6c55c9 (Christian Bartens 2026-12-28 09:10:26 +1000 160)           position.step === "build-plan-gaps-remediate-holistic" ? 10 : position.number;
01d6c55c9 (Christian Bartens 2026-12-28 09:10:26 +1000 161)         expect(result.percent).toBe(Math.round((100 * progressStep) / totals[workflow]));
```

#### Result

REFUTED — `#1360` never touched `.bkit/core/engine/commands/workflow/step-table.test.ts`; lines 158–161 came from commit `01d6c55c9` (`#1369`).

### Hypothesis 2: Line 160 is a pre-existing `vitest/no-conditional-in-test` violation inherited from `dev` commit `01d6c55c9` (`#1369`) before `dev` fixed it in `854c4d545`

#### Reason

Commit `01d6c55c9` added the ternary at line 160, while earlier `#1360` gates ran `bkit:gate:changed` (scoped to changed files only) and Step 12 ran full-repo `pnpm lint`. Checking local `dev` history and reproducing targeted `oxlint` confirms both the violation and whether `dev` already resolved it.

#### Act

Ran targeted `pnpm exec oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/step-table.test.ts`, inspected `git log --oneline origin/dev..dev`, and ran `git show 854c4d545`.

#### Observe

```text
  × vitest(no-conditional-in-test): Avoid having conditionals in tests.
     ╭─[.bkit/core/engine/commands/workflow/step-table.test.ts:160:11]
 159 │         const progressStep =
 160 │           position.step === "build-plan-gaps-remediate-holistic" ? 10 : position.number;
     ·           ─────────────────────────────────────────────────────────────────────────────
 161 │         expect(result.percent).toBe(Math.round((100 * progressStep) / totals[workflow]));
     ╰────
  help: Replace conditionals with separate test cases for each branch to keep tests deterministic and easy to understand.

Found 0 warnings and 1 error.
Finished in 157ms on 1 file with 5 rules using 10 threads.
```

```text
commit 854c4d545ad55c39c6676b5020e472f16b421be3
Author: Christian Bartens <cbartens@users.noreply.github.com>
Date:   Mon Dec 28 09:51:19 2026 +1000

    fix(1369): extract expectedProgressStep helper to clear oxlint no-conditional-in-test

+function expectedProgressStep(position: { step?: string; number: number }): number {
+  return position.step === "build-plan-gaps-remediate-holistic" ? 10 : position.number;
+}
...
-        const progressStep =
-          position.step === "build-plan-gaps-remediate-holistic" ? 10 : position.number;
+        const progressStep = expectedProgressStep(position);
```

#### Result

CONFIRMED — `feat/1360-manager-approve-edits` merged `dev` at `8c5051e09` (including `01d6c55c9` but prior to `854c4d545`), leaving the single `vitest/no-conditional-in-test` error at line 160 that `854c4d545` fixes by extracting `expectedProgressStep`.
