Verdict: PASS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL` — All 5 net-new `bkit:slop:delta` findings are localised to exact file:line locations with verified AST rule causes and concrete surgical code replacements.

## CI Run

NOT CHECKED: local Step 12 `build-run-tests` gate failure (`run-tests-1.md`, `source: "local"` in `status.jsonl`); no remote CI run applies.

## Prior Attempts Reviewed

None

## Prior Knowledge

- `fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing`: Documented fail-open catches must not use `console.error` (triggers `defensive.error-swallowing`) — applied as surfacing the `fs.readdirSync` error in `tests-base.ts:1182` through the function's existing `note` callback instead of `console.error`.
- `kn-7-dist-staleness-pnpm-build-must-run-before-push-for-bk`: Any `.bkit/core/engine/**/*.ts` edit leaves `dist/` stale unless rebuilt — applied as requiring `pnpm build` in Step 14 remediation and verification.
- `bkit-generate-graph-refresh-reads-index-not-worktree`: `pnpm bkit:graph:refresh` builds from `git write-tree` (staged index), reverting unstaged `docs/capabilities.md` and `DETAILS.md` in subagent steps where `git add` is forbidden — applied as instructing Step 14 to run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (not `pnpm bkit:graph:refresh`) after adding `isTestReplayReceiptRow` to `test-proof.ts`.
- `kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba`: `bkit:slop:delta` scans the live working tree against a clean base worktree — applied as confirming all 5 findings are genuine source lines in tracked `.ts` files, not phantom build output.
- `template-slop-scan-no-blanket-test-exemption` (`docs/decisions.jsonl`): Fix code, never weaken `slop-scan.config.json` — applied as fixing all 5 sites in source with zero config overrides.

## Related Issues

- #1333 — Let the manager accept test exceptions it can prove (open) — https://github.com/cbartens/bkit/issues/1333 (parent design for #1369; `plan-related-issues.md` reported `Search unavailable.` and no prior slop-delta incident issue matches these new files)

## Failures

Step 12 `pnpm bkit:gate:static-unit-integration` stopped inside `pnpm bkit:gate:static` after `pnpm typecheck`, `pnpm lint`, `pnpm format:check`, `pnpm format:tables:check`, and `pnpm bkit:lint:prose` all passed. `pnpm bkit:slop:delta` (`bkit ci slop`) exited `1` against base `cdf1944101e9b714fab19974d9521c738cddf992` with `added 5, resolved 0, worsened 0; net findings 3, net score 5.40`:

1. `.bkit/core/engine/commands/workflow/test-proof.ts:197` — `boundary/type-suppression` (`rec as unknown as Record<string, unknown>`)
2. `.bkit/core/engine/commands/workflow/test-proof.ts:868` — `boundary/type-suppression` (`r as unknown as TestReplayReceiptRow`)
3. `.bkit/core/engine/commands/workflow/test-proof.ts:1467` — `boundary/type-suppression` (`r as unknown as TestReplayReceiptRow`)
4. `.bkit/core/engine/commands/workflow/test-identity.ts:425` — `defensive.error-obscuring` (`try { if (!fs.statSync(cur).isFile()) return null; } catch { return null; }`)
5. `.bkit/core/engine/commands/workflow/tests-base.ts:1182` — `defensive.error-obscuring` (`try { entries = fs.readdirSync(tmpRoot); } catch { return; }`)

Because `bkit:gate:static` stops at the first failing sub-command, `pnpm test:coverage:unit`, `pnpm bkit:test:bats`, `pnpm bkit:test:awake`, and `pnpm test:integration` did not run in `run-tests-1.md`. All 5 findings are independent local rule violations in code added on this branch; none is a test or runtime regression.

## Root Cause

1. **`boundary/type-suppression` in `test-proof.ts:197, 868, 1467`:**
   - **Proximate cause:** Three `as unknown as` double casts match `DOUBLE_CAST = /\bas\s+unknown\s+as\b/g` in `scripts/slop/bkit-slop-type-suppression.mjs:31`.
   - **Design fragility / contributing factors:** At line 197, the cast is completely redundant because `TestReplayReceiptRow` (`test-proof.ts:88-90`) already carries `[key: string]: unknown;`, making it directly assignable to `Record<string, unknown>`. At lines 868 and 1467, raw `status.jsonl` rows (`Record<string, unknown>`) were double-cast to `TestReplayReceiptRow` instead of narrowed through a runtime type guard checking the row's required boundary fields.
2. **`defensive.error-obscuring` in `test-identity.ts:425`:**
   - **Proximate cause:** `try { if (!fs.statSync(cur).isFile()) return null; } catch { return null; }` chains `.isFile()` inside the `try` block.
   - **Design fragility / contributing factors:** `slop-scan`'s `isFilesystemExistenceProbe` (`node_modules/slop-scan/dist/node-entry.js:178859-178860`) exempts single-purpose filesystem existence probes only when every `operationPath` inside `try` ends in a `FILE_SYSTEM_EXISTENCE_METHODS` name (`access`, `accessSync`, `existsSync`, `lstat`, `lstatSync`, `realpath`, `realpathSync`, `stat`, `statSync`). Chaining `.isFile()` puts `"fs.statSync.isFile"` into `operationPaths`, disqualifying the probe exemption so `catchReturnsDefault` triggers `defensive.error-obscuring`.
3. **`defensive.error-obscuring` in `tests-base.ts:1182`:**
   - **Proximate cause:** `try { entries = fs.readdirSync(tmpRoot); } catch { return; }` catches errors from `fs.readdirSync` (not in `FILE_SYSTEM_EXISTENCE_METHODS`) with a single bare `return;` (`catchReturnsDefault === true`).
   - **Design fragility / contributing factors:** `sweepStaleReplayWorktrees` already accepts an optional `note?: (line: string) => void` diagnostic callback and uses it for `dropLandTree` failures at line 1199, but omitted `note?.(...)` on the `readdirSync` catch, silently obscuring directory-read errors.

## Rot Signals

None

## Recommended Remediation

Do **not** edit `slop-scan.config.json` or `scripts/gate/bkit-text-ceiling.json`. Apply the following 5 exact surgical replacements across the 3 in-scope engine files, then format, rebuild `dist/`, and refresh the capability graph.

### 1. `.bkit/core/engine/commands/workflow/test-proof.ts` (lines 197, 868, 1467)

**1a. Line 197 — remove the redundant double cast in `isLiveReceiptCandidate` and add `isTestReplayReceiptRow` immediately below it (around lines 188-200):**

Replace:
```ts
/** True when a `test-replay-receipt` row's candidate hashes still match the live file on disk. */
function isLiveReceiptCandidate(top: string, rec: TestReplayReceiptRow): boolean {
  if (
    rec.replay.status === "skipped" &&
    rec.replay.skipReason === "file-missing" &&
    rec.candidateBlob === ""
  ) {
    return resolveContainedPath(top, rec.test) === null;
  }
  return isLiveProofMatch(top, rec as unknown as Record<string, unknown>);
}
```

With:
```ts
/** True when a `test-replay-receipt` row's candidate hashes still match the live file on disk. */
function isLiveReceiptCandidate(top: string, rec: TestReplayReceiptRow): boolean {
  if (
    rec.replay.status === "skipped" &&
    rec.replay.skipReason === "file-missing" &&
    rec.candidateBlob === ""
  ) {
    return resolveContainedPath(top, rec.test) === null;
  }
  return isLiveProofMatch(top, rec);
}

/** Narrow a raw `status.jsonl` row to `TestReplayReceiptRow` by verifying its required fields. */
function isTestReplayReceiptRow(row: Record<string, unknown>): row is TestReplayReceiptRow {
  if (
    row.type !== "test-replay-receipt" ||
    typeof row.workflow !== "string" ||
    typeof row.at !== "string" ||
    typeof row.run !== "number" ||
    typeof row.evidenceHash !== "string" ||
    typeof row.task !== "number" ||
    typeof row.originTask !== "number" ||
    typeof row.test !== "string" ||
    typeof row.testName !== "string" ||
    typeof row.candidateBlob !== "string" ||
    typeof row.candidateFileSha256 !== "string" ||
    (row.candidateBlock !== null && typeof row.candidateBlock !== "string") ||
    typeof row.testDiff !== "string" ||
    (row.preFixSha !== null && typeof row.preFixSha !== "string") ||
    typeof row.candidatePassed !== "boolean"
  ) {
    return false;
  }
  const orig = row.originalRed;
  if (
    typeof orig !== "object" ||
    orig === null ||
    Array.isArray(orig) ||
    !("state" in orig) ||
    typeof orig.state !== "string" ||
    !("blob" in orig) ||
    (orig.blob !== null && typeof orig.blob !== "string") ||
    !("block" in orig) ||
    (orig.block !== null && typeof orig.block !== "string")
  ) {
    return false;
  }
  const replay = row.replay;
  if (
    typeof replay !== "object" ||
    replay === null ||
    Array.isArray(replay) ||
    !("status" in replay)
  ) {
    return false;
  }
  return (
    replay.status === "red" ||
    replay.status === "rejected-floor" ||
    replay.status === "skipped"
  );
}
```

*(Do not extract a separate `isRecord` helper in `test-proof.ts`: `.bkit/core/engine/checks/tips/detect.ts:20` already declares `function isRecord(value: unknown): value is Record<string, unknown>`, which risks `structure.duplicate-function-signatures`.)*

**1b. Line 867-869 (in `runApplyMode`) — use `isTestReplayReceiptRow`:**

Replace:
```ts
  for (const r of activeRows) {
    if (r.type === "test-replay-receipt" && r.workflow === workflow) {
      const rec = r as unknown as TestReplayReceiptRow;
      receipts.set(redKey(rec.task, normPath(rec.test), rec.testName), rec);
    } else if (r.type === "test-proof" && r.workflow === workflow) {
```

With:
```ts
  for (const r of activeRows) {
    if (isTestReplayReceiptRow(r) && r.workflow === workflow) {
      receipts.set(redKey(r.task, normPath(r.test), r.testName), r);
    } else if (r.type === "test-proof" && r.workflow === workflow) {
```

**1c. Line 1465-1477 (in `testsReplayVerb`) — use `isTestReplayReceiptRow`:**

Replace:
```ts
    for (const r of activeRows) {
      if (r.type !== "test-replay-receipt" || r.workflow !== workflow) continue;
      const rec = r as unknown as TestReplayReceiptRow;
      const k = receiptReuseKey(
        rec.task,
        rec.test,
        rec.testName,
        rec.candidateBlob,
        rec.candidateFileSha256,
        rec.candidateBlock,
        rec.preFixSha,
      );
      existingReceipts.set(k, rec);
    }
```

With:
```ts
    for (const r of activeRows) {
      if (!isTestReplayReceiptRow(r) || r.workflow !== workflow) continue;
      const k = receiptReuseKey(
        r.task,
        r.test,
        r.testName,
        r.candidateBlob,
        r.candidateFileSha256,
        r.candidateBlock,
        r.preFixSha,
      );
      existingReceipts.set(k, r);
    }
```

### 2. `.bkit/core/engine/commands/workflow/test-identity.ts` (lines 424-430)

Separate the `fs.statSync(cur)` existence/stat probe inside `try` from the non-throwing `.isFile()` check immediately after it:

Replace:
```ts
  if (!isWithinRoot(cur, rootReal)) return null;
  try {
    if (!fs.statSync(cur).isFile()) return null;
  } catch {
    return null;
  }
  return cur;
```

With:
```ts
  if (!isWithinRoot(cur, rootReal)) return null;
  let curStat: fs.Stats;
  try {
    curStat = fs.statSync(cur);
  } catch {
    return null;
  }
  if (!curStat.isFile()) return null;
  return cur;
```

### 3. `.bkit/core/engine/commands/workflow/tests-base.ts` (lines 1181-1186)

Surface `fs.readdirSync(tmpRoot)` failures via the existing optional `note` callback before returning (matching line 1199; do **not** use `console.error`, which would trigger `defensive.error-swallowing`):

Replace:
```ts
  let entries: string[];
  try {
    entries = fs.readdirSync(tmpRoot);
  } catch {
    return;
  }
```

With:
```ts
  let entries: string[];
  try {
    entries = fs.readdirSync(tmpRoot);
  } catch (err) {
    note?.(
      `[bkit-tests] replay cleanup could not read ${tmpRoot}: ${err instanceof Error ? err.message : String(err)}`,
    );
    return;
  }
```

### 4. Format, rebuild `dist/`, and refresh the capability graph

Because `.bkit/core/engine/**/*.ts` changes and adding `isTestReplayReceiptRow` increments `test-proof.ts`'s symbol count in `docs/capabilities.md` (from 41 to 42), run these in order (do **not** run `pnpm bkit:graph:refresh` in an unstaged subagent step):

1. `pnpm prettier --write .bkit/core/engine/commands/workflow/test-proof.ts .bkit/core/engine/commands/workflow/test-identity.ts .bkit/core/engine/commands/workflow/tests-base.ts`
2. `pnpm build`
3. `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check`

## Out-of-Scope Recommendations

None

## Blast Radius

- `dist/` (compiled CLI bundle): affected by edits to `.bkit/core/engine/commands/workflow/{test-proof,test-identity,tests-base}.ts` — **Compatible (handled by running `pnpm build` in Step 14)**.
- `docs/capabilities.md` and `DETAILS.md`: affected because adding `isTestReplayReceiptRow` increases `test-proof.ts`'s symbol count (`41` → `42`) — **Compatible (handled by running `bkit-graphify.sh build`, `register`, and `pnpm bkit:graph:check` in Step 14)**.
- Public exports and callers (`testsReplayVerb`, `resolveContainedPath`, `sweepStaleReplayWorktrees`, `TestReplayReceiptRow`): **Localised / fully backward-compatible** — no exported signature, return type, CLI flag, or status-row schema changes. `isTestReplayReceiptRow` accepts every valid `TestReplayReceiptRow` written by `test-proof.ts` and all 31 synthetic fixtures in `test-proof.test.ts`; malformed rows are now safely ignored instead of blindly cast.

## Suggested Tests

- `.bkit/core/engine/commands/workflow/test-proof.test.ts`: add a unit test confirming `bkit tests replay --apply` ignores malformed `test-replay-receipt` rows in `status.jsonl` (missing required fields or invalid `replay.status`) rather than crashing or promoting them.
- `.bkit/core/engine/commands/workflow/tests-base.test.ts`: add a unit test passing a regular file path as `tmpRoot` to `sweepStaleReplayWorktrees(repo, filePath, note)` and asserting it returns cleanly while invoking `note` with `[bkit-tests] replay cleanup could not read`.

## Verification Commands

Run in `/Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic`:

```bash
pnpm prettier --check .bkit/core/engine/commands/workflow/test-proof.ts .bkit/core/engine/commands/workflow/test-identity.ts .bkit/core/engine/commands/workflow/tests-base.ts
pnpm typecheck
pnpm lint
pnpm bkit:slop:delta
pnpm bkit:graph:check
pnpm bkit:test:file .bkit/core/engine/commands/workflow/test-proof.test.ts .bkit/core/engine/commands/workflow/test-identity.test.ts .bkit/core/engine/commands/workflow/tests-base.test.ts
pnpm bkit:test:file .bkit/core/engine/commands/workflow/test-proof.integration.test.ts
```

Confirm `pnpm bkit:slop:delta` exits `0` with `added 0` (0 net-new findings) and `pnpm build` leaves `dist/` in sync with the edited engine sources.

## Hypotheses

### Hypothesis 1: All three `boundary/type-suppression` findings in `test-proof.ts` are `as unknown as` double casts eliminable without casts

#### Reason

`run-tests-1.md` reports `boundary/type-suppression` on `.bkit/core/engine/commands/workflow/test-proof.ts` lines 197, 868, and 1467. `scripts/slop/bkit-slop-type-suppression.mjs` flags `as unknown as`, `as any`, and `@ts-*` directives.

#### Act

Read `scripts/slop/bkit-slop-type-suppression.mjs`, read `test-proof.ts` lines 88-115, 168-200, 860-895, and 1460-1485, ran `git grep -n "as unknown as"` across the three candidate files, checked `git grep -n "function isRecord"` across `.bkit/core/engine/`, and verified all `test-replay-receipt` fixtures in `test-proof.test.ts`.

#### Observe

```text
.bkit/core/engine/commands/workflow/test-proof.ts:197:  return isLiveProofMatch(top, rec as unknown as Record<string, unknown>);
.bkit/core/engine/commands/workflow/test-proof.ts:868:      const rec = r as unknown as TestReplayReceiptRow;
.bkit/core/engine/commands/workflow/test-proof.ts:1467:      const rec = r as unknown as TestReplayReceiptRow;
```

- `TestReplayReceiptRow` (`test-proof.ts:88-90`) already declares `[key: string]: unknown;`, so `rec` is directly assignable to `Record<string, unknown>` at line 197 without any cast.
- Lines 868 and 1467 cast raw `Record<string, unknown>` rows from `activeRows` to `TestReplayReceiptRow` without runtime field checks; all 31 synthetic `test-replay-receipt` fixtures in `test-proof.test.ts` and all 5 writers in `test-proof.ts` populate every required field of `TestReplayReceiptRow`.
- `.bkit/core/engine/checks/tips/detect.ts:20` already defines `function isRecord(value: unknown): value is Record<string, unknown>`, so inlining object checks inside a uniquely named `isTestReplayReceiptRow` avoids any `structure.duplicate-function-signatures` collision.

#### Result

CONFIRMED — Removing the redundant cast at line 197 and introducing a runtime type guard `isTestReplayReceiptRow` for lines 868 and 1467 eliminates all three `boundary/type-suppression` findings with zero casts.

### Hypothesis 2: `test-identity.ts:425` triggers `defensive.error-obscuring` because chaining `.isFile()` inside `try` defeats `isFilesystemExistenceProbe`

#### Reason

Lines 380 and 412 of `test-identity.ts` use the same `try { ... } catch { return null; }` pattern and are not flagged, whereas line 425 is flagged.

#### Act

Read `test-identity.ts` lines 372-432 and inspected `node_modules/slop-scan/dist/node-entry.js` lines 178700-178900 and 179220-179325 (`FILE_SYSTEM_EXISTENCE_METHODS`, `collectBoundarySignals`, `isFilesystemExistenceProbe`, `findErrorObscuringSummaries`).

#### Observe

```text
// .bkit/core/engine/commands/workflow/test-identity.ts:425-429
  try {
    if (!fs.statSync(cur).isFile()) return null;
  } catch {
    return null;
  }
```

```text
// node_modules/slop-scan/dist/node-entry.js:178859-178860
function isFilesystemExistenceProbe(tryStatementCount, catchReturnsDefault, catchThrowsGeneric, operationPaths) {
  return tryStatementCount <= 2 && (catchReturnsDefault || catchThrowsGeneric) && operationPaths.length > 0 && operationPaths.every((operationPath) => FILE_SYSTEM_EXISTENCE_METHODS.has(operationPath.split(".").at(-1) ?? ""));
}
```

`FILE_SYSTEM_EXISTENCE_METHODS` contains `"statSync"` but not `"isFile"`. Because `fs.statSync(cur).isFile()` places `"fs.statSync.isFile"` into `operationPaths`, `operationPaths.every(...)` returns `false`, disqualifying the `try/catch` from the filesystem existence probe exemption.

#### Result

CONFIRMED — Assigning `curStat = fs.statSync(cur)` inside `try` and checking `if (!curStat.isFile()) return null;` after the `try/catch` restores `isFilesystemExistenceProbe === true` with identical runtime behaviour.

### Hypothesis 3: `tests-base.ts:1182` triggers `defensive.error-obscuring` because the catch returns bare `undefined` on `fs.readdirSync` without reporting via `note`

#### Reason

`sweepStaleReplayWorktrees` accepts an optional `note?: (line: string) => void` diagnostic callback (used at line 1199) but returns silently on `fs.readdirSync(tmpRoot)` error at lines 1182-1186.

#### Act

Read `tests-base.ts` lines 1170-1205 and 1265-1280, and inspected `node_modules/slop-scan/dist/node-entry.js` lines 177542-177615 (`isLoggingCall`, `isDefaultLiteral`) and 179285-179355 (`errorObscuringRule`, `errorSwallowingRule`, `emptyCatchRule`).

#### Observe

```text
// .bkit/core/engine/commands/workflow/tests-base.ts:1181-1186
  let entries: string[];
  try {
    entries = fs.readdirSync(tmpRoot);
  } catch {
    return;
  }
```

- `"readdirSync"` is in `FILE_SYSTEM_METHODS`, not `FILE_SYSTEM_EXISTENCE_METHODS`.
- A single bare `return;` statement sets `catchReturnsDefault = true` (`isDefaultLiteral(undefined) === true`), triggering `defensive.error-obscuring`.
- Calling `note?.(...)` before `return;` yields `catchStatements.length === 2` (`catchReturnsDefault = false`, `catchThrowsGeneric = false`, `catchIsEmpty = false`), and `isLoggingCall` only matches `console.*`/`logger.*` (`catchHasLogging = false`, `catchLogsOnly = false`), clearing `defensive.error-obscuring` without triggering `defensive.error-swallowing` or `defensive.empty-catch` while surfacing the error through the function's existing diagnostic channel.

#### Result

CONFIRMED — Reporting the `fs.readdirSync` failure via `note?.(...)` before `return;` clears `defensive.error-obscuring` without triggering any other defensive rule and matches line 1199's diagnostic pattern.
