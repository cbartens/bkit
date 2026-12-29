# Brief: group 8 — Holistic Verification Fixes

Plan: Shared Findings Engine and Build Challenge Validation (#1237) Implementation Plan

## Why and what

### Context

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

### Narrative

Three review steps report findings in one shared format: the build challenge, plan review (with its scope check) and design review. For each finding the next step and the owner see what it is, its severity, how sure the reviewer is and on what basis, the evidence, and whether it is confirmed, rejected with a reason, or still needs checking. When a serious finding rests only on a guess, the orchestrator tries to reproduce it before a fix is planned; a build challenge re-review looks at the code changed since round 1 plus the findings still open, so rounds end, and a check that never ran never counts as a pass.

### Success Criteria

1. The build challenge, plan review (both reviewers and the scope check) and design review write findings with severity, confidence, evidence and location, and the engine gives each finding a stable id and its status; build challenge findings keep the in-goal mark of #1177. Reports written before the change still read, with a missing confidence counted as unmarked.
2. No distinct finding is lost when reports are merged, when a Decision Pause accepts a finding, or when plan review round 2 overwrites its round-1 files; every finding still open carries over to the next round.
3. Before a fix is planned, the orchestrator checks each High or Critical finding (plan and design: each `CRITICAL` item) whose reviewer only suspects it, running a reproducing test or command first. A disproved finding is not built and its reason is kept where the owner sees it; one still unsettled after the last challenge round stops the run, attended or headless, once the safe routine checks finish, and the run goes on only when a human grants more rounds (Q2, D34).
4. A build challenge round 2 reviews the code changed since round 1 plus the open findings, widens to the file of any earlier finding whose evidence a later change touched, and marks each finding new or came back; that split is printed for #1192.
5. A missing report, a finding never checked, or a spent round budget never yields a PASS.

### Out of Scope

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

## Where it fits

- Group 1: Shared Findings Leaf Module, Status Derivation, Verdict Floor & `bkit review` Verbs — done
  - TASK 1: Extract pure leaf module `review-findings.ts` and add confidence, evidence, `Prior`, first-line parsing, deterministic stronger-confidence merge, severity pairs, ids, and snapshot shape — done
  - TASK 2: Add active-run status derivation, `finding-check` binding, `build-tests-red` plan-task join, round-2 `match`, stale-evidence check, check budget, and floored `reviewVerdict` to `review-findings.ts` — done
  - TASK 3: Add `bkit review` noun (`open` and `check` verbs), export `context.ts` diff writer and `scrubSecrets`, register `finding-check` in `ENGINE_ROW_TYPES` and both `MARK_ROWS` copies, and sync `.bkit/core/.bkit/cli.md` — done
- Group 2: Build Challenge Engine Integration — Finish, Merge, Summary, Verdict Floor & Pause Routing — done
  - TASK 4: Wire `steps finish` (`build-challenge`) and `challenge merge` to shared findings, `validate` route, accept-by-key, finding-id outputs, and new merge counts — done
  - TASK 5: Wire `summary-findings.ts`, `summary.ts`, and `run-facts.ts` for summary lists, accept-by-key, and floored `reviewVerdict` — done
  - TASK 6: Wire `open-decision.ts`, `counters.ts`, `step-table.ts`, `status.ts`, `decisions.ts`, and `workflows.ts` for `UNSETTLED` `Try again` allowance grant, `CHECK_HARM` Step-11 return route, and post-grant resume — done
  - TASK 10: Take over `run-facts.test.ts` `build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS` to add missing required `Step` fields (`status`, `parentSha`, `artifacts`) on `uncheckedHigh` and `unsettledCrit` fixtures — done
- Group 3: Prompts, Build Workflow, Docs, Mirrors & Release Checks — done
  - TASK 7: Author the shared finding-fields clause and local entries in `.bkit/instructions.md` and apply them to `bkit-build-challenge-1.md` and `bkit-build-challenge-2.md` — done
  - TASK 8: Update `bkit-build.md` (`Resume`, Decision Pause, Step 11 `validate`/`CHECK_HARM`/`review open`, Step 15 `UNSETTLED` stop), hand-edit `.bkit/instructions.md` `#### bkit-build`, refresh render snapshots, and add workflow-shape guards — done
  - TASK 9: Update docs and indexes, refresh capability graph on working tree, check word ceilings, build `dist/`, render mirrors via `upgrade`, and run scratch consumer dogfood check — done
- Group 4: Challenge round 1 findings — done
  - TASK 11: `bkit review open` reads only the single latest `step-done` round, silently dropping unsettled `HIGH`/`CRITICAL` findings from Round 1 when Round 2 finishes without re-reporting them — done
  - TASK 12: `bkit review open` marks current-round `confirmed` and `unsettled` checks stale after a fix commit edits `evidence.files`, triggering false `UNSETTLED` hard-blocker pauses for fixed confirmed findings and wiping check history at Step 15 — done
  - TASK 13: `resolveAcceptedFindings` scans full `item.text` with over-broad `/\b([A-Z]\d+-\d+)\b/g` and falls back past `attemptMap` to global `byId`, silently accepting unaccepted sibling findings or dropping legacy accepts — done
  - TASK 14: `normalizeEvidenceFile` converts empty, whitespace, backtick-only, and cwd-equal inputs into `"."` and leaves `:start-end` line ranges intact, bypassing `--result=rejected` evidence checks and defeating stale-evidence matching — done
  - TASK 15: `bkit review open --round=2 --artifact=...` swallows `defaultRange` and `tryWriteDiffArtifact` errors and exits `0` with a diff-less artifact, turning Round 2 challenge into a vacuous `PASS` — done
- Group 5: Challenge round 1 findings — done
  - TASK 16: `renderOpenArtifact` buries `# partial diff coverage` below line 1 and `widenedDiffs` diffs against `HEAD` on fallback (emitting empty diffs for committed files) and injects unclamped `git diff` stdout into the artifact — done
  - TASK 17: `checkStaleEvidence` fails open when `finding-check.sha` is empty, drops `staleFiles` on `git diff` failure, and misses edits to Unicode paths under default Git `core.quotePath` — done
  - TASK 18: `challenge merge` runs `checkStaleEvidence` on superseded Round-1 checks and skips `currentRoundChecks`, letting an unresolved superseded SHA trigger a spurious second `validate` route into the Failure Path — done
  - TASK 19: Unvalidated `finding-check` `sha` injects `git diff` options (overwriting/truncating arbitrary files) and empty `sha` silently bypasses stale-evidence invalidation — done
  - TASK 20: `CHECK_HARM` routes harmful check execution without verifying owner approval (`by: "owner"`) and `itemProblem` allows option recommendations and `Accept` on `CHECK_HARM`/`UNSETTLED` pauses so default `ask: false` headless apply settles hard blockers without the owner — done
- Group 6: Challenge round 1 findings — done
  - TASK 21: `bkit review check --evidence-file` accepts empty/`.` and out-of-repo paths, bypassing `--result=rejected` evidence and staleness checks and leaking local paths, consumer directory names, or unscrubbed strings into committed `status.jsonl` — done
  - TASK 22: `resolveAcceptedFindings` scans full item prose across all decision pause types, letting an accepted item mentioning a sibling finding ID or a headless `Accept (assumed)` on `UNPROVEN` silently mark unrelated `CRITICAL`/`HIGH` findings `accepted` and bypass Step 15 `UNSETTLED` and the `reviewVerdict` floor — done
  - TASK 23: `bkit review check` silently validates against an earlier round's snapshot when the requested `--round` has no `step-done` row yet, writing an orphaned check row that consumes a future round's budget — done
  - TASK 24: `review.ts` `readStatusRows` calls raw `JSON.parse` without error handling or non-object validation, crashing with unhandled `SyntaxError` or `TypeError` instead of structured `EXIT_NO_STATUS` — done
  - TASK 25: `parseFindings` fails to strip backticks on `Prior` and `Confidence`, and `metaFields` misparses a meta line that puts `Confidence`, `Evidence`, or `Prior` before `Severity` — done
- Group 7: Challenge round 1 findings — done
  - TASK 26: `bkit review check` falls back to an earlier round's snapshot when `--round` has no `step-done` snapshot, bypassing `EXIT_CONFLICT` and per-round check budget enforcement to override confirmed findings — done
  - TASK 27: `bkit review open` builds an unescaped `RegExp` from `--workflow`/`status.jsonl` (enabling ReDoS, crash, or cross-workflow decision matching) and passes unvalidated `--fid`/`--step` into `--reset-log` file truncation and `rawDirFor` outbox paths — done
- Group 8: Holistic Verification Fixes — this group
  - TASK 28: Refresh `docs/capabilities.md` on the working tree so `pnpm bkit:graph:check` passes after Task 27 — open
  - TASK 29: Do not invalidate a prior-round `rejected` check as stale in `review.ts` once `targetRound` has a recorded `step-done` snapshot that did not re-raise the finding — open
  - TASK 30: Fold active-run `build-challenge` snapshots across rounds in `run-facts.ts` `buildBlock` so `build.challenge.verdict` matches `review.ts` and `summary.ts` — open

## The work

<!-- bkit:task 28 start -->

- [ ] **TASK 28:** Refresh `docs/capabilities.md` on the working tree so `pnpm bkit:graph:check` passes after Task 27
  - **UPDATE:** `docs/capabilities.md`: regenerate on the working tree via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check`
  - **DEPENDS ON:** 9, 27
  - **DONE WHEN:** `pnpm bkit:graph:check` exits 0 with no drift
  - **TEST FIRST:** n/a — capability graph regeneration verified by `pnpm bkit:graph:check`

<!-- bkit:task 28 end -->

<!-- bkit:task 29 start -->

- [ ] **TASK 29:** Do not invalidate a prior-round `rejected` check as stale in `review.ts` once `targetRound` has a recorded `step-done` snapshot that did not re-raise the finding
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.ts`: when `targetRound` already has a recorded `step-done` snapshot and did not re-raise a prior-round `rejected` finding, skip stale-evidence invalidation on that prior-round `rejected` check so Step 15 `bkit review open` matches `summary-findings.ts` and does not trap Step 15 in an unresolvable `UNSETTLED` pause
  - **DEPENDS ON:** 11, 12
  - **DONE WHEN:** `review.test.ts` passes including the new test verifying a Round-1 `rejected` finding stays `rejected` (not in `unsettledHigh`) after Round-1 fixes edit `evidence.files` and Round 2 finishes `PASS` without re-raising it
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open does not mark a round-1 rejected finding stale after round 2 finishes PASS without re-raising it` fails on `review open` placing the Round-1 `rejected` finding into `unsettledHigh` after `evidence.files` is modified and Round 2 records `PASS` without re-raising it

<!-- bkit:task 29 end -->

<!-- bkit:task 30 start -->

- [ ] **TASK 30:** Fold active-run `build-challenge` snapshots across rounds in `run-facts.ts` `buildBlock` so `build.challenge.verdict` matches `review.ts` and `summary.ts`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.ts`: in `buildBlock`, fold active-run `build-challenge` `step-done` snapshots across rounds (preserving `missingReport: true` on `null` snapshots) before calling `reviewVerdict` so an unsettled Round-1 HIGH/CRITICAL finding floors `build.challenge.verdict` below `PASS` even when Round 2 finishes `PASS` with `challengeFindings: []`
  - **DEPENDS ON:** 5, 11
  - **DONE WHEN:** `run-facts.test.ts` passes including the new test verifying `build.challenge.verdict` is floored below `PASS` when Round 1 leaves an unsettled HIGH finding and Round 2 finishes `PASS` with empty `challengeFindings`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `build challenge verdict in run-facts folds unsettled round-1 HIGH finding when round 2 finishes PASS with empty findings` fails on `build.challenge.verdict` returning `PASS` when Round 1 has an unsettled HIGH finding and Round 2 finishes `PASS` with `challengeFindings: []`

<!-- bkit:task 30 end -->

### Earlier tasks this group depends on

- TASK 5 (group 2, done): Wire `summary-findings.ts`, `summary.ts`, and `run-facts.ts` for summary lists, accept-by-key, and floored `reviewVerdict` — `.bkit/core/engine/commands/workflow/summary-findings.ts`, `.bkit/core/engine/commands/workflow/summary.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts`
- TASK 9 (group 3, done): Update docs and indexes, refresh capability graph on working tree, check word ceilings, build `dist/`, render mirrors via `upgrade`, and run scratch consumer dogfood check — `docs/observability.md`, `docs/deployments.md`, `docs/data-schema.md`, `docs/testing.md`, `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/prompts.md`
- TASK 11 (group 4, done): `bkit review open` reads only the single latest `step-done` round, silently dropping unsettled `HIGH`/`CRITICAL` findings from Round 1 when Round 2 finishes without re-reporting them
- TASK 12 (group 4, done): `bkit review open` marks current-round `confirmed` and `unsettled` checks stale after a fix commit edits `evidence.files`, triggering false `UNSETTLED` hard-blocker pauses for fixed confirmed findings and wiping check history at Step 15
- TASK 27 (group 7, done): `bkit review open` builds an unescaped `RegExp` from `--workflow`/`status.jsonl` (enabling ReDoS, crash, or cross-workflow decision matching) and passes unvalidated `--fid`/`--step` into `--reset-log` file truncation and `rawDirFor` outbox paths

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| `bkit review open` and `bkit review check` CLI verbs | `.bkit/core/engine/commands/workflow/review.ts`, `.bkit/core/engine/commands/workflow/context.ts` | `git grep -n "challengeCommand" .bkit/core/engine/`; `git grep -n "tryWriteDiffArtifact" .bkit/core/engine/`; checked `.bkit/core/.bkit/cli.md` (`challenge`, `decisions`, `status row`) and `commands/registry.ts` | `.bkit/core/engine/commands/workflow/status.ts` (`status row` validates no per-type fields), `challenge.ts` (build-only), `context.ts` (`tryWriteDiffArtifact`) | NEW | Reason (a): no existing command noun serves all three review steps (build, plan, design) to print/write open findings + round-2 scope (reusing `context.ts` diff writer) + `unsettledHigh` or validate and append `finding-check` rows with replay and budget enforcement (design D22). |
| Register `finding-check` as engine-only status row and mark row | `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts`, `scripts/harvest/bkit-harvest.mjs` | `git grep -n "ENGINE_ROW_TYPES" .bkit/core/engine/`; `git grep -n "MARK_ROWS" .bkit/core/engine/ scripts/harvest/`; `docs/knowledge.jsonl` (`mark-rows-copies-must-stay-in-parity`) | `ENGINE_ROW_TYPES` (`ledgers/status.ts:522`), `status.ts:1114`, `MARK_ROWS` (`run-facts.ts:541`, `bkit-harvest.mjs:1452`) | EXTEND | Add `"finding-check"` to `ENGINE_ROW_TYPES` with refusal hint to `review check`, and to both `MARK_ROWS` copies so step timing and harvest parity stay aligned. |
| Floored build-challenge verdict in run facts | `.bkit/core/engine/commands/workflow/run-facts.ts` | `git grep -n 'lastOf("build-challenge")' .bkit/core/engine/` | `run-facts.ts:261-293` | EXTEND | Derive `challenge.verdict` via `reviewVerdict` (passing parsed plan tasks) instead of reading raw `ch.verdict`. |

### Architecture entries

#### [MODIFY] `.bkit/core/engine/commands/workflow/run-facts.ts` & `scripts/harvest/bkit-harvest.mjs`

- **Existence Check:** Both exist (`run-facts.ts:261,541`, `bkit-harvest.mjs:1452`).
- Add `"finding-check"` to both `MARK_ROWS` copies (`mark-rows-copies-must-stay-in-parity`).
- Update `run-facts.ts:261-293` so `challenge.verdict` uses `reviewVerdict` (passing parsed plan tasks) instead of raw `ch.verdict`.

Reuse Inventory rows left out: 0; Architecture entries left out: 1 — read them in docs/plans/202612/1237-shared-findings-engine-plan.md § Reuse Inventory and § Architecture & Component Changes.
