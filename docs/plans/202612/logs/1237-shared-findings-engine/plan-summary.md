Verdict: PASS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

PASS

- No unresolved finding, failing check, open task, accepted limitation or open deferral.

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1237-shared-findings-engine/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1237-shared-findings-engine/plan-v1-draft.md`, `docs/plans/202612/logs/1237-shared-findings-engine/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1237-shared-findings-engine/related-deferrals.md`, `docs/plans/202612/logs/1237-shared-findings-engine/related-failures.md`, `docs/plans/202612/logs/1237-shared-findings-engine/plan-related-issues.md` |
| plan-review | CONCERNS | 22 | 1 | `docs/plans/202612/logs/1237-shared-findings-engine/plan-review-1.md`, `docs/plans/202612/logs/1237-shared-findings-engine/plan-review-2.md`, `docs/plans/202612/logs/1237-shared-findings-engine/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1237-shared-findings-engine/plan-v2-reviewed.md`, `docs/plans/202612/logs/1237-shared-findings-engine/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1237-shared-findings-engine/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1237-shared-findings-engine/plan-v1-draft.md`, `docs/plans/202612/logs/1237-shared-findings-engine/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1237-shared-findings-engine/related-deferrals.md`, `docs/plans/202612/logs/1237-shared-findings-engine/related-failures.md`, `docs/plans/202612/logs/1237-shared-findings-engine/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1237-shared-findings-engine/plan-review-1.md`, `docs/plans/202612/logs/1237-shared-findings-engine/plan-review-2.md`, `docs/plans/202612/logs/1237-shared-findings-engine/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1237-shared-findings-engine/plan-v2-reviewed.md`, `docs/plans/202612/logs/1237-shared-findings-engine/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

Three review steps report findings in one shared format: the build challenge, plan review (with its scope check) and design review. For each finding the next step and the owner see what it is, its severity, how sure the reviewer is and on what basis, the evidence, and whether it is confirmed, rejected with a reason, or still needs checking. When a serious finding rests only on a guess, the orchestrator tries to reproduce it before a fix is planned; a build challenge re-review looks at the code changed since round 1 plus the findings still open, so rounds end, and a check that never ran never counts as a pass.

### Success Criteria

1. The build challenge, plan review (both reviewers and the scope check) and design review write findings with severity, confidence, evidence and location, and the engine gives each finding a stable id and its status; build challenge findings keep the in-goal mark of #1177. Reports written before the change still read, with a missing confidence counted as unmarked.
2. No distinct finding is lost when reports are merged, when a Decision Pause accepts a finding, or when plan review round 2 overwrites its round-1 files; every finding still open carries over to the next round.
3. Before a fix is planned, the orchestrator checks each High or Critical finding (plan and design: each `CRITICAL` item) whose reviewer only suspects it, running a reproducing test or command first. A disproved finding is not built and its reason is kept where the owner sees it; one still unsettled after the last challenge round stops the run, attended or headless, once the safe routine checks finish, and the run goes on only when a human grants more rounds (Q2, D34).
4. A build challenge round 2 reviews the code changed since round 1 plus the open findings, widens to the file of any earlier finding whose evidence a later change touched, and marks each finding new or came back; that split is printed for #1192.
5. A missing report, a finding never checked, or a spent round budget never yields a PASS.

### Process Sketch

- **WHEN** build-challenge reviewers write findings with severity, confidence, evidence, location, and optional `Prior` **→ THEN** `bkit steps finish` and `bkit challenge merge` parse them through `review-findings.ts`, assign stable `{S}{round}-{n}` ids, and merge without losing distinct same-line findings.
- **WHEN** a `HIGH` or `CRITICAL` finding is `possible` with no valid check row this round **→ THEN** `bkit challenge merge` writes nothing to the plan and routes `validate`, and the orchestrator reproduces or checks it (up to the per-round check budget) and records a `finding-check` row via `bkit review check`.
- **WHEN** the check confirms or rejects a finding **→ THEN** confirmed findings are built, rejected findings are omitted from the plan and listed with their reason in the build summary, and still-unsettled High/Critical findings are still built.
- **WHEN** a Decision Pause accepts a finding **→ THEN** the pause item names the finding id after `Task {N}` and every accept reader (`mergeFindings`, `roundTrend`, `challengeResolution`) matches by finding `key`, preserving other findings at the same line.
- **WHEN** build challenge round 2 runs **→ THEN** `bkit review open --step=build-challenge --artifact={path}` supplies open findings and the narrowed diff since round 1 plus stale-evidence widened files, and the merge reports `new`, `cameBack`, `matchedByText`, and `unknownPrior`.
- **IF** a `HIGH` or `CRITICAL` finding remains unsettled after the last challenge round **→ THEN** after Steps 12+ finish, Step 15 sub-step 1 opens one `UNSETTLED` hard-blocker pause (`Try again` grants one more `build.challenge` allowance and re-enters Step 11; `Stop` ends the run; headless stops on the Failure Path with no `Accept (assumed)`).
- **IF** a report is missing, a finding is `needs-validation` or unsettled High/Critical, or the round/check budget is spent with open findings **→ THEN** `reviewVerdict` floors the step verdict below `PASS`.

### Concrete Example

**Setup:** A build run in a consumer checkout reaches Step 11 (Build Challenge) round 1 with both `@bkit-build-challenge-1` and `@bkit-build-challenge-2` running.

**Steps:**

1. Reviewers write `build-challenge-1.md` and `build-challenge-2.md` with three findings: a `HIGH` `possible` finding `C1-1` at `src/a.ts:10`, a `MEDIUM` `likely` finding `C1-2` at `src/a.ts:10` (same line, different title), and a `HIGH` `possible` finding `C1-3` at `src/b.ts:20` → `bkit steps finish` parses them through `review-findings.ts`, assigns ids `C1-1`, `C1-2`, `C1-3`, and writes `challengeFindings` (no status stored).
2. Orchestrator runs `bkit challenge merge` → Engine sees `C1-1` and `C1-3` are `needs-validation`, leaves the plan untouched, and returns `route: "validate"`, `needsValidation: 2`.
3. Orchestrator runs a read-only check on `C1-1` (disproved) and `bkit:test:file` on `C1-3` (inconclusive) → Orchestrator records `bkit review check` `rejected` (`basis: read`, evidence `src/a.ts`) for `C1-1` and `unsettled` (`basis: ran`, evidence `src/b.ts`) for `C1-3`.
4. Orchestrator re-runs `bkit challenge merge` → `C1-1` is excluded from the plan (`rejected: 1`), `C1-2` and `C1-3` are appended as plan tasks (`route: "fix"`). At a Decision Pause, accepting `Task 14 C1-2 [src/a.ts:10]` does not drop another finding at `src/a.ts:10`.
5. Round 2 runs `bkit review open --step=build-challenge --artifact=...` → Reviewers receive only open findings plus files changed since round 1's commit (plus `src/a.ts` if a fix touched it, resetting `C1-1` to stale). After round 2 fixes and Step 12 green tests, `C1-3` is still unsettled.
6. Step 15 sub-step 1 opens one `UNSETTLED` pause with `Try again` and `Stop` (no `Accept`, no recommendation) → In a session, the owner chooses `Try again`, `bkit decisions route` writes an `allowance-granted` row for `build.challenge` and returns to Step 11; headless, the run stops on the Failure Path naming `C1-3`.

**Outcome:** Rejected findings are never built and appear with their reason in `build-summary.md`, distinct same-line findings survive accepts, round 2 reviews narrowed scope with `cameBack`/`new` counts, and no unsettled High/Critical finding passes silently.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Two reviewers report different problems on the same line | Both survive the merge (the merge already keys on location, severity and title), and accepting one of them at a Decision Pause no longer drops the other. |
| A finding fixed in round 1 is raised again in round 2 | It counts as came back only when the reviewer cites its id or it has the same location, severity and title; a match on file and title alone is printed apart and never feeds #1192. |
| A design review writes its findings as `###` headings instead of list items | The report goes back once through report repair, with the item shape named, before any finding gets an id (deferred to P-2 / `WS-7`; in P-1, build-challenge reports already require task-block form). |
| A change after round 1 touches a file that an earlier check's evidence relied on | That finding goes back to needs-validation and its file joins round 2's scope. |
| Running the reproduction could itself cause the suspected harm | The run pauses for the owner before the check runs (`CHECK_HARM` hard-blocker pause with `Run check`, `Skip check`, and `Stop`, returning to Step 11 on `Run check` or `Skip check`). |
| A report has no confidence field (written before the change, or a reviewer forgot it) | The finding reads as `likely`, is acted on as today and counted as unmarked; when all findings in a report lack confidence, a `[bkit-challenge]`/`[bkit-review]` warning and best-effort friction row are emitted. |
| Reviewers disagree on a Critical finding | A pair that differs only in severity stays two findings, is printed as a severity pair, and one check settles both; the merge keeps the stronger confidence; only check evidence or the owner closes it, never a majority. |
| The round limit is reached while a High finding is still unsettled | Its fix is built as the owner's severity rule requires, the safe routine checks finish, and the run stops with the finding, the results and what is still unknown, attended or headless. It goes on only when a human grants more challenge rounds; nothing is accepted as assumed (D34). |
| The planned test for an unsettled finding goes red before the fix | The finding becomes confirmed without another check. |
| A build report writes `**Confidence:**`, `**Evidence:**`, or `**Prior:**` on the task heading line | The reader accepts fields on the first line, prefers an own-line field when both exist, and strips field text before computing the title and `key` (D35). |
| A report writes `**Confidence:** proven` without `**Evidence:**`, or writes an out-of-set confidence | `proven` without evidence degrades to `likely`; an out-of-set value (after case/whitespace normalisation) fails `parseFindings` / `challenge merge` with exit 22 and causes `steps finish` to emit `{ reask, problem }` with exit 6 (`EXIT_INVALID`) so report repair runs. |
| `bkit review check` receives an identical retry, a conflicting second result, or an over-budget check | Identical retry replays with `replayed: true`; conflicting result, unknown id, key mismatch, rejection without evidence, or spent budget refuses with a `[bkit-review]` event and non-zero exit code. |
| `git diff --name-only {sha}` fails or round 1's commit does not resolve | Stale-evidence check treats every checked finding as stale with one `[bkit-review]` line; `bkit review open` falls back to the whole-run diff with one `[bkit-review]` line instead of exiting 2. |
| `bkit challenge merge` routes `validate` a second time in the same round | `bkit-build.md` Step 11 sends the second `validate` in one round to the **Failure Path**. |
| A second build run of the same feature starts after an earlier run wrote `finding-check` rows | `review-findings.ts` reads only rows after `activeRunStart`, so earlier runs' checks and ids never bleed into the new run. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Name of the free-text explanation field on a finding check record:** Each check record stores a short free-text explanation of why a finding was confirmed, rejected, or left unsettled. The naming reference for status rows reserves one field name for fixed lists and uses a separate short name for free-text explanations, whereas the parent design used the fixed-list name in its draft schema. Should the check record follow the status-row naming reference for free-text explanations, or keep the parent design's draft field name? → Owner confirms at Gate 1.
  - A) Follow the status-row naming reference for free-text explanations (`why` on `finding-check` rows) — keeps free-text explanations distinct from fixed-list reasons across status rows (`#1193` § Field names) and avoids a later rename.
  - B) Keep the parent design's draft field name (`reason` on `finding-check` rows) — matches the parent design's draft schema text verbatim (`docs/plans/202612/883-validate-findings-make-design.md` § Data Model), at the cost of diverging from `#1193` § Field names.
  - Recommended: A) Follow the status-row naming reference (`why`) — earlier owner-settled conventions govern status-row field naming, and the parent design explicitly defers check-row naming to that convention (`Decision order` step 2: `#1193` and `#883` § Risks).
  - Default if unanswered: the plan assumes A (`why` on `finding-check` rows and a single canonical `--why` flag on `bkit review check`, with no unused alias per decision `489-no-code-without-a-production-caller`).
- **Assumption:** The new status row type name `finding-check` is valid under `#1193` (it does not use any reserved prefix `directed-*`, `owner-*`, `manager-*`, or `manage-*`, and is listed in `ENGINE_ROW_TYPES` and both `MARK_ROWS` copies) → If `#1193` later reserves `finding-*`, `bkit status row` and `bkit-harvest.mjs` parity tests would require a rename.
- **Assumption:** A planned test that stays green before its fix keeps `bkit tests red`'s existing exit-1 gap handling and leaves the finding unsettled/needs-validation with no new refusal → If a new refusal were expected, Step 7's test-first loop would need an extra route.
- **Assumption:** Extending `continuedByOwner` in `.bkit/core/engine/commands/workflow/counters.ts` for `point === "build.challenge"` to accept an `owner` all-`Try again` answer on a multi-item `UNSETTLED` pause (without a loop question, and never in headless mode or by `manager`) is sufficient for `grantLoopAllowance` when `build.challenge` has `ask: false` → If another caller depends on `continuedByOwner` requiring a `decision-counts` loop item, `grantLoopAllowance` would return `ask-off` and refuse to grant the extra round.
- **Assumption:** Per design D24, `pnpm bkit:text:ceiling check` will fail after adding the new prompt and workflow wording (local `dev` ceilings sit at their exact totals: `prompts: 84102`, `workflows: 56337` in `scripts/gate/bkit-text-ceiling.json`), so the build will stop and report the measured overrun per folder for the owner to run `pnpm bkit:text:ceiling update --reason "<why>"` → If the owner prefers cuts elsewhere instead of a raise, Task 9's wording pass would need to be revised.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1237
```
