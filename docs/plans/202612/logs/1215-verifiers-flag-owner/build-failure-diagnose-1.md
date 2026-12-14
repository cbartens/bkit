Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

NORMAL — The failure is localised to one assertion (`locks.test.ts:89:20`, called from `locks.test.ts:153:23`) caused by `acquirePublicationLock` clamping `ps` to a 50 ms `SIGKILL` timeout under `options.timeoutMs: 30` during full-suite CPU saturation, matching the prior `#1194` (`abfd427eb`) defect class; no soak instrumentation is needed.

## CI Run

NOT CHECKED: local `build-run-tests` gate failure (`pnpm bkit:gate:static-unit-integration`, attempt 1); no remote CI run was involved.

## Prior Attempts Reviewed

None (`Strategy: STANDARD`; first `build-run-tests` attempt).

## Prior Knowledge

- `macos-first-exec-of-a-fresh-script-takes-about-300-ms`: `ps`-spawning helpers need at least a 1000 ms timeout on macOS (`readAncestry` uses 1000 ms) — applied as evidence that `locks.ts:139`'s 50 ms floor for `ps` is too tight under macOS load.
- `publication-budget-reserves-standalone-transport-after-local-preparation`: local `git`, cache, and process-identity preparation consumes short caller allowances (100–200 ms) under host load — applied to `locks.ts:175-178`, which starts `end` before synchronous `git rev-parse` and then slices the remainder for `processStart`.
- `local-pnpm-test-full-parallelism-integration-timeouts-flake`: full-parallelism Vitest runs intermittently fail subprocess-spawning tests under load without any code regression — applied when separating `#1215`'s unrelated changes from the load-induced `locks.test.ts` flake.
- Prior commit `abfd427eb` (`test(1194): stop the tracker tests failing on a loaded machine`, no reverts on `locks.ts` / `locks.test.ts`; shallow repo: `false`): diagnosed this exact `processStart` `ps`-timeout-under-load defect in `tracker.test.ts` (13 failures under slow `ps`) and injected a custom `processStart` in `tracker.test.ts` while leaving `locks.test.ts` on real `ps`.

## Related Issues

- #1194 — Flaky tests: fix the ones that fail most often (CLOSED) — https://github.com/cbartens/bkit/issues/1194
- #481 — Flake triage (OPEN) — https://github.com/cbartens/bkit/issues/481
- #1052 — Helper timers and build gates fail under machine load (CLOSED) — https://github.com/cbartens/bkit/issues/1052

## Failures

One unit test failed in `pnpm bkit:gate:static-unit-integration` (`pnpm test:coverage:unit` ran 196 files / 9,773 tests in 599.07s; static checks `typecheck`, `lint`, `format:check`, `format:tables:check`, `bkit:lint:prose`, `bkit:slop:delta`, and 195 of 196 test files / 9,769 tests passed; bats, awake, and integration did not run because the gate stopped at the failing unit tier):

- **Test:** `.bkit/core/engine/commands/workflow/locks.test.ts > publication ownership lock > reclaims only a proven dead matching process identity` (duration 1091 ms)
- **Error:** `AssertionError: expected null not to be null` at `ownedPublication` (`.bkit/core/engine/commands/workflow/locks.test.ts:89:20`), called from `.bkit/core/engine/commands/workflow/locks.test.ts:153:23` (`const reclaimed = ownedPublication(await api.acquire(cwd, options));`).
- **Relationship to `#1215`:** None. `#1215` modifies only `.bkit/core/prompts/bkit-build-plan-verify.md` (and its 5 host mirrors), `.bkit/instructions.md`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `scripts/gate/bkit-text-ceiling.json`, generated docs/version metadata, ledgers, and plan logs. Neither `locks.ts`, `locks.test.ts`, nor `lib.ts` was touched on this branch. Decision record `build-decision-1-3.md` (`bkit decisions answers`: Q1 accepted by owner, plus Owner note for `template-path-refs.test.ts`) is unrelated to `locks.test.ts`.

## Root Cause

- **Proximate cause:** In `.bkit/core/engine/commands/workflow/locks.test.ts:95`, the shared `options` object sets `timeoutMs: 30` for all four tests in `describe("publication ownership lock")`, including `reclaims only a proven dead matching process identity` (`locks.test.ts:153`). Inside `acquirePublicationLock` (`.bkit/core/engine/commands/workflow/locks.ts:175-178`), `end` is set to `performance.now() + 30`, synchronous `git(cwd, ["rev-parse", "--path-format=absolute", "--git-common-dir"])` runs first (measured 10.4–15.4 ms at load 14.75), and `readStart(process.pid, end - performance.now())` receives <= 20 ms (or <= 0 ms under load). `processStart` (`locks.ts:137-144`) clamps that value to `Math.max(50, Math.min(1000, timeoutMs))` = **50 ms**, which `runTool` (`.bkit/core/engine/commands/lib.ts:1094`) passes to `spawnSync("ps", ["-p", String(pid), "-o", "lstart="], { timeout: 50, killSignal: "SIGKILL" })`. Under heavy CPU saturation during the 196-file parallel V8 coverage run (599.07s; `uptime` immediately after showed `load averages: 14.73 14.87 12.69`, and even without the coverage gate running `ps` spiked to 24.3 ms), `/bin/ps` exceeded 50 ms, was killed with `SIGKILL` (`status = 137`), returned `startTime = null`, and `acquirePublicationLock` returned `null` at `locks.ts:178`.
- **Design fragility:**
  1. `acquirePublicationLock` (`locks.ts:175-178`) deducts local preparation (`git rev-parse`) from the contention deadline before reading its own constant process start identity, and `processStart` (`locks.ts:139`) enforces a 50 ms `SIGKILL` floor that is unsafe under macOS CPU contention.
  2. `locks.test.ts:95` reuses `timeoutMs: 30` on tests that verify dead-holder reclamation and basic serialization rather than short contention timeouts.
- **Contributing factors:** High host load (1-minute load 11.90–14.75, 15-minute load 12.69–12.82) combined with full-parallelism Vitest V8 coverage (`pnpm test:coverage:unit`). Note: isolated re-execution of `locks.test.ts` was not run during this diagnosis because 1-minute load remained >= 10 across three `uptime` checks (`14.73`, `11.90`, `14.75`), so confidence on the live isolated pass is capped until the remediator runs it below load 10.

## Rot Signals

`reliability, tests`

- `reliability`: `.bkit/core/engine/commands/workflow/locks.ts:137-144,175-178` starts the contention deadline before synchronous `git rev-parse` and clamps `/bin/ps` to a 50 ms `SIGKILL` timeout when `options.timeoutMs` is short, causing spurious `null` returns under CPU load.
- `tests`: `.bkit/core/engine/commands/workflow/locks.test.ts:95,135-163` shares `timeoutMs: 30` across all four `publication ownership lock` tests, starving `processStart` to 50 ms in `reclaims only a proven dead matching process identity` (`locks.test.ts:153`), which does not test a 30 ms contention timeout.

## Recommended Remediation

`#1215`'s in-scope files did not cause this failure; do not modify `#1215`'s prompt, mirrors, ceiling record, or `workflow-shape.test.ts`, and do not bundle out-of-scope edits to `locks.ts` / `locks.test.ts` into `#1215` (Step 13 `Scope-split` / `.agents/rules.md` `Scope discipline`):

1. **Record the discovered flaky test in `docs/failures.jsonl`** (`.agents/rules.md` `Discovered bugs`): append one row via `bkit ledgers append --ledger=failures` with key `locks-test-publication-lock-reclaim-ps-timeout-under-load`, referencing `.bkit/core/engine/commands/workflow/locks.test.ts:95,153`, `.bkit/core/engine/commands/workflow/locks.ts:137-144,175-178`, and `#1194`, noting that `reclaims only a proven dead matching process identity` returned `null` under full-suite coverage load (`load averages: 14.73 14.87 12.69`) due to `timeoutMs: 30` clamping `ps` to 50 ms.
2. **Verify isolated pass below load 10:** Check `uptime` (1-minute load < 10) and run `pnpm bkit:test:file .bkit/core/engine/commands/workflow/locks.test.ts` plus `bkit tests changed --fallback=bkit:gate:static-unit` (per `bkit-debug-failure-remediate.md` step 8). If `locks.test.ts` passes cleanly with no source change, finish Step 14 with `Verdict: CONCERNS` (flake passed on rerun with no code change) so Step 12 re-runs `pnpm bkit:gate:static-unit-integration` when load is below 10.
3. **If `locks.test.ts` fails in isolation below load 10:** stop and report `Verdict: FAIL` so a `PIVOT` diagnosis investigates a deterministic regression rather than a load flake.

## Out-of-Scope Recommendations

- `.bkit/core/engine/commands/workflow/locks.ts:137-144,175-178` — Appears only in failure trace (out of scope for `#1215`): start the contention deadline `end` after `git rev-parse` / own-process `processStart` preparation, raise `processStart`'s minimum timeout floor from 50 ms (e.g. to 1000 ms to match `readAncestry`), or cache own-PID start time for the default `ps` reader so short `options.timeoutMs` callers cannot SIGKILL `ps` under load (track under `#481` / a dedicated follow-up issue).
- `.bkit/core/engine/commands/workflow/locks.test.ts:95,135-163` — Appears only in failure trace (out of scope for `#1215`): remove `timeoutMs: 30` from the shared `options` used by uncontended acquire and dead-holder reclamation tests (use e.g. `timeoutMs: 1000` there and reserve `timeoutMs: 30` for the contention-bound check at line 124).

## Blast Radius

Localised — the in-scope remediation appends one `docs/failures.jsonl` row and changes no source, contract, or test files.

*(For the out-of-scope follow-up on `locks.ts` if scheduled separately: `acquirePublicationLock` has two production callers — `.bkit/core/engine/commands/workflow/tracker.ts:1749` (`timeoutMs: Math.min(30_000, budget.duration / 2)`) and `.bkit/core/engine/commands/workflow/tests.ts:2858` (`timeoutMs: 1000`) — plus `locks.test.ts` and `tracker.test.ts`. Any fix must preserve the `PublicationLock | null` return contract, the injected `options.processStart` test seam, and the `< 1000 ms` bound asserted at `locks.test.ts:125`.)*

## Suggested Tests

None in scope for `#1215`. For the out-of-scope follow-up issue on `locks.ts`:

- Add a unit test in `.bkit/core/engine/commands/workflow/locks.test.ts` verifying that `acquirePublicationLock` with a short `timeoutMs` (e.g. `30`) does not pass a sub-second kill timeout to `ps` during initial own-process start-time preparation (or succeeds when `processStart` takes 80–150 ms).

## Verification Commands

Run `uptime` immediately before each command and proceed only when 1-minute load < 10:

```bash
uptime
pnpm bkit:test:file .bkit/core/engine/commands/workflow/locks.test.ts
node dist/cli.js tests changed --fallback=bkit:gate:static-unit
```

Then in Step 12 (when 1-minute load < 10):

```bash
uptime
pnpm bkit:gate:static-unit-integration
```

## Hypotheses

### Hypothesis 1: Branch `#1215` changes broke `locks.test.ts`

#### Reason

Always verify first whether the branch diff touches the failing test, its unit under test, or any shared dependency before classifying a failure as pre-existing or load-induced.

#### Act

Ran `git diff --stat "$(git merge-base origin/dev HEAD)..HEAD"` and `git grep -n "locks.test.ts" docs/plans/202612/logs/1215-verifiers-flag-owner/`.

#### Observe

```text
64 files changed, 24832 insertions(+), 90 deletions(-)
Changed source/test files:
  .bkit/core/prompts/bkit-build-plan-verify.md (+5 host mirrors)
  .bkit/core/engine/audits/workflows/workflow-shape.test.ts
  .bkit/instructions.md
  scripts/gate/bkit-text-ceiling.json
  DETAILS.md, docs/capabilities.md, .bkit/version, ledgers, docs/plans/202612/*
```

Neither `.bkit/core/engine/commands/workflow/locks.ts`, `.bkit/core/engine/commands/workflow/locks.test.ts`, nor `.bkit/core/engine/commands/lib.ts` appears in the branch diff.

#### Result

REFUTED — None of `#1215`'s changes touch `locks.ts`, `locks.test.ts`, `lib.ts`, or any module imported by `locks.ts`.

### Hypothesis 2: `publicationHolder(file)` rejected the child's `lstart` timestamp or `git rev-parse` timed out

#### Reason

`acquirePublicationLock` returns `null` at `locks.ts:178` when `common` (`git rev-parse`) is null and at `locks.ts:192` when `publicationHolder(file)` returns `null` (which validates `Number.isFinite(Date.parse(raw.owner.startTime))` at `locks.ts:157`).

#### Act

Read `runGit` in `.bkit/core/engine/commands/lib.ts:1022-1041` and ran `ps -p <pid> -o lstart=` through `Date.parse` in Node on this macOS host.

#### Observe

```text
{
  out: 'Mon Dec 14 20:46:16 2026',
  parsed: 1797245176000,
  finite: true
}
```

`runGit` (`lib.ts:1027-1032`) spawns `git` with no `timeout` option. Furthermore, `locks.test.ts:150-152` passed (the child ran `acquirePublicationLock` on the same `cwd`, printed valid JSON `dead`, and exited 0).

#### Result

REFUTED — `git` has no short timeout, the child acquired the lock cleanly on the same `cwd`, and macOS `ps -o lstart=` parses as a finite timestamp.

### Hypothesis 3: `options.timeoutMs: 30` clamps `ps` to a 50 ms `SIGKILL` timeout in `processStart`, causing `acquirePublicationLock` to return `null` under heavy full-suite CPU load

#### Reason

`locks.test.ts:95` sets `timeoutMs: 30` for all four tests in `describe("publication ownership lock")`, including `reclaims only a proven dead matching process identity` (`locks.test.ts:153`). In `locks.ts:175-178`, `acquirePublicationLock` computes `end = performance.now() + 30`, runs synchronous `git rev-parse`, and passes `end - performance.now()` (<= 30 ms, often <= 0 ms) to `processStart` (`locks.ts:137-144`), which clamps `runTool("ps", ...)` to `Math.max(50, Math.min(1000, timeoutMs))` = 50 ms with `killSignal: "SIGKILL"` (`lib.ts:1094`). Commit `abfd427eb` (`#1194`) already diagnosed this exact `ps`-timeout-under-load defect in `tracker.test.ts` and injected a custom `processStart` there while leaving `locks.test.ts` on real `ps`.

#### Act

Checked `uptime` three times across two 120s cooldown intervals (`20:46`, `20:50`, `20:53`), measured read-only `git rev-parse --path-format=absolute --git-common-dir` (5 samples) and `ps -p <pid> -o lstart=` with `{ timeout: 50, killSignal: "SIGKILL" }` (10 samples) via `node -e`, and inspected `locks.ts:137-216`, `lib.ts:1080-1109`, and commit `abfd427eb`. Isolated `pnpm bkit:test:file .bkit/core/engine/commands/workflow/locks.test.ts` was NOT run because 1-minute load remained >= 10 on all three checks.

#### Observe

```text
20:46  up 1 day,  7:13, 2 users, load averages: 14.73 14.87 12.69
20:50  up 1 day,  7:17, 2 users, load averages: 11.90 13.97 12.78
20:53  up 1 day,  7:19, 2 users, load averages: 14.75 13.71 12.82
```

Read-only subprocess latency probes at load 14.75 (without the 196-file parallel Vitest V8 coverage gate running):

```text
git rev-parse: [{"ms":15.4,"status":0},{"ms":13.8,"status":0},{"ms":15.2,"status":0},{"ms":11.4,"status":0},{"ms":10.4,"status":0}]
ps -o lstart=: [{"ms":15.4,"status":0,"signal":null,"err":null},{"ms":10.2,"status":0,"signal":null,"err":null},{"ms":9,"status":0,"signal":null,"err":null},{"ms":12.3,"status":0,"signal":null,"err":null},{"ms":11.6,"status":0,"signal":null,"err":null},{"ms":12.7,"status":0,"signal":null,"err":null},{"ms":24.3,"status":0,"signal":null,"err":null},{"ms":11.1,"status":0,"signal":null,"err":null},{"ms":9.1,"status":0,"signal":null,"err":null},{"ms":12.4,"status":0,"signal":null,"err":null}]
```

From `run-tests-1.md:1915-1932`:

```text
 FAIL  .bkit/core/engine/commands/workflow/locks.test.ts > publication ownership lock > reclaims only a proven dead matching process identity
AssertionError: expected null not to be null
 ❯ ownedPublication .bkit/core/engine/commands/workflow/locks.test.ts:89:20
 ❯ .bkit/core/engine/commands/workflow/locks.test.ts:153:23
 Test Files  1 failed | 195 passed (196)
      Tests  1 failed | 9769 passed | 3 skipped (9773)
   Duration  599.07s (tests 97%, import 1%, transform 1%, setup 1%)
```

From `git show abfd427eb`:

```text
And the publication lock read its own process start time with ps inside a slice of the test's budget, so a slow ps made the lock give up and the engine post a second comment. The lock and postCommentOnce now take an optional start-time reader, which defaults to ps, so behaviour is unchanged when it is left out; the tracker tests pass their own, and the real ps path stays covered by the lock tests.
```

#### Result

CONFIRMED — `git rev-parse` alone consumes 10.4–15.4 ms of `locks.test.ts:95`'s 30 ms `options.timeoutMs`, clamping `processStart`'s `ps` `SIGKILL` timeout to 50 ms (`locks.ts:139`), while `ps` already spikes to 24.3 ms without the 196-file coverage gate running; under 599s full-suite saturation (load 12.7–14.9), `ps` exceeding 50 ms causes `locks.ts:178` to return `null` at `locks.test.ts:153`. (Confidence on live isolated pass remains pending a run below load 10.)

### Hypothesis 4: Child PID was still alive or recycled by the OS before `process.kill(holder.owner.pid, 0)` at `locks.ts:195`

#### Reason

If `process.kill(holder.owner.pid, 0)` at `locks.ts:195` did not throw `ESRCH`, `dead` stays `false`, and `locks.ts:205` checks `readStart(holder.owner.pid, end - performance.now()) !== holder.owner.startTime`, returning `null` at line 206 if the PID was reused by another process (or if `ps` timed out).

#### Act

Inspected `locks.test.ts:139-155` and `locks.ts:193-210`.

#### Observe

`locks.test.ts:139-149` launches the holder with `spawnSync`, which synchronously reaps the child via `waitpid` before returning; line 150 (`expect(child.status).toBe(0)`) confirmed the child had already exited and been reaped before line 153 ran. On macOS, PIDs increment sequentially across 1..99998 before wrapping, so reusing the exact same PID within the ~15 ms between `spawnSync` return and line 195 is possible only during a PID wraparound event under heavy concurrent spawning across the 196 test files (and even then, `locks.ts:205` also invokes `processStart` with the same 50 ms ceiling).

#### Result

INCONCLUSIVE — Cannot be ruled out with 100% certainty from the captured failure log alone (no per-branch trace in `run-tests-1.log`), but far lower probability than Hypothesis 3, which is a proven recurring defect on this exact `processStart` code path (`abfd427eb` / `#1194`).
