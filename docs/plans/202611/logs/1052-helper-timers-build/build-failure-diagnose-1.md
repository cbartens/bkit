Verdict: PASS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

The failure is completely localised to six exact `slop-scan` locations across five in-scope files (plus committed `docs/capabilities.md` graph drift at `HEAD`), and every item has a concrete, verified fix.

## CI Run

NOT CHECKED: failure occurred during the local build test gate (`pnpm bkit:gate:static-unit-integration`, recorded in `run-tests-1.md`); no remote CI run applies.

## Prior Attempts Reviewed

None

## Prior Knowledge

- `fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing`: Documented fail-open catches must not be turned into `console.error` log-and-continue catches — applied by checking `slop-scan.config.json` (none of the 5 affected files have defensive overrides) and fixing root-cause error handling rather than adding logging or config overrides.
- `kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba`: `bkit:slop:delta` (`bkit ci slop`) compares the live working tree against the base commit (`c177c65f7bd63ade2c6134b84b71551b15bd8f18`) — applied by verifying all 6 findings come from tracked in-scope branch edits rather than gitignored build output.
- `kn-7-dist-staleness-pnpm-build-must-run-before-push-for-bk`: Any edit under `.bkit/core/engine/**/*.ts` must be followed by `pnpm build` (`dist/` freshness checked by `pnpm bkit:check:dist` and CI) — applied in `Recommended Remediation` and `Verification Commands`.
- `bkit-generate-graph-refresh-reads-index-not-worktree`: `pnpm bkit:generate` runs `pnpm bkit:graph:refresh` against `git write-tree` (staged index), which reverts unstaged `docs/capabilities.md` and `DETAILS.md` in subagent steps where `git add` is forbidden — applied by prescribing `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` after code edits.
- `capability-register-drift-reached-dev-through-warn-only-pre-push`: Stale `docs/capabilities.md` blocks pre-push (`check-at HEAD`) and CI `Check Capability Register` — applied by confirming `check-at HEAD` currently reports drift (`tests` 150→152, `tests-base` 38→40, `commands` 2137→2141, `tests -->|19| lib`) and including graph sync in remediation.
- Decision record (`build-decision-1-1.md`, checked via `bkit decisions answers`): `q=1 Verify` decided by `owner` (`Try again — the owner's choice`), with `Owner (2026-11-26): Preserve original compatibility contract, address the open holder-record assertion through normal remediation and complete generation`.
- Git history check: `git rev-parse --is-shallow-repository` returned `false`; `git log --grep="Revert"` across all 5 candidate files returned no reverted commits.

## Related Issues

- [#1052 — Helper timers and build gates fail under machine load (open)](https://github.com/cbartens/bkit/issues/1052)

## Failures

`pnpm bkit:gate:static-unit-integration` stopped in `pnpm bkit:gate:static` → `pnpm bkit:slop:delta` (`bkit ci slop`, exit code 1). `typecheck`, `lint` (`oxlint`), `format:check`, `format:tables:check`, and `bkit:lint:prose` all passed; unit, bats, awake, and integration tiers did not run because `bkit:gate:static` failed first.

`bkit ci slop` compared base `c177c65f7bd63ade2c6134b84b71551b15bd8f18` against the working tree and reported 6 net-new findings across 5 in-scope files (`added: 6, resolved: 0, worsened: 0, netFindingCount: 5, netScore: 8.3`):

1. `.bkit/core/engine/commands/workflow/tests.ts:400` — `defensive.error-obscuring` (`line 400: default-return, boundary=filesystem`) inside `checkoutRelativeForContainment`.
2. `.bkit/core/engine/commands/workflow/tests.ts:467` — `defensive.error-obscuring` (`line 467: generic-rethrow, boundary=none`) inside `assertStatusTargetSafe`.
3. `.bkit/core/engine/commands/workflow/junit.ts:133` — `defensive.error-obscuring` (`line 133: default-return, boundary=filesystem`) inside `reportFailures`.
4. `.bkit/core/engine/commands/workflow/tests-base.ts:927` — `defensive.error-obscuring` (`line 927: default-return, boundary=filesystem`) inside `checkoutRelativeForOutContainment`.
5. `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:250` — `defensive.error-obscuring` (`line 250: default-return, boundary=filesystem`) inside `waitForQueued`.
6. `.bkit/core/engine/ledgers/status.test.ts:249` — `boundary/type-suppression` (`} as unknown as StatusEvent`) inside `validates optional local evidence references without rejecting older rows`.

Adjacent pre-push/CI drift also verified on `HEAD` (`70222a124`) via `bash scripts/graphify/bkit-graphify.sh check-at HEAD`: `docs/capabilities.md` is stale relative to the committed source (`commands` 2137→2141 symbols, `tests` 150→152 symbols, `tests-base` 38→40 symbols, edge `tests -->|17| lib` → `19`). This drift would fail pre-push and CI `Check Capability Register` even after `bkit:slop:delta` passes.

## Root Cause

1. **Broad default-returning `catch` blocks around filesystem probes (`tests.ts:400`, `junit.ts:133`, `tests-base.ts:927`, `tests-lock.integration.test.ts:250`):**
   - *Proximate cause:* `slop-scan`'s `defensive.error-obscuring` rule (`node_modules/slop-scan/src/rules/error-obscuring.ts` + `src/facts/try-catch.ts`) flags any `try/catch` with `tryStatementCount <= 2` whose `catch` consists of a single default-literal return (`return null` / `return false`) unless every call inside `try` is in `FILE_SYSTEM_EXISTENCE_METHODS` (`isFilesystemExistenceProbe`).
   - In `tests.ts:400` (`checkoutRelativeForContainment`), `tests-base.ts:927` (`checkoutRelativeForOutContainment`), and `junit.ts:133` (`reportFailures`), the `try` block mixes `fs.realpathSync(...)` with non-fs calls (`rest.slice(i + 1).join("/")` or `path.join(...)`), and its bare `catch` returns `null`/`false` for every error without inspecting `err.code`.
   - In `tests-lock.integration.test.ts:250` (`waitForQueued`), `fs.readFileSync(...)` is not an existence probe and the bare `catch { return false; }` swallows all read failures (not just `ENOENT` from a vanished queue ticket).
   - *Design fragility:* Unfiltered `catch { return null/false; }` hides unexpected OS errors (`EACCES`, `EIO`, `EISDIR`) instead of narrowing handling to expected transient/path errno codes (`ENOENT`, `ENOTDIR`, `ELOOP`), whereas existing code in `tests.ts:302-308` (`readLockText`) already follows the discriminating errno pattern (`code === "ENOENT" || ...; throw e`).
   - *Contributing factors:* Groups 1–4 ran `bkit:gate:changed` (which does not run `bkit:slop:delta`), so the slop findings only surfaced at the full `bkit:gate:static-unit-integration` gate.

2. **Generic exception translation via `try/catch` in `assertStatusTargetSafe` (`tests.ts:467`):**
   - *Proximate cause:* `assertStatusTargetSafe` calls `assertPublishTargetSafe(top, statusFile, "file")` inside a 1-statement `try` and unconditionally wraps any thrown value in `throw new CommandError(EXIT.USAGE, `--file ${displayArg}: ${(err as Error).message}`)`. `slop-scan` classifies a 1-statement `catch` containing `throw new ...` as `generic-rethrow` under `defensive.error-obscuring`.
   - *Design fragility:* `assertPublishTargetSafe` throws plain `Error` for validation refusals while also calling filesystem APIs (`lstatSync`, `statSync`, `realpathSync`). Catching all errors in `assertStatusTargetSafe` conflates unexpected filesystem exceptions with `EXIT.USAGE` validation failures and drops the original error stack. Separating target validation into a pure problem-returning helper (`publishTargetProblem(...) -> string | null`, matching `testRunProblem` in `status.ts`) eliminates the `try/catch` completely while preserving both callers' exact error contracts.

3. **Unsafe double cast in `status.test.ts:249` (`boundary/type-suppression`):**
   - *Proximate cause:* The test wanted to verify that `fold(...)` ignores a `test-run` row carrying `localEvidence`, so it passed `{ ...local, at: "2026-11-01T00:00:01Z", localEvidence: validEvidence } as unknown as StatusEvent` directly to `fold(...)` (whose parameter type `StatusEvent[]` excludes `test-run`). `scripts/slop/bkit-slop-type-suppression.mjs` flags `as unknown as` under `boundary/type-suppression` per `docs/testing.md § "Validated means executed"`.
   - *Design fragility:* Casting a non-`StatusEvent` directly into `fold(...)` bypasses the real serialized NDJSON boundary (`appendLine` → `readStatusEvents` → `fold`). Two sibling tests in the same file (`status.test.ts:471-482` for `engine-action` and `status.test.ts:735-738` for `ci-handoff`) already test `fold` ignoring non-`StatusEvent` rows without any cast by writing rows via `appendLine(...)` to a temp file and calling `fold(readStatusEvents(file))`.

4. **Capability register drift (`docs/capabilities.md` / `DETAILS.md`):**
   - *Proximate cause:* Group 4 added functions in `tests.ts` and `tests-base.ts`, increasing symbol counts (`tests` 150→152, `tests-base` 38→40, `commands` 2137→2141) and edge weights (`tests -->|19| lib`) without updating `docs/capabilities.md` (and any further helper added during remediation will update `tests.ts` again).
   - *Contributing factors:* As documented in `bkit-generate-graph-refresh-reads-index-not-worktree`, `pnpm bkit:generate` runs `pnpm bkit:graph:refresh` against the staged git index rather than the unstaged working tree, so unstaged subagent edits are not captured unless `bkit-graphify.sh build && bkit-graphify.sh register` runs directly against the working tree.

## Rot Signals

None

## Recommended Remediation

All edits are in scope for this feature branch. Apply in order, without adding any `slop-scan.config.json` overrides or type-system escapes:

1. **`.bkit/core/engine/commands/workflow/tests.ts:397-407` (`checkoutRelativeForContainment`):**
   Narrow the `try` block strictly to `fs.realpathSync(prefix)`, check `(err as NodeJS.ErrnoException).code`, return `null` only for expected path-resolution errno codes (`"ENOENT"`, `"ENOTDIR"`, `"ELOOP"`), and rethrow unexpected errors:
   ```ts
   let realPrefix: string;
   try {
     realPrefix = fs.realpathSync(prefix);
   } catch (err) {
     const code = (err as NodeJS.ErrnoException).code;
     if (code === "ENOENT" || code === "ENOTDIR" || code === "ELOOP") return null;
     throw err;
   }
   if (realPrefix === realTop) {
     return rest.slice(i + 1).join("/");
   }
   ```

2. **`.bkit/core/engine/commands/workflow/tests.ts:411-478` (`assertPublishTargetSafe` and `assertStatusTargetSafe`):**
   Extract the refusal checks from `assertPublishTargetSafe` into a module-private helper `publishTargetProblem(top: string, targetPath: string, kind: "file" | "dir"): string | null` returning each `"refusing to ..."` string (or `null` when safe). Then:
   - Have `assertPublishTargetSafe` call `const problem = publishTargetProblem(top, targetPath, kind); if (problem !== null) throw new Error(problem);`.
   - Replace the `try/catch` in `assertStatusTargetSafe` with `const problem = publishTargetProblem(top, statusFile, "file"); if (problem !== null) throw new CommandError(EXIT.USAGE, `--file ${displayArg}: ${problem}`);`.
   This preserves all existing error messages and exit codes for every caller while removing the `generic-rethrow` `try/catch` and letting unexpected OS errors propagate unmodified.

3. **`.bkit/core/engine/commands/workflow/junit.ts:131-138` (`reportFailures`):**
   Compute `const expected = path.join(realDir, ...relSegments);` outside `try`, narrow `try` to `fs.realpathSync(full)`, return `false` only on `"ENOENT" | "ENOTDIR" | "ELOOP"`, and rethrow unexpected errors:
   ```ts
   const expected = path.join(realDir, ...relSegments);
   let realFull: string;
   try {
     realFull = fs.realpathSync(full);
   } catch (err) {
     const code = (err as NodeJS.ErrnoException).code;
     if (code === "ENOENT" || code === "ENOTDIR" || code === "ELOOP") return false;
     throw err;
   }
   return realFull === expected;
   ```

4. **`.bkit/core/engine/commands/workflow/tests-base.ts:924-934` (`checkoutRelativeForOutContainment`):**
   Apply the exact same narrowed `fs.realpathSync(prefix)` + errno-discriminating `catch` pattern as item 1 (`ENOENT` / `ENOTDIR` / `ELOOP` → `return null;`, else `throw err;`).

5. **`.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:249-255` (`waitForQueued`):**
   Discriminate `ENOENT` (a queue ticket unlinked between `readdirSync` and `readFileSync`) and rethrow unexpected read errors:
   ```ts
   try {
     return fs.readFileSync(path.join(queueDir(), name), "utf-8").includes(text);
   } catch (err) {
     if ((err as NodeJS.ErrnoException).code === "ENOENT") return false;
     throw err;
   }
   ```

6. **`.bkit/core/engine/ledgers/status.test.ts:243-253` (`validates optional local evidence references without rejecting older rows`):**
   Remove `} as unknown as StatusEvent`. Test the real NDJSON boundary using `appendLine` + `readStatusEvents` + `fold` (matching `status.test.ts:471-482` and `status.test.ts:735-738`), cleaning up the temporary directory in `finally`:
   ```ts
   const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-status-local-evidence-"));
   try {
     const file = path.join(tmpDir, "status.jsonl");
     fs.writeFileSync(
       file,
       appendLine({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" }) +
         appendLine({
           ...local,
           at: "2026-11-01T00:00:01Z",
           localEvidence: validEvidence,
         }),
     );
     expect(fold(readStatusEvents(file))).toEqual([
       { workflow: "build", startedAt: "2026-11-01T00:00:00Z", status: "IN_PROGRESS", steps: [] },
     ]);
   } finally {
     fs.rmSync(tmpDir, { recursive: true, force: true });
   }
   ```
   (`appendLine` already accepts `StatusRow = { type: string } & Record<string, unknown>`, so zero cast is required.)

7. **Rebuild `dist/` and refresh `docs/capabilities.md` / `DETAILS.md` from the working tree:**
   - Run `pnpm build` so `dist/` matches `.bkit/core/engine/**/*.ts` and `pnpm bkit:check:dist` passes.
   - Because remediation subagents cannot run `git add`, refresh the capability register from the working tree (not `pnpm bkit:graph:refresh`, which reads `git write-tree`): run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check`.

## Out-of-Scope Recommendations

None

## Blast Radius

- `.bkit/core/engine/commands/workflow/junit.ts` (`reportFailures`, exported): **Compatible** — signature, return shape (`JunitCase[] | null`), recursive enumeration order, and skipping of live/dangling symlinks are unchanged; only non-path OS errors (`EACCES`, `EIO`) propagate instead of silently dropping reports.
- `dist/` (compiled CLI bundle): **Compatible** — rebuilt via `pnpm build` from the updated TypeScript sources; verified with `pnpm bkit:check:dist`.
- `docs/capabilities.md` and `DETAILS.md` (generated capability register and embedded package graph): **Compatible** — refreshed from the working tree so `pnpm bkit:graph:check` and pre-push `check-at HEAD` stay green.
- All other edits (`checkoutRelativeForContainment`, `publishTargetProblem`, `assertPublishTargetSafe`, `assertStatusTargetSafe` in `tests.ts`; `checkoutRelativeForOutContainment` in `tests-base.ts`; `waitForQueued` in `tests-lock.integration.test.ts`; unit test in `status.test.ts`) are module-private or test-local: **Localised**.

## Suggested Tests

- Existing unit and integration suites already cover every modified behaviour:
  - `.bkit/core/engine/commands/workflow/tests.test.ts`: status lock refusal, `assertStatusTargetSafe` usage errors, and checkout-relative containment.
  - `.bkit/core/engine/commands/workflow/junit.test.ts`: `reportFailures skips live and dangling symlinked xml files while preserving recursive order`.
  - `.bkit/core/engine/commands/workflow/tests-base.test.ts` and `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: `--out`, `--file`, and base rerun symlink containment.
  - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`: `waitForQueued` across concurrent lock waiters.
  - `.bkit/core/engine/ledgers/status.test.ts`: updated test now exercises real `appendLine` → `readStatusEvents` → `fold` persistence for `test-run` rows carrying `localEvidence`.
- Optional edge-case unit assertion: verify `reportFailures` still returns `null` / skips dangling symlinks and recursive symlink loops (`ELOOP`) cleanly after narrowing its `catch` clause.

## Verification Commands

```bash
pnpm typecheck
pnpm lint
pnpm format:check
pnpm build
pnpm bkit:check:dist
BKIT_ENGINE_JOURNAL=off node dist/cli.js ci slop
pnpm exec vitest run \
  .bkit/core/engine/commands/workflow/tests.test.ts \
  .bkit/core/engine/commands/workflow/junit.test.ts \
  .bkit/core/engine/commands/workflow/tests-base.test.ts \
  .bkit/core/engine/ledgers/status.test.ts \
  .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts \
  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts
bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check
```

Note: Do not invoke `pnpm bkit:gate:static-unit-integration` inside a subagent if another step owns the `tests` lock; verify `BKIT_ENGINE_JOURNAL=off node dist/cli.js ci slop` exits 0 with `passed: true` and let the workflow's own gate step run the full locked gate.

## Hypotheses

### Hypothesis 1: All five `defensive.error-obscuring` findings are triggered by net-new branch `try/catch` blocks whose single-statement `catch` either returns a default literal (`null`/`false`) outside a pure existence probe or performs a generic `throw new CommandError(...)` rethrow

#### Reason

`run-tests-1.md` reported 5 `defensive.error-obscuring` additions across `tests.ts` (lines 400 and 467), `junit.ts` (line 133), `tests-base.ts` (line 927), and `tests-lock.integration.test.ts` (line 250). Inspecting `node_modules/slop-scan/src/rules/error-obscuring.ts` and `src/facts/try-catch.ts` alongside the five sites directly tests whether these are real catch-shape violations rather than phantom build output (`kn-32`) or config-override conflicts.

#### Act

Read `tests.ts:340-550`, `junit.ts:95-190`, `tests-base.ts:880-980`, `tests-lock.integration.test.ts:200-295`, `node_modules/slop-scan/src/rules/error-obscuring.ts`, `node_modules/slop-scan/src/facts/try-catch.ts`, and `slop-scan.config.json`, then ran `pnpm exec slop-scan scan --json .bkit/core/engine/commands/workflow`.

#### Observe

```json
[
  {
    "path": "junit.ts",
    "message": "Found 1 error-obscuring catch block",
    "evidence": ["line 133: default-return, boundary=filesystem"],
    "locations": [{"path": "junit.ts", "line": 133}]
  },
  {
    "path": "tests-base.ts",
    "message": "Found 1 error-obscuring catch block",
    "evidence": ["line 927: default-return, boundary=filesystem"],
    "locations": [{"path": "tests-base.ts", "line": 927}]
  },
  {
    "path": "tests-lock.integration.test.ts",
    "message": "Found 1 error-obscuring catch block",
    "evidence": ["line 250: default-return, boundary=filesystem"],
    "locations": [{"path": "tests-lock.integration.test.ts", "line": 250}]
  },
  {
    "path": "tests.ts",
    "message": "Found 2 error-obscuring catch blocks",
    "evidence": [
      "line 400: default-return, boundary=filesystem",
      "line 467: generic-rethrow, boundary=none"
    ],
    "locations": [
      {"path": "tests.ts", "line": 400},
      {"path": "tests.ts", "line": 467}
    ]
  }
]
```

#### Result

CONFIRMED — Every single `defensive.error-obscuring` location maps 1:1 to a net-new `try/catch` in the four files: 4 `default-return` catches that swallow all errors instead of narrowing to `ENOENT`/`ENOTDIR`/`ELOOP`, and 1 `generic-rethrow` catch in `assertStatusTargetSafe` (`tests.ts:467`) that can be replaced by a problem-returning helper.

### Hypothesis 2: `status.test.ts:249` fails `boundary/type-suppression` because it uses `} as unknown as StatusEvent` instead of writing a `test-run` row through the real `appendLine` → `readStatusEvents` → `fold` boundary

#### Reason

`run-tests-1.md` flagged `.bkit/core/engine/ledgers/status.test.ts:249` under `boundary/type-suppression`, and `status.ts` defines `StatusEvent` without `test-run` while `appendLine` accepts `StatusRow` and `readStatusEvents` feeds `fold` in production.

#### Act

Read `status.test.ts:1-60`, `125-265`, `465-500`, `720-760`, `status.ts:420-520`, `640-660`, `commands/workflow/status.ts:120-145`, and `scripts/slop/bkit-slop-type-suppression.mjs`.

#### Observe

`run-tests-1.md:89`:
```text
[bkit-ci]   added     .bkit/core/engine/ledgers/status.test.ts:249  boundary/type-suppression  Found 1 boundary type-suppression (unsafe cast / ts-suppress directive); assert a real boundary signal — see docs/testing.md § "Validated means executed"
```

`status.test.ts:243-250`:
```ts
    const folded = fold([
      { type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" },
      {
        ...local,
        at: "2026-11-01T00:00:01Z",
        localEvidence: validEvidence,
      } as unknown as StatusEvent,
    ]);
```

`status.test.ts:474-481` (existing pattern without cast):
```ts
    fs.writeFileSync(
      file,
      appendLine({ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" }),
    );
    recordAction(file, { action: "comment", key: "k", hash: "h", ref: null });
    expect(fold(readStatusEvents(file))).toEqual([
      { workflow: "build", startedAt: "2026-10-01T00:00:00Z", status: "IN_PROGRESS", steps: [] },
    ]);
```

#### Result

CONFIRMED — Writing the `workflow-started` and `test-run` rows via `appendLine(...)` and asserting `fold(readStatusEvents(file))` eliminates the `as unknown as StatusEvent` double cast while exercising the real on-disk NDJSON boundary.

### Hypothesis 3: `docs/capabilities.md` is already drifted at `HEAD`, and refreshing it in an unstaged subagent step requires working-tree `bkit-graphify.sh build && register` rather than index-only `bkit:graph:refresh`

#### Reason

Knowledge entries `capability-register-drift-reached-dev-through-warn-only-pre-push` and `bkit-generate-graph-refresh-reads-index-not-worktree` warn that stale capability registers fail pre-push/CI and that `pnpm bkit:graph:refresh` reads `git write-tree` (staged index) instead of unstaged edits.

#### Act

Ran `bash scripts/graphify/bkit-graphify.sh check-at HEAD`, ran `pnpm bkit:check:dist`, and inspected `scripts/graphify/bkit-graphify.sh:420-465`.

#### Observe

```diff
--- docs/capabilities.md (committed)
+++ rebuilt from 70222a124
@@ -126,7 +126,7 @@
-    n_bkit_core_engine_commands["commands<br/>2137 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2141 symbols · 59 files"]
@@ -299,8 +299,8 @@
-        n_bkit_core_engine_commands_workflow_tests["tests<br/>150 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>38 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests["tests<br/>152 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>40 symbols · 1 files"]
[graph] DRIFT: docs/capabilities.md is not what this tree produces (diff above).
[graph] Fix:   pnpm bkit:graph:refresh && git add docs/capabilities.md DETAILS.md && git commit
```

`pnpm bkit:check:dist` exited `0` against current `HEAD`, and `scripts/graphify/bkit-graphify.sh:459-460` runs `staged=$(git write-tree)` / `at_commit HEAD --tree="$staged" build register`.

#### Result

CONFIRMED — `docs/capabilities.md` is drifted at `HEAD` (`70222a124`) and must be refreshed from the working tree via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (alongside `pnpm build` for `dist/`) during remediation.
