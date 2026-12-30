Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL`: the failing assertion names the file, the guard's own pattern names the two lines, and the fix is concrete.

## CI Run

NOT CHECKED: the failure comes from the local gate run `pnpm bkit:gate:static-unit-integration` (`run-tests-1.md`), and it reproduces locally. No CI run was supplied.

## Prior Attempts Reviewed

None

## Prior Knowledge

- `814-local-test-limits-plain-6x-no-cap` (decisions): `localLimit` keeps the plain multiply by 6 with no cap — applied as: `localLimit(90_000)` is 90 s under CI and 540 s locally, which the owner's rule accepts.
- `steps-finish-refuses-a-code-step-whose-planned-test-file-changed` (knowledge): `build-plan-execute` and `build-plan-gaps-remediate` refuse an edit to a planned test file — applied as: make this edit in the failure-remediation step, not in one of those two.
- Reverted commits: a search for `revert` in the history of the offending file, the guard and `vitest.timeout-budget.ts` found none; the same search over the whole history found known reverts, and the clone is not shallow.
- Web research: not needed, because nothing points to an outside cause.

## Related Issues

- #814 — Local test limits only catch hangs; drop load-based scaling (CLOSED) — https://github.com/cbartens/bkit/issues/814
- #1431 — Tests lock and test checks: six small repairs (OPEN) — https://github.com/cbartens/bkit/issues/1431 — plans edits to the same guard file; it does not cover this failure or the gate gap.

## Failures

One failure: `.bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts` > `no test file sets a bare limit` > `no test file sets a bare numeric test or hook limit`. It lists one offender, `.bkit/core/engine/commands/workflow/plans.integration.test.ts`. The other 11247 unit tests passed and 3 were skipped.

The gate stopped there. The shell tests, `bkit:test:awake` and the integration tier did not run, so this run says nothing about them.

## Root Cause

- **Proximate cause:** Lines 809 and 1100 of `plans.integration.test.ts` end two tests with a plain `90_000` limit. The project requires `localLimit(90_000)` there, which keeps 90 s under CI and allows 6 times that on a developer's machine. The guard reports the file once, although it has two such lines.
- **Design fragility:** The guard reads test files from disk, so the changed-file gate cannot tell that it is affected by a new or edited test file.
- **Contributing factors:** The lines came in with the tests steps of group 2 (`a7f69b186`) and group 4 (`2e4a72da2`). Neither tests brief (`build-brief-tests-2-1.md`, `build-brief-tests-4-1.md`) mentions `localLimit`; the rule is in `docs/testing.md:734`. Holistic gates 2, 3 and 4 passed without running the guard.
- **Product code:** `bkit plans prune` is not involved.

## Rot Signals

tests

- `tests`: `scripts/gate/bkit-gate-changed.mjs` selects tests that import or name a changed file, so a guard that walks the folder is skipped. Holistic gates 2, 3 and 4 were green with the violation in place.

## Recommended Remediation

In `.bkit/core/engine/commands/workflow/plans.integration.test.ts` only. It is the plan's own test file and not a sensitive file.

1. Add `import { localLimit } from "../../../../../vitest.timeout-budget";` directly above the `requireTsx` import on line 13. `branches-lock.integration.test.ts:10-11` has the same two modules in that order.
2. Line 809, the end of `a stop during the commit hook leaves no uncommitted deletion`: change `}, 90_000);` to `}, localLimit(90_000));`.
3. Line 1100, the end of `a stop while the files are put back leaves every file complete`: make the same change. Fixing only one of the two leaves the guard red.

Change no test name, no assertion and nothing in the guard.

Options weighed (`Decision order`):

- Wrap both limits: follows `docs/testing.md:734` and existing use. Chosen.
- Remove both limits: the guard would pass, but the CI limit would fall from 90 s to 30 s, while the helper `interrupt` may wait up to 30 s three times. Dropped at step 6 (reliability).
- Exempt the file in the guard: breaks the documented rule. Dropped at step 1.

## Out-of-Scope Recommendations

- `scripts/gate/bkit-gate-changed.mjs`: when a `*.test.ts` file changed, also run the guards that walk all test files, so the violation shows at the group gate. `vitest-timeout-budget.test.ts` alone takes about 1.5 s. No tracker issue was found for this in one title and body search. No `docs/failures.jsonl` row was written, because this step may only write this file; the caller decides whether to record it.

## Blast Radius

Localised. The change touches one test file. `localLimit` is an existing export of `vitest.timeout-budget.ts` and is not changed. Under CI both limits stay 90 s; locally they become 540 s, which matters only when a test hangs. No product code, `dist/` file or public contract changes.

## Suggested Tests

None. The existing guard covers this, and its control cases already prove that it catches `}, 30_000);`.

## Verification Commands

```bash
pnpm exec vitest run .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts
pnpm exec vitest run .bkit/core/engine/commands/workflow/plans.integration.test.ts
pnpm typecheck
pnpm exec prettier --check .bkit/core/engine/commands/workflow/plans.integration.test.ts
```

Then the caller repeats `pnpm bkit:gate:static-unit-integration`, because its later tiers have not run yet.

## Causes Checked

### Cause 1: Two tests in `plans.integration.test.ts` set a bare `90_000` limit instead of `localLimit(90_000)`

#### Check

Ran the failing test file once by name, `pnpm exec vitest run .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts`. Then applied the guard's own `BARE` pattern, read from its source, to the offending file in memory: as it is, with both limits wrapped, and with only the first one wrapped.

#### Evidence

```text
AssertionError: expected [ Array(1) ] to deeply equal []
+   ".bkit/core/engine/commands/workflow/plans.integration.test.ts",
 ❯ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts:124:23
      Tests  1 failed | 18 passed (19)

current [ '809: }, 90_000);', '1100: }, 90_000);' ]
wrapped [] replaced 2
one only [ '1100: }, 90_000);' ]
```

#### Result

CONFIRMED — The guard fails every time on exactly these two lines, and finds nothing once both are wrapped.

### Cause 2: The guard is wrong and flags something that is not a test limit

#### Check

Read lines 791-809 and 1077-1100 of the offending file, the guard's pattern, and `docs/testing.md:734`.

#### Evidence

```text
  it("a stop during the commit hook leaves no uncommitted deletion", async () => {
  }, 90_000);
  it("a stop while the files are put back leaves every file complete", async () => {
  }, 90_000);
```

`docs/testing.md:734`: "A limit a test file sets itself goes through `localLimit(ms)`, including one held in a named constant or set with `vi.setConfig`"

#### Result

REFUTED — Both values are the trailing time limit of an `it(...)` call, which is what the documented rule covers.

### Cause 3: The failure is a flake or comes from machine load

#### Check

Compared the full gate run with a run of the one file alone.

#### Evidence

Full gate: "1 failed | 11247 passed | 3 skipped (11251)". Alone: "1 failed | 18 passed (19)", "Duration  1.42s". Both name the same file.

#### Result

REFUTED — The guard only reads file text, and both runs give the same answer.

### Cause 4: The failure came from `dev` or was there before this feature

#### Check

`git blame` of both lines, and the guard's result in this feature's earlier gate logs.

#### Evidence

```text
a7f69b186 (Claude 2026-12-29 22:45:11 +0000 809)   }, 90_000);
2e4a72da2 (Claude 2026-12-30 00:52:12 +0000 1100)   }, 90_000);
build-holistic-gate-1-1.md:1051: ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 260ms
```

#### Result

REFUTED — The tests steps of groups 2 and 4 of this build wrote the lines; the guard passed at the first holistic gate, before them.

### Cause 5: The changed-file gate does not select this guard, so three later gates passed over the lines

#### Check

Read the header of `scripts/gate/bkit-gate-changed.mjs` and searched the four holistic gate logs for the guard's file name.

#### Evidence

```text
 *                  else vitest related --run for the Vitest tests that import a changed file
 *   named        → each test file that names a changed path
```

`build-holistic-gate-1-2.md:6`: "[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/plans.integration.test.ts [...]". `vitest-timeout-budget.test.ts` appears in the log of gate 1 only; gates 2, 3 and 4 have no line for it, and their status rows say `PASS`.

#### Result

CONFIRMED — The guard finds files by walking the folder. It neither imports nor names `plans.integration.test.ts`, so neither stage picks it. This explains the late finding, not the failure itself.

### Cause 6: Another failure hides behind this one in the tiers that did not run

#### Check

Read the order of the gate script in `package.json:60-61` and the end of `run-tests-1.md`.

#### Evidence

`pnpm bkit:gate:static && pnpm test:coverage:unit && pnpm bkit:test:bats && pnpm bkit:test:awake`, then `&& pnpm test:integration`. The log ends after `test:coverage:unit` with "ELIFECYCLE  Command failed with exit code 1."

#### Result

INCONCLUSIVE — The shell tests, `bkit:test:awake` and the integration tier never started in this run, so their state is unknown.
