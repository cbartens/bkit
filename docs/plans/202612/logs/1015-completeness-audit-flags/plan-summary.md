Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 1 deferral(s) from this run remain open

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1015-completeness-audit-flags/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1015-completeness-audit-flags/plan-v1-draft.md`, `docs/plans/202612/logs/1015-completeness-audit-flags/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1015-completeness-audit-flags/related-deferrals.md`, `docs/plans/202612/logs/1015-completeness-audit-flags/related-failures.md`, `docs/plans/202612/logs/1015-completeness-audit-flags/plan-related-issues.md` |
| plan-review | CONCERNS | 10 | 1 | `docs/plans/202612/logs/1015-completeness-audit-flags/plan-review-1.md`, `docs/plans/202612/logs/1015-completeness-audit-flags/plan-review-2.md`, `docs/plans/202612/logs/1015-completeness-audit-flags/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1015-completeness-audit-flags/plan-v2-reviewed.md`, `docs/plans/202612/logs/1015-completeness-audit-flags/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1015-completeness-audit-flags/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1015-completeness-audit-flags/plan-v1-draft.md`, `docs/plans/202612/logs/1015-completeness-audit-flags/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1015-completeness-audit-flags/related-deferrals.md`, `docs/plans/202612/logs/1015-completeness-audit-flags/related-failures.md`, `docs/plans/202612/logs/1015-completeness-audit-flags/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1015-completeness-audit-flags/plan-review-1.md`, `docs/plans/202612/logs/1015-completeness-audit-flags/plan-review-2.md`, `docs/plans/202612/logs/1015-completeness-audit-flags/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1015-completeness-audit-flags/plan-v2-reviewed.md`, `docs/plans/202612/logs/1015-completeness-audit-flags/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When an operator or orchestrator finishes a workflow run and inspects its `completeness` status row or runs `bkit completeness check`, a run that executed every required command for the steps it visited is reported `CLEAN`, and a `HOLEY` verdict means a required command or step was genuinely skipped while still exiting `0` in advisory mode.

### Success Criteria

- `resolveActiveRun` resolves `--file`-less and `--fid`-less commands to the current `feat/{FID}` branch's `IN_PROGRESS` run (or the checkout's single actively locked or checkout-modified `IN_PROGRESS` run on non-`feat/*` branches) even when unrelated `IN_PROGRESS` `status.jsonl` files exist in the checkout, and never journals into another feature's log when the current `feat/{FID}` run is not `IN_PROGRESS` or when a `feat/*` branch suffix fails slug validation.
- The three stale committed build runs in `docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`, `docs/plans/202611/logs/887-review-doc-starters/status.jsonl`, and `docs/plans/202611/logs/895-one-question-format/status.jsonl` end with terminal `workflow-failed` rows and no longer fold to `IN_PROGRESS`.
- In `status-holes.ts`, Step 8 attributes `build-plan-verify`'s segment calls (`counters derive`, `tests green`, `status route`, `context diff`, `steps finish`, `tasks tick`) to `build-plan-verify` and `build-group-gate`'s segment calls (`status route`, `tests run`, `steps finish`) to `build-group-gate`, so a standalone `build-group-gate` gate-rerun visit is `CLEAN` when its gate ran and `HOLEY` when `tests run` was skipped.
- Repeat `build-plan-verify` rounds for the same `group` in one build run do not report a false `status route` evidence hole once `status route` already ran for an earlier verify round of that group.
- `bkit completeness check` and workflow close remain fail-open and advisory (exit `0` on both `CLEAN` and `HOLEY` runs) per `384-tier3-promotion`.

### Process Sketch

- **WHEN** a workflow on `feat/{FID}` (or holding a single live workflow `.lock` or single checkout-changed `IN_PROGRESS` log on a non-`feat/*` branch) runs a `bkit` command without `--file` or `--fid` alongside stale committed `IN_PROGRESS` status logs **→ THEN** `resolveActiveRun` returns that feature's `status.jsonl` with `bookRoot` set to the current worktree and `engineJournal` appends the `engine-call` row to it.
- **IF** a command without `--file` or `--fid` runs on `feat/{FID}` after `{FID}`'s own run has finished, or on a `feat/*` branch whose suffix fails slug validation, while another feature's log is `IN_PROGRESS` **→ THEN** `resolveActiveRun` returns `undefined` immediately and never writes to another feature's `status.jsonl`.
- **WHEN** `bkit-build` Step 8 runs `build-plan-verify` followed by `build-group-gate`, or runs a standalone `build-group-gate` after `build-decision` **Gate rerun** **→ THEN** `status-holes.ts` checks each step key against its own required calls (`tasks tick` on `build-plan-verify`, `tests run` on `build-group-gate`) and reports `CLEAN`.
- **WHEN** `bkit-build` Step 8 re-runs `build-plan-verify` for the same `group` after `build-plan-gaps-remediate` while holding `GROUP_BASE` from round 1 **→ THEN** `status-holes.ts` treats `status route` as satisfied for that group and reports no evidence hole.
- **IF** a build run genuinely skips a required call (such as `tasks tick` in `build-plan-verify` or `tests run` in `build-group-gate`) **→ THEN** `bkit completeness check` reports `verdict: "HOLEY"` naming the missing call under its owning step key and still exits `0`.

### Concrete Example

**Setup:** A developer checkout has stale `IN_PROGRESS` logs in other feature directories, and an active build run for `feat/1015-completeness-audit-flags` in `.worktrees/1015-completeness-audit-flags` whose Group 1 runs `build-plan-verify` (attempt 1, `CONCERNS`), `build-plan-gaps-remediate`, `build-plan-verify` (attempt 2, holding `GROUP_BASE` from attempt 1, `PASS` + `tasks tick`), `build-group-gate` (`FAIL`), `build-decision` (**Gate rerun**), and a standalone `build-group-gate` (`tests run` + `steps finish`, `PASS`).

**Steps:**

1. Orchestrator runs `bkit tasks tick --plan=... --group=1 --tasks="1"` without `--file` → `resolveActiveRun` matches `feat/1015-completeness-audit-flags` and journals `{"type":"engine-call","workflow":"build","noun":"tasks","verb":"tick",...}` into `docs/plans/202612/logs/1015-completeness-audit-flags/status.jsonl`.
2. Orchestrator completes the **Gate rerun** `build-group-gate` (`tests run` + `steps finish`) and closes the build → `status-holes.ts` evaluates `build-plan-verify` attempt 1, `build-plan-verify` attempt 2 (with `GROUP_BASE` carried from attempt 1), and the standalone `build-group-gate` visit against each key's own calls.
3. Operator runs `bkit completeness check --file="docs/plans/202612/logs/1015-completeness-audit-flags/status.jsonl" --workflow=build --json` → CLI emits `holey: false` and `verdict: "CLEAN"` with exit code `0`.

**Outcome:** Every `--file`-less engine call in the worktree is journaled to `1015-completeness-audit-flags/status.jsonl`, neither the repeat verify round nor the standalone group-gate rerun produces a false hole, and `completeness` closes `CLEAN`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Checkout is on `feat/{FID}`, `{FID}`'s own `status.jsonl` is `DONE` or absent, and another feature's `status.jsonl` is `IN_PROGRESS` | `resolveActiveRun` returns `undefined` and never attributes calls to the other feature's log |
| Checkout is on a nested or non-slug `feat/*` branch such as `feat/1-x/nested` while another feature's `status.jsonl` is `IN_PROGRESS` | `resolveActiveRun` rejects the invalid `feat/` suffix and returns `undefined` immediately without constructing a nested log path or falling back to the other feature's log |
| Linked worktree or main checkout runs on an adopted non-`feat/*` branch (such as `claude/fix-x` or `dev`) with one active main-checkout `.lock` alongside unlocked or expired (`>1800`s) `IN_PROGRESS` logs | `resolveActiveRun` selects the single actively locked `IN_PROGRESS` run and sets `bookRoot` to the worktree holding `status.jsonl` |
| Two non-stale workflow `.lock` files match `IN_PROGRESS` logs in the same checkout on a non-`feat/*` branch with no `--file` or `--fid` | `resolveActiveRun` treats the checkout as ambiguous and returns `undefined` |
| Unlocked non-`feat/*` branch has one `IN_PROGRESS` `status.jsonl` modified or branch-committed since trunk merge-base alongside stale committed `IN_PROGRESS` logs | `resolveActiveRun` selects the single checkout-changed `IN_PROGRESS` run (and returns `undefined` when two changed `IN_PROGRESS` logs exist) |
| Standalone `build-group-gate` visit runs after `build-decision` **Gate rerun** and skips `tests run` | `status-holes.ts` flags an `evidenceHole` on `build-group-gate` for missing `tests run` (and does not list `build-plan-verify` calls) |
| Combined `build-plan-verify` + `build-group-gate` visit skips `tasks tick` on `build-plan-verify` and `tests run` on `build-group-gate` | `status-holes.ts` flags two distinct `evidenceHoles`: `build-plan-verify` for missing `tasks tick` and `build-group-gate` for missing `tests run` |
| Group 2's first `build-plan-verify` visit (or a group restarted after a fresh `build-group-start`) skips `status route` even though an earlier `build-plan-verify` ran `status route` | `status-holes.ts` flags `build-plan-verify` for missing `status route`, because `GROUP_BASE` satisfaction is per-group and resets on `build-group-start` |
| `bkit completeness check` evaluates a `HOLEY` run | Reports `holey: true` and `verdict: "HOLEY"` while still returning exit code `0` (advisory posture preserved) |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** On any `feat/*` branch, commands invoked without `--file` or `--fid` belong exclusively to that feature branch and return `undefined` when the branch suffix fails slug validation or when `{FID}` itself has no `IN_PROGRESS` run rather than falling back to another feature's log → if a caller ever ran another feature's workflow inside a `feat/*` branch without passing `--file` or `--fid`, its calls would not be journaled.
- **Assumption:** A workflow lock file in the main checkout is active only while the newer of its lock timestamp and the run's latest recorded step or start timestamp is within the existing 30-minute idle window (`WORKFLOW_LOCK_IDLE_S` in `.bkit/core/engine/commands/workflow/locks.ts`) and its matching `status.jsonl` in the current checkout folds to `IN_PROGRESS` → if a workflow sat idle for longer than 30 minutes without pausing and then ran a `--file`-less command on a non-`feat/*` branch alongside multiple other `IN_PROGRESS` logs, lock-based disambiguation would not select it (checkout-changed disambiguation still covers uncommitted or branch-committed runs).
- **Assumption:** In `bkit-build` Step 8, `GROUP_BASE` is the `parentSha` of `build-group-start` for that `group`, which never moves across verify rounds of the same group in one build run → if `build-group-start` ran again for the same group number within one run, the new `build-group-start` row resets the requirement so `status route` is required again after it.
- **Q1 — Closing the three abandoned unfinished build logs:** Three old build logs from November 2026 were committed to the integration branch while still marked in progress, and never finished. Should this change append a failed-run closing line to each of those three logs in addition to hardening active-run lookup? → Owner confirms at Gate 1 (or accepts the default).
  - A) Append a failed-run closing line to each of the three abandoned logs — clears the unfinished state on the integration branch while keeping every earlier line intact under the append-only rule.
  - B) Leave the three abandoned logs unchanged — relies solely on branch and lock scoping, leaving three permanently unfinished historical runs in repository scans unless every future reader also filters them out.
  - Recommended: A) Append a failed-run closing line to each of the three abandoned logs — both the build logs and the issue ledger show those three November 2026 runs aborted mid-run and were later merged by hand without closing, so appending a failed-run closing event clears the unfinished state on the integration branch while keeping every earlier line intact (`docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`, `887-review-doc-starters/status.jsonl`, `895-one-question-format/status.jsonl`, `.bkit/issues.jsonl`, `workflow-failed` on `dev`).
  - Default if unanswered: the plan assumes A

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1015
```

Or, to address the reasons first: `/bkit-plan #1015`
