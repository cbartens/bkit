Verdict: PASS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

NORMAL — root cause is pinpointed to `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:203` (`isClosingFence`) by `slop-scan` AST analysis and a concrete, behavior-identical in-place fix exists outside all 24 locked `it(...)` test blocks.

## CI Run

NOT CHECKED: failure occurred locally during `build-run-tests` (`pnpm bkit:gate:static-unit-integration`), not in a remote CI run.

## Prior Attempts Reviewed

None (first `build-run-tests` attempt, `attempt: 1`, `run: 1`; `build-decision-1-2.md` carries only `by: headless` answers for Tasks 15–23 with no `by: owner|manager` overrides).

## Prior Knowledge

- `steps-finish-refuses-a-code-step-whose-planned-test-file-changed` + `914-blocked-line-lets-a-planned-test-change-through`: applied as verification against `.bkit/core/engine/commands/workflow/tests.ts:940-987` that editing helper `isClosingFence` at lines 203–205 stays strictly outside all 24 recorded `it(...)` blocks (starting at line 1118) and preserves every recorded `block` hash.
- `1153-managed-run-ask-point-authority` (`decided.by: owner`): applied to confirm the remediation preserves all 24 authority tests and the owner-confirmed four-group policy untouched.
- `kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba`: checked and ruled out phantom findings from gitignored build output (finding is on tracked source `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:203`).

## Related Issues

NOT CHECKED: failure is a local static-gate violation on a helper newly added in commit `64a733065`; no tracker incident search was needed.

## Failures

`pnpm bkit:gate:static-unit-integration` exited 1 inside `pnpm bkit:gate:static` on `pnpm bkit:slop:delta` (`bkit ci slop`).

- Passing earlier static checks in `run-tests-1.md`: `pnpm typecheck` (`tsc --noEmit` + `tsc -p tsconfig.test.json`), `pnpm lint` (`oxlint`, 0 warnings / 0 errors on 406 files), `pnpm format:check` (`prettier --check .`), `pnpm format:tables:check` (0/156 files), `pnpm bkit:lint:prose` (0 errors, 3 warnings in 153 files).
- Failing static check: `pnpm bkit:slop:delta` (`bkit ci slop`) reported 1 net-new finding (`netFindingCount: 1`, `netScore: 2`):
  - `added | .bkit/core/engine/audits/workflows/ask-point-authority.test.ts | 203 | structure.pass-through-wrappers | Found 1 pass-through wrapper`
  - Direct `slop-scan scan` evidence: `isClosingFence at line 203 -> RegExp.test`.
- Downstream tiers (`pnpm test:coverage:unit`, `pnpm bkit:test:bats`, `pnpm bkit:test:awake`, `pnpm test:integration`) did not run because `bkit:gate:static` stops at the first red tier. (Prior `build-holistic-gate-1-3.md` ran `bkit:gate:changed`, which executes Vitest, `oxlint`, `prettier`, and `tsc`, but does not invoke `bkit:slop:delta`; all 24 tests in `ask-point-authority.test.ts` passed there.)

## Root Cause

- **Proximate cause:** Commit `64a733065` (`chore(1153-may-answer-each): plan-execute group 5 attempt 1`, Task 21) extracted helper `isClosingFence` at `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:203-205`:
  ```ts
  function isClosingFence(raw: string, fence: { char: string; len: number }): boolean {
    return new RegExp(`^\\s*${fence.char}{${fence.len},}\\s*$`).test(raw);
  }
  ```
- **Mechanism in `slop-scan@0.3.0`:** In `node_modules/slop-scan/dist/node-entry.js:178368-178381` and `178463-178471` (`collectFunctionSummary` / `expressionIsPassthrough`), any function whose block body has `statements.length === 1` consisting of a `ReturnStatement` returning a `CallExpression` whose arguments are all direct parameter identifiers is classified as `isPassThroughWrapper = true`. Here `new RegExp(...).test(raw)` is a `CallExpression` whose sole argument `raw` is a direct parameter identifier (`parameters = ["raw", "fence"]`); `slop-scan` does not inspect the callee receiver (`new RegExp(...)`) for non-trivial parameter use (`fence.char`, `fence.len`), so it flags `isClosingFence at line 203 -> RegExp.test` under `structure.pass-through-wrappers`.
- **Contributing factor:** Group 5's `bkit:gate:changed` does not run `bkit:slop:delta`, so the net-new slop finding surfaced for the first time in `build-run-tests` (`pnpm bkit:gate:static-unit-integration`).

## Rot Signals

None

## Recommended Remediation

1. **`.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:203-205`** (in scope; strictly outside all 24 locked `it(...)` blocks which begin at line 1118; zero edits to `slop-scan.config.json` and zero caller rewiring at lines 232, 272, 308):
   Replace `isClosingFence` in place with a two-statement, allocation-free string check that is behaviorally identical to `/^\s*${fence.char}{${fence.len},}\s*$/` (since `String.prototype.trim()` strips the exact JS `\s` whitespace set and `fence.char` is a single character `` ` `` or `~`):
   ```ts
   function isClosingFence(raw: string, fence: { char: string; len: number }): boolean {
     const trimmed = raw.trim();
     return trimmed.length >= fence.len && trimmed === fence.char.repeat(trimmed.length);
   }
   ```
   - Why this cleanly resolves the failure without weakening any gate or rewiring callers:
     - `statements.length` is 2 (`const trimmed = raw.trim();` and `return ...`) and the returned expression is a `BinaryExpression` (`&&`), not a `CallExpression`, so `slop-scan`'s `collectFunctionSummary` / `expressionIsPassthrough` sets `isPassThroughWrapper = false` on two independent checks.
     - Eliminates per-line `new RegExp(...)` compilation inside fenced code blocks while preserving exact CommonMark closing-fence semantics (leading/trailing whitespace, same fence char repeated at least `fence.len` times, no trailing info text).
     - Keeps `isClosingFence` at its existing name and signature, so callers at lines 232, 272, and 308 remain untouched (honouring `.agents/rules.md` `Slop gate` / `Fix code not gates`) and all 24 recorded `it(...)` blocks (lines 1118–2477) keep identical `blockHash` values under `touchedTests`.

## Out-of-Scope Recommendations

None

## Blast Radius

Localised — `isClosingFence` is an unexported file-local helper in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`, invoked only at lines 232, 272, and 308 inside `parseAuthorityTable` in the same file. No other module, test, or public contract depends on it.

## Suggested Tests

Existing recorded tests in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` (specifically Tasks 12 and 21: `parseAuthorityTable and splitEscapedPipeRow handle fenced blocks, missing separators, missing closing pipes, and escaped backslashes` and `parseAuthorityTable rejects separator column-count mismatches and ignores single-line inline triple-backtick spans`) already exercise fenced code blocks and closing-fence matching; do not modify any recorded `it(...)` block. Verify with `pnpm bkit:test:file .bkit/core/engine/audits/workflows/ask-point-authority.test.ts` and `pnpm bkit:slop:delta`.

## Verification Commands

```bash
pnpm bkit:test:file .bkit/core/engine/audits/workflows/ask-point-authority.test.ts
pnpm bkit:slop:delta
pnpm bkit:gate:static-unit-integration
```

## Hypotheses

### Hypothesis 1: `isClosingFence` at line 203 triggers `structure.pass-through-wrappers` because its single-statement `return new RegExp(...).test(raw)` body passes direct parameter `raw` to `.test(...)`

#### Reason

`run-tests-1.md` points directly to `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:203` with `structure.pass-through-wrappers`, and line 203 is `function isClosingFence(raw: string, fence: { char: string; len: number }): boolean { return new RegExp(\`^\\s*${fence.char}{${fence.len},}\\s*$\`).test(raw); }`.

#### Act

Read `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:193-206`, inspected `node_modules/slop-scan/src/rules/pass-through-wrappers.ts` and `node_modules/slop-scan/dist/node-entry.js:178368-178471`, and ran `./node_modules/.bin/slop-scan scan .bkit/core/engine/audits/workflows --json | jq '.findings | map(select(.path | contains("ask-point-authority")))'` (1-minute load 9.60).

#### Observe

```
[bkit-ci]   added     .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:203  structure.pass-through-wrappers  Found 1 pass-through wrapper
```

```json
[
  {
    "ruleId": "structure.pass-through-wrappers",
    "family": "structure",
    "severity": "strong",
    "scope": "file",
    "path": "ask-point-authority.test.ts",
    "message": "Found 1 pass-through wrapper",
    "evidence": [
      "isClosingFence at line 203 -> RegExp.test"
    ],
    "score": 2,
    "locations": [
      {
        "path": "ask-point-authority.test.ts",
        "line": 203
      }
    ]
  }
]
```

#### Result

CONFIRMED — `slop-scan@0.3.0` (`expressionIsPassthrough` / `collectFunctionSummary`) flags any single-statement `return call(...directParams)` block without checking parameter usage inside the callee receiver (`new RegExp(...)`), producing the exact finding `isClosingFence at line 203 -> RegExp.test`.

### Hypothesis 2: The `bkit:slop:delta` failure is a phantom finding from gitignored build output or line-shift delta noise (`kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba`)

#### Reason

`docs/knowledge.jsonl` records `kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba`, where `bkit ci slop` scanning `--head .` against a clean base worktree can surface phantom added findings from untracked build artifacts.

#### Act

Checked `git status --short`, `git show 64a733065 -- .bkit/core/engine/audits/workflows/ask-point-authority.test.ts`, and ran direct `slop-scan scan` on `.bkit/core/engine/audits/workflows`.

#### Observe

```
commit 64a7330655aac23e798223e3a56e49e18c41e4d4
+function isClosingFence(raw: string, fence: { char: string; len: number }): boolean {
+  return new RegExp(`^\\s*${fence.char}{${fence.len},}\\s*$`).test(raw);
+}
```

#### Result

REFUTED — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` is a tracked branch file, `isClosingFence` was newly introduced in commit `64a733065`, and direct `slop-scan scan` confirmed the live finding on line 203.

### Hypothesis 3: Editing `isClosingFence` in place at lines 203–205 would trip the recorded-test lock in `bkit steps finish`

#### Reason

`docs/knowledge.jsonl` (`steps-finish-refuses-a-code-step-whose-planned-test-file-changed`) and `docs/decisions.jsonl` (`914-blocked-line-lets-a-planned-test-change-through`) forbid altering recorded planned tests during code/fix steps.

#### Act

Read `.bkit/core/engine/commands/workflow/tests.ts:940-987`, checked every `build-tests-red` row in `docs/plans/202612/logs/1153-may-answer-each/status.jsonl`, and listed every `it(` line in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`.

#### Observe

```
.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1118:  it("canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose", () => {
...
.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:2408:  it("validateAuthorityTable rejects consumer-unclean leaks in post-table prose, fenced blocks, and repo-qualified issue references", () => {
```
In `.bkit/core/engine/commands/workflow/tests.ts:960-985`:
```
    const now = blockHash(textOf(t.test), t.testName);
    let block = t.block ?? null;
    if (block === null) block = blockHash(blobText(top, t.blob ?? t.text), t.testName);
    ...
    if (now !== block) hit(false);
```

#### Result

REFUTED — all 24 recorded tests in `status.jsonl` carry per-block `block` hashes and span lines 1118–2477, so editing helper `isClosingFence` at lines 203–205 leaves every locked `it(...)` block hash identical.
