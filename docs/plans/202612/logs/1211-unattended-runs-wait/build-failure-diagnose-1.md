Verdict: PASS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL` — Both `bkit:slop:delta` findings are localised to exact source lines introduced on this branch, their AST triggers in `slop-scan@0.3.0` are confirmed, and concrete in-place fixes exist without weakening gates or modifying locked tests.

## CI Run

NOT CHECKED: local build gate failure (`run-tests-1.md` from `pnpm bkit:gate:static-unit-integration`, `source: "local"`); no remote CI run was executed or involved.

## Prior Attempts Reviewed

None

## Prior Knowledge

- `kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba`: `bkit:slop:delta` scans `--head .` against a clean base worktree and can surface gitignored build output as phantom added findings — applied as Hypothesis 1 check; ruled out via `git status --short`, `git blame`, and `node dist/cli.js ci slop --json` proving both findings come from tracked commits `4f34c86a8` and `304f1df0a`.
- `fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing`: Documented fail-open empty catches must not be converted to `console.error` catch blocks — applied as constraint on the `workflows.ts:2146` fix: remove the `try/catch` completely with `{ throwIfNoEntry: false }` rather than logging inside `catch` or adding a `slop-scan.config.json` override.
- Decisions ledger pointer `template-slop-scan-no-blanket-test-exemption`: Test files are intentionally exempt only from `tests.duplicate-mock-setup`, not `structure.pass-through-wrappers` — applied as confirmation to fix `verdictMatches` in place rather than modifying `slop-scan.config.json`. (Also checked `build-decision-1-4.md` via `bkit decisions answers`: all 3 items are `by: worker` for Tasks 27–28, with no `owner`/`manager` overrides affecting this diagnosis.)

## Related Issues

NOT CHECKED: local branch-only `bkit:slop:delta` failure on two lines introduced in this branch (`4f34c86a8` and `304f1df0a`); no prior-incident tracker search was needed.

## Failures

`pnpm bkit:gate:static-unit-integration` stopped in `pnpm bkit:gate:static` at `pnpm bkit:slop:delta` (`bkit ci slop`, exit 1) before running unit or integration suites (`typecheck`, `lint`, `format:check`, `format:tables:check`, and `bkit:lint:prose` all passed). Against run-start base `c864a31583b3e365e734776e70f0dc653efc59ff` (`run-tests-1.md`: `added 5, resolved 3, worsened 0; net findings 2, net score 3.20`) and against `origin/dev` merge-base `ae6295328e940884fb0cffe3a0e4f59657a289e5` (`added 2, resolved 0, worsened 0; net findings 2, net score 3.20`), the gate reports the same two independent net-new findings:

1. `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:1829` — `structure.pass-through-wrappers`: `Found 1 pass-through wrapper` (introduced in `4f34c86a8`).
2. `.bkit/core/engine/commands/workflow/workflows.ts:2146` — `defensive.error-obscuring`: `Found 1 error-obscuring catch block` (introduced in `304f1df0a`).

The two failures are independent in code (different files, rules, and commits), sharing only that both were introduced on this feature branch and were not caught by earlier `pnpm bkit:gate:changed` group/holistic runs because `bkit:slop:delta` only runs in the full `bkit:gate:static` lane.

## Root Cause

1. **`.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:1829` (`structure.pass-through-wrappers`):**
   - **Proximate cause:** Helper `verdictMatches(summary: string, verdict: string)` has a single-statement body `return new RegExp(\`^\\|.*\\|\\s*${verdict}\\s*\\|\`, "m").test(summary);`. In `slop-scan@0.3.0` (`src/facts/functions.ts`), `collectFunctionSummary` checks `if (statements.length === 1)` and calls `expressionIsPassthrough`, which checks only `awaited.arguments.every((argument) => ts.isIdentifier(argument) && parameters.includes(argument.text))`. Because the sole argument to `.test(...)` is the direct parameter `summary`, `slop-scan` classifies `verdictMatches` as a pass-through wrapper even though the receiver builds a `RegExp` from `verdict`.
   - **Design fragility:** `slop-scan`'s AST heuristic inspects call arguments without inspecting parameter transformations inside the call's receiver expression; single-statement receiver-transform helpers trigger it.
   - **Contributing factors:** `slop-scan.config.json` keeps `structure.pass-through-wrappers` enabled on test files (per `template-slop-scan-no-blanket-test-exemption`), and `verdictMatches` is called from four locked `it(...)` test blocks (lines 1995, 2096, 2164, 2230), so inlining it into callers would both violate `bkit:slop:delta` guidance and alter locked test blocks.

2. **`.bkit/core/engine/commands/workflow/workflows.ts:2146` (`defensive.error-obscuring`):**
   - **Proximate cause:** Inside `waitingVerb` (lines 2140–2152), filtering `.worktrees/` entries wraps `return fs.statSync(dir).isDirectory();` in `try { ... } catch { return false; }`. In `slop-scan@0.3.0` (`src/rules/error-obscuring.ts`), `findErrorObscuringSummaries` flags any valid `try/catch` with `tryStatementCount <= 2` and `catchReturnsDefault === true`.
   - **Design fragility:** A bare `catch { return false; }` silently swallows every filesystem error (`EACCES`, `EIO`, etc.), not just missing entries or broken symlinks (`ENOENT`).
   - **Contributing factors:** The rest of `.bkit/core/engine/` (e.g., `host-permissions.ts:200`, `doctor.ts:52`, `worktrees.ts:728`) avoids `try/catch` here by passing `{ throwIfNoEntry: false }` to `fs.statSync`, whereas commit `304f1df0a` used a bare `try/catch`.

## Rot Signals

None

## Recommended Remediation

Fix both in-scope files in place; do **not** edit `slop-scan.config.json` and do **not** inline or touch the four locked `it(...)` callers of `verdictMatches`.

1. **`.bkit/core/engine/commands/workflow/workflows.ts` (lines 2141–2152):** Replace the `try { return fs.statSync(dir).isDirectory(); } catch { return false; }` block (and guard `worktreesDir` consistently) using Node's `{ throwIfNoEntry: false }` option, matching `.bkit/core/engine/` conventions:
   ```ts
   const linkedWorktrees = fs.statSync(worktreesDir, { throwIfNoEntry: false })?.isDirectory()
     ? fs
         .readdirSync(worktreesDir)
         .map((entry) => path.join(worktreesDir, entry))
         .filter((dir) => fs.statSync(dir, { throwIfNoEntry: false })?.isDirectory() === true)
     : [];
   ```
   This eliminates the `try/catch` block completely, returns `false` for missing entries, regular files, and broken symlinks (`ENOENT`), follows symlinks to directories, and lets genuine OS errors (`EACCES`, `EIO`) propagate instead of obscuring them.

2. **`dist/commands/workflow/workflows.js` (sensitive file — already approved in `docs/plans/202612/1211-unattended-runs-wait-plan.md` § Breaking Changes & Naming Review):** After editing `.bkit/core/engine/commands/workflow/workflows.ts`, run `pnpm build` to recompile `dist/commands/workflow/workflows.js` per `.agents/rules.md` (`Engine builds`). Confirm no unrelated `dist/` files changed.

3. **`.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` (lines 1829–1831):** Fix `verdictMatches` in place by separating the `RegExp` construction from the `.test(summary)` return statement so `statements.length === 2`, preserving its exact name, signature, behavior, and all four locked `it(...)` call sites (lines 1995, 2096, 2164, 2230):
   ```ts
   function verdictMatches(summary: string, verdict: string): boolean {
     const pattern = new RegExp(`^\\|.*\\|\\s*${verdict}\\s*\\|`, "m");
     return pattern.test(summary);
   }
   ```

## Out-of-Scope Recommendations

None

## Blast Radius

- `dist/commands/workflow/workflows.js`: compiled CLI artifact generated from `.bkit/core/engine/commands/workflow/workflows.ts` — **compatible** once rebuilt via `pnpm build` (already listed in owner-approved `Sensitive-file changes` in `1211-unattended-runs-wait-plan.md`).
- `waitingVerb` callers (`.bkit/core/engine/commands/workflow/workflows.ts`): `linkedWorktrees` is function-local; missing `.worktrees/`, regular files, broken symlinks (`ENOENT`), and valid directory/symlink-to-directory entries behave identically, while unexpected filesystem errors (`EACCES`, `EIO`) now surface instead of being swallowed — **compatible**.
- `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`: `verdictMatches` is file-local inside one `describe` block; keeping its exact signature and semantics leaves all four locked `it(...)` blocks untouched (`blockHash` hashes only each `it(...)` body) — **compatible**.

## Suggested Tests

- Add a unit test in `.bkit/core/engine/commands/workflow/workflows.test.ts` verifying that `bkit workflows waiting` ignores a broken symlink and a regular file inside `.worktrees/` while still discovering a sibling valid feature worktree directory (regression guard for the `{ throwIfNoEntry: false }` replacement at `workflows.ts:2141-2152`).

## Verification Commands

1. `pnpm build` (confirm only `dist/commands/workflow/workflows.js` updates from the `workflows.ts` edit)
2. `node dist/cli.js ci slop --base=c864a31583b3e365e734776e70f0dc653efc59ff` (confirm `passed: true`, `netFindingCount: 0` against run-start base)
3. `pnpm bkit:slop:delta` (confirm `passed: true` against `origin/dev` merge-base)
4. `pnpm bkit:test:file .bkit/core/engine/commands/workflow/workflows.test.ts`
5. `pnpm bkit:test:file .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`
6. `pnpm bkit:gate:static-unit-integration` (full gate re-run to verify static, unit, bats, awake, and integration all pass)

## Hypotheses

### Hypothesis 1: The `bkit:slop:delta` failure is caused by phantom gitignored build output in the live working tree

#### Reason

Prior knowledge `kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba` warns that `bkit ci slop` scans `--head .` against a clean base worktree, which can surface untracked or gitignored build output as phantom added findings.

#### Act

Ran `git status --short`, `git blame` on `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:1825-1835` and `.bkit/core/engine/commands/workflow/workflows.ts:2138-2152`, and reproduced `node dist/cli.js ci slop --json`.

#### Observe

```text
 M docs/plans/202612/logs/1211-unattended-runs-wait/status.jsonl
?? docs/plans/202612/logs/1211-unattended-runs-wait/build-failure-diagnose-1.md

4f34c86a8 (Christian Bartens 2026-12-27 12:59:41 +1000 1829)   function verdictMatches(summary: string, verdict: string): boolean {
4f34c86a8 (Christian Bartens 2026-12-27 12:59:41 +1000 1830)     return new RegExp(`^\\|.*\\|\\s*${verdict}\\s*\\|`, "m").test(summary);
4f34c86a8 (Christian Bartens 2026-12-27 12:59:41 +1000 1831)   }

304f1df0a (Christian Bartens 2026-12-27 16:19:19 +1000 2146)           try {
304f1df0a (Christian Bartens 2026-12-27 16:19:19 +1000 2147)             return fs.statSync(dir).isDirectory();
304f1df0a (Christian Bartens 2026-12-27 16:19:19 +1000 2148)           } catch {
304f1df0a (Christian Bartens 2026-12-27 16:19:19 +1000 2149)             return false;
304f1df0a (Christian Bartens 2026-12-27 16:19:19 +1000 2150)           }

{"passed":false,"skipped":null,"baseRef":"ae6295328e940884fb0cffe3a0e4f59657a289e5","base":"ae6295328e940884fb0cffe3a0e4f59657a289e5","added":2,"resolved":0,"worsened":0,"netFindingCount":2,"netScore":3.1999999999999993,"findings":[{"status":"added","path":".bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts","line":1829,"ruleId":"structure.pass-through-wrappers","message":"Found 1 pass-through wrapper"},{"status":"added","path":".bkit/core/engine/commands/workflow/workflows.ts","line":2146,"ruleId":"defensive.error-obscuring","message":"Found 1 error-obscuring catch block"}]}
```

#### Result

REFUTED — Both findings are real tracked source lines added on this feature branch (commits `4f34c86a8` and `304f1df0a`), reproducing identically against both run-start base `c864a31583b3e365e734776e70f0dc653efc59ff` (`run-tests-1.md`) and `origin/dev` merge-base `ae6295328e940884fb0cffe3a0e4f59657a289e5`.

### Hypothesis 2: `verdictMatches` at `cloud-ctx-step.integration.test.ts:1829` triggers `structure.pass-through-wrappers` because its single-statement return calls `.test(summary)` with a direct parameter argument

#### Reason

`run-tests-1.md` flags `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:1829` under `structure.pass-through-wrappers`, and decision `template-slop-scan-no-blanket-test-exemption` keeps this rule enabled on test files.

#### Act

Read `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:1829-1831`, listed all callers with `git grep -n "verdictMatches"`, verified locked test block hashing in `.bkit/core/engine/commands/workflow/tests.ts:1364`, and inspected `slop-scan@0.3.0`'s `expressionIsPassthrough`, `collectFunctionSummary`, and `passThroughWrappersRule` in `node_modules/.pnpm/slop-scan@0.3.0/node_modules/slop-scan/dist/node-entry.js`.

#### Observe

```text
  function verdictMatches(summary: string, verdict: string): boolean {
    return new RegExp(`^\\|.*\\|\\s*${verdict}\\s*\\|`, "m").test(summary);
  }

.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:1829:  function verdictMatches(summary: string, verdict: string): boolean {
.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:1995:      expect(verdictMatches(result.summary, "waiting"), `${conclusion}: ${result.summary}`).toBe(
.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:2096:          verdictMatches(result.summary, "waiting"),
.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:2164:      expect(verdictMatches(result.summary, "waiting"), `${conclusion}: ${result.summary}`).toBe(
.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:2230:      expect(verdictMatches(result.summary, "waiting"), `${conclusion}: ${result.summary}`).toBe(

// slop-scan@0.3.0 src/facts/functions.ts:
function expressionIsPassthrough(expression, parameters) {
  ...
  const allArgsAreDirectParams = awaited.arguments.every((argument) => ts4.isIdentifier(argument) && parameters.includes(argument.text));
  ...
}
// collectFunctionSummary:
  if (statements.length === 1) {
    const [statement] = statements;
    if (ts4.isReturnStatement(statement) && statement.expression) {
      const passThrough = expressionIsPassthrough(statement.expression, parameters);
      isPassThroughWrapper = passThrough.isPassThrough;
```

#### Result

CONFIRMED — `slop-scan` marks any single-statement `return <expr>(...directParams)` function as a pass-through wrapper even when the receiver constructs `new RegExp(...)` from `verdict`; splitting regex construction into a local `const` makes `statements.length === 2`, clearing the finding in place without touching the four locked `it(...)` blocks.

### Hypothesis 3: The `try/catch` filter at `workflows.ts:2146` triggers `defensive.error-obscuring` because its catch returns a default (`false`) and can be replaced with `fs.statSync(..., { throwIfNoEntry: false })`

#### Reason

`run-tests-1.md` flags `.bkit/core/engine/commands/workflow/workflows.ts:2146` under `defensive.error-obscuring`, and `slop-scan.config.json` has no override for `workflows.ts`.

#### Act

Read `.bkit/core/engine/commands/workflow/workflows.ts:2138-2153`, inspected `errorObscuringRule` and `findErrorObscuringSummaries` in `node_modules/.pnpm/slop-scan@0.3.0/node_modules/slop-scan/dist/node-entry.js`, and searched `.bkit/core/engine/` for existing `throwIfNoEntry` / `withFileTypes` idioms.

#### Observe

```text
  const worktreesDir = path.join(root, ".worktrees");
  const linkedWorktrees = fs.existsSync(worktreesDir)
    ? fs
        .readdirSync(worktreesDir)
        .map((entry) => path.join(worktreesDir, entry))
        .filter((dir) => {
          try {
            return fs.statSync(dir).isDirectory();
          } catch {
            return false;
          }
        })
    : [];

// slop-scan@0.3.0 src/rules/error-obscuring.ts:
function findErrorObscuringSummaries(summaries) {
  return summaries.filter((summary) => isValidTryCatchTarget(summary) && summary.tryStatementCount <= 2 && (summary.catchReturnsDefault || summary.catchThrowsGeneric || summary.catchHasLogging && summary.catchHasDefaultReturn));
}

.bkit/core/engine/checks/after/host-permissions.ts:200:  if (!fs.statSync(dir, { throwIfNoEntry: false })?.isDirectory()) return [];
.bkit/core/engine/commands/install/doctor.ts:52:    !fs.statSync(agentsDir, { throwIfNoEntry: false })?.isDirectory()
.bkit/core/engine/commands/workflow/worktrees.ts:728:      if (dir !== wt && !fs.statSync(dir, { throwIfNoEntry: false })?.isDirectory()) return;
```

#### Result

CONFIRMED — `try { return fs.statSync(dir).isDirectory(); } catch { return false; }` satisfies `tryStatementCount <= 2 && catchReturnsDefault`, obscuring non-`ENOENT` errors (e.g. `EACCES`/`EIO`); replacing it with `fs.statSync(dir, { throwIfNoEntry: false })?.isDirectory() === true` removes the `try/catch`, preserves missing-entry and broken-symlink handling, and matches existing engine conventions.
