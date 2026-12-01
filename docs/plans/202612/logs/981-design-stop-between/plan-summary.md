Verdict: PASS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

PASS

- No unresolved finding, failing check, open task, accepted limitation or open deferral.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/981-design-stop-between/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/981-design-stop-between/plan-v1-draft.md`, `docs/plans/202612/logs/981-design-stop-between/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/981-design-stop-between/related-deferrals.md`, `docs/plans/202612/logs/981-design-stop-between/related-failures.md`, `docs/plans/202612/logs/981-design-stop-between/plan-related-issues.md` |
| plan-review | CONCERNS | 17 | 1 | `docs/plans/202612/logs/981-design-stop-between/plan-review-1.md`, `docs/plans/202612/logs/981-design-stop-between/plan-review-2.md`, `docs/plans/202612/logs/981-design-stop-between/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/981-design-stop-between/plan-v2-reviewed.md`, `docs/plans/202612/logs/981-design-stop-between/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/981-design-stop-between/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/981-design-stop-between/plan-v1-draft.md`, `docs/plans/202612/logs/981-design-stop-between/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/981-design-stop-between/related-deferrals.md`, `docs/plans/202612/logs/981-design-stop-between/related-failures.md`, `docs/plans/202612/logs/981-design-stop-between/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/981-design-stop-between/plan-review-1.md`, `docs/plans/202612/logs/981-design-stop-between/plan-review-2.md`, `docs/plans/202612/logs/981-design-stop-between/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/981-design-stop-between/plan-v2-reviewed.md`, `docs/plans/202612/logs/981-design-stop-between/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

A design or plan run that is stopped after `workflows close` resumes at `branches land` on the next invocation instead of restarting from the interview or draft generation. A `branches land` exit that means the canonical document is already on `dev` emits a warning for the loose end and never puts `bkit:failed` on the issue, while every exit code `branches land` can return has a named route in both `bkit-design.md` and `bkit-plan.md`.

### Success Criteria

- A run whose record says closed (`workflow-done`) without a `close-transport` row (or whose canonical doc is absent from `origin/dev`) is detected on the next invocation and continues at `branches land`, keeping `workflows close` before the squash.
- Exits 18 and 19 are routed as landed (with a warning for the loose end and `canonicalRef` emitted), and exit 81 re-runs the block like the other workflows do.
- Every exit code `branches land` can return (`0`, `8`, `10`, `17`, `18`, `19`, `80`, `81`) has a named route in both `bkit-design.md` and `bkit-plan.md` with byte-aligned close/land blocks.
- A test per exit code proves the route; a test seeds a closed-but-not-landed run for both design and plan and proves the resume point and landing.

### Process Sketch

- **WHEN** an operator re-invokes `/bkit-design` or `/bkit-plan` after a run recorded `workflow-done` without `close-transport` (and with its canonical doc present locally while absent or unrecorded on `origin/dev`) **→ THEN** `worktrees setup`, `workflows start`, and `status resume` preserve the closed run (`pendingLand = true`), skip rebase and new setup rows, and jump straight to Close Workflow's `branches land` sub-step.
- **WHEN** `branches land` exits `0` **→ THEN** the canonical document is on `origin/dev`, the workflow lock is released, the tracker moves to review, `workflows links` posts the artifact and telemetry comment, and `FINAL_RETURN` is displayed.
- **WHEN** `branches land` exits `18` (`EXIT_LANDED_UNVERIFIED`) or `19` (`EXIT_LOCK_LEFT`) **→ THEN** `branches land` still emits `canonicalRef` and `warning` (and attempts lock release on `18`), and the workflow completes the landed close with the warning surfaced and without entering **Failure Path** or adding `bkit:failed`.
- **WHEN** `branches land` exits `81` (`EXIT.AGENT_WAIT`) because the tests lock stayed held during the PR-branch push or throwaway landing gate **→ THEN** the orchestrator ends the turn and re-runs the `branches land` block.
- **WHEN** `branches land` exits `80` (`stage` = `open` or `merge`) **→ THEN** the orchestrator completes the PR open or squash-merge via GitHub MCP and re-runs `branches land` with `--pr` / `--merged-sha`.
- **WHEN** `branches land` exits `8`, `10`, or `17` (nothing landed on `origin/dev`) **→ THEN** the branch and worktree stay intact and the workflow enters **Failure Path**.

### Concrete Example

**Setup:** Maintainer running `/bkit-design #981` locally (`RUNTIME_WORKTREES=true`, `RUNTIME_DEVPUSHES=true`). Run 1 completes Steps 1–11 and Step 12 sub-step 1 (`workflows promote` + `workflows close --record-step`), committing `docs/plans/202612/981-design-stop-between-design.md` and `workflow-done` on `feat/981-design-stop-between`, then the session terminates before `branches land` runs.

**Steps:**

1. Maintainer invokes `/bkit-design #981` again → Step 1 resolves `FID = 981-design-stop-between` and reclaims the finished workflow lock; Step 2 `worktrees setup` resumes `.worktrees/981-design-stop-between` without rebasing or dirtying `status.jsonl`.
2. Step 2 runs `workflows start`, which sees `workflow-done` on `feat/981-design-stop-between` with `981-design-stop-between-design.md` present locally and absent from `origin/dev`, leaves `status.jsonl` untouched (`resumed: true`, `pendingLand: true`), refreshes `{OUTBOX}/close-telemetry.md`, builds `finalReturn`, and removes `{SESSION_DIR}`.
3. `status resume` emits `number: 12`, `step: "design-close-workflow"`, `pendingLand: true` → the orchestrator skips Steps 3–11 and Step 12 sub-step 1, executing `branches land` directly.
4. `branches land` squashes `feat/981-design-stop-between` onto `origin/dev`, fast-forwards local `dev`, removes `.worktrees/981-design-stop-between`, releases the lock, and exits `0` with `canonicalRef: "origin/dev"`; Step 12 posts the close links comment and displays `FINAL_RETURN`.

**Outcome:** `docs/plans/202612/981-design-stop-between-design.md` and Run 1's `status.jsonl` are on `origin/dev` with a single `workflow-started` / `workflow-done` pair, no interview questions were re-asked, and no `bkit:failed` label was applied.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Session stops after `workflows close` and before `branches land` (first run, canonical doc absent from `origin/dev`) | `workflows start` and `status resume` report `pendingLand: true` without appending a new `workflow-started`, `runtime-resolved`, or `step-done` row, and Close Workflow resumes directly at `branches land`. |
| `origin/dev` advances while a closed `design` or `plan` worktree is waiting for `branches land` | `worktrees setup` skips the resume rebase and `recordRebase` on an `isUnlandedClose` worktree so `status.jsonl` stays clean for `branches land` squash and worktree removal. |
| Run 1 already landed via local direct push (`devPushes = true`, where no `close-transport` row is written to `status.jsonl`), and the owner starts a fresh Run 2 | `origin/dev` already holds both the canonical doc and Run 1's exact `workflow-done` row, so `pendingLand` is `false`; `workflows start` opens Run 2 and starts at Step 3 (`Grill` / `Generate Plan`). |
| Run 2 re-designs or re-plans an already-landed Run 1, finishes `workflows close`, and stops before `branches land` | Although `origin/dev` holds Run 1's older canonical doc, `origin/dev`'s `status.jsonl` lacks Run 2's exact `workflow-done` row (`workflow`, `at`, `parentSha`) and no `close-transport` row follows it, so Run 2 is detected as `pendingLand: true` and resumes at `branches land`. |
| A landed run's canonical doc was later removed or archived on `dev`, so neither `origin/dev` nor a fresh worktree holds `docs/plans/{YYYYMM}/{FID}-{workflow}.md` | `isUnlandedClose` requires the canonical doc to exist in the local checkout tree holding `status.jsonl`, returning `pendingLand: false` so `workflows start` opens a new run instead of trapping in a `branches land` exit-`17` loop. |
| Issue-less `/bkit-design` or `/bkit-plan` run stops between `workflows close` and `branches land` in worktree mint mode (`RUNTIME_WORKTREES=true`), then is re-invoked with the same prompt | `freeFid` inspects `.worktrees/{FID}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` alongside `{REPO_ROOT}` and reuses the minted `FID` instead of suffixing `-b`, while preserving the Step 1 no-issue warning on `FINAL_RETURN`. |
| `workflows close` or `workflows promote` is invoked again on an already-closed unlanded run | Both act as idempotent replays: no duplicate `step-done`, `completeness`, `workflow-done`, or `.bkit/stats.jsonl` rows and no extra commit are written, while `{OUTBOX}` files and `finalReturn` are returned cleanly. |
| `branches land` exits `18` (`EXIT_LANDED_UNVERIFIED`) because `notOnDev`, post-merge `fetchDev`, or post-land body/transport checks flagged a loose end | `landVerb` keeps `.worktrees/{FID}` and `{BRANCH}` when files remain unlanded, releases the workflow lock, and emits `canonicalRef: "origin/dev"` plus `warning` (combining lock-removal failure if `.lock` also survived); the workflow surfaces the warning, posts close links, and never enters **Failure Path**. |
| `branches land` exits `19` (`EXIT_LOCK_LEFT`) because `releaseLock` caught an `fs.rmSync` error or `.lock` survived after landing and auditing | `releaseLock` catches `fs.rmSync` `EACCES`/`EPERM` errors cleanly and `landVerb` emits `canonicalRef: "origin/dev"` and `warning: "Lock removal failed"`; the workflow surfaces the warning, finishes Close Workflow, and never enters **Failure Path**. |
| Machine-wide tests lock stays held past the wait budget during `landPr`'s `pushBranch` / `mergeDevIntoPrBranch` or `landDirect`'s `runPushGateDetailed` | `branches land` propagates exit `81` (`EXIT.AGENT_WAIT`) without landing or mutating `origin/dev` (and other `pushToDev` callers handle `{ kind: "lock-wait" }` exhaustively); the workflow ends the turn and re-runs the `branches land` block. |
| `branches land` exits `8` (push failed / exhausted), `10` (`git fetch origin dev` failed before landing), or `17` (guard stopped before landing) | Nothing landed on `origin/dev`, `{BRANCH}` and its worktree remain intact, and the workflow routes to **Failure Path**. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption (owner-settled on 2026-12-01):** Fix `.bkit/core/workflows/bkit-design.md` and `.bkit/core/workflows/bkit-plan.md` together with byte-aligned close/land blocks → if `bkit-plan.md` had to stay untouched, `/bkit-plan` would retain the exact same lost-run and false-`bkit:failed` defects.
- **Assumption (owner-settled on 2026-12-01):** Keep `workflows close` before `branches land` (before the squash) and resume a closed-but-unlanded run directly at `branches land` by checking `workflow-done` without `close-transport` alongside `origin/dev` canonical-doc and `workflow-done` presence → if #937 instead expected `workflows close` to move after `branches land`, #937 would need to reorder Close Workflow during its rebase.
- **Assumption (owner-settled on 2026-12-01):** Land `#981` before [#937 — Local landing target with design / plan local close](https://github.com/cbartens/bkit/issues/937) so `#937` rebases onto a clean close/land seam → if `#937` landed first, the close/land blocks in `bkit-design.md`, `bkit-plan.md`, and `branches.ts` would conflict and need re-pointing.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #981
```
