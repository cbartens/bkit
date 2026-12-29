Verdict: FAIL
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL` — the root cause is fully localised and experimentally confirmed (Antigravity chat-database leakage during `workflows close` in tests); iterative `SOAK` probing is unnecessary.

## CI Run

NOT CHECKED: local Step 12 gate failure (`pnpm bkit:gate:static-unit-integration` in `docs/plans/202612/logs/1000-build-one-engine/run-tests-1.md`); no remote CI run is involved.

## Prior Attempts Reviewed

None (first diagnosis attempt for `build-run-tests` attempt 1; no prior `build-failure-diagnose-*.md` or `build-failure-remediate-*-log.md` logs exist). Decision record `docs/plans/202612/logs/1000-build-one-engine/build-decision-2-9.md` was checked via `bkit decisions answers` (`status: DECIDED`; worker-applied Q1 `Decide` and Q2 Task 27 `Fix now` only, no owner/manager override affecting this failure).

## Prior Knowledge

- `local-pnpm-test-full-parallelism-integration-timeouts-flake`: `pnpm test` at default vitest concurrency intermittently times out heavy integration suites on resource-constrained machines — applied as initial load-flake hypothesis (`Hypothesis 2`), refuted because the test stalls in isolation while copying 64 MB+ real Antigravity `.db` files into `$TMPDIR/bkit-chats-db-*`.
- `489-no-code-without-a-production-caller` (`docs/decisions.jsonl`): bkit carries no code, flag, command, or setting without a production caller — applied to avoid recommending a test-only env flag in `shared/chats.ts` and instead isolate at `vitest.setup.ts` plus forward existing `antigravityDir` in `modelsBlock`.
- Prior commit `1e230a9be` (`fix(test-isolation): keep tests out of the developer's real chat history`): isolated `CLAUDE_CONFIG_DIR` and `CODEX_HOME` in `vitest.setup.ts` for the exact same `closeWorkflow -> listChatsSync` leakage class under Claude Code, but missed Antigravity, OpenCode, and Cursor when Vitest runs inside those hosts.
- Scar tissue (`git rev-parse --is-shallow-repository` = `false`): `git log --grep="Revert"` across candidate files matched only `ca85faeab` (`fix(worktrees): link bkit's own .bkit/.env into every worktree`), unrelated to this failure.

## Related Issues

- #1328 — Diagnose the unsettled test and tooling failures, keeping their output (OPEN) — https://github.com/cbartens/bkit/issues/1328
- #481 — Flake triage (OPEN) — https://github.com/cbartens/bkit/issues/481
- #1289 — Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop (CLOSED) — https://github.com/cbartens/bkit/issues/1289

## Failures

`pnpm bkit:gate:static-unit-integration` in `docs/plans/202612/logs/1000-build-one-engine/run-tests-1.md` passed static checks, unit coverage, Bats, and awake tests, and failed 1 of 2,899 integration tests (`Test Files 1 failed | 73 passed (74)`, `Tests 1 failed | 2898 passed (2899)`):

- **Failing case:** `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts > ship feature reconciliation wiring > keeps a newer remote feature tip while closing the landed local tip` (`361941ms`, hitting the `localLimit(60_000)` = `360,000ms` test budget).
- **Error:** `Error: git ls-tree -r --name-only dev -- docs/plans/202610/ did not finish within 1 ms (the running test's remaining time)` (`Caused by: Error: spawnSync git ETIMEDOUT`) at `vitest.child-deadline.ts:64` -> `runGit` (`lib.ts:1055`) -> `artifactLinks` (`workflows.ts:1813`) -> `closeWorkflow` (`workflows.ts:2122`) -> `shipClose` (`workflows.ts:2489`) -> `closeWithRemoteChange` (`worktrees.integration.test.ts:306`).
- **Repeat pattern in `status.jsonl`:** Both `build-run-tests` attempt-1 `test-run` executions (`run: 1` at `2026-12-27T08:10:47Z` on `f0322f5f` and `run: 2` at `2026-12-27T09:22:44Z` on `4c7db1f4`) failed on this exact single test while all other 2,898 integration tests passed (and the adjacent test in the same `describe` block finished in `3535ms`).
- **Relation to prior failure rows:** Matches the previously misattributed `docs/failures.jsonl` row `worktrees-integration-remote-feature-tip-remotedeleted-null-under-load` (tracked by `#1328`), which also timed out at 360 s on this exact test under load ~30.

## Root Cause

- **Proximate cause:** Running Vitest inside an Antigravity session leaks the developer's real `~/.gemini/antigravity/conversations/*.db` store (**3,428 `.db` files totaling 11,913.9 MB**) into `workflows close` -> `closeWorkflow` -> `modelsBlock` -> `listChatsSync`. `keeps a newer remote feature tip while closing the landed local tip` invokes `closeWithRemoteChange` three times with `workflow-started` `at: "2020-01-01T00:00:00Z"`, so each call copies and opens all 3,428 SQLite databases via `copyDbTemp` (`os.tmpdir()/bkit-chats-db-*`, up to 64 MB per DB) — ~35.7 GB of SQLite copies across one test. That exhausts the entire 360,000 ms (`localLimit(60_000)`) test timeout inside `closeWorkflow`; `vitest.child-deadline.ts:44` then clamps `remainingMs()` to `Math.max(1, Math.floor(remainingMs()))` = `1 ms`, causing the very next synchronous `git` call (`git ls-tree -r --name-only dev -- docs/plans/202610/` in `artifactLinks`) to fail immediately with `ETIMEDOUT`.
- **Design fragility:**
  1. `vitest.setup.ts:79-89,111-125` (from `1e230a9be`) isolates `CLAUDE_CONFIG_DIR` and `CODEX_HOME` to empty scratch folders, but deletes `ANTIGRAVITY_APP_DATA_DIR` and leaves `os.homedir()` (`HOME`) pointing at the developer's real home directory, leaving Antigravity (`~/.gemini/antigravity*`), OpenCode (`~/.local/share/opencode/opencode.db`), and Cursor (`~/Library/Application Support/Cursor/...`, `~/.cursor/projects`) unisolated.
  2. `hostChat(process.env)` (`.bkit/core/engine/commands/workflow/run-facts.ts:831-860`) falls back to live OS process ancestry (`readAncestry()`), so even with all session env vars stripped, any Vitest worker spawned inside Antigravity (or OpenCode / Cursor) identifies `{ platform: "antigravity" }` (verified live: `hostChat(strippedEnv)` -> `{ platform: 'antigravity' }`).
  3. `closeWorkflow` (`workflows.ts:1986,2012-2023`) passes `home: os.homedir()`, `chat: closingChat`, `issue: 42`, and `repo: resolveRepoSlug(where.root)` (`parseRemoteUrlToSlug("<tmpdir>/bkit-wt-*/origin.git")` -> `"bkit-wt-*/origin"`, non-empty) to `modelsBlock`. Inside `modelsBlock` (`run-facts.ts:1525-1551`), `matchable` is `true` and `namedHosts` is `["antigravity"]` (overriding `COPYLESS_HOSTS`), so it calls `listChatsSync(o.home, { platforms: ["antigravity"], run })` without passing `antigravityDir` (unlike `chatTimestamps` at line 924 and `hostContextBlock` at line 1138).
- **Contributing factors:**
  1. `closeWithRemoteChange` (`worktrees.integration.test.ts:260`) hardcodes `at: "2020-01-01T00:00:00Z"`, making `listAntigravity`'s `canLink` filter (`e.mtime >= run.start`, `shared/chats.ts:1847-1851`) match every `.db` file ever created on the machine, and runs `workflows close` three times in one `it(...)` block.
  2. Concurrent build worktrees kept machine load around 25–34, stretching the 3 × 3,428 DB copy-and-query loop past 360 s (with isolated `HOME`, the exact same test passed on the same loaded machine in `26.37s`).
  3. `#1000` introduced zero changes to any file on this path (`git diff origin/dev..HEAD` is empty on `vitest.setup.ts`, `shared/chats.ts`, `run-facts.ts`, `worktrees.integration.test.ts`, and touches only one help-string word in `workflows.ts:3144`).

## Rot Signals

`tests, reliability, docs-drift`

- `tests`: `vitest.setup.ts:79-89,111-125` isolates `CLAUDE_CONFIG_DIR` and `CODEX_HOME` but leaves `os.homedir()` pointing at real `~/.gemini/antigravity*` (3,428 DBs / 11.9 GB), OpenCode, and Cursor chat stores, while `run-facts.test.ts:3225` mocked `ancestry: []` so the isolation test missed `hostChat`'s process-ancestry fallback under Antigravity.
- `reliability`: `modelsBlock` (`run-facts.ts:1548`) calls `listChatsSync(o.home, { platforms: [platform], run })` without forwarding `antigravityDir` or `opencodeDb` (diverging from `chatTimestamps` at line 924 and `hostContextBlock` at line 1138), so any Antigravity-hosted workflow close copies and opens all matching real SQLite DBs into `os.tmpdir()/bkit-chats-db-*`.
- `docs-drift`: `docs/testing.md:125` documents only `CLAUDE_CONFIG_DIR` and `CODEX_HOME` isolation in `vitest.setup.ts`, omitting Antigravity, OpenCode, and Cursor chat-store isolation.

## Recommended Remediation

BLOCKED — Pre-existing `dev` test-isolation defect outside `#1000`'s plan scope (`docs/plans/202612/1000-build-one-engine-plan.md` touches none of the failing files) and requiring an unapproved sensitive-file edit to `vitest.setup.ts` (`Sensitive files: vitest.setup.ts not approved: isolate os.homedir() / HOME (after pinning COREPACK_HOME and real-home tool paths) or host chat-store discovery in Vitest workers so tests running under Antigravity, OpenCode, or Cursor never scan real user chat databases`).

No in-scope `#1000` source file has a defect to edit. Unblocking options for the owner/orchestrator (`Decision order` step 1 — sensitive-file and scope rules require human approval):
1. **Recommended (fix on `dev` under `#1328` / `#481`, or approve the sensitive-file change on `#1000`):** Apply the `Out-of-Scope Recommendations` below (`vitest.setup.ts` [sensitive] + `run-facts.ts` / `workflows.ts` + `run-facts.test.ts` + `docs/testing.md`), then re-run `pnpm bkit:gate:static-unit-integration`.
2. **Short-term scope-preserving option if fixing on `dev` separately:** Land the `vitest.setup.ts` isolation fix on `dev` under `#1328` / `#481`, merge/rebase `dev` into `feat/1000-build-one-engine`, and re-run Step 12.

## Out-of-Scope Recommendations

- `vitest.setup.ts:79-140` (**SENSITIVE FILE — requires explicit owner approval before editing**): after pinning `COREPACK_HOME` (line 95) and any real-home tool paths, isolate `HOME` (pointing it at the per-file empty `xdg` scratch dir, restored in `afterAll`) and `XDG_DATA_HOME` (`path.join(xdg, "data")`) so `os.homedir()` in Vitest workers never reads `~/.gemini/antigravity*`, `~/.local/share/opencode/opencode.db`, `~/.cursor/projects`, or `~/Library/Application Support/Cursor/...` even when `hostChat` detects the running host via process ancestry. (Verify no existing Vitest file depends on real `HOME` for git/tool lookup; keep `ANTIGRAVITY_APP_DATA_DIR` stripped to `null` per `run-facts.test.ts:3204`.)
- `.bkit/core/engine/commands/workflow/run-facts.ts:1545-1551` and `.bkit/core/engine/commands/workflow/workflows.ts:2012-2023`: pass optional `antigravityDir` (`ctxSource.appDataDir`) and `opencodeDb` (`ctxSource.opencodeDb`) through `ModelsInput` into `modelsBlock`'s `listChatsSync` call, matching `chatTimestamps` (`run-facts.ts:924-928`) and `hostContextBlock` (`run-facts.ts:1138-1142`).
- `.bkit/core/engine/commands/workflow/run-facts.test.ts:3204-3274`: extend the `vitest.setup.ts host session isolation` probe to assert that `listChatsSync(os.homedir(), { platforms: ["antigravity", "opencode", "cursor"] })` returns `[]` even when the parent process ancestry names Antigravity (do not only test with `ancestry: []`).
- `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts:260`: use a current timestamp (`new Date().toISOString()`) instead of `"2020-01-01T00:00:00Z"` in `closeWithRemoteChange` as defense-in-depth (does not replace `vitest.setup.ts` isolation).
- `docs/testing.md:125`: update the `vitest.setup.ts` isolation row to document Antigravity, OpenCode, and Cursor chat-store isolation alongside `CLAUDE_CONFIG_DIR` and `CODEX_HOME`.
- `docs/failures.jsonl` (key `worktrees-integration-remote-feature-tip-remotedeleted-null-under-load`): append an updated row recording the confirmed Antigravity chat-DB leakage root cause under `#1328`.

## Blast Radius

- `.bkit/core/engine/shared/chats.ts:1779-1785` (`listAntigravity`) and `.bkit/core/engine/shared/chats.test.ts:1243`: **Compatible if `listAntigravity` is NOT changed to make `ANTIGRAVITY_APP_DATA_DIR` replace `AGY_ROOTS`** (`chats.test.ts:1243` explicitly pins that `ANTIGRAVITY_APP_DATA_DIR` is additive alongside `home/.gemini/antigravity*`, whereas `opts.antigravityDir` replaces `AGY_ROOTS`). Isolating `HOME` in `vitest.setup.ts` and passing `opts.antigravityDir` in `modelsBlock` keeps `chats.test.ts:1243` intact.
- `.bkit/core/engine/commands/workflow/run-facts.test.ts:3174` (`agentContextBlock reads an agy CLI chat when ANTIGRAVITY_APP_DATA_DIR is unset`) and `:3204` (`vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR...`): **Compatible** — line 3174 explicitly calls `vi.stubEnv("HOME", home)` and stubs `ANTIGRAVITY_APP_DATA_DIR` to `""`, and line 3268 asserts `ANTIGRAVITY_APP_DATA_DIR: null`, both of which remain green when `vitest.setup.ts` keeps `ANTIGRAVITY_APP_DATA_DIR` deleted and isolates `HOME` to `xdg`.
- All Vitest unit and integration files using `vitest.setup.ts` (including `COREPACK_HOME`, `git`, `pnpm`, `gh`, and `os.homedir()` assertions): **Requires verification during remediation** — `vitest.setup.ts:95-103` already pins `COREPACK_HOME` before redirecting `XDG_CACHE_HOME`; any test that expects `os.homedir()` to match the real home or relies on `~/.gitconfig` must be verified against the full unit and integration suites (`pnpm bkit:gate:static-unit-integration`).
- `.bkit/core/engine/commands/workflow/workflows.ts:2012-2023` (`modelsBlock` call) and `.bkit/core/engine/commands/workflow/run-facts.ts:1513-1551` (`ModelsInput`): **Compatible** — adding optional `antigravityDir?: string` and `opencodeDb?: string` to `ModelsInput` is strictly additive for all existing callers.

## Suggested Tests

- In `.bkit/core/engine/commands/workflow/run-facts.test.ts` (inside `describe("vitest.setup.ts host session isolation")`): spawn Vitest with `vitest.setup.ts` and verify that `listChatsSync(os.homedir(), { platforms: ["antigravity", "opencode", "cursor"] })` returns `[]` and touches no real home chat database (failing before the fix when `~/.gemini/antigravity/conversations/` contains a `.db` file, passing after).
- In `.bkit/core/engine/commands/workflow/run-facts.test.ts` (inside `describe("modelsBlock")`): verify that `modelsBlock` forwards `antigravityDir` into `listChatsSync`, so when `antigravityDir` points at an isolated folder, a `.db` file in `home/.gemini/antigravity/conversations/` is never copied or opened.

## Verification Commands

After owner approval / landing of the out-of-scope isolation fix:

```bash
pnpm bkit:test:file .bkit/core/engine/commands/workflow/worktrees.integration.test.ts
pnpm bkit:test:file .bkit/core/engine/commands/workflow/run-facts.test.ts
pnpm bkit:test:file .bkit/core/engine/shared/chats.test.ts
pnpm bkit:test:file .bkit/core/engine/commands/workflow/workflows-close.test.ts
pnpm bkit:gate:static-unit-integration
```

## Hypotheses

### Hypothesis 1: Branch #1000 introduced a regression in worktrees.integration.test.ts, workflows.ts, or vitest.child-deadline.ts

#### Reason

`run-tests-1.md` failed on one test: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts > ship feature reconciliation wiring > keeps a newer remote feature tip while closing the landed local tip`, throwing `Error: git ls-tree -r --name-only dev -- docs/plans/202610/ did not finish within 1 ms (the running test's remaining time)` inside `closeWorkflow` -> `artifactLinks`. Checking the branch diff against `origin/dev` first rules in or out a `#1000` regression.

#### Act

Ran `git diff origin/dev..HEAD --stat -- .bkit/core/engine/commands/workflow/worktrees.integration.test.ts vitest.child-deadline.ts vitest.timeout-budget.ts vitest.setup.ts .bkit/core/engine/shared/chats.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/commands/lib.ts` and inspected the diff on `lib.ts` and `workflows.ts`.

#### Observe

```text
 .bkit/core/engine/commands/lib.ts                | 31 ------------------------
 .bkit/core/engine/commands/workflow/workflows.ts |  2 +-
 2 files changed, 1 insertion(+), 32 deletions(-)
```

In `.bkit/core/engine/commands/workflow/workflows.ts:3144`, the only change is adding `holisticAttempt` to the `start` command help string; `.bkit/core/engine/commands/lib.ts` only removes `managedRunFor`. `worktrees.integration.test.ts`, `vitest.child-deadline.ts`, `vitest.timeout-budget.ts`, `vitest.setup.ts`, `shared/chats.ts`, and `run-facts.ts` have zero diff against `origin/dev`.

#### Result

REFUTED — `#1000` made no behavioural edits to any file on the failing execution path.

### Hypothesis 2: The 361.94 s timeout was caused solely by transient machine load or a hang in the test's git-body.sh PATH shim

#### Reason

Prior failure ledger entries (`docs/failures.jsonl` keys `worktrees-integration-remote-feature-tip-remotedeleted-null-under-load` and `shared-checkout-worktrees-integration-git-etimedout-under-load`) and `docs/knowledge.jsonl` (`local-pnpm-test-full-parallelism-integration-timeouts-flake`) attribute `worktrees.integration.test.ts` `spawnSync git ETIMEDOUT` timeouts to heavy machine load, and `closeWithRemoteChange` also installs a `PATH` shim (`git-body.sh`) on its `"after-proof"` and `"recreated"` calls.

#### Act

1. Checked `status.jsonl`: both `build-run-tests` attempt-1 runs (`run: 1` at `08:10:47Z` and `run: 2` at `09:22:44Z`) failed on the exact same single test (`keeps a newer remote feature tip while closing the landed local tip`), while the adjacent test in the same describe block (`reconciles cloud and laptop feature commits through the command boundary`) finished in `3535ms` and the following 115 tests in `worktrees.integration.test.ts` averaged ~2.8 s each.
2. Ran the single test in isolation (`pnpm exec vitest run .bkit/core/engine/commands/workflow/worktrees.integration.test.ts -t "keeps a newer remote feature tip"`) and inspected its `os.tmpdir()` `bkit-wt-*` fixture timestamps and `bkit-chats-db-*` temp dirs while it ran.

#### Observe

```text
   ❯ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 3535ms
     × keeps a newer remote feature tip while closing the landed local tip 361941ms
```

During the isolated single-test run (started `19:25:34`, still running at `Duration 201.26s` when cancelled):
- `bkit-wt-BNKlPC` (call 1, `"before"`, which does NOT install `git-body.sh`) was created at `09:25:36.554Z` and took ~85 s before `bkit-wt-pYRHSb` (`09:27:01.164Z`) and `bkit-wt-95biz4` (`09:27:32.504Z`), whose outbox still held only `[ '.worktree-owned' ]` (not yet past `closeWorkflow` -> `artifactLinks`).
- Live temp inspection during the run observed:
```text
bkit-chats-db-*: [ 'bkit-chats-db-hsecWS' ]
bkit-chats-db-yRQgS9 [ { f: 'c0997f05-d641-4631-9235-4e4b41b50a2f.db', mb: '64.0' } ]
```

#### Result

REFUTED — Neither `git-body.sh` (unused in call 1 `"before"`) nor ordinary git-subprocess load explains 85+ s per call; the test was actively copying multi-tens-of-MB real Antigravity SQLite databases (`bkit-chats-db-*`) during `closeWorkflow`.

### Hypothesis 3: Running Vitest inside Antigravity leaks the developer's real ~/.gemini/antigravity/conversations/*.db store into closeWorkflow -> modelsBlock, copying 3,428 SQLite DBs (11.9 GB) three times and exhausting the 360 s test deadline

#### Reason

`vitest.setup.ts:79-89,119-125` (from `1e230a9be`) isolates `CLAUDE_CONFIG_DIR` and `CODEX_HOME` but deletes `ANTIGRAVITY_APP_DATA_DIR` and leaves `os.homedir()` pointing at the real home directory. Meanwhile `hostChat(process.env)` (`run-facts.ts:831-860`) falls back to `readAncestry()`, which detects `antigravity` from the live parent process. If `closeWorkflow` passes `chat: { platform: "antigravity" }`, `home: os.homedir()`, `startMs: Date.parse("2020-01-01T00:00:00Z")`, and a non-empty `resolveRepoSlug` from the fixture's bare `origin.git` path into `modelsBlock`, then `modelsBlock` (`run-facts.ts:1545-1551`) bypasses `COPYLESS_HOSTS` and calls `listChatsSync(os.homedir(), { platforms: ["antigravity"], run })`, which copies and opens every `.db` in `~/.gemini/antigravity/conversations/` modified since 2020-01-01 (`canLink`, `shared/chats.ts:1847-1852`) three times in one test.

#### Act

1. Probed `hostChat(strippedEnv)` and `parseRemoteUrlToSlug("/var/folders/td/x/T/bkit-wt-abc/origin.git")` directly via `node --input-type=module` against `./dist/commands/workflow/run-facts.js` and `./dist/ledgers/telemetry.js`.
2. Counted `.db` files and total size under `~/.gemini/antigravity/conversations/`.
3. Re-ran the exact failing test on the same loaded machine (`load averages: 30.04 25.35 34.06`) with `HOME` pointed at an empty scratch folder (`HOME="$PWD/tmp/diag-empty-home" ./node_modules/.bin/vitest run .bkit/core/engine/commands/workflow/worktrees.integration.test.ts -t "keeps a newer remote feature tip"`), removing `tmp/diag-empty-home` immediately after.

#### Observe

```text
hostChat(stripped env): { platform: 'antigravity' }
parseRemoteUrlToSlug(fixture): bkit-wt-abc/origin
os.homedir(): /Users/christian
```

```text
antigravity { dbCount: 3428, totalDBsMB: '11913.9' }
```

Controlled isolated-HOME rerun (same worktree, same commit, same loaded machine):
```text
 Test Files  1 passed (1)
      Tests  1 passed | 116 skipped (117)
   Start at  19:30:16
   Duration  26.37s (tests 92%, import 4%, transform 3%, setup 1%)
```

#### Result

CONFIRMED — Under Antigravity, `hostChat` detects `{ platform: "antigravity" }` via process ancestry, `modelsBlock` calls `listAntigravity` against real `~/.gemini/antigravity/conversations/` (3,428 DBs / 11,913.9 MB) across all three `2020-01-01` close calls, burning the 360 s test budget so the next `git ls-tree` receives `1 ms` from `vitest.child-deadline.ts` and throws `ETIMEDOUT`; isolating `HOME` eliminates the DB scan and the test passes in 26.37 s.
