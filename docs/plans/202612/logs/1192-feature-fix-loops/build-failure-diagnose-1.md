Verdict: PASS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

NORMAL — root cause is localised to two newly added catch-and-rethrow blocks at `.bkit/core/engine/commands/workflow/counters.ts:962` and `.bkit/core/engine/commands/workflow/steps.ts:1713` with a concrete fix in `render/models.ts`, `counters.ts`, and `steps.ts`.

## CI Run

NOT CHECKED: local build gate `run-tests-1.md` (`pnpm bkit:gate:static-unit-integration`); no remote CI run is involved.

## Prior Attempts Reviewed

None (first `build-run-tests` failure attempt; `build-decision-1-4.md` is an earlier `build.holistic` attempt-6 manager decision — Q1 `Try again` — that already resolved on holistic attempt 7 before `run-tests-1.md` ran, and does not override this `bkit:slop:delta` diagnosis).

## Prior Knowledge

- `fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing`: Documented fail-open empty catches must stay empty; adding `console.error` triggers `defensive.error-swallowing` and turns a GREEN `bkit:slop:delta` RED — applied as confirmation that `slop-scan` defensive catch rules are enforced strictly and must be fixed at the source rather than weakened via config overrides.
- `1192-extend-counters-progress-and-steps-finish` (`docs/decisions.jsonl`): Extend `bkit counters progress`, `challenge merge`, `steps finish`, and `decisions counts` for fix-loop tier resolution and cycle-free telemetry instead of adding a new CLI noun or importing `challenge.ts` from `steps.ts` — applied as an architectural constraint keeping the fix along the existing `render/models.ts` → `counters.ts` / `steps.ts` import edge.
- Scar tissue (`git rev-parse --is-shallow-repository` = `false`): no reverted commits touch `.bkit/core/engine/commands/workflow/counters.ts` or `.bkit/core/engine/commands/workflow/steps.ts` (corroborated against repo-wide revert commits).

## Related Issues

- #1192 — Feature: Fix loops raise model or effort when a round does not help (OPEN) — https://github.com/cbartens/bkit/issues/1192
- #294 — Slop audit (OPEN) — https://github.com/cbartens/bkit/issues/294

## Failures

`pnpm bkit:gate:static-unit-integration` exited 1 during `pnpm bkit:gate:static` on `pnpm bkit:slop:delta` (`bkit ci slop`, base `c864a31583b3e365e734776e70f0dc653efc59ff` vs working tree):

- Earlier static checks in `run-tests-1.md` (`pnpm typecheck`, `pnpm lint`, `pnpm format:check`, `pnpm format:tables:check`, `pnpm bkit:lint:prose`) all passed; downstream unit, bats, awake, and integration tiers did not execute because `bkit:gate:static` failed fast.
- `bkit:slop:delta` reported `added 5, resolved 3, worsened 0; net findings 2, net score 5.00` (the 3 resolved/added pairs are line-shifted pre-existing findings cancelled by `netNewFindings` in `commands/ci/ci.ts:200-218`).
- Both net-new findings are identical instances of `defensive.error-obscuring` (`generic-rethrow, boundary=none`, score `2.5` each = `5.00`):
  1. `.bkit/core/engine/commands/workflow/counters.ts:962` (`loopTier`) — `Found 1 error-obscuring catch block`
  2. `.bkit/core/engine/commands/workflow/steps.ts:1713` (`resolveRaisedAgent`) — `Found 1 error-obscuring catch block`

## Root Cause

- **Proximate cause:** Both `.bkit/core/engine/commands/workflow/counters.ts:962-969` (added in `#1192` Task 3) and `.bkit/core/engine/commands/workflow/steps.ts:1713-1720` (added in `#1192` Task 10) wrap a single-statement call `specs = parseRaisedSubagents(promptsMd)` inside a `try/catch` whose `catch` body is a single `throw new CommandError(EXIT.NO, ...)` statement.
- **Triggering rule:** `slop-scan`'s `defensive.error-obscuring` rule (`node_modules/slop-scan/src/rules/error-obscuring.ts:25-33` and `node_modules/slop-scan/src/facts/try-catch.ts:333-338`) flags any non-existence-probe `try/catch` with `tryStatementCount <= 2` where `catchStatements.length === 1` and that statement is `throw new ...` (`catchThrowsGeneric === true`). Both catch blocks evaluate to `generic-rethrow, boundary=none` with score `2.5` each (`5.00` total).
- **Design fragility and contributing factors:** `parseRaisedSubagents(promptsMdPath)` in `.bkit/core/engine/render/models.ts:203` throws plain `Error` on missing files, missing sections, malformed tables, duplicates, collisions, or unknown references. CLI workflow commands must raise `CommandError(EXIT.NO, ...)` so `commands/lib.ts:1018` prints `[bkit-<noun>] <message>` to stderr and exits `1` cleanly instead of terminating with an uncaught stack trace (tested by `steps.test.ts:7996` and `progress.integration.test.ts:195`). Unlike the repository's existing discriminated-result helpers in `.bkit/core/engine/shared/json.ts` (`readTextFile`, `parseJson`), `render/models.ts` exposed only the throwing `parseRaisedSubagents`, forcing both CLI callers to duplicate a catch-and-rethrow wrapper.

## Rot Signals

None

## Recommended Remediation

Fix the root cause by exposing a non-throwing result parser in `.bkit/core/engine/render/models.ts` (matching the repo's `.bkit/core/engine/shared/json.ts` `{ ok: true, ... } | { ok: false, ... }` idiom, `Decision order` steps 2, 3, and 5) and removing both catch-and-rethrow blocks in `counters.ts` and `steps.ts`. Do **not** add a `slop-scan.config.json` override (`Fix code not gates`) and do **not** game the AST check with dummy extra statements inside `try`/`catch`.

1. **`.bkit/core/engine/render/models.ts` (lines 195-308):**
   - Import `readTextFile` from `../shared/json.js`.
   - Export `type RaisedSubagentsRead = { ok: true; specs: RaisedSubagentSpec[] } | { ok: false; error: string }`.
   - Move the validation logic of `parseRaisedSubagents(promptsMdPath)` into `export function readRaisedSubagents(promptsMdPath: string): RaisedSubagentsRead`:
     - Check `if (!fs.existsSync(promptsMdPath))` and return `{ ok: false, error: `${LOG_PREFIX} Raised subagent pins: file not found: ${promptsMdPath}` }`.
     - Read the file via `const read = readTextFile(promptsMdPath); if (!read.ok) return { ok: false, error: `${LOG_PREFIX} Raised subagent pins: could not read ${promptsMdPath}` };` (avoids raw `fs.readFileSync` throwing on unreadable paths/directories while adding zero `try/catch` blocks).
     - Replace every `throw new Error(...)` in the parser with `return { ok: false, error: ... }` preserving the exact existing error strings, and return `{ ok: true, specs }` at the end.
   - Keep `export function parseRaisedSubagents(promptsMdPath: string): RaisedSubagentSpec[]` as a 3-statement wrapper:
     ```ts
     export function parseRaisedSubagents(promptsMdPath: string): RaisedSubagentSpec[] {
       const result = readRaisedSubagents(promptsMdPath);
       if (!result.ok) throw new Error(result.error);
       return result.specs;
     }
     ```
     Because the body has 3 statements (not a single `return target(...)`), `slop-scan`'s `structure.pass-through-wrappers` (`functions.ts:194-200`) does not flag it, and all existing callers/tests keep identical throwing behavior.

2. **`.bkit/core/engine/commands/workflow/counters.ts` (lines 31 and 960-975) — sensitive file (already owner-confirmed in `1192-feature-fix-loops-plan.md` § Sensitive-file changes; this change removes only the catch-and-rethrow block without altering limits, grants, exit codes, or messages):**
   - Change line 31 import from `parseRaisedSubagents` to `readRaisedSubagents` from `../../render/models.js`.
   - Replace lines 960-975 in `loopTier` with:
     ```ts
     const promptsMd = path.join(packageRoots.getBkitDocsRoot(), "prompts.md");
     const raised = readRaisedSubagents(promptsMd);
     if (!raised.ok) {
       throw new CommandError(EXIT.NO, raised.error);
     }
     const spec = raised.specs.find((s) => s.base === loop.fixAgent);
     if (!spec) {
       throw new CommandError(
         EXIT.NO,
         `Missing raised subagent entry for "${loop.fixAgent}" in ${promptsMd}`,
       );
     }
     ```

3. **`.bkit/core/engine/commands/workflow/steps.ts` (lines 33 and 1710-1728) — sensitive file (already owner-confirmed in `1192-feature-fix-loops-plan.md` § Sensitive-file changes; this change removes only the catch-and-rethrow block without altering tier validation, re-ask handling, exit codes, or messages):**
   - Change line 33 import from `{ configuredModel, parseRaisedSubagents }` to `{ configuredModel, readRaisedSubagents }` from `../../render/models.js`.
   - Replace lines 1710-1728 in `resolveRaisedAgent` with:
     ```ts
     const resolveRaisedAgent = (base: string): string => {
       const promptsMd = path.join(getBkitDocsRoot(), "prompts.md");
       const raised = readRaisedSubagents(promptsMd);
       if (!raised.ok) {
         throw new CommandError(EXIT.NO, raised.error);
       }
       const spec = raised.specs.find((s) => s.base === base);
       if (!spec) {
         throw new CommandError(
           EXIT.NO,
           `Missing raised subagent entry for "${base}" in ${promptsMd}`,
         );
       }
       return spec.raised;
     };
     ```

4. **Build and generated artifacts:**
   - Run `pnpm build` so `dist/` matches the updated `.ts` sources (`Engine builds`).
   - Note that adding the `../shared/json.js` import in `.bkit/core/engine/render/models.ts` adds a capability-graph edge (`render/models.ts` → `shared/json.ts`), which `bkit:generate` / `pnpm bkit:graph:refresh` will capture automatically on `steps finish`.

## Out-of-Scope Recommendations

None

## Blast Radius

- `.bkit/core/engine/render/models.ts` (`parseRaisedSubagents` callers: `extendLookupsWithRaised` at `render/models.ts:364`, `render/models.test.ts`, `audits/workflows/models-table-parity.test.ts`): **Compatible** — signature, return value, and thrown `Error` messages stay unchanged; `readRaisedSubagents` and `RaisedSubagentsRead` are strictly additive exports.
- `.bkit/core/engine/commands/workflow/counters.ts` (`loopTier`, `bkit counters progress`) and `.bkit/core/engine/commands/workflow/steps.ts` (`resolveRaisedAgent`, `bkit steps finish`): **Compatible** — identical `CommandError(EXIT.NO, ...)` exit code (`1`), `[bkit-counters]` / `[bkit-steps]` stderr formatting, error strings, and test-mock seams (`packageRoots.getBkitDocsRoot` and `pkgRootOverride`).
- `dist/` and `docs/capabilities.md`: **Compatible** — rebuilt cleanly by `pnpm build` and `bkit:generate` (`bkit:graph:refresh`) when the remediator finishes the step.

## Suggested Tests

- `.bkit/core/engine/render/models.test.ts`: Add unit tests for `readRaisedSubagents` covering `{ ok: true, specs }` on valid `prompts.md` and `{ ok: false, error }` on missing file, directory/unreadable path (for the `readTextFile` `!read.ok` branch to maintain V8 branch coverage), missing `### Raised subagent pins` section, and malformed/unknown-reference rows, asserting `parseRaisedSubagents` throws the exact same `error` message.
- Existing tests to keep green unchanged:
  - `.bkit/core/engine/commands/workflow/steps.test.ts` — `steps finish converts missing prompts.md raised section into CommandError EXIT.NO instead of uncaught throw`
  - `.bkit/core/engine/commands/workflow/progress.integration.test.ts` — `counters progress CLI fails loudly when prompts.md omits a raised subagent entry`
  - `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` — `raised subagent pins table references existing models and effort rows`

## Verification Commands

```bash
pnpm bkit:test:file .bkit/core/engine/render/models.test.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/steps.test.ts
pnpm bkit:test:file .bkit/core/engine/audits/workflows/models-table-parity.test.ts
pnpm bkit:test:file .bkit/core/engine/commands/workflow/progress.integration.test.ts
pnpm build
pnpm bkit:slop:delta
pnpm typecheck && pnpm lint && pnpm format:check
```

## Hypotheses

### Hypothesis 1: Both net-new `defensive.error-obscuring` findings are triggered by the new `try { parseRaisedSubagents(...) } catch { throw new CommandError(...) }` blocks in `counters.ts:962` and `steps.ts:1713`

#### Reason

`run-tests-1.md` names `defensive.error-obscuring` at `.bkit/core/engine/commands/workflow/counters.ts:962` and `.bkit/core/engine/commands/workflow/steps.ts:1713`, both lines added by `#1192` to catch errors from `parseRaisedSubagents(promptsMd)` and throw `CommandError(EXIT.NO, ...)`.

#### Act

Read `counters.ts:955-976`, `steps.ts:1709-1729`, `node_modules/slop-scan/src/rules/error-obscuring.ts`, and `node_modules/slop-scan/src/facts/try-catch.ts`, and ran `pnpm exec slop-scan scan .bkit/core/engine/commands/workflow --json`.

#### Observe

```text
[bkit-ci]   added     .bkit/core/engine/commands/workflow/counters.ts:962  defensive.error-obscuring  Found 1 error-obscuring catch block
[bkit-ci]   added     .bkit/core/engine/commands/workflow/steps.ts:1713  defensive.error-obscuring  Found 1 error-obscuring catch block
```

```json
[
  {
    "ruleId": "defensive.error-obscuring",
    "path": "counters.ts",
    "message": "Found 1 error-obscuring catch block",
    "evidence": ["line 962: generic-rethrow, boundary=none"],
    "score": 2.5,
    "locations": [{ "path": "counters.ts", "line": 962 }]
  },
  {
    "ruleId": "defensive.error-obscuring",
    "path": "steps.ts",
    "message": "Found 1 error-obscuring catch block",
    "evidence": ["line 1713: generic-rethrow, boundary=none"],
    "score": 2.5,
    "locations": [{ "path": "steps.ts", "line": 1713 }]
  }
]
```

#### Result

CONFIRMED — Both catch blocks satisfy `tryStatementCount <= 2` and `catchThrowsGeneric` (`catchStatements.length === 1` with `throw new CommandError(...)`) in `slop-scan`'s `defensive.error-obscuring` rule, producing the exact `2.5 + 2.5 = 5.00` net score reported in `run-tests-1.md`.

### Hypothesis 2: The `added 5, resolved 3` summary hides additional net-new findings outside `counters.ts:962` and `steps.ts:1713`

#### Reason

`run-tests-1.md` printed `added 5, resolved 3, worsened 0; net findings 2, net score 5.00`; verifying that no third finding is masked ensures fixing these two blocks alone makes `bkit:slop:delta` green.

#### Act

Read `netNewFindings` in `.bkit/core/engine/commands/ci/ci.ts:190-220` and ran `pnpm exec slop-scan scan .bkit/core/engine/commands/workflow --json` and `pnpm exec slop-scan scan .bkit/core/engine/render --json`.

#### Observe

```text
[bkit-ci] added 5, resolved 3, worsened 0; net findings 2, net score 5.00
```

`slop-scan scan .bkit/core/engine/commands/workflow --json` returned only two findings across `counters.ts` and `steps.ts` (`counters.ts:962` score `2.5` and `steps.ts:1713` score `2.5`, summing to `5.00`); `slop-scan scan .bkit/core/engine/render --json` returned `[]` for `models.ts`.

#### Result

REFUTED — The 3 resolved/added pairs cancel as line shifts in `netNewFindings`; only the two `2.5`-point `defensive.error-obscuring` findings at `counters.ts:962` and `steps.ts:1713` account for the entire `netFindingCount: 2, netScore: 5` delta.
