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
3. The engine refuses any `red-replayed` record or `by: manager` test-exception closure that lacks matching engine-verified evidence for the current test file and test block hashes; true waivers, weakened assertions, setup-only failures, and unwritten tests stay owner-only (`TEST EXCEPTION`) in every run.
4. `/bkit-ship` reads verified `red-replayed` and engine-verified `by: manager` records and never asks the owner again for evidence already verified.
5. In a build with a mixed batch of exceptions (some provable, some not), provable items close automatically or via engine-verified `by: manager`, and only the remaining unprovable or waiver items pause for the owner while independent work continues.

### Key Edge Cases

- **Unrelated original or replay failure (for example, a missing database column):** The original failure proves nothing about the intended behaviour, and a replay failure caused by an unrelated setup or runtime crash is rejected by the reviewer; only a replay failing on the task's intended `fails on` behaviour clears as `red-replayed`.
- **Unsafe or impossible replay:** When the test file is missing, `bkit:test:file` is undeclared, `worktreeInstall` is off or install fails, no safe ancestor `groupStartSha` exists, a shared local stack makes isolation unsafe, or the candidate test imports a post-fix helper (`red-not-loaded`), replay skips cleanly with no opt-out flag and leaves the test `unproven` for Path 1 or owner review.
- **Later takeover task:** A test taken over from an earlier task replays against the originating task's `groupStartSha` (tracing takeover chains back to the original task), not against `dev` or the takeover group's start.
- **Weakened or dropped assertion:** A replacement test that drops or loosens an assertion is rejected by the reviewer and remains owner-only (`TEST EXCEPTION`).
- **Mixed batch and concurrent runs:** One audit containing both provable and unprovable exceptions settles the provable ones and surfaces only the unprovable ones to the owner; parallel builds contending on the machine-wide `tests` lock resume incrementally across `EXIT.AGENT_WAIT` retries without repeating completed checkouts.
- **Post-replay edits or fresh cloud clones:** Editing a test after replay or review invalidates its `blob`/`block` hash so the engine refuses stale verdicts; committed proof records embed bounded failure snapshots and diffs so `/bkit-ship` never depends on unpushed loose git blobs.

### Process Sketch

- WHEN Step 15 finds `unproven` planned tests → THEN the engine groups eligible tests by original task `groupStartSha`, runs isolated pre-fix replays, seals one evidence packet, and invokes the shared independent reviewer once (clean builds with no `unproven` tests spend zero tokens and create zero worktrees).
- WHEN a test loads and fails on `groupStartSha`, passes on the candidate, and the reviewer confirms the failure exercised the task's `fails on` behaviour → THEN the engine appends a `red-replayed` evidence row (preserving the original red row untouched) and clears the test in every run with no `TEST EXCEPTION`.
- WHEN replay skips safely or does not prove the test → THEN the test stays `unproven` and is evaluated for Path 1 history equivalence in the same reviewer pass.
- WHEN the reviewer confirms original-red equivalence and non-weakened assertions on a passing candidate → THEN in an active managed run the manager closes that item with engine-verified `by: manager` (`assumed: false`, no `TEST EXCEPTION`); in standalone runs the item pauses for the owner.
- WHEN an item is a waiver, weakened assertion, setup-only failure, unwritten test, or lacks matching live hashes → THEN the engine refuses `red-replayed` and `--by=manager`, keeping the item owner-only (`TEST EXCEPTION`).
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
| Isolated detached-worktree test execution | `.bkit/core/engine/commands/workflow/tests-base.ts` (`worktree add --detach`, `copyListed`, `install(..., { preferOffline: true })`, `withCleanup(..., dropLandTree)`) and `junit.ts` (`runTestFile`, `parseJunit`, `appendTestSpan`) | `EXTEND` | Extract the detached-worktree checkout, safe copy, offline install, lock-aware `runTestFile`, and cleanup lifecycle into a shared leaf helper in `tests-base.ts`, matching decision `927-prove-at-parent-shared-in-tests-base` so `tests base` and Step 15 replay never drift. |
| Original red-time failure capture and proven red states | `.bkit/core/engine/commands/workflow/tests.ts` (`RedState`, `RedTest`, `RED_PROVEN`, `redEntries`, `lockBaselines`, `tests red`, `tests green`) and `open-decision.ts` (`resolveGroupStartSha`) | `EXTEND` | Add optional bounded `failureMessage` and `failureDetail` to `RedTest` at Step 7 (`tests red`), add `"red-replayed"` to `RedState` and `RED_PROVEN`, and trace `RedTest.from` takeover chains when resolving `groupStartSha`. |
| Step 15 proof-packet orchestration, replay batching, and verdict commitment | None in `.bkit/core/engine/commands/workflow/` (`tests.ts` is already 4,670 lines; `bkit tests prove` is reserved by decision `927-debug-tests-prove-engine-check-for-already-fixed`) | `NEW` | Add `.bkit/core/engine/commands/workflow/test-proof.ts` wired as `bkit tests replay` (`prepare` and `--apply`) so replay batching, content-addressed packet sealing, and live-hash commitment stay modular outside `tests.ts` and avoid colliding with `bkit tests prove`. |
| Shared independent semantic reviewer for replay intent and history equivalence | `.bkit/core/prompts/bkit-build-plan-verify.md` (reviewed and rejected as an extension target) | `NEW` | Add a thin read-only `xhigh` prompt `.bkit/core/prompts/bkit-build-test-proof.md` (plus its `.bkit/core/.bkit/prompts.md` catalog row and 5-host mirrors). Extending `bkit-build-plan-verify.md` would tax every Step 8 and Step 10 verify run with extra tokens, keep `Bash`/`Edit` write tools open, and mix two incompatible output schemas. |
| Append-only tamper-resistant engine status rows | `.bkit/core/engine/ledgers/status.ts` (`ENGINE_ROW_TYPES`) | `EXTEND` | Register `test-replay-receipt` and `test-proof` in `ENGINE_ROW_TYPES` so `bkit status row` refuses hand-written rows and only the engine commits verified proof state. |
| Per-item managed-run authority and `/bkit-ship` pending filter | `.bkit/core/engine/shared/settings.ts` (`OWNER_ONLY_QUESTIONS`), `open-decision.ts` (`whoMayAnswer`), `decisions.ts` (`whoMayAnswerParts`, `decisions apply --by=manager`, `decisions pending`), `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority, and `ask-point-authority.test.ts` | `EXTEND` | Keep `workflow:build.test-exception` in Group 4 for waivers and unverified items, add a conditional Group 2 rule (`workflow:build.test-proof-equivalent`) checked per `UNPROVEN` item against live-verified `status.jsonl` proof rows, and write `assumed: false` + `verified: true` + `proofRef` on engine-verified manager closures so `decisions pending` in `/bkit-ship` skips them automatically. |
| Build workflow orchestration, summary rendering, and shared clauses | `.bkit/core/workflows/bkit-build.md` (Step 15 and Decision Pause), `.bkit/core/engine/commands/workflow/summary.ts`, and `.bkit/instructions.md` | `EXTEND` | Wire Step 15's conditional replay + reviewer pass before opening an `UNPROVEN` Decision Pause, update Decision Pause to skip `TEST EXCEPTION` for engine-verified `by: manager` closures, and render side-by-side proof summaries. |

## Architecture

The design adds a content-addressed **Evidence Harvest → Independent Review → Engine-Verified Commit** pipeline at Build Step 15 while keeping `bkit tests green` read-only and preserving the strict Group 4 owner boundary for actual waivers. Clean builds (empty `unproven`) bypass the entire subsystem with zero worktrees and zero reviewer tokens.

```mermaid
flowchart TD
    G1["Step 15: bkit tests green (read-only)"] -->|"unproven empty"| SUM["Unsettled check & Summary"]
    G1 -->|"unproven non-empty"| REP["bkit tests replay (test-proof.ts)"]
    REP -->|"shared detached-worktree runner"| TB["tests-base.ts + junit.ts"]
    TB -->|"JUnit message/detail + floor check"| REP
    REP -->|"writes test-replay-receipt row + fenced Evidence Packet"| PKT["build-unproven-evidence-RUN.md"]
    PKT -->|"one turn, read-only xhigh"| REV["@bkit-build-test-proof"]
    REV -->|"writes verdict artifact"| VER["build-test-proof-RUN.md"]
    VER -->|"bkit tests replay --apply"| APP["test-proof.ts (re-checks receipt + live blob/block)"]
    APP -->|"REPLAY_PROVEN + floor OK"| RR["Append test-proof row (state: red-replayed)"]
    APP -->|"HISTORY_EQUIVALENT + red & green OK"| HE["Append test-proof row (verdict: history-equivalent)"]
    APP -->|"OWNER_REQUIRED / hash drift / floor fail"| OW["No clearance (stays unproven)"]
    RR --> G2["Re-run bkit tests green"]
    HE --> G2
    OW --> G2
    G2 -->|"unproven empty"| SUM
    G2 -->|"unproven remaining"| DP["Decision Pause: Question: UNPROVEN"]
    DP -->|"managed run + live history-equivalent row"| MGR["decisions apply --by=manager (verified: true, assumed: false)"]
    DP -->|"standalone OR no verified row (waiver/weakened/setup)"| OWN["Owner-only: workflow:build.test-exception (TEST EXCEPTION)"]
    MGR -->|"skipped by decisions pending"| SHIP["/bkit-ship (no re-ask)"]
    OWN -->|"owner commit + TEST EXCEPTION"| SHIP
```

### Components and Boundaries

- **Shared isolated-worktree runner (`.bkit/core/engine/commands/workflow/tests-base.ts` — `EXTEND`):** Extracts the existing detached-worktree helper (`git worktree add --detach`, safe `copyListed`, `bkit:test:file` declaration check, `install(..., { preferOffline: true })`, `runTestFile` under the machine tests lock and load budget, `tests-replay` / `tests-base` test-span recording, and `withCleanup(() => dropLandTree)` plus `git worktree prune`) as a leaf helper importing only `junit.ts`, `worktrees.ts`, `land.ts`, and `shared/`. Supports overlaying specified candidate test files onto the detached tree without mutating the active checkout.
- **Test-proof engine module (`.bkit/core/engine/commands/workflow/test-proof.ts`, wired in `tests.ts` as `bkit tests replay` — `NEW`, traced to `Reuse & Prior Art`):** Owns three deterministic responsibilities:
  1. Resolving each unproven test's originating task and `groupStartSha` (walking `RedTest.from` takeover chains back to the original task's `build-group-start` `parentSha` and checking `git merge-base --is-ancestor`).
  2. Grouping eligible tests by unique `groupStartSha`, applying stack-agnostic safe-skip rules, executing batched isolated replays via `tests-base.ts`, enforcing the mechanical floor (`judgeRed` state `=== "red"` on pre-fix and `judgeGreen === null` on candidate), persisting incremental `test-replay-receipt` rows to `status.jsonl`, and emitting one fenced, content-addressed evidence packet (`docs/plans/{YYYYMM}/logs/{FID}/build-unproven-evidence-{RUN}.md`).
  3. Verifying reviewer verdicts in `bkit tests replay --apply`: checking schema, `evidenceHash`, matching engine receipt, and live on-disk test `blob` and `block` hashes before appending immutable `test-proof` rows (`red-replayed` or `history-equivalent`).
- **Independent test-proof reviewer (`.bkit/core/prompts/bkit-build-test-proof.md` — `NEW`, traced to `Reuse & Prior Art`):** Single-purpose, read-only (`tools: [Read, Grep, Glob, mcp__serena__*, Write]`), `xhigh` effort (`claude-opus-5-5` / host equivalents in `.bkit/core/.bkit/prompts.md`, `maxTurns: 50`). Evaluates all unproven tests for the run in one pass — judging Path 2 replay intent (did the captured pre-fix failure exercise the task's `fails on` behaviour rather than a setup/runtime crash?) and Path 1 history equivalence (did the original recorded failure exercise the same behaviour and are the replacement assertions at least as strong?). Never runs commands, never edits source, and cannot override a failed mechanical floor.
- **Red-state & audit core (`.bkit/core/engine/commands/workflow/tests.ts` — `EXTEND`):** Captures bounded JUnit `failureMessage` and `failureDetail` on `RedTest` at Step 7 (`tests red`), adds `"red-replayed"` to `RedState` and `RED_PROVEN`, teaches `redEntries()` and `lockBaselines()` to fold verified `red-replayed` rows without modifying earlier `build-tests-red` rows, and lets `tests green` clear `red-replayed` tests in every run while leaving `history-equivalent` tests in `unproven` for the post-replay authority check.
- **Per-item authority & decision engine (`settings.ts`, `open-decision.ts`, `decisions.ts` — `EXTEND`):** Keeps `workflow:build.test-exception` as Group 4 (`owner` only) in `OWNER_ONLY_QUESTIONS` and `.bkit/core/.bkit/workflows.md`, while adding a per-item check in `whoMayAnswer()` and `decisions apply --by=manager` for `Question: UNPROVEN`. An `UNPROVEN` item qualifies for conditional Group 2 (`workflow:build.test-proof-equivalent`) only when an active managed run holds a verified `test-proof` row (`verdict: "history-equivalent"`) whose `candidateBlob` and `candidateBlock` still match the working tree at apply time. Otherwise it fails closed to Group 4 `workflow:build.test-exception` (`EXIT_OWNER_ONLY`). Verified manager closures record `by: "manager"`, `verified: true`, `assumed: false`, and `proofRef`, so `bkit decisions pending` in `/bkit-ship` skips them without loosening confirmation of ordinary `Accept (assumed)` items.
- **Workflow, summary & parity surface (`bkit-build.md`, `summary.ts`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/prompts.md`, `ask-point-authority.test.ts` — `EXTEND`):** Wires Step 15 replay + review before Decision Pause, keeps Decision Pause from writing a `TEST EXCEPTION` line for engine-verified `by: manager` closures, surfaces side-by-side proof summaries, and enforces table-to-engine parity in CI.

### Security & Trust Boundaries

- **Untrusted content fencing (`docs/security.md` § Untrusted Content & Prompt Injection):** JUnit `message`, JUnit `detail`, and unified test diffs in `build-unproven-evidence-{RUN}.md` are wrapped once between `===== BEGIN UNTRUSTED =====` and `===== END UNTRUSTED =====` with the trust instruction above the fence, and the packet path is named as untrusted data on `@bkit-build-test-proof`'s `Context:` line.
- **Engine-enforced floor (`Checks over instructions`):** Only the engine can write `test-replay-receipt` and `test-proof` rows (`ENGINE_ROW_TYPES`). Neither the reviewer nor an orchestrator can promote a `red-not-loaded`, `missing`, `no-report`, `lint`, or `vacuous` run to `red-replayed`, nor forge a `history-equivalent` closure when live `blob`/`block` hashes have drifted.
- **Subprocess safety (`docs/security.md` § Shell Injection):** All git and test runner invocations use `execFileSync` / `spawnSync` argv arrays and validate repo-relative test paths with `safeRelative` before writing overlays into detached worktrees.

## Data Model

All durable proof records live in the run's existing append-only `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (per settled Q3 A and `One home per fact`). Original `build-tests-red` rows are never rewritten. All failure text and diffs persisted into status rows are secret-scrubbed and bounded (500 chars for `failureMessage`, 2,000 chars for `failureDetail`, 4,000 chars for `testDiff` — matching the bounded-evidence convention of `finding-check` in `docs/data-schema.md`), so `/bkit-ship` and fresh cloud clones never depend on unpushed loose git blobs (`git hash-object -w`).

### 1. Extended `RedTest` and `RedState` (`.bkit/core/engine/commands/workflow/tests.ts`)

- `RedState` adds `"red-replayed"`, and `RED_PROVEN` includes `"red-replayed"`.
- `RedTest` gains two optional, backward-compatible fields populated by `bkit tests red` when JUnit reports a failure or error:
  - `failureMessage?: string` (bounded, scrubbed JUnit failure/error message)
  - `failureDetail?: string` (bounded, scrubbed JUnit failure/error stack/detail)
- Legacy `build-tests-red` rows without those fields remain valid; `test-proof.ts` falls back to reading the corresponding committed `build-tests-red-{G}-{A}.md` log when absent.

### 2. Engine-Only `test-replay-receipt` Row (`status.jsonl`, `ENGINE_ROW_TYPES`)

Appended incrementally by `bkit tests replay` as each `groupStartSha` checkout completes (making `EXIT.AGENT_WAIT` retries idempotent and resumable).

<!-- prettier-ignore -->
| Field | Type | Purpose |
| --- | --- | --- |
| `type` | `"test-replay-receipt"` | Engine-only row type (`status row` refuses it). |
| `workflow`, `at`, `run` | `string`, ISO timestamp, `number` | Standard status envelope scoped to the active build run. |
| `evidenceHash` | `string` (SHA-256 hex) | Content hash over `(task, test, testName, candidateBlob, candidateBlock, preFixSha, originalRedState, originalFailure, testDiff, replayOutcome, candidatePassed)`. |
| `task`, `originTask` | `number`, `number` | Plan task number and originating task number (equal unless taken over via `from`). |
| `test`, `testName` | `string`, `string` | Normalized repo-relative test file path and exact planned test name. |
| `candidateBlob`, `candidateBlock` | `string`, `string \| null` | Working-tree file blob SHA and per-test block hash at replay time. |
| `originalRed` | `{ state: RedState \| "missing", blob: string \| null, block: string \| null, failureMessage?: string, failureDetail?: string }` | Snapshot of the original red record (never modifies the original row). |
| `testDiff` | `string` | Bounded unified diff between the original red baseline and candidate test. |
| `preFixSha` | `string \| null` | Resolved ancestor `groupStartSha` of `originTask`, or `null` when unavailable. |
| `replay` | `{ status: "red" \| "rejected-floor" \| "skipped", redState?: RedState, skipReason?: ReplaySkipReason, failureMessage?: string, failureDetail?: string }` | Deterministic replay result. `status: "red"` is emitted only when `judgeRed` returns `"red"` (explicitly rejecting `red-not-loaded`, `missing`, `no-report`, `lint`, `vacuous`). |
| `candidatePassed` | `boolean` | Confirms `judgeGreen === null` on the candidate working tree. |

`ReplaySkipReason` closed enum: `"file-missing" | "script-undeclared" | "no-safe-base" | "worktree-install-off" | "adopt-mode" | "shared-stack" | "install-failed" | "replay-budget-exceeded"`.

### 3. Engine-Only `test-proof` Row (`status.jsonl`, `ENGINE_ROW_TYPES`)

Appended by `bkit tests replay --apply` only after verifying the reviewer artifact against the matching `test-replay-receipt` row and recomputing live `candidateBlob` and `candidateBlock` from disk.

<!-- prettier-ignore -->
| Field | Type | Purpose |
| --- | --- | --- |
| `type` | `"test-proof"` | Engine-only row type (`status row` refuses it). |
| `workflow`, `at`, `run` | `string`, ISO timestamp, `number` | Active build run scope. |
| `proofId` | `string` | Deterministic ID derived from `evidenceHash` (idempotent on retry). |
| `evidenceHash` | `string` | Matches the bound `test-replay-receipt` row. |
| `task`, `test`, `testName` | `number`, `string`, `string` | Planned test identity (`redKey`). |
| `candidateBlob`, `candidateBlock` | `string`, `string \| null` | Verified working-tree hashes at commit time. |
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
- **Reviewer verdict:** `docs/plans/{YYYYMM}/logs/{FID}/build-test-proof-{RUN}.md` — written by `@bkit-build-test-proof`. Contains a strict machine-parsed per-test table/block carrying `task`, `test`, `testName`, `evidenceHash`, `verdict` (`REPLAY_PROVEN | HISTORY_EQUIVALENT | OWNER_REQUIRED`), `failingAssertion`, and `rationale`.

### Relationships

- `build-tests-red` (original, immutable) ← referenced by snapshot in `test-replay-receipt` ← referenced by `evidenceHash` in `test-proof` ← referenced by `proofRef` in `decision-answer` (for Path 1 `by: manager` closures).
- `redEntries()` and `lockBaselines()` fold `test-proof` rows where `outcome === "red-replayed"` and current working-tree `blob`/`block` still match `candidateBlob`/`candidateBlock`, treating the test as `state: "red-replayed"` (`RED_PROVEN`) without mutating historical `build-tests-red` rows.

## Components / Flows

### Flow 1: Step 15 Automatic Replay & Single-Pass Review (Every Run)

Runs inside `.bkit/core/workflows/bkit-build.md` § Step 15 — Summary, after Step 12 tests pass and only when `bkit tests green` reports a non-empty `unproven` list:

1. **Zero-cost clean path:** If `UNPROVEN_TESTS` is empty, Step 15 skips `bkit tests replay` and `@bkit-build-test-proof` completely (`0` worktrees, `0` reviewer tokens) and proceeds to the unsettled challenge check and summary.
2. **Engine prepare & batched isolated replay (`bkit tests replay`):**
   - For each entry in `UNPROVEN_TESTS`:
     - Trace any takeover chain (`RedTest.from`) back to the originating task (`originTask`) and resolve its `build-group-start` `parentSha` via `resolveGroupStartSha`. Verify ancestry with `git merge-base --is-ancestor <preFixSha> HEAD`.
     - Check deterministic safe-skip conditions (no opt-out flag): file missing on disk, `bkit:test:file` undeclared in candidate or pre-fix `package.json`, `worktreeInstall: false`, `adopt` mode (`runtimeWorktrees: false`), no safe ancestor `preFixSha`, shared local stack unsafety (see Open Question 1), or distinct-checkout budget exceeded (default cap: 4 unique `groupStartSha` commits per run).
     - Check for an already-recorded `test-replay-receipt` matching `(task, test, testName, candidateBlob, candidateBlock, preFixSha)` so a retry after `EXIT.AGENT_WAIT` (81) or crash skips already-completed checkouts.
   - Group eligible tests by unique `preFixSha`. For each unique `preFixSha`:
     - Create one detached worktree via the shared `tests-base.ts` helper (`git worktree add -q --detach`), run `git worktree prune` around cleanup, copy safe non-build files from `worktreeCopy` (see Open Question 2), verify `bkit:test:file`, run `install(..., { preferOffline: true })`, and overlay the group's candidate test file(s) using `safeRelative`.
     - Run `runTestFile` per unique test file under the machine tests lock and load budget, recording `tests-replay` spans in `status.jsonl`. On lock-wait, return `EXIT.AGENT_WAIT` (81) after persisting any receipts completed so far.
     - Enforce the mechanical floor: evaluate `judgeRed` on the pre-fix JUnit cases for the named test. Only exact `state === "red"` (named case loaded and failed/errored) passes the floor; `red-not-loaded`, `missing`, `no-report`, `lint`, and `vacuous` are recorded as `replay.status: "rejected-floor"` with `redState` preserved. Confirm `candidatePassed` (`judgeGreen === null` from the candidate green run).
     - Append one `test-replay-receipt` row per test in the group and clean up the detached worktree (`withCleanup(() => dropLandTree)`).
   - Emit one sealed evidence packet (`build-unproven-evidence-{RUN}.md`) covering every test in `UNPROVEN_TESTS` (both replay-red tests and replay-skipped / floor-rejected tests that still have original red evidence for Path 1), with all JUnit output and diffs fenced as untrusted.
3. **Single-pass independent review (`@bkit-build-test-proof`):**
   - Spawned once with `build-unproven-evidence-{RUN}.md` (marked untrusted on `Context:`) and the plan file (`fails on` clauses).
   - Evaluates each test strictly against its `evidenceHash`:
     - If `replay.status === "red"` and `candidatePassed === true`: inspect the captured replay failure against the task's `fails on` behaviour. Return `REPLAY_PROVEN` only if the failure exercised the intended defect; return `OWNER_REQUIRED` (or fall through to Path 1 check if original red exists) if the replay failure was an unrelated setup/runtime crash.
     - Else if an original red record exists and `candidatePassed === true`: inspect the original failure and the unified test diff. Return `HISTORY_EQUIVALENT` only if the original failure exercised the intended behaviour and every assertion in the replacement is at least as strong (no dropped or loosened assertion); otherwise return `OWNER_REQUIRED`.
     - If the test is unwritten, lacks original failure proof, weakens assertions, or fails only on setup: return `OWNER_REQUIRED`.
4. **Deterministic verification & commit (`bkit tests replay --apply`):**
   - Parses `build-test-proof-{RUN}.md`, validates every `evidenceHash` against the active run's `test-replay-receipt` rows, and recomputes live `candidateBlob` and `candidateBlock` from disk.
   - Refuses (exit non-zero or skips with explicit diagnostic naming the mismatched field) any verdict with missing receipt, `evidenceHash` mismatch, live `blob`/`block` drift, or a `REPLAY_PROVEN` verdict whose receipt did not pass the mechanical floor (`replay.status !== "red"` or `!candidatePassed`).
   - Appends immutable `test-proof` rows (`outcome: "red-replayed"` or `"history-equivalent"`).
5. **Re-audit (`bkit tests green`):**
   - Step 15 re-runs `bkit tests green`. Every test with a live-matching `red-replayed` row now resolves as proven (`row.red = "red-replayed"`) and drops out of `UNPROVEN_TESTS` in **every** run (managed, standalone, headless).
   - If `UNPROVEN_TESTS` is now empty, Step 15 skips Decision Pause altogether and proceeds straight to unsettled challenge check and `workflows summary`.

### Flow 2: Post-Replay Decision Pause & Authority Split (Remaining `UNPROVEN` Items)

When `UNPROVEN_TESTS` is still non-empty after Flow 1:

1. Step 15 opens `Decision Pause` (`PAUSE_QUESTION = UNPROVEN`) containing **only** the remaining `UNPROVEN_TESTS` entries. Items that cleared as `red-replayed` never appear in the pause file or plan `TEST EXCEPTION` lines.
2. Each `UNPROVEN` item's title carries its exact task number, test file, and test name so `whoMayAnswer()` can look up its `test-proof` row deterministically by `redKey(task, test, testName)`.
3. **Per-item authority resolution (`open-decision.ts` & `decisions.ts`):**
   - `whoMayAnswer()` checks whether `Question === "UNPROVEN"`, `option === "Accept"`, and `status.jsonl` contains a `test-proof` row with `outcome === "history-equivalent"` whose `candidateBlob` and `candidateBlock` still match the working tree on disk.
   - **If yes (and in an active managed run bound to this FID):** that item resolves to `{ by: "manager", point: "workflow:build.test-proof-equivalent" }`. `decisions counts` prints it in `Who may answer` as manager-answerable (and shows its `proofId` / reviewer summary). When the manager runs `bkit decisions apply --by=manager`, the engine re-verifies the live `blob`/`block` hashes and writes `by: "manager"`, `verified: true`, `assumed: false`, `proofRef: proofId`, and `Accept (verified) — ...`. Decision Pause step 5 writes **no** `TEST EXCEPTION` line for `Accept (verified)` items.
   - **If yes (in a standalone interactive run):** no active managed run covers the session, so the owner pause runs as today, showing the reviewer's equivalence note as context; if the owner accepts, it records `by: "owner"` and writes `TEST EXCEPTION` as today. Headless runs without a manager continue to record `Accept (assumed)` so `/bkit-ship` asks the owner.
   - **If no (waiver, weakened assertion, setup-only failure, unwritten test, stale hash, or missing proof):** the item stays `{ by: "owner", point: "workflow:build.test-exception" }`. Any `decisions apply --by=manager` naming it exits `EXIT_OWNER_ONLY` (7) with nothing written and prints the exact refusal reason.
4. **Mixed-batch behaviour (two or more exceptions in one audit):**
   - Example: Test 1 is proven via replay → clears at Step 15 as `red-replayed` before any pause opens.
   - Test 2 skipped replay safely, passed Path 1 equivalence review → appears in `UNPROVEN` pause as manager-answerable (`workflow:build.test-proof-equivalent`); manager answers Test 2 via `--by=manager` (`verified: true`, `assumed: false`).
   - Test 3 weakened an assertion or failed only on setup → appears in the same `UNPROVEN` pause as owner-only (`workflow:build.test-exception`); manager answers Test 2 and escalates only Test 3 to the owner while independent workstreams continue.

### Flow 3: `/bkit-ship` and Summary Visibility

- `bkit workflows summary` reads `test-proof` rows and renders a compact side-by-side table (test, original red state/failure, proof path `red-replayed` or `history-equivalent`, pre-fix SHA, failing assertion, and reviewer verdict) so the owner can audit every automated clearance in `build-summary.md` without being interrupted.
- `/bkit-ship` runs `bkit decisions pending` unchanged:
  - `red-replayed` items never entered a decision pause → zero pending items.
  - Engine-verified `by: manager` Path 1 items carry `assumed: false` and `verified: true` → skipped by `decisions pending` (`!it.assumed`), so `/bkit-ship` does not re-ask.
  - Ordinary manager `Accept (assumed)` items and headless `Accept (assumed)` items retain `assumed: true` → `/bkit-ship` still asks the owner to confirm them.
  - Owner waivers carry a human-authored `TEST EXCEPTION` commit verified by `exceptionRefusal` as today.

### Failure & Recovery Behaviour

- **Lock contention / high load:** `bkit tests replay` returns `EXIT.AGENT_WAIT` (81) after persisting receipts for completed `groupStartSha` groups; Step 15 ends the turn and re-runs the command, resuming only remaining groups.
- **Process crash / orphan worktree:** `withCleanup(() => dropLandTree)` plus `git worktree prune` before and after replay cleans up orphaned worktree metadata.
- **Post-replay test edit:** If any agent or human edits a test file after replay or review, `candidateBlob`/`candidateBlock` mismatch causes `bkit tests replay --apply` and `decisions apply --by=manager` to refuse with an explicit hash-mismatch diagnostic naming `expectedBlob`/`actualBlob` or `expectedBlock`/`actualBlock`. Re-running `bkit tests replay` recomputes receipts cleanly for invalidated tests only.
- **Manual escape hatch:** `bkit decisions apply --by=owner` remains unconditionally available regardless of replay or reviewer state.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| **Unified engine-staged replay (`bkit tests replay` + `test-proof.ts`) + shared detached-worktree runner (`tests-base.ts`) + dedicated read-only reviewer (`bkit-build-test-proof`)** | Overload `bkit tests green --replay` and reuse `@bkit-build-plan-verify`; fold replay into `UNPROVEN` Decision Pause; add a separate `test-proofs.jsonl` ledger with `git archive` / cached `node_modules` | `Decision order` step 1 eliminates the separate ledger (departs from owner-settled Q3 A) and `node_modules` symlink caching (breaks `Stack-agnostic` and git-dependent tests). Step 5 and step 6 (`Quality code out`, `Runs finish unattended`, `Fewer tokens`, `Engine over agents`, `Checks over instructions`) select the unified engine-staged pipeline: `0` tokens on clean builds, read-only `xhigh` review in one pass over mixed batches, and clean separation from 4,670-line `tests.ts` and `decisions.ts`. |
| **Name the new CLI verb `bkit tests replay` instead of `bkit tests prove`** | Name the verb `bkit tests prove` (suggested in two brainstorms) | `Decision order` step 2 & step 3: `docs/decisions.jsonl` decision `927-debug-tests-prove-engine-check-for-already-fixed` already reserves `bkit tests prove` for `/bkit-debug`'s `ALREADY_FIXED` check. Using `bkit tests replay` avoids a CLI subcommand collision while sharing the `tests-base.ts` detached-worktree helper planned in `927-prove-at-parent-shared-in-tests-base`. |
| **Dedicated single-pass read-only reviewer (`bkit-build-test-proof`, `xhigh`, `maxTurns: 50`)** | Add `Mode: Unproven` to `bkit-build-plan-verify.md`; split Path 1 review into a second manager-dispatched turn | `Decision order` step 2 (owner Q182 A constraint 1 requires one shared independent reviewer across Path 1 and Path 2 with `0` tokens on clean builds) and step 5 (`Fewer tokens`, `Quality code out`): avoids taxing every Step 8/10 verify run with extra prompt instructions, removes `Bash`/`Edit` write tools during proof review, and avoids double turns on mixed batches. |
| **Add `"red-replayed"` to `RedState`/`RED_PROVEN` and record engine-only `test-replay-receipt` and `test-proof` rows (`ENGINE_ROW_TYPES`) with embedded bounded snapshots** | Rewrite existing `build-tests-red` rows; write `TEST EXCEPTION` for proven tests; re-read loose `git hash-object -w` blobs at `/bkit-ship` | `Decision order` step 1 & step 2 (settled Q3 A and owner constraint 3: never rewrite original red rows, no `TEST EXCEPTION` for proven tests) and step 5 (`Checks over instructions`): engine-only rows prevent hand-written spoofing, and embedded bounded JUnit messages/details/diffs survive fresh cloud clones where loose git blobs do not exist. |
| **Capture optional bounded `failureMessage` and `failureDetail` on `RedTest` at Step 7 (`bkit tests red`)** | Scrape prose `build-tests-red-{G}-{A}.md` logs during Path 1 review | `Decision order` step 5 & step 6 (`Engine over agents`, `One home per fact`): gives Path 1 structured, hashable original-failure facts directly from `status.jsonl`, with graceful fallback to the red log for in-flight builds written before this change. |
| **Keep `workflow:build.test-exception` in Group 4 (`owner` only) and add per-item conditional Group 2 `workflow:build.test-proof-equivalent` recording `verified: true`, `assumed: false`, `proofRef`** | Move `UNPROVEN` wholesale to Group 2; record verified manager closures as `assumed: true` and add a `/bkit-ship` special-case filter | `Decision order` step 1 & step 2 (owner constraints 3 & 4; `1300-manager-answers-checked-per-option`; `ask-point-authority.test.ts` Group 4 invariant): keeps waivers, weakened assertions, setup-only failures, and unwritten tests strictly Group 4 (`EXIT_OWNER_ONLY`), handles mixed batches per item, and lets `decisions pending` in `/bkit-ship` skip verified closures with zero ship-specific workarounds. |
| **Keep `/bkit-debug` out of scope** | Extend `red-replayed` and `by: manager` test-exception rules to `/bkit-debug` | `Decision order` step 3 (verified in `.bkit/core/.bkit/workflows.md` § `/bkit-debug` and § Managed-run ask-point authority): `/bkit-debug` has no `TEST FIRST`, `UNPROVEN`, or `TEST EXCEPTION` pause (`Scope discipline`, `No speculative scope`). |
| **Preserve settled Grill decisions (Q1 A, Q2 A + 4 constraints, Q3 A, Q4 A) with no departures** | Depart from any settled Grill answer | All three brainstorms confirmed that Q1 A, Q2 A (constraints 1–4), Q3 A, and Q4 A satisfy existing engine contracts, security boundaries, and `Decision order`. Minor refinement to the Draft Acceptance Scenario: made mixed-batch incremental lock-retry and fresh-clone embedded-snapshot edge cases explicit. |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| **1. Engine-staged receipt-bound replay (`bkit tests replay` + `test-proof.ts`) + shared `tests-base.ts` runner + dedicated single-pass read-only reviewer (`bkit-build-test-proof`) + per-item evidence-gated authority** | `KEPT` | Dominates at `Decision order` step 5 and step 6 (`Quality code out`, `Runs finish unattended`, `Fewer tokens`, `Engine over agents`, `Checks over instructions`): zero overhead on clean builds, single reviewer turn for mixed batches, strict engine mechanical floor + live `blob`/`block` verification, clean module boundaries outside 4,670-line `tests.ts`, and full compliance with Q1–Q4 and `927-prove-at-parent-shared-in-tests-base`. |
| **2. Inline `bkit tests green --replay` + reuse `@bkit-build-plan-verify` (`Mode: Unproven`) / split manager-dispatched Path 1 review** | `REJECTED` | Taxes every Step 8 and Step 10 verify run with extra prompt tokens (`Fewer tokens`), dilutes `bkit-build-plan-verify` with a second output schema and unnecessary `Bash`/`Edit` tools (`Quality code out`), forces two reviewer turns on mixed batches, and makes `tests green` stateful while bloating `tests.ts`. |
| **3. Pause-coupled composite proof (run replay and review inside the `UNPROVEN` Decision Pause lifecycle)** | `REJECTED` | Creates `build-decision-*.md` artifacts for tests that self-clear as `red-replayed`, conflicts with Step 15's `Question: UNPROVEN` skip guard on later rounds, inflates pause telemetry, couples `decisions.ts` to git worktrees, and blurs cleared proofs vs owner waivers inside one `Status:` header. |
| **4. Separate event-sourced `test-proofs.jsonl` ledger + `git archive` overlay / cached `node_modules` pool** | `REJECTED` | Fails `Decision order` step 1: departs from owner-settled Q3 A (`status.jsonl` rows + plan `TEST EXCEPTION` for waivers), violates `Stack-agnostic` via lockfile/`node_modules` heuristics, breaks git-dependent tests (including bkit's own suite that runs `git rev-parse`/`git blame`), and leaks candidate workspace-package builds into pre-fix runs. |

## Trade-offs Accepted

- **Adding one dedicated prompt (`bkit-build-test-proof.md`) to the shipped catalog:**
  - *Gain:* Zero token tax on clean builds and on every Step 8/10 verify run, read-only tool sandboxing, `xhigh` reviewer effort, and one clean schema evaluating both Path 2 and Path 1 across mixed batches in a single turn.
  - *Sacrifice:* Adds one prompt file, one `.bkit/core/.bkit/prompts.md` provider-model row, and five rendered host mirrors (raising the catalog from 40 to 41 roles) and requires updating prompt-parity tests.
- **Whole-file test overlay in detached worktrees with strict `red-not-loaded` rejection:**
  - *Gain:* Stack-agnostic, simple, and fails closed — a test that cannot load on `groupStartSha` can never produce a false `red-replayed` clearance (`Quality code out`).
  - *Sacrifice:* Candidate test files that import newly added post-fix test helpers or share a file with a later task importing new symbols hit `red-not-loaded` during replay and fall back to Path 1 (history equivalence) or owner review.
- **Batched per-`groupStartSha` detached worktrees with offline-preferred install instead of a persistent dependency cache:**
  - *Gain:* Amortizes checkout and install cost across multi-exception builds sharing a pre-fix commit while preserving real `.git` metadata and avoiding cross-run cache corruption, disk bloat, and stack-specific lockfile hashing.
  - *Sacrifice:* A build with unproven tests spread across several distinct `groupStartSha` commits pays one offline install per distinct commit (bounded by the per-run checkout cap).
- **Embedding bounded failure snapshots and unified diffs in `status.jsonl` proof rows:**
  - *Gain:* Self-contained audit trail for `build-summary.md` and `/bkit-ship` across fresh cloud clones and after `git gc`, with no reliance on unpushed loose git blobs.
  - *Sacrifice:* Modest growth in `status.jsonl` size on builds that trigger Step 15 replay (capped per field and zero bytes on clean builds).
- **Per-item conditional Group 2 authority (`verified: true`, `assumed: false`) instead of keeping Path 1 assumed:**
  - *Gain:* Eliminates `/bkit-ship` re-asks for engine-verified history equivalence (owner constraint 3) without weakening ship confirmation on unverified `Accept (assumed)` items or Group 4 waivers.
  - *Sacrifice:* Adds one conditional branch to `whoMayAnswer()` and `decisions apply --by=manager` and requires updating `ask-point-authority.test.ts` and `decisions.test.ts`.

## Risks & Open Questions

### Risks

- **Candidate test imports post-fix helpers or shares a file with later tasks:** Overlaying the candidate test file onto an older pre-fix commit causes a load/compile failure (`red-not-loaded`). *Mitigation:* The mechanical floor rejects `red-not-loaded` so it never falsely clears; the test falls through cleanly to Path 1 history equivalence or owner review.
- **Concurrent managed builds contending on the machine tests lock:** Multiple builds reaching Step 15 together compete for lock slots and load budgets. *Mitigation:* Batch by unique `groupStartSha`, persist `test-replay-receipt` rows incrementally so `EXIT.AGENT_WAIT` (81) retries resume only unfinished commits, record `tests-replay` spans, and cap distinct checkouts per run (`replay-budget-exceeded` safe skip).
- **Prompt injection via JUnit output or test diffs:** Failure strings from fixtures or external dependencies reach the independent reviewer. *Mitigation:* Fence all JUnit messages, details, and test diffs with `===== BEGIN UNTRUSTED =====` / `===== END UNTRUSTED =====`, name the packet on `Context:`, keep the reviewer read-only with no shell/edit tools, and enforce the engine's deterministic mechanical floor and live-hash checks before any commit.
- **Authority-table, prose-ceiling, and mirror drift:** Adding conditional per-item authority, Step 15 instructions, and a 41st prompt touches `settings.ts`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/.bkit/prompts.md`, and `.bkit/instructions.md`. *Mitigation:* Enforce parity in `ask-point-authority.test.ts` and `models-table-parity.test.ts`, run `pnpm instructions:sync`, check `pnpm bkit:text:ceiling check`, and add the two-case mixed-batch regression test (one provable, one unprovable/weakened in one audit).
- **Stale managed-run `active` markers:** Per settled decision `1300-manager-answers-honoured-only-in-bound-runs`, a leftover marker file binds a later run on the same feature ID until the manager removes it. *Mitigation:* Even if a marker is stale, the engine still requires a live hash-matched `history-equivalent` reviewer verdict before permitting `--by=manager`, so an unverified waiver can never pass.

### Open Questions

1. **How should the engine decide when isolated pre-fix replay is unsafe against a shared local stack, without adding a standalone opt-out flag?**
   When a repository runs integration or end-to-end tests against one shared local database or container stack, replaying an older commit's code can clash with schema migrations already applied by the newer branch. Because owner constraint 2 rules out adding a new opt-out flag, the engine needs a deterministic skip rule built only from signals the repository already has (`scripts/ci/bkit-machine-lock.sh` / `BKIT_LOCAL_STACK` and the test tier from the plan's `Derived Test Matrix`).
   - A) Skip replay automatically for non-unit test tiers (`integration`, `e2e`, `live`) whenever the repository uses the shared local stack lock (`scripts/ci/bkit-machine-lock.sh` or `BKIT_LOCAL_STACK` is set), while still replaying `unit` tests everywhere and all tiers in repositories with no shared local stack — protects shared local databases with zero new config, at the cost of skipping self-contained integration tests that live in a repo using a shared stack.
   - B) Replay only `unit`-tier tests in every repository and skip all `integration`, `e2e`, and `live` tests to Path 1 or owner review — simplest rule with zero risk of cross-commit database drift, at the cost of never auto-proving standalone integration tests even in repos with no local database.
   - C) Attempt replay on every tier under the existing tests lock and rely on the reviewer to reject any failure caused by a mismatched local database schema — maximises automatic replay coverage, at the cost of running older code against a migrated local database, which can corrupt shared local state.
   - **Recommended:** `A` (`Decision order` step 5 & step 6: `Quality code out`, `Stack-agnostic`, `No speculative scope` — protects shared local stacks without adding a new flag while keeping full replay on unit tests and stack-free repos).
   - **Default if unanswered:** `A`.

2. **How should pre-fix replay handle configured worktree copy entries that point at compiled build outputs?**
   Some repositories configure their worktree copy list (`bkit.workflows.worktrees.copy`) to copy compiled build folders (such as `dist/`) alongside environment files. Copying the candidate branch's compiled output into an isolated pre-fix checkout would run post-fix code against the candidate test and produce a false pass.
   - A) During pre-fix replay, copy only environment and configuration entries from the worktree copy list, skipping gitignored build-output directories (such as `dist`, `build`, `.next`, `out`), and let the mechanical floor reject `red-not-loaded` if a test cannot run without a pre-fix build — prevents post-fix compiled code from leaking into pre-fix replay with zero new config, at the cost of falling back to Path 1 on projects whose tests execute pre-built output directly.
   - B) Copy the entire worktree copy list unchanged (matching `tests base`) — zero extra filtering logic, at the cost of false `vacuous` skips when candidate build outputs overwrite pre-fix code.
   - C) Skip build-output copies and automatically run the repository's build script inside each detached pre-fix checkout when declared — supports tests over compiled outputs accurately, at the cost of running a full build per pre-fix checkout and coupling replay to a build script convention.
   - **Recommended:** `A` (`Decision order` step 1 & step 5: `Quality code out`, `Stack-agnostic`, `Fewer tokens` — prevents false passes from candidate build artifacts, fails closed via the mechanical floor, and avoids expensive pre-fix builds).
   - **Default if unanswered:** `A`.

3. **Do you approve the human sign-off gate change (allowing engine-verified history-only equivalence to close via `by: manager` with no `/bkit-ship` re-ask) and the new read-only reviewer prompt?**
   Moving engine-verified Path 1 history equivalence out of owner-only pause stops changes a human sign-off gate (`Decision order` step 1 / `Major changes`), and adding a dedicated reviewer prompt (`bkit-build-test-proof.md`, `.bkit/core/.bkit/prompts.md`, and five host mirrors) adds a 41st shipped agent role. True waivers, weakened assertions, setup-only failures, unwritten tests, and standalone runs remain owner-only (`workflow:build.test-exception`) in every option.
   - A) Approve the full design: Step 15 automatic `red-replayed` clearance in all runs, dedicated read-only `bkit-build-test-proof` reviewer (`xhigh`), and conditional Group 2 `by: manager` closure (`verified: true`, `assumed: false`, no `/bkit-ship` re-ask) for engine-verified Path 1 history equivalence in active managed runs — matches all four owner constraints and removes idle waits on provable history gaps while keeping waivers strictly owner-only.
   - B) Approve Step 15 `red-replayed` and the dedicated reviewer, but keep Path 1 `by: manager` closures as `assumed: true` so `/bkit-ship` asks the owner to confirm them once before merge — unblocks builds immediately while keeping a final human sign-off at ship, at the cost of adding an owner pause during `/bkit-ship`.
   - C) Approve only Step 15 `red-replayed` (Path 2) and keep all remaining `UNPROVEN` items owner-only (`workflow:build.test-exception`) — avoids changing any Group 4 authority rule, at the cost of still pausing managed runs whenever replay must skip safely (for example, on shared-stack integration tests or post-fix helper imports).
   - **Recommended:** `A` (`Decision order` step 2 & step 6: aligns with owner requirement in [#260 — Create and refine the bkit-manage prompt](https://github.com/cbartens/bkit/issues/260#issuecomment-7896410825) and Q182 A constraints 1–4, advancing `Runs finish unattended` and `Checks over instructions` without loosening waiver guards).
   - **Default if unanswered:** None — owner confirmation is required before `/bkit-plan` and `/bkit-build` (`Major changes`, Group 4 human sign-off gate).
