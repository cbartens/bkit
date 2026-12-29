Verdict: PASS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL` — Both failures are localised to exact lines in `.bkit/core/engine/commands/workflow/plans.ts` (`333` and `544`) from `run-tests-1.md`, confirmed against the installed `slop-scan` rules, with concrete minimal in-place fixes.

## CI Run

None — local build test gate failure (`docs/plans/202612/logs/909-build-ignores-plan/run-tests-1.md`); no remote CI run applies.

## Prior Attempts Reviewed

None — `Strategy` is `STANDARD`. Decision record `docs/plans/202612/logs/909-build-ignores-plan/build-decision-1-2.md` (`bkit decisions answers`: `status: DECIDED`, `Q1: Try again`, `by: headless`) belongs to an earlier Group 5 verify loop and carries no owner override.

## Prior Knowledge

- `bkit-generate-graph-refresh-reads-index-not-worktree`: `pnpm bkit:generate` runs `bkit:graph:refresh` against `git write-tree` (the staged index), reverting unstaged `docs/capabilities.md` and `DETAILS.md` in subagent steps where `git add` is forbidden — applied as instructing the remediator to run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` instead of `pnpm bkit:graph:refresh` after `pnpm build`.
- `fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing`: adding `console.error` or leaving ad-hoc catches triggers defensive slop rules — applied as reusing `.bkit/core/engine/shared/json.ts`'s existing `readTextFile` helper instead of editing the catch body or adding a `slop-scan.config.json` override.
- Scar tissue check: repository is not shallow (`git rev-parse --is-shallow-repository` → `false`); zero reverted commits touch `.bkit/core/engine/commands/workflow/plans.ts` (corroborated against repo-wide `git log --grep="Revert"`).
- Active `docs/decisions.jsonl` rows (`909-unticked-plan-boxes-asked-at-decision-pause`, `909-plan-review-reminders-not-a-stop`, `909-plan-review-uses-decision-pause-rows`, `909-plan-review-q1-q3-defaults-confirmed`, `template-slop-scan-no-blanket-test-exemption`) remain satisfied without change.

## Related Issues

None — no prior incident matches these two `bkit:slop:delta` findings on `.bkit/core/engine/commands/workflow/plans.ts`.

## Failures

`pnpm bkit:gate:static-unit-integration` (`run-tests-1.md`, exit code 1) passed `typecheck`, `lint`, `format:check`, `format:tables:check`, and `bkit:lint:prose`, then failed at `pnpm bkit:slop:delta` (`bkit ci slop`) against base `69774bb5c0aed5f8a53486c1e3d970ebb33941e7` with 2 net-new findings (net score `+3.20`), preventing unit, bats, awake, and integration tiers from executing:

1. `.bkit/core/engine/commands/workflow/plans.ts:544` — `defensive.error-obscuring` (`Found 1 error-obscuring catch block`).
2. `.bkit/core/engine/commands/workflow/plans.ts:333` — `structure.pass-through-wrappers` (`Found 1 pass-through wrapper`).

Both failures are independent branch-local static-analysis findings introduced in `.bkit/core/engine/commands/workflow/plans.ts` during this build.

## Root Cause

1. **`defensive.error-obscuring` at `.bkit/core/engine/commands/workflow/plans.ts:544`:**
   - **Proximate cause:** Inside `pendingPlanReviews`, the local `read: ReadText` closure wraps `fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null` in a `try { ... } catch { return null; }` block. In `slop-scan` (`node_modules/slop-scan/dist/node-entry.js:179295-179297`), `defensive.error-obscuring` flags any `try/catch` with `<= 2` try statements whose catch returns a default literal (`null`) when the try block performs a non-existence-probe filesystem read (`fs.readFileSync` is not in `FILE_SYSTEM_EXISTENCE_METHODS`).
   - **Design fragility / contributing factor:** `.bkit/core/engine/shared/json.ts:26-33` already provides `readTextFile(file: string): TextRead` (`{ ok: true, text } | { ok: false }`) specifically so callers do not add duplicate ad-hoc `try/catch` wrappers around `fs.readFileSync` (used by sibling workflow commands `decisions.ts:44` and `steps.ts:33`). `plans.ts` duplicated that fallback inline instead of reusing `readTextFile`.

2. **`structure.pass-through-wrappers` at `.bkit/core/engine/commands/workflow/plans.ts:333`:**
   - **Proximate cause:** Private helper `normalizeHeadingTitle(raw: string): string` consists of a single `return raw.replace(/^[^A-Za-z0-9]+/, "").trim().toLowerCase();` statement. Because the outermost expression is a zero-argument call (`.toLowerCase()`), `slop-scan`'s `expressionIsPassthrough` (`node_modules/slop-scan/dist/node-entry.js:178374`) evaluates `awaited.arguments.every(...)` vacuously to `true` and flags the function as a pass-through wrapper.
   - **Contributing factor:** `normalizeHeadingTitle` is unexported and called at only one site (`plans.ts:351` inside `extractSectionSnippet`), so the wrapper adds a symbol without reuse.

## Rot Signals

None

## Recommended Remediation

Fix both net-new findings in place in `.bkit/core/engine/commands/workflow/plans.ts` without touching `slop-scan.config.json` or rewiring external callers:

1. **`.bkit/core/engine/commands/workflow/plans.ts` (imports near line 29 and lines 542-549) — resolve `defensive.error-obscuring`:**
   - Import `readTextFile` from `../../shared/json.js`:
     ```ts
     import { readTextFile } from "../../shared/json.js";
     ```
   - Replace lines 542-549:
     ```ts
     const read: ReadText = (rel) => {
       const abs = path.isAbsolute(rel) ? rel : path.join(tree, rel);
       try {
         return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
       } catch {
         return null;
       }
     };
     ```
     with:
     ```ts
     const read: ReadText = (rel) => {
       const abs = path.isAbsolute(rel) ? rel : path.join(tree, rel);
       const res = readTextFile(abs);
       return res.ok ? res.text : null;
     };
     ```
   - This preserves identical fail-open semantics (`null` on missing, unreadable, or directory paths), eliminates the `existsSync`/`readFileSync` TOCTOU race, removes the local `try/catch`, and stays a 3-statement arrow function (so it will not trigger `structure.pass-through-wrappers`).

2. **`.bkit/core/engine/commands/workflow/plans.ts` (lines 332-356) — resolve `structure.pass-through-wrappers`:**
   - Delete the single-use private `normalizeHeadingTitle` function (lines 332-338) and inline its normalization at its sole call site in `extractSectionSnippet` (line 351):
     ```ts
     const title = m[2]!.replace(/^[^A-Za-z0-9]+/, "").trim().toLowerCase();
     if (matcher.test(title)) {
     ```

3. **Rebuild engine bundle (`dist/`):**
   - Run `pnpm build` so `dist/commands/workflow/plans.js` matches `.bkit/core/engine/commands/workflow/plans.ts` (`.agents/rules.md` § Engine builds).

4. **Refresh capability graph docs (`docs/capabilities.md` and `DETAILS.md`):**
   - Deleting `normalizeHeadingTitle` removes 1 symbol from `commands`/`plans` and importing `readTextFile` adds an edge from `commands` (`plans.ts`) to `shared` (`shared/json.ts`).
   - Because this subagent runs unstaged (no `git add`), do **not** run `pnpm bkit:graph:refresh` (which reads `git write-tree`). Run:
     ```bash
     bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check
     ```
   - Verify `pnpm format:check && pnpm format:tables:check` remain green after the graph refresh.

## Out-of-Scope Recommendations

None

## Blast Radius

- `.bkit/core/engine/commands/workflow/plans.ts` (`normalizeHeadingTitle` → inlined at line 351): unexported helper with a single internal call site — **Compatible (localised)**.
- `.bkit/core/engine/commands/workflow/plans.ts` (`pendingPlanReviews` local `read` closure → `readTextFile`): internal closure only; `pendingPlanReviews` and `ReadText` signatures and fail-open return values (`string | null`) are unchanged; callers (`commands/tips.ts`, `plans.ts` `unreviewed`) see identical behaviour — **Compatible**.
- `dist/commands/workflow/plans.js`: compiled engine artifact — **Handled** by running `pnpm build` and verifying `pnpm bkit:check:dist`.
- `docs/capabilities.md` and `DETAILS.md`: generated capability-graph symbol/edge counts change (-1 symbol in `commands`/`plans`, +1 `commands -> shared` edge) — **Handled** by running `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check`.

## Suggested Tests

Existing unit tests in `.bkit/core/engine/commands/workflow/plans.test.ts` already cover heading normalization (`extractPlanSummary`) and missing/malformed files (`pendingPlanReviews`). No new behaviour is introduced; optionally add one regression assertion in `plans.test.ts` confirming `pendingPlanReviews` still returns cleanly (without throwing) when a `status.jsonl` path is a directory (`EISDIR`) so `readTextFile`'s catch path stays directly covered.

## Verification Commands

Check 1-minute load (`sysctl -n vm.loadavg` or `uptime`, must be `< 10`) immediately before each test or static-check command:

```bash
pnpm build
bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check
pnpm bkit:check:dist
pnpm bkit:slop:delta
pnpm typecheck && pnpm lint && pnpm format:check && pnpm format:tables:check
pnpm bkit:test:file .bkit/core/engine/commands/workflow/plans.test.ts
pnpm bkit:test:file .bkit/core/engine/checks/tips/index.test.ts
```

## Hypotheses

### Hypothesis 1: `plans.ts:544` triggers `defensive.error-obscuring` because the local `ReadText` closure wraps `fs.readFileSync` in `try { ... } catch { return null; }` instead of reusing `shared/json.ts`'s `readTextFile`

#### Reason

`run-tests-1.md` reports `added .bkit/core/engine/commands/workflow/plans.ts:544 defensive.error-obscuring Found 1 error-obscuring catch block`. `.bkit/core/engine/shared/json.ts` already centralizes fail-open UTF-8 file reads (`readTextFile`) explicitly so callers do not add ad-hoc `try/catch` blocks that trigger defensive slop rules.

#### Act

Inspected `.bkit/core/engine/commands/workflow/plans.ts:542-549`, `.bkit/core/engine/shared/json.ts:1-33`, `slop-scan.config.json`, and `node_modules/slop-scan/dist/node-entry.js:178676-178893, 179225-179328`. Checked all other `try/catch` blocks in `plans.ts` (`470`, `490`, `534`, `554`, `567`) and callers of `readTextFile` across `.bkit/core/engine/`.

#### Observe

From `run-tests-1.md:66`:
`[bkit-ci]   added     .bkit/core/engine/commands/workflow/plans.ts:544  defensive.error-obscuring  Found 1 error-obscuring catch block`

From `.bkit/core/engine/commands/workflow/plans.ts:542-549`:
```ts
    const read: ReadText = (rel) => {
      const abs = path.isAbsolute(rel) ? rel : path.join(tree, rel);
      try {
        return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
      } catch {
        return null;
      }
    };
```

From `node_modules/slop-scan/dist/node-entry.js:179295-179297`:
`return summaries.filter((summary) => isValidTryCatchTarget(summary) && summary.tryStatementCount <= 2 && (summary.catchReturnsDefault || summary.catchThrowsGeneric || summary.catchHasLogging && summary.catchHasDefaultReturn));`

Because `fs.readFileSync` is not in `FILE_SYSTEM_EXISTENCE_METHODS` (`node-entry.js:178722-178732`), `isFilesystemExistenceProbe` is `false`, `tryStatementCount` is `1`, and `catch { return null; }` sets `catchReturnsDefault = true`. Meanwhile `.bkit/core/engine/shared/json.ts:26-33` already provides `readTextFile(file: string): TextRead` (used by sibling workflow commands `decisions.ts:44` and `steps.ts:33`), which returns `{ ok: true, text } | { ok: false }`.

#### Result

CONFIRMED — Replacing the inline `try/catch` at `plans.ts:544-548` with `readTextFile(abs)` from `../../shared/json.js` removes the `defensive.error-obscuring` finding while preserving identical fail-open `string | null` semantics.

### Hypothesis 2: `plans.ts:333` triggers `structure.pass-through-wrappers` because `normalizeHeadingTitle` is a single-statement private helper ending in a zero-argument call expression (`.toLowerCase()`) with only one call site

#### Reason

`run-tests-1.md` reports `added .bkit/core/engine/commands/workflow/plans.ts:333 structure.pass-through-wrappers Found 1 pass-through wrapper`.

#### Act

Inspected `.bkit/core/engine/commands/workflow/plans.ts:332-357`, `node_modules/slop-scan/dist/node-entry.js:178368-178471, 179566-179615`, and ran `git grep -n "normalizeHeadingTitle"` across the repository.

#### Observe

From `run-tests-1.md:67`:
`[bkit-ci]   added     .bkit/core/engine/commands/workflow/plans.ts:333  structure.pass-through-wrappers  Found 1 pass-through wrapper`

From `.bkit/core/engine/commands/workflow/plans.ts:332-338`:
```ts
/** Strips leading emoji / non-alphanumeric prefix from a markdown heading title. */
function normalizeHeadingTitle(raw: string): string {
  return raw
    .replace(/^[^A-Za-z0-9]+/, "")
    .trim()
    .toLowerCase();
}
```

From `node_modules/slop-scan/dist/node-entry.js:178374`:
`const allArgsAreDirectParams = awaited.arguments.every((argument) => ts4.isIdentifier(argument) && parameters.includes(argument.text));`

Because the single `return` expression is a call expression (`.toLowerCase()`) with zero arguments, `arguments.every(...)` evaluates vacuously to `true`, flagging `normalizeHeadingTitle` as `isPassThroughWrapper: true`. `git grep -n "normalizeHeadingTitle"` shows only one source call site in the entire repository: `.bkit/core/engine/commands/workflow/plans.ts:351` inside `extractSectionSnippet`.

#### Result

CONFIRMED — Inlining the normalization expression directly at `plans.ts:351` and deleting the single-use private `normalizeHeadingTitle` function removes the `structure.pass-through-wrappers` finding with zero impact on callers or behaviour.
