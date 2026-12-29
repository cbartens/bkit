Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 5 deferral(s) from this run remain open

## Decisions Taken Without You

- `1369-step-15-engine-staged-replay-and-test-proof-verb`. Decided by step 5.
- `1369-dedicated-build-test-proof-reviewer-prompt`. Decided by step 5.
- `1369-engine-only-test-proof-status-rows-and-step-7-failure-capture`. Decided by step 5.
- `1369-replay-shared-stack-and-copy-filtering`. Decided by step 5.
- `1369-cycle-free-test-identity-leaf-and-block-first-hashing`. Decided by step 3.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1369-step-15-automatic/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1369-step-15-automatic/plan-v1-draft.md`, `docs/plans/202612/logs/1369-step-15-automatic/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1369-step-15-automatic/related-deferrals.md`, `docs/plans/202612/logs/1369-step-15-automatic/related-failures.md`, `docs/plans/202612/logs/1369-step-15-automatic/plan-related-issues.md` |
| plan-review | CONCERNS | 17 | 1 | `docs/plans/202612/logs/1369-step-15-automatic/plan-review-1.md`, `docs/plans/202612/logs/1369-step-15-automatic/plan-review-2.md`, `docs/plans/202612/logs/1369-step-15-automatic/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1369-step-15-automatic/plan-v2-reviewed.md`, `docs/plans/202612/logs/1369-step-15-automatic/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1369-step-15-automatic/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1369-step-15-automatic/plan-v1-draft.md`, `docs/plans/202612/logs/1369-step-15-automatic/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1369-step-15-automatic/related-deferrals.md`, `docs/plans/202612/logs/1369-step-15-automatic/related-failures.md`, `docs/plans/202612/logs/1369-step-15-automatic/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1369-step-15-automatic/plan-review-1.md`, `docs/plans/202612/logs/1369-step-15-automatic/plan-review-2.md`, `docs/plans/202612/logs/1369-step-15-automatic/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1369-step-15-automatic/plan-v2-reviewed.md`, `docs/plans/202612/logs/1369-step-15-automatic/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When a build finishes with a planned test that was rewritten or could not be proved failing in history, the build automatically replays the current test against the task's isolated pre-fix code and asks an independent reviewer to verify the captured failure so genuinely proven tests clear without interrupting anyone. Unsafe or unprovable tests skip cleanly and stay `unproven` for the existing Step 15 pause (managed-run Path 1 `by: manager` closure for remaining history-only gaps ships separately in follow-up Plan `P-2` / `WS-5`).

### Success Criteria

1. At Step 15 of every build (managed, standalone, and headless), each `unproven` planned test is automatically replayed against the original task's isolated `groupStartSha` and candidate; when the mechanical floor passes and `@bkit-build-test-proof` confirms the replay failure exercised the task's `fails on` behaviour, the engine records `red-replayed` with a side-by-side evidence row without rewriting the original red row.
2. Unsafe or impossible replays (missing test file, `bkit:test:file` undeclared, no safe `groupStartSha`, shared local stack for non-unit tiers, or timeout/lock refusal) skip cleanly with no opt-out flag and leave the test `unproven`.
3. `red-replayed` rows invalidate automatically on post-replay edits to the proven test and `/bkit-ship` reads verified `red-replayed` rows without re-asking the owner.

### Process Sketch

- **WHEN** Step 15 runs `bkit tests green` and `unproven` is empty **→ THEN** Step 15 skips `bkit tests replay` and `@bkit-build-test-proof` completely (`0` worktrees, `0` reviewer tokens) and proceeds to the unsettled challenge check and summary.
- **WHEN** Step 15 finds `unproven` planned tests **→ THEN** `bkit tests replay` groups eligible tests by each originating task's pre-renumbering `groupStartSha`, verifies the live candidate passes, runs bounded isolated pre-fix replays via `tests-base.ts`, writes incremental engine-only `test-replay-receipt` rows, and seals one untrusted-fenced evidence packet (`build-unproven-evidence-{RUN}.md`) for a single `@bkit-build-test-proof` pass.
- **WHEN** a test loads and fails on `groupStartSha` (`judgeRed === "red"`), passes on the candidate, and `@bkit-build-test-proof` returns `REPLAY_PROVEN` matching the receipt's `evidenceHash` and live on-disk hashes **→ THEN** `bkit tests replay --apply` appends an immutable `test-proof` (`outcome: "red-replayed"`) row without touching `build-tests-red`, Step 15 commits both proof artifacts via `steps finish --step=build-test-proof`, and re-running `bkit tests green` clears the test in every run with no `TEST EXCEPTION` and zero `/bkit-ship` re-asks.
- **IF** replay is unsafe or impossible (missing file, `bkit:test:file` undeclared, `worktreeInstall: false`, `adopt` mode, non-ancestor or missing `groupStartSha`, shared local stack on a non-unit tier, distinct-checkout budget exceeded, install failure, timeout/exit `124`, lock refusal `73`, `EXIT.AGENT_WAIT` retry cap exhaustion, or `red-not-loaded`/floor rejection) **→ THEN** the engine records the closed `ReplaySkipReason` or `rejected-floor` receipt with a `[bkit-tests]` diagnostic and leaves the test `unproven` (still emitting its original red evidence in the packet so `HISTORY_EQUIVALENT` rows can be recorded for follow-up `P-2` while staying `unproven` in `tests green`).
- **IF** `@bkit-build-test-proof` emits malformed output, hits turn-cap interruption, mismatches `evidenceHash`, or tries to promote a failed floor **→ THEN** `bkit tests replay --apply` exits `0`, refuses the affected test fail-closed (`unproven`), logs `[bkit-tests]` plus best-effort `.bkit/friction.jsonl` `tool-failure`, and Step 15 retries `@bkit-build-test-proof` at most once on `Interrupted review` or `repairable: true`.
- **IF** a proven test is edited after replay or review **→ THEN** its `candidateBlock` hash (or `candidateBlob` / `candidateFileSha256` when `candidateBlock === null`) drifts, invalidating the `red-replayed` row while leaving untouched sibling block-hashed proofs valid.

### Concrete Example

**Setup:** A developer runs `/bkit-build` (standalone, managed, or headless) on a feature branch where Task 2's planned unit test (`tests/foo.test.ts` `rejects expired token`) was rewritten after Step 7's red run, while Task 1's test already passed its red audit. Step 12 full tests pass and execution reaches Step 15.

**Steps:**

1. Step 15 runs `bkit tests green` → reports `unproven: [{ task: 2, test: "tests/foo.test.ts", name: "rejects expired token" }]`.
2. Step 15 runs `bkit tests replay` → resolves Task 2's pre-renumbering `build-group-start` ancestor `preFixSha`, confirms `tests/foo.test.ts` `rejects expired token` passes on the live candidate checkout, checks out `preFixSha` in a detached worktree via `tests-base.ts`, filters build outputs from `worktreeCopy`, runs offline-preferred install, overlays `tests/foo.test.ts`, runs `bkit:test:file`, confirms `judgeRed === "red"`, appends `test-replay-receipt` to `status.jsonl`, cleans up the worktree via `dropLandTree`, and writes `build-unproven-evidence-1.md`.
3. Step 15 records `bkit status invocation --step=build-test-proof`, seeds `build-test-proof-1.md` with a `PENDING` stub, and invokes `@bkit-build-test-proof` once with `build-unproven-evidence-1.md` marked untrusted on `Context:`.
4. `@bkit-build-test-proof` inspects the fenced pre-fix JUnit failure against Task 2's `fails on` clause and writes `REPLAY_PROVEN` with matching `evidenceHash`, `failingAssertion`, and `rationale` into `build-test-proof-1.md`.
5. Step 15 runs `bkit tests replay --apply` → verifies schema, `evidenceHash`, receipt floor, and live `candidateBlock` hash, appends an engine-only `test-proof` (`outcome: "red-replayed"`) row, commits both proof artifacts via `bkit steps finish --step=build-test-proof`, and re-runs `bkit tests green` → `unproven` is now empty.

**Outcome:** Step 15 skips Decision Pause with zero `TEST EXCEPTION` lines in the plan, `build-summary.md` displays the side-by-side `## Test Proofs` table, `outcome.build.testProof` records the replay and verdict counters in `.bkit/stats.jsonl`, original `build-tests-red` rows remain untouched, and `/bkit-ship` (`bkit decisions pending`) finds zero pending questions.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| **Unrelated original or replay failure (for example, a missing database column):** The original failure proves nothing about the intended behaviour, and a replay failure caused by an unrelated setup or runtime crash is rejected by the reviewer; only a replay failing on the task's intended `fails on` behaviour clears as `red-replayed`. | `@bkit-build-test-proof` emits `OWNER_REQUIRED`; `--apply` writes no clearance row, leaving the test `unproven` for owner review. |
| **Unsafe or impossible replay:** When the test file is missing, `bkit:test:file` is undeclared, `worktreeInstall` is off or install fails, no safe ancestor `groupStartSha` exists, an actual shared local stack (unnamed stack lock, not `--lock tests`) makes isolation unsafe, a replay install or test file times out or hits lock refusal / wait-budget limits, or the candidate test imports a post-fix helper (`red-not-loaded`), replay skips cleanly with no opt-out flag and leaves the test `unproven` for Path 1 or owner review. | `bkit tests replay` records the closed `ReplaySkipReason` (or `replay.status: "rejected-floor"` with `redState`) on `test-replay-receipt`, emits `[bkit-tests] replay skipped ...` or `replay floor rejected ...`, and leaves the test `unproven` in `bkit tests green` (with Path 1 `by: manager` closure deferred to `P-2` / `WS-5`). |
| **Later takeover task:** A test taken over from an earlier task replays against the originating task's `groupStartSha` (tracing takeover chains back to the original task's pre-renumbering `build-group-start` row), not against `dev` or the takeover group's start. | `test-proof.ts` walks `RedTest.from` chains to `originTask`, reads the recorded `group` on `originTask`'s own `build-tests-red` row, selects the immediately preceding `build-group-start` row, maps it via `resolveGroupStartSha`, and verifies `git merge-base --is-ancestor <preFixSha> HEAD`, safe-skipping to `no-safe-base` if missing or non-ancestor. |
| **Weakened or dropped assertion:** A replacement test that drops or loosens an assertion is rejected by the reviewer and remains owner-only (`TEST EXCEPTION`). | `@bkit-build-test-proof` emits `OWNER_REQUIRED`; no `test-proof` row is appended and the test stays `unproven`. |
| **Mixed batch and concurrent runs:** One audit containing both provable and unprovable exceptions settles the provable ones and surfaces only the unprovable ones to the owner; parallel builds contending on the machine-wide `tests` lock resume incrementally across bounded `EXIT.AGENT_WAIT` retries without repeating completed checkouts. | Replay-proven items clear as `red-replayed` before Decision Pause opens so only remaining `unproven` items enter the pause; `test-replay-receipt` rows persist per completed `preFixSha` so `EXIT.AGENT_WAIT` (81) retries skip finished checkouts and cap at 3 retries (`wait-budget-exceeded`). (Attended `--by=worker` blocking under `build.verify.ask: false` ships in `P-2` / `WS-5`.) |
| **Post-replay edits or fresh cloud clones:** Editing a proven test after replay or review invalidates its `candidateBlock` hash (or whole-file `candidateBlob`/`candidateFileSha256` hash when `candidateBlock` is null) so the engine refuses stale verdicts, while editing a sibling test in the same file leaves untouched block-hashed proofs intact; committed proof records embed secret-scrubbed bounded failure snapshots and diffs so `/bkit-ship` never depends on unpushed loose git blobs. | `redEntries()`, `lockBaselines()`, and `--apply` verify `candidateBlock` when non-null and fall back to `candidateBlob` + `candidateFileSha256` when `candidateBlock === null`, updating `newestBlob` alongside `build-tests-red` rows so `block === null` `red-replayed` baselines never drift back to older blobs. All persisted snapshots are scrubbed via `scrubSecrets` and capped at 500 / 2,000 / 4,000 chars. |
| **Hand-written spoofed status rows:** An agent or caller attempts `bkit status row --type=test-proof` or `--type=test-replay-receipt`. | `ENGINE_ROW_TYPES` in `status.ts` causes `bkit status row` to refuse both row types unconditionally. |
| **Malformed, interrupted, or tampered reviewer output:** `build-test-proof-{RUN}.md` leaves `PENDING`, omits a test, alters `evidenceHash`, or claims `REPLAY_PROVEN` when the receipt failed the mechanical floor. | `bkit tests replay --apply` exits `0` with `{ applied, rejected, repairable }`, rejects affected tests fail-closed without writing `test-proof` rows, logs `[bkit-tests]` and best-effort `.bkit/friction.jsonl` `tool-failure`; Step 15 retries `@bkit-build-test-proof` at most once. |
| **Distinct-checkout budget exceeded or orphaned replay worktrees:** Unproven tests span more than 4 distinct `preFixSha` commits, or a prior SIGKILL left a stale `bkit-replay-*` directory. | Checkouts beyond the cap of 4 skip with `replay-budget-exceeded`; pre-run cleanup sweeps dead-PID `bkit-replay-*` directories scoped to this repository before creating a new detached worktree. |
| **Legacy `build-tests-red` row without structured failure fields:** An in-flight build created before Step 7 captured `failureMessage`/`failureDetail` enters Step 15. | `test-proof.ts` falls back to reading committed `build-tests-red-{G}-{A}.md`, logging `[bkit-tests] replay legacy red-log unreadable (...)` if absent or unreadable without crashing. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption (`[check this first]`):** Adding the 41st agent role (`bkit-build-test-proof`) pins the OpenCode/OpenRouter columns to the standard-judge DeepSeek model (`deepseek/deepseek-v4.1-flash-1214` / `deepseek-v4.1-flash:1214` / `deepseek-v4.1-flash`), keeping the four existing key-gate budget slots unchanged per `.bkit/core/.bkit/prompts.md` § Models (`Decision order` step 3) → if you want `bkit-build-test-proof` promoted to a fifth key-gate slot (`gpt-6.2-sol` / `gemini-4-argon`), OpenRouter overflow spend rises and `.bkit/core/.bkit/prompts.md` § Models must update the key-gate count from 4 to 5.
- **Assumption (`[check this first]`):** Pre-fix detached-worktree replay filters out gitignored compiled build outputs (`dist`, `build`, `.next`, `out`) from `worktreeCopy` and runs `install(..., { preferOffline: true })` without invoking a separate consumer build script (settled design assumption Option A, `Decision order` step 5) → if a consumer repository's unit tests import from an uncommitted compiled `dist/` directory that `bkit:test:file` does not build on demand, pre-fix replay hits `red-not-loaded`, fails the mechanical floor cleanly, and leaves the test `unproven` instead of clearing automatically.
- **Assumption (settled owner decisions carried forward):** Owner already approved Q182 A and all four constraints, Q189 A (full design including the dedicated 41st reviewer prompt), and Q190 A (splitting `P-1` / `WS-1`..`WS-4` from `P-2` / `WS-5`). Shared-stack safe-skip detection (Option A: skip non-unit tiers only when `BKIT_LOCAL_STACK` or an unnamed local-stack lock is detected) is carried forward from the design's Settled Assumptions → if a consumer hides a shared local database behind a custom wrapper with neither signal, a non-unit replay could touch that local database.
- **Q1 — Word ceiling update for the new reviewer prompt and Step 15 instructions:** The repository enforces exact word-count ceilings on its agent-read prompts and workflows, and both ceilings currently have zero spare words (`prompts: 86571`, `workflows: 58512`, `rules: 5844`). Adding the new reviewer prompt and Step 15 replay instructions will add words to both buckets. Raising a ceiling modifies a sensitive gate file (`scripts/gate/bkit-text-ceiling.json`) whose updater reads only the staged git index and requires your explicit yes in chat to the exact post-edit word counts (`docs/security.md` § Word ceiling update and ADR `word-ceiling-raise-needs-the-owners-yes-in-chat`), which are not known until Tasks 6 and 7 are written and committed. → Owner chooses the ceiling strategy at Gate 1; if A is chosen, the build orchestrator obtains your exact-count yes in chat after Group 2 commits Tasks 6–7 before Group 2's gate (`agent-text-ceiling.test.ts`) completes.
  - A) Approve raising the `prompts` and `workflows` word ceilings in `scripts/gate/bkit-text-ceiling.json` via the orchestrator-run two-step exact-count `pnpm bkit:text:ceiling update` flow after Group 2 stages/commits Tasks 6–7 (with an unstaged subagent never touching the ceiling file) — keeps unrelated shipped prompts and workflows untouched and avoids risky unrelated prose edits, at the cost of increasing total shipped prompt/workflow word count by the exact size of the new reviewer prompt and Step 15 steps plus one in-chat exact-count confirmation during Group 2.
  - B) Keep both ceilings unchanged by trimming an equal number of words from unrelated existing prompts and workflows inside Group 2 so `agent-text-ceiling.test.ts` passes in the unstaged subagent step without modifying `scripts/gate/bkit-text-ceiling.json` — keeps total word count flat and avoids a mid-build exact-count confirmation, at the cost of touching unrelated shipped prompts/workflows and widening the diff outside P-1's scope.
  - Recommended: A) Approve raising the `prompts` and `workflows` word ceilings via the orchestrator-run two-step exact-count `pnpm bkit:text:ceiling update` flow after Group 2 commits Tasks 6–7 (`Decision order` step 1 `Scope discipline` and step 5 maintainability — owner already approved adding the 41st prompt in Q189 A, and trimming unrelated prompts/workflows violates scope discipline and risks prose regressions).
  - Default if unanswered: the plan stops at Gate 1 until you answer (sensitive-file confirmation required per `.agents/rules.md` § Sensitive files, `docs/security.md` § Word ceiling update, and ADR `word-ceiling-raise-needs-the-owners-yes-in-chat`).

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1369
```

Or, to address the reasons first: `/bkit-plan #1369`
