Verdict: PASS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL` — the slop-scan finding points at one line, the rule source explains why that line is flagged, and a scratch scan showed the proposed shape is not flagged.

## CI Run

NOT CHECKED: this failure is the local gate `pnpm bkit:gate:static-unit-integration` (`status.jsonl` test-run row: `"source":"local"`, tested `a5f07c00d2f3742edfd2d323416ecda4102e9ca9`); no remote CI run belongs to this step.

## Prior Attempts Reviewed

None

## Prior Knowledge

- fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing: Adding logging to a catch to make it look less silent turns a green slop gate red — applied as ruling out "add a `warn`/log line to the catch": slop-scan still flags log-plus-default (`summary.catchHasLogging && summary.catchHasDefaultReturn` in `error-obscuring.ts`).
- kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba: `bkit ci slop` scans the live tree against a clean base, so build output shows up as phantom findings — applied as Hypothesis 2, refuted.
- Reverted commits: no revert commit touches `.bkit/core/engine/commands/workflow/tests-base.ts` (`git log -i --grep=revert -- <file>` printed nothing; the same search without a path finds `73e6b09b3`, so the search works; the repo is not shallow).
- Web research was not run: the failure comes from this branch's own source edit, not from a third-party issue, so step 10's condition does not hold.

## Related Issues

NOT CHECKED: the tracker was not searched; the cause is fully localised in local evidence. Repo precedent for the same rule: commit `299825ec9` "fix(308): drop error-obscuring catch in pnpm-workspace release-age read".

## Failures

One failure. `pnpm bkit:slop:delta` (`bkit ci slop`) inside `pnpm bkit:gate:static` exited 1 (`run-tests-1.md:59-89`): `added .bkit/core/engine/commands/workflow/tests-base.ts:537  defensive.error-obscuring  Found 1 error-obscuring catch block`, `net findings 1, net score 1.20`, `FAIL — change adds/worsens slop on net.` Every check before it passed (typecheck, lint, `format:check`, `format:tables:check`, `bkit:lint:prose` with `passed: true`). Because `bkit:gate:static` stopped there, the unit tests (`test:coverage:unit`), bats, awake and integration tests never ran, so this run says nothing about them. The four `ELIFECYCLE` lines are the same exit passed up through the nested scripts.

## Root Cause

- **Proximate cause:** Task 9 cut the executable-bit and `realpathSync` checks from `isSafeRegularCheckoutFile` (`.bkit/core/engine/commands/workflow/tests-base.ts:534-543`). That took its `try` block from 3 statements down to 2 (`const stat = fs.lstatSync(...)` and `return stat !== undefined && stat.isFile();`) and left the catch as it was, `catch { return false; }`. slop-scan 0.3.0's `defensive.error-obscuring` only flags a catch that returns a default value when `tryStatementCount <= 2`, so the same catch that passed before is now flagged.
- **Why the built-in exemption does not apply:** slop-scan skips short `try` blocks that only check whether a file exists (`isFilesystemExistenceProbe`, `try-catch.ts:290-303`). That needs every call inside the `try` to be in `FILE_SYSTEM_EXISTENCE_METHODS`. `fs.lstatSync` is in that set, but `stat.isFile` is also called inside the `try` and is not.
- **Design fragility:** the rule decides by counting statements, so deleting a line from a `try` can make a catch "new" slop with no change to the catch itself. A cut-only task therefore cannot assume the slop gate stays green.
- **Contributing factor:** the plan's Task 9 DONE WHEN lists tests and `rg` checks but not `pnpm bkit:slop:delta`, so the group's verify did not catch this before the full gate ran.

## Rot Signals

None

## Recommended Remediation

1. `.bkit/core/engine/commands/workflow/tests-base.ts:534-543` (`isSafeRegularCheckoutFile`, in scope: plan Task 9 `UPDATE` target). Keep only the `lstatSync` call inside the `try`, and move the regular-file test after it, so the function behaves exactly as now:
   ```ts
   function isSafeRegularCheckoutFile(top: string, fullPath: string): boolean {
     const rel = checkoutRelPath(top, fullPath);
     if (rel === null) return true;
     let stat: fs.Stats | undefined;
     try {
       stat = fs.lstatSync(fullPath, { throwIfNoEntry: false });
     } catch {
       return false;
     }
     return stat !== undefined && stat.isFile();
   }
   ```
   Do not use these alternatives: adding a log call to the catch (still flagged as log-plus-default), adding a filler statement to get the `try` back to 3 statements (works around the rule without improving the code), removing the `try` (a permission or `ELOOP` error would then crash `tests base` instead of reading as "changed"), or adding a `slop-scan.config.json` override (the gate's own guidance says to fix the code where it is).
2. Rebuild `dist/` in the same change (`pnpm build`), per `.agents/rules.md` § Engine builds.

## Out-of-Scope Recommendations

- `docs/plans/202612/1169-cut-hardening-stops-plan.md` (Task 9 DONE WHEN): add `pnpm bkit:slop:delta` next to the `rg` checks for cut-only tasks that shrink a `try` block; this is planning-process advice, not part of this fix.

## Blast Radius

Localised. `isSafeRegularCheckoutFile` is module-private and has one caller (`tests-base.ts:646`, `return !isSafeRegularCheckoutFile(top, statusPath);`). The new shape returns the same value for every input: `true` outside the checkout, `false` when `lstatSync` throws, otherwise `stat !== undefined && stat.isFile()`. Compatible.

## Suggested Tests

- No new test is needed for the reshape, because the function's behaviour does not change. The existing `tests-base.integration.test.ts` cases "rejects source edits and unsafe generated output claims" (line 2111) and "keeps source verified after a prior checkout-relative diagnostic output is removed" (line 3044) run the diagnose path; whether either one reaches the status-file branch at `tests-base.ts:646` was not checked.
- Optional regression test, if the remediator wants the status-file branch pinned: a `tests base` diagnose run where the `--file` status path inside the checkout is a symbolic link should report the source as `changed`, and one where it is a regular file should not.

## Verification Commands

- `cd "/Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops" && pnpm bkit:slop:delta` — expect `passed: true` and no `added` row for `tests-base.ts`.
- `cd "/Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops" && pnpm build`
- `cd "/Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops" && pnpm exec vitest run .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.integration.test.ts`
- `cd "/Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops" && pnpm bkit:gate:static-unit-integration` — the full gate, because the unit, bats, awake and integration stages did not run in `run-tests-1`.

## Hypotheses

### Hypothesis 1: Task 9's cut shrank the `try` in `isSafeRegularCheckoutFile` from 3 statements to 2, so its unchanged `catch { return false; }` now falls inside slop-scan's `defensive.error-obscuring` window

#### Reason

`run-tests-1.md:65` names `.bkit/core/engine/commands/workflow/tests-base.ts:537` as the only net-new finding. Line 537 is the `try` of `isSafeRegularCheckoutFile`, which plan Task 9 changes: "drop the `realpathSync` comparison and the executable-bit test; keep \"a regular file\"".

#### Act

Compared the base function (`git show 3f90829b72ef15ea6e450d29c18d82ee419920e7:.bkit/core/engine/commands/workflow/tests-base.ts`, lines 635-645) with the working tree (lines 534-543). Read `node_modules/slop-scan/src/rules/error-obscuring.ts` (slop-scan 0.3.0) and `node_modules/slop-scan/src/facts/try-catch.ts:58-68,100-160,290-303`. Ran `slop-scan scan . --json` on scratch copies of the current, base and proposed shapes in `/private/tmp/claude-501/s/383818615926/scratchpad/slopprobe/src/`.

#### Observe

Base try block has 3 statements: `const stat = fs.lstatSync(...)`, `if (!stat || !stat.isFile() || (stat.mode & 0o111) !== 0) return false;`, `return fs.realpathSync(fullPath) === path.join(...)`.

Current try block has 2 statements: `const stat = fs.lstatSync(fullPath, { throwIfNoEntry: false });` and `return stat !== undefined && stat.isFile();`. The catch block is unchanged: `catch { return false; }`.

Rule filter (`error-obscuring.ts`): `isValidTryCatchTarget(summary) && summary.tryStatementCount <= 2 && (summary.catchReturnsDefault || ...)`.

Probe exemption (`try-catch.ts:296-302`): `tryStatementCount <= 2 && (catchReturnsDefault || catchThrowsGeneric) && operationPaths.length > 0 && operationPaths.every((operationPath) => FILE_SYSTEM_EXISTENCE_METHODS.has(...))`. `FILE_SYSTEM_EXISTENCE_METHODS` includes `"lstatSync"`, but the current try also calls `stat.isFile`, which is not in that set.

Scratch scan output: `[{"ruleId":"defensive.error-obscuring","path":"src/current.ts","evidence":["line 3: default-return, boundary=filesystem"]}]`. `src/base.ts` and `src/proposed.ts` gave no finding.

#### Result

CONFIRMED — the slop-scan tool itself flags the current shape and does not flag the base shape or the proposed one.

### Hypothesis 2: The finding is a phantom from untracked or gitignored build output in the live tree (knowledge row `kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba`)

#### Reason

`bkit ci slop` scans the live tree against a clean base worktree, and that difference has caused false "added" findings before.

#### Act

Checked the finding's path against `git status --short` and the tracked source.

#### Observe

`.bkit/core/engine/commands/workflow/tests-base.ts:537` is a tracked source file that this branch changed (`git log --oneline 3f90829b..HEAD -- .bkit/core/engine/commands/workflow/tests-base.ts` lists `4fe510400` and `ab446edcb`). `git status --short` shows only `M docs/plans/202612/logs/1169-cut-hardening-stops/status.jsonl` and this file as untracked.

#### Result

REFUTED — the finding sits in tracked, edited source, not in build output.

### Hypothesis 3: The finding is the old catch moved to a new line number, which the line-based delta (`delta.byLocations()`) misreads as added

#### Reason

The rule's delta matches findings by path and line, and the function moved from line 635 to line 534.

#### Act

Ran the scratch scan on the base shape (Hypothesis 1).

#### Observe

`src/base.ts` gave no `defensive.error-obscuring` finding, so the base catch at line 638 was never a finding that could have moved.

#### Result

REFUTED — the finding is new, not a moved one.
