Verdict: PASS
Failures: 0
<!-- verdict:end -->

# Design Summary

## Verdict

PASS

- No unresolved finding, failing check, open task, accepted limitation or open deferral.

## Decisions Taken Without You

- design.questions How should the engine decide when isolated pre-fix replay is unsafe against a shared local database or service stack, without adding a standalone opt-out flag?: settled as Option A — skip replay automatically for non-unit test tiers only when the repository specifically signals a shared local database or service stack, while replaying unit tests everywhere and replaying all tiers in stack-free repositories — Option A dominates Option B by preserving integration replay in stack-free repositories and dominates Option C by avoiding cross-commit corruption of shared local databases, with zero new flags; evidence ladder:usability (worker, settled, LOCAL). Decided by step 5. Answer after close to override. (`docs/plans/202612/logs/1333-manager-accept-test/design-settled-1.md`)
- design.questions How should pre-fix replay handle configured worktree copy entries that point at compiled build outputs?: settled as Option A — copy only environment and configuration entries from the worktree copy list during pre-fix replay, skipping gitignored build-output directories and letting the mechanical floor reject red-not-loaded — Option B leaks candidate compiled code into pre-fix replay and causes false passes, while Option C couples replay to a build script and adds per-checkout build overhead; Option A avoids both with fewest moving parts; evidence ladder:maintainability (worker, settled, LOCAL). Decided by step 5. Answer after close to override. (`docs/plans/202612/logs/1333-manager-accept-test/design-settled-1.md`)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| design-start-workflow | - | - | 2 | - |
| design-worktree-setup | - | - | 2 | `docs/plans/202612/logs/1333-manager-accept-test/design-input-1.md` |
| design-grill | - | - | 1 | `docs/plans/202612/logs/1333-manager-accept-test/design-grill-1.md`, `docs/plans/202612/logs/1333-manager-accept-test/design-input-1.md` |
| design-brainstorm-ideate | - | - | 1 | `docs/plans/202612/logs/1333-manager-accept-test/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/1333-manager-accept-test/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/1333-manager-accept-test/design-brainstorm-ideate-3.md` |
| design-generate | - | - | 1 | `docs/plans/202612/logs/1333-manager-accept-test/design-v1-draft.md` |
| design-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1333-manager-accept-test/design-review-1.md`, `docs/plans/202612/logs/1333-manager-accept-test/design-review-2.md` |
| design-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1333-manager-accept-test/design-v2-reviewed.md` |
| design-organise | PASS | - | 1 | `docs/plans/202612/logs/1333-manager-accept-test/design-v3-organised.md` |

## Resolved Findings

- design-review CONCERNS, resolved by design-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| design-start-workflow | - | - | - |
| design-worktree-setup | - | - | `docs/plans/202612/logs/1333-manager-accept-test/design-input-1.md` |
| design-start-workflow | - | - | - |
| design-worktree-setup | - | - | `docs/plans/202612/logs/1333-manager-accept-test/design-input-1.md` |
| design-grill | - | 1 | `docs/plans/202612/logs/1333-manager-accept-test/design-grill-1.md`, `docs/plans/202612/logs/1333-manager-accept-test/design-input-1.md` |
| design-brainstorm-ideate | - | 1 | `docs/plans/202612/logs/1333-manager-accept-test/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/1333-manager-accept-test/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/1333-manager-accept-test/design-brainstorm-ideate-3.md` |
| design-generate | - | 1 | `docs/plans/202612/logs/1333-manager-accept-test/design-v1-draft.md` |
| design-review | CONCERNS | 1 | `docs/plans/202612/logs/1333-manager-accept-test/design-review-1.md`, `docs/plans/202612/logs/1333-manager-accept-test/design-review-2.md` |
| design-apply-review | PASS | 1 | `docs/plans/202612/logs/1333-manager-accept-test/design-v2-reviewed.md` |
| design-organise | PASS | 1 | `docs/plans/202612/logs/1333-manager-accept-test/design-v3-organised.md` |

## Suggested Plans

### P-1: Step 15 Automatic Pre-Fix Replay and Independent Test-Proof Review

Covers: WS-1 (Shared Replay Primitives, Test Identity, and Red-State Ledger Foundation), WS-2 (Replay Engine, Evidence Packet Sealing, and Verdict Commitment (`bkit tests replay`)), WS-3 (Independent Test-Proof Reviewer Prompt and Catalog Parity), WS-4 (Build Step 15 Integration, Proof Summary, and Replay Telemetry)
Requires: []

### P-2: Managed-Run History-Equivalence Authority and Zero-Re-Ask Ship Closure

Covers: WS-5 (Conditional Per-Item Manager Authority, Attended Worker Guard, and Ship Pass-Through)
Requires: [P-1]


## Open Questions

### Risks

- **Candidate test imports post-fix helpers or shares a file with later tasks:** Overlaying the candidate test file onto an older pre-fix commit causes a load/compile failure (`red-not-loaded`). *Mitigation:* The mechanical floor rejects `red-not-loaded` so it never falsely clears; the test falls through cleanly to Path 1 history equivalence or owner review.
- **Subprocess hangs, orphaned worktrees, and lock refusals during automatic replay:** A candidate test that deadlocks on pre-fix code, a stalled offline install, or a SIGKILL can hang Step 15 or leave orphaned detached worktrees behind, and lock refusal (`73`) or hold-limit kills (`124`) need deterministic handling. *Mitigation:* Enforce explicit per-install (180s) and per-test-file (120s, bounded within `resolveLoadBudgetS` / lock hold limit) timeouts with process-group termination, map timeout/exit `124` to `replay-timeout` and exit `73` to `lock-refused`, reuse `dropLandTree` inside `withCleanup`, sweep dead-PID `bkit-replay-*` directories scoped to this repo before starting a checkout, and log `[bkit-tests]` + best-effort `.bkit/friction.jsonl` diagnostics.
- **Concurrent managed builds contending on the machine tests lock:** Multiple builds reaching Step 15 together compete for lock slots and load budgets, and repeated `load-high` waits can loop silently if uncapped. *Mitigation:* Batch by unique `groupStartSha`, persist `test-replay-receipt` rows incrementally so `EXIT.AGENT_WAIT` (81) retries resume only unfinished commits, cap `EXIT.AGENT_WAIT` retries at 3 per run (`wait-budget-exceeded` safe fallback to `unproven`), emit `tests-replay` `test-span` and `[bkit-tests]` diagnostics on `load-high`, and cap distinct checkouts per run (`replay-budget-exceeded` safe skip).
- **Reviewer turn-cap exhaustion on large batches and sibling-test edits invalidating proofs:** A large mixed batch (for example, 7 unproven tests) can exhaust a tight turn cap, and strict whole-file blob checking would invalidate an untouched proven test whenever another test in the same file is edited in a later round. *Mitigation:* Give `@bkit-build-test-proof` Tier M `maxTurns: 100` with `PENDING`-stub `Edit` checkpointing plus at most one continuation/repair retry (failing closed per test to `unproven` with exit `0`), and verify live hashes by `candidateBlock` when non-null (falling back to whole-file `candidateBlob`/`candidateFileSha256` only when `candidateBlock === null`, matching `tests.ts` `lockBaselines`/`touchedTests`).
- **Prompt injection via JUnit output or test diffs:** Failure strings from fixtures or external dependencies reach the independent reviewer, and Cursor and Codex ignore prompt `tools:` restrictions (`.bkit/core/.bkit/prompts.md:90`). *Mitigation:* Fence all JUnit messages, details, and test diffs with `===== BEGIN UNTRUSTED =====` / `===== END UNTRUSTED =====`, name the packet on `Context:`, restrict `@bkit-build-test-proof` to `Stub-replace reviewer` (`Write`/`Edit` only, no `Bash`), and treat engine-enforced `ENGINE_ROW_TYPES`, the deterministic mechanical floor, and live hash re-checks as the cross-host security boundary.
- **Authority-table, prose-ceiling, step-timing, and mirror drift:** Adding conditional per-item authority, Step 15 instructions, two new status rows, and a 41st prompt touches `settings.ts`, `time-split.ts` (`MARK_ROWS`), `.bkit/core/.bkit/workflows.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/.bkit/prompts.md`, `render/models.test.ts:75-92`, `conventions.test.ts:154`, `.bkit/instructions.md`, and `scripts/gate/bkit-text-ceiling.json` (0 spare words across all three buckets). *Mitigation:* Add `test-replay-receipt` and `test-proof` to `MARK_ROWS` (tested in `time-split.test.ts` and `bkit-harvest.test.mjs`), enforce parity in `ask-point-authority.test.ts` (preserving `workflow:` prefixes in `askKey` and narrowing `GROUP4_DELEGATION_RE` to waiver lines) and `models-table-parity.test.ts`, run `pnpm instructions:sync`, obtain an owner-approved word-ceiling raise (`docs/security.md` § Word ceiling update) or apply offsetting trims, and add the two-case mixed-batch regression test (one provable, one unprovable/weakened in one audit).
- **Stale managed-run `active` markers:** Per settled decision `1300-manager-answers-honoured-only-in-bound-runs`, a leftover marker file binds a later run on the same feature ID until the manager removes it. *Mitigation:* Even if a marker is stale, the engine still requires a live hash-matched `history-equivalent` reviewer verdict before permitting `--by=manager`, so an unverified waiver can never pass.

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

## Risks and Action Items

None

## Recommended Next Step

```text
File the Suggested Plans issues, then /bkit-plan <first root plan's new issue>
```
