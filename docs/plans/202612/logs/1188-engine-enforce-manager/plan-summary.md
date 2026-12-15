Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 3 deferral(s) from this run remain open

## Decisions Taken Without You

- `1188-engine-escalate-setting-and-handoff`. Decided by step 3.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1188-engine-enforce-manager/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1188-engine-enforce-manager/plan-v1-draft.md`, `docs/plans/202612/logs/1188-engine-enforce-manager/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1188-engine-enforce-manager/related-deferrals.md`, `docs/plans/202612/logs/1188-engine-enforce-manager/related-failures.md`, `docs/plans/202612/logs/1188-engine-enforce-manager/plan-related-issues.md` |
| plan-review | CONCERNS | 17 | 1 | `docs/plans/202612/logs/1188-engine-enforce-manager/plan-review-1.md`, `docs/plans/202612/logs/1188-engine-enforce-manager/plan-review-2.md`, `docs/plans/202612/logs/1188-engine-enforce-manager/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1188-engine-enforce-manager/plan-v2-reviewed.md`, `docs/plans/202612/logs/1188-engine-enforce-manager/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1188-engine-enforce-manager/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1188-engine-enforce-manager/plan-v1-draft.md`, `docs/plans/202612/logs/1188-engine-enforce-manager/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1188-engine-enforce-manager/related-deferrals.md`, `docs/plans/202612/logs/1188-engine-enforce-manager/related-failures.md`, `docs/plans/202612/logs/1188-engine-enforce-manager/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1188-engine-enforce-manager/plan-review-1.md`, `docs/plans/202612/logs/1188-engine-enforce-manager/plan-review-2.md`, `docs/plans/202612/logs/1188-engine-enforce-manager/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1188-engine-enforce-manager/plan-v2-reviewed.md`, `docs/plans/202612/logs/1188-engine-enforce-manager/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

In a managed run, a manager checks a stuck worker's unstick budget through a `bkit` command before starting each episode, and any workflow about to enter the Failure Path stops first and hands the worker to the manager while episodes remain. Once the configured `maxEscalate` cap for that workflow run is reached, the engine refuses further manager episodes and routes to the owner with a ready allowance-grant command (or enters the Failure Path when `ask` is `false` or the manager declines), while run summaries and `bkit stats` report every unstick episode with its before-and-after effort and model.

### Success Criteria

1. In a managed run, a workflow that would enter the Failure Path stops before failing, releasing its lock, or deleting its session folder, and hands the worker to the manager while unstick episodes remain; it enters the Failure Path only when the manager declines, or when the cap is used up and `ask` is `false` (or headless).
2. At the `maxEscalate` cap, `bkit counters escalate` refuses a further episode (exit 1), counts distinct `episode` values among `directed-fix` (`by: manager`) rows in the active workflow run (excluding `by: owner` rows and resetting on a new workflow or new run), and emits an owner question with a ready `bkit counters grant` command when `ask` is `true` — where only an `owner-answer` from the owner (never `by: manager`) can grant another allowance.
3. The cap is read from `package.json` (`bkit.workflows.<workflow>.escalate`, frozen into `workflow-started.limits` when present) with no hidden fallback default in runtime code, and a missing or invalid setting fails loudly.
4. Each run's `bkit workflows summary`, close `outcome` telemetry row, and `bkit stats` report count distinct manager unstick episodes alongside the effort and model before and after (and files changed / why in the run summary).
5. Unmanaged runs (no active manage marker) keep existing Failure Path and owner routes unchanged, and all five phase workflows (`design`, `plan`, `build`, `debug`, `ship`) share the same hand-off contract across every host.

### Process Sketch

- **WHEN** a workflow in a managed run calls `bkit workflows fail` while fewer than `maxEscalate` distinct manager `directed-fix` episodes exist in the active run **→ THEN** the engine exits 8 with `handoff: "manager"`, leaves the lock, session folder, and `status.jsonl` untouched, and hands control to the manager.
- **WHEN** the manager calls `bkit counters escalate --file=... --workflow=...` before an unstick episode while episodes remain **→ THEN** the engine exits 0 with `allowed: true`, the distinct episode count, and remaining allowance.
- **WHEN** the manager records two commits under the same `episode` id and calls `bkit counters escalate` **→ THEN** both rows count as one episode, and any `directed-fix` row with `by: owner` is excluded from the count.
- **IF** the distinct manager episode count reaches `maxEscalate` and `ask` is `true` in a live session **→ THEN** `bkit counters escalate` exits 1 (and `bkit workflows fail` exits 8 with `handoff: "owner"`), emitting the owner question and a ready `bkit counters grant` command; only an owner `owner-answer` (never `by: manager`) unlocks another allowance.
- **IF** the manager declines (`--escalate-declined`), or the cap is used up with `ask: false` (or headless), or the run is unmanaged **→ THEN** `bkit workflows fail` enters the normal Failure Path.
- **IF** `bkit.workflows.<workflow>.escalate` is missing or invalid in `package.json` (and not frozen on the run) **→ THEN** `bkit counters escalate` (exit 5) and managed `bkit workflows fail` (exit 17) fail loudly before writing anything, with no hidden default.
- **WHEN** the run closes after one or more manager unstick episodes **→ THEN** `bkit workflows summary` renders `## Manager Unsticks`, `bkit workflows close` persists `outcome.unsticks`, and `bkit stats` renders `### Manager unsticks` with effort and model before and after.

### Concrete Example

**Setup:** A managed run (`<git-common-dir>/bkit-outbox/manage/260-milestone/active` present) runs `/bkit-build` for issue `#1177` with `bkit.workflows.build.escalate` set to `{ "ask": true, "maxEscalate": 2 }` in `package.json`. Build exhausts `build.holistic.maxAttempts` with one stale help line left and routes to the Failure Path.

**Steps:**

1. Build invokes `bkit workflows fail --workflow=build --fid=1177-slug --token=...` → Engine detects the active manage marker, counts 0 distinct manager `directed-fix` episodes (< 2), writes nothing, keeps the lock and session dir, and exits 8 with `handoff: "manager"`, `remaining: 2`.
2. Build stops and hands control to the manager; the manager calls `bkit counters escalate --file=... --workflow=build` → Engine exits 0 (`allowed: true`, `used: 0`, `max: 2`, `remaining: 2`).
3. The manager raises the worker from `medium` to `high`, directs a two-commit fix under `episode: "2026-12-15T01:10:00Z"` recorded via `bkit status row --type=directed-fix --field=by=manager ...`, drops back to `medium`, and re-enters holistic verify, which passes.
4. Build closes: `bkit workflows summary` reads `status.jsonl` and emits `## Manager Unsticks` showing 1 episode (2 commit rows), `medium → high`, model before/after, files, and why; `bkit workflows close` writes `outcome.unsticks` to `.bkit/stats.jsonl`; `bkit stats` renders `### Manager unsticks` with the before/after transition table.

**Outcome:** The stuck worker was handed to the manager instead of tearing down the run, multi-commit work in one episode counted once against `maxEscalate`, and both the run summary and `bkit stats` report the exact episode count and effort/model transition.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Multiple `directed-fix` rows share one `episode` id (multi-commit unstick, including `high → xhigh` mid-episode) | Counted as 1 episode against `maxEscalate`; summary and telemetry aggregate `commits` count, deduped `files`, first `effortBefore`/`modelBefore`, and last `effortAfter`/`modelAfter`. |
| `directed-fix` rows with `by: owner` exist in the active run | Excluded from `maxEscalate` counts, `## Manager Unsticks`, and `outcome.unsticks`. |
| Issue moves from `/bkit-plan` (2 episodes) to `/bkit-build`, or starts a second run of `/bkit-build` | Active-run scoping resets the count to 0 for the new workflow or new `workflow-started` run. |
| Cap reached (`used >= maxEscalate`) with `ask: true` in a live session | `counters escalate` exits 1 and `workflows fail` exits 8 (`handoff: "owner"`), printing the owner question and ready `bkit counters grant` command without releasing the lock or failing the run. |
| Manager attempts to call `bkit counters grant --point=<workflow>.escalate` after writing `owner-answer` with `by: manager`, after an earlier non-escalate `owner-pause`, by replaying a previously used `owner-answer`, or with no `owner-answer` | Refused (`granted: false`, exit 1, nothing written); only an owner `owner-answer` (`by: owner` or omitted) strictly after an `owner-pause` (`reason: "escalate"`) and strictly after any prior `allowance-granted` row for `<workflow>.escalate` authorizes an escalate allowance grant. |
| `maxEscalate` is set to `0` in `package.json` | Treated as a valid setting (0 manager episodes allowed before owner ask or Failure Path); if the owner later grants an allowance, the effective limit rises by 1 per grant (not `0 * 2 = 0`). |
| `bkit.workflows.<workflow>.escalate` is absent or invalid (`maxEscalate: -1`, `maxEscalate: 1.5`, `ask: "yes"`) and not frozen on the run | `counters escalate` exits 5 and managed `workflows fail` exits 17 loudly before any write, naming the missing/invalid setting; no hidden default is substituted. |
| Cap reached with `ask: false` or headless (`GITHUB_ACTION`) | `counters escalate` exits 1 with `route: "fail"`; `workflows fail` proceeds directly into the normal Failure Path. |
| Manager declines unstick and worker re-runs `bkit workflows fail --escalate-declined` | Bypasses the hand-off gate and runs the normal Failure Path (writes `workflow-failed`, releases lock, deletes session folder, posts `bkit:failed`). |
| Unmanaged run (no `<git-common-dir>/bkit-outbox/manage/*/active` marker) | `workflows fail` skips the hand-off check entirely and runs the existing Failure Path even if `escalate` is absent from `package.json`. |
| Failure occurs before Step 1 acquires the lock (`--token` absent or `status.jsonl` absent) | `workflows fail` runs the normal pre-lock failure path (writes no status row, releases no lock). |
| `outcome.unsticks` row has `episodes !== list.length` or `rows !== sum(list.commits)` | `telemetry.ts` `validate()` refuses the row before append. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** A managed run is active whenever the shared repository outbox holds an active manager run marker, matching how the host guardrail hooks already distinguish managed runs from direct workflows → If the manager starts runs without creating `<git-common-dir>/bkit-outbox/manage/<parent>/active`, `bkit workflows fail` treats the run as unmanaged and skips the Failure Path hand-off.
- **Assumption:** Manager unstick episodes are recorded via `bkit status row --type=directed-fix --field=by=manager` with a shared `episode` identifier across commits, as settled in `#1193` → If a manager writes rows with a different type or omits `episode`, `bkit counters escalate` refuses the malformed row (or does not count an unrelated type).
- **Assumption:** The manager prompt update on `#260` (switching from prompt journal counting to `bkit counters escalate` and removing the known-gap bullet) happens manually in a `#260` issue comment after this engine change lands, as stated in the session prompt → Until that comment is posted, the live manager prompt will still count episodes in its journal, though `bkit workflows fail` already enforces the engine cap and hand-off.
- **Assumption:** Live tracker search for related open issues (`plan-related-issues.md`) was unavailable during planning, so related-issue cross-checking relies on issues named in `plan-input-1.md` and the repository ledgers → If an unlisted open issue also modifies `workflows fail`, `counters`, or the five workflow Failure Path sections, its overlap will surface only at build or ship time.
- **Q1 — Shape of the per-workflow escalation setting:** Every existing workflow limit in settings pairs a boolean flag for asking the owner with a numeric cap inside a named sub-object for each workflow, and this feature needs both whether to ask the owner at the cap and the maximum number of manager unstick episodes across all five workflows (including workflows that currently have no other ask point). Which setting shape should the engine read and install seed? → Owner resolves at Gate 1.
  - A) Put both fields together in a per-workflow escalation object (`bkit.workflows.<workflow>.escalate` holding `{ "ask": true, "maxEscalate": 2 }` for each of `design`, `plan`, `build`, `debug`, and `ship`) — exact mirror of existing `{ "ask", "maxAttempts" }` and `{ "ask", "maxTurns" }` blocks, gives every workflow its own `ask` flag, and keeps `maxEscalate` as the exact cap key; requires nesting under `.escalate` rather than directly on `<workflow>`.
  - B) Put the cap directly on the workflow object (`bkit.workflows.<workflow>.maxEscalate` as a number) and add a separate boolean sibling (`bkit.workflows.<workflow>.escalateAsk`) — matches the literal dotted path `bkit.workflows.<workflow>.maxEscalate`, but introduces a new flat key-pair pattern that differs from every other `{ ask, max* }` block in `package.json`.
  - Recommended: A) Per-workflow `escalate` object (`{ "ask": true, "maxEscalate": 2 }`) — step 3 (`Decision order`), matching the existing `{ ask, maxTurns }` / `{ ask, maxAttempts }` pattern in `.bkit/core/engine/shared/settings.ts` and issue `#1188` § Constraints ("Mirror the `ask` / `maxAttempts` shape ... under `bkit.workflows.<workflow>`").
  - Default if unanswered: the plan assumes A
- **Q2 — Initial seeded values on install and upgrade:** Runtime code reads the escalation setting strictly with no hidden fallback default and fails loudly if missing, while install and upgrade seed new keys into `package.json` so projects start with explicit visible settings. Prior owner decision `1136-non-grill-ask-defaults-false` (`docs/decisions.jsonl`) set routine non-grill ask points to not pause for the owner by default, whereas `#1188` § Success criteria calls for asking the owner when the unstick cap is reached. What initial values should install and upgrade seed for each workflow? → Owner resolves at Gate 1.
  - A) Pause and ask the owner at the unstick cap after two manager episodes across all five workflows (seeding `{ "ask": true, "maxEscalate": 2 }` as an explicit carve-out from `1136-non-grill-ask-defaults-false`) — matches `maxAttempts: 2` across existing fix/merge loops and stops at the cap in live sessions (falling back to Failure Path in headless CI) so a manager cannot fail a run past its cap without owner approval.
  - B) Enter the Failure Path automatically after two manager episodes without asking the owner unless the project opts in (seeding `{ "ask": false, "maxEscalate": 2 }` following `1136-non-grill-ask-defaults-false`) — matches the default on routine fix loops, but causes a managed run that reaches its unstick cap to fail immediately without asking the owner unless the project flips `ask` to `true`.
  - Recommended: A) Pause and ask the owner after two manager episodes (`{ "ask": true, "maxEscalate": 2 }`, carving out from `1136-non-grill-ask-defaults-false`) — step 3 (`Decision order`), matching `#1188` § Success criteria ("At the cap, the check refuses a further episode, and the run asks the owner exactly as a used-up loop limit does now") and `maxAttempts: 2` in `package.json`.
  - Default if unanswered: the plan assumes A (if the owner prefers keeping `1136-non-grill-ask-defaults-false` across escalate points too, install/upgrade seeds `ask: false` instead and live runs at the cap enter the Failure Path unless flipped).
- **Q3 — Workflow word-ceiling budget for Failure Path hand-off edits:** The repository enforces an exact word count on the five workflow files so agent prompts stay lean, and the current workflow folder sits at its exact committed ceiling with zero headroom (`scripts/gate/bkit-text-ceiling.json`, `workflows.ceiling: 56195`). Updating that ceiling requires an interactive owner terminal (`docs/security.md` § Word ceiling update), while prior decision `1180-word-neutral-instruction-budget` (`docs/decisions.jsonl`) directs plans to stay word-neutral within touched passages unless the owner decides otherwise from measured deltas. How should Task 5 handle the workflow word ceiling when adding Failure Path exit 8 and exit 17 routes across all five workflows? → Owner resolves at Gate 1.
  - A) Keep the five Failure Path edits compact and word-neutral within touched passages (printing detailed hand-off guidance from `bkit workflows fail` exit 8 and trimming redundancy in the touched Failure Path blocks, verified by `pnpm bkit:text:ceiling check`), stopping for an owner decision with the measured word delta only if faithful edits cannot match the committed count — follows `1180-word-neutral-instruction-budget` and the `Fewer tokens` goal without requiring an interactive ceiling raise, but pauses Group 1 build if touched Failure Path trims cannot offset the new routes.
  - B) Have the owner run `pnpm bkit:text:ceiling update` interactively after reviewing the Failure Path additions to raise `workflows.ceiling` — allows explicit hand-off routes across all five workflows without balancing word trims, but requires an interactive owner terminal step before Group 1's unit gate can pass (`agent-text-ceiling.test.ts`).
  - Recommended: A) Keep Failure Path edits compact and word-neutral within touched passages, falling back to an owner decision with measured deltas if needed — step 2 and step 6 (`Decision order`, following `1180-word-neutral-instruction-budget` and `Fewer tokens`).
  - Default if unanswered: the plan assumes A (if faithful edits cannot stay word-neutral at `56195` words, Group 1 stops at build time and hands the measured word delta and diff to the owner).

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1188
```

Or, to address the reasons first: `/bkit-plan #1188`
