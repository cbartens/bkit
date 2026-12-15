Verdict: PASS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

NORMAL — The failure is pinpointed to one line (`.bkit/core/engine/commands/workflow/review-findings.ts:139`) in `run-tests-1.md`, its AST trigger in `slop-scan` is verified verbatim, and a minimal in-place control-flow fix eliminates it cleanly.

## CI Run

NOT CHECKED: local Build Step 12 test gate failure (`pnpm bkit:gate:static-unit-integration` in `docs/plans/202612/logs/1237-shared-findings-engine/run-tests-1.md`); no remote CI run was requested or required.

## Prior Attempts Reviewed

None

## Prior Knowledge

- `fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing`: Documented fail-open empty catches covered by `slop-scan.config.json` overrides must not have `console.error` added (triggers `defensive.error-swallowing`) — applied as confirming `.bkit/core/engine/commands/workflow/review-findings.ts` has no override and the remediator must NOT add logging to silence `defensive.empty-catch`.
- `kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba`: `bkit:slop:delta` scans live working tree vs clean base worktree — applied as ruling out phantom build-artifact drift because `.bkit/core/engine/commands/workflow/review-findings.ts` is a tracked source file added on this branch.
- `bkit-generate-graph-refresh-reads-index-not-worktree`: `pnpm bkit:generate` runs `bkit:graph:refresh` against `git write-tree` (the index) rather than unstaged working-tree edits — applied as ensuring verification uses `pnpm bkit:graph:check` (and, only if symbols/edges ever changed in an unstaged subagent step, `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`).

## Related Issues

- #1237 — Shared Findings Engine and Build Challenge Validation (open) — https://github.com/cbartens/bkit/issues/1237
- #883 — Validate findings and make review converge (open) — https://github.com/cbartens/bkit/issues/883

## Failures

`pnpm bkit:gate:static-unit-integration` (Step 12, `run-tests-1.md`) exited 1 during `pnpm bkit:gate:static` → `pnpm bkit:slop:delta` (`bkit ci slop`):

- **Passed before failure:** `pnpm typecheck` (`tsc --noEmit` + `tsc -p tsconfig.test.json`), `pnpm lint` (oxlint: 0 warnings, 0 errors across 401 files), `pnpm format:check` (Prettier), `pnpm format:tables:check` (0/159 files need formatting), `pnpm bkit:lint:prose` (0 errors, 3 warnings across 153 files).
- **Failed:** `pnpm bkit:slop:delta` against base `ba0772fc6f9fa1d7c618bd42d00afa90e7e993ee`:
  - `added` `.bkit/core/engine/commands/workflow/review-findings.ts:139` — `defensive.empty-catch` — `Found 1 empty catch block` (net findings: 1, net score: `+1.90`).
- **Not run (short-circuited by static gate failure):** `pnpm test:coverage:unit`, `pnpm bkit:test:bats`, `pnpm bkit:test:awake`, `pnpm test:integration`.

## Root Cause

- **Proximate cause:** In `.bkit/core/engine/commands/workflow/review-findings.ts:127-146`, `realPathOrNearest(target)` wraps an outer `try { return fs.realpathSync(abs); } catch { ... }` around a `while (true)` ancestor-walking loop that has a second, inner `try { return path.join(fs.realpathSync(cur), ...tail); } catch { // Walk up until an existing ancestor resolves. }` at lines 139–143. Because `slop-scan`'s `defensive.empty-catch` rule (`node_modules/slop-scan/dist/node-entry.js:178840-178892, 179249-179283`) flags any `try` with `tryStatementCount <= 2` and `catchStatements.length === 0` unless `isDocumentedLocalFallback` is true (which requires the `try` block to contain only local variable declarations/assignments, not a `return` statement), the comment-only inner `catch` at line 139 triggers `defensive.empty-catch`.
- **Design fragility:** Splitting the initial `fs.realpathSync(abs)` probe from the ancestor loop duplicated the `try/catch` and left the inner `catch` with zero statements because loop-step advancement happened *before* the inner `try` instead of *inside* a single `catch`.
- **Contributing factors:** `realPathOrNearest` was added in commit `72ab0d7e3` (Group 6). Earlier per-group and holistic gates ran `pnpm bkit:gate:changed` (`scripts/gate/bkit-gate-changed.mjs`), which does not invoke `bkit:slop:delta`; Step 12 (`pnpm bkit:gate:static-unit-integration`) was the first run of `bkit:slop:delta` on the branch.

## Rot Signals

None

## Recommended Remediation

1. **`.bkit/core/engine/commands/workflow/review-findings.ts:127-146` (`realPathOrNearest`) — collapse the nested `try/catch` into one `while (true)` loop:**
   Replace lines 127–146 with:
   ```ts
   function realPathOrNearest(target: string): string {
     const abs = path.resolve(target);
     const tail: string[] = [];
     let cur = abs;
     while (true) {
       try {
         return path.join(fs.realpathSync(cur), ...tail);
       } catch {
         const parent = path.dirname(cur);
         if (parent === cur) return abs;
         tail.unshift(path.basename(cur));
         cur = parent;
       }
     }
   }
   ```
   - Preserves exact semantics for existing paths (`tail` is empty, `path.join(fs.realpathSync(abs))` returns the canonical real path), non-existent paths and dangling symlinks (walks up until an existing ancestor resolves and joins `...tail`), symlinks escaping the worktree (resolved by `fs.realpathSync`), and filesystem root fallback (`parent === cur` returns `abs`).
   - Satisfies all `slop-scan` `defensive.*` rules without weakening `slop-scan.config.json` or adding logging: `catchStatements.length === 4` (not `defensive.empty-catch`), no logging call (not `defensive.error-swallowing`), and neither a 1-statement default-literal return nor a generic rethrow (not `defensive.error-obscuring`).
   - Keeps the exact function name, signature, exports, and imports (no symbol or import-edge changes).
2. **Rebuild compiled engine output (`dist/commands/workflow/review-findings.js`):**
   Run `pnpm build` (per `.agents/rules.md` `Engine builds`) so `dist/` stays in sync with `.bkit/core/engine/commands/workflow/review-findings.ts` before `bkit steps finish` commits.
3. **Verify capability graph freshness:**
   Run `pnpm bkit:graph:check` (symbol count `71` and edges for `review-findings` are expected to stay unchanged; only if drift is reported, run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check`).

## Out-of-Scope Recommendations

None

## Blast Radius

- **`.bkit/core/engine/commands/workflow/review-findings.ts` (`normalizeEvidenceFile`, lines 159, 160, 162):** Sole caller of module-private `realPathOrNearest`. Compatible — identical canonical path output across existing files, symlinks, non-existent descendants, and root fallback.
- **`.bkit/core/engine/commands/workflow/review-findings.ts` (`findingCheckDedupKey`, `checkStaleEvidence`) and `.bkit/core/engine/commands/workflow/review.ts` (`review check`, `review open`):** Transitive callers of `normalizeEvidenceFile`. Compatible — no signature, return-value, or error-handling change.
- **`dist/commands/workflow/review-findings.js`:** Compiled engine output. Compatible once rebuilt via `pnpm build`.
- **`docs/capabilities.md`:** Capability graph entry `n_bkit_core_engine_commands_workflow_review_findings` (`71 symbols · 1 files`). Compatible — unchanged symbol count and import edges; verified by `pnpm bkit:graph:check`.

## Suggested Tests

Existing unit tests in `.bkit/core/engine/commands/workflow/review-findings.test.ts` (lines 1025–1036, 1328–1430) already cover non-existent repo paths (`/repo/root/src/a.ts`), linked worktrees, nested worktree escape rejection, and subdirectory resolution. Add one focused regression case in `.bkit/core/engine/commands/workflow/review-findings.test.ts` if not already covered: a non-existent file inside a symlinked directory pointing outside the worktree (confirming `realPathOrNearest` resolves the symlinked ancestor and `normalizeEvidenceFile` returns `""`) and a non-existent file inside the worktree (confirming `realPathOrNearest` resolves the existing worktree ancestor and returns the repo-relative path).

## Verification Commands

Check `sysctl -n vm.loadavg` (must be below load 10) before running:

```bash
pnpm build
pnpm bkit:slop:delta
pnpm bkit:test:file .bkit/core/engine/commands/workflow/review-findings.test.ts
pnpm typecheck
pnpm lint
pnpm format:check
pnpm bkit:graph:check
```

Then allow Build Step 12 to re-run `pnpm bkit:gate:static-unit-integration` to verify all static, unit, bats, awake, and integration tiers (since unit/bats/awake/integration were short-circuited by `bkit:slop:delta` in `run-tests-1.md`).

## Hypotheses

### Hypothesis 1: `realPathOrNearest` in `review-findings.ts` has a genuine net-new `defensive.empty-catch` finding introduced in Group 6

#### Reason

`run-tests-1.md` fails exclusively in `pnpm bkit:slop:delta` with one `added` finding at `.bkit/core/engine/commands/workflow/review-findings.ts:139` (`defensive.empty-catch`: `Found 1 empty catch block`). All earlier static checks (`typecheck`, `lint`, `format:check`, `format:tables:check`, `bkit:lint:prose`) passed.

#### Act

Read `.bkit/core/engine/commands/workflow/review-findings.ts` lines 127–146, `node_modules/slop-scan/dist/node-entry.js` lines 178840–178915 and 179249–179364, `git show 72ab0d7e3 -- .bkit/core/engine/commands/workflow/review-findings.ts`, and checked `scripts/gate/bkit-gate-changed.mjs` for `slop`.

#### Observe

```text
[bkit-ci] base ba0772fc6f9fa1d7c618bd42d00afa90e7e993ee (ba0772fc6f9fa1d7c618bd42d00afa90e7e993ee) vs working tree
[bkit-ci] added 1, resolved 0, worsened 0; net findings 1, net score 1.90
[bkit-ci] Net-new / worsened findings:
[bkit-ci]   added     .bkit/core/engine/commands/workflow/review-findings.ts:139  defensive.empty-catch  Found 1 empty catch block
[bkit-ci] FAIL — change adds/worsens slop on net.
```

`.bkit/core/engine/commands/workflow/review-findings.ts:139-143`:
```ts
      try {
        return path.join(fs.realpathSync(cur), ...tail);
      } catch {
        // Walk up until an existing ancestor resolves.
      }
```

`node_modules/slop-scan/dist/node-entry.js:179250-179252`:
```js
function findEmptyCatchSummaries(summaries) {
  return summaries.filter((summary) => isValidTryCatchTarget(summary) && summary.tryStatementCount <= 2 && summary.catchIsEmpty && !summary.isDocumentedLocalFallback);
}
```

`command grep -n "slop" scripts/gate/bkit-gate-changed.mjs` returned no matches (`NO_SLOP_IN_GATE_CHANGED`).

#### Result

CONFIRMED — Line 139's inner `try` block contains a single `return` statement (so `resolvesLocalValuesInTryBlock` is `false` and `isDocumentedLocalFallback` is `false`) paired with a comment-only `catch {}` (`catchIsEmpty === true`). It was introduced in commit `72ab0d7e3` (Group 6) and first surfaced in Step 12 because `bkit:gate:changed` does not run `bkit:slop:delta`.

### Hypothesis 2: The finding is a phantom build-artifact delta (`kn-32`) or requires a `slop-scan.config.json` override (`fail-open-empty-catch`)

#### Reason

Active knowledge rows `kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba` and `fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing` document cases where `bkit:slop:delta` fails on untracked build output or where an existing override expects an empty catch to stay empty.

#### Act

Read `slop-scan.config.json`, checked `git status -s` and `git log --oneline -- .bkit/core/engine/commands/workflow/review-findings.ts`, and inspected `realPathOrNearest` control flow alongside `slop-scan`'s `defensive.empty-catch`, `defensive.error-swallowing`, and `defensive.error-obscuring` rules.

#### Observe

- `slop-scan.config.json` has no override for `.bkit/core/engine/commands/workflow/review-findings.ts`.
- `.bkit/core/engine/commands/workflow/review-findings.ts` is tracked source added on this branch (7 commits, 0 reverts), not untracked build output.
- In `realPathOrNearest`, the outer `try { return fs.realpathSync(abs); } catch { ... }` and inner `try { return path.join(fs.realpathSync(cur), ...tail); } catch {}` duplicate the same `fs.realpathSync` lookup. Collapsing them into a single `while (true)` loop places the ancestor-walk statements (`const parent = path.dirname(cur); if (parent === cur) return abs; tail.unshift(path.basename(cur)); cur = parent;`) directly in the `catch` block (`catchStatements.length === 4`, no logging, no default literal return), satisfying all `defensive.*` rules without touching `slop-scan.config.json`.

#### Result

REFUTED — The finding is a real source-code defect in a tracked file, not a phantom artifact or a fail-open hook override; fixing `realPathOrNearest` in place resolves it cleanly without config changes or logging.
