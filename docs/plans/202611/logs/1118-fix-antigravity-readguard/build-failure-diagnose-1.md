Verdict: CONCERNS
Strategy: STANDARD
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL` — Both root causes are fully localised with line-level evidence: `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts:743,754` triggers `.bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts`, and `.bkit/core/engine/commands/workflow/locks.test.ts:152` is a confirmed recurrence of pre-existing out-of-scope load flake `publication-lock-test-fails-under-load-30ms-ps-budget`.

## CI Run

None — Local Build Step 12 gate failure (`pnpm bkit:gate:static-unit-integration`, artifact `docs/plans/202611/logs/1118-fix-antigravity-readguard/run-tests-1.md`, raw log `.git/bkit-outbox/1118-fix-antigravity-readguard/run-tests-1.log`, snapshot `0196131b467163dc27834a4b1a54987b5e7c4ba3`).

## Prior Attempts Reviewed

None

## Prior Knowledge

- `local-pnpm-test-full-parallelism-integration-timeouts-flake` (`docs/knowledge.jsonl`, `ACTIVE`, 145/145 rows scanned): subprocess-spawning tests intermittently exceed short timeouts under high local machine load — applied to verify `.bkit/core/engine/commands/workflow/locks.test.ts` standalone under current host load (`21.10`) instead of assuming a `#1118` regression.
- `publication-lock-test-fails-under-load-30ms-ps-budget` (`docs/failures.jsonl`, `OPEN`, `LOW`, updates: 3; 295/295 rows scanned across 2 pages): canonical failure-ledger record for intermittent `null` lock returns in `locks.test.ts` `publication ownership lock` tests when `timeoutMs: 30` clamps `processStart`'s `ps` timeout to its 50ms floor — applied to classify Failure 3 as an out-of-scope recurrence to log under this existing key rather than editing off-limits `locks.ts`/`locks.test.ts`.
- `locks-dead-process-identity-reclaim-flake` (`docs/failures.jsonl`, `CLOSED`): closed duplicate pointing to `publication-lock-test-fails-under-load-30ms-ps-budget`.
- Scar tissue check (`git rev-parse --is-shallow-repository` = `false`): `git log --grep="Revert"` across `guardrails-antigravity.integration.test.ts`, `vitest-timeout-budget.test.ts`, `locks.test.ts`, and `locks.ts` returned no reverted commits.

## Related Issues

- #1118 — Fix Antigravity ReadGuard pagination, parallel retries, and cwd (open)

## Failures

Build Step 12 (`pnpm bkit:gate:static-unit-integration`) passed `pnpm bkit:gate:static` (typecheck, oxlint, prettier, table format, prose, slop-delta) and failed inside `pnpm test:coverage:unit` with 3 failed tests across 2 test files (preventing `pnpm bkit:test:bats`, `pnpm bkit:test:awake`, and `pnpm test:integration` from executing):

1. **In-scope (deterministic, introduced by `#1118` Group 3 Task 8):** `.bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts > no test file sets a bare limit > no test file sets a bare numeric test or hook limit` (`vitest-timeout-budget.test.ts:121`) — expected `[]`, received `[".bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts"]`.
2. **In-scope (deterministic, same cause as Failure 1):** `.bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts > no test file sets a limit through a named constant > no test file sets a numeric test limit through a named constant` (`vitest-timeout-budget.test.ts:181`) — expected `[]`, received `[".bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts:HOOK_TIMEOUT_MS"]`.
3. **Out-of-scope (intermittent pre-existing host-load flake, unrelated to `#1118`):** `.bkit/core/engine/commands/workflow/locks.test.ts > publication ownership lock > reclaims only a proven dead matching process identity` (`locks.test.ts:152`) — `TypeError: Cannot read properties of null (reading 'owner')`. Failures 1–2 and Failure 3 are independent; Failure 3 failed in standalone run 1 (`20:42:41`), then passed in standalone run 2 (`20:43:18`, `808ms`) while sibling test `serializes publication for one target and invocation` failed with `AssertionError: expected null not to be null` at `locks.test.ts:110:18` under host load average `21.10`.

## Root Cause

### Failures 1 & 2 — `vitest-timeout-budget.test.ts` flagging `guardrails-antigravity.integration.test.ts`

- **Proximate cause:** Task 8 (`build-plan-tests` group 3) added `it("fails open within timeout when a retry lock cannot be broken", ...)` in `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts:742-864` with `const HOOK_TIMEOUT_MS = 2000;` (line 743) and passed `timeout: HOOK_TIMEOUT_MS,` to `spawnSync("node", [hookPath], { ... })` (line 754).
- **Audit rule mechanics:** `.bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts` statically scans all `*.test.ts` files (including `*.integration.test.ts`) with two checks:
  - `BARE` (line 103): `\bconst\s+([A-Za-z_$][\w$]*)\s*=\s*[0-9][0-9_]{3,}\s*;[\s\S]*?(?:\btimeout:\s*\2\b|\}, ?\2\);)`
  - `namedLimits` (lines 149–152): any `const <NAME> = <4+-digit literal>;` later referenced in `{ ... timeout: <NAME> }` or `}, <NAME>);`.
  Neither regex excludes a `spawnSync` child-process options object when the timeout is bound to a bare numeric `const`.
- **Contributing factor:** Group 3's `build-holistic-gate` ran `pnpm bkit:gate:changed`, which did not select `vitest-timeout-budget.test.ts` because `vitest-timeout-budget.test.ts` scans test files dynamically via `fs.readdirSync` rather than importing them.
- **Planned-test lock check for Step 15 (`bkit tests green`):** In `.bkit/core/engine/commands/workflow/steps.ts:203-207` and `.bkit/core/engine/commands/workflow/tests.ts:574-578`, `CODE_STEPS` covers only `build-plan-tasks`, `build-plan-gaps-remediate`, and `build-plan-gaps-remediate-holistic` — not `build-failure-remediate`. Step 15's `bkit tests green` reads `changedTests` only from `CODE_STEPS` rows and re-runs planned tests against prior `build-tests-red` rows. Wrapping `HOOK_TIMEOUT_MS` with `localLimit(2_000)` leaves every assertion and expectation inside Task 8's planned `it(...)` block unchanged while preserving the exact `2000ms` child-process timeout under CI (`limitFactor({ CI: "true" }) === 1`) and scaling locally (`12_000ms` via `LOCAL_HANG_FACTOR = 6`) so high local host load cannot trigger spurious `ETIMEDOUT` flakes during `node` cold start plus `AG_LOCK_WAIT_MS` (`750ms`).

### Failure 3 — `locks.test.ts:152` `TypeError: Cannot read properties of null (reading 'owner')`

- **Proximate cause:** In `.bkit/core/engine/commands/workflow/locks.test.ts:95`, `const options = { target: "github/o/r/12", invocation: "build/run-2", timeoutMs: 30 };`. Inside `acquirePublicationLock` (`.bkit/core/engine/commands/workflow/locks.ts:165-168`), after `git rev-parse --path-format=absolute --git-common-dir` runs, `end - performance.now()` is at most `30ms` (often `<= 0`), so `processStart` (`locks.ts:134-141`) clamps `ps -p <pid> -o lstart=` to its `50ms` floor (`Math.max(50, Math.min(1000, timeoutMs))`). Under heavy host load (`uptime` load average `21.10`, concurrent test gates contending on the machine), `ps` intermittently exceeds `50ms`, returning `null` from `processStart` and `null` from `acquirePublicationLock`. In `reclaims only a proven dead matching process identity`, the spawned child prints `"null"` and exits `0`, causing `dead.owner.pid` at `locks.test.ts:152` to throw.
- **Design fragility:** `locks.test.ts` couples its 30ms lock-contention budget to the `ps` process-identity probe timeout. Already tracked in `docs/failures.jsonl` under `OPEN` key `publication-lock-test-fails-under-load-30ms-ps-budget`.
- **Contributing factor:** `#1118` does not modify `locks.ts`, `locks.test.ts`, or any module they import; both files are off-limits for `#1118`.

## Rot Signals

`tests`

- `tests`: `.bkit/core/engine/commands/workflow/locks.test.ts:95` passes `timeoutMs: 30` to `acquirePublicationLock`, clamping `processStart`'s `ps` probe in `.bkit/core/engine/commands/workflow/locks.ts:136,167` to a 50ms floor that intermittently returns `null` under high host load (reproduced twice standalone across different cases at load average `21.10`, matching existing `OPEN` failure ledger key `publication-lock-test-fails-under-load-30ms-ps-budget`). This pre-existing flake can cause Step 12 full-gate re-runs to fail intermittently while host load remains high.

## Recommended Remediation

1. **`.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` (lines 12 and 743):**
   - Add `import { localLimit } from "../../../../../vitest.timeout-budget";` alongside the existing imports at the top of the file (matching `.bkit/core/engine/audits/hooks/antigravity-hook-commands.integration.test.ts:14` and `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts:21`).
   - Change line 743 from `const HOOK_TIMEOUT_MS = 2000;` to `const HOOK_TIMEOUT_MS = localLimit(2_000);`.
   - Leave line 754 (`timeout: HOOK_TIMEOUT_MS,`) and all assertions/expectations inside `it("fails open within timeout when a retry lock cannot be broken", ...)` untouched. This satisfies both `BARE` and `namedLimits` in `.bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts` (matching its control cases at lines 168 and 173), preserves the strict `2000ms` bound under CI (`CI=true`), and scales locally (`12_000ms`) to prevent high-load `node` spawn flakes while still catching any lock infinite loop well below the `180_000ms` integration test timeout.
   - *(Note: do NOT touch `.bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts`, which is off-limits and must not be weakened.)*
2. **`docs/failures.jsonl` (record recurrence of pre-existing out-of-scope flake):**
   - Do NOT edit `.bkit/core/engine/commands/workflow/locks.ts` or `.bkit/core/engine/commands/workflow/locks.test.ts` (both are off-limits for `#1118`).
   - Append one update row to `docs/failures.jsonl` via `./node_modules/.bin/bkit ledgers append --ledger=failures` reusing the canonical existing key `publication-lock-test-fails-under-load-30ms-ps-budget`, documenting the `#1118` Step 12 `run-tests-1.md` occurrence (`locks.test.ts:152`, `reclaims only a proven dead matching process identity`, `TypeError: Cannot read properties of null (reading 'owner')`) and the two standalone load-21.10 runs (one failing `:152`, one passing `:152` and failing `:110`).

## Out-of-Scope Recommendations

- `.bkit/core/engine/commands/workflow/locks.ts` / `.bkit/core/engine/commands/workflow/locks.test.ts`: Decouple `processStart`'s `ps` timeout floor (`locks.ts:136,167`) from the 30ms lock-acquisition test deadline (`locks.test.ts:95`) as already tracked in `docs/failures.jsonl` key `publication-lock-test-fails-under-load-30ms-ps-budget` (off-limits for `#1118`).
- `.bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts`: Optionally consider in a separate issue whether `BARE`/`namedLimits` should distinguish `spawnSync` child-process timeouts bound to constants vs Vitest `it`/`test`/`describe` timeouts; off-limits here and not needed to fix `#1118`.

## Blast Radius

Localised — Editing `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` affects only that integration test file (no production hook files, mirrors, `.bkit/version`, or engine modules change). Appending a row to `docs/failures.jsonl` under existing key `publication-lock-test-fails-under-load-30ms-ps-budget` is append-only ledger bookkeeping.

## Suggested Tests

None — `.bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts` already covers both the bare-limit and named-constant audit checks (including the `localLimit(...)` control assertions at lines 168 and 173), and `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` already tests the Task 8 fail-open lock behavior.

## Verification Commands

```bash
pnpm bkit:test:file .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts
pnpm bkit:test:file .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
pnpm exec tsc -p tsconfig.test.json
pnpm exec oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
pnpm exec prettier --check .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
```

Note for Step 12 re-run: if `.bkit/core/engine/commands/workflow/locks.test.ts` flakes again under high host load, re-verify when machine load subsides; do not edit `locks.ts` or `locks.test.ts` under `#1118`.

## Hypotheses

### Hypothesis 1: `guardrails-antigravity.integration.test.ts` violates both `vitest-timeout-budget.test.ts` checks because `const HOOK_TIMEOUT_MS = 2000;` is passed to `timeout: HOOK_TIMEOUT_MS`

#### Reason

`run-tests-1.md:1720-1758` reports both `no test file sets a bare numeric test or hook limit` and `no test file sets a numeric test limit through a named constant` failing exclusively on `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` (`:HOOK_TIMEOUT_MS`).

#### Act

Read `.bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts:95-183` and `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts:742-760`, searched for `HOOK_TIMEOUT_MS` with `git grep`, and ran `pnpm bkit:test:file .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts`.

#### Observe

```text
 FAIL  .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts > no test file sets a bare limit > no test file sets a bare numeric test or hook limit
AssertionError: expected [ Array(1) ] to deeply equal []
+ [
+   ".bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts",
+ ]

 FAIL  .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts > no test file sets a limit through a named constant > no test file sets a numeric test limit through a named constant
AssertionError: expected [ Array(1) ] to deeply equal []
+ [
+   ".bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts:HOOK_TIMEOUT_MS",
+ ]
```

`.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts:743,754`:

```ts
const HOOK_TIMEOUT_MS = 2000;
...
timeout: HOOK_TIMEOUT_MS,
```

#### Result

CONFIRMED — Both `BARE` (`vitest-timeout-budget.test.ts:103`) and `namedLimits` (`vitest-timeout-budget.test.ts:149-152`) match `const HOOK_TIMEOUT_MS = 2000;` paired with `timeout: HOOK_TIMEOUT_MS`, reproducing both failures deterministically.

### Hypothesis 2: `locks.test.ts:152` failed due to a regression introduced by `#1118`

#### Reason

`run-tests-1.md:1762-1771` reports `TypeError: Cannot read properties of null (reading 'owner')` at `.bkit/core/engine/commands/workflow/locks.test.ts:152:17` during the Build Step 12 full gate run.

#### Act

Inspected `git diff --stat 11b0f69bdb3387b544d417c44dc6057c59be4d0a..HEAD`, read `.bkit/core/engine/commands/workflow/locks.test.ts:88-163` and `.bkit/core/engine/commands/workflow/locks.ts:133-206`, and ran `pnpm bkit:test:file .bkit/core/engine/commands/workflow/locks.test.ts` twice standalone.

#### Observe

- `git diff --stat 11b0f69bdb3387b544d417c44dc6057c59be4d0a..HEAD` touches only Antigravity/ReadGuard hooks, rendered mirrors, `.bkit/version`, hook integration tests, `instructions.test.ts`, `DETAILS.md`, `docs/capabilities.md`, ledgers, and plan/log artifacts — neither `locks.ts` nor `locks.test.ts` nor any of their imports changed.
- Standalone run 1 (`20:42:41`):

```text
   ❯ publication ownership lock (4)
     ✓ serializes publication for one target and invocation 306ms
     ✓ bounds acquisition and preserves unverifiable owners 184ms
     × reclaims only a proven dead matching process identity 744ms
     ✓ releases only its delivery token on every exit 424ms
 FAIL  .bkit/core/engine/commands/workflow/locks.test.ts > publication ownership lock > reclaims only a proven dead matching process identity
TypeError: Cannot read properties of null (reading 'owner')
 ❯ .bkit/core/engine/commands/workflow/locks.test.ts:152:17
```

- Standalone run 2 (`20:43:18`):

```text
   ❯ publication ownership lock (4)
     × serializes publication for one target and invocation 643ms
     ✓ bounds acquisition and preserves unverifiable owners 660ms
     ✓ reclaims only a proven dead matching process identity 808ms
     ✓ releases only its delivery token on every exit 432ms
 FAIL  .bkit/core/engine/commands/workflow/locks.test.ts > publication ownership lock > serializes publication for one target and invocation
AssertionError: expected null not to be null
 ❯ ownedPublication .bkit/core/engine/commands/workflow/locks.test.ts:89:20
 ❯ .bkit/core/engine/commands/workflow/locks.test.ts:110:18
```

#### Result

REFUTED — `#1118` does not touch `locks.ts`, `locks.test.ts`, or their dependencies, and `reclaims only a proven dead matching process identity` passed (`808ms`) on run 2 while a different test in the same `describe` block failed with a `null` lock.

### Hypothesis 3: `locks.test.ts:152` is a recurrence of the pre-existing `OPEN` load flake `publication-lock-test-fails-under-load-30ms-ps-budget`

#### Reason

Non-deterministic `null` returns from `acquirePublicationLock` across different `publication ownership lock` tests match a known `ps` timeout flake under high host load.

#### Act

Queried all pages of `docs/failures.jsonl` via `./node_modules/.bin/bkit ledgers query --ledger=failures` (295 rows, clean coverage) and `docs/knowledge.jsonl` (`--status=ACTIVE`, 145 rows, clean coverage), checked host load with `uptime`, and read `locks.ts:134-168` and `locks.test.ts:95,135-155`.

#### Observe

- `uptime`: `20:43  up 2 days,  9:29, 1 user, load averages: 21.10 13.19 10.67`
- `docs/failures.jsonl` row `publication-lock-test-fails-under-load-30ms-ps-budget` (`status: "OPEN"`, `severity: "LOW"`, `updates: 3`):
  `"summary":"Publication lock tests intermittently fail under machine load"`, `"rootCause":"Probable: the 30ms test deadline leaves the ps start-time probe only its 50ms floor, which a loaded machine can miss. Not confirmed by instrumentation."`
- `docs/failures.jsonl` row `locks-dead-process-identity-reclaim-flake` (`status: "CLOSED"`):
  `"remediation":"Closed: duplicate. The canonical row is `publication-lock-test-fails-under-load-30ms-ps-budget`."`
- `locks.test.ts:95`: `const options = { target: "github/o/r/12", invocation: "build/run-2", timeoutMs: 30 };`
- `locks.ts:136,166-168`: `processStart` clamps `ps -p <pid> -o lstart=` to `Math.max(50, Math.min(1000, timeoutMs))` after `git rev-parse` consumes part of the 30ms deadline; returning `null` causes `acquirePublicationLock` to return `null`.

#### Result

CONFIRMED — Exact recurrence of pre-existing `OPEN` flake `publication-lock-test-fails-under-load-30ms-ps-budget` under host load average `21.10`.
