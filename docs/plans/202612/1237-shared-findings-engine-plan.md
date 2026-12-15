<!-- bkit:anchor
baseSha: f3baf962dd2f3dccfc9e338aa8836f9290817380
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Shared Findings Engine and Build Challenge Validation (#1237) Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

This plan implements Suggested Plan **P-1** of `docs/plans/202612/883-validate-findings-make-design.md` for `#1237`: the shared findings engine module, active-run status derivation, `finding-check` rows, floored verdict, `bkit review` verbs (`open`, `check`), and end-to-end build-challenge integration with prompts, workflow routes, build summary lists, docs, and indexes.

- **Workstreams covered:** `WS-1`, `WS-2`, `WS-3`, `WS-4`, `WS-5`, `WS-6`, `WS-10` (P-1). Plan and design review integration (`WS-7`, `WS-8`, `WS-9`, `WS-11` — P-2) is excluded; plan and design reviews keep today's behaviour until P-2 lands.
- **Workstream dependencies:** None (`P-1` requires `[]`; status row naming coordinates with `#1193`, which is open and already settled on row/field naming conventions).
- **Existing design ledger rows:** Parent design `#883` already recorded its owner decisions (`883-decide-review-practices-without-comparative-trial`, `883-finish-safe-checks-before-owner-review`, `883-unsettled-high-after-round-two-stops-for-human-rounds`, `883-confidence-words-proven-likely-possible`, `883-finding-fields-read-from-first-line-too`, `883-reproduce-without-test-file-script-read-only`) in `docs/decisions.jsonl` and its out-of-scope deferrals (`883-oos-*`) in `docs/deferrals.jsonl`.

**Related Issues:**

- #883 — Validate findings and make review converge (open) — https://github.com/cbartens/bkit/issues/883
- #1156 — Update step: engine judges whether each review finding was applied (open) — https://github.com/cbartens/bkit/issues/1156
- #785 — Review findings: add a confidence level next to severity (open) — https://github.com/cbartens/bkit/issues/785
- #1177 — Build challenge: judge each finding against the plan's goal (closed) — https://github.com/cbartens/bkit/issues/1177
- #1196 — Friction report: 26 entries from bkit 6.3.0 (open) — https://github.com/cbartens/bkit/issues/1196
- #1164 — Feature: one-time owner passes for confirm-only actions in workflows (open) — https://github.com/cbartens/bkit/issues/1164
- #1192 — Feature: Fix loops raise model or effort when a round does not help (open) — https://github.com/cbartens/bkit/issues/1192
- #1193 — Status rows: one set of types for owner and manager directions (open) — https://github.com/cbartens/bkit/issues/1193
- #1215 — Verifiers flag the owner's word-limit raise as unrecorded (open) — https://github.com/cbartens/bkit/issues/1215
- #1047 — A moved finding line creates a duplicate LOW deferral (open) — https://github.com/cbartens/bkit/issues/1047
- #1094 — Manage: v6.4 milestone (open) — https://github.com/cbartens/bkit/issues/1094

---

## 👤 ⚠️ Acceptance Scenario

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

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Parses `**Confidence:**` (case/whitespace normalised), `**Evidence:**` (`proven` without evidence → `likely`), and `**Prior:**`, and refuses out-of-set confidence with exit 22 | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 1 |
| Reads `**Confidence:**`, `**Evidence:**`, and `**Prior:**` from the finding's first line, prefers own-line values when both exist, and strips field text before building title and `key` | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 1 |
| Counts absent confidence as `likely` + `unmarkedConfidence` and emits warning when all findings in a report lack confidence | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 1 |
| Keeps stronger confidence on same-key merge and reports same-key-apart-from-severity pairs as `matchedBySeverity` | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 1 |
| Assigns `{S}{round}-{n}` ids in deterministic merge order (`build-challenge-1` before `build-challenge-2`) and preserves a cited `Prior` id | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 1 |
| Reads legacy snapshot entries without `id` or `confidence` as `likely` with position id and ignores unknown keys | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 1 |
| Derives `needs-validation` for `possible` `HIGH`/`CRITICAL` regardless of goal mark and leaves `possible` `MEDIUM`/`LOW` as `open` | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 2 |
| Binds `finding-check` rows by active run (sliced locally), `id`, and `key`, deduplicates union-merged identical check rows, settles severity pairs, logs ignored rows, and keeps/resets checks by key on renumbering | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 2 |
| Confirms an unsettled finding when its planned test (joined via `PlanTaskBlock[]`) records `"red"` or `"red-not-loaded"` in `build-tests-red` | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 2 |
| Derives round-2 `match` (`cited`, `key`, `text`, `new`) with only `cited`/`key` in `cameBack` and `text` in `matchedByText` across reworded title, shifted line, and changed severity | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 2 |
| Resets checked findings to stale when working-tree `git diff --name-only {sha}` touches normalised `evidence.files`, and treats all as stale on diff failure | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 2 |
| Enforces per-round check budget (`maxPerGroup`) in severity-then-report order and counts excess findings as `overBudget` unsettled | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 2 |
| Derives floored `reviewVerdict`: never `PASS` on `needs-validation`, unsettled High/Critical, or spent budget with open findings; `FAIL` on `CRITICAL` | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 2 |
| `bkit review check` validates flags, scrubs/caps `why` and `evidence.run`, replays identical retry with `replayed: true`, and refuses conflicting result, missing evidence, or spent budget | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 3 |
| `bkit review open` emits open findings with status basis and `unsettledHigh` entries with plan task numbers and check history | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 3 |
| `bkit review open` prints open findings with status basis and writes `--artifact` | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| `bkit review open` builds round-2 scope from round-1 step commit plus stale-evidence widened files, falling back to whole-run diff on unresolved base | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| `bkit review check` writes `finding-check` row with `scrubSecrets`, 500-char cap, and normalised repo-relative `evidence.files` | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| `bkit review check` replays identical retry with `replayed: true` and refuses a different result for an already-checked finding | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| `bkit review check` refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent check budget | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| `bkit status row --type=finding-check` refuses the engine-owned type and points to `review check` | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 3 |
| `bkit steps finish` for `build-challenge` writes `challengeFindings` with `id`, `key`, `confidence`, `confidenceMarked`, and no status, and re-asks with exit 6 (`EXIT_INVALID`) on out-of-set confidence | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `bkit steps finish` for `build-challenge` emits a warning and appends a best-effort `.bkit/friction.jsonl` row (failing open on write error) when all findings omit `**Confidence:**` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `bkit challenge merge` routes `validate` without changing the plan when a `possible` `HIGH` or `CRITICAL` finding has no check this round | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 4 |
| `bkit challenge merge` excludes `rejected` findings from the plan and builds `confirmed`, `open`, and unsettled findings | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 4 |
| `bkit challenge merge` keeps a second distinct finding on the same line when the first is accepted by id/key (attempt-scoped snapshot, active run only, legacy location fallback when no id is named) | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 4 |
| `bkit challenge merge` derives stable ids across resume, exposes task and overflow finding ids additively, and prints all new counts in JSON and stderr | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 4 |
| `bkit challenge merge` preserves severity pairs as two findings and settles both with one check row | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 4 |
| `roundTrend` `inGoalCount` filters accepted findings by finding `key` instead of bare location | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 4 |
| `challengeResolution` matches accepts by finding `key` (with legacy location fallback) so a second finding at the same line stays unresolved | Unit | `.bkit/core/engine/commands/workflow/summary-findings.test.ts` | 5 |
| Build summary lists rejected findings (read-based rejections apart), still-unsettled High/Critical findings, and `unmarkedConfidence` | Unit | `.bkit/core/engine/commands/workflow/summary-findings.test.ts` | 5 |
| `buildSummary` floors a raw header `PASS` `build-challenge` step row via `reviewVerdict` when unchecked or unsettled findings remain | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 5 |
| `run-facts.ts` build challenge verdict reads floored `reviewVerdict` instead of raw header `PASS` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |
| `bkit decisions route` grants a `build.challenge` allowance, raises the challenge limit, recomputes `challengeRound`/`challengeDone`, and routes to Step 11 on owner `Try again` for `UNSETTLED` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| `bkit decisions route` routes to stop on `UNSETTLED` `Stop` and grants nothing in a headless run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| `bkit decisions route` returns `CHECK_HARM` `Run check` and `Skip check` to Step 11 and routes `Stop` to stop | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| `bkit status resume` computes allowance-aware `challengeMax` and `challengeDone: false` after an `UNSETTLED` `Try again` grant | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 6 |
| `bkit-build.md` Step 11 handles `validate`, sends a second `validate` in one round to Failure Path, and passes `bkit review open` artifact on round 2 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |
| `bkit-build.md` Step 15 opens one `UNSETTLED` hard-blocker pause (`Try again` / `Stop`, no `Accept`) and skips only on an open or post-latest-challenge `Question: UNSETTLED` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |
| `bkit-build.md` Decision Pause names the finding id after `Task {N}` on `CHALLENGE` items and `{id} [{loc}]` on overflow items | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |
| `bkit-build.md` Step 11 opens `CHECK_HARM` before a harmful check and `Resume` maps `UNSETTLED` to `build.challenge` (and `UNPROVEN` to `build.verify`) | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |
| `run-facts.test.ts` `build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS` fixture includes required `Step` fields (`status`, `parentSha`, `artifacts`) so `tsc -p tsconfig.test.json` passes | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 10 |
| review open retains round-1 unsettled HIGH finding in unsettledHigh when round 2 finishes PASS with no findings | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 11 |
| review open keeps confirmed finding settled and preserves unsettled check history after fix commits modify evidence files | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 12 |
| resolveAcceptedFindings ignores sibling ids in question prose and preserves legacy accepts containing alphanumeric dash tokens | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 13 |
| normalizeEvidenceFile returns empty string for blank or dot inputs and strips line-range suffixes | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 14 |
| review open fails non-zero when round-2 base commit and fallback whole-run diff both fail to resolve | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 15 |
| review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 16 |
| checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 17 |
| challenge merge ignores superseded round-1 checks with unresolved sha when round 2 holds a fresh check | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 18 |
| checkStaleEvidence rejects leading-dash and empty sha without writing files and marks checks stale | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 19 |
| decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 20 |
| review check refuses empty dot and out-of-repo evidence-file paths | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 21 |
| resolveAcceptedFindings matches finding ids only in item title and ignores non-CHALLENGE pauses like UNPROVEN | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 22 |
| review check refuses a round that has no step-done snapshot instead of falling back to an earlier round | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 23 |
| review open exits EXIT_NO_STATUS with structured error on malformed or null status.jsonl lines | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 24 |
| parseFindings accepts backticked Confidence and Prior and meta lines starting with Confidence before Severity | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 25 |
| review check refuses a round that has no step-done snapshot instead of falling back to round 1 | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 26 |
| review open rejects traversal fid and step and invalid or regex-meta workflow values | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 27 |
| review open does not mark a round-1 rejected finding stale after round 2 finishes PASS without re-raising it | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 29 |
| build challenge verdict in run-facts folds unsettled round-1 HIGH finding when round 2 finishes PASS with empty findings | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 30 |
| buildSummary uses later-round finding checks to settle round-1 CRITICAL findings and deduplicates cross-round lists | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 31 |
| decisions route stays idempotent and keeps route challenge when retried on an UNSETTLED pause after allowance-granted | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 32 |
| review open uses only the latest step-done attempt per round so dropped findings from a reformat retry do not stay in unsettledHigh | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 33 |
| buildBlock uses only the latest step-done attempt per round so a superseded null snapshot does not floor build challenge verdict | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 33 |
| assignFindingIds avoids duplicate ids when a cited Prior id collides with a sequential slot | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 34 |
| challenge merge includes legacy roundless round-1 snapshots in priorIds matching steps finish | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 34 |
| steps finish excludes same-round attempts from priorIds on a reformat retry | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 34 |
| mergeFindings keeps explicit possible confidence over an unmarked default from the other reviewer | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 35 |
| review check supersedes a stale same-round rejected check instead of throwing EXIT_CONFLICT or replaying the stale sha | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 36 |
| continuedByOwner ignores non-UNSETTLED pauses whose body quotes Question: UNSETTLED | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 37 |
| decisions route stops UNSETTLED when the routed pause lacks owner approval even if another pause matches continuedByOwner | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 37 |
| normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 38 |
| review check enforces active worktree containment and rejects drive-letter evidence-file paths | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 38 |
| resolveAcceptedFindings ignores assumed accepts rejected by the owner | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 39 |
| normalizeEvidenceFile returns repo-relative paths from a repo subdirectory so checkStaleEvidence detects edits | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 40 |
| review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 41 |
| continuedByOwner reads decisionHeader Question for UNSETTLED and ignores Question UNSETTLED prose in other pauses | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 42 |
| review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 43 |
| buildBlock respects owner-accepted challenge findings when computing floored build.challenge.verdict | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 44 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2026-12-14)_

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Proposed new names:**

<!-- prettier-ignore -->
| Kind | Proposed name | Notes |
| --- | --- | --- |
| Leaf engine module | `.bkit/core/engine/commands/workflow/review-findings.ts` | Shared findings record, build parser, status derivation, matching, stale check, budget, and `reviewVerdict` (D21). |
| CLI noun & verbs | `bkit review open`, `bkit review check` (`.bkit/core/engine/commands/workflow/review.ts`) | Shared across build challenge (P-1) and plan/design review (P-2) (D22). |
| Status row type | `finding-check` | Engine-only row in `status.jsonl`, registered in `ENGINE_ROW_TYPES` and both `MARK_ROWS` copies; does not clash with `#1193` reserved prefixes. |
| Check row text field | `why` (Q1 default) | Free-text explanation on `finding-check`, aligned with `#1193` § Field names (`why` = free text, `reason` = fixed set). |
| Stderr log prefix | `[bkit-review]` | Structured stderr events for `bkit review` and `review-findings.ts` (`docs/observability.md` § Log Format). |
| Merge route | `validate` | Returned by `bkit challenge merge` when any `possible` `HIGH`/`CRITICAL` finding has no valid check this round. |
| Pause question | `UNSETTLED` | Step 15 sub-step 1 hard-blocker pause (`From: summary`, `PAUSE_POINT: build.challenge`, options `Try again` / `Stop`, no `Accept`); added to `BARE_COUNT_QUESTIONS`. |
| Pause question | `CHECK_HARM` | Step 11 harmful-check hard-blocker pause (`From: challenge`, `PAUSE_POINT: build.challenge`, options `Run check` / `Skip check` / `Stop`, no `Accept`); added to `BARE_COUNT_QUESTIONS`. |

**Breaking / coupling notes:**

- **Engine and workflow ship together:** `bkit challenge merge` returning `route: "validate"` reaches the Failure Path in any `bkit-build.md` that does not handle `validate` (`bkit-build.md:1114-1121`). Both land in this plan and release together.
- **No migration required:** Legacy `challengeFindings` snapshot entries without `id` or `confidence` continue to read as `confidence: "likely"` with position-derived ids; older bkit versions ignore `finding-check` rows and extra snapshot keys.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above. _(Confirmed by owner on 2026-12-14)_

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Name of the free-text explanation field on a finding check record:** Each check record stores a short free-text explanation of why a finding was confirmed, rejected, or left unsettled. The naming reference for status rows reserves one field name for fixed lists and uses a separate short name for free-text explanations, whereas the parent design used the fixed-list name in its draft schema. Should the check record follow the status-row naming reference for free-text explanations, or keep the parent design's draft field name? → Owner confirms at Gate 1.
  - A) Follow the status-row naming reference for free-text explanations (`why` on `finding-check` rows) — keeps free-text explanations distinct from fixed-list reasons across status rows (`#1193` § Field names) and avoids a later rename.
  - B) Keep the parent design's draft field name (`reason` on `finding-check` rows) — matches the parent design's draft schema text verbatim (`docs/plans/202612/883-validate-findings-make-design.md` § Data Model), at the cost of diverging from `#1193` § Field names.
  - Recommended: A) Follow the status-row naming reference (`why`) — earlier owner-settled conventions govern status-row field naming, and the parent design explicitly defers check-row naming to that convention (`Decision order` step 2: `#1193` and `#883` § Risks).
  - **Settled (owner, 2026-12-14):** A) `why` on `finding-check` rows and `--why` on `bkit review check` (decision `1237-finding-check-explanation-field-why`).
  - Default if unanswered: the plan assumes A (`why` on `finding-check` rows and a single canonical `--why` flag on `bkit review check`, with no unused alias per decision `489-no-code-without-a-production-caller`).
- **Assumption:** The new status row type name `finding-check` is valid under `#1193` (it does not use any reserved prefix `directed-*`, `owner-*`, `manager-*`, or `manage-*`, and is listed in `ENGINE_ROW_TYPES` and both `MARK_ROWS` copies) → If `#1193` later reserves `finding-*`, `bkit status row` and `bkit-harvest.mjs` parity tests would require a rename.
- **Assumption:** A planned test that stays green before its fix keeps `bkit tests red`'s existing exit-1 gap handling and leaves the finding unsettled/needs-validation with no new refusal → If a new refusal were expected, Step 7's test-first loop would need an extra route.
- **Assumption:** Extending `continuedByOwner` in `.bkit/core/engine/commands/workflow/counters.ts` for `point === "build.challenge"` to accept an `owner` all-`Try again` answer on a multi-item `UNSETTLED` pause (without a loop question, and never in headless mode or by `manager`) is sufficient for `grantLoopAllowance` when `build.challenge` has `ask: false` → If another caller depends on `continuedByOwner` requiring a `decision-counts` loop item, `grantLoopAllowance` would return `ask-off` and refuse to grant the extra round.
- **Assumption:** Per design D24, `pnpm bkit:text:ceiling check` will fail after adding the new prompt and workflow wording (local `dev` ceilings sit at their exact totals: `prompts: 84102`, `workflows: 56337` in `scripts/gate/bkit-text-ceiling.json`), so the build will stop and report the measured overrun per folder for the owner to run `pnpm bkit:text:ceiling update --reason "<why>"` → If the owner prefers cuts elsewhere instead of a raise, Task 9's wording pass would need to be revised.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2026-12-14)_

---

## Alternative Approaches & Recommendations

- **Smallest alternative (settled by parent design `docs/plans/202612/883-validate-findings-make-design.md` § Approaches Considered, D1):** A shared prompt clause for confidence and evidence with build-only changes in `challenge.ts` (`Ideate-1 B`), leaving out the leaf module `review-findings.ts`, the `bkit review` noun, and engine-owned check rows (`finding-check`). It gives up cycle-free reuse for P-2 (`plan-review`, `design-review`), enforced check validation (`Checks over instructions`), and a single verdict floor (`reviewVerdict`). The plan does **not** take this smallest alternative; it takes the parent design's engine-owned leaf module + `bkit review` verbs (**Decision order** step 2: parent design D1, D21, D22; step 6: `Quality code out`, `Engine over agents`, `Checks over instructions`).
- **Keep findings helpers inside `challenge.ts` instead of extracting `review-findings.ts`:** Rejected (**Decision order** step 2: `958-audit-report-reader-in-leaf-module`, design D21). Importing `challenge.ts` from `steps.ts`, `run-facts.ts`, `summary-findings.ts`, and `review.ts` creates a circular import chain through `open-decision.ts` and `ledgers/status.ts` that fails in the built CLI.
- **Record check rows via free-form `bkit status row --type=finding-check`:** Rejected (**Decision order** step 2: design D22; step 6: `Checks over instructions`). `bkit status row` validates no per-type fields, cannot enforce id/key binding, evidence presence, `scrubSecrets`, replay, or the per-round check budget.
- **Dedicated `docs/findings.jsonl` ledger:** Rejected (**Decision order** step 1: `docs/security.md` § Public repo content forbids committing open security findings with file/line into a permanent ledger; step 2: `1177-challenge-round-trend-pause` keeps snapshots on `status.jsonl` step rows; step 6: `One home per fact`).
- **Future phase (P-2, outside `#1237`):** Wire `plan-review` (with `bkit-plan-scope-check`) and `design-review` into `review-findings.ts`, `bkit review open`/`check`, `reviewFindings` snapshots, and update prompts (`WS-7`, `WS-8`, `WS-9`, `WS-11`). Recommended as the immediate follow-up plan once P-1 lands.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Plan and design review engine integration, prompts, workflows, and docs (`WS-7`, `WS-8`, `WS-9`, `WS-11`) | `Exempt` — declared out of scope for P-1 (`#1237`); plan and design reviews keep today's behaviour until P-2 lands. | Suggested Plan **P-2** of `docs/plans/202612/883-validate-findings-make-design.md` |
| Audit, build verify, and ship deferred sweep reports | `Exempt` — parent design `#883` § Out of Scope (Q8); they keep their own formats. | Existing deferral `883-oos-shared-finding-format-audit-verify-sweep` |
| Checking `MEDIUM` and `LOW` findings before they are built | `Exempt` — parent design `#883` § Out of Scope (Q2, Q9 cover `HIGH` and `CRITICAL` only). | Existing deferral `883-oos-validate-medium-findings` |
| Checking that plan and design update steps applied each finding | `Exempt` — parent design `#883` § Out of Scope (D9). | `#1156`, existing deferral `883-oos-update-steps-applied-check` |
| Raising the fixer's model or effort when findings come back | `Exempt` — parent design `#883` § Out of Scope (Q6; P-1 only prints the `new`/`cameBack` split). | `#1192` |
| A measured comparison of review quality before and after, check-quality measurement, and review health in `bkit stats` | `Exempt` — parent design `#883` § Out of Scope (Q5, decision `883-decide-review-practices-without-comparative-trial`). | `#43`, existing deferrals `883-oos-measure-check-quality`, `883-oos-review-health-stats` |
| Changing `bkit.workflows.build.challenge.maxAttempts` (stays 2), a manager grant of more rounds under `/bkit-manage`, or refining the `Runs finish unattended` project goal | `Exempt` — parent design `#883` § Out of Scope (decision `883-unsettled-high-after-round-two-stops-for-human-rounds`). | Existing deferrals `883-oos-manager-grants-challenge-rounds`, `883-oos-refine-runs-finish-unattended-goal` |
| Feeding visual-audit (`#882`) or Semgrep (`#956`) results, adding a SARIF writer or new runtime dependency, or seeding `bkit:test:file` | `Exempt` — parent design `#883` § Out of Scope. | `#882`, `#956`, existing deferrals `883-oos-sarif-writer`, `883-oos-seed-test-file-script` |
| Merging near-identical location matchers in `summary-findings.ts` and `challenge.ts` beyond accept-by-key, and overall orchestrator context budget | `Exempt` — parent design `#883` § Out of Scope (P-1 bounds its own check cost via D29). | `#1196`, existing deferrals `883-oos-merge-location-matchers`, `883-oos-orchestrator-context-budget` |
| Consolidating active-run status row slicing helpers across `counters.ts`, `run-facts.ts`, and `review-findings.ts` into a single shared helper in `.bkit/core/engine/ledgers/status.ts` | `Exempt` — outside P-1 scope (`review-findings.ts` slices locally to stay a pure leaf); can be proposed separately once P-1 and P-2 stabilise. | Follow-up refactor after P-1 / P-2 |
| Shell-guard edit-analysis limit hardening in `.bkit/core/hooks/guardrails-*.js` (`shell-edit-analysis-limit-skips-later-writes-so-ledger-write-not-denied`) | `Exempt` — separate low-severity hook fix outside `#1237` (D16 keeps existing shell-guard tiers as the floor). | Existing `docs/failures.jsonl` row `shell-edit-analysis-limit-skips-later-writes-so-ledger-write-not-denied` |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| A moved finding line creates a duplicate LOW deferral (`#1047`) | `#1047` (open) | `.bkit/core/engine/commands/workflow/challenge.ts` (`lowDeferralKey`), `summary-findings.ts` (`challengeResolution`) | Keep separate — already has its own build-ready spec; coordinate merge order with `#1237`. |
| Verifiers flag the owner's word-limit raise as unrecorded (`#1215`) | `#1215` (open) | `#1237`'s D24 ceiling-raise verification path (`bkit-build-plan-verify.md`) | Keep separate — land `#1215` before building `#1237` if possible so `#1237`'s verifier does not false-flag the owner's ceiling raise. |
| Status row validation for `directed-*` / reserved prefixes (`#1193`) | `#1193` (open) | `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/status.ts` | Keep separate — P-1 coordinates `finding-check` and `why` with `#1193` without bundling `#1193`'s `directed-*` validator. |
| Fix-loop model/effort escalation on came-back findings (`#1192`) | `#1192` (open) | `.bkit/core/engine/commands/workflow/challenge.ts` (`cameBack` / `new` counts) | Keep separate — P-1 emits the split for `#1192` to consume later. |
| `run-facts.ts` out-of-goal finding counts (`1177-oos-run-facts-out-of-goal-counts`) | `docs/deferrals.jsonl` (OPEN) | `.bkit/core/engine/commands/workflow/run-facts.ts` (`buildBlock` `build.challenge.findings`) | Keep deferred — out of `#1237` scope; belongs to follow-up / `#43`. |
| Challenge report `CONCERNS` with no task block contradictory re-ask message | `docs/deferrals.jsonl` (`958-agents-orchestrator-write-challenge-low-bkit-core-engine-commands-workflow-steps-ts-1162`) | `.bkit/core/engine/commands/workflow/steps.ts` (`bodyProblem` wrapping of `parseFindings`) | Keep deferred unless owner asks to fold in; separate root cause from shared findings. |
| Pre-`decisionLayout` decision file still read as old layout in `acceptedLocations` | `docs/deferrals.jsonl` (`1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-242-bdd7d834`, widens `958-...-open-decision-ts-197`) | `.bkit/core/engine/commands/workflow/challenge.ts`, `open-decision.ts` | Keep deferred — LOW under `Threat model`, separate from `#1237`. |
| Artifact-envelope arithmetic in deterministic bookkeeping (`audit-deterministic-bookkeeping-agent-artifact-envelope-arithmetic`) | `docs/failures.jsonl` (OPEN) | `.bkit/core/engine/commands/workflow/steps.ts`, `bkit-build-challenge-1.md` | Keep deferred — broad artifact-envelope redesign outside `#1237`. |
| Merge near-identical location matchers (`883-oos-merge-location-matchers`) | `docs/deferrals.jsonl` (OPEN) | `.bkit/core/engine/commands/workflow/challenge.ts`, `summary-findings.ts` | Keep deferred — explicitly declared out of scope by parent design `#883`. |

## Security & Privacy

- [ ] **New API Route** — Not applicable (CLI tool, no HTTP routes).
- [ ] **New DB Table/Column** — Not applicable (no database; `docs/security.md` § RLS).
- [ ] **Role-Gated Mutation** — Not applicable (no application roles; `finding-check` is engine-written via `bkit review check` and refused by `bkit status row`).
- [x] **User Input** — `bkit review check` validates all CLI flags (`--id`, `--key`, `--step`, `--round`, `--attempt`, `--result`, `--basis`, `--why`, `--evidence-file`) against closed sets and the active-run snapshot; `parseFindings` validates `**Confidence:**` against `proven|likely|possible` and refuses out-of-set values (exit 22); all `git` subprocess calls use `execFileSync`/`spawnSync` argv arrays (`docs/security.md` § Shell Injection).
- [x] **PII** — `bkit review check` passes `why` and `evidence.run` through `scrubSecrets` (`workflows.ts`) and caps both at 500 characters before appending to public `status.jsonl`; prompt clause requires security `**Evidence:**` to name only the location, never an exploit payload (`docs/security.md` § Public repo content, § PII).
- [ ] **Redirect URL** — Not applicable (no redirects).
- [ ] **Webhook** — Not applicable (no webhooks).
- [ ] **New Secret/Env Var** — Not applicable (no new secrets or environment variables).

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** No new packages added; `package.json` and `pnpm-lock.yaml` stay in sync (zero new runtime dependencies per design Out of Scope).
- [ ] **Dependency Versions:** Checked local toolchain (`node v24.22.0`, `pnpm 10.34.9`, `git 2.56.0`, `gh 2.102.0`) and `pnpm bkit:deps:outdated`. Outdated packages reported (non-blocking for this plan, no upgrades bundled): `cross-spawn` 7.1.2 → 8.0.0, `vitest` / `@vitest/coverage-v8` 5.1.0 → 5.1.2, `oxlint` 1.92.0 → 1.96.0, `oxlint-tsgolint` 7.0.2006 → 7.0.2009, `prettier` 3.9.10 → 3.10.2, `lint-staged` 17.6.0 → 17.7.0, `@types/node` 24.19.2 → 26.6.11, `vite` 6.4.5 → 8.4.1.
- [ ] **Existing-Solution Search (reuse over duplicate):** In-repo symbol/text searches and `docs/capabilities.md` lookup recorded in `Reuse Inventory` below.
- [ ] **User Context:** Access confirmed to all engine, prompt, workflow, harvest, and doc files in the worktree; the one remaining naming choice (`why` vs `reason` on `finding-check`) is recorded as Q1 in `Open Questions & Assumptions`.
- [ ] **Project Context:** Read active `docs/knowledge.jsonl` (notably `mark-rows-copies-must-stay-in-parity`, `plan-derived-test-matrix-needs-a-task-column`, `bkit-runtime-shim-state-does-not-survive-bash-call-boundary`), `docs/failures.jsonl` (`challenge-merge-drops-same-location-findings`), `docs/decisions.jsonl` (`58-workflow-attempt-counters-derived-from-status-jsonl-not-stored`, `883-*`, `958-*`, `1157-*`, `1177-*`), and `#1193`.
- [ ] **Project Documents:** Assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md`, `docs/observability.md`, `docs/data-schema.md`, `docs/deployments.md`, and `docs/capabilities.md` through `.agents/docs.md`; recorded in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None (P-1 requires `[]`; P-2 depends on P-1). Note: landing open issue `#1215` ("Verifiers flag the owner's word-limit raise as unrecorded") before building `#1237` avoids a false `Fixable: false` verify gap when the owner runs `pnpm bkit:text:ceiling update` per D24 in Group 3.

### Conditional

- [ ] **Secrets & Env Vars:** Not applicable — no new secrets or env vars; `bkit review check` reuses existing `scrubSecrets` (`workflows.ts`) to keep secrets out of committed `status.jsonl` rows.
- [ ] **Schema State:** Confirmed against `docs/data-schema.md` (no database; checkout JSONL `status.jsonl` records only, documented in `Data Schema Integration`).
- [ ] **Architecture & UI:** Confirmed against `docs/architecture.md` (leaf module in `.bkit/core/engine/commands/workflow/`, command registered in `commands/registry.ts`, helper listed in `commands/conventions.test.ts`); no UI (`docs/design.md` not applicable).
- [ ] **Observability:** Checked against `docs/observability.md` § Log Format and § Bookkeeping effects and receipts (`[bkit-review]` stderr prefix, structured replay `replayed: true`, best-effort friction row on all-unmarked confidence).
- [ ] **Deployments & Setup:** Checked against `docs/deployments.md` § Consumer rollback path (rollback sentence to be added to both `docs/deployments.md` and `.bkit/core/.bkit/workflows.md` in Task 9); no local setup changes (`docs/setup.md` not applicable).
- [ ] **Notifications:** Not applicable — CLI tool with no alert/toast UI.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § File placement | covered | None. New leaf module `review-findings.ts` and command `review.ts` sit in `.bkit/core/engine/commands/workflow/`; `reviewCommand` registers in `commands/registry.ts` and `review-findings.ts` registers in `commands/conventions.test.ts` `HELPER_SOURCES`. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. TypeScript/Vitest/ESM, no new dependencies, `dist/` built via `pnpm build`. |
| security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Input validation, § Public repo content, § Shell Injection | covered | None. `finding-check` rows land in public `status.jsonl`: `scrubSecrets` + 500-char cap on free text, security evidence names location only (no exploit payload), subprocess calls use `execFileSync`/`spawnSync` argv. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, § Test data, § Key test files | partial | New test files (`review-findings.test.ts`, `review.test.ts`, `review.integration.test.ts`) are not yet listed in § Key test files. Action: add them to `docs/testing.md` § Key test files in Task 9. |
| observability | `docs/observability.md` | yes | `docs/observability.md` § Log Format, § Bookkeeping effects and receipts | partial | `[bkit-review]` prefix is not yet listed in § Log Format. Action: add `[bkit-review]` prefix and its events in Task 9. |
| data-schema | `docs/data-schema.md` | yes | `docs/data-schema.md` § Overview, § Checkout records | partial | `finding-check` row type and extended `challengeFindings` keys are not yet listed. Action: document both in `docs/data-schema.md` and `.bkit/core/.bkit/jsonl.md` in Task 9. |
| deployments | `docs/deployments.md` | yes | `docs/deployments.md` § Consumer rollback path | partial | Rollback sentence for the build challenge findings engine is not yet present. Action: add rollback sentence to `docs/deployments.md` and `.bkit/core/.bkit/workflows.md` in Task 9. |
| capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` (`challenge`, `summary-findings`, `steps` graph entries) | covered | None. Confirmed `challenge.ts` (54 symbols) is imported by `summary-findings.ts` and `steps.ts`; refresh on the working tree via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` in Task 9 (per `bkit-generate-graph-refresh-reads-index-not-worktree`). |
| design | `docs/design.md` | no — CLI and Markdown only, no UI components | none | none | None. |
| setup | `docs/setup.md` | no — no local setup, env var, or prerequisite change | none | none | None. |
| noise | `docs/noise.md` | no — no log-level downgrade or alert suppression | none | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no database or database migrations (`docs/data-schema.md` § Overview). All persistent state for this plan lives in the feature run's append-only `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, the feature's plan markdown (`docs/plans/{YYYYMM}/{FID}-plan.md`), decision files (`build-decision-{RUN}-{N}.md`), `docs/deferrals.jsonl`, and `.bkit/friction.jsonl`.

### Data Schema Usage

- **Input (Read):**
  - `status.jsonl` rows in the active run (`workflow-started`, `step-done` for `build-challenge`, `build-tests-red`, `decision-counts`, `decision-answer`, `allowance-granted`, `challenge-gate`, `finding-check`)
  - `build-challenge-1.md`, `build-challenge-2.md` (`## Findings Log` task blocks)
  - `build-decision-{RUN}-{N}.md` (`Question`, `From`, `Decision` items)
  - `docs/plans/{YYYYMM}/{FID}-plan.md` (existing task blocks and `**Round:**` stamps)
  - `docs/deferrals.jsonl` (existing `low-severity` and `out-of-goal` deferral keys)
  - `package.json` (`bkit.workflows.tasks.maxPerGroup`, `bkit.workflows.build.challenge.maxAttempts`)
- **Output (Write):**
  - `status.jsonl`: `step-done` (`build-challenge` with extended `challengeFindings` snapshot), `finding-check` (new engine-only row type), `allowance-granted` (existing row type for `build.challenge`)
  - `docs/plans/{YYYYMM}/{FID}-plan.md` (appended task blocks and `**Round:**` stamps)
  - `docs/deferrals.jsonl` (unchanged `low-severity` and `out-of-goal` rows)
  - `.bkit/friction.jsonl` (best-effort row when all findings in a report omit `**Confidence:**`)
  - `docs/plans/{YYYYMM}/logs/{FID}/build-summary.md` (rendered rejected/unsettled lists and `unmarkedConfidence`)

### Data Schema Changes

- **ADD (status row type):** `finding-check` in `status.jsonl` (engine-only, registered in `ENGINE_ROW_TYPES` and both `MARK_ROWS` copies): `{type: "finding-check", workflow, at, id, key, step, round, attempt, result: "confirmed"|"rejected"|"unsettled", basis: "ran"|"read", why, evidence: {run, files}, sha}` (field `why` per Q1 default / `#1193` § Field names; `why` and `evidence.run` scrubbed with `scrubSecrets` and capped at 500 chars; `evidence.files` repo-relative normalised paths).
- **MODIFY (snapshot entry shape):** `step-done` (`build-challenge`) `challengeFindings[]` gains optional keys `{id, key, confidence, confidenceMarked, match?}` alongside existing `{severity, location, title, goal}`; holds no `status` (derived on read). Legacy entries without the new keys remain valid (`confidence: "likely"`, position id) — no migration required.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Shared finding record, build reader, status derivation, matching, stale check, budget, and `reviewVerdict` | `.bkit/core/engine/commands/workflow/review-findings.ts` | `git grep -n "challengeFindings" .bkit/core/engine/`; `docs/capabilities.md` (`challenge`, 54 symbols); `git grep -n "sectionLines" .bkit/core/engine/` | `.bkit/core/engine/commands/workflow/challenge.ts` (`Finding`, `parseFindings`, `mergeFindings`, `findingKey`, `snapshotFindings`, `reportSection`) and `steps.ts` (`sectionLines`, `reviewSectionText`, `countedItems`, `LIST_ITEM`, `NONE_LINE`) | NEW | Reason (b): extending `challenge.ts` in place creates an import cycle with `steps.ts`, `summary-findings.ts`, `run-facts.ts`, and `review.ts` because `challenge.ts` imports `open-decision.ts` and `ledgers/status.ts` (follows `958-audit-report-reader-in-leaf-module` and design D21). Code moves unchanged into this pure leaf module (slicing active-run rows locally over passed-in `StatusRow[]`) and gains the new fields and derivations. |
| `bkit review open` and `bkit review check` CLI verbs | `.bkit/core/engine/commands/workflow/review.ts`, `.bkit/core/engine/commands/workflow/context.ts` | `git grep -n "challengeCommand" .bkit/core/engine/`; `git grep -n "tryWriteDiffArtifact" .bkit/core/engine/`; checked `.bkit/core/.bkit/cli.md` (`challenge`, `decisions`, `status row`) and `commands/registry.ts` | `.bkit/core/engine/commands/workflow/status.ts` (`status row` validates no per-type fields), `challenge.ts` (build-only), `context.ts` (`tryWriteDiffArtifact`) | NEW | Reason (a): no existing command noun serves all three review steps (build, plan, design) to print/write open findings + round-2 scope (reusing `context.ts` diff writer) + `unsettledHigh` or validate and append `finding-check` rows with replay and budget enforcement (design D22). |
| Register `finding-check` as engine-only status row and mark row | `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts`, `scripts/harvest/bkit-harvest.mjs` | `git grep -n "ENGINE_ROW_TYPES" .bkit/core/engine/`; `git grep -n "MARK_ROWS" .bkit/core/engine/ scripts/harvest/`; `docs/knowledge.jsonl` (`mark-rows-copies-must-stay-in-parity`) | `ENGINE_ROW_TYPES` (`ledgers/status.ts:522`), `status.ts:1114`, `MARK_ROWS` (`run-facts.ts:541`, `bkit-harvest.mjs:1452`) | EXTEND | Add `"finding-check"` to `ENGINE_ROW_TYPES` with refusal hint to `review check`, and to both `MARK_ROWS` copies so step timing and harvest parity stay aligned. |
| Secret scrubbing for `finding-check` free text | `.bkit/core/engine/commands/workflow/workflows.ts` | `git grep -n "scrubSecrets" .bkit/core/engine/` | `scrubSecrets` (`workflows.ts:403`) | EXTEND | Export existing `scrubSecrets` with no behaviour change for its current caller so `review.ts` reuses it directly. |
| Build challenge snapshot write and confidence validation | `.bkit/core/engine/commands/workflow/steps.ts` | `git grep -n "challengeFindings" .bkit/core/engine/commands/workflow/steps.ts` | `steps.ts:1704-1725` (`build-challenge` branch of `steps finish`) | EXTEND | Import shared parser/merger from `review-findings.ts`, assign ids, write new snapshot fields, re-ask with exit 6 (`EXIT_INVALID`) on out-of-set confidence via `bodyProblem`, and emit unmarked-confidence warning + best-effort `.bkit/friction.jsonl` row. |
| Build challenge merge (`validate` route, accept-by-key, new counts) | `.bkit/core/engine/commands/workflow/challenge.ts` | Read `challenge.ts:258-309, 509-565, 822-988` | `challenge.ts` (`merge`, `acceptedLocations`, `roundTrend`, `inGoalCount`) | EXTEND | Derive ids before accept filter, route `validate` on unchecked `possible` High/Critical, skip `rejected`, expose task/overflow finding ids additively, resolve accepts by finding `key` (active-run, attempt-scoped snapshot, legacy location fallback), and print new JSON/stderr fields. |
| Build summary rejected/unsettled lists and accept-by-key | `.bkit/core/engine/commands/workflow/summary-findings.ts`, `.bkit/core/engine/commands/workflow/summary.ts` | Read `summary-findings.ts:1-174`, `summary.ts:670-700` | `challengeResolution` (`summary-findings.ts:69`), `summary.ts:679, 915` | EXTEND | Match accepts by finding `key` (with legacy location fallback), return/render rejected findings (read-based apart), unsettled High/Critical findings, `unmarkedConfidence`, and evaluate `reviewVerdict` before `summary.ts:679` skip and in Steps-table display. |
| Floored build-challenge verdict in run facts | `.bkit/core/engine/commands/workflow/run-facts.ts` | `git grep -n 'lastOf("build-challenge")' .bkit/core/engine/` | `run-facts.ts:261-293` | EXTEND | Derive `challenge.verdict` via `reviewVerdict` (passing parsed plan tasks) instead of reading raw `ch.verdict`. |
| `UNSETTLED` & `CHECK_HARM` pause recognition, `Try again` allowance grant, and post-grant resume | `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/counters.ts`, `.bkit/core/engine/commands/workflow/step-table.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/commands/workflow/workflows.ts` | `git grep -n "UNPROVEN" .bkit/core/engine/`; `git grep -n "grantLoopAllowance" .bkit/core/engine/`; `git grep -n "continuedByOwner" .bkit/core/engine/`; `git grep -n "DECISION_ROUTES" .bkit/core/engine/` | `BARE_COUNT_QUESTIONS` (`open-decision.ts:1023`), `continuedByOwner` (`counters.ts:309`), `DECISION_ROUTES` (`step-table.ts:227`), `resumePoint` (`status.ts:936`), `decisions route` (`decisions.ts:1435, 1520-1600`) | EXTEND | Add `"UNSETTLED"` and `"CHECK_HARM"` to `BARE_COUNT_QUESTIONS` and help strings, allow `continuedByOwner` for `build.challenge` on owner all-`Try again` `UNSETTLED` pause (non-headless), add `build-challenge` route in `DECISION_ROUTES`, compute allowance-aware `challengeMax`/`challengeRound`/`challengeDone` in `decisions.ts` (post-grant) and `status.ts`, and route `CHECK_HARM` `Run check`/`Skip check` back to Step 11. |
| Shared finding-fields prompt clause, local instructions, and build challenge prompts | `.bkit/instructions.md`, `.bkit/core/prompts/bkit-build-challenge-1.md`, `.bkit/core/prompts/bkit-build-challenge-2.md` | Read `bkit-build-challenge-1.md`, `bkit-build-challenge-2.md`, `.bkit/instructions.md:2604` | Existing `## Clauses` and `## Local Instructions` in `.bkit/instructions.md` and `Findings Log` task-block templates in both challenge prompts | EXTEND | Author one shared clause, hand-edit `## Local Instructions`, and sync to both build-challenge prompts via `pnpm instructions:sync`. |
| Build workflow `validate` route, `CHECK_HARM`, round-2 `review open`, and Step 15 `UNSETTLED` stop | `.bkit/core/workflows/bkit-build.md`, `.bkit/instructions.md` | Read `bkit-build.md:55-68, 215-310, 1055-1165, 1250-1290` | `Resume` (`bkit-build.md:61`), Step 11 (`bkit-build.md:1060-1125`), Step 15 sub-step 1 (`bkit-build.md:1260-1267`), Decision Pause (`bkit-build.md:220-293`), `.bkit/instructions.md` (`#### bkit-build`) | EXTEND | Add `validate` handling, `CHECK_HARM` pause, orchestrator check loop, round-2 `bkit review open` artifact, pause/overflow item id naming, Step 15 `UNSETTLED` hard-blocker pause with post-grant skip guard, and `Resume` `PAUSE_POINT` mapping; hand-edit `## Local Instructions`. |

## Architecture & Component Changes

**Ledger rows:** None

### Database Migrations

None — bkit has no database (`docs/data-schema.md` § Overview).

### Shared Findings Leaf Module & CLI Commands (WS-1, WS-2, WS-3)

#### [NEW] `.bkit/core/engine/commands/workflow/review-findings.ts`

- **Reuse Check:** `Reuse Inventory` row 1, reason (b) — breaks import cycle with `steps.ts`, `summary-findings.ts`, `run-facts.ts`, and `review.ts` (`958-audit-report-reader-in-leaf-module`).
- Pure leaf module importing only `lib`, `shared/text`, `plan-blocks.ts`, `ledgers/status.ts` types/helpers, and Node (never `counters.ts` or `run-facts.ts`).
- Hosts moved unchanged helpers (`Finding`, `parseFindings`, `mergeFindings`, `findingKey`, `findingGoal`, `normalizeLocation`, `snapshotFindings`, `reportSection`, `fencedLines`, `sectionLines`, `reviewSectionText`, `countedItems`, `LIST_ITEM`, `NONE_LINE`).
- Adds `Confidence` (`proven | likely | possible`), `FindingStatus` (`open | needs-validation | confirmed | rejected | accepted`), `CheckResult` (`confirmed | rejected | unsettled`), `CheckBasis` (`ran | read`), `FindingMatch` (`cited | key | text | new`), and `FindingCheckRow`.
- Parses `**Confidence:**` (case/whitespace normalised; out-of-set → exit 22; absent → `likely` + `unmarkedConfidence`), `**Evidence:**` (`proven` without evidence → `likely`), and `**Prior:**` (unknown id → unmatched + `unknownPrior`), accepting all three on their own line or on the finding's first line (own line wins; stripped before title/`key`, D35).
- `mergeFindings` normalises report order (`build-challenge-1.md` before `build-challenge-2.md` regardless of flag order), keeps stronger confidence (`proven > likely > possible`) for same `key`, keeps severity in `key`, and reports same-key-apart-from-severity pairs in `matchedBySeverity` (D19).
- Assigns `{S}{round}-{n}` ids in deterministic merge order (preserving cited `Prior` id) and reads/validates extended snapshot entries (legacy entries without `id`/`confidence` stay valid).
- Derives status on read by slicing active-run rows locally from the workflow's last `workflow-started` row over passed-in `StatusRow[]`; deduplicates identical union-merged `finding-check` rows before counting against the check budget; binds `finding-check` rows by `id` + `key` (settling severity pairs, logging ignored rows, keeping/resetting across renumbering); accepts parsed `PlanTaskBlock[]` so `build-tests-red` `tests[].task` joins via `Location` + `Severity` + `title` → `findingKey` and confirms unsettled findings ONLY on `"red"` / `"red-not-loaded"` states; computes round-2 `match` (`cited`/`key` = `cameBack`; `text` = `matchedByText`); checks stale evidence via working-tree `git diff --name-only {sha}` with normalised paths (fail-safe all-stale on diff failure); enforces `maxPerGroup` check budget (`overBudget`); and computes floored `reviewVerdict` (D28).

#### [NEW] `.bkit/core/engine/commands/workflow/review.ts` & [MODIFY] `.bkit/core/engine/commands/workflow/context.ts`

- **Reuse Check:** `Reuse Inventory` row 2, reason (a) — no existing cross-step review noun; `context.ts` exists (`tryWriteDiffArtifact` at line 930) and is extended to export its diff writer.
- Exports `reviewCommand` (`noun: "review"`, verbs `open` and `check`), listing all `[bkit-review]` stderr events and own exit codes in `exitCodes`, with adjacent unit test `.bkit/core/engine/commands/workflow/review.test.ts` (for `conventions.test.ts` and unit branch coverage) plus `.bkit/core/engine/commands/workflow/review.integration.test.ts`.
- `bkit review open --step=... --file=... [--artifact={path}] [--round=...]`: prints open findings with id, title, location, derived status + basis (`check`/`red-test`/`owner`), evidence, `unsettledHigh` (each still-unsettled `HIGH`/`CRITICAL` finding with `id`, plan `task` number from `parsePlanBlocks`, `location`, `title`, and full check history for Step 15), and round-2 scope (reusing `context.ts`'s exported diff writer with `--base` from round 1's `build-challenge` step commit, derived `--fid` / `--log` + `--reset-log`, plus stale-evidence `widened` file diffs; falls back to whole-run diff with one `[bkit-review]` line if base commit is unresolved); `--artifact` writes the reviewer-readable file.
- `bkit review check --file=... --step=... --round=... --attempt=... --id=... --key=... --result=... --basis=... --why=... [--run=...] [--evidence-file=...]`: validates id/key against active-run snapshot, enforces result/basis sets, requires `why` and evidence on `rejected`, replays identical retry with `replayed: true`, refuses conflicting second result or spent check budget (`maxPerGroup`), normalises `evidence.files`, scrubs `why` and `evidence.run` via `scrubSecrets` and caps at 500 chars, and appends `finding-check` row.

#### [MODIFY] `.bkit/core/engine/commands/registry.ts`

- **Existence Check:** Exists (lines 1-65 read).
- Import and register `reviewCommand` in `COMMANDS`, and run `pnpm cli:sync` to keep `.bkit/core/.bkit/cli.md` synced at Group 1's gate (`cli-doc.test.ts`).

#### [MODIFY] `.bkit/core/engine/commands/conventions.test.ts`

- **Existence Check:** Exists (lines 1-160 read).
- Add `path.join("commands", "workflow", "review-findings.ts")` to `HELPER_SOURCES`.

#### [MODIFY] `.bkit/core/engine/ledgers/status.ts` & `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** Both exist (`ledgers/status.ts:522`, `status.ts:915, 936, 1114`).
- Add `"finding-check"` to `ENGINE_ROW_TYPES` (`ledgers/status.ts`) and update `status.ts:1117` refusal message to point `--type=finding-check` to `` `review check` ``.
- Update `status.ts:936` (`resumePoint`) to compute effective `challengeMax` via `frozenAskSetting` + `grantCount` (matching `challenge.ts:830-837`) so post-grant `status resume` reports `challengeDone: false`, and update `status.ts:915` help string with `UNSETTLED` and `CHECK_HARM`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** Exists (`workflows.ts:403, 2677`).
- Export `scrubSecrets` without changing behaviour for its existing caller, and list `UNSETTLED` and `CHECK_HARM` in `openDecision` help (`workflows.ts:2677`).

#### [MODIFY] `.bkit/core/engine/commands/workflow/run-facts.ts` & `scripts/harvest/bkit-harvest.mjs`

- **Existence Check:** Both exist (`run-facts.ts:261,541`, `bkit-harvest.mjs:1452`).
- Add `"finding-check"` to both `MARK_ROWS` copies (`mark-rows-copies-must-stay-in-parity`).
- Update `run-facts.ts:261-293` so `challenge.verdict` uses `reviewVerdict` (passing parsed plan tasks) instead of raw `ch.verdict`.

### Build Challenge Engine Integration (WS-4)

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** Exists (`steps.ts:417, 1428-1451, 1505-1510, 1665-1677, 1704-1725`).
- Import moved helpers (`sectionLines`, `reviewSectionText`, `countedItems`, `LIST_ITEM`, `NONE_LINE`, `reportSection`, `parseFindings`, `mergeFindings`, `findingGoal`) from `review-findings.ts`; in `build-challenge` finish, assign ids and write extended `challengeFindings` (no status), keep `bodyProblem` catching `parseFindings` out-of-set confidence and returning exit `6` (`EXIT_INVALID`) + `{ reask, problem }` (matching `steps.test.ts:4924` and `bkit-build.md:48` report repair), emit all-unmarked confidence warning + best-effort `.bkit/friction.jsonl` row via `appendFrictionRow` (failing open on write error), and update `steps.test.ts:1752`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/challenge.ts`

- **Existence Check:** Exists (lines 1-991 read).
- Re-export all moved symbols from `review-findings.ts` (keeping `CHALLENGE_SMALL` for `stats.ts:25` and `parseFindings` for `workflow-shape.test.ts:3474` backwards-compatible).
- Derive ids from reports before accept filter; route `validate` (writing nothing) when any `needs-validation` finding lacks a valid check this round; omit `rejected` findings from plan tasks; pass parsed plan tasks into status derivation; expose finding ids additively for appended `fixTasks` and overflow items without breaking `challenge.test.ts:1143-1165` or `workflow-shape.test.ts:1167`; scope `acceptedLocations` to the active run `{RUN}` (`D27`), resolving accepted finding ids (`Task {N} {id} [{loc}]` / `{id} [{loc}]`) against the snapshot of the attempt the pause was raised on (D8) with a legacy location fallback ONLY for pre-P-1 decision items lacking an id; print `needsValidation`, `rejected`, `cameBack`, `new`, `matchedByText`, `matchedBySeverity`, `unknownPrior`, `unmarkedConfidence`, `overBudget`, and `widened` in JSON and stderr summary line; run `pnpm cli:sync`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary-findings.ts` & `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** Both exist (`summary-findings.ts:1-174`, `summary.ts:670-700, 915, 940`).
- Update `challengeResolution` to import from `review-findings.ts`, pass parsed plan tasks, resolve accepts by finding `key` (with legacy location fallback), collect rejected findings (read-based apart), unsettled High/Critical findings, and `unmarkedConfidence`, and update `summary-findings.test.ts:97-101`.
- Update `summary.ts` to derive `reviewVerdict` across active-run `build-challenge` rows **before** the line-679 `verdict !== "FAIL" && verdict !== "CONCERNS"` skip and use it in Steps-table display (`summary.ts:915, 940`), and render rejected and unsettled lists and `unmarkedConfidence`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/counters.ts`, `.bkit/core/engine/commands/workflow/step-table.ts` & `.bkit/core/engine/commands/workflow/decisions.ts`

- **Existence Check:** All four exist (`open-decision.ts:1023`, `counters.ts:309, 653`, `step-table.ts:227-253`, `decisions.ts:1435-1615`).
- Add `"UNSETTLED"` and `"CHECK_HARM"` to `BARE_COUNT_QUESTIONS` (`open-decision.ts`).
- Extend `continuedByOwner` (`counters.ts`) for `point === "build.challenge"` to recognise a non-headless `owner` all-`Try again` answer on a multi-item `UNSETTLED` pause (without a loop question, never headless, never `manager`).
- Add the `"build-challenge"` route from `From: summary` (and `From: challenge` `CHECK_HARM` return) in `DECISION_ROUTES.build.routes` (`step-table.ts:227-253`).
- Extend `decisions route` (`decisions.ts`): add `"build.challenge"` allowance-aware `challengeMax` (`frozenAskSetting` + `grantCount`), recompute `challengeRound`/`challengeDone` **after** `grantLoopAllowance` (using highest DONE `build-challenge` `round` as `value`), route multi-item `UNSETTLED` all-`Try again` (non-headless `owner`) → grant `build.challenge` allowance + Step 11 (`build-challenge`) while any `Stop` or headless grants nothing and returns `route: "stop"` (handled without calling `stepAt("stop")`), and route `CHECK_HARM` `Run check` / `Skip check` back to Step 11 (`build-challenge`) while `Stop` / headless returns `route: "stop"`.

### Prompts, Workflows & Documentation (WS-5, WS-6, WS-10)

#### [MODIFY] `.bkit/instructions.md`, `.bkit/core/prompts/bkit-build-challenge-1.md`, `.bkit/core/prompts/bkit-build-challenge-2.md`

- **Existence Check:** All three exist.
- Add shared finding-fields clause in `.bkit/instructions.md` § Clauses (`**Confidence:** {proven|likely|possible}` in brace-delimited pipe form so `workflow-shape.test.ts:3439-3482` `filledBlock` expands it cleanly, `**Evidence:**`, `**Prior:**` on round 2, no reviewer-written status, no exploit payload for security evidence, backticked / tight-union tokens for `prompt-notation.test.ts`, no `#NN` refs for `shipped-docs-refs.test.ts`), hand-edit `## Local Instructions` (`#### bkit-build-challenge-1`, `#### bkit-build-challenge-2`), and sync via `pnpm instructions:sync`.

#### [MODIFY] `.bkit/core/workflows/bkit-build.md` & `.bkit/instructions.md`

- **Existence Check:** Both exist (`bkit-build.md:55-68, 215-310, 1055-1165, 1250-1290`).
- `Resume` (`bkit-build.md:61`): map open `Question: UNSETTLED` to `PAUSE_POINT = build.challenge` and `Question: UNPROVEN` to `PAUSE_POINT = build.verify` (avoiding invalid `build.summary`).
- Decision Pause (`bkit-build.md:220-293`): name finding id after `Task {N}` on `CHALLENGE` items (`Task {N} {id} [{loc}]`) and `{id} [{loc}]` on overflow items; route `UNSETTLED` `Try again` and `CHECK_HARM` `Run check`/`Skip check` from step 4 to step 6 (`decisions route`) while keeping `Stop` routing directly from step 4 to step 7; keep condition lines under `< 72` (`workflow-shape.test.ts:3576`).
- Step 11: keep one `challenge merge` call (`validate` loops back to sub-step 5; second `validate` in one round → Failure Path); under a `validate` `**If**` arm, run orchestrator checks highest-severity-first up to budget (`bkit:test:file` else read-only command, no `--file`, own `--log`, time limit, no worktree files, held lock/timeout/refusal → `unsettled`, open `CHECK_HARM` pause before any harmful check, record with `bkit review check`); under a round-2 `**If**` arm, run `bkit review open --step=build-challenge --artifact=...` (fallback on unresolved base, `challenge gate` unchanged on whole-run diff); keep `Resume` naming `Step 11 sub-steps 2 and 5`.
- Step 15 sub-step 1: keep `UNPROVEN`'s `**Skip if**` line first (`workflow-shape.test.ts:3240`), then under an `**If**` arm call `bkit review open --step=build-challenge --file=...` and open one `UNSETTLED` hard-blocker pause (`PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED`, `From: summary`) listing each unsettled High/Critical finding titled `Task {N} {id} [{location}]` with every check, its result, and what is still unknown; options `Try again` and `Stop` (no `Accept`, no recommendation); skip ONLY if an open `UNSETTLED` pause or one settled after the latest `build-challenge` `step-done` row already exists (so granted rounds 3–4 still stop if unsettled High/Critical findings remain); headless hits Failure Path with no `Accept (assumed)`.
- Hand-edit `.bkit/instructions.md` `## Local Instructions` (`#### bkit-build`) and refresh render snapshots (`vitest run .bkit/core/engine/render -u`).

#### [MODIFY] Docs, Indexes & Build Outputs (WS-10)

- `docs/observability.md`, `docs/deployments.md`, `docs/data-schema.md`, `docs/testing.md`, `.bkit/core/.bkit/cli.md` (prose outside generated region + clean `pnpm cli:sync`), `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/workflows.md` (including `### Consumer rollback path`), `.bkit/core/.bkit/prompts.md`, `docs/capabilities.md` (working-tree graphify), plus compiled `dist/` and rendered host mirrors via `upgrade`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None — no existing files are deleted. Moved findings helpers are extracted into `.bkit/core/engine/commands/workflow/review-findings.ts` and re-exported/imported by `challenge.ts`, `steps.ts`, and `summary-findings.ts`; location-only accept matching is replaced in place with finding-key matching (D8).

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/observability.md` | Add `[bkit-review]` prefix and its canonical stderr events under § Log Format. |
| `docs/deployments.md` | Add the build-challenge findings rollback sentence under § Consumer rollback path (pinning previous `@cbartens/bkit`; older versions ignore `finding-check` rows and extra snapshot keys). |
| `docs/data-schema.md` | Add `finding-check` status row and extended `challengeFindings` keys under § Checkout records. |
| `docs/testing.md` | List `review-findings.test.ts`, `review.test.ts`, and `review.integration.test.ts` under § Key test files. |
| `.bkit/core/.bkit/cli.md` | Generated region synced via `pnpm cli:sync` in Tasks 3, 4, 6, and verified in Task 9; add prose outside the generated region for `### review` (`open`, `check`) and `### challenge` (`merge` new JSON/stderr fields and `validate` route). |
| `.bkit/core/.bkit/jsonl.md` | Document `finding-check` row fields and extended `challengeFindings` snapshot shape. |
| `.bkit/core/.bkit/workflows.md` | Document `bkit-build.md` Step 11 (`validate` route, `CHECK_HARM`, check budget, round-2 `bkit review open`) and Step 15 (`UNSETTLED` stop), plus matching rollback sentence under `### Consumer rollback path`. |
| `.bkit/core/.bkit/prompts.md` | Update `bkit-build-challenge-1` and `bkit-build-challenge-2` rows for confidence, evidence, and round-2 `Prior`. |
| `.bkit/instructions.md` | Add shared finding-fields clause under `## Clauses`, hand-edit `## Local Instructions` (`bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-build`), and sync via `pnpm instructions:sync`. |
| `docs/capabilities.md` | Regenerated on the working tree via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` in Task 9 to reflect `review-findings.ts` and `review.ts`. |

## Rollback Strategy

Code-only — `git revert` sufficient.

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None | bkit has no database (`docs/data-schema.md` § Overview). |
| **Code** | `git revert {COMMIT}` on `dev` (engine source + `dist/` + managed sources + rendered mirrors together); consumers pin the previous `@cbartens/bkit` version. | Older bkit versions ignore `finding-check` status rows and extra `challengeFindings` keys because `snapshotFindings` validates only `severity`, `location`, `title`, and `goal`. Engine and `bkit-build.md` must revert together so `validate` is never emitted without its workflow handler. |
| **Risk window** | None (single atomic npm release / git commit). | Follow `docs/deployments.md` § Dev rollback runbook and § Consumer rollback path. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Shared Findings Leaf Module, Status Derivation, Verdict Floor & `bkit review` Verbs

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Extract pure leaf module `review-findings.ts` and add confidence, evidence, `Prior`, first-line parsing, deterministic stronger-confidence merge, severity pairs, ids, and snapshot shape
  - **CREATE:** `.bkit/core/engine/commands/workflow/review-findings.ts`: pure leaf module importing only `lib`, `shared/text`, `plan-blocks.ts`, `ledgers/status.ts` types/helpers, and Node (never `counters.ts` or `run-facts.ts`); moves `Finding`, `parseFindings`, `mergeFindings`, `findingKey`, `findingGoal`, `normalizeLocation`, `snapshotFindings`, `reportSection`, `fencedLines`, `sectionLines`, `reviewSectionText`, `countedItems`, `LIST_ITEM`, `NONE_LINE`; adds `**Confidence:**` (`proven|likely|possible`, case/whitespace normalised, out-of-set exit 22, absent → `likely` + `unmarkedConfidence` + all-unmarked warning), `**Evidence:**` (`proven` without evidence → `likely`), `**Prior:**` (unknown id → unmatched + `unknownPrior`), first-line field parsing (own-line wins, stripped before title/`key`, D35), deterministic report ordering (`build-challenge-1.md` before `build-challenge-2.md` regardless of flag order), stronger-confidence merge, `matchedBySeverity`, `{S}{round}-{n}` id assignment (preserving cited `Prior` id), and extended snapshot reader (legacy entries valid, no status stored)
  - **READ:** `docs/architecture.md`: package boundaries and leaf-module placement
  - **READ:** `docs/technology.md`: TypeScript ESM and Vitest naming conventions
  - **READ:** `docs/testing.md`: unit tier rules and colocated `*.test.ts` placement
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.ts`: import and re-export all moved findings types and helpers from `review-findings.ts` (preserving `CHALLENGE_SMALL` for `stats.ts` and `parseFindings` for `workflow-shape.test.ts`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: import `sectionLines`, `reviewSectionText`, `countedItems`, `LIST_ITEM`, `NONE_LINE`, `reportSection`, `parseFindings`, `mergeFindings`, and `findingGoal` from `review-findings.ts`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary-findings.ts`: import shared findings helpers from `review-findings.ts`
  - **UPDATE:** `HELPER_SOURCES` in `.bkit/core/engine/commands/conventions.test.ts`: register `commands/workflow/review-findings.ts`
  - **DONE WHEN:** `review-findings.ts` compiles with zero cycles, `conventions.test.ts` passes, and all 6 unit tests in `.bkit/core/engine/commands/workflow/review-findings.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `parses Confidence, Evidence, and Prior and refuses out-of-set confidence with exit 22` fails on confidence fields being ignored or out-of-set values not exiting 22
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `reads Confidence, Evidence, and Prior from first line, prefers own-line values, and keeps key unchanged` fails on first-line fields being dropped or leaking into title and key
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `counts absent confidence as likely and unmarkedConfidence and warns when all findings lack confidence` fails on missing confidence not being counted or no warning emitted
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `keeps stronger confidence on same-key merge and reports matchedBySeverity pairs` fails on weaker confidence winning or severity pairs not reported
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `assigns S-round-n ids in deterministic merge order and preserves cited Prior id` fails on missing ids, flag-order-dependent ids, or cited Prior id being overwritten
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `reads legacy snapshot entries without id or confidence as likely with position id` fails on legacy entries being rejected or lacking fallback confidence and id

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Add active-run status derivation, `finding-check` binding, `build-tests-red` plan-task join, round-2 `match`, stale-evidence check, check budget, and floored `reviewVerdict` to `review-findings.ts`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review-findings.ts`: slice active-run status rows locally from the workflow's last `workflow-started` row over passed-in `StatusRow[]` (no `counters.ts` or `run-facts.ts` import); deduplicate identical union-merged `finding-check` rows before counting against the check budget; bind `finding-check` rows by `id` + `key` (severity-pair settlement, ignored-row `[bkit-review]` log, keep/reset by key across renumbering); accept parsed `PlanTaskBlock[]` so `build-tests-red` `tests[].task` joins via `Location` + `Severity` + `title` → `findingKey` and confirms unsettled findings ONLY on `"red"` / `"red-not-loaded"` states; derive status (`open | needs-validation | confirmed | rejected | accepted`) with basis (`check | red-test | owner`); compute round-2 `match` (`cited | key | text | new`; only `cited`/`key` in `cameBack`; `text` in `matchedByText`); check stale evidence via working-tree `git diff --name-only {sha}` with normalised paths (fail-safe all-stale on diff failure); enforce `maxPerGroup` check budget (`overBudget` in severity-then-report order); and compute floored `reviewVerdict`
  - **READ:** `docs/security.md`: subprocess argv rules (`spawnSync` / `execFileSync`) for `git diff`
  - **READ:** `docs/testing.md`: unit tier rules for isolated Git temporary checkouts
  - **DEPENDS ON:** 1
  - **DONE WHEN:** All 7 status, binding, plan-task red-test join, match, staleness, budget, and `reviewVerdict` unit tests in `.bkit/core/engine/commands/workflow/review-findings.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `derives needs-validation for possible HIGH or CRITICAL regardless of goal mark and leaves MEDIUM or LOW open` fails on possible HIGH/CRITICAL not marked needs-validation or MEDIUM/LOW marked needs-validation
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `binds finding-check rows by active run, id, and key, deduplicates union-merged rows, settles severity pairs, and handles renumbering` fails on prior-run checks leaking, duplicate rows consuming budget, mismatched keys applying, or severity pairs staying unsettled
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `confirms unsettled finding when its planned test joined via PlanTaskBlock records red or red-not-loaded in build-tests-red` fails on status remaining unsettled after a real red test row or falsely confirming on passed-accepted/updated
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `derives round-2 match with cited and key as cameBack and text-only matches as matchedByText` fails on text-only matches (reworded title, shifted line, changed severity) being counted as cameBack
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error` fails on uncommitted edits or non-normalised paths missing staleness, or diff failure not marking all stale
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `enforces maxPerGroup check budget in severity-then-report order and counts overBudget as unsettled` fails on budget cap not applied or overBudget count being 0
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `derives floored reviewVerdict below PASS on needs-validation, unsettled High or Critical, or spent budget` fails on reviewVerdict returning PASS when unchecked or unsettled findings remain

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Add `bkit review` noun (`open` and `check` verbs), export `context.ts` diff writer and `scrubSecrets`, register `finding-check` in `ENGINE_ROW_TYPES` and both `MARK_ROWS` copies, and sync `.bkit/core/.bkit/cli.md`
  - **CREATE:** `reviewCommand` in `.bkit/core/engine/commands/workflow/review.ts`: `bkit review open` (prints open findings with status + basis, emits `unsettledHigh` with plan task numbers from `parsePlanBlocks` and full check histories for Step 15, builds round-2 scope reusing `context.ts`'s exported diff writer from round-1 commit with derived `--fid` / `--log` + `--reset-log` + stale `widened` file diffs, falls back to whole-run diff on unresolved base, writes `--artifact`) and `bkit review check` (canonical `--why` flag per settled Q1 / decision `1237-finding-check-explanation-field-why`; validates id/key/result/basis/evidence, replays identical retry with `replayed: true`, refuses conflicting result or spent budget, normalises `evidence.files`, scrubs `why` and `evidence.run` with `scrubSecrets` + 500-char cap, appends `finding-check` row; declares all `[bkit-review]` events and `exitCodes`)
  - **READ:** `docs/observability.md`: `[bkit-<noun>]` stderr format and `replayed: true` receipt contract
  - **READ:** `docs/security.md`: public-repo secret scrubbing and argv-safe subprocess calls
  - **UPDATE:** `tryWriteDiffArtifact` in `.bkit/core/engine/commands/workflow/context.ts`: export diff-artifact writer for reuse by `review.ts` (round-2 `--base` + `--fid` + `--reset-log` + widened-file diff assembly)
  - **UPDATE:** `COMMANDS` in `.bkit/core/engine/commands/registry.ts`: register `reviewCommand`
  - **UPDATE:** `ENGINE_ROW_TYPES` in `.bkit/core/engine/ledgers/status.ts`: add `"finding-check"`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: point `--type=finding-check` refusal to `` `review check` ``
  - **UPDATE:** `scrubSecrets` in `.bkit/core/engine/commands/workflow/workflows.ts`: export `scrubSecrets`
  - **UPDATE:** `MARK_ROWS` in `.bkit/core/engine/commands/workflow/run-facts.ts`: add `"finding-check"`
  - **UPDATE:** `MARK_ROWS` in `scripts/harvest/bkit-harvest.mjs`: add `"finding-check"` (parity with `run-facts.ts`)
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate generated command region via `pnpm cli:sync` so `cli-doc.test.ts` passes at Group 1's gate
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `bkit review open` and `bkit review check` pass `conventions.test.ts` (with adjacent `review.test.ts`), `cli-doc.test.ts` passes, `bkit-harvest.test.mjs` `MARK_ROWS` parity passes, and all 8 tests across `review.test.ts`, `review.integration.test.ts`, and `status.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review check validates flags, scrubs and caps why and evidence run, replays identical retry, and refuses invalid or over-budget checks` fails on flag validation, secret scrubbing, 500-char cap, replay, or budget checks missing
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open emits open findings with status basis and unsettledHigh entries with plan task numbers and check history` fails on `unsettledHigh` missing task numbers or check history
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `review open prints open findings with status basis and writes artifact` fails on missing review command or artifact not containing open finding ids and status basis
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base` fails on round-2 scope missing widened files or exiting non-zero on unresolved base
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `review check records finding-check row with scrubbed capped why and normalised evidence files` fails on secrets not scrubbed, text over 500 chars not capped, or paths not normalised
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `review check replays identical retry with replayed true and refuses different result for checked finding` fails on duplicate row written or conflicting second result accepted
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget` fails on any invalid check row being accepted
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status row refuses finding-check and points to review check` fails on `status row --type=finding-check` succeeding or naming the wrong verb

<!-- bkit:task 3 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Build Challenge Engine Integration — Finish, Merge, Summary, Verdict Floor & Pause Routing

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Wire `steps finish` (`build-challenge`) and `challenge merge` to shared findings, `validate` route, accept-by-key, finding-id outputs, and new merge counts
  - **READ:** `docs/data-schema.md`: `status.jsonl` checkout record conventions
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: in `build-challenge` finish, assign ids via `review-findings.ts`, write extended `challengeFindings` snapshot (no status), keep `bodyProblem` catching `parseFindings` out-of-set confidence and returning exit `6` (`EXIT_INVALID`) + `{ reask, problem }` for report repair, and emit all-unmarked confidence warning + best-effort `.bkit/friction.jsonl` row via `appendFrictionRow` (failing open on write error); update existing `steps.test.ts:1752` snapshot assertion
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.ts`: derive same ids before accept filter; pass parsed plan tasks into status derivation; route `validate` (writing nothing) when any `possible` `HIGH`/`CRITICAL` finding has no valid check this round; exclude `rejected` findings from plan tasks; expose finding ids additively for appended `fixTasks` and overflow items without breaking `challenge.test.ts:1143-1165` or `workflow-shape.test.ts:1167`; scope `acceptedLocations` to the active run `{RUN}` (`D27`), resolving accepted finding ids (`Task {N} {id} [{loc}]` / `{id} [{loc}]`) against the snapshot of the attempt the pause was raised on (D8) with legacy location fallback ONLY for pre-P-1 decision items lacking an id; print `needsValidation`, `rejected`, `cameBack`, `new`, `matchedByText`, `matchedBySeverity`, `unknownPrior`, `unmarkedConfidence`, `overBudget`, and `widened` in JSON and stderr summary line
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate generated command region via `pnpm cli:sync` after `challengeCommand` spec changes
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `steps finish` writes the new snapshot shape, emits the fail-open friction row, and re-asks with exit 6 on out-of-set confidence, `challenge merge` handles `validate`, rejections, accept-by-key, finding-id outputs, severity pairs, and all new counts, `cli-doc.test.ts` passes, and all 8 tests in `steps.test.ts` and `challenge.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence` fails on missing id/confidence keys, stored status key, or out-of-set confidence not returning exit 6 with reask
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish warns and appends best-effort friction row when all findings omit confidence` fails on missing unmarked-confidence warning, missing friction row, or failing closed when friction write errors
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `challenge merge routes validate for unchecked possible HIGH or CRITICAL without modifying plan` fails on plan being mutated or route not being `"validate"`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `challenge merge excludes rejected findings from plan and builds confirmed and unsettled findings` fails on rejected finding being appended as a plan task
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `challenge merge keeps a second distinct finding on the same line when one is accepted by id and key` fails on second same-line finding being dropped or attempt-scoped lookup / legacy fallback failing
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `challenge merge derives stable ids across resume, exposes task and overflow ids, and prints all new counts in JSON and stderr` fails on ids shifting across resume, task/overflow ids missing, or new count fields absent from output
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `challenge merge keeps severity pairs and settles both with one finding-check row` fails on pair collapsing or second member staying needs-validation
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `roundTrend inGoalCount filters accepted findings by key instead of bare location` fails on second same-line finding being dropped from `inGoalCounts`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Wire `summary-findings.ts`, `summary.ts`, and `run-facts.ts` for summary lists, accept-by-key, and floored `reviewVerdict`
  - **READ:** `docs/observability.md`: build summary and run-facts reporting contracts
  - **UPDATE:** `challengeResolution` in `.bkit/core/engine/commands/workflow/summary-findings.ts`: pass parsed plan tasks, match accepts by finding `key` (with legacy location fallback), collect rejected findings (read-based rejections apart), unsettled High/Critical findings, and `unmarkedConfidence`; update `summary-findings.test.ts:97-101`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.ts`: evaluate `reviewVerdict` across active-run `build-challenge` rows **before** the line-554 `row.verdict !== "FAIL" && row.verdict !== "CONCERNS"` skip and use it in Steps-table and Assessment History display (`summary.ts:784-792, 811-815`), and render rejected list (read-based apart), unsettled High/Critical list, and `unmarkedConfidence` count in `build-summary.md`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.ts`: derive `build.challenge.verdict` via `reviewVerdict` (passing parsed plan tasks) instead of raw `ch.verdict`
  - **DEPENDS ON:** 4
  - **DONE WHEN:** All 4 tests across `summary-findings.test.ts`, `summary.test.ts`, and `run-facts.test.ts` pass and no build-challenge verdict reader bypasses `reviewVerdict`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary-findings.test.ts` `challengeResolution matches accepts by finding key so a second finding at the same line stays unresolved` fails on second same-line finding being marked accepted
    - `.bkit/core/engine/commands/workflow/summary-findings.test.ts` `build summary lists rejected findings with read-based rejections apart, unsettled High or Critical findings, and unmarkedConfidence` fails on missing rejected/unsettled sections or unmarkedConfidence count
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary floors a raw PASS build-challenge row via reviewVerdict when unchecked or unsettled findings remain` fails on `buildSummary` skipping `challengeResolution` or emitting `PASS` for a floored `build-challenge` row
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS` fails on run-facts reporting PASS while an unchecked or unsettled finding exists

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Wire `open-decision.ts`, `counters.ts`, `step-table.ts`, `status.ts`, `decisions.ts`, and `workflows.ts` for `UNSETTLED` `Try again` allowance grant, `CHECK_HARM` Step-11 return route, and post-grant resume
  - **UPDATE:** `BARE_COUNT_QUESTIONS` in `.bkit/core/engine/commands/workflow/open-decision.ts`: add `"UNSETTLED"` and `"CHECK_HARM"`
  - **UPDATE:** `continuedByOwner` in `.bkit/core/engine/commands/workflow/counters.ts`: allow `point === "build.challenge"` when a non-headless `owner` answers all `Try again` on a multi-item `UNSETTLED` pause (without a loop question; never headless, never `manager`)
  - **UPDATE:** `DECISION_ROUTES` in `.bkit/core/engine/commands/workflow/step-table.ts`: add the `"build-challenge"` target route for `UNSETTLED` (`From: summary`) and `CHECK_HARM` (`From: challenge`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: compute effective `challengeMax` in `resumePoint` (`status.ts:1022-1026`) via `frozenAskSetting` + `grantCount` so post-grant `status resume` reports `challengeDone: false`, and list `UNSETTLED` and `CHECK_HARM` in help (`status.ts:1001`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: add allowance-aware `challengeMax` (`frozenAskSetting` + `grantCount`), recompute `challengeRound`/`challengeDone` **after** `grantLoopAllowance` (using highest DONE `build-challenge` `round` as `value`), route multi-item `UNSETTLED` all-`Try again` (non-headless `owner`) → grant `build.challenge` allowance + Step 11 (`build-challenge`) while any `Stop` or headless grants nothing and returns `route: "stop"` (without calling `stepAt("stop")`), and route `CHECK_HARM` `Run check` / `Skip check` back to Step 11 (`build-challenge`) while `Stop` / headless returns `route: "stop"`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: list `UNSETTLED` and `CHECK_HARM` in `openDecision` help (`workflows.ts:2686`)
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate generated command region via `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: reconcile `DECISION_ROUTES.build.routes` expected keys (`workflow-shape.test.ts:3793`)
  - **DEPENDS ON:** 5
  - **DONE WHEN:** `cli-doc.test.ts` and `workflow-shape.test.ts:3793` pass, and all 4 tests in `decisions.test.ts` and `status.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route grants build.challenge allowance, raises challenge limit, and routes to Step 11 on owner Try again for UNSETTLED` fails on no `allowance-granted` row written, challenge limit not raised, `challengeDone` staying true, or wrong target step
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route routes to stop on UNSETTLED Stop and grants nothing headless` fails on headless run granting an allowance or Stop crashing `stepAt` / not returning `"stop"`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop` fails on `CHECK_HARM` falling through to Step 12 (`tests`) instead of returning to Step 11
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume computes allowance-aware challengeMax and challengeDone false after UNSETTLED Try again grant` fails on `status resume` ignoring `allowance-granted` and returning `challengeDone: true`

<!-- bkit:task 6 end -->

<!-- bkit:task 10 start -->

- [x] **TASK 10:** Take over `run-facts.test.ts` `build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS` to add missing required `Step` fields (`status`, `parentSha`, `artifacts`) on `uncheckedHigh` and `unsettledCrit` fixtures
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: add `status: "DONE"`, `parentSha: ""`, and `artifacts: []` to `uncheckedHigh` (line 2442) and `unsettledCrit` (line 2466) inside `build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS` so `pnpm bkit:typecheck:tests` (`tsc -p tsconfig.test.json`) passes with 0 errors
  - **DEPENDS ON:** 5
  - **DONE WHEN:** `pnpm bkit:typecheck:tests` (`tsc -p tsconfig.test.json`) exits 0 with no TS2322 errors and `run-facts.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS` fails on `tsc -p tsconfig.test.json` TS2322 when `uncheckedHigh` and `unsettledCrit` omit `status`, `parentSha`, and `artifacts`

<!-- bkit:task 10 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Prompts, Build Workflow, Docs, Mirrors & Release Checks

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Author the shared finding-fields clause and local entries in `.bkit/instructions.md` and apply them to `bkit-build-challenge-1.md` and `bkit-build-challenge-2.md`
  - **READ:** `docs/security.md`: § Public repo content (security evidence names location only, no exploit payload)
  - **UPDATE:** `.bkit/instructions.md`: add shared finding-fields clause under `## Clauses` (`**Confidence:** {proven|likely|possible}` in brace-delimited pipe form so `workflow-shape.test.ts:3653-3690` `filledBlock` expands cleanly, `**Evidence:**`, `**Prior:**` on round 2, reviewers never write a status, security evidence names place only, backticked / tight-union tokens for `prompt-notation.test.ts`, no `#NN` refs for `shipped-docs-refs.test.ts`, no forbidden wording for `agent-wording.test.ts`) and hand-edit `## Local Instructions` (`#### bkit-build-challenge-1`, `#### bkit-build-challenge-2`)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-challenge-1.md`: include shared finding-fields clause and update `## Findings Log` template with `**Confidence:** {proven|likely|possible}`, `**Evidence:**`, and round-2 `**Prior:**` (keeping `**Goal:**` build-only)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-challenge-2.md`: include shared finding-fields clause and update `## Findings Log` template with `**Confidence:** {proven|likely|possible}`, `**Evidence:**`, and round-2 `**Prior:**` (keeping `**Goal:**` build-only)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `pnpm instructions:sync` reports clean sync for the new clause, and `.bkit/core/engine/tools/instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `prompt-notation.test.ts`, `shipped-docs-refs.test.ts`, and `agent-wording.test.ts` pass
  - **TEST FIRST:** n/a — agent-read prompt wording synced through `pnpm instructions:sync`, verified by existing `instructions.test.ts`, `instructions-coverage.test.ts`, and `instructions-sources.test.ts`

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Update `bkit-build.md` (`Resume`, Decision Pause, Step 11 `validate`/`CHECK_HARM`/`review open`, Step 15 `UNSETTLED` stop), hand-edit `.bkit/instructions.md` `#### bkit-build`, refresh render snapshots, and add workflow-shape guards
  - **READ:** `docs/testing.md`: § A guard asserts the rule, not the sentence that explains it
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: map `Resume` (`bkit-build.md:61`) open `Question: UNSETTLED` → `PAUSE_POINT = build.challenge` and `Question: UNPROVEN` → `PAUSE_POINT = build.verify`; in Decision Pause (`bkit-build.md:220-293`), name finding id after `Task {N}` on `CHALLENGE` items (`Task {N} {id} [{loc}]`) and `{id} [{loc}]` on overflow items, route `UNSETTLED` `Try again` and `CHECK_HARM` `Run check`/`Skip check` from step 4 to step 6 (`decisions route`) while keeping `Stop` routing directly to step 7, and keep condition lines `< 72`; in Step 11, keep one `challenge merge` line (`validate` loops back to sub-step 5; second `validate` in one round → Failure Path), under a `validate` `**If**` arm run orchestrator checks highest-severity-first up to budget (`bkit:test:file` else read-only command, no `--file`, own `--log`, time limit, no worktree files, held lock/timeout/refusal → `unsettled`, open `CHECK_HARM` pause with `Run check`/`Skip check`/`Stop` before any harmful check, record with `bkit review check`), under a round-2 `**If**` arm run `bkit review open --step=build-challenge --artifact=...` (fallback on unresolved base, `challenge gate` unchanged on whole-run diff), and keep `Resume` naming `Step 11 sub-steps 2 and 5`; in Step 15 sub-step 1, keep `UNPROVEN`'s `**Skip if**` line first (`workflow-shape.test.ts:3261`), then under an `**If**` arm call `bkit review open --step=build-challenge --file=...` and open one `UNSETTLED` hard-blocker pause (`PAUSE_STEP`=15, `PAUSE_POINT`=`build.challenge`, `PAUSE_QUESTION`=`UNSETTLED`, `From: summary`) listing each unsettled High/Critical finding titled `Task {N} {id} [{location}]` with every check, its result, and what is still unknown (`Try again`/`Stop`, no `Accept`, no recommendation; skip ONLY when an open `UNSETTLED` pause or one settled after the latest `build-challenge` `step-done` row exists; headless hits Failure Path with no `Accept (assumed)`); trace through resume, no-plan convert, per-group loop, and remediation
  - **UPDATE:** `.bkit/instructions.md`: hand-edit `## Local Instructions` (`#### bkit-build`) to cover added/changed standing lines in `bkit-build.md`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: reconcile `diff per reader` (`:1896-1925`) for round-2 `bkit review open`, and add 4 workflow-shape guards for Step 11 `validate`/`review open`, Step 15 `UNSETTLED` pause + post-grant skip guard, Decision Pause `CHALLENGE`/overflow finding-id naming, and `CHECK_HARM` + `Resume` `PAUSE_POINT` mapping
  - **DEPENDS ON:** 6, 7
  - **DONE WHEN:** All 4 new workflow-shape tests in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` pass across all rendered host variants, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `checks/status-holes.test.ts`, and `render/trackers.test.ts` (after `vitest run .bkit/core/engine/render -u`) pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Step 11 routes validate, bounds second validate to Failure Path, and uses bkit review open on round 2` fails on `validate` route or `review open` call missing from Step 11
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Step 15 opens UNSETTLED hard-blocker pause with Try again and Stop and skips only on open or post-latest-challenge UNSETTLED` fails on `UNSETTLED` pause, `review open` call, post-grant skip guard, or `Try again`/`Stop` options missing
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Decision Pause names finding id after Task N for CHALLENGE items and id before location for overflow items` fails on Decision Pause omitting finding id placement rule for `CHALLENGE` or overflow items
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Step 11 opens CHECK_HARM pause before harmful check and Resume maps UNSETTLED to build.challenge` fails on `CHECK_HARM` pause or `Resume` `PAUSE_POINT` mapping missing

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [x] **TASK 9:** Update docs and indexes, refresh capability graph on working tree, check word ceilings, build `dist/`, render mirrors via `upgrade`, and run scratch consumer dogfood check
  - **UPDATE:** `docs/observability.md`: add `[bkit-review]` prefix and its stderr events under § Log Format
  - **UPDATE:** `docs/deployments.md`: add build-challenge findings rollback sentence under § Consumer rollback path
  - **UPDATE:** `docs/data-schema.md`: add `finding-check` status row and extended `challengeFindings` keys under § Checkout records
  - **UPDATE:** `docs/testing.md`: add `review-findings.test.ts`, `review.test.ts`, and `review.integration.test.ts` under § Key test files
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: add prose outside the generated region for `### review` (`open`, `check`) and `### challenge` (`merge` new fields and `validate` route), keeping `pnpm cli:sync` clean
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: document `finding-check` row and extended `challengeFindings` shape
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document `bkit-build.md` Step 11 (`validate`, `CHECK_HARM`, `review open`) and Step 15 (`UNSETTLED`) changes, plus matching rollback sentence under `### Consumer rollback path`
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: update `bkit-build-challenge-1` and `bkit-build-challenge-2` rows
  - **DEPENDS ON:** 8
  - **DONE WHEN:** All 8 doc files are updated, `pnpm instructions:sync` and `pnpm cli:sync` are clean, `vitest run .bkit/core/engine/render -u` snapshots are clean, `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` updates `docs/capabilities.md` on the working tree, `pnpm bkit:text:ceiling check` passes (or stops reporting exact per-folder overrun for owner `pnpm bkit:text:ceiling update --reason "<why>"` per D24), `pnpm build` updates `dist/`, `pnpm tsx .bkit/core/engine/cli.ts upgrade` refreshes host mirrors cleanly, `bkit check` passes, and a dogfood run of `node dist/cli.js review --help` + `install` in a fresh scratch consumer succeeds
  - **TEST FIRST:** n/a — docs, indexes, capability graph, compiled `dist/`, mirror sync, and dogfood verification (no new runtime behaviour)

<!-- bkit:task 9 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 1 findings

<!-- bkit:task 11 start -->

- [x] **TASK 11:** `bkit review open` reads only the single latest `step-done` round, silently dropping unsettled `HIGH`/`CRITICAL` findings from Round 1 when Round 2 finishes without re-reporting them
      **Severity:** CRITICAL · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review.ts:75` · **Round:** 1
  - **DONE WHEN:** `bkit review open` folds active-run snapshots across all rounds up to `targetRound` (keyed by finding `id`/`key`, with later rounds updating earlier entries) so Round-1 findings that remain unsettled (without check confirmation/rejection, red-test confirmation, or owner accept) stay in `unsettledHigh` and `findings` even after Round 2 finishes with `PASS` or only new findings
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open retains round-1 unsettled HIGH finding in unsettledHigh when round 2 finishes PASS with no findings` fails on `unsettledHigh` returning empty after Round 2 writes an empty `challengeFindings` snapshot

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** `bkit review open` marks current-round `confirmed` and `unsettled` checks stale after a fix commit edits `evidence.files`, triggering false `UNSETTLED` hard-blocker pauses for fixed confirmed findings and wiping check history at Step 15
      **Severity:** CRITICAL · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review.ts:310` · **Round:** 1
  - **DONE WHEN:** `bkit review open` applies stale-evidence invalidation only to `rejected` checks (never reverting `confirmed` findings to `needs-validation`/`unsettled: true` when a fix edits `evidence.files`) and preserves full check history in `unsettledHigh[].checks` after fixes modify `evidence.files`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open keeps confirmed finding settled and preserves unsettled check history after fix commits modify evidence files` fails on `confirmed` finding appearing in `unsettledHigh` and `unsettled` finding losing its `checks` array after a commit edits `evidence.files`

<!-- bkit:task 12 end -->
<!-- bkit:task 13 start -->

- [x] **TASK 13:** `resolveAcceptedFindings` scans full `item.text` with over-broad `/\b([A-Z]\d+-\d+)\b/g` and falls back past `attemptMap` to global `byId`, silently accepting unaccepted sibling findings or dropping legacy accepts
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/challenge.ts:212` · **Round:** 1
  - **DONE WHEN:** `resolveAcceptedFindings` extracts finding ids only from `item.title` using review-step prefixes (`C|P|D`), resolves strictly against `attemptMap` when the pause attempt's snapshot is known (without leaking into later rounds via `byId`), and falls back to legacy `locations` whenever `item.title` carries no finding id
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `resolveAcceptedFindings ignores sibling ids in question prose and preserves legacy accepts containing alphanumeric dash tokens` fails on a sibling finding cited in Q1's body being added to `keys` and a legacy item mentioning `V1-2` dropping its `location` accept

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** `normalizeEvidenceFile` converts empty, whitespace, backtick-only, and cwd-equal inputs into `"."` and leaves `:start-end` line ranges intact, bypassing `--result=rejected` evidence checks and defeating stale-evidence matching
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review-findings.ts:119` · **Round:** 1
  - **DONE WHEN:** `normalizeEvidenceFile` returns `""` for empty, whitespace, backtick-only, `"."`, or cwd-equal inputs so `bkit review check --result=rejected --evidence-file=""` is refused with `EXIT_INVALID_CHECK`, and strips `:start-end` line ranges so normalized repo-relative paths match `git diff --name-only` (`docs/data-schema.md` § Checkout records, `docs/security.md` § Input validation)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `normalizeEvidenceFile returns empty string for blank or dot inputs and strips line-range suffixes` fails on `normalizeEvidenceFile("")` returning `"."` and `normalizeEvidenceFile("src/a.ts:10-20")` returning `"src/a.ts:10-20"`

<!-- bkit:task 14 end -->
<!-- bkit:task 15 start -->

- [x] **TASK 15:** `bkit review open --round=2 --artifact=...` swallows `defaultRange` and `tryWriteDiffArtifact` errors and exits `0` with a diff-less artifact, turning Round 2 challenge into a vacuous `PASS`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review.ts:386` · **Round:** 1
  - **DONE WHEN:** `bkit review open --round=2 --artifact=...` fails closed with a non-zero declared exit code and a `[bkit-review]` diagnostic whenever both the Round-1 base commit and fallback `defaultRange` fail to resolve or `tryWriteDiffArtifact` returns `ok: false`, never exiting `0` with a diff-less Round-2 artifact
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open fails non-zero when round-2 base commit and fallback whole-run diff both fail to resolve` fails on `review open --round=2 --artifact=...` exiting `0` and writing an artifact without a diff section when neither base SHA nor default branch resolves

<!-- bkit:task 15 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 1 findings

<!-- bkit:task 16 start -->

- [x] **TASK 16:** `renderOpenArtifact` buries `# partial diff coverage` below line 1 and `widenedDiffs` diffs against `HEAD` on fallback (emitting empty diffs for committed files) and injects unclamped `git diff` stdout into the artifact
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review.ts:143` · **Round:** 1
  - **DONE WHEN:** `renderOpenArtifact` places `# partial diff coverage: ...` on line 1 whenever `diffText` is truncated, and `widenedDiffs` diffs widened files against the resolved range (including `defaultRange` on fallback) with explicit clamping / `maxBuffer` handling rather than `git diff HEAD` or unbounded raw stdout
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved` fails on line 1 of the written artifact not starting with `# partial diff coverage:` when truncated and on widened committed files getting empty diff blocks under fallback

<!-- bkit:task 16 end -->
<!-- bkit:task 17 start -->

- [x] **TASK 17:** `checkStaleEvidence` fails open when `finding-check.sha` is empty, drops `staleFiles` on `git diff` failure, and misses edits to Unicode paths under default Git `core.quotePath`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review-findings.ts:628` · **Round:** 1
  - **DONE WHEN:** `checkStaleEvidence` treats any check row with missing or empty `sha` as stale (emitting a `[bkit-review]` warning per `docs/observability.md` § `[bkit-review]` prefix), returns all checked rows' normalized `evidence.files` in `staleFiles` when `git diff` fails, and invokes `git -c core.quotepath=false diff --name-only <sha> --` (`docs/security.md` § Shell Injection) so Unicode file paths match reliably
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths` fails on `sha: ""` staying fresh, `diffFailed` returning empty `staleFiles`, and edits to a non-ASCII filename not marking its check stale

<!-- bkit:task 17 end -->
<!-- bkit:task 18 start -->

- [x] **TASK 18:** `challenge merge` runs `checkStaleEvidence` on superseded Round-1 checks and skips `currentRoundChecks`, letting an unresolved superseded SHA trigger a spurious second `validate` route into the Failure Path
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/challenge.ts:878` · **Round:** 1
  - **DONE WHEN:** `challenge merge` excludes prior-round checks already superseded by a fresh current-round check (matching by both `id` and `key`) before calling `checkStaleEvidence`, checks current-round `rejected` checks for staleness consistently with `review open`, and avoids overcounting superseded files in `widened`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `challenge merge ignores superseded round-1 checks with unresolved sha when round 2 holds a fresh check` fails on `challenge merge --round=2` routing `validate` for an unaffected Round-1 finding because the superseded Round-1 check's SHA fails `git diff`

<!-- bkit:task 18 end -->
<!-- bkit:task 19 start -->

- [x] **TASK 19:** Unvalidated `finding-check` `sha` injects `git diff` options (overwriting/truncating arbitrary files) and empty `sha` silently bypasses stale-evidence invalidation
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review-findings.ts:634` · **Round:** 1
  - **DONE WHEN:** `checkStaleEvidence` validates every `FindingCheckRow.sha` against a strict hex commit SHA pattern before invoking `git`, treats any missing, empty, or non-hex `sha` as a diff failure (marking checked findings stale with a `[bkit-review]` warning and `diffFailed: true` without invoking `git`), passes `--end-of-options` / `--` to `git diff`, and `commitResolves` in `review.ts` validates hex SHA input before invoking `git rev-parse` (satisfying `docs/security.md` § Shell Injection and § CI Auto-Route Trust)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `checkStaleEvidence rejects leading-dash and empty sha without writing files and marks checks stale` fails on a leading-dash `git diff` output-redirection flag in `sha` creating or truncating a target file with `diffFailed: false` and on an empty `sha` leaving checked findings unstale

<!-- bkit:task 19 end -->
<!-- bkit:task 20 start -->

- [x] **TASK 20:** `CHECK_HARM` routes harmful check execution without verifying owner approval (`by: "owner"`) and `itemProblem` allows option recommendations and `Accept` on `CHECK_HARM`/`UNSETTLED` pauses so default `ask: false` headless apply settles hard blockers without the owner
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1583` · **Round:** 1
  - **DONE WHEN:** `itemProblem` in `open-decision.ts` reads `decisionHeader(text).Question` (rather than a file-wide regex) and refuses any `UNSETTLED` or `CHECK_HARM` item that carries a non-`none` `Recommended:` option or an `Accept` option, and `decisions route` in `decisions.ts` returns `route: "challenge"` for `CHECK_HARM` only when every item has `i.by === "owner"` (otherwise returning `route: "stop"`, matching `UNSETTLED` and `docs/security.md` § Authorization)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED` fails on `decisions check` accepting a recommended option or `Accept` on `CHECK_HARM`/`UNSETTLED` and on `decisions route` returning `route: "challenge"` for a `by: "headless"` `Run check` answer in a non-headless checkout

<!-- bkit:task 20 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Challenge round 1 findings

<!-- bkit:task 21 start -->

- [x] **TASK 21:** `bkit review check --evidence-file` accepts empty/`.` and out-of-repo paths, bypassing `--result=rejected` evidence and staleness checks and leaking local paths, consumer directory names, or unscrubbed strings into committed `status.jsonl`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review.ts:539` · **Round:** 1
  - **DONE WHEN:** `normalizeEvidenceFile` returns `""` for empty, whitespace, or `.` inputs and resolves repo containment using real paths against `repoRoot(cwd)`, and `bkit review check` refuses with `EXIT_INVALID_CHECK` any `--evidence-file` value that normalizes to empty or `.`, starts with `..` or `/`, contains a URI scheme, or escapes the repository root so empty rejections cannot pass and out-of-repo or unscrubbed strings never reach committed `status.jsonl` (satisfying `docs/security.md` § Public repo content, § PII, and `docs/data-schema.md`)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review check refuses empty dot and out-of-repo evidence-file paths` fails on an empty `--evidence-file` satisfying `--result=rejected` as `["."]` and on parent-traversal or out-of-repo absolute `--evidence-file` values being written verbatim to `status.jsonl`

<!-- bkit:task 21 end -->
<!-- bkit:task 22 start -->

- [x] **TASK 22:** `resolveAcceptedFindings` scans full item prose across all decision pause types, letting an accepted item mentioning a sibling finding ID or a headless `Accept (assumed)` on `UNPROVEN` silently mark unrelated `CRITICAL`/`HIGH` findings `accepted` and bypass Step 15 `UNSETTLED` and the `reviewVerdict` floor
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/challenge.ts:212` · **Round:** 1
  - **DONE WHEN:** `resolveAcceptedFindings` skips decision files whose header explicitly declares a non-`CHALLENGE` `Question` or non-`challenge` `From` (preserving headerless legacy fixtures), and extracts finding IDs from `item.title` only rather than scanning prose in `item.text`, falling back to legacy location matching only when `item.title` carries no finding ID
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `resolveAcceptedFindings matches finding ids only in item title and ignores non-CHALLENGE pauses like UNPROVEN` fails on prose referencing another finding ID in an accepted `CHALLENGE` item and on an `Accept (assumed)` `UNPROVEN` pause item suppressing an unrelated `CRITICAL` finding

<!-- bkit:task 22 end -->
<!-- bkit:task 23 start -->

- [x] **TASK 23:** `bkit review check` silently validates against an earlier round's snapshot when the requested `--round` has no `step-done` row yet, writing an orphaned check row that consumes a future round's budget
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review.ts:559` · **Round:** 1
  - **DONE WHEN:** `bkit review check` requires a `step-done` snapshot matching the exact requested `--round` (never falling back to an earlier round's snapshot) and refuses with `EXIT_NO_FINDING` when no snapshot exists for that round
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review check refuses a round that has no step-done snapshot instead of falling back to an earlier round` fails on `review check --round=2` exiting `0` and appending a `round: 2` row when only a `round: 1` `step-done` row exists

<!-- bkit:task 23 end -->
<!-- bkit:task 24 start -->

- [x] **TASK 24:** `review.ts` `readStatusRows` calls raw `JSON.parse` without error handling or non-object validation, crashing with unhandled `SyntaxError` or `TypeError` instead of structured `EXIT_NO_STATUS`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review.ts:48` · **Round:** 1
  - **DONE WHEN:** `review.ts` validates every non-empty `status.jsonl` line as a JSON object (reusing `parseStatusLines` / `status.ts` normalization) and throws a structured `CommandError(EXIT_NO_STATUS, ...)` naming the offending line on malformed JSON or non-object rows (`docs/observability.md` § Log Format, `docs/security.md` § Input validation)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open exits EXIT_NO_STATUS with structured error on malformed or null status.jsonl lines` fails on `review open` crashing with unhandled `SyntaxError` or `TypeError` instead of returning exit `21` with `[bkit-review]` diagnostic

<!-- bkit:task 24 end -->
<!-- bkit:task 25 start -->

- [x] **TASK 25:** `parseFindings` fails to strip backticks on `Prior` and `Confidence`, and `metaFields` misparses a meta line that puts `Confidence`, `Evidence`, or `Prior` before `Severity`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review-findings.ts:357` · **Round:** 1
  - **DONE WHEN:** `parseFindings` strips surrounding backticks on `Prior` and `Confidence` (matching `normalizeLocation`), and `metaFields` extracts all `META` fields when an own-line `Confidence`/`Evidence`/`Prior` line also contains `Severity`/`Fixable`/`Location`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `parseFindings accepts backticked Confidence and Prior and meta lines starting with Confidence before Severity` fails on backticked `Confidence` throwing exit `22`, backticked `Prior` producing `unknownPrior: 1`, and a meta line leading with `Confidence` failing `Severity` validation

<!-- bkit:task 25 end -->
<!-- bkit:group 6 end -->

<!-- bkit:group 7 start -->

### TASK GROUP 7: Challenge round 1 findings

<!-- bkit:task 26 start -->

- [x] **TASK 26:** `bkit review check` falls back to an earlier round's snapshot when `--round` has no `step-done` snapshot, bypassing `EXIT_CONFLICT` and per-round check budget enforcement to override confirmed findings
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review.ts:83` · **Round:** 1
  - **DONE WHEN:** `bkit review check` resolves its target finding strictly from a `step-done` snapshot whose `round` equals the requested `--round` (without falling back to `stepRows.at(-1)`), refusing calls for a round that has no recorded snapshot with `EXIT_NO_FINDING` (satisfying `docs/security.md` § Input validation)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review check refuses a round that has no step-done snapshot instead of falling back to round 1` fails on `--round=2` succeeding against round 1's snapshot and appending a conflicting check row past round 1's conflict and budget guards

<!-- bkit:task 26 end -->
<!-- bkit:task 27 start -->

- [x] **TASK 27:** `bkit review open` builds an unescaped `RegExp` from `--workflow`/`status.jsonl` (enabling ReDoS, crash, or cross-workflow decision matching) and passes unvalidated `--fid`/`--step` into `--reset-log` file truncation and `rawDirFor` outbox paths
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review.ts:291` · **Round:** 1
  - **DONE WHEN:** `bkit review open` validates `workflow` and `step` against strict identifier allowlists, matches decision filenames with literal prefix/suffix checks instead of `new RegExp`, and validates `--fid` against the FID slug allowlist (rejecting `/`, `\`, and `..`) before `clampLogPath`, `--reset-log`, and `rawDirFor` (satisfying `docs/security.md` § Input validation and § FID slug allowlist)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open rejects traversal fid and step and invalid or regex-meta workflow values` fails on a path-traversal `--fid` with `--reset-log` truncating a file outside `tmp/` and on regex metacharacters in `--workflow` matching cross-workflow decision files or throwing an unhandled `SyntaxError`

<!-- bkit:task 27 end -->
<!-- bkit:group 7 end -->

<!-- bkit:group 8 start -->

### TASK GROUP 8: Holistic Verification Fixes

<!-- bkit:task 28 start -->

- [x] **TASK 28:** Refresh `docs/capabilities.md` on the working tree so `pnpm bkit:graph:check` passes after Task 27
  - **UPDATE:** `docs/capabilities.md`: regenerate on the working tree via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check`
  - **DEPENDS ON:** 9, 27
  - **DONE WHEN:** `pnpm bkit:graph:check` exits 0 with no drift
  - **TEST FIRST:** n/a — capability graph regeneration verified by `pnpm bkit:graph:check`

<!-- bkit:task 28 end -->

<!-- bkit:task 29 start -->

- [x] **TASK 29:** Do not invalidate a prior-round `rejected` check as stale in `review.ts` once `targetRound` has a recorded `step-done` snapshot that did not re-raise the finding
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.ts`: when `targetRound` already has a recorded `step-done` snapshot and did not re-raise a prior-round `rejected` finding, skip stale-evidence invalidation on that prior-round `rejected` check so Step 15 `bkit review open` matches `summary-findings.ts` and does not trap Step 15 in an unresolvable `UNSETTLED` pause
  - **DEPENDS ON:** 11, 12
  - **DONE WHEN:** `review.test.ts` passes including the new test verifying a Round-1 `rejected` finding stays `rejected` (not in `unsettledHigh`) after Round-1 fixes edit `evidence.files` and Round 2 finishes `PASS` without re-raising it
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open does not mark a round-1 rejected finding stale after round 2 finishes PASS without re-raising it` fails on `review open` placing the Round-1 `rejected` finding into `unsettledHigh` after `evidence.files` is modified and Round 2 records `PASS` without re-raising it

<!-- bkit:task 29 end -->

<!-- bkit:task 30 start -->

- [x] **TASK 30:** Fold active-run `build-challenge` snapshots across rounds in `run-facts.ts` `buildBlock` so `build.challenge.verdict` matches `review.ts` and `summary.ts`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.ts`: in `buildBlock`, fold active-run `build-challenge` `step-done` snapshots across rounds (preserving `missingReport: true` on `null` snapshots) before calling `reviewVerdict` so an unsettled Round-1 HIGH/CRITICAL finding floors `build.challenge.verdict` below `PASS` even when Round 2 finishes `PASS` with `challengeFindings: []`
  - **DEPENDS ON:** 5, 11
  - **DONE WHEN:** `run-facts.test.ts` passes including the new test verifying `build.challenge.verdict` is floored below `PASS` when Round 1 leaves an unsettled HIGH finding and Round 2 finishes `PASS` with empty `challengeFindings`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `build challenge verdict in run-facts folds unsettled round-1 HIGH finding when round 2 finishes PASS with empty findings` fails on `build.challenge.verdict` returning `PASS` when Round 1 has an unsettled HIGH finding and Round 2 finishes `PASS` with `challengeFindings: []`

<!-- bkit:task 30 end -->

<!-- bkit:group 8 end -->

<!-- bkit:group 9 start -->

### TASK GROUP 9: Challenge round 2 findings

<!-- bkit:task 31 start -->

- [x] **TASK 31:** `challengeResolution` and `challengeRowVerdict` filter `finding-check` rows to `c.round <= row.round`, causing `buildSummary` to return `Verdict: FAIL` (sending a settled build to the Failure Path) and emit contradictory/duplicate entries when Round 2 settles a Round-1 finding
      **Severity:** CRITICAL · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/summary-findings.ts:220` · **Round:** 2
  - **DONE WHEN:** `challengeResolution` and `challengeRowVerdict` evaluate `build-challenge` findings against active-run `finding-check` rows up to the latest active `build-challenge` round (so Round-2+ checks settle Round-1 findings consistently with `review open` and `run-facts.ts`), and `buildSummary` deduplicates `rejectedFindings`, `unsettledHighFindings`, and `unmarkedConfidence` across rounds by finding `id`/`key` (`docs/data-schema.md` § Checkout records, `docs/observability.md` § Signals)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary uses later-round finding checks to settle round-1 CRITICAL findings and deduplicates cross-round lists` fails on `buildSummary` returning `FAIL` and listing a Round-2-rejected finding under `### Unsettled High/Critical Findings`

<!-- bkit:task 31 end -->
<!-- bkit:task 32 start -->

- [x] **TASK 32:** Re-running `bkit decisions route` on an owner-approved `UNSETTLED` pause after `allowance-granted` was written (e.g. on resume before `steps finish`) flips `route` from `"challenge"` to `"stop"` with `step: null`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1519` · **Round:** 2
  - **DONE WHEN:** `decisions route` for `Question: UNSETTLED` checks `items.every((i) => i.by === "owner" && /^Try again\b/.test(i.decision ?? ""))` (matching `CHECK_HARM` at `decisions.ts:1586-1588`) and keeps `route: "challenge"`, `step: "build-challenge"`, `number: 11`, `subStep: 1` idempotently on retries after `grantLoopAllowance` already wrote `allowance-granted` (`docs/data-schema.md` § Checkout records)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route stays idempotent and keeps route challenge when retried on an UNSETTLED pause after allowance-granted` fails on a second `decisions route` call returning `route: "stop"` and `number: null` instead of `route: "challenge"` and `number: 11`

<!-- bkit:task 32 end -->
<!-- bkit:task 33 start -->

- [x] **TASK 33:** `foldedStepSnapshot` and `run-facts.ts` `buildBlock` fold every attempt of a round instead of only the latest attempt per round, trapping Step 15 in a false `UNSETTLED` pause and flooring `build.challenge.verdict` with discarded findings or `challengeFindings: null` from retried attempts
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review.ts:136` · **Round:** 2
  - **DONE WHEN:** `foldedStepSnapshot` (`review.ts`) and `buildBlock` (`run-facts.ts`) normalize omitted `round` to `1` and fold only the latest `step-done` attempt per round up to `targetRound` (matching `summary.ts` `lastOf(g)` per round and `docs/data-schema.md` § Checkout records), so dropped findings and superseded `challengeFindings: null` attempts from earlier same-round retries never pollute `unsettledHigh` or `build.challenge.verdict`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open uses only the latest step-done attempt per round so dropped findings from a reformat retry do not stay in unsettledHigh` fails on a Round-1 attempt-1 finding dropped in attempt 2 remaining in `unsettledHigh`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `buildBlock uses only the latest step-done attempt per round so a superseded null snapshot does not floor build challenge verdict` fails on `build.challenge.verdict` returning `CONCERNS` after attempt 1 recorded `challengeFindings: null` and attempt 2 passed with `[]`

<!-- bkit:task 33 end -->
<!-- bkit:task 34 start -->

- [x] **TASK 34:** `steps finish` includes same-round attempts in `priorIds`, `challenge merge` drops legacy roundless Round-1 rows from `priorIds`, and `assignFindingIds` reuses occupied sequential slots, producing duplicate snapshot IDs and `EXIT_NO_FINDING` failures in `bkit review check`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1672` · **Round:** 2
  - **DONE WHEN:** Both `steps.ts` and `challenge.ts` build `priorIds` identically by normalizing omitted `round` to `1` and keeping only `rowRound < currentRound`, and `assignFindingIds` guarantees unique IDs even when a cited `Prior` ID matches a sequential slot (`docs/data-schema.md` § Checkout records)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `assignFindingIds avoids duplicate ids when a cited Prior id collides with a sequential slot` fails on two findings both receiving id `C2-2`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `challenge merge includes legacy roundless round-1 snapshots in priorIds matching steps finish` fails on Round 2 citing `Prior: C1-1` after a roundless Round-1 row emitting `unknownPrior: 1` and `C2-1` instead of `C1-1`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish excludes same-round attempts from priorIds on a reformat retry` fails on a Round-2 attempt-2 finding citing attempt 1's `C2-2` colliding with finding 2

<!-- bkit:task 34 end -->
<!-- bkit:task 35 start -->

- [x] **TASK 35:** `mergeFindings` lets an unmarked finding (`confidenceMarked: false`, defaulting to `likely`) override an explicit `possible` confidence from the sibling reviewer and marks `confidenceMarked: true`, silently bypassing `route: "validate"` for `CRITICAL`/`HIGH` findings
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review-findings.ts:508` · **Round:** 2
  - **DONE WHEN:** `mergeFindings` prefers an explicitly marked `Confidence` over an unmarked default (`confidenceMarked: false`) regardless of report order, comparing `confidenceStrength` only when both findings are marked (or both unmarked)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `mergeFindings keeps explicit possible confidence over an unmarked default from the other reviewer` fails on merging an unmarked finding with an explicit `possible` duplicate producing `confidence: "likely"` in either report order

<!-- bkit:task 35 end -->
<!-- bkit:group 9 end -->

<!-- bkit:group 10 start -->

### TASK GROUP 10: Challenge round 2 findings

<!-- bkit:task 36 start -->

- [x] **TASK 36:** `bkit review check` refuses with `EXIT_CONFLICT` or replays the stale SHA when re-checking a current-round `rejected` finding that `challenge merge` invalidated as stale, deadlocking validation into Step 11's second-`validate` Failure Path
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review.ts:815` · **Round:** 2
  - **DONE WHEN:** `bkit review check` detects stale same-round `rejected` rows via `checkStaleEvidence` and allows a fresh check at the current `HEAD` to supersede them (without throwing `EXIT_CONFLICT` or replaying the stale `sha`), while still enforcing replay and `EXIT_CONFLICT` on all non-stale checks (`docs/data-schema.md` § Checkout records, `docs/observability.md` § Bookkeeping effects and receipts)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review check supersedes a stale same-round rejected check instead of throwing EXIT_CONFLICT or replaying the stale sha` fails on re-checking a stale round-2 `rejected` finding throwing `EXIT_CONFLICT` for `confirmed` and replaying the old `sha` for `rejected`

<!-- bkit:task 36 end -->
<!-- bkit:task 37 start -->

- [x] **TASK 37:** `continuedByOwner` matches `Question: UNSETTLED` anywhere in non-`UNSETTLED` decision file bodies and `decisions route` omits `i.by === "owner"` on `UNSETTLED`, letting quoted prose or non-owner answers grant `build.challenge` allowances and bypass owner approval
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:363` · **Round:** 2
  - **DONE WHEN:** `continuedByOwner` in `counters.ts` reads `decisionHeader(text).Question?.trim() === "UNSETTLED"` (never a file-wide regex), ignores `decision-counts` rows carrying a `loop`, checks `by === "owner"` and `Try again` across every parsed item number (or explicit `countsRow.questions` range), and accepts an optional target pause filename; and `decisions route` in `decisions.ts` requires `i.by === "owner"` on every item of the routed `UNSETTLED` pause (matching `CHECK_HARM`) and binds `continuedByOwner` to that pause file so neither quoted prose nor another pause can grant a `build.challenge` allowance or bypass owner approval (satisfying `docs/security.md` § Authorization)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `continuedByOwner ignores non-UNSETTLED pauses whose body quotes Question: UNSETTLED` fails on a `VERIFY_GAPS` loop pause quoting `Question: UNSETTLED` in its item body returning `true` for `build.challenge`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route stops UNSETTLED when the routed pause lacks owner approval even if another pause matches continuedByOwner` fails on `decisions route` returning `route: "challenge"` and `granted: true` for a non-owner-answered `UNSETTLED` pause when another pause in `status.jsonl` satisfies `continuedByOwner`

<!-- bkit:task 37 end -->
<!-- bkit:task 38 start -->

- [x] **TASK 38:** `normalizeEvidenceFile` anchors containment to `mainCheckoutRoot` (`repoRoot`), prefers `cwd`-relative output, and misses single-letter drive paths, breaking stale-evidence invalidation in linked worktrees and subdirectories and allowing worktree escapes and local Windows paths into `status.jsonl`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review-findings.ts:154` · **Round:** 2
  - **DONE WHEN:** `normalizeEvidenceFile` in `review-findings.ts` anchors containment to the active worktree checkout root (`git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd` rather than `repoRoot(cwd)`), returns the checkout-root-relative path (`relRoot`, not `relCwd`), and rejects single-letter drive prefixes (`/^[a-zA-Z]:/`) alongside `URI_SCHEME`; `checkStaleEvidence` normalizes `git diff --name-only` output against the active checkout root and `readWidenedDiff` runs `git diff` from that root; and `bkit review check` refuses single-letter drive prefixes and paths escaping the active worktree with `EXIT_INVALID_CHECK` (satisfying `docs/security.md` § Input validation, § Public repo content, § PII, and `docs/data-schema.md`)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths` fails on an external linked worktree returning empty strings and missing stale edits, on a subdirectory returning cwd-relative paths that miss `checkStaleEvidence`, and on a Windows drive-letter path not returning empty
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review check enforces active worktree containment and rejects drive-letter evidence-file paths` fails on a path escaping a nested `.worktrees/` worktree into the main checkout and on a Windows drive-letter `--evidence-file` being written to `status.jsonl` instead of exiting `EXIT_INVALID_CHECK`

<!-- bkit:task 38 end -->
<!-- bkit:task 39 start -->

- [x] **TASK 39:** `resolveAcceptedFindings` ignores `item.rejected === true`, treating owner-rejected assumed accepts from `/bkit-ship` as accepted findings that drop security findings from `challenge merge`, hide them from `review open` / Step 15 `UNSETTLED`, and bypass the `reviewVerdict` floor
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/challenge.ts:220` · **Round:** 2
  - **DONE WHEN:** `resolveAcceptedFindings` in `challenge.ts` skips any decision item with `item.rejected === true` (`if (item.rejected || !/^Accept\b/.test(item.decision ?? "")) continue;`) so an assumed `Accept` rejected by the owner never enters `accepted.keys` or `accepted.locations` and never suppresses findings in `challenge merge`, `review open`, `summary-findings.ts`, or `reviewVerdict` (matching `open-decision.ts` `skipProblem`/`settledPause` and `docs/security.md` § Authorization)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `resolveAcceptedFindings ignores assumed accepts rejected by the owner` fails on a `CHALLENGE` item carrying `Accept (assumed)` and `rejected: true` still being added to `accepted.keys` and `accepted.locations`

<!-- bkit:task 39 end -->
<!-- bkit:task 40 start -->

- [x] **TASK 40:** `normalizeEvidenceFile` returns `cwd`-relative paths instead of repo-relative paths when invoked from a repo subdirectory, causing `checkStaleEvidence` to miss edits to `evidence.files`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review-findings.ts:172` · **Round:** 2
  - **DONE WHEN:** `normalizeEvidenceFile` returns `relRoot` (canonical repo-root-relative path per `docs/data-schema.md` § Checkout records) whenever `cwd` lies inside a git repo, and `checkStaleEvidence` normalizes `git diff --name-only` output relative to `repoRoot(cwd)` so edits to subdirectory files always mark checks stale
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `normalizeEvidenceFile returns repo-relative paths from a repo subdirectory so checkStaleEvidence detects edits` fails on `normalizeEvidenceFile` returning `src/a.ts` instead of `packages/app/src/a.ts` and `checkStaleEvidence` leaving the check unstale after editing `packages/app/src/a.ts`

<!-- bkit:task 40 end -->
<!-- bkit:group 10 end -->

<!-- bkit:group 11 start -->

### TASK GROUP 11: Challenge round 2 findings

<!-- bkit:task 41 start -->

- [x] **TASK 41:** `bkit review open --round=2 --artifact=...` diffs widened stale-evidence files with commit range `${baseSha}..HEAD`, producing empty diffs for uncommitted working-tree edits and `diffFailed`-widened files untouched since `baseSha`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review.ts:598` · **Round:** 2
  - **DONE WHEN:** `readWidenedDiff` diffs widened files against the working tree from `baseSha` (and falls back to `defaultRange` when `baseSha` shows no changes for a `diffFailed`-widened file) while preserving `DIFF_GUARD` line clamping and `PARTIAL_MARK` handling
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact` fails on an uncommitted edit to a checked `evidence.files` path appearing in `widened` with no diff block in the written artifact

<!-- bkit:task 41 end -->
<!-- bkit:task 42 start -->

- [x] **TASK 42:** `continuedByOwner` matches `Question: UNSETTLED` with a file-wide regex instead of `decisionHeader(text).Question` and assumes contiguous `1..total` question numbering, letting prose in a later decision file shadow or spoof `build.challenge` allowance approval
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:363` · **Round:** 2
  - **DONE WHEN:** `continuedByOwner` reads `decisionHeader(text).Question?.trim() === "UNSETTLED"` to identify `UNSETTLED` pauses and checks every parsed question number from `parseDecisionItems(pauseText)` against `latestByQ` (`docs/security.md` § Authorization)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `continuedByOwner reads decisionHeader Question for UNSETTLED and ignores Question UNSETTLED prose in other pauses` fails on a later `CHALLENGE` pause quoting `Question: UNSETTLED` in its body shadowing an owner-approved `UNSETTLED` pause

<!-- bkit:task 42 end -->
<!-- bkit:task 43 start -->

- [x] **TASK 43:** `bkit review open --reset-log` truncates the clamp log file before validating `status.jsonl`, `workflow`, or round-2 diff resolution, destroying existing log state when the command exits non-zero
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review.ts:424` · **Round:** 2
  - **DONE WHEN:** `bkit review open --reset-log` validates `status.jsonl`, `workflow`, and (for `--artifact` round 2+) diff resolution before truncating or writing the clamp log (`docs/observability.md` § Bookkeeping effects and receipts)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails` fails on `--reset-log` truncating the clamp log to empty before exiting `EXIT_NO_STATUS`

<!-- bkit:task 43 end -->
<!-- bkit:task 44 start -->

- [x] **TASK 44:** `run-facts.ts` `buildBlock` omits owner-accepted challenge findings when calling `deriveFindingStatuses`, falsely flooring telemetry `build.challenge.verdict` to `FAIL`/`CONCERNS` after an owner `Accept`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:335` · **Round:** 2
  - **DONE WHEN:** `buildBlock` accepts resolved `acceptedKeys`/`acceptedLocations` (or resolves active-run `CHALLENGE` decision accepts without introducing an import cycle with `challenge.ts`, e.g. sharing `resolveAcceptedFindings` via `open-decision.ts`) and passes them to `deriveFindingStatuses`, and `workflows.ts:1655` supplies the active run's decision directory (`docs/architecture.md` § Package boundaries, `docs/data-schema.md` § Checkout records)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `buildBlock respects owner-accepted challenge findings when computing floored build.challenge.verdict` fails on an owner-accepted unsettled `CRITICAL` finding still flooring `build.challenge.verdict` to `FAIL`

<!-- bkit:task 44 end -->
<!-- bkit:group 11 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `bkit check` pass.
- [ ] **Test Synchronization:** Existing render snapshots (`.bkit/core/engine/render/__snapshots__/bkit-build.*.txt`, refreshed via `vitest run .bkit/core/engine/render -u`), `commands/conventions.test.ts`, `tools/cli-doc.test.ts`, `bkit-harvest.test.mjs` (`MARK_ROWS` parity), `checks/status-holes.test.ts`, and `tools/instructions.test.ts` / `instructions-coverage.test.ts` / `instructions-sources.test.ts` updated and passing.
- [ ] **Build Configuration:** `tsconfig.json` excludes `*.test.ts` and `*.integration.test.ts` from `dist/`; `pnpm bkit:check:dist` passes after `pnpm build`.
- [ ] **Unit (`review-findings.test.ts`, `review.test.ts`, `challenge.test.ts`, `steps.test.ts`, `summary-findings.test.ts`, `summary.test.ts`, `run-facts.test.ts`, `decisions.test.ts`, `status.test.ts`, `workflow-shape.test.ts`):** `pnpm test:coverage:unit` passes with branch coverage floor intact.
- [ ] **Integration (`review.integration.test.ts`):** `pnpm test:integration` passes against isolated temporary consumer checkouts with real Git repos.
- [ ] **Word Ceilings & Dogfood:** `pnpm bkit:text:ceiling check` passes (after owner ceiling raise per D24 if triggered) and `node dist/cli.js review --help` / scratch consumer `install` + `check` succeed.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Run `node dist/cli.js review open --help` and `node dist/cli.js review check --help` and confirm flags, output keys, and exit codes match `.bkit/core/.bkit/cli.md`.
- [ ] **Step 2:** Run `pnpm bkit:text:ceiling check`; if prompts or workflows exceed their ceiling due to the new finding-fields and Step 11/15 wording, run `pnpm bkit:text:ceiling update --reason "P-1 #1237 shared findings engine and build challenge validation"` (D24).
- [ ] **Step 3:** In a scratch consumer checkout, install the built package (`node dist/cli.js install`), confirm `bkit check` passes, and inspect `.claude/commands/bkit-build.md` and `.claude/agents/bkit-build-challenge-1.md` for the rendered `validate` route, `UNSETTLED` pause, and confidence/evidence fields.
