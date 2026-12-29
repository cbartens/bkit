## Session Prompt — this run's, newer than everything below

/bkit-plan #1369 1369-step-15-automatic publish=false

## Issue description — oldest

### Problem

Rewritten or unproved planned tests currently pause builds for a manual owner `TEST EXCEPTION`, even when replaying the current test against the task's pre-fix code proves it catches the intended defect.

### Outcome

Ship **Suggested Plan P-1** (`WS-1`..`WS-4`) from `docs/plans/202612/1333-manager-accept-test-design.md`: automatic Step 15 pre-fix replay (`bkit tests replay`), the shared detached-worktree runner (`tests-base.ts`), the cycle-free `test-identity.ts` leaf, Step 7 structured red-failure capture, engine-only `test-replay-receipt` and `test-proof` status rows with `MARK_ROWS` timing attribution, the dedicated single-pass `@bkit-build-test-proof` reviewer (41st prompt across all five hosts), automatic `red-replayed` clearance across standalone, managed, and headless runs with zero `TEST EXCEPTION`, side-by-side proof tables in `build-summary.md`, and `outcome.build.testProof` / `[bkit-tests]` observability — with zero changes to Group 4 owner-only decision authority.

### Success criteria

1. At Step 15 of every build (managed, standalone, and headless), each `unproven` planned test is automatically replayed against the original task's isolated `groupStartSha` and candidate; when the mechanical floor passes and `@bkit-build-test-proof` confirms the replay failure exercised the task's `fails on` behaviour, the engine records `red-replayed` with a side-by-side evidence row without rewriting the original red row.
2. Unsafe or impossible replays (missing test file, `bkit:test:file` undeclared, no safe `groupStartSha`, shared local stack for non-unit tiers, or timeout/lock refusal) skip cleanly with no opt-out flag and leave the test `unproven`.
3. `red-replayed` rows invalidate automatically on post-replay edits to the proven test and `/bkit-ship` reads verified `red-replayed` rows without re-asking the owner.

### References

- **Parent design:** `docs/plans/202612/1333-manager-accept-test-design.md`
- **Workstreams:** WS-1, WS-2, WS-3, WS-4 (`P-1`)
- Parent feature: [#1333 — Let the manager accept test exceptions it can prove](https://github.com/cbartens/bkit/issues/1333)
- Owner decisions: Q182 A (`#1333#issuecomment-8107987114`), constraints (`#1333#issuecomment-8108195567`), Q189 A & Q190 A (`#1333#issuecomment-8109700373`), `docs/decisions.jsonl` key `1333-design-open-q3-approved`.

## Design — docs/plans/202612/1333-manager-accept-test-design.md — last committed 2026-12-27T02:33:51.000Z

<!-- bkit:anchor
baseSha: 856b71ea695ea3024a32a059f336504ccd2a4748
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Design: Let the Manager Accept Test Exceptions It Can Prove

## Related Issues

Automated prior-incident search was unavailable (`related-issues.md` reported `Search unavailable.`). The issues directly linked to this design are:

- [#1333 — Let the manager accept test exceptions it can prove](https://github.com/cbartens/bkit/issues/1333) (open) — this feature
- [#1331 — Feature: Raise weekly issue throughput of managed runs](https://github.com/cbartens/bkit/issues/1331) (open) — parent throughput effort
- [#1300 — A manager's answer can only be recorded as headless or owner](https://github.com/cbartens/bkit/issues/1300) (closed) — prerequisite that landed `by: manager` and per-option `whoMayAnswer`
- [#260 — Create and refine the bkit-manage prompt](https://github.com/cbartens/bkit/issues/260) (open) — source of the owner requirement ([comment 7896410825](https://github.com/cbartens/bkit/issues/260#issuecomment-7896410825))
- [#1341 — Feature: Reduce interruptions in managed runs across hosts](https://github.com/cbartens/bkit/issues/1341) (open) — ranks test-exception waits as cause 4 of managed-run idle time
- [#1347 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/1347) (open) — automated managed-run workflow and acceptance criteria
- [#1211 — Unattended runs wait on open questions instead of failing](https://github.com/cbartens/bkit/issues/1211) (closed) — unattended wait and pause handling

## Acceptance Scenario

### Narrative

When a build finishes with a planned test that was rewritten or could not be proved failing in history, the build automatically replays the current test against the task's isolated pre-fix code and asks an independent reviewer to verify the captured failure so genuinely proven tests clear without interrupting anyone. When replay cannot run safely or does not prove the test, a managed run's manager can still close a history-only gap if the same independent reviewer confirms that the original failure proved the same behaviour and the replacement test's assertions are at least as strong. Only true waivers, weakened coverage, setup-only failures, or unproven tests stop for the owner.

### Success Criteria

1. At Step 15 of every build (managed, standalone, and headless), each `unproven` planned test is automatically replayed against the original task's isolated pre-fix commit (`groupStartSha`) and the candidate; when the engine's mechanical floor passes and the shared independent reviewer confirms the captured failure exercised the task's `fails on` behaviour, the engine records `red-replayed` with a side-by-side evidence row and clears the test without rewriting the original red row.
2. When a test remains `unproven` after Step 15, a managed run closes a history-only equivalence gap as `by: manager` only when the engine verifies an independent reviewer verdict confirming the original failure exercised the same behaviour, the replacement assertions are at least as strong, and the current test passes; standalone runs keep the owner pause as today.
3. The engine refuses any `red-replayed` record or `by: manager` test-exception closure that lacks matching engine-verified evidence for the current test block hash (or whole-file hashes when no block hash exists); attended `UNPROVEN` pauses never auto-apply as `Accept (assumed)` via `--by=worker` even when `build.verify.ask` is `false`, and true waivers, weakened assertions, setup-only failures, and unwritten tests stay owner-only (`TEST EXCEPTION`) in every run.
4. `/bkit-ship` reads verified `red-replayed` and engine-verified `by: manager` records and never asks the owner again for evidence already verified.
5. In a build with a mixed batch of exceptions (some provable, some not), provable items close automatically or via engine-verified `by: manager`, and only the remaining unprovable or waiver items pause for the owner while independent work continues.

### Key Edge Cases

- **Unrelated original or replay failure (for example, a missing database column):** The original failure proves nothing about the intended behaviour, and a replay failure caused by an unrelated setup or runtime crash is rejected by the reviewer; only a replay failing on the task's intended `fails on` behaviour clears as `red-replayed`.
- **Unsafe or impossible replay:** When the test file is missing, `bkit:test:file` is undeclared, `worktreeInstall` is off or install fails, no safe ancestor `groupStartSha` exists, an actual shared local stack (unnamed stack lock, not `--lock tests`) makes isolation unsafe, a replay install or test file times out or hits lock refusal / wait-budget limits, or the candidate test imports a post-fix helper (`red-not-loaded`), replay skips cleanly with no opt-out flag and leaves the test `unproven` for Path 1 or owner review.
- **Later takeover task:** A test taken over from an earlier task replays against the originating task's `groupStartSha` (tracing takeover chains back to the original task's pre-renumbering `build-group-start` row), not against `dev` or the takeover group's start.
- **Weakened or dropped assertion:** A replacement test that drops or loosens an assertion is rejected by the reviewer and remains owner-only (`TEST EXCEPTION`).
- **Mixed batch and concurrent runs:** One audit containing both provable and unprovable exceptions settles the provable ones and surfaces only the unprovable ones to the owner (never auto-stamped by `--by=worker` under `build.verify.ask: false`); parallel builds contending on the machine-wide `tests` lock resume incrementally across bounded `EXIT.AGENT_WAIT` retries without repeating completed checkouts.
- **Post-replay edits or fresh cloud clones:** Editing a proven test after replay or review invalidates its `candidateBlock` hash (or whole-file `candidateBlob`/`candidateFileSha256` hash when `candidateBlock` is null) so the engine refuses stale verdicts, while editing a sibling test in the same file leaves untouched block-hashed proofs intact; committed proof records embed secret-scrubbed bounded failure snapshots and diffs so `/bkit-ship` never depends on unpushed loose git blobs.

### Process Sketch

- WHEN Step 15 finds `unproven` planned tests → THEN the engine groups eligible tests by original task `groupStartSha`, runs bounded isolated pre-fix replays and live candidate checks, seals one evidence packet, and invokes the shared independent reviewer once (clean builds with no `unproven` tests spend zero tokens and create zero worktrees).
- WHEN a test loads and fails on `groupStartSha`, passes on the candidate, and the reviewer confirms the failure exercised the task's `fails on` behaviour → THEN the engine appends a `red-replayed` evidence row (preserving the original red row untouched) and clears the test in every run with no `TEST EXCEPTION`.
- WHEN replay skips safely or does not prove the test → THEN the test stays `unproven` and is evaluated for Path 1 history equivalence in the same reviewer pass.
- WHEN the reviewer confirms original-red equivalence and non-weakened assertions on a passing candidate → THEN in an active managed run the attended `UNPROVEN` pause skips `--by=worker` (even under `build.verify.ask: false`) and the manager closes that item with engine-verified `by: manager` (`assumed: false`, no `TEST EXCEPTION`); in standalone runs the item pauses for the owner.
- WHEN an item is a waiver, weakened assertion, setup-only failure, unwritten test, or lacks matching live hashes → THEN the engine refuses `red-replayed`, attended `--by=worker`, and `--by=manager`, keeping the item owner-only (`TEST EXCEPTION`).
- WHEN `/bkit-ship` checks pending decisions → THEN verified `red-replayed` and engine-verified `by: manager` items do not re-ask the owner, while unconfirmed assumptions and waivers still prompt as today.

## Out of Scope

- **Other Group 4 owner-only ask points:** Plan review (`ask:build.plan`), harmful checks, unsettled `HIGH`/`CRITICAL` findings, sensitive files, and production merges stay owner-only as today; this design changes authority only for engine-verified planned-test proofs.
- **Recording owner waits accurately:** Measuring and attributing owner wait durations is tracked separately under [#1331 — Feature: Raise weekly issue throughput of managed runs](https://github.com/cbartens/bkit/issues/1331).
- **`/bkit-debug` test-exception plumbing:** `/bkit-debug` has no `TEST FIRST`, `UNPROVEN`, or `TEST EXCEPTION` workflow pause (verified in `.bkit/core/.bkit/workflows.md` § `/bkit-debug` and § Managed-run ask-point authority). Sharing the detached-worktree runner in `tests-base.ts` keeps replay reusable for future `/bkit-debug` work (decision `927-prove-at-parent-shared-in-tests-base`) without adding speculative debug plumbing now.
- **Retiring plan-file `TEST EXCEPTION` lines or creating a separate `test-proofs.jsonl` ledger:** Owner-settled Q3 A keeps proof evidence rows in `status.jsonl` and retains owner-only `TEST EXCEPTION` lines in the plan for actual waivers.
- **Standalone opt-out config flags or AST-level test slicing:** Owner Q182 A constraint 2 explicitly excludes an opt-out flag; overlaying whole candidate test files and failing closed on `red-not-loaded` avoids brittle language-specific AST parsing (`Stack-agnostic`, `No speculative scope`).
- **Managed-run `active` marker liveness overhaul:** Marker cleanup remains the manager's responsibility per settled decision `1300-manager-answers-honoured-only-in-bound-runs`.

## Reuse & Prior Art

Searched `docs/capabilities.md` (which tracks provider egress, managed-version markers, and tracker substitution; no test-proof owner exists yet), `.bkit/core/engine/commands/workflow/`, `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/shared/settings.ts`, and `docs/decisions.jsonl`.

<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| Isolated detached-worktree test execution | `.bkit/core/engine/commands/workflow/tests-base.ts` (`worktree add --detach`, `copyListed`, `install(..., { preferOffline: true })`, `withCleanup`), `.bkit/core/engine/commands/land.ts` (`dropLandTree`, which already runs `worktree unlock`, `worktree remove --force --force`, `worktree prune`, and `fs.rmSync`), and `junit.ts` (`runTestFile`, `parseJunit`, `appendTestSpan`) | `EXTEND` | Extract the detached-worktree checkout, safe copy with optional build-output filtering, bounded-timeout offline install, bounded-timeout lock-aware `runTestFile`, and `dropLandTree` cleanup lifecycle into a shared leaf helper (`proveAtParent` shape) in `tests-base.ts`, matching decision `927-prove-at-parent-shared-in-tests-base` without duplicating `worktree prune`. |
| Original red-time failure capture, test identity, plan tiers, and secret scrubbing | `.bkit/core/engine/commands/workflow/tests.ts` (`RedState`, `RedTest`, `RED_PROVEN`, `redEntries`, `lockBaselines`, `testBlock`, `blockHash`, `lineDiff`, `baselineDiff`, `redKey`), `scrub-secrets.ts` (`scrubSecrets`), `open-decision.ts` (`resolveGroupStartSha`), and `plan-blocks.ts` (`derivedTestMatrix`, `testTier`) | `EXTEND` | Add optional bounded `failureMessage` and `failureDetail` (scrubbed via `scrubSecrets`) to `RedTest` at Step 7 (`tests red`), add `"red-replayed"` to `RedState` and `RED_PROVEN`, update `lockBaselines()` (`newestBlob` included) to fold verified `red-replayed` rows, trace `RedTest.from` chains to the originating task's pre-renumbering `build-group-start` row, extend `plan-blocks.ts` (`derivedTestMatrix` tier column + `e2e` in `testTier`), and extract `testBlock`/`blockHash`/`lineDiff`/`baselineDiff`/`redKey` (distinct from `test-blocks.ts` `testSource`) into a cycle-free leaf helper (`test-identity.ts`). |
| Step 15 proof-packet orchestration, replay batching, and verdict commitment | None in `.bkit/core/engine/commands/workflow/` (`tests.ts` is already 4,670 lines; `bkit tests prove` is reserved by decision `927-debug-tests-prove-engine-check-for-already-fixed`) | `NEW` | Add `.bkit/core/engine/commands/workflow/test-proof.ts` wired as `bkit tests replay` (`prepare` and `--apply`, registered in `conventions.test.ts` `HELPER_SOURCES`) so replay batching, live candidate verification (`runTestFile` + `judgeGreen`), content-addressed packet sealing, and live-hash commitment stay modular outside `tests.ts` and avoid colliding with `bkit tests prove`. |
| Shared independent semantic reviewer for replay intent and history equivalence | `.bkit/core/prompts/bkit-build-plan-verify.md` (reviewed and rejected as an extension target) | `NEW` | Add a dedicated `Stub-replace reviewer` `xhigh` prompt `.bkit/core/prompts/bkit-build-test-proof.md` (`maxTurns: 100`, `Write` + `Edit` for `PENDING`-stub checkpointing, no `Bash`, plus its `.bkit/core/.bkit/prompts.md` catalog row and 5-host mirrors). Extending `bkit-build-plan-verify.md` would tax every Step 8 and Step 10 verify run with extra tokens, keep `Bash` open, and mix two incompatible output schemas. |
| Append-only tamper-resistant engine status rows and step-duration folding | `.bkit/core/engine/ledgers/status.ts` (`ENGINE_ROW_TYPES`) and `.bkit/core/engine/commands/workflow/time-split.ts` (`MARK_ROWS`) | `EXTEND` | Register `test-replay-receipt` and `test-proof` in `ENGINE_ROW_TYPES` so `bkit status row` refuses hand-written rows, and add both to `MARK_ROWS` in `time-split.ts` so `run-facts.ts` and `scripts/harvest/bkit-harvest.mjs` never drop Step 15 replay and reviewer time from `steps.byStep` and `steps.total`. |
| Per-item managed-run authority, attended worker guard, and `/bkit-ship` pending filter | `.bkit/core/engine/shared/settings.ts` (`OWNER_ONLY_QUESTIONS`), `open-decision.ts` (`whoMayAnswer`, `itemProblem`), `decisions.ts` (`whoMayAnswerParts`, `decisions apply --by=worker`, `decisions apply --by=manager`, `decisions pending`), `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority, and `ask-point-authority.test.ts` | `EXTEND` | Keep `workflow:build.test-exception` in Group 4 for waivers and unverified items, prevent `decisions apply --by=worker` from auto-applying attended `UNPROVEN` pauses under `build.verify.ask: false`, validate canonical `UNPROVEN` titles, add conditional Group 2 `workflow:build.test-proof-equivalent` verified purely in `whoMayAnswer()` via `candidateFileSha256` and leaf `blockHash`, and write `assumed: false` + `verified: true` + `proofRef` on engine-verified manager closures so `decisions pending` in `/bkit-ship` skips them automatically. |
| Build workflow orchestration, observability counters, summary rendering, and shared clauses | `.bkit/core/workflows/bkit-build.md` (Step 15 and Decision Pause), `.bkit/core/engine/commands/workflow/summary.ts`, `run-facts.ts`, `telemetry.ts`, `docs/observability.md`, and `.bkit/instructions.md` | `EXTEND` | Wire Step 15's conditional replay + reviewer pass + `steps finish --step=build-test-proof` artifact commit before opening an `UNPROVEN` Decision Pause, route attended `UNPROVEN` pauses past `--by=worker`, skip `TEST EXCEPTION` for engine-verified `by: manager` closures, emit canonical `[bkit-tests]`/`[bkit-decisions]` logs, `.bkit/friction.jsonl` errors, and `outcome.build.testProof` counters, and render side-by-side proof summaries. |

## Architecture

The design adds a content-addressed **Evidence Harvest → Independent Review → Engine-Verified Commit** pipeline at Build Step 15 while keeping `bkit tests green` read-only and preserving the strict Group 4 owner boundary for actual waivers. Clean builds (empty `unproven`) bypass the entire subsystem with zero worktrees and zero reviewer tokens.

```mermaid
flowchart TD
    G1["Step 15: bkit tests green (read-only)"] -->|"unproven empty"| SUM["Unsettled check & Summary"]
    G1 -->|"unproven non-empty"| REP["bkit tests replay (test-proof.ts)"]
    REP -->|"shared bounded-timeout runner"| TB["tests-base.ts + junit.ts + land.ts"]
    TB -->|"pre-fix JUnit + live candidate green"| REP
    REP -->|"test-replay-receipt + fenced Evidence Packet"| PKT["build-unproven-evidence-RUN.md"]
    PKT -->|"one turn, Stub-replace xhigh (maxTurns 100)"| REV["@bkit-build-test-proof"]
    REV -->|"writes/edits verdict artifact"| VER["build-test-proof-RUN.md"]
    VER -->|"bkit tests replay --apply (fail-closed per test)"| APP["test-proof.ts (re-checks receipt + live block/file hash)"]
    APP -->|"repairable/interrupted (at most 1 retry)"| REV
    APP -->|"REPLAY_PROVEN + floor OK"| RR["Append test-proof (outcome: red-replayed)"]
    APP -->|"HISTORY_EQUIVALENT + red & green OK"| HE["Append test-proof (outcome: history-equivalent)"]
    APP -->|"OWNER_REQUIRED / hash drift / floor fail"| OW["Fail closed (stays unproven)"]
    RR --> FIN["steps finish --step=build-test-proof (commits both artifacts)"]
    HE --> FIN
    OW --> FIN
    FIN --> G2["Re-run bkit tests green"]
    G2 -->|"unproven empty"| SUM
    G2 -->|"unproven remaining"| DP["Decision Pause: Question: UNPROVEN (attended skips --by=worker)"]
    DP -->|"managed run + live history-equivalent row"| MGR["decisions apply --by=manager (verified: true, assumed: false)"]
    DP -->|"standalone OR no verified row (waiver/weakened/setup)"| OWN["Owner-only: workflow:build.test-exception (TEST EXCEPTION)"]
    MGR -->|"skipped by decisions pending"| SHIP["/bkit-ship (no re-ask)"]
    OWN -->|"owner commit + TEST EXCEPTION"| SHIP
```

### Components and Boundaries

- **Shared isolated-worktree runner (`.bkit/core/engine/commands/workflow/tests-base.ts` — `EXTEND`):** Extracts the existing detached-worktree helper (`proveAtParent` shape per ADR `927-prove-at-parent-shared-in-tests-base`: `git worktree add --detach`, safe `copyListed` with optional build-output copy filter, `bkit:test:file` declaration check, `install(..., { preferOffline: true })` with explicit timeout, `runTestFile` under the machine tests lock and load budget with explicit timeout and process-group kill, `tests-replay` / `tests-base` test-span recording including `load-high` visibility, and `withCleanup(() => dropLandTree)` from `land.ts` without duplicating `worktree prune`) as a leaf helper importing only `junit.ts`, `worktrees.ts`, `land.ts`, and `shared/`. Supports overlaying specified candidate test files onto the detached tree without mutating the active checkout, and sweeps dead-PID `bkit-replay-*` temp directories created by this repo before starting a new checkout.
- **Cycle-free test-identity leaf (`.bkit/core/engine/commands/workflow/test-identity.ts` — `NEW` leaf extracted from `tests.ts`, registered in `conventions.test.ts` `HELPER_SOURCES`):** Exports `testBlock`, `blockHash`, `lineDiff`, `baselineDiff`, and `redKey` (preserving `tests.ts` semantics, distinct from `test-blocks.ts` `testSource`) so `open-decision.ts`, `test-proof.ts`, and `tests.ts` share identical test-block extraction and hashing with zero circular imports.
- **Plan test-tier parser (`.bkit/core/engine/commands/workflow/plan-blocks.ts` — `EXTEND`):** Parses the tier column in `derivedTestMatrix()` and extends `testTier()` to classify `e2e` alongside `integration` and `live` so shared-stack safe-skip rules can identify every non-unit tier accurately.
- **Test-proof engine module (`.bkit/core/engine/commands/workflow/test-proof.ts`, wired in `tests.ts` as `bkit tests replay` — `NEW`, registered in `conventions.test.ts` `HELPER_SOURCES`, traced to `Reuse & Prior Art`):** Owns three deterministic responsibilities:
  1. Resolving each unproven test's originating task and pre-renumbering `groupStartSha` (walking `RedTest.from` takeover chains back to `originTask`, reading the recorded `group` on `originTask`'s `build-tests-red` row, matching the immediately preceding `build-group-start` row in `status.jsonl`, verifying ancestry with `git merge-base --is-ancestor`, and safe-skipping to `no-safe-base` if ambiguous or absent).
  2. Grouping eligible tests by unique `groupStartSha`, applying stack-agnostic safe-skip rules (detecting actual unnamed local-stack lock usage rather than bare `bkit-machine-lock.sh` presence), verifying `candidatePassed` directly on the live candidate checkout via `runTestFile` + `judgeGreen` bound to live hashes, executing bounded-timeout batched isolated replays via `tests-base.ts`, enforcing the mechanical floor (`judgeRed` state `=== "red"` on pre-fix and `judgeGreen === null` on candidate), scrubbing all captured snapshots via `scrubSecrets` (`scrub-secrets.ts`), persisting incremental `test-replay-receipt` rows to `status.jsonl`, and emitting one fenced, content-addressed evidence packet (`docs/plans/{YYYYMM}/logs/{FID}/build-unproven-evidence-{RUN}.md`).
  3. Verifying reviewer verdicts in `bkit tests replay --apply`: checking schema, `evidenceHash`, matching engine receipt, and live on-disk hashes (`candidateBlock` when non-null, else `candidateBlob` + `candidateFileSha256`) before appending immutable `test-proof` rows (`red-replayed` or `history-equivalent`), failing closed per test with exit `0`, structured `{ applied, rejected, repairable }` JSON, `[bkit-tests]` stderr diagnostics, and best-effort `.bkit/friction.jsonl` rows on schema errors.
- **Independent test-proof reviewer (`.bkit/core/prompts/bkit-build-test-proof.md` — `NEW`, traced to `Reuse & Prior Art`):** Single-purpose `Stub-replace reviewer` (`tools: [Read, Grep, Glob, mcp__serena__*, Write, Edit]` — no `Bash`, writing only `build-test-proof-{RUN}.md` via `PENDING`-stub checkpointing per `.bkit/core/.bkit/prompts.md:108`), `xhigh` effort (`claude-opus-5-5` / host equivalents in `.bkit/core/.bkit/prompts.md`), Tier M `maxTurns: 100` (`.bkit/core/.bkit/prompts.md:150`). Evaluates all unproven tests for the run in one pass — judging Path 2 replay intent (did the captured pre-fix failure exercise the task's `fails on` behaviour rather than a setup/runtime crash?) and Path 1 history equivalence (did the original recorded failure exercise the same behaviour and are the replacement assertions at least as strong?). Never runs commands, never edits source, and cannot override a failed mechanical floor.
- **Red-state & audit core (`.bkit/core/engine/commands/workflow/tests.ts` — `EXTEND`):** Captures bounded JUnit `failureMessage` and `failureDetail` (scrubbed via `scrubSecrets`) on `RedTest` at Step 7 (`tests red`), adds `"red-replayed"` to `RedState` and `RED_PROVEN`, teaches `redEntries()` and `lockBaselines()` to fold verified `red-replayed` rows (updating `newestBlob` alongside `build-tests-red` rows so `block === null` `red-replayed` baselines are never overwritten back to `drifted`) without modifying earlier `build-tests-red` rows, and lets `tests green` clear `red-replayed` tests in every run while leaving `history-equivalent` tests in `unproven` for the post-replay authority check.
- **Per-item authority & decision engine (`settings.ts`, `open-decision.ts`, `decisions.ts` — `EXTEND`):** Keeps `workflow:build.test-exception` as Group 4 (`owner` only) in `OWNER_ONLY_QUESTIONS` and `.bkit/core/.bkit/workflows.md`, keeps `workflow:build.test-proof-equivalent` in a separate engine constant (or extends `askKey` in `ask-point-authority.test.ts` to preserve `workflow:` prefixes without prepending `ask:`), prevents `decisions apply --by=worker` from auto-applying attended (`!headlessRun(ctx.cwd)`) `OWNER_ONLY_QUESTIONS` items (including `UNPROVEN`) by returning `EXIT_HARD_BLOCKERS` (4) even under `build.verify.ask: false`, enforces canonical `UNPROVEN` titles (`Task {N} — {test} :: {testName}`) in `itemProblem()` / `decisions check`, and performs pure live-file checks in `whoMayAnswer(read: ReadText, ...)` via `ReadText` + `node:crypto` `sha256` (`candidateFileSha256`) and leaf `testBlock`/`blockHash` (`candidateBlock` when non-null, else `candidateFileSha256`, failing closed if unreadable). An `UNPROVEN` item qualifies for conditional Group 2 (`workflow:build.test-proof-equivalent`) only when an active managed run holds a live-verified `test-proof` row (`outcome: "history-equivalent"`). Otherwise it fails closed to Group 4 `workflow:build.test-exception` (`EXIT_OWNER_ONLY`) with exact refusal cause and next action. Verified manager closures record `by: "manager"`, `verified: true`, `assumed: false`, and `proofRef`, so `bkit decisions pending` in `/bkit-ship` skips them without loosening confirmation of ordinary `Accept (assumed)` items.
- **Workflow, telemetry, summary & parity surface (`bkit-build.md`, `summary.ts`, `time-split.ts`, `run-facts.ts`, `telemetry.ts`, `scripts/harvest/bkit-harvest.mjs`, `docs/observability.md`, `docs/data-schema.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/prompts.md`, `ask-point-authority.test.ts`, `render/models.test.ts`, `conventions.test.ts`, `scripts/gate/bkit-text-ceiling.json` — `EXTEND`):** Wires Step 15 replay + review + `steps finish --step=build-test-proof` commit before Decision Pause, routes attended `UNPROVEN` pauses directly to step 4 past `--by=worker`, skips `TEST EXCEPTION` for engine-verified `by: manager` closures, adds `test-replay-receipt` and `test-proof` to `MARK_ROWS`, emits `outcome.build.testProof` stats counters and canonical `[bkit-tests]`/`[bkit-decisions]` logs, renders side-by-side proof summaries, narrows `ask-point-authority.test.ts`'s `GROUP4_DELEGATION_RE` waiver matcher to allow `Accept (verified)` while guarding `TEST EXCEPTION`, updates hardcoded prompt counts (`40` → `41` across `.bkit/core/.bkit/prompts.md` and `render/models.test.ts:75-92`) and `conventions.test.ts` `HELPER_SOURCES`, and accounts for zero headroom in `scripts/gate/bkit-text-ceiling.json` (owner-approved ceiling raise per `docs/security.md` § Word ceiling update or offsetting prose trims).

### Security & Trust Boundaries

- **Untrusted content fencing (`docs/security.md` § Untrusted Content & Prompt Injection):** JUnit `message`, JUnit `detail`, and unified test diffs in `build-unproven-evidence-{RUN}.md` are wrapped once between `===== BEGIN UNTRUSTED =====` and `===== END UNTRUSTED =====` with the trust instruction above the fence, and the packet path is named as untrusted data on `@bkit-build-test-proof`'s `Context:` line.
- **Cross-host engine-enforced floor (`Checks over instructions`):** Only the engine can write `test-replay-receipt` and `test-proof` rows (`ENGINE_ROW_TYPES`). Because Cursor and Codex ignore prompt `tools:` restrictions (`.bkit/core/.bkit/prompts.md:90`) while Claude, OpenCode, and Antigravity enforce tool allowlists, `ENGINE_ROW_TYPES`, the deterministic mechanical floor, and live hash re-checks (`candidateBlock` / `candidateBlob` / `candidateFileSha256`) are the cross-host enforcement boundary. Neither the reviewer nor an orchestrator can promote a `red-not-loaded`, `missing`, `no-report`, `lint`, or `vacuous` run to `red-replayed`, nor forge a `history-equivalent` closure when live hashes have drifted.
- **Subprocess safety (`docs/security.md` § Shell Injection):** All git and test runner invocations use `execFileSync` / `spawnSync` argv arrays with explicit timeouts and validate repo-relative test paths with `safeRelative` before writing overlays into detached worktrees.

## Data Model

All durable proof records live in the run's existing append-only `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (per settled Q3 A and `One home per fact`). Original `build-tests-red` rows are never rewritten. Both new row types (`test-replay-receipt` and `test-proof`) are registered in `ENGINE_ROW_TYPES` (`status.ts`) and in `MARK_ROWS` (`time-split.ts`, consumed by `run-facts.ts` and `scripts/harvest/bkit-harvest.mjs`, with `.bkit/core/.bkit/jsonl.md` updated and coverage added in `time-split.test.ts` and `bkit-harvest.test.mjs`) so Step 15 replay and reviewer time never drops out of `steps.byStep` or `steps.total`. All failure text and diffs persisted into status rows are scrubbed with `scrubSecrets` (`.bkit/core/engine/commands/workflow/scrub-secrets.ts`) and bounded (500 chars for `failureMessage`, 2,000 chars for `failureDetail`, 4,000 chars for `testDiff` — matching the bounded-evidence convention of `finding-check` in `docs/data-schema.md`), so `/bkit-ship` and fresh cloud clones never depend on unpushed loose git blobs (`git hash-object -w`).

### 1. Extended `RedTest` and `RedState` (`.bkit/core/engine/commands/workflow/tests.ts`)

- `RedState` adds `"red-replayed"`, and `RED_PROVEN` includes `"red-replayed"`.
- `RedTest` gains two optional, backward-compatible fields populated by `bkit tests red` when JUnit reports a failure or error:
  - `failureMessage?: string` (bounded JUnit failure/error message scrubbed via `scrubSecrets`)
  - `failureDetail?: string` (bounded JUnit failure/error stack/detail scrubbed via `scrubSecrets`)
- Legacy `build-tests-red` rows without those fields remain valid; `test-proof.ts` falls back to reading the corresponding committed `build-tests-red-{G}-{A}.md` log when absent and logs a `[bkit-tests]` warning if the legacy red log is missing or unreadable.

### 2. Engine-Only `test-replay-receipt` Row (`status.jsonl`, `ENGINE_ROW_TYPES` & `MARK_ROWS`)

Appended incrementally by `bkit tests replay` as each `groupStartSha` checkout completes (making `EXIT.AGENT_WAIT` retries idempotent and resumable).

<!-- prettier-ignore -->
| Field | Type | Purpose |
| --- | --- | --- |
| `type` | `"test-replay-receipt"` | Engine-only moment row type (`status row` refuses it; included in `MARK_ROWS`). |
| `workflow`, `at`, `run` | `string`, ISO timestamp, `number` | Standard status envelope scoped to the active build run. |
| `evidenceHash` | `string` (SHA-256 hex) | Content hash over `(task, test, testName, candidateBlob, candidateFileSha256, candidateBlock, preFixSha, originalRedState, originalFailure, testDiff, replayOutcome, candidatePassed)`. |
| `task`, `originTask` | `number`, `number` | Plan task number and originating task number (equal unless taken over via `from`). |
| `test`, `testName` | `string`, `string` | Normalized repo-relative test file path and exact planned test name. |
| `candidateBlob`, `candidateFileSha256`, `candidateBlock` | `string`, `string`, `string \| null` | Working-tree git file blob SHA, pure UTF-8 SHA-256 file hash (for pure `ReadText` checks in `whoMayAnswer()`), and per-test block hash (`test-identity.ts` `blockHash`) at replay time. |
| `originalRed` | `{ state: RedState \| "missing", blob: string \| null, block: string \| null, failureMessage?: string, failureDetail?: string }` | Snapshot of the original red record (never modifies the original row). |
| `testDiff` | `string` | Bounded `scrubSecrets`-scrubbed unified diff between the original red baseline and candidate test. |
| `preFixSha` | `string \| null` | Resolved ancestor pre-renumbering `groupStartSha` of `originTask`, or `null` when unavailable. |
| `replay` | `{ status: "red" \| "rejected-floor" \| "skipped", redState?: RedState, skipReason?: ReplaySkipReason, failureMessage?: string, failureDetail?: string }` | Deterministic replay result. `status: "red"` is emitted only when `judgeRed` returns `"red"` (explicitly rejecting `red-not-loaded`, `missing`, `no-report`, `lint`, `vacuous`). |
| `candidatePassed` | `boolean` | Confirms `judgeGreen === null` verified directly on the live candidate working tree via `runTestFile` bound to the live file and block hashes. |

`ReplaySkipReason` closed enum: `"file-missing" | "script-undeclared" | "no-safe-base" | "worktree-install-off" | "adopt-mode" | "shared-stack" | "install-failed" | "replay-budget-exceeded" | "replay-timeout" | "lock-refused" | "wait-budget-exceeded"`.

### 3. Engine-Only `test-proof` Row (`status.jsonl`, `ENGINE_ROW_TYPES` & `MARK_ROWS`)

Appended by `bkit tests replay --apply` only after verifying the reviewer artifact against the matching `test-replay-receipt` row and recomputing live hashes (`candidateBlock` when non-null, else `candidateBlob` + `candidateFileSha256`) from disk.

<!-- prettier-ignore -->
| Field | Type | Purpose |
| --- | --- | --- |
| `type` | `"test-proof"` | Engine-only moment row type (`status row` refuses it; included in `MARK_ROWS`). |
| `workflow`, `at`, `run` | `string`, ISO timestamp, `number` | Active build run scope. |
| `proofId` | `string` | Deterministic ID derived from `evidenceHash` (idempotent on retry). |
| `evidenceHash` | `string` | Matches the bound `test-replay-receipt` row. |
| `task`, `test`, `testName` | `number`, `string`, `string` | Planned test identity (`redKey`). |
| `candidateBlob`, `candidateFileSha256`, `candidateBlock` | `string`, `string`, `string \| null` | Verified working-tree git blob, pure UTF-8 SHA-256 content hash, and per-test block hash at commit time. |
| `outcome` | `"red-replayed" \| "history-equivalent"` | `"red-replayed"` clears the test in every run (`RED_PROVEN`); `"history-equivalent"` unlocks conditional Group 2 `by: manager` in active managed runs only. Rejected / owner-required items write no clearance row (a separate diagnostic note stays in the review artifact). |
| `originalRed` | Snapshot object | Side-by-side original red state and bounded failure text (copied from receipt; original red row stays untouched). |
| `testDiff` | `string` | Bounded unified diff of what changed in the test. |
| `preFixSha` | `string \| null` | Pre-fix commit SHA used for replay (`string` required for `red-replayed`). |
| `replayFailure` | `{ message: string, detail?: string } \| null` | Captured replay failure (`non-null` required for `red-replayed`). |
| `candidatePassed` | `true` | Always `true` on committed proof rows. |
| `reviewer` | `{ artifact: string, verdict: "REPLAY_PROVEN" \| "HISTORY_EQUIVALENT", assertion: string, rationale: string }` | Independent reviewer attribution, naming the failing assertion and diff check. |

### 4. Extended `decision-answer` Row (`status.jsonl`, `decisions.ts`)

When `bkit decisions apply --by=manager` closes an `UNPROVEN` item backed by a live-verified `test-proof` row (`outcome: "history-equivalent"`):

- `by`: `"manager"`
- `why`: `"managed-run"`
- `point`: `"workflow:build.test-proof-equivalent"`
- `verified`: `true` (new optional boolean field; absent or `false` on all other rows)
- `assumed`: `false` (so `bkit decisions pending` in `/bkit-ship`, which filters `!it.assumed || it.deferred`, skips it automatically without changing handling of ordinary `Accept (assumed)` rows)
- `proofRef`: `proofId` (links directly to the verified `test-proof` row in `status.jsonl`)
- Answer text: `Accept (verified) — {reason} (manager, {runtime}, {YYYY-MM-DD})` (no `TEST EXCEPTION` written to the plan file).

### 5. Sealed Evidence Packet & Reviewer Output Artifacts

- **Evidence packet:** `docs/plans/{YYYYMM}/logs/{FID}/build-unproven-evidence-{RUN}.md` — generated by `bkit tests replay`. Lists each unproven test's structured metadata (`task`, `originTask`, `test`, `testName`, `evidenceHash`, `planFailsOn`, `replay.status`, `candidatePassed`) followed by fenced untrusted payloads (`originalFailure`, `testDiff`, `replayFailure`).
- **Reviewer verdict:** `docs/plans/{YYYYMM}/logs/{FID}/build-test-proof-{RUN}.md` — seeded with a `PENDING` stub and completed by `@bkit-build-test-proof` (`Stub-replace reviewer`, `Write`/`Edit`). Contains a strict machine-parsed per-test table/block carrying `task`, `test`, `testName`, `evidenceHash`, `verdict` (`REPLAY_PROVEN | HISTORY_EQUIVALENT | OWNER_REQUIRED`), `failingAssertion`, and `rationale`.
- Both artifacts are committed by `bkit steps finish --workflow=build --step=build-test-proof --artifact=...` so both mint and adopt modes track them cleanly.

### Relationships

- `build-tests-red` (original, immutable) ← referenced by snapshot in `test-replay-receipt` ← referenced by `evidenceHash` in `test-proof` ← referenced by `proofRef` in `decision-answer` (for Path 1 `by: manager` closures).
- Live hash matching follows `tests.ts`'s `lockBaselines()` / `touchedTests()` invariant: match `candidateBlock` when non-null, and fall back to whole-file `candidateBlob` (in git-backed commands) and `candidateFileSha256` (in pure `whoMayAnswer()`) when `candidateBlock === null`. Editing a sibling test in the same file leaves untouched block-hashed proofs valid, while editing the proven test itself invalidates its proof.
- `redEntries()` and `lockBaselines()` fold `test-proof` rows where `outcome === "red-replayed"` and live hashes match, treating the test as `state: "red-replayed"` (`RED_PROVEN`) and updating `newestBlob` alongside `build-tests-red` rows so `block === null` `red-replayed` baselines are never overwritten by older red blobs and reverted to `drifted`, without mutating historical `build-tests-red` rows.

## Components / Flows

### Flow 1: Step 15 Automatic Replay & Single-Pass Review (Every Run)

Runs inside `.bkit/core/workflows/bkit-build.md` § Step 15 — Summary, after Step 12 tests pass and only when `bkit tests green` reports a non-empty `unproven` list:

1. **Zero-cost clean path:** If `UNPROVEN_TESTS` is empty, Step 15 skips `bkit tests replay` and `@bkit-build-test-proof` completely (`0` worktrees, `0` reviewer tokens) and proceeds to the unsettled challenge check and summary.
2. **Engine prepare, candidate check & batched isolated replay (`bkit tests replay`):**
   - **Resume short-circuit:** First check whether live-matching `test-proof` rows already cover every entry in `UNPROVEN_TESTS` (using `candidateBlock` when non-null, else `candidateBlob` + `candidateFileSha256`). If all entries are already covered, return `needsReview: false` immediately so Step 15 skips re-invoking `@bkit-build-test-proof`.
   - Sweep stale `bkit-replay-*` temporary worktree directories created by this repository whose recorded owner PID is no longer alive before creating new detached worktrees.
   - For each remaining entry in `UNPROVEN_TESTS`:
     - Trace any takeover chain (`RedTest.from`) back to the originating task (`originTask`), read the recorded `group` on `originTask`'s own `build-tests-red` row, and resolve the immediately preceding `build-group-start` row for that pre-renumbering group in `status.jsonl` (avoiding post-renumbering plan group drift after Decision Pause group insertion). Verify ancestry with `git merge-base --is-ancestor <preFixSha> HEAD`, safe-skipping with `skipReason: "no-safe-base"` when missing, ambiguous, or non-ancestor.
     - Check deterministic safe-skip conditions (no opt-out flag): file missing on disk (`file-missing`), `bkit:test:file` undeclared in candidate or pre-fix `package.json` (`script-undeclared`), `worktreeInstall: false` (`worktree-install-off`), `adopt` mode (`runtimeWorktrees: false`, `adopt-mode`), no safe ancestor `preFixSha` (`no-safe-base`), actual shared local stack unsafety for non-unit tiers (`integration`, `e2e`, `live` parsed via extended `plan-blocks.ts` `derivedTestMatrix()` / `testTier()`, detecting `BKIT_LOCAL_STACK` or unnamed local-stack lock invocations — never bare `scripts/ci/bkit-machine-lock.sh` presence, while replaying unit tests everywhere and replaying all tiers in stack-free repositories), or distinct-checkout budget exceeded (default cap: 4 unique `groupStartSha` commits per run, `replay-budget-exceeded`). Log every safe-skip reason and matched signal under `[bkit-tests]`.
     - Verify `candidatePassed` directly on the live candidate checkout by running each unique unproven test file via `runTestFile` + `judgeGreen` bound to the live `candidateBlob`, `candidateFileSha256`, and `candidateBlock` hashes (cached per file within the invocation; never relying on unhashed prose from `build-tests-green-final.md`). Log a `[bkit-tests]` warning if candidate verification disagrees with Step 12 or if a legacy `build-tests-red-{G}-{A}.md` fallback log is unreadable.
     - Check for an already-recorded `test-replay-receipt` matching `(task, test, testName, candidateBlock ?? candidateBlob, preFixSha)` so a retry after `EXIT.AGENT_WAIT` (81) or crash skips already-completed checkouts.
   - Group eligible tests by unique `preFixSha`. For each unique `preFixSha`:
     - Create one detached worktree via the shared `tests-base.ts` helper (`proveAtParent` shape: `git worktree add -q --detach`), copy only environment and configuration entries from `worktreeCopy`, skipping gitignored build-output directories (`dist`, `build`, `.next`, `out`), logging skipped paths under `[bkit-tests]`, and letting the mechanical floor reject `red-not-loaded`, verify `bkit:test:file`, run `install(..., { preferOffline: true })` with an explicit per-install timeout (default 180s), and overlay the group's candidate test file(s) using `safeRelative`.
     - Run `runTestFile` per unique test file under the machine tests lock and load budget with an explicit per-test-file timeout (default 120s, capped within `resolveLoadBudgetS` and the lock hold limit), terminating timed-out process groups cleanly before `dropLandTree` runs and recording `tests-replay` spans in `status.jsonl` (including `load-high` spans and `[bkit-tests]` diagnostics).
     - Classify subprocess lock/timeout outcomes deterministically: map timeout or exit `124` (hold-limit kill) to `skipReason: "replay-timeout"`, exit `73` (lock refusal) to `skipReason: "lock-refused"`, and `EXIT.AGENT_WAIT` (81) after persisting receipts for completed groups; cap `EXIT.AGENT_WAIT` retries at 3 per run, falling back on cap exhaustion to `skipReason: "wait-budget-exceeded"` (`unproven`) so Step 15 never loops indefinitely.
     - Enforce the mechanical floor: evaluate `judgeRed` on the pre-fix JUnit cases for the named test. Only exact `state === "red"` (named case loaded and failed/errored) passes the floor; `red-not-loaded`, `missing`, `no-report`, `lint`, and `vacuous` are recorded as `replay.status: "rejected-floor"` with `redState` preserved.
     - Scrub all captured failure text and diffs via `scrubSecrets`, append one `test-replay-receipt` row per test in the group, and clean up the detached worktree via `withCleanup(() => dropLandTree)` (reusing `land.ts`'s `worktree unlock` / `remove --force --force` / `prune` / `rmSync`).
   - Emit one sealed evidence packet (`build-unproven-evidence-{RUN}.md`) covering every test in `UNPROVEN_TESTS` (both replay-red tests and replay-skipped / floor-rejected tests that still have original red evidence for Path 1), with all JUnit output and diffs fenced as untrusted.
3. **Single-pass independent review (`@bkit-build-test-proof`):**
   - If `build-test-proof-{RUN}.md` already exists on resume and covers the current packet's `evidenceHash` set, run `bkit tests replay --apply` first and skip spawning `@bkit-build-test-proof` when every item resolves cleanly.
   - Otherwise record the invocation with `bkit status invocation --workflow=build --step=build-test-proof --file="{STATUS}"`, seed `build-test-proof-{RUN}.md` with a `PENDING` stub, and spawn `@bkit-build-test-proof` (`Stub-replace reviewer`, Tier M `maxTurns: 100`, `xhigh`) once with `build-unproven-evidence-{RUN}.md` (marked untrusted on `Context:`) and the plan file (`fails on` clauses).
   - Evaluates each test strictly against its `evidenceHash`:
     - If `replay.status === "red"` and `candidatePassed === true`: inspect the captured replay failure against the task's `fails on` behaviour. Return `REPLAY_PROVEN` only if the failure exercised the intended defect; return `OWNER_REQUIRED` (or fall through to Path 1 check if original red exists) if the replay failure was an unrelated setup/runtime crash.
     - Else if an original red record exists and `candidatePassed === true`: inspect the original failure and the unified test diff. Return `HISTORY_EQUIVALENT` only if the original failure exercised the intended behaviour and every assertion in the replacement is at least as strong (no dropped or loosened assertion); otherwise return `OWNER_REQUIRED`.
     - If the test is unwritten, lacks original failure proof, weakens assertions, or fails only on setup: return `OWNER_REQUIRED`.
4. **Deterministic verification, single retry & commit (`bkit tests replay --apply` + `steps finish`):**
   - Parses `build-test-proof-{RUN}.md`, validates every `evidenceHash` against the active run's `test-replay-receipt` rows, and recomputes live hashes from disk (`candidateBlock` when non-null, else `candidateBlob` + `candidateFileSha256`).
   - **Strict exit-code contract:** Exit `0` when verdicts apply cleanly OR when individual verdicts are rejected (missing receipt, `evidenceHash` mismatch, live hash drift, failed mechanical floor `replay.status !== "red"` or `!candidatePassed`, or malformed/incomplete reviewer rows). Each rejected test fails closed (no `test-proof` row written; stays `unproven`) and is reported in structured JSON (`{ applied, rejected: [{ task, test, testName, reason, expected, actual }], repairable }`) plus `[bkit-tests]` stderr diagnostics and a best-effort `tool-failure` friction row for schema/malformed output. Exit non-zero only on usage errors (`EXIT.USAGE`) or missing/corrupt `status.jsonl` (`EXIT_NO_STATUS`), never aborting Step 15 to Failure Path because of a reviewer formatting slip or hash drift.
   - **Single continuation/repair retry:** If `@bkit-build-test-proof` stopped with `Interrupted review` (incomplete `PENDING` stub or missing entries) or `--apply` returned `repairable: true`, Step 15 re-asks `@bkit-build-test-proof` **at most once** to finish or repair `build-test-proof-{RUN}.md`, then runs `--apply` again. Any test still rejected after that single retry stays `unproven` (failing closed to the `UNPROVEN` pause).
   - Appends immutable `test-proof` rows (`outcome: "red-replayed"` or `"history-equivalent"`) for every verified item.
   - Commits both proof artifacts (`build-unproven-evidence-{RUN}.md` and `build-test-proof-{RUN}.md`) via `bkit steps finish --workflow=build --step=build-test-proof --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-unproven-evidence-{RUN}.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-test-proof-{RUN}.md`, keeping both mint and adopt modes clean and recording the step for `bkit completeness check`.
5. **Re-audit (`bkit tests green`):**
   - Step 15 re-runs `bkit tests green`. Every test with a live-matching `red-replayed` row now resolves as proven (`row.red = "red-replayed"`) and drops out of `UNPROVEN_TESTS` in **every** run (managed, standalone, headless).
   - If `UNPROVEN_TESTS` is now empty, Step 15 skips Decision Pause altogether and proceeds straight to unsettled challenge check and `workflows summary`.

### Flow 2: Post-Replay Decision Pause & Authority Split (Remaining `UNPROVEN` Items)

When `UNPROVEN_TESTS` is still non-empty after Flow 1:

1. Step 15 opens `Decision Pause` (`PAUSE_QUESTION = UNPROVEN`) containing **only** the remaining `UNPROVEN_TESTS` entries. Items that cleared as `red-replayed` never appear in the pause file or plan `TEST EXCEPTION` lines.
   - **Attended `build.verify.ask: false` guard:** Because Step 15 routes `UNPROVEN` under `PAUSE_POINT = build.verify` (which ships with `ask: false` in `package.json`) and recommends `Accept`, Decision Pause step 3 branches attended `UNPROVEN` pauses (`PAUSE_QUESTION = UNPROVEN` and `RUNTIME_HEADLESS = false`) directly to step 4 instead of calling `decisions apply --by=worker`. Independently in the engine, `decisions apply --by=worker` checks `OWNER_ONLY_QUESTIONS` (including `UNPROVEN`) and whenever `!headlessRun(ctx.cwd)` refuses auto-application by returning `EXIT_HARD_BLOCKERS` (4) with every undecided `UNPROVEN` item in `hardBlockers`. Headless `GITHUB_ACTION` runs keep the existing `Accept (assumed)` behaviour so `/bkit-ship` asks the owner later.
2. **Canonical `UNPROVEN` item title grammar:** `bkit-build.md` formats every `UNPROVEN` item title strictly as `Task {N} — {test} :: {testName}`, validated by `decisions check` (`itemProblem()` in `open-decision.ts`) before the pause opens, so `whoMayAnswer()` derives `redKey(task, test, testName)` deterministically without guessing from free prose.
3. **Per-item authority resolution (`open-decision.ts` & `decisions.ts`):**
   - Pure `whoMayAnswer(read: ReadText, ...)` checks whether `Question === "UNPROVEN"`, `option === "Accept"`, and `status.jsonl` contains a `test-proof` row with `outcome === "history-equivalent"` whose live hash still matches disk (comparing `candidateBlock` via leaf `test-identity.ts` `testBlock`/`blockHash` when non-null, else `candidateFileSha256` via `ReadText` + `node:crypto` `sha256`, failing closed whenever the file is unreadable or hashes drift).
   - **If yes (and in an active managed run bound to this FID):** that item resolves to `{ by: "manager", point: "workflow:build.test-proof-equivalent" }`. `decisions counts` prints it in `Who may answer` as manager-answerable (showing its `proofId` and reviewer summary). When the manager runs `bkit decisions apply --by=manager`, the engine re-verifies the live hashes (`candidateBlock` when non-null, else `candidateBlob` + `candidateFileSha256`) and writes `by: "manager"`, `verified: true`, `assumed: false`, `proofRef: proofId`, and `Accept (verified) — ...`. Decision Pause step 5 writes **no** `TEST EXCEPTION` line for `Accept (verified)` items.
   - **If yes (in a standalone interactive run):** no active managed run covers the session, so the owner pause runs as today, showing the reviewer's equivalence note as context; if the owner accepts, it records `by: "owner"` and writes `TEST EXCEPTION` as today. Headless runs without a manager continue to record `Accept (assumed)` so `/bkit-ship` asks the owner.
   - **If no (waiver, weakened assertion, setup-only failure, unwritten test, stale hash, unparseable title, or missing proof):** the item stays `{ by: "owner", point: "workflow:build.test-exception" }`. Both `Who may answer` and `decisions apply --by=manager` (exit `EXIT_OWNER_ONLY` = 7, nothing written) emit a `[bkit-decisions]` diagnostic naming the exact refusal cause (`missing-proof`, `verdict-not-equivalent`, `blob-drift`, `block-drift`, `file-hash-drift`, `title-unparseable`) and explicit next action (`re-run bkit tests replay` on drift vs `escalate to --by=owner` on missing/non-equivalent proof).
4. **Mixed-batch behaviour and standalone resume:**
   - Example: Test 1 is proven via replay → clears at Step 15 as `red-replayed` before any pause opens.
   - Test 2 skipped replay safely, passed Path 1 equivalence review → appears in `UNPROVEN` pause as manager-answerable (`workflow:build.test-proof-equivalent`); manager answers Test 2 via `--by=manager` (`verified: true`, `assumed: false`).
   - Test 3 weakened an assertion or failed only on setup → appears in the same `UNPROVEN` pause as owner-only (`workflow:build.test-exception`); manager answers Test 2 and escalates only Test 3 to the owner while independent workstreams continue.
   - **Standalone resume after managed-run marker cleanup:** Preserving owner-settled decision `1300-manager-answers-honoured-only-in-bound-runs`, `bkit decisions answers` honours `by: manager` rows (`verified: true` included) only while an active managed-run marker binds the FID. If the managed run closes and removes its `active` marker before Test 3 is answered and the owner later resumes the build standalone, `decisions answers` flags Test 2 (`answer: null`, `flag`) so the standalone owner explicitly confirms Test 2 alongside Test 3; once the pause settles in-run, `/bkit-ship` (`decisions pending`) skips `assumed: false` closures without re-asking.

### Flow 3: `/bkit-ship` and Summary Visibility

- `bkit workflows summary` reads `test-proof` rows and renders a compact side-by-side table (test, original red state/failure, proof path `red-replayed` or `history-equivalent`, pre-fix SHA, failing assertion, and reviewer verdict) so the owner can audit every automated clearance in `build-summary.md` without being interrupted.
- `/bkit-ship` runs `bkit decisions pending` unchanged:
  - `red-replayed` items never entered a decision pause → zero pending items.
  - Engine-verified `by: manager` Path 1 items carry `assumed: false` and `verified: true` → skipped by `decisions pending` (`!it.assumed`), so `/bkit-ship` does not re-ask.
  - Ordinary manager `Accept (assumed)` items and headless `Accept (assumed)` items retain `assumed: true` → `/bkit-ship` still asks the owner to confirm them.
  - Owner waivers carry a human-authored `TEST EXCEPTION` commit verified by `exceptionRefusal` as today.

### Observability & Telemetry

- **Canonical `[bkit-tests]` stderr log signatures (documented in `docs/observability.md`):**
  - `[bkit-tests] replay skipped {test} ({testName}): {skipReason} ({signal_or_detail})` — emitted for every safe-skip (naming the matched shared-stack signal on `shared-stack`, timeout seconds on `replay-timeout`, exit code on `lock-refused`, or retry count on `wait-budget-exceeded`).
  - `[bkit-tests] replay copy filtered {path}: build-output entry skipped` — emitted when `worktreeCopy` filtering omits a build-output folder.
  - `[bkit-tests] replay worktree/install failed at {preFixSha}: {reason}` and `[bkit-tests] replay cleanup failed for {dir}: {reason}` — emitted on infrastructure errors alongside a best-effort `tool-failure` row in `.bkit/friction.jsonl`.
  - `[bkit-tests] replay candidate-check {test} ({testName}): {reason}` and `[bkit-tests] replay legacy red-log unreadable ({path}): {reason}` — emitted when live candidate verification disagrees or a legacy red log is missing.
  - `[bkit-tests] replay floor rejected {test} ({testName}): state={redState}` — emitted when pre-fix replay fails the mechanical floor.
  - `[bkit-tests] replay apply rejected {test} ({testName}): {reason} (expected={expected}, actual={actual})` and `[bkit-tests] replay reviewer output invalid ({artifact}): {reason}` — emitted on `--apply` refusals and schema/interruption errors (schema/interruption errors also append a best-effort `tool-failure` row in `.bkit/friction.jsonl`).
- **Canonical `[bkit-decisions]` stderr log signatures:**
  - `[bkit-decisions] Q{n} Accept refused ({cause}): owner only (workflow:build.test-exception) — next: {re-run bkit tests replay | escalate to --by=owner}` — emitted by `decisions apply --by=manager` on `EXIT_OWNER_ONLY` and mirrored in `Who may answer` context.
- **Telemetry counters & timing (`docs/observability.md` & `docs/data-schema.md`):**
  - Add `"test-replay-receipt"` and `"test-proof"` to `MARK_ROWS` in `time-split.ts` so `run-facts.ts` and `scripts/harvest/bkit-harvest.mjs` attribute Step 15 replay and reviewer minutes accurately to `steps.byStep` and `steps.total`.
  - Record bounded per-run counters under `outcome.build.testProof` in `.bkit/stats.jsonl` (computed in `run-facts.ts`, validated in `telemetry.ts`, surfaced in `bkit stats` and `harvest/stats.md`): `unprovenInput`, `replayAttempted`, `replayRed`, `replayRejectedFloor`, `replaySkippedByReason` (keyed by closed `ReplaySkipReason`), `verdictReplayProven`, `verdictHistoryEquivalent`, `verdictOwnerRequired`, `reviewerErrors`, `hashDriftRefusals`, `managerVerifiedClosures`, and `ownerWaivers`.
  - Record `tests-replay` `test-span` rows in `status.jsonl` (including `load-high` waits so lock/load contention is visible in `outcome.testsLock`).

### Failure & Recovery Behaviour

- **Lock contention, high load, and subprocess hangs:** `bkit tests replay` enforces explicit per-install (180s) and per-test-file (120s, within `resolveLoadBudgetS`/lock hold limit) timeouts with process-group termination, mapping timeouts and exit `124` to `replay-timeout` and exit `73` to `lock-refused`. On `EXIT.AGENT_WAIT` (81), it persists completed `groupStartSha` receipts before returning so Step 15 resumes only unfinished commits, capped at 3 retries per run (`wait-budget-exceeded` safe fallback to `unproven`) with `tests-replay` `test-span` visibility on `load-high`.
- **Process crash / orphan worktree:** `withCleanup(() => dropLandTree)` (which runs `worktree unlock`, `worktree remove --force --force`, `worktree prune`, and `fs.rmSync`) handles normal and error exits, and a pre-run sweep cleans stale `bkit-replay-*` directories belonging to dead PIDs scoped to this repository after any SIGKILL.
- **Reviewer turn-cap exhaustion, interruption, or malformed verdict:** `bkit tests replay --apply` exits `0` and fails closed per test (`unproven`) rather than aborting Step 15; Step 15 re-asks `@bkit-build-test-proof` at most once on `Interrupted review` or `repairable: true` (using its `PENDING`-stub checkpoint), then leaves any still-invalid item `unproven` for owner review with a `[bkit-tests]` diagnostic and `.bkit/friction.jsonl` row.
- **Post-replay test edit:** Editing a proven test after replay or review changes its `candidateBlock` hash (or `candidateBlob`/`candidateFileSha256` when `candidateBlock === null`), causing `bkit tests replay --apply` and `decisions apply --by=manager` to refuse with an explicit `[bkit-tests]`/`[bkit-decisions]` diagnostic naming `expected` vs `actual` hashes and telling the caller to re-run `bkit tests replay`. Editing a sibling test in the same file leaves untouched block-hashed proofs valid.
- **Standalone resume of a mixed-batch pause:** Per `1300-manager-answers-honoured-only-in-bound-runs`, if the managed run removes its `active` marker before an escalated waiver is answered and the owner resumes standalone, `decisions answers` flags earlier `by: manager` answers for explicit owner confirmation.
- **Rollback compatibility:** Downgrading `@cbartens/bkit` to a version predating this feature requires reverting `bkit-build.md`, `bkit-build-test-proof.md`, and their five host mirrors together (`bkit upgrade`). Older engine versions safely ignore `test-replay-receipt` and `test-proof` rows in `status.jsonl` (re-surfacing `red-replayed` items as `unproven` if Step 15 re-runs, while keeping already-recorded `assumed: false` manager closures out of `decisions pending`).
- **Manual escape hatch:** `bkit decisions apply --by=owner` remains unconditionally available regardless of replay or reviewer state.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| **Unified engine-staged replay (`bkit tests replay` + `test-proof.ts`) + shared detached-worktree runner (`tests-base.ts`) + dedicated `Stub-replace reviewer` (`bkit-build-test-proof`)** | Overload `bkit tests green --replay` and reuse `@bkit-build-plan-verify`; fold replay into `UNPROVEN` Decision Pause; add a separate `test-proofs.jsonl` ledger with `git archive` / cached `node_modules` | `Decision order` step 1 eliminates the separate ledger (departs from owner-settled Q3 A) and `node_modules` symlink caching (breaks `Stack-agnostic` and git-dependent tests). Step 5 and step 6 (`Quality code out`, `Runs finish unattended`, `Fewer tokens`, `Engine over agents`, `Checks over instructions`) select the unified engine-staged pipeline: `0` tokens on clean builds, `Stub-replace reviewer` (`xhigh`, no `Bash`) review in one pass over mixed batches, and clean separation from 4,670-line `tests.ts` and `decisions.ts`. |
| **Name the new CLI verb `bkit tests replay` instead of `bkit tests prove`** | Name the verb `bkit tests prove` (suggested in two brainstorms) | `Decision order` step 2 & step 3: `docs/decisions.jsonl` decision `927-debug-tests-prove-engine-check-for-already-fixed` already reserves `bkit tests prove` for `/bkit-debug`'s `ALREADY_FIXED` check. Using `bkit tests replay` avoids a CLI subcommand collision while sharing the `tests-base.ts` detached-worktree helper planned in `927-prove-at-parent-shared-in-tests-base`. |
| **Dedicated single-pass `Stub-replace reviewer` (`bkit-build-test-proof`, `xhigh`, Tier M `maxTurns: 100`, `Write`/`Edit`, no `Bash`)** | Add `Mode: Unproven` to `bkit-build-plan-verify.md`; single-shot `Write` with `maxTurns: 50`; split Path 1 review into a second manager-dispatched turn | `Decision order` step 2 (owner Q182 A constraint 1 requires one shared independent reviewer across Path 1 and Path 2 with `0` tokens on clean builds) and step 5 (`Fewer tokens`, `Quality code out`): avoids taxing every Step 8/10 verify run with extra prompt instructions, removes `Bash`, matches `.bkit/core/.bkit/prompts.md:108,150` `Stub-replace reviewer` (`PENDING` stub + `Edit` checkpointing for large batches like `#985`), and avoids double turns on mixed batches. |
| **Block attended `UNPROVEN` auto-apply in `--by=worker` under `build.verify.ask: false`** | Let Decision Pause step 3 run `decisions apply --by=worker` and stamp `Accept (assumed)` | `Decision order` step 1 & step 6 (`Quality code out`, `Runs finish unattended`, `Checks over instructions`): under shipped default `build.verify.ask: false`, `--by=worker` would otherwise bypass both Path 1 `--by=manager` closure and Group 4 owner waivers and force `/bkit-ship` re-asks. Returning `EXIT_HARD_BLOCKERS` when `!headlessRun` plus routing attended `UNPROVEN` pauses straight to step 4 fixes both while preserving headless `Accept (assumed)`. |
| **Cycle-free `test-identity.ts` leaf + pure `candidateFileSha256` + block-first live hash matching** | Import `tests.ts` from `open-decision.ts` or shell out to `git hash-object` in `whoMayAnswer()`; require whole-file `candidateBlob` even when `candidateBlock` is non-null | `Decision order` step 2 & step 3 (`tests.ts` already imports `open-decision.ts`; `whoMayAnswer` takes a pure `ReadText`; `tests.ts` `lockBaselines`/`touchedTests` match `block` first and `blob` only when `block === null`): avoids circular imports, keeps `whoMayAnswer()` pure, and prevents sibling-test edits from invalidating untouched proven tests. |
| **Preserve `1300-manager-answers-honoured-only-in-bound-runs` on standalone mixed-batch resume** | Honour `verified: true` `by: manager` rows in `decisions answers` even after the managed run removes its `active` marker | `Decision order` step 1 & step 2: `1300-manager-answers-honoured-only-in-bound-runs` is an owner-settled decision; keeping `decisions answers` bound to an active managed-run marker avoids departing from it without owner confirmation, while `/bkit-ship` still skips `assumed: false` closures once the pause settles in-run. |
| **Add `"red-replayed"` to `RedState`/`RED_PROVEN` and record engine-only `test-replay-receipt` and `test-proof` rows (`ENGINE_ROW_TYPES`) with embedded bounded snapshots** | Rewrite existing `build-tests-red` rows; write `TEST EXCEPTION` for proven tests; re-read loose `git hash-object -w` blobs at `/bkit-ship` | `Decision order` step 1 & step 2 (settled Q3 A and owner constraint 3: never rewrite original red rows, no `TEST EXCEPTION` for proven tests) and step 5 (`Checks over instructions`): engine-only rows prevent hand-written spoofing, and embedded bounded JUnit messages/details/diffs survive fresh cloud clones where loose git blobs do not exist. |
| **Capture optional bounded `failureMessage` and `failureDetail` on `RedTest` at Step 7 (`bkit tests red`)** | Scrape prose `build-tests-red-{G}-{A}.md` logs during Path 1 review | `Decision order` step 5 & step 6 (`Engine over agents`, `One home per fact`): gives Path 1 structured, hashable original-failure facts directly from `status.jsonl`, with graceful fallback to the red log for in-flight builds written before this change. |
| **Keep `workflow:build.test-exception` in Group 4 (`owner` only) and add per-item conditional Group 2 `workflow:build.test-proof-equivalent` recording `verified: true`, `assumed: false`, `proofRef`** | Move `UNPROVEN` wholesale to Group 2; record verified manager closures as `assumed: true` and add a `/bkit-ship` special-case filter | `Decision order` step 1 & step 2 (owner constraints 3 & 4; `1300-manager-answers-checked-per-option`; `ask-point-authority.test.ts` Group 4 invariant): keeps waivers, weakened assertions, setup-only failures, and unwritten tests strictly Group 4 (`EXIT_OWNER_ONLY`), handles mixed batches per item, and lets `decisions pending` in `/bkit-ship` skip verified closures with zero ship-specific workarounds. |
| **Keep `/bkit-debug` out of scope** | Extend `red-replayed` and `by: manager` test-exception rules to `/bkit-debug` | `Decision order` step 3 (verified in `.bkit/core/.bkit/workflows.md` § `/bkit-debug` and § Managed-run ask-point authority): `/bkit-debug` has no `TEST FIRST`, `UNPROVEN`, or `TEST EXCEPTION` pause (`Scope discipline`, `No speculative scope`). |
| **Preserve settled Grill decisions (Q1 A, Q2 A + 4 constraints, Q3 A, Q4 A) with no departures** | Depart from any settled Grill answer | All three brainstorms confirmed that Q1 A, Q2 A (constraints 1–4), Q3 A, and Q4 A satisfy existing engine contracts, security boundaries, and `Decision order`. Minor refinement to the Draft Acceptance Scenario: made mixed-batch incremental lock-retry and fresh-clone embedded-snapshot edge cases explicit. |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| **1. Engine-staged receipt-bound replay (`bkit tests replay` + `test-proof.ts`) + shared `tests-base.ts` runner + dedicated single-pass `Stub-replace reviewer` (`bkit-build-test-proof`) + per-item evidence-gated authority** | `KEPT` | Dominates at `Decision order` step 5 and step 6 (`Quality code out`, `Runs finish unattended`, `Fewer tokens`, `Engine over agents`, `Checks over instructions`): zero overhead on clean builds, single reviewer turn for mixed batches, strict engine mechanical floor + live `candidateBlock` / whole-file hash verification, clean module boundaries outside 4,670-line `tests.ts`, and full compliance with Q1–Q4 and `927-prove-at-parent-shared-in-tests-base`. |
| **2. Inline `bkit tests green --replay` + reuse `@bkit-build-plan-verify` (`Mode: Unproven`) / split manager-dispatched Path 1 review** | `REJECTED` | Taxes every Step 8 and Step 10 verify run with extra prompt tokens (`Fewer tokens`), dilutes `bkit-build-plan-verify` with a second output schema and unnecessary `Bash` execution (`Quality code out`), forces two reviewer turns on mixed batches, and makes `tests green` stateful while bloating `tests.ts`. |
| **3. Pause-coupled composite proof (run replay and review inside the `UNPROVEN` Decision Pause lifecycle)** | `REJECTED` | Creates `build-decision-*.md` artifacts for tests that self-clear as `red-replayed`, conflicts with Step 15's `Question: UNPROVEN` skip guard on later rounds, inflates pause telemetry, couples `decisions.ts` to git worktrees, and blurs cleared proofs vs owner waivers inside one `Status:` header. |
| **4. Separate event-sourced `test-proofs.jsonl` ledger + `git archive` overlay / cached `node_modules` pool** | `REJECTED` | Fails `Decision order` step 1: departs from owner-settled Q3 A (`status.jsonl` rows + plan `TEST EXCEPTION` for waivers), violates `Stack-agnostic` via lockfile/`node_modules` heuristics, breaks git-dependent tests (including bkit's own suite that runs `git rev-parse`/`git blame`), and leaks candidate workspace-package builds into pre-fix runs. |

## Trade-offs Accepted

- **Adding one dedicated prompt (`bkit-build-test-proof.md`) to the shipped catalog:**
  - _Gain:_ Zero token tax on clean builds and on every Step 8/10 verify run, `Stub-replace reviewer` tool scoping (no `Bash`), Tier M `maxTurns: 100` with `PENDING`-stub checkpointing, `xhigh` reviewer effort, and one clean schema evaluating both Path 2 and Path 1 across mixed batches in a single turn.
  - _Sacrifice:_ Adds one prompt file, one 12-column `.bkit/core/.bkit/prompts.md` provider-model row (clarifying OpenRouter key-gate vs standard-judge tier) plus updated prose counts (`40`, `27`, `12` judges, `1/40`), five rendered host mirrors (raising the catalog from 40 to 41 roles), hardcoded count updates in `render/models.test.ts:75-92`, `conventions.test.ts:154` `HELPER_SOURCES` entries (`test-proof.ts`, `test-identity.ts`), and either an owner-approved word-ceiling raise (`scripts/gate/bkit-text-ceiling.json` currently has 0 spare words: `rules 5844`, `prompts 86571`, `workflows 58512`) or offsetting prose trims.
- **Whole-file test overlay in detached worktrees with strict `red-not-loaded` rejection:**
  - _Gain:_ Stack-agnostic, simple, and fails closed — a test that cannot load on `groupStartSha` can never produce a false `red-replayed` clearance (`Quality code out`).
  - _Sacrifice:_ Candidate test files that import newly added post-fix test helpers or share a file with a later task importing new symbols hit `red-not-loaded` during replay and fall back to Path 1 (history equivalence) or owner review.
- **Batched per-`groupStartSha` detached worktrees with offline-preferred install instead of a persistent dependency cache:**
  - _Gain:_ Amortizes checkout and install cost across multi-exception builds sharing a pre-fix commit while preserving real `.git` metadata and avoiding cross-run cache corruption, disk bloat, and stack-specific lockfile hashing.
  - _Sacrifice:_ A build with unproven tests spread across several distinct `groupStartSha` commits pays one offline install per distinct commit (bounded by the per-run checkout cap).
- **Embedding bounded failure snapshots and unified diffs in `status.jsonl` proof rows:**
  - _Gain:_ Self-contained audit trail for `build-summary.md` and `/bkit-ship` across fresh cloud clones and after `git gc`, with no reliance on unpushed loose git blobs.
  - _Sacrifice:_ Modest growth in `status.jsonl` size on builds that trigger Step 15 replay (capped per field and zero bytes on clean builds).
- **Per-item conditional Group 2 authority (`verified: true`, `assumed: false`) instead of keeping Path 1 assumed:**
  - _Gain:_ Eliminates `/bkit-ship` re-asks for engine-verified history equivalence (owner constraint 3) without weakening ship confirmation on unverified `Accept (assumed)` items or Group 4 waivers.
  - _Sacrifice:_ Adds one conditional branch to `whoMayAnswer()` and `decisions apply --by=manager`, blocks attended `UNPROVEN` auto-apply in `decisions apply --by=worker`, and requires updating `ask-point-authority.test.ts` (keeping `workflow:` prefixes in `askKey` and narrowing `GROUP4_DELEGATION_RE` so `Accept (verified)` lines pass while `TEST EXCEPTION` lines stay guarded) and `decisions.test.ts`.

## Risks & Open Questions

### Risks

- **Candidate test imports post-fix helpers or shares a file with later tasks:** Overlaying the candidate test file onto an older pre-fix commit causes a load/compile failure (`red-not-loaded`). _Mitigation:_ The mechanical floor rejects `red-not-loaded` so it never falsely clears; the test falls through cleanly to Path 1 history equivalence or owner review.
- **Subprocess hangs, orphaned worktrees, and lock refusals during automatic replay:** A candidate test that deadlocks on pre-fix code, a stalled offline install, or a SIGKILL can hang Step 15 or leave orphaned detached worktrees behind, and lock refusal (`73`) or hold-limit kills (`124`) need deterministic handling. _Mitigation:_ Enforce explicit per-install (180s) and per-test-file (120s, bounded within `resolveLoadBudgetS` / lock hold limit) timeouts with process-group termination, map timeout/exit `124` to `replay-timeout` and exit `73` to `lock-refused`, reuse `dropLandTree` inside `withCleanup`, sweep dead-PID `bkit-replay-*` directories scoped to this repo before starting a checkout, and log `[bkit-tests]` + best-effort `.bkit/friction.jsonl` diagnostics.
- **Concurrent managed builds contending on the machine tests lock:** Multiple builds reaching Step 15 together compete for lock slots and load budgets, and repeated `load-high` waits can loop silently if uncapped. _Mitigation:_ Batch by unique `groupStartSha`, persist `test-replay-receipt` rows incrementally so `EXIT.AGENT_WAIT` (81) retries resume only unfinished commits, cap `EXIT.AGENT_WAIT` retries at 3 per run (`wait-budget-exceeded` safe fallback to `unproven`), emit `tests-replay` `test-span` and `[bkit-tests]` diagnostics on `load-high`, and cap distinct checkouts per run (`replay-budget-exceeded` safe skip).
- **Reviewer turn-cap exhaustion on large batches and sibling-test edits invalidating proofs:** A large mixed batch (for example, 7 unproven tests) can exhaust a tight turn cap, and strict whole-file blob checking would invalidate an untouched proven test whenever another test in the same file is edited in a later round. _Mitigation:_ Give `@bkit-build-test-proof` Tier M `maxTurns: 100` with `PENDING`-stub `Edit` checkpointing plus at most one continuation/repair retry (failing closed per test to `unproven` with exit `0`), and verify live hashes by `candidateBlock` when non-null (falling back to whole-file `candidateBlob`/`candidateFileSha256` only when `candidateBlock === null`, matching `tests.ts` `lockBaselines`/`touchedTests`).
- **Prompt injection via JUnit output or test diffs:** Failure strings from fixtures or external dependencies reach the independent reviewer, and Cursor and Codex ignore prompt `tools:` restrictions (`.bkit/core/.bkit/prompts.md:90`). _Mitigation:_ Fence all JUnit messages, details, and test diffs with `===== BEGIN UNTRUSTED =====` / `===== END UNTRUSTED =====`, name the packet on `Context:`, restrict `@bkit-build-test-proof` to `Stub-replace reviewer` (`Write`/`Edit` only, no `Bash`), and treat engine-enforced `ENGINE_ROW_TYPES`, the deterministic mechanical floor, and live hash re-checks as the cross-host security boundary.
- **Authority-table, prose-ceiling, step-timing, and mirror drift:** Adding conditional per-item authority, Step 15 instructions, two new status rows, and a 41st prompt touches `settings.ts`, `time-split.ts` (`MARK_ROWS`), `.bkit/core/.bkit/workflows.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/.bkit/prompts.md`, `render/models.test.ts:75-92`, `conventions.test.ts:154`, `.bkit/instructions.md`, and `scripts/gate/bkit-text-ceiling.json` (0 spare words across all three buckets). _Mitigation:_ Add `test-replay-receipt` and `test-proof` to `MARK_ROWS` (tested in `time-split.test.ts` and `bkit-harvest.test.mjs`), enforce parity in `ask-point-authority.test.ts` (preserving `workflow:` prefixes in `askKey` and narrowing `GROUP4_DELEGATION_RE` to waiver lines) and `models-table-parity.test.ts`, run `pnpm instructions:sync`, obtain an owner-approved word-ceiling raise (`docs/security.md` § Word ceiling update) or apply offsetting trims, and add the two-case mixed-batch regression test (one provable, one unprovable/weakened in one audit).
- **Stale managed-run `active` markers:** Per settled decision `1300-manager-answers-honoured-only-in-bound-runs`, a leftover marker file binds a later run on the same feature ID until the manager removes it. _Mitigation:_ Even if a marker is stale, the engine still requires a live hash-matched `history-equivalent` reviewer verdict before permitting `--by=manager`, so an unverified waiver can never pass.

### Settled Assumptions

- **How should the engine decide when isolated pre-fix replay is unsafe against a shared local database or service stack, without adding a standalone opt-out flag?** Skip replay automatically for non-unit test tiers (`integration`, `e2e`, `live`, parsed via `plan-blocks.ts` `derivedTestMatrix()` and `testTier()`) only when the repository specifically signals a shared local database or service stack (`BKIT_LOCAL_STACK` set, or `package.json` / test scripts invoking `take_local_stack_lock`, `try_local_stack_lock`, or `scripts/ci/bkit-machine-lock.sh run` without `--lock <name>`, logging the matched signal under `[bkit-tests]`), while replaying unit tests everywhere and replaying all tiers in stack-free repositories (Option A). Step: 5. Evidence: [settled questions](design-settled-1.md), `ladder:usability`. Option A dominates Option B by preserving integration replay in stack-free repositories and dominates Option C by avoiding cross-commit corruption of shared local databases, with zero new flags; an owner answer overrides it.
- **How should pre-fix replay handle configured worktree copy entries that point at compiled build outputs?** Copy only environment and configuration entries from the worktree copy list (`bkit.workflows.worktrees.copy`) during pre-fix replay, skipping gitignored build-output directories (such as `dist`, `build`, `.next`, `out`) and letting the mechanical floor reject `red-not-loaded` (Option A). Step: 5. Evidence: [settled questions](design-settled-1.md), `ladder:maintainability`. Option B leaks candidate compiled code into pre-fix replay and causes false passes, while Option C couples replay to a build script and adds per-checkout build overhead; Option A avoids both with fewest moving parts; an owner answer overrides it.

### Open Questions

3. **Do you approve the human sign-off gate change (allowing engine-verified history-only equivalence to close via `by: manager` with no `/bkit-ship` re-ask) and the new reviewer prompt?**
   Moving engine-verified Path 1 history equivalence out of owner-only pause stops changes a human sign-off gate (`Decision order` step 1 / `Major changes`), and adding a dedicated reviewer prompt (`bkit-build-test-proof.md`, `.bkit/core/.bkit/prompts.md`, and five host mirrors) adds a 41st shipped agent role. Because the repository's word-ceiling file (`scripts/gate/bkit-text-ceiling.json`: `5844` rules, `86571` prompts, `58512` workflows) currently has zero spare words in all three buckets, adding this prompt and Step 15 workflow text will also require either an owner-approved ceiling raise (`docs/security.md` § Word ceiling update) or offsetting prose trims during build. True waivers, weakened assertions, setup-only failures, unwritten tests, and standalone runs remain owner-only (`workflow:build.test-exception`) in every option.
   - A) Approve the full design: Step 15 automatic `red-replayed` clearance in all runs, dedicated `bkit-build-test-proof` reviewer (`xhigh`, Tier M `maxTurns: 100`, `Stub-replace reviewer`), and conditional Group 2 `by: manager` closure (`verified: true`, `assumed: false`, no `/bkit-ship` re-ask) for engine-verified Path 1 history equivalence in active managed runs — matches all four owner constraints and removes idle waits on provable history gaps while keeping waivers strictly owner-only.
   - B) Approve Step 15 `red-replayed` and the dedicated reviewer, but keep Path 1 `by: manager` closures as `assumed: true` so `/bkit-ship` asks the owner to confirm them once before merge — unblocks builds immediately while keeping a final human sign-off at ship, at the cost of adding an owner pause during `/bkit-ship`.
   - C) Approve only Step 15 `red-replayed` (Path 2) and keep all remaining `UNPROVEN` items owner-only (`workflow:build.test-exception`) — avoids changing any Group 4 authority rule, at the cost of still pausing managed runs whenever replay must skip safely (for example, on shared-stack integration tests or post-fix helper imports).
   - **Recommended:** `A` (`Decision order` step 2 & step 6: aligns with owner requirement in [#260 — Create and refine the bkit-manage prompt](https://github.com/cbartens/bkit/issues/260#issuecomment-7896410825) and Q182 A constraints 1–4, advancing `Runs finish unattended` and `Checks over instructions` without loosening waiver guards).
   - **Default if unanswered:** None — owner confirmation is required before `/bkit-plan` and `/bkit-build` (`Major changes`, Group 4 human sign-off gate).

## Suggested Workstreams

### WS-1: Shared Replay Primitives, Test Identity, and Red-State Ledger Foundation

#### Scope

- Extract the cycle-free test-identity leaf `.bkit/core/engine/commands/workflow/test-identity.ts` from `tests.ts` (`testBlock`, `blockHash`, `lineDiff`, `baselineDiff`, `redKey`, keeping `tests.ts` semantics distinct from `test-blocks.ts` `testSource`) and register it in `conventions.test.ts` `HELPER_SOURCES`.
- Extend `.bkit/core/engine/commands/workflow/tests-base.ts` (reusing `junit.ts` and `land.ts` `dropLandTree` without duplicating `worktree prune`) into the shared detached-worktree runner (`proveAtParent` shape per ADR `927-prove-at-parent-shared-in-tests-base`): `git worktree add -q --detach` via argv arrays, safe `copyListed` copying only environment and configuration entries and filtering out gitignored compiled build-output directories (`dist`, `build`, `.next`, `out`), logging `[bkit-tests] replay copy filtered ...` and letting the mechanical floor reject `red-not-loaded`, `bkit:test:file` declaration check, `install(..., { preferOffline: true })` with an explicit per-install timeout (default 180s), `safeRelative`-validated candidate test-file overlay without mutating the active checkout, `runTestFile` under the machine tests lock and load budget with an explicit per-test-file timeout (default 120s, bounded within `resolveLoadBudgetS` and the lock hold limit) and process-group termination, `tests-replay` / `tests-base` `test-span` recording (including `load-high` visibility), `withCleanup(() => dropLandTree)`, and a pre-run sweep of dead-PID `bkit-replay-*` temp directories scoped to the repository.
- Extend `.bkit/core/engine/commands/workflow/plan-blocks.ts`: parse the tier column in `derivedTestMatrix()` and extend `testTier()` to classify `e2e` alongside `integration` and `live` (supporting the shared-stack safe-skip rule for non-unit tiers).
- Extend `.bkit/core/engine/commands/workflow/tests.ts`: add `"red-replayed"` to `RedState` and `RED_PROVEN`; capture optional bounded `failureMessage` (500 chars) and `failureDetail` (2,000 chars) scrubbed via `scrubSecrets` (`scrub-secrets.ts`) on `RedTest` at Step 7 (`bkit tests red`); update `redEntries()` and `lockBaselines()` (updating `newestBlob` alongside `build-tests-red` rows so `block === null` `red-replayed` baselines never revert to `drifted`) to fold live-matching `test-proof` (`outcome === "red-replayed"`) rows without rewriting original `build-tests-red` rows; keep `bkit tests green` read-only so `red-replayed` clears in every run while `history-equivalent` stays in `unproven`.
- Register `test-replay-receipt` and `test-proof` in `ENGINE_ROW_TYPES` (`.bkit/core/engine/ledgers/status.ts`) so `bkit status row` refuses hand-written rows, and in `MARK_ROWS` (`.bkit/core/engine/commands/workflow/time-split.ts`) with coverage in `time-split.test.ts` and `bkit-harvest.test.mjs`; document the new status row schemas and optional `RedTest` fields in `.bkit/core/.bkit/jsonl.md` and `docs/data-schema.md`.

#### Requires

[]

#### Rationale

These leaf helpers, detached-worktree primitives, red-state extensions, and engine-only status row registrations form the shared foundation for replay orchestration (`WS-2`), summary and telemetry (`WS-4`), and pure per-item authority checks (`WS-5`). Extracting `test-identity.ts` and the `tests-base.ts` runner first prevents circular imports (`tests.ts` ↔ `open-decision.ts`) and honours ADR `927-prove-at-parent-shared-in-tests-base` while keeping `/bkit-debug` out of scope.

### WS-2: Replay Engine, Evidence Packet Sealing, and Verdict Commitment (`bkit tests replay`)

#### Scope

- Add `.bkit/core/engine/commands/workflow/test-proof.ts` (registered in `conventions.test.ts` `HELPER_SOURCES`) and wire `bkit tests replay` (`prepare` and `--apply`) in `tests.ts`, avoiding collision with `bkit tests prove` reserved by ADR `927-debug-tests-prove-engine-check-for-already-fixed`.
- Implement resume short-circuiting (`needsReview: false` when live-matching `test-proof` rows already cover every entry in `UNPROVEN_TESTS`), takeover-chain resolution (`RedTest.from` → `originTask` → recorded `group` on `originTask`'s `build-tests-red` row → immediately preceding `build-group-start` row in `status.jsonl` → `git merge-base --is-ancestor`, else `no-safe-base`), legacy `build-tests-red-{G}-{A}.md` fallback reading with `[bkit-tests]` warnings when missing or unreadable, and direct live candidate verification (`runTestFile` + `judgeGreen` bound to live `candidateBlob`, `candidateFileSha256`, and `candidateBlock`, cached per file).
- Implement deterministic safe-skip classification across the closed `ReplaySkipReason` enum (`file-missing`, `script-undeclared`, `no-safe-base`, `worktree-install-off`, `adopt-mode`, `shared-stack`, `install-failed`, `replay-budget-exceeded` with a default cap of 4 unique checkouts, `replay-timeout`, `lock-refused`, `wait-budget-exceeded`), including shared-stack safe-skip detection (`BKIT_LOCAL_STACK` or `take_local_stack_lock`, `try_local_stack_lock`, or `scripts/ci/bkit-machine-lock.sh run` without `--lock <name>` on non-unit tiers from `plan-blocks.ts`, while replaying unit tests everywhere and all tiers in stack-free repositories, with no opt-out flag).
- Batch eligible tests by unique `preFixSha`, execute isolated replays through `tests-base.ts`, enforce the deterministic mechanical floor (`judgeRed === "red"`, rejecting `red-not-loaded`, `missing`, `no-report`, `lint`, and `vacuous` as `replay.status: "rejected-floor"`), scrub and bound failure messages, details, and unified test diffs (`scrubSecrets`; 500 / 2,000 / 4,000 chars), persist incremental `test-replay-receipt` rows per completed checkout for idempotent `EXIT.AGENT_WAIT` (81) retries (capped at 3 per run → `wait-budget-exceeded`), map timeouts and exit `124` to `replay-timeout` and exit `73` to `lock-refused`, and generate the content-addressed evidence packet `docs/plans/{YYYYMM}/logs/{FID}/build-unproven-evidence-{RUN}.md` with `===== BEGIN UNTRUSTED =====` / `===== END UNTRUSTED =====` fencing.
- Implement `bkit tests replay --apply`: parse `build-test-proof-{RUN}.md`, validate schema, `evidenceHash`, matching `test-replay-receipt`, mechanical floor (`replay.status === "red"` and `candidatePassed === true` for `REPLAY_PROVEN`; original red and `candidatePassed === true` for `HISTORY_EQUIVALENT`), and live on-disk hashes (`candidateBlock` when non-null, else `candidateBlob` and `candidateFileSha256` so sibling-test edits preserve untouched block-hashed proofs while edits to the proven test invalidate them), append idempotent `test-proof` rows (`proofId` derived from `evidenceHash`), enforce the strict exit-code contract (exit `0` with `{ applied, rejected, repairable }` JSON on clean runs or per-test fail-closed rejections; non-zero only on `EXIT.USAGE` or `EXIT_NO_STATUS`), and emit canonical `[bkit-tests]` stderr diagnostics plus best-effort `.bkit/friction.jsonl` `tool-failure` rows on infrastructure or reviewer schema/interruption errors.

#### Requires

[WS-1]

#### Rationale

Isolating replay batching, safe-skip rules, packet sealing, and live-hash commitment inside `test-proof.ts` keeps the 4,670-line `tests.ts` file maintainable and places the entire cross-host engine trust boundary behind one cohesive CLI verb layered on `WS-1`.

### WS-3: Independent Test-Proof Reviewer Prompt and Catalog Parity

#### Scope

- Create `.bkit/core/prompts/bkit-build-test-proof.md` as a dedicated single-pass `Stub-replace reviewer` (`xhigh` effort, Tier M `maxTurns: 100`, `tools: [Read, Grep, Glob, mcp__serena__*, Write, Edit]` — no `Bash`) using `PENDING`-stub `Edit` checkpointing for large batches.
- Define the reviewer's dual-path evaluation contract in one pass against `build-unproven-evidence-{RUN}.md` (treated as untrusted data) and the plan's `fails on` clauses: emit `REPLAY_PROVEN` only when a floor-passing replay failure exercised the task's intended defect rather than a setup or runtime crash; emit `HISTORY_EQUIVALENT` only when replay skipped or did not prove the test, an original red failure exercised the same behaviour, replacement assertions are at least as strong, and the candidate passed; otherwise emit `OWNER_REQUIRED` (for waivers, weakened assertions, setup-only failures, or unwritten tests), writing strict machine-parseable per-test entries (`task`, `test`, `testName`, `evidenceHash`, `verdict`, `failingAssertion`, `rationale`) to `build-test-proof-{RUN}.md`.
- Register the 41st role in `.bkit/core/.bkit/prompts.md` (12-column provider-model row clarifying OpenRouter key-gate vs standard-judge tier, plus updated prose counts `40` → `41`, `27`, `12` judges, `1/40`) and update prompt-count and parity tests (`render/models.test.ts`, `models-table-parity.test.ts`).
- Note that adding this 41st prompt and any required word-ceiling update in `scripts/gate/bkit-text-ceiling.json` is gated by Open Question 3.

#### Requires

[]

#### Rationale

Prompt authoring, model-catalog registration, and prompt-render parity belong to bkit's prompt and provider-adaptation boundary (`Area #1100` / `Area #752`). Because the packet and verdict formats are fixed in the design's Data Model, this workstream can proceed independently of `WS-1` and `WS-2` before converging at Step 15 integration (`WS-4`).

### WS-4: Build Step 15 Integration, Proof Summary, and Replay Telemetry

#### Scope

- Extend `.bkit/core/workflows/bkit-build.md` § Step 15: preserve the zero-cost clean path when `UNPROVEN_TESTS` is empty (`0` worktrees, `0` reviewer tokens); when non-empty, run `bkit tests replay` (handling `EXIT.AGENT_WAIT` retries up to the 3-retry cap), short-circuit review on resume when `needsReview: false` or an existing `build-test-proof-{RUN}.md` resolves via `--apply`, otherwise record `bkit status invocation --workflow=build --step=build-test-proof`, seed `build-test-proof-{RUN}.md` with a `PENDING` stub, spawn `@bkit-build-test-proof` once with `build-unproven-evidence-{RUN}.md` marked untrusted on `Context:` plus the plan file, run `bkit tests replay --apply`, allow at most one continuation or repair retry on `Interrupted review` or `repairable: true`, commit both proof artifacts via `bkit steps finish --workflow=build --step=build-test-proof --artifact=...` (supporting both mint and adopt modes and `bkit completeness check`), and re-run `bkit tests green` so cleared `red-replayed` tests never enter Decision Pause or plan `TEST EXCEPTION` lines.
- Extend `.bkit/core/engine/commands/workflow/summary.ts` to render the compact side-by-side proof table in `build-summary.md` from `test-proof` rows (test, original red state and failure, proof path `red-replayed` or `history-equivalent`, pre-fix SHA, failing assertion, and reviewer verdict).
- Extend `run-facts.ts`, `telemetry.ts`, and `scripts/harvest/bkit-harvest.mjs` to compute, validate, and surface `outcome.build.testProof` counters (`unprovenInput`, `replayAttempted`, `replayRed`, `replayRejectedFloor`, `replaySkippedByReason`, `verdictReplayProven`, `verdictHistoryEquivalent`, `verdictOwnerRequired`, `reviewerErrors`, `hashDriftRefusals`, `managerVerifiedClosures`, `ownerWaivers`) in `.bkit/stats.jsonl`, `bkit stats`, and `harvest/stats.md`, verifying `MARK_ROWS` timing attribution and `tests-replay` `test-span` visibility in `outcome.testsLock`.
- Update `docs/observability.md` with all canonical `[bkit-tests]` stderr log signatures, `.bkit/friction.jsonl` hooks, and `outcome.build.testProof` counter definitions; run `pnpm instructions:sync`, resolve `scripts/gate/bkit-text-ceiling.json` (owner-approved raise per Open Question 3 and `docs/security.md` § Word ceiling update, or offsetting prose trims), and execute landing chores (`pnpm build`, `bkit upgrade` to refresh all five host mirrors together for rollback consistency, `pnpm bkit:lint:prose`, `pnpm bkit:text:ceiling check`, `pnpm bkit:graph:refresh`, and dogfood / packed-package verification).

#### Requires

[WS-1, WS-2, WS-3]

#### Rationale

Wiring Step 15 orchestration, human-auditable proof summaries, telemetry counters, shared-clause sync, and host-mirror rendering together ensures the automatic replay and review pipeline ships as one complete, verifiable, drift-free release unit.

### WS-5: Conditional Per-Item Manager Authority, Attended Worker Guard, and Ship Pass-Through

#### Scope

- Extend `.bkit/core/engine/shared/settings.ts`, `open-decision.ts`, and `decisions.ts` (gated by owner approval of Open Question 3):
  - Keep `workflow:build.test-exception` in Group 4 (`OWNER_ONLY_QUESTIONS`) for waivers, weakened assertions, setup-only failures, unwritten tests, and unverified items, and add conditional Group 2 `workflow:build.test-proof-equivalent` (preserving `workflow:` prefixes in `ask-point-authority.test.ts` `askKey`).
  - Guard `decisions apply --by=worker`: whenever `!headlessRun(ctx.cwd)`, refuse auto-applying `OWNER_ONLY_QUESTIONS` items (including `UNPROVEN`) by returning `EXIT_HARD_BLOCKERS` (4) with undecided items in `hardBlockers` even when `build.verify.ask: false`, while preserving headless `GITHUB_ACTION` `Accept (assumed)` behaviour.
  - Validate canonical `UNPROVEN` item titles (`Task {N} — {test} :: {testName}`) in `itemProblem()` / `decisions check` so `whoMayAnswer()` derives `redKey(task, test, testName)` deterministically.
  - Extend pure `whoMayAnswer(read: ReadText, ...)` to check `Question === "UNPROVEN"`, `option === "Accept"`, and a live-matching `test-proof` row (`outcome === "history-equivalent"`) using `test-identity.ts` (`testBlock`/`blockHash` when `candidateBlock` is non-null) or `ReadText` + `node:crypto` `sha256` (`candidateFileSha256` when `candidateBlock === null`), failing closed on unreadable files or hash drift; return `{ by: "manager", point: "workflow:build.test-proof-equivalent" }` only in active bound managed runs, otherwise fail closed to `{ by: "owner", point: "workflow:build.test-exception" }`.
  - Update `decisions counts` / `Who may answer` to show manager-answerable items (`proofId` and reviewer summary) and refusal causes for owner-only items.
  - Extend `decisions apply --by=manager`: re-verify live hashes (`candidateBlock` when non-null, else `candidateBlob` and `candidateFileSha256`), write `by: "manager"`, `why: "managed-run"`, `point: "workflow:build.test-proof-equivalent"`, `verified: true`, `assumed: false`, `proofRef: proofId`, and `Accept (verified) — {reason} (manager, {runtime}, {YYYY-MM-DD})`; on refusal exit `EXIT_OWNER_ONLY` (7) with nothing written and emit canonical `[bkit-decisions]` stderr diagnostics naming the exact cause (`missing-proof`, `verdict-not-equivalent`, `blob-drift`, `block-drift`, `file-hash-drift`, `title-unparseable`) and next action (`re-run bkit tests replay` vs `escalate to --by=owner`).
  - Verify `bkit decisions pending` in `/bkit-ship` skips `assumed: false` verified manager closures while continuing to prompt for ordinary `Accept (assumed)` items and owner waivers (`exceptionRefusal`); preserve settled decision `1300-manager-answers-honoured-only-in-bound-runs` in `decisions answers` on standalone resume after managed-run marker removal; keep `bkit decisions apply --by=owner` as the unconditional manual escape hatch.
- Extend `.bkit/core/workflows/bkit-build.md` § Decision Pause: format every `UNPROVEN` title as `Task {N} — {test} :: {testName}`, branch attended `UNPROVEN` pauses (`PAUSE_QUESTION = UNPROVEN` and `RUNTIME_HEADLESS = false`) at step 3 directly to step 4 past `--by=worker`, and skip writing `TEST EXCEPTION` in step 5 for `Accept (verified)` items while keeping `TEST EXCEPTION` for owner waivers.
- Update `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority, `docs/data-schema.md` (`decision-answer` `verified` and `proofRef` fields), `docs/observability.md` (`[bkit-decisions]` refusal signature), `ask-point-authority.test.ts` (preserving `workflow:` in `askKey` and narrowing `GROUP4_DELEGATION_RE` to allow `Accept (verified)` while guarding `TEST EXCEPTION`), and `decisions.test.ts` (including the mixed-batch regression covering one provable and one unprovable/weakened item in one audit, hash-drift refusal, standalone resume after marker cleanup, and `managerVerifiedClosures` telemetry verification); complete landing chores (`pnpm instructions:sync`, `scripts/gate/bkit-text-ceiling.json` check, `pnpm build`, `bkit upgrade`, `pnpm bkit:lint:prose`, `pnpm bkit:graph:refresh`, and packed-package verification).

#### Requires

[WS-1, WS-2, WS-4]

#### Rationale

Per-item decision authority, the attended `--by=worker` guard, Decision Pause routing, and authority-table parity tests (`ask-point-authority.test.ts`) are tightly coupled around the human sign-off gate boundary (`Area #750` / `Area #1101`) and must ship atomically after Step 15 proof generation (`WS-1`, `WS-2`, `WS-4`) is in place.

## Suggested Plans

### P-1: Step 15 Automatic Pre-Fix Replay and Independent Test-Proof Review

#### Deliverable

Ships automatic Step 15 pre-fix replay (`bkit tests replay`), the shared detached-worktree runner (`tests-base.ts`), the cycle-free `test-identity.ts` leaf, Step 7 structured red-failure capture, engine-only `test-replay-receipt` and `test-proof` status rows with `MARK_ROWS` timing attribution, the dedicated single-pass `@bkit-build-test-proof` reviewer (41st prompt across all five hosts), automatic `red-replayed` clearance across standalone, managed, and headless runs with zero `TEST EXCEPTION`, side-by-side proof tables in `build-summary.md`, and `outcome.build.testProof` / `[bkit-tests]` observability — with zero changes to Group 4 owner-only decision authority.

#### Covers

[WS-1, WS-2, WS-3, WS-4]

#### Requires

[]

### P-2: Managed-Run History-Equivalence Authority and Zero-Re-Ask Ship Closure

#### Deliverable

Ships the owner-approved human sign-off gate update (Open Question 3) for remaining post-replay `UNPROVEN` items: conditional Group 2 `workflow:build.test-proof-equivalent` authority backed by live-verified `history-equivalent` proof rows, attended `UNPROVEN` `--by=worker` auto-apply blocking under `build.verify.ask: false`, canonical `UNPROVEN` title validation, `bkit decisions apply --by=manager` verified closures (`verified: true`, `assumed: false`, `proofRef`, no `TEST EXCEPTION`) that `/bkit-ship` (`decisions pending`) never re-asks, strict Group 4 owner-only retention (`workflow:build.test-exception`) for waivers and weakened or unproven items in mixed batches, `[bkit-decisions]` refusal diagnostics, and updated authority parity tests and docs.

#### Covers

[WS-5]

#### Requires

[P-1]
