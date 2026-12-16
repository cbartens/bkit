Verdict: PASS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

NORMAL — The failure is fully localised to 10 net-new `bkit:slop:delta` findings across 4 in-scope files (`junit.ts`, `run-facts.test.ts`, `workflows.test.ts`, `telemetry.test.ts`), each with a concrete, zero-cast / non-empty-catch fix.

## CI Run

NOT CHECKED: Local build-phase gate failure (`pnpm bkit:gate:static-unit-integration` in `run-tests-1.md`); no remote CI run was triggered or needed.

## Prior Attempts Reviewed

None

## Prior Knowledge

- `fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing`: Documented fail-open empty catches must not be "improved" by adding `console.error`, which triggers `defensive.error-swallowing` — applied as restructuring `junit.ts:202-226` so `fs.closeSync(fd)` sits in an inner `try/finally` inside the outer `try { ... } catch { return null; }` (no empty catch and no `console.error`).
- `steps-finish-refuses-a-code-step-whose-planned-test-file-changed`: `bkit steps finish` refuses planned test edits only on `CODE_STEPS` (`build-plan-tasks`, `build-plan-gaps-remediate`, `build-holistic-remediate`), not `build-failure-remediate` — applied as confirming Step 14 can cleanly remove the double casts in recorded `TEST FIRST` test blocks without triggering `EXIT_TESTS_TOUCHED` or weakening any assertion.
- `slop-boundary-type-and-gate-suppression-rules` (`docs/decisions.jsonl`): `bkit-slop-type-suppression.mjs` flags `as unknown as` double casts as `boundary/type-suppression` — applied as replacing all 9 test-file double casts with direct `Row[]` annotations, `foldFrom([statsPath])`, and `{ ...badTimeSplit }`.
- Reverted commits check (`git rev-parse --is-shallow-repository` = `false`): None found touching the 4 candidate files.

## Related Issues

- #952 — Stats: split build time into work, tests, lock waits and owner waits (open) — https://github.com/cbartens/bkit/issues/952

## Failures

`pnpm bkit:gate:static-unit-integration` (`run-tests-1.md`) passed `typecheck`, `lint` (oxlint), `format:check`, `format:tables:check`, and `bkit:lint:prose` (0 errors), then failed in `pnpm bkit:slop:delta` (`bkit ci slop`, base `104801b4d6ce439271dce9b73a85d83650b70a63` vs working tree) with `added 10, resolved 0, worsened 0; net findings 4, net score 10.90`:

<!-- prettier-ignore -->
| # | File & Line | Rule | Enclosing Test / Function | Recorded `TEST FIRST` (`build-tests-red`)? |
| --- | --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/junit.ts:219` | `defensive.empty-catch` | `appendTestSpan` | N/A (source file) |
| 2 | `.bkit/core/engine/commands/workflow/run-facts.test.ts:2592` | `boundary/type-suppression` | `populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied` | Yes — Group 2, attempt 1, Task 5 |
| 3 | `.bkit/core/engine/commands/workflow/run-facts.test.ts:2679` | `boundary/type-suppression` | `testsLockBlock prefers test-span rows over test-run rows to avoid double-counting and falls back to test-run when absent` | No — outside recorded `TEST FIRST` blocks |
| 4 | `.bkit/core/engine/commands/workflow/run-facts.test.ts:2710` | `boundary/type-suppression` | `testsLockBlock prefers test-span rows over test-run rows to avoid double-counting and falls back to test-run when absent` | No — outside recorded `TEST FIRST` blocks |
| 5 | `.bkit/core/engine/commands/workflow/run-facts.test.ts:2885` | `boundary/type-suppression` | `testsLockBlock excludes lock-free null-slot and refused spans from heldMinutes` | Yes — Group 4, attempt 1, Task 14 |
| 6 | `.bkit/core/engine/commands/workflow/run-facts.test.ts:2906` | `boundary/type-suppression` | `stepsBlock isolates Object.prototype from __proto__ and constructor step names` | Yes — Group 5, attempt 1, Task 19 |
| 7 | `.bkit/core/engine/commands/workflow/run-facts.test.ts:2945` | `boundary/type-suppression` | `timeBlock and stepsBlock keep single-event runs and within-5-minute start/close tails out of idle while preserving longer boundary idle gaps` | Yes — Group 7, attempt 1, Task 27 |
| 8 | `.bkit/core/engine/commands/workflow/run-facts.test.ts:2975` | `boundary/type-suppression` | `timeBlock and stepsBlock keep single-event runs and within-5-minute start/close tails out of idle while preserving longer boundary idle gaps` | Yes — Group 7, attempt 1, Task 27 |
| 9 | `.bkit/core/engine/commands/workflow/workflows.test.ts:2190` | `boundary/type-suppression` | `workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row` | Yes — Group 7, attempt 1, Task 23 |
| 10 | `.bkit/core/engine/ledgers/telemetry.test.ts:3908` | `boundary/type-suppression` | `enforces time.split, activeSpans and steps.split totals against totalMinutes and accepts idle null` | Yes — Group 2, attempt 1, Task 4 |

Note: `build-decision-1-2.md` (`bkit decisions answers`) is a `headless`-decided record for Task 25 (`junit.test.ts` takeover Task 29) and is unrelated to these 10 slop findings.

## Root Cause

1. **`junit.ts:219` (`defensive.empty-catch`):**
   - **Proximate cause:** `appendTestSpan` wraps `fs.closeSync(fd)` inside `finally` with a nested `try { fs.closeSync(fd); } catch { // Best-effort close after write. }`, which `slop-scan` flags as `defensive.empty-catch`.
   - **Design fragility / contributing factor:** Opening `fd` inside the outer `try/catch` and closing it in an outer `finally` forced a second `try/catch` around `fs.closeSync(fd)` to stay fail-open, instead of placing an inner `try { fs.writeSync(...); } finally { fs.closeSync(fd); }` inside the outer `try { ... } catch { return null; }` (the repo's existing pattern in `status.ts:1194-1199` `createExclusive`).

2. **`run-facts.test.ts:2592,2679,2710,2885,2906,2945,2975` (`boundary/type-suppression`):**
   - **Proximate cause:** Seven status-row fixture arrays use `as unknown as Array<StatusEvent & Record<string, unknown>>` (lines 2592, 2679, 2710, 2885) or `as unknown as Row[]` (lines 2906, 2945, 2975), which `bkit-slop-type-suppression.mjs` flags as `boundary/type-suppression`.
   - **Design fragility / contributing factor:** `Row` (`run-facts.test.ts:79`) is already `StatusRow = { type: string } & Record<string, unknown>` (`status.ts:529`), and `timeBlock`, `stepsBlock`, and `testsLockBlock` all accept `Row[]`. Every object literal in those arrays already has a `type: string` property, so annotating the array variables as `: Row[]` compiles cleanly with zero casts.

3. **`workflows.test.ts:2190` (`boundary/type-suppression`):**
   - **Proximate cause:** Line 2190 calls `fold(allStats as unknown as TelemetryEvent[])` because the local `rows(statsPath)` helper returns `Record<string, unknown>[]`.
   - **Design fragility / contributing factor:** `telemetry.ts:2601` already exports `foldFrom(paths: string[])`, which reads, parses, and folds `statsPath` through the real production parser with zero type casts.

4. **`telemetry.test.ts:3908` (`boundary/type-suppression`):**
   - **Proximate cause:** Line 3908 calls `totalsProblem(badTimeSplit as unknown as Record<string, unknown>)` because `badTimeSplit` is typed as `EventOf<"outcome">` (an interface without an index signature) whereas `totalsProblem(row: Obj)` takes `Record<string, unknown>`.
   - **Design fragility / contributing factor:** Earlier in the same file (`telemetry.test.ts:2836-2839`), object spread (`{ ...event }`) is already used to pass typed event objects to `totalsProblem(...)` as `Record<string, unknown>` without any cast.

## Rot Signals

None

## Recommended Remediation

All 4 files are in-scope targets from `952-stats-split-build-plan.md`. Step 14 (`bkit-debug-failure-remediate`) is not in `CODE_STEPS` (`steps.ts:220-224`), so updating both source and test files (including the 7 recorded `TEST FIRST` blocks) will not trigger `EXIT_TESTS_TOUCHED` and preserves every assertion unchanged.

1. **`.bkit/core/engine/commands/workflow/junit.ts:202-226`** — Replace the outer `let fd` + `finally { try { fs.closeSync(fd); } catch {} }` with an inner `try/finally` inside the outer fail-open `try/catch` (do NOT add `console.error`, which would trigger `defensive.error-swallowing`):
   ```ts
   try {
     fs.mkdirSync(path.dirname(targetFile), { recursive: true });
     const fd = fs.openSync(
       targetFile,
       fs.constants.O_WRONLY |
         fs.constants.O_APPEND |
         fs.constants.O_CREAT |
         fs.constants.O_NOFOLLOW,
       0o666,
     );
     try {
       fs.writeSync(fd, appendLine(row));
     } finally {
       fs.closeSync(fd);
     }
     return row;
   } catch {
     return null;
   }
   ```
   Then run `pnpm build` so `dist/` reflects the `.bkit/core/engine/` edit (per `.agents/rules.md` § Engine builds).

2. **`.bkit/core/engine/commands/workflow/run-facts.test.ts`** — Remove all 7 `as unknown as ...` casts by annotating the array declarations directly as `Row[]`:
   - Line 2561 / 2592: `const rows: Row[] = [` … `];` (drop `as unknown as Array<StatusEvent & Record<string, unknown>>`).
   - Line 2653 / 2679: `const mixedRows: Row[] = [` … `];` (drop `as unknown as Array<StatusEvent & Record<string, unknown>>`).
   - Line 2688 / 2710: `const fallbackRows: Row[] = [` … `];` (drop `as unknown as Array<StatusEvent & Record<string, unknown>>`).
   - Line 2835 / 2885: `const rows: Row[] = [` … `];` (drop `as unknown as Array<StatusEvent & Record<string, unknown>>`).
   - Line 2900 / 2906: `const rows: Row[] = [` … `];` (drop `as unknown as Row[]`).
   - Line 2942 / 2945: `const singleEventRows: Row[] = [` … `];` (drop `as unknown as Row[]`).
   - Line 2971 / 2975: `const tailRows: Row[] = [` … `];` (drop `as unknown as Row[]`).

3. **`.bkit/core/engine/commands/workflow/workflows.test.ts:11,2190`** — Replace `fold, type TelemetryEvent,` on line 11 with `foldFrom,` (neither `fold` nor `TelemetryEvent` is used elsewhere in `workflows.test.ts`), and replace line 2190 with:
   ```ts
   const folded = [...foldFrom([statsPath]).state.values()];
   ```

4. **`.bkit/core/engine/ledgers/telemetry.test.ts:3908`** — Replace `as unknown as Record<string, unknown>` with an object spread matching `telemetry.test.ts:2836-2839`:
   ```ts
   expect(totalsProblem({ ...badTimeSplit })).toBeDefined();
   ```

## Out-of-Scope Recommendations

None

## Blast Radius

Localised — `junit.ts`'s `appendTestSpan` keeps its exact signature, `O_NOFOLLOW` safety, and fail-open `return null` contract across all callers (`tests.ts`, `tests-changed.ts`, `tests-base.ts`, `branches.ts`, `junit.test.ts`); rebuilding `dist/` via `pnpm build` keeps the compiled engine in sync. The three test-file edits are test-only typing cleanups that preserve every assertion and runtime behaviour.

## Suggested Tests

No new test files are needed; the existing unit suites (`junit.test.ts`, `run-facts.test.ts`, `workflows.test.ts`, `telemetry.test.ts`) already cover every touched code path. Re-run those four unit test files and `pnpm bkit:slop:delta` to verify all 10 net-new findings drop to 0 with all assertions green.

## Verification Commands

Check 1-minute load (`sysctl -n vm.loadavg`) before each command and run only when 1m load < 10:

```bash
pnpm build
pnpm typecheck
pnpm lint
pnpm bkit:slop:delta
pnpm bkit:test:file .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/ledgers/telemetry.test.ts
```

## Hypotheses

### Hypothesis 1: `junit.ts:219` triggers `defensive.empty-catch` because `fs.closeSync(fd)` is wrapped in a nested empty `catch` inside `finally`

#### Reason

`run-tests-1.md` reports `added .bkit/core/engine/commands/workflow/junit.ts:219 defensive.empty-catch Found 1 empty catch block`. Prior knowledge (`fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing`) warns against adding `console.error` to empty catches because that triggers `defensive.error-swallowing`.

#### Act

Read `.bkit/core/engine/commands/workflow/junit.ts:185-230` and compared against existing `fs.closeSync` patterns in `.bkit/core/engine/ledgers/status.ts:1185-1200` (`createExclusive`) and `.bkit/core/engine/commands/workflow/workflows.ts:755-775`.

#### Observe

```ts
// .bkit/core/engine/commands/workflow/junit.ts:217-225
  } finally {
    if (fd !== undefined) {
      try {
        fs.closeSync(fd);
      } catch {
        // Best-effort close after write.
      }
    }
  }
```

#### Result

CONFIRMED — Line 219-223 is an empty `catch` block inside `finally`. Moving `const fd = fs.openSync(...)` and `try { fs.writeSync(fd, appendLine(row)); } finally { fs.closeSync(fd); }` inside the outer `try { ... } catch { return null; }` eliminates the empty catch while keeping fail-open semantics and avoiding `defensive.error-swallowing`.

### Hypothesis 2: All 7 `run-facts.test.ts` findings are unnecessary `as unknown as` casts on array literals already assignable to `Row[]`

#### Reason

`run-tests-1.md` reports 7 `boundary/type-suppression` findings in `.bkit/core/engine/commands/workflow/run-facts.test.ts` at lines 2592, 2679, 2710, 2885, 2906, 2945, and 2975.

#### Act

Read `.bkit/core/engine/commands/workflow/run-facts.test.ts` around lines 79, 2560-2730, and 2834-3020; read `StatusRow` in `.bkit/core/engine/ledgers/status.ts:529` and signatures of `timeBlock`, `testsLockBlock`, and `stepsBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts:61,89,123,246`.

#### Observe

```ts
// .bkit/core/engine/ledgers/status.ts:529
export type StatusRow = { type: string } & Record<string, unknown>;
```
```ts
// .bkit/core/engine/commands/workflow/run-facts.test.ts:2592,2679,2710,2885
    ] as unknown as Array<StatusEvent & Record<string, unknown>>;
// .bkit/core/engine/commands/workflow/run-facts.test.ts:2906,2945,2975
    ] as unknown as Row[];
```

#### Result

CONFIRMED — `Row` is `StatusRow` (`{ type: string } & Record<string, unknown>`), and `timeBlock`, `stepsBlock`, and `testsLockBlock` all accept `Row[]`. Typing each array declaration directly as `Row[]` (e.g. `const rows: Row[] = [...]`) removes all 7 double casts with zero runtime or assertion changes.

### Hypothesis 3: `workflows.test.ts:2190` and `telemetry.test.ts:3908` use `as unknown as` casts where existing typed helpers / object spread work cleanly

#### Reason

`run-tests-1.md` reports `boundary/type-suppression` at `.bkit/core/engine/commands/workflow/workflows.test.ts:2190` and `.bkit/core/engine/ledgers/telemetry.test.ts:3908`.

#### Act

Read `.bkit/core/engine/commands/workflow/workflows.test.ts:1-20,111-118,2173-2205`, `.bkit/core/engine/ledgers/telemetry.ts:1457,2601-2630`, and `.bkit/core/engine/ledgers/telemetry.test.ts:2833-2842,3897-3909`.

#### Observe

```ts
// .bkit/core/engine/commands/workflow/workflows.test.ts:2190
    const folded = [...fold(allStats as unknown as TelemetryEvent[]).values()];
// .bkit/core/engine/ledgers/telemetry.test.ts:3908
    expect(totalsProblem(badTimeSplit as unknown as Record<string, unknown>)).toBeDefined();
```
Existing pattern in `.bkit/core/engine/ledgers/telemetry.test.ts:2836-2839`:
```ts
    const ok: Row = { ...chatEvent("claude-code:abc", good) };
    const wrong: Row = { ...chatEvent("claude-code:abc", bad) };
    return {
      good: [totalsProblem(ok), validate(ok)],
```

#### Result

CONFIRMED — `workflows.test.ts:2190` can call `foldFrom([statsPath]).state.values()` (replacing unused `fold` and `TelemetryEvent` imports with `foldFrom`), and `telemetry.test.ts:3908` can pass `{ ...badTimeSplit }` directly to `totalsProblem(...)` with zero casts.

### Hypothesis 4: Editing recorded `TEST FIRST` test blocks in Step 14 (`build-failure-remediate`) might trigger `EXIT_TESTS_TOUCHED`

#### Reason

7 of the 9 test-file lines sit inside tests recorded in `status.jsonl` `build-tests-red` rows (`steps-finish-refuses-a-code-step-whose-planned-test-file-changed`).

#### Act

Read `.bkit/core/engine/commands/workflow/steps.ts:218-226,2024-2058` and `.bkit/core/workflows/bkit-build.md:1240-1257`.

#### Observe

```ts
// .bkit/core/engine/commands/workflow/steps.ts:220-224
const CODE_STEPS: ReadonlySet<string> = new Set([
  PLAN_TASKS_STEP,
  PLAN_REMEDIATE_STEP,
  PLAN_REMEDIATE_HOLISTIC_STEP,
]);
```
`bkit-build.md:1244`: `Update: Source and test files.`

#### Result

REFUTED — `build-failure-remediate` is not in `CODE_STEPS`, so `bkit steps finish --step=build-failure-remediate` does not run the `touchedTests` refusal guard, and Step 14 explicitly authorizes updating source and test files before re-running Step 12 (`bkit tests run`).
