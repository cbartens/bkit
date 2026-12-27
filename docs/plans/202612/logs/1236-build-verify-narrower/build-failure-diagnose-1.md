Verdict: PASS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

NORMAL — The failure is localised to three exact lines (`1604`, `1615`, `1625`) in `.bkit/core/engine/commands/workflow/review.integration.test.ts` with a concrete, deterministic fix and known planned-test lock mechanics.

## CI Run

NOT CHECKED: local Build Step 12 failure (`pnpm bkit:gate:static-unit-integration` in `docs/plans/202612/logs/1236-build-verify-narrower/run-tests-1.md`); no remote CI run applies.

## Prior Attempts Reviewed

None

## Prior Knowledge

- `fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing`: Replacing an empty catch with `console.error` triggers `defensive.error-swallowing` (`catchLogsOnly`), and `slop-scan.config.json` has no `defensive.empty-catch` override for `review.integration.test.ts` — applied to rule out log-only catch bodies and config overrides.
- `steps-finish-refuses-a-code-step-whose-planned-test-file-changed` (with decisions `801-planned-test-case-locked-not-file`, `1002-planned-test-lock-no-escape`, `914-blocked-line-lets-a-planned-test-change-through`): `bkit steps finish` on `CODE_STEPS` (which includes `build-failure-remediate`) exits 11 (`EXIT_TESTS_TOUCHED`) and allocates a takeover task when a locked planned test's block hash changes — applied to verify lines 1604–1628 are inside Task 16's locked test (`status.jsonl:429`, `block: 2e14b60f6af40047d91fb33df90dfaadf585f23b`).
- `template-slop-scan-no-blanket-test-exemption` (decision ledger): Test files are exempt from `tests.duplicate-mock-setup` only — applied to confirm `defensive.empty-catch` applies to `review.integration.test.ts` and must be fixed in code rather than opted out in `slop-scan.config.json`.

## Related Issues

- #1236 — Build verify: narrower re-checks and post-challenge holistic checks (open) — https://github.com/cbartens/bkit/issues/1236
- #1197 — Most task groups fail first verify; half only on docs or missed checks (open) — https://github.com/cbartens/bkit/issues/1197

## Failures

`pnpm bkit:gate:static-unit-integration` (attempt 1, `docs/plans/202612/logs/1236-build-verify-narrower/run-tests-1.md`) exited 1 inside `pnpm bkit:gate:static` at `pnpm bkit:slop:delta` (`bkit ci slop`, base `c864a31583b3e365e734776e70f0dc653efc59ff` vs working tree):

- `typecheck`, `lint` (`oxlint`, 0 warnings / 0 errors across 413 files), `format:check`, `format:tables:check`, and `bkit:lint:prose` all passed.
- `bkit:slop:delta` reported `added 6, resolved 3, worsened 0; net findings 1, net score 8.00` (3 added findings cancelled 3 resolved line-shifts; 3 net-new findings remained in one file):
  - `.bkit/core/engine/commands/workflow/review.integration.test.ts:1604` — `defensive.empty-catch` — `Found 3 empty catch blocks`
  - `.bkit/core/engine/commands/workflow/review.integration.test.ts:1615` — `defensive.empty-catch` — `Found 3 empty catch blocks`
  - `.bkit/core/engine/commands/workflow/review.integration.test.ts:1625` — `defensive.empty-catch` — `Found 3 empty catch blocks`
- All three findings are one single pattern repeated three times inside the same `it(...)` test block (`candidate selection and handover persistence reject escaping or symlinked paths`, lines 1581–1650).
- Because `bkit:gate:static` halted at `bkit:slop:delta`, `pnpm test:coverage:unit`, `pnpm bkit:test:bats`, `pnpm bkit:test:awake`, and `pnpm test:integration` did not run in `run-tests-1.md`; their current status on HEAD is unchecked until Step 12 reruns after the static gate passes.

## Root Cause

- **Proximate cause:** In `.bkit/core/engine/commands/workflow/review.integration.test.ts`, Task 16's planned test `candidate selection and handover persistence reject escaping or symlinked paths` (Group 5, added in commit `225fc5877`) wraps three `selectCandidateReview(...)` calls (lines 1604–1609, 1615–1620, and 1625–1630) in `try { const res = selectCandidateReview(...); expect(res.scope).toBe("full"); } catch { // Fail-closed throw is also acceptable. }`. In `slop-scan@0.3.0`, `defensive.empty-catch` flags any `TryStatement` with `tryStatementCount <= 2`, `catchStatements.length === 0`, and `!isDocumentedLocalFallback`. Because comments are not AST statements, all three comment-only `catch {}` blocks trigger `defensive.empty-catch`.
- **Implementation reality:** `.bkit/core/engine/commands/workflow/context.ts:1202-1219, 1574-1595` shows `selectCandidateReview` resolves paths via `resolveContainedCandidatePath` (which returns `null` without throwing), pushes `"uncontained or forbidden candidate path"` into `reasons`, skips reading uncontained `sourceFile` and writing uncontained `artifactFile`, and returns `{ scope: "full", ... }`. The `try/catch` blocks were written during `TEST FIRST` before Task 16's implementation existed so either returning `scope: "full"` or throwing would pass.
- **Contributing factors & lock constraint:**
  1. Group and holistic gates (`build-group-gate`, `build-holistic-gate`) run `pnpm bkit:gate:changed` (`scripts/gate/bkit-gate-changed.mjs`), which executes tests, oxlint, prettier, prose, and typecheck but does not run `bkit:slop:delta`. The empty catches therefore remained undetected until Step 12 (`build-run-tests`).
  2. Lines 1604–1628 are inside a **locked planned test** (not a helper): `status.jsonl:429` (`build-tests-red` Group 5) records Task 16's test `candidate selection and handover persistence reject escaping or symlinked paths` with `block: "2e14b60f6af40047d91fb33df90dfaadf585f23b"`. Because `CODE_STEPS` in `.bkit/core/engine/commands/workflow/tests.ts:835-840` includes `"build-failure-remediate"`, editing lines 1604–1628 during Step 14 causes `bkit steps finish --step=build-failure-remediate` (`steps.ts:2350-2425`) to exit 11 (`EXIT_TESTS_TOUCHED`) and allocate a takeover task (writing a `build-takeover` row and new takeover task in the plan) rather than recording `build-failure-remediate` directly. The rewrite must therefore land through that takeover task's tests step (matching Groups 2, 4, 7, and 10 of this build).
  3. `build-decision-1-5.md` (`bkit decisions answers`) contains only Q1 (`Task 32`, `by: worker`, `fixTask: 41`, already completed in Group 10) and has no owner override affecting this failure.

## Rot Signals

None

## Recommended Remediation

1. **Rewrite the three empty catch blocks in `.bkit/core/engine/commands/workflow/review.integration.test.ts` (lines 1604–1630, inside Task 16's planned test `candidate selection and handover persistence reject escaping or symlinked paths`):**
   - Replace each of the three comment-only catch clauses at lines 1607–1609, 1618–1620, and 1628–1630:
     ```ts
     } catch {
       // Fail-closed throw is also acceptable.
     }
     ```
     with a non-empty assertion on the caught value that keeps the exact dual-acceptance test semantics (either returning `{ scope: "full" }` or throwing an `Error`) while clearing `defensive.empty-catch` without triggering `defensive.error-swallowing` or `defensive.error-obscuring`:
     ```ts
     } catch (err) {
       expect(err).toBeInstanceOf(Error);
     }
     ```
   - Equivalent clean alternative (matching Task 35 at `review.integration.test.ts:3566-3571`, since `selectCandidateReview` always returns `{ scope: "full" }` on uncontained/forbidden paths rather than throwing): remove all three `try/catch` wrappers and assert `const res = selectCandidateReview(...); expect(res.scope).toBe("full");` directly. Prefer `catch (err) { expect(err).toBeInstanceOf(Error); }` if preserving identical fail-closed-throw acceptance is desired.
   - **Do NOT** put `console.error`/`console.warn` in the catch blocks (triggers `defensive.error-swallowing`) and **do NOT** edit `slop-scan.config.json` (sensitive file; forbidden by `Fix code not gates` and decision `template-slop-scan-no-blanket-test-exemption`).
2. **Planned-test lock handling (workflow orchestration note):**
   - Because lines 1604–1628 are inside Task 16's locked planned test (`status.jsonl:429`, `block: 2e14b60f6af40047d91fb33df90dfaadf585f23b`) and `"build-failure-remediate"` is in `CODE_STEPS` (`tests.ts:839`), applying step 1 during `build-failure-remediate` will cause `bkit steps finish --step=build-failure-remediate` to return exit 11 (`EXIT_TESTS_TOUCHED`) and append a takeover task + `build-takeover` row for Task 16's test.
   - Let that takeover task rewrite `candidate selection and handover persistence reject escaping or symlinked paths` through the normal takeover tests/verify flow (re-locking the test's block hash via `build-plan-tests` / `tests red` / `build-plan-verify`), then re-run Step 12 (`pnpm bkit:gate:static-unit-integration`).

## Out-of-Scope Recommendations

None

## Blast Radius

Localised — only three catch clauses inside one integration test (`candidate selection and handover persistence reject escaping or symlinked paths` in `.bkit/core/engine/commands/workflow/review.integration.test.ts`) change. No production engine code, CLI contract, schema, or other test case is affected. Build-workflow impact: modifying a locked planned test triggers the engine's planned-test lock (`EXIT_TESTS_TOUCHED` / exit 11 in `steps.ts:2350-2425`) and routes the edit through an engine-allocated takeover task; this boundary is handled by the existing takeover flow already used in Groups 2, 4, 7, and 10 of this build.

## Suggested Tests

No new test case is required; `candidate selection and handover persistence reject escaping or symlinked paths` in `.bkit/core/engine/commands/workflow/review.integration.test.ts` already covers escaping absolute/relative artifact paths, symlinked `sourceReport`, and `.bkit/.env` `sourceReport`. Confirm that test passes after updating its three catch clauses and that `bkit:slop:delta` reports 0 net-new findings.

## Verification Commands

1. Run the affected integration test file:
   ```bash
   pnpm bkit:test:file .bkit/core/engine/commands/workflow/review.integration.test.ts
   ```
2. Verify the slop delta gate passes with 0 net-new findings:
   ```bash
   pnpm bkit:slop:delta
   ```
3. Re-run Step 12's full local gate suite (including the unit, bats, awake, and integration tiers that did not execute in `run-tests-1.md`):
   ```bash
   pnpm bkit:gate:static-unit-integration
   ```

## Hypotheses

### Hypothesis 1: Lines 1604, 1615, and 1625 in `review.integration.test.ts` are net-new comment-only `catch {}` blocks inside Task 16's planned test that trip `slop-scan`'s `defensive.empty-catch` rule

#### Reason

`run-tests-1.md` reports three `added` `defensive.empty-catch` findings at `.bkit/core/engine/commands/workflow/review.integration.test.ts:1604,1615,1625`, while earlier group/holistic gates passed.

#### Act

Read `docs/plans/202612/logs/1236-build-verify-narrower/run-tests-1.md`, `.bkit/core/engine/commands/workflow/review.integration.test.ts:1581-1650`, `node_modules/slop-scan/dist/node-entry.js` (`emptyCatchRule`, `summarizeTryStatement`), `scripts/gate/bkit-gate-changed.mjs:1-120`, and ran `git grep -n "catch {" -- .bkit/core/engine/commands/workflow/review.integration.test.ts`.

#### Observe

From `run-tests-1.md`:
```
[bkit-ci] base c864a31583b3e365e734776e70f0dc653efc59ff (c864a31583b3e365e734776e70f0dc653efc59ff) vs working tree
[bkit-ci] added 6, resolved 3, worsened 0; net findings 1, net score 8.00
[bkit-ci] Net-new / worsened findings:
[bkit-ci]   added     .bkit/core/engine/commands/workflow/review.integration.test.ts:1604  defensive.empty-catch  Found 3 empty catch blocks
[bkit-ci]   added     .bkit/core/engine/commands/workflow/review.integration.test.ts:1615  defensive.empty-catch  Found 3 empty catch blocks
[bkit-ci]   added     .bkit/core/engine/commands/workflow/review.integration.test.ts:1625  defensive.empty-catch  Found 3 empty catch blocks
```

From `.bkit/core/engine/commands/workflow/review.integration.test.ts:1603-1631`:
```ts
      for (const escapingArtifact of [outsideArtifact, path.relative(cwd, outsideArtifact)]) {
        try {
          const res = selectCandidateReview({ ...input, artifact: escapingArtifact });
          expect(res.scope).toBe("full");
        } catch {
          // Fail-closed throw is also acceptable.
        }
        expect(fs.existsSync(outsideArtifact)).toBe(false);
      }

      // Symlinked sourceReport must not leak external file contents into the context artifact.
      fs.rmSync(path.join(cwd, CANDIDATE_CONTEXT), { force: true });
      try {
        const res = selectCandidateReview({ ...input, sourceReport: symlinkSourceRel });
        expect(res.scope).toBe("full");
      } catch {
        // Fail-closed throw is also acceptable.
      }
      expect(readIfExists(CANDIDATE_CONTEXT)).not.toContain("OUTSIDE_SECRET_TOKEN");

      // Gitignored secret file (.bkit/.env) must not be read into the context artifact.
      fs.rmSync(path.join(cwd, CANDIDATE_CONTEXT), { force: true });
      try {
        const res = selectCandidateReview({ ...input, sourceReport: ".bkit/.env" });
        expect(res.scope).toBe("full");
      } catch {
        // Fail-closed throw is also acceptable.
      }
      expect(readIfExists(CANDIDATE_CONTEXT)).not.toContain("BKIT_ENV_SECRET");
```

From `node_modules/slop-scan/dist/node-entry.js`:
```js
function findEmptyCatchSummaries(summaries) {
  return summaries.filter((summary) => isValidTryCatchTarget(summary) && summary.tryStatementCount <= 2 && summary.catchIsEmpty && !summary.isDocumentedLocalFallback);
}
```
```js
    catchIsEmpty: catchStatements.length === 0,
```

`git grep -n "catch {" -- .bkit/core/engine/commands/workflow/review.integration.test.ts` returned only lines 1607, 1618, and 1628. `scripts/gate/bkit-gate-changed.mjs` runs `unit/related`, `named`, `lint`, `format`, `prose`, and `types`, not `bkit:slop:delta`.

#### Result

CONFIRMED — The three flagged lines are comment-only `catch {}` blocks inside Task 16's planned test `candidate selection and handover persistence reject escaping or symlinked paths`, and `bkit:slop:delta` runs for the first time in Step 12.

### Hypothesis 2: Adding a logging statement (such as `console.error`) inside the catch blocks or opting `review.integration.test.ts` out in `slop-scan.config.json` is an acceptable fix

#### Reason

Common quick fixes for empty-catch lint rules are logging the error or adding a config override; both must be tested against repo rules and `slop-scan`'s sibling rules.

#### Act

Read `slop-scan.config.json`, `node_modules/slop-scan/dist/node-entry.js` (`errorSwallowingRule`, `errorObscuringRule`), and queried `docs/knowledge.jsonl` (`fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing`) and `docs/decisions.jsonl` (`template-slop-scan-no-blanket-test-exemption`).

#### Observe

From `node_modules/slop-scan/dist/node-entry.js`:
```js
function findErrorSwallowingSummaries(summaries) {
  return summaries.filter((summary) => isValidTryCatchTarget(summary) && summary.tryStatementCount <= 2 && summary.catchLogsOnly);
}
```

From `docs/knowledge.jsonl` (`fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing`):
```
summary: Documented fail-open empty catches must stay empty; adding console.error to improve them triggers defensive.error-swallowing and turns a GREEN bkit:slop:delta RED
```

From `docs/decisions.jsonl` (`template-slop-scan-no-blanket-test-exemption`):
```
summary: The template slop-scan config exempts test files from `tests.duplicate-mock-setup` only
rationale: `.agents/rules.md` "fix code, not gates": exemptions are per file with a reason, never a whole category. bkit's own config already ran this way.
```

#### Result

REFUTED — Logging-only catches trigger `defensive.error-swallowing`, and editing `slop-scan.config.json` violates `Fix code not gates` and `Sensitive files`; instead, asserting `expect(err).toBeInstanceOf(Error)` in `catch (err)` (or removing the `try/catch` wrappers, matching Task 35) clears `defensive.empty-catch` cleanly.

### Hypothesis 3: Editing lines 1604–1628 during `build-failure-remediate` triggers the planned-test lock (`EXIT_TESTS_TOUCHED` / exit 11) because those lines belong to Task 16's locked planned test

#### Reason

`docs/knowledge.jsonl` (`steps-finish-refuses-a-code-step-whose-planned-test-file-changed`) and `docs/decisions.jsonl` (`801-planned-test-case-locked-not-file`, `1002-planned-test-lock-no-escape`) indicate that code steps cannot edit recorded planned test blocks directly.

#### Act

Inspected `docs/plans/202612/logs/1236-build-verify-narrower/status.jsonl:429`, `.bkit/core/engine/commands/workflow/tests.ts:835-840, 950-1035`, `.bkit/core/engine/commands/workflow/steps.ts:2350-2425`, and `.bkit/core/engine/commands/workflow/tasks.ts:337-425`.

#### Observe

From `status.jsonl:429`:
```json
{"task":16,"test":".bkit/core/engine/commands/workflow/review.integration.test.ts","testName":"candidate selection and handover persistence reject escaping or symlinked paths","state":"red","blob":"56213c27ba418d38ad8ea0475958c76f3e2f49cb","block":"2e14b60f6af40047d91fb33df90dfaadf585f23b"}
```

From `.bkit/core/engine/commands/workflow/tests.ts:835-840`:
```ts
export const CODE_STEPS = new Set([
  "build-plan-tasks",
  "build-plan-gaps-remediate",
  "build-plan-gaps-remediate-holistic",
  "build-failure-remediate",
]);
```

From `.bkit/core/engine/commands/workflow/steps.ts:2350, 2393, 2413, 2423`:
```ts
  if (workflow === "build" && CODE_STEPS.has(step)) {
...
      const takeovers = addTakeoverTasks(
...
      const problem = `${named} ${tests.length === 1 ? "differs" : "differ"} from the recorded planned-test baseline. Restore each test's recorded lines before retrying the code step. Other edits to those files stay. ${baselines.join(" ")}${handover} ${takeovers.length === 0 ? "(nothing written)" : "(no code-step row written; the plan and build-takeover rows are recorded)"}`;
...
      return EXIT_TESTS_TOUCHED;
```

#### Result

CONFIRMED — Lines 1604–1628 are inside Task 16's locked test block, so editing them in `build-failure-remediate` causes `bkit steps finish --step=build-failure-remediate` to exit 11 and allocate a takeover task whose tests step must perform the rewrite.
