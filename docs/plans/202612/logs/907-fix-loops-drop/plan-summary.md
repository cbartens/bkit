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
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/907-fix-loops-drop/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/907-fix-loops-drop/plan-v1-draft.md`, `docs/plans/202612/logs/907-fix-loops-drop/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/907-fix-loops-drop/related-deferrals.md`, `docs/plans/202612/logs/907-fix-loops-drop/related-failures.md`, `docs/plans/202612/logs/907-fix-loops-drop/plan-related-issues.md` |
| plan-review | CONCERNS | 16 | 1 | `docs/plans/202612/logs/907-fix-loops-drop/plan-review-1.md`, `docs/plans/202612/logs/907-fix-loops-drop/plan-review-2.md`, `docs/plans/202612/logs/907-fix-loops-drop/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/907-fix-loops-drop/plan-v2-reviewed.md`, `docs/plans/202612/logs/907-fix-loops-drop/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/907-fix-loops-drop/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/907-fix-loops-drop/plan-v1-draft.md`, `docs/plans/202612/logs/907-fix-loops-drop/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/907-fix-loops-drop/related-deferrals.md`, `docs/plans/202612/logs/907-fix-loops-drop/related-failures.md`, `docs/plans/202612/logs/907-fix-loops-drop/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/907-fix-loops-drop/plan-review-1.md`, `docs/plans/202612/logs/907-fix-loops-drop/plan-review-2.md`, `docs/plans/202612/logs/907-fix-loops-drop/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/907-fix-loops-drop/plan-v2-reviewed.md`, `docs/plans/202612/logs/907-fix-loops-drop/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

A fix agent is told one thing: whether this is the first attempt or a retry, and every retry follows one rule. When the plan or the problem is wrong, the retry agent returns `BLOCKED —` with the reason and the orchestrator's loop or decision pause surfaces the step-back choice to the owner without an extra advisor agent.

### Success Criteria

1. No workflow passes a strategy label, and no prompt requires or emits a `Strategy` header or `Strategy` table column.
2. A retry prompt tells the agent to name why each earlier attempt failed, not to repeat it, and to return `BLOCKED —` with the reason when the plan or the problem is wrong, handing step-back decisions to the orchestrator's loop or decision pause.
3. `.agents/context.md` triggers the `web` context-fetch block on every retry round (`attempt > 1`) or when `DEBUG_MODE` = `SOAK`, without referencing strategy labels.
4. A run that started with strategy labels in `status.jsonl` (including `step-done` `strategy` fields and `decision-counts` `loop.progress` strategy fields) resumes, routes, and summarises cleanly after the upgrade without rewriting existing log files.
5. `strategy`, `nextStrategy`, `lastStrategy`, `finalSpent`, `--strategy`, and `--require=strategy` are removed from engine CLI outputs, flags, and telemetry writers, so a missing `Strategy` field can never fail a diagnosis or remediation step.

### Process Sketch

- **WHEN** a build or debug fix loop enters its first attempt on a gap or failing test (`repeatTests` empty and no prior attempt on that gap) **→ THEN** the workflow invokes the diagnose or remediate agent with no `Strategy` field, the agent applies a targeted diagnosis or fix, and `bkit steps finish` records the completion row with `attempt` and `verdict` only.
- **WHEN** a fix loop retries a test that failed in an earlier attempt (`repeatTests` non-empty) or a gap an earlier round already tried **→ THEN** `bkit status route` supplies `repeatTests`, `/bkit-debug` Step 4 runs `context=web` on `attempt > 1`, and the retry agent names why each earlier attempt failed and takes a different approach without repeating an earlier attempt.
- **IF** the retry agent finds that the plan is flawed, the problem statement is wrong, or the root cause lies upstream **→ THEN** it records `BLOCKED — {reason}`, makes no speculative source edit, and the orchestrator routes the stalled round to its **Decision Pause** or **Loop Question** (or `bkit-debug-abort-handover` without a `Strategy` column when attempts are exhausted).
- **IF** a build, debug, or ship run started before the upgrade is resumed or summarised with legacy `strategy`, `lastStrategy`, `nextStrategy`, or `finalSpent` fields in `status.jsonl` **→ THEN** `bkit status route`, `bkit status resume`, `bkit counters progress`, `bkit decisions check`, `bkit steps gate`, and `bkit workflows summary` read the log cleanly with exit 0.
- **IF** a caller passes `--strategy` to `bkit steps done`, `bkit steps finish`, or `bkit issues comment`, or `--require=strategy` to `bkit status route` **→ THEN** the CLI rejects the removed flag or route field with a usage error instead of silently accepting retired contract input.

### Concrete Example

**Setup:** A developer runs `/bkit-build` on a feature whose Group 1 unit test `src/parser.test.ts` (`parses nested flags`) fails in the group gate on attempt 1, fails again after the first remediation round on attempt 2, and turns out to contradict a task requirement in the plan.

**Steps:**

1. Build Step 9 attempt 1 runs `bkit status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate --group=1` → System returns `repeatTests: []` with no `strategy` or `nextStrategy` keys, invokes `@bkit-build-plan-gaps-remediate` without `Strategy`, and commits a `step-done` row carrying `attempt: 1` and `verdict: "PASS"`.
2. Build Step 8 attempt 2 re-runs the group gate, sees `parses nested flags` fail again, and routes back to Step 9 → System runs `bkit status route`, returns `repeatTests: ["parses nested flags"]`, and passes `Repeat tests` in Context with no `Strategy` label.
3. `@bkit-build-plan-gaps-remediate` inspects attempt 1's log, sees why the first fix failed and that the plan specifies contradictory flag precedence, and appends `BLOCKED — Gap 1: parses nested flags — plan specifies conflicting precedence for nested flags` with `Fixed: 0` and `Verdict: FAIL` → System runs `bkit steps finish` (which requires no `Strategy` header), sees `VERIFY_FIXED = 0`, and enters **Decision Pause** (`## Progress` omits any `Strategy:` line) so the owner resolves the plan conflict.

**Outcome:** Both rounds run without `STANDARD`, `PIVOT`, or `FINAL` in workflow commands, agent contexts, report headers, tracker comments, or `status.jsonl` rows, and the flawed-plan retry stops cleanly at the orchestrator's **Decision Pause** via `BLOCKED —`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A later holistic or group round hits only brand-new gaps or failing tests (`repeatTests` empty) | `bkit status route` returns `repeatTests: []`; the prompt treats those items as first-attempt fixes and applies the retry rule only to items named in `Repeat tests` or already tried in an earlier remediation log. |
| Mixed round with both a repeated failing test and a brand-new failing test | `Repeat tests` lists only the repeated test; the prompt applies the retry rule (`why earlier attempts failed`, no repeat, `BLOCKED —` when the plan or problem is wrong) to the repeated test and targeted first-attempt handling to the new test. |
| Retry finds that the plan or problem is wrong or blocked upstream | `bkit-build-plan-gaps-remediate` logs `BLOCKED — Gap {N}: … — {reason}` (`Fixed: 0`, `Verdict: FAIL`), and `bkit-debug-failure-diagnose` writes `BLOCKED — {reason}` in `Recommended Remediation` (`Verdict: FAIL`), which `bkit-debug-failure-remediate` logs as `BLOCKED — Step {N}: …` so the orchestrator pauses at **Decision Pause** or **Loop Question**. |
| Resuming or summarising a pre-upgrade run whose `status.jsonl` holds `strategy` on `step-done` rows or `lastStrategy` / `nextStrategy` / `finalSpent` on `decision-counts` rows | `fold()`, `status route`, `status resume`, `counters progress`, `decisions check`, `steps gate`, and `workflows summary` ignore the legacy fields and exit 0 with no migration rewrite. |
| `/bkit-debug` Step 4 `context=web` trigger on round 1 vs round 2+ vs `SOAK` | `.agents/context.md` directs using `web` on retry rounds (`attempt > 1`) or when `DEBUG_MODE` = `SOAK`, matching Step 4's lifecycle before Step 6 runs. |
| Unrecoverable failure reaches `bkit-debug-abort-handover` | `Attempt History` renders attempt number, what was tried, and why it failed, with no `Strategy` column. |
| Caller passes removed `--strategy` or `--require=strategy` flag | `bkit steps done`, `bkit steps finish`, and `bkit issues comment` reject `--strategy` (exit 2), and `bkit status route` rejects `--require=strategy` (exit 2). |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** `#907` lands before `#1067` (`Engine writes the fix strategy and checks that code steps changed code`). → If `#1067` lands first, its strategy-writing slice will conflict with the removed `strategy` plumbing in `status.ts`, `steps.ts`, `bkit-build.md`, and `bkit-debug.md` and must be dropped on rebase.
- **Assumption:** Pre-upgrade `status.jsonl` compatibility is read-side only: `fold()`, `status route`, `status resume`, `counters progress`, `decisions check`, `steps gate`, and `workflows summary` tolerate legacy `strategy`, `lastStrategy`, `nextStrategy`, and `finalSpent` fields without rewriting committed `status.jsonl` files during `bkit upgrade`. → If a consumer script expects `bkit upgrade` to strip historical `"strategy"` fields on disk, old log lines will retain them as inert JSON properties.
- **Assumption:** For plan-verification gaps that have no associated `test-run` entry (such as documentation or wiring gaps), a round counts as a retry for a gap only when an earlier remediation log in the same loop already attempted that gap, while brand-new gaps receive targeted first-attempt fixes. → If round 2+ applied retry framing to every gap regardless of prior attempts, brand-new holistic gaps would receive unnecessary retry instructions (`#963` regression).
- **Assumption:** Maintainer-local `scripts/harvest/bkit-harvest.mjs` stays untouched in this change because `(g.strategy ?? "?").toLowerCase()` already handles `gapsRemediate` entries without `strategy` alongside historical entries. → If the maintainer wants the harvest `Gaps fixes` report column redesigned around round verdicts instead of `?`, a follow-up update to `scripts/harvest/bkit-harvest.mjs` is needed.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #907
```
