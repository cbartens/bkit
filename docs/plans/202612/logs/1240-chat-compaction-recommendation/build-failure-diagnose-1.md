Verdict: PASS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL` — the single `bkit:slop:delta` failure is localised to `.bkit/core/engine/audits/templates/compaction-parity.test.ts:75` with a verified, concrete in-place fix that preserves all locked planned `it(...)` blocks.

## CI Run

NOT CHECKED: local `build-run-tests` gate failure (`run-tests-1.md`); no remote CI run was triggered or supplied.

## Prior Attempts Reviewed

None

## Prior Knowledge

- `template-slop-scan-no-blanket-test-exemption`: The template slop-scan config exempts test files from `tests.duplicate-mock-setup` only — applied as ruling out any `slop-scan.config.json` opt-out and fixing the helper in code (`Fix code not gates`).
- `914-blocked-line-lets-a-planned-test-change-through`: A code step that changes a recorded planned test is refused with exit 11 — applied as confirming `build-failure-remediate` is in `CODE_STEPS` (`.bkit/core/engine/commands/workflow/tests.ts:814`) and ruling out inlining `stripCode` at line 120 inside the locked 2nd `it(...)` block.

(Queried `docs/knowledge.jsonl` in full — 157 rows, `coverage.status: clean`, `nextCursor: null` — with no matching gotcha row; queried `docs/decisions.jsonl` in full across all 5 pages — 933 rows, `nextCursor: null`. Repo is non-shallow (`git rev-parse --is-shallow-repository` = `false`); no reverted commits touched `.bkit/core/engine/audits/templates/compaction-parity.test.ts` or `slop-scan.config.json`. Checked `build-decision-1-2.md` via `bkit decisions answers`: `by: rerun` only, no `by: owner` override.)

## Related Issues

None

## Failures

`pnpm bkit:gate:static-unit-integration` failed at `pnpm bkit:gate:static` → `pnpm bkit:slop:delta` (`bkit ci slop`, exit code 1):

- Preceding static checks passed: `pnpm typecheck` (PASS), `pnpm lint` (0 warnings, 0 errors on 399 files), `pnpm format:check` (PASS), `pnpm format:tables:check` (0/159 files), `pnpm bkit:lint:prose` (0 errors, 3 pre-existing warnings, `passed: true`).
- `pnpm bkit:slop:delta` reported 1 net-new finding (`added 1, resolved 0, worsened 0; net findings 1, net score 2.00`):
  - `.bkit/core/engine/audits/templates/compaction-parity.test.ts:75` — `structure.pass-through-wrappers` (`Found 1 pass-through wrapper`; `slop-scan` evidence: `stripCode at line 75 -> replaceAll.trim`).
- Because `bkit:gate:static` stopped at `bkit:slop:delta`, downstream tiers in `pnpm bkit:gate:static-unit-integration` (`pnpm test:coverage:unit`, `pnpm bkit:test:bats`, `pnpm bkit:test:awake`, `pnpm test:integration`) did not execute in `run-tests-1.md` and remain unverified until the next full test run.

## Root Cause

- **Proximate cause:** `stripCode` in `.bkit/core/engine/audits/templates/compaction-parity.test.ts:75-77` is a block-bodied function with a single `return` statement (``return (cell ?? "").replaceAll("`", "").trim();``). In `slop-scan@0.3.0` (`node_modules/slop-scan/src/facts/functions.ts:40-61, 194-202`), `collectFunctionSummary` checks any 1-statement `return` block with `expressionIsPassthrough`, which evaluates `awaited.arguments.every(...)` on the outermost call expression (`.trim()`). Because `.trim()` takes zero arguments, `[].every(...)` returns `true` vacuously, classifying `stripCode` as a pass-through wrapper (`stripCode at line 75 -> replaceAll.trim`) even though its receiver performs real normalization.
- **Design fragility:** `slop-scan`'s `expressionIsPassthrough` heuristic inspects only the outermost call's argument list without requiring at least one argument or checking whether the receiver chain transforms the parameter.
- **Contributing factors:**
  1. `bkit:gate:changed` (`scripts/gate/bkit-gate-changed.mjs`) runs types, `oxlint`, `prettier`, `bkit ci prose`, and affected tests, but does not run `bkit:slop:delta`. Consequently, `.bkit/core/engine/audits/templates/compaction-parity.test.ts` (added in Group 2, commit `f0206786c`) passed all group and holistic changed-file gates and hit `bkit:slop:delta` for the first time in `build-run-tests`.
  2. Although `function stripCode` (lines 75-77) sits outside the three recorded `it(...)` blocks (lines 92-105, 107-126, 128-146), it is called at line 120 inside the locked 2nd planned test (`every host surface row in providers.md agrees with compactionStateFor`, `block: 599923b1645212537324f69bb6c0fc5287d8e805` in `status.jsonl:173`). Because `build-failure-remediate` is in `CODE_STEPS` (`.bkit/core/engine/commands/workflow/tests.ts:814`), inlining `stripCode` at line 120 would trigger an exit-11 planned-test-lock refusal.

## Rot Signals

None

## Recommended Remediation

1. **`.bkit/core/engine/audits/templates/compaction-parity.test.ts` lines 75-77 (in-scope planned test helper, outside all `it(...)` blocks):** Keep the `stripCode` name, signature, and both call sites (lines 82 and 120) completely unchanged, and split its body into two statements:

   ```ts
   function stripCode(cell: string | undefined): string {
     const withoutTicks = (cell ?? "").replaceAll("`", "");
     return withoutTicks.trim();
   }
   ```

   - **Why this works:** `collectFunctionSummary` (`node_modules/slop-scan/src/facts/functions.ts:194`) only runs `expressionIsPassthrough` when `statements.length === 1`. With 2 statements, `isPassThroughWrapper` is `false`, `duplicationFingerprint` is `null` on test files (`functions.ts:214`), runtime behavior and branch count are identical, and all three locked `it(...)` block hashes stay byte-identical.
   - **Do not inline `stripCode` at its call sites:** Line 120 is inside the locked 2nd `it(...)` block (`every host surface row in providers.md agrees with compactionStateFor`); editing line 120 will fail `bkit steps finish --step=build-failure-remediate` with exit 11.
   - **Do not edit `slop-scan.config.json`:** Adding an override would violate `Fix code not gates` and `template-slop-scan-no-blanket-test-exemption`.

## Out-of-Scope Recommendations

None

## Blast Radius

Localised — `stripCode` is a non-exported top-level helper private to `.bkit/core/engine/audits/templates/compaction-parity.test.ts`; splitting its body into two statements preserves identical runtime behavior and touches no other file, locked test block, or gate configuration.

## Suggested Tests

No new test cases are needed; re-run `.bkit/core/engine/audits/templates/compaction-parity.test.ts` to confirm all 3 existing parity tests pass unchanged and `pnpm bkit:slop:delta` to confirm 0 net-new findings.

## Verification Commands

Check 1-minute load (`sysctl -n vm.loadavg`) is below 10 immediately before each command:

```bash
pnpm bkit:slop:delta
pnpm bkit:test:file .bkit/core/engine/audits/templates/compaction-parity.test.ts
pnpm bkit:lint:file .bkit/core/engine/audits/templates/compaction-parity.test.ts && pnpm exec prettier --check .bkit/core/engine/audits/templates/compaction-parity.test.ts && pnpm bkit:typecheck:tests
```

The workflow orchestrator's next `build-run-tests` step will then re-run the full `pnpm bkit:gate:static-unit-integration` gate (including the unit, bats, awake, and integration tiers that did not execute in `run-tests-1.md`).

## Hypotheses

### Hypothesis 1: `bkit:slop:delta` failed because `slop-scan` flags `stripCode` at `compaction-parity.test.ts:75` as `structure.pass-through-wrappers` due to its single-return-statement block ending in zero-arg `.trim()`

#### Reason

`run-tests-1.md` reports a single net-new `bkit:slop:delta` finding (`structure.pass-through-wrappers` at `.bkit/core/engine/audits/templates/compaction-parity.test.ts:75`) after `typecheck`, `lint`, `format:check`, `format:tables:check`, and `bkit:lint:prose` all passed.

#### Act

Read `docs/plans/202612/logs/1240-chat-compaction-recommendation/run-tests-1.md`, `.bkit/core/engine/audits/templates/compaction-parity.test.ts`, `node_modules/slop-scan/src/rules/pass-through-wrappers.ts`, and `node_modules/slop-scan/src/facts/functions.ts`, and ran `pnpm exec slop-scan scan .bkit/core/engine/audits/templates --json` filtered to `compaction-parity`.

#### Observe

From `run-tests-1.md`:

```text
[bkit-ci] base 69774bb5c0aed5f8a53486c1e3d970ebb33941e7 (dev) vs working tree
[bkit-ci] added 1, resolved 0, worsened 0; net findings 1, net score 2.00
[bkit-ci] Net-new / worsened findings:
[bkit-ci]   added     .bkit/core/engine/audits/templates/compaction-parity.test.ts:75  structure.pass-through-wrappers  Found 1 pass-through wrapper
```

From `pnpm exec slop-scan scan .bkit/core/engine/audits/templates --json`:

```json
{
  "ruleId": "structure.pass-through-wrappers",
  "path": "compaction-parity.test.ts",
  "message": "Found 1 pass-through wrapper",
  "evidence": [
    "stripCode at line 75 -> replaceAll.trim"
  ],
  "locations": [
    {
      "path": "compaction-parity.test.ts",
      "line": 75
    }
  ]
}
```

From `node_modules/slop-scan/src/facts/functions.ts:51-58, 194-202`:

```ts
  const allArgsAreDirectParams = awaited.arguments.every(
    (argument) => ts.isIdentifier(argument) && parameters.includes(argument.text),
  );
  const path = getExpressionPath(awaited.expression);

  return {
    isPassThrough: allArgsAreDirectParams,
    passThroughTarget: path.length > 0 ? path.join(".") : null,
```

```ts
  if (statements.length === 1) {
    const [statement] = statements;
    if (ts.isReturnStatement(statement) && statement.expression) {
      const passThrough = expressionIsPassthrough(statement.expression, parameters);
      isPassThroughWrapper = passThrough.isPassThrough;
```

#### Result

CONFIRMED — `stripCode` has a single `return` statement whose outermost call `.trim()` takes 0 arguments, so `awaited.arguments.every(...)` returns `true` vacuously and `slop-scan` reports `structure.pass-through-wrappers` on line 75.

### Hypothesis 2: `stripCode` can be inlined at its call sites without editing any locked planned `it(...)` block in `compaction-parity.test.ts`

#### Reason

Line 75 (`function stripCode`) is a top-level helper outside the `describe(...)` / `it(...)` blocks, so inlining it might avoid touching any locked planned test if all callers lived outside those blocks.

#### Act

Inspected all references to `stripCode` in `.bkit/core/engine/audits/templates/compaction-parity.test.ts`, checked recorded planned-test locks in `docs/plans/202612/logs/1240-chat-compaction-recommendation/status.jsonl`, and read `.bkit/core/engine/commands/workflow/tests.ts` (`CODE_STEPS`, `touchedTests`, `testBlock`, `blockHash`).

#### Observe

From `.bkit/core/engine/audits/templates/compaction-parity.test.ts:107-126`:

```ts
  it("every host surface row in providers.md agrees with compactionStateFor", () => {
    ...
      const docAction = stripCode(row["bkit action"]);
```

From `docs/plans/202612/logs/1240-chat-compaction-recommendation/status.jsonl:173`:

```json
{"task":6,"test":".bkit/core/engine/audits/templates/compaction-parity.test.ts","testName":"every host surface row in providers.md agrees with compactionStateFor","state":"red","blob":"878eb41863cfc8e1e9ddc28eaf3a7de7673bb0be","block":"599923b1645212537324f69bb6c0fc5287d8e805"}
```

From `.bkit/core/engine/commands/workflow/tests.ts:810-815`:

```ts
export const CODE_STEPS = new Set([
  "build-plan-tasks",
  "build-plan-gaps-remediate",
  "build-plan-gaps-remediate-holistic",
  "build-failure-remediate",
]);
```

#### Result

REFUTED — `stripCode` is called at line 120 inside the locked 2nd planned test (`block: "599923b1645212537324f69bb6c0fc5287d8e805"`), and `build-failure-remediate` is in `CODE_STEPS`, so inlining `stripCode` at line 120 would trigger an exit-11 planned-test-lock refusal.

### Hypothesis 3: Keeping `stripCode` intact and expanding its body at lines 75-77 into two statements clears `structure.pass-through-wrappers` without touching any locked `it(...)` block or `slop-scan.config.json`

#### Reason

`functions.ts:194` only sets `isPassThroughWrapper = true` when `statements.length === 1` in a block-bodied function, and `tests.ts:926-970, 1208-1293` checks only the `testBlock` hash of each recorded `it(...)` span, leaving helper edits outside those spans free.

#### Act

Verified `collectFunctionSummary` in `node_modules/slop-scan/src/facts/functions.ts:172-224`, `passThroughWrappersRule` in `node_modules/slop-scan/src/rules/pass-through-wrappers.ts`, `slop-scan.config.json`, and `touchedTests` / `testBlock` in `.bkit/core/engine/commands/workflow/tests.ts:926-970, 1208-1293`.

#### Observe

From `node_modules/slop-scan/src/facts/functions.ts:190-202, 214-216`:

```ts
  let isPassThroughWrapper = false;
  let passThroughTarget: string | null = null;
  let hasReturnAwaitCall = false;

  if (statements.length === 1) {
```

```ts
    duplicationFingerprint: isTestFile(sourceFile.fileName)
      ? null
```

From `.bkit/core/engine/commands/workflow/tests.ts:932`:

```ts
 * Other edits to a test file are free.
```

#### Result

CONFIRMED — Splitting `stripCode`'s body at lines 75-77 into two statements (``const withoutTicks = (cell ?? "").replaceAll("`", ""); return withoutTicks.trim();``) sets `statements.length === 2` (clearing `isPassThroughWrapper`), triggers no other `slop-scan` rule, keeps `slop-scan.config.json` untouched, and leaves all three locked `it(...)` block hashes byte-identical.
