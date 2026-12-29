# Brief: group 11 — Challenge round 2 findings (tests)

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
- Group 8: Holistic Verification Fixes — done
  - TASK 28: Refresh `docs/capabilities.md` on the working tree so `pnpm bkit:graph:check` passes after Task 27 — done
  - TASK 29: Do not invalidate a prior-round `rejected` check as stale in `review.ts` once `targetRound` has a recorded `step-done` snapshot that did not re-raise the finding — done
  - TASK 30: Fold active-run `build-challenge` snapshots across rounds in `run-facts.ts` `buildBlock` so `build.challenge.verdict` matches `review.ts` and `summary.ts` — done
- Group 9: Challenge round 2 findings — done
  - TASK 31: `challengeResolution` and `challengeRowVerdict` filter `finding-check` rows to `c.round <= row.round`, causing `buildSummary` to return `Verdict: FAIL` (sending a settled build to the Failure Path) and emit contradictory/duplicate entries when Round 2 settles a Round-1 finding — done
  - TASK 32: Re-running `bkit decisions route` on an owner-approved `UNSETTLED` pause after `allowance-granted` was written (e.g. on resume before `steps finish`) flips `route` from `"challenge"` to `"stop"` with `step: null` — done
  - TASK 33: `foldedStepSnapshot` and `run-facts.ts` `buildBlock` fold every attempt of a round instead of only the latest attempt per round, trapping Step 15 in a false `UNSETTLED` pause and flooring `build.challenge.verdict` with discarded findings or `challengeFindings: null` from retried attempts — done
  - TASK 34: `steps finish` includes same-round attempts in `priorIds`, `challenge merge` drops legacy roundless Round-1 rows from `priorIds`, and `assignFindingIds` reuses occupied sequential slots, producing duplicate snapshot IDs and `EXIT_NO_FINDING` failures in `bkit review check` — done
  - TASK 35: `mergeFindings` lets an unmarked finding (`confidenceMarked: false`, defaulting to `likely`) override an explicit `possible` confidence from the sibling reviewer and marks `confidenceMarked: true`, silently bypassing `route: "validate"` for `CRITICAL`/`HIGH` findings — done
- Group 10: Challenge round 2 findings — done
  - TASK 36: `bkit review check` refuses with `EXIT_CONFLICT` or replays the stale SHA when re-checking a current-round `rejected` finding that `challenge merge` invalidated as stale, deadlocking validation into Step 11's second-`validate` Failure Path — done
  - TASK 37: `continuedByOwner` matches `Question: UNSETTLED` anywhere in non-`UNSETTLED` decision file bodies and `decisions route` omits `i.by === "owner"` on `UNSETTLED`, letting quoted prose or non-owner answers grant `build.challenge` allowances and bypass owner approval — done
  - TASK 38: `normalizeEvidenceFile` anchors containment to `mainCheckoutRoot` (`repoRoot`), prefers `cwd`-relative output, and misses single-letter drive paths, breaking stale-evidence invalidation in linked worktrees and subdirectories and allowing worktree escapes and local Windows paths into `status.jsonl` — done
  - TASK 39: `resolveAcceptedFindings` ignores `item.rejected === true`, treating owner-rejected assumed accepts from `/bkit-ship` as accepted findings that drop security findings from `challenge merge`, hide them from `review open` / Step 15 `UNSETTLED`, and bypass the `reviewVerdict` floor — done
  - TASK 40: `normalizeEvidenceFile` returns `cwd`-relative paths instead of repo-relative paths when invoked from a repo subdirectory, causing `checkStaleEvidence` to miss edits to `evidence.files` — done
- Group 11: Challenge round 2 findings — this group
  - TASK 41: `bkit review open --round=2 --artifact=...` diffs widened stale-evidence files with commit range `${baseSha}..HEAD`, producing empty diffs for uncommitted working-tree edits and `diffFailed`-widened files untouched since `baseSha` — open
  - TASK 42: `continuedByOwner` matches `Question: UNSETTLED` with a file-wide regex instead of `decisionHeader(text).Question` and assumes contiguous `1..total` question numbering, letting prose in a later decision file shadow or spoof `build.challenge` allowance approval — open
  - TASK 43: `bkit review open --reset-log` truncates the clamp log file before validating `status.jsonl`, `workflow`, or round-2 diff resolution, destroying existing log state when the command exits non-zero — open
  - TASK 44: `run-facts.ts` `buildBlock` omits owner-accepted challenge findings when calling `deriveFindingStatuses`, falsely flooring telemetry `build.challenge.verdict` to `FAIL`/`CONCERNS` after an owner `Accept` — open

## The work

<!-- bkit:task 41 start -->

- [ ] **TASK 41:** `bkit review open --round=2 --artifact=...` diffs widened stale-evidence files with commit range `${baseSha}..HEAD`, producing empty diffs for uncommitted working-tree edits and `diffFailed`-widened files untouched since `baseSha`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review.ts:598` · **Round:** 2
  - **DONE WHEN:** `readWidenedDiff` diffs widened files against the working tree from `baseSha` (and falls back to `defaultRange` when `baseSha` shows no changes for a `diffFailed`-widened file) while preserving `DIFF_GUARD` line clamping and `PARTIAL_MARK` handling
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact` fails on an uncommitted edit to a checked `evidence.files` path appearing in `widened` with no diff block in the written artifact

<!-- bkit:task 41 end -->

<!-- bkit:task 42 start -->

- [ ] **TASK 42:** `continuedByOwner` matches `Question: UNSETTLED` with a file-wide regex instead of `decisionHeader(text).Question` and assumes contiguous `1..total` question numbering, letting prose in a later decision file shadow or spoof `build.challenge` allowance approval
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:363` · **Round:** 2
  - **DONE WHEN:** `continuedByOwner` reads `decisionHeader(text).Question?.trim() === "UNSETTLED"` to identify `UNSETTLED` pauses and checks every parsed question number from `parseDecisionItems(pauseText)` against `latestByQ` (`docs/security.md` § Authorization)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `continuedByOwner reads decisionHeader Question for UNSETTLED and ignores Question UNSETTLED prose in other pauses` fails on a later `CHALLENGE` pause quoting `Question: UNSETTLED` in its body shadowing an owner-approved `UNSETTLED` pause

<!-- bkit:task 42 end -->

<!-- bkit:task 43 start -->

- [ ] **TASK 43:** `bkit review open --reset-log` truncates the clamp log file before validating `status.jsonl`, `workflow`, or round-2 diff resolution, destroying existing log state when the command exits non-zero
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review.ts:424` · **Round:** 2
  - **DONE WHEN:** `bkit review open --reset-log` validates `status.jsonl`, `workflow`, and (for `--artifact` round 2+) diff resolution before truncating or writing the clamp log (`docs/observability.md` § Bookkeeping effects and receipts)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails` fails on `--reset-log` truncating the clamp log to empty before exiting `EXIT_NO_STATUS`

<!-- bkit:task 43 end -->

<!-- bkit:task 44 start -->

- [ ] **TASK 44:** `run-facts.ts` `buildBlock` omits owner-accepted challenge findings when calling `deriveFindingStatuses`, falsely flooring telemetry `build.challenge.verdict` to `FAIL`/`CONCERNS` after an owner `Accept`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:335` · **Round:** 2
  - **DONE WHEN:** `buildBlock` accepts resolved `acceptedKeys`/`acceptedLocations` (or resolves active-run `CHALLENGE` decision accepts without introducing an import cycle with `challenge.ts`, e.g. sharing `resolveAcceptedFindings` via `open-decision.ts`) and passes them to `deriveFindingStatuses`, and `workflows.ts:1655` supplies the active run's decision directory (`docs/architecture.md` § Package boundaries, `docs/data-schema.md` § Checkout records)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `buildBlock respects owner-accepted challenge findings when computing floored build.challenge.verdict` fails on an owner-accepted unsettled `CRITICAL` finding still flooring `build.challenge.verdict` to `FAIL`

<!-- bkit:task 44 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit review check` validates flags, scrubs/caps `why` and `evidence.run`, replays identical retry with `replayed: true`, and refuses conflicting result, missing evidence, or spent budget | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 3 |
| `bkit review open` emits open findings with status basis and `unsettledHigh` entries with plan task numbers and check history | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 3 |
| `run-facts.ts` build challenge verdict reads floored `reviewVerdict` instead of raw header `PASS` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |
| `run-facts.test.ts` `build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS` fixture includes required `Step` fields (`status`, `parentSha`, `artifacts`) so `tsc -p tsconfig.test.json` passes | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 10 |
| review open retains round-1 unsettled HIGH finding in unsettledHigh when round 2 finishes PASS with no findings | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 11 |
| review open keeps confirmed finding settled and preserves unsettled check history after fix commits modify evidence files | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 12 |
| review open fails non-zero when round-2 base commit and fallback whole-run diff both fail to resolve | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 15 |
| review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 16 |
| review check refuses empty dot and out-of-repo evidence-file paths | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 21 |
| review check refuses a round that has no step-done snapshot instead of falling back to an earlier round | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 23 |
| review open exits EXIT_NO_STATUS with structured error on malformed or null status.jsonl lines | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 24 |
| review check refuses a round that has no step-done snapshot instead of falling back to round 1 | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 26 |
| review open rejects traversal fid and step and invalid or regex-meta workflow values | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 27 |
| review open does not mark a round-1 rejected finding stale after round 2 finishes PASS without re-raising it | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 29 |
| build challenge verdict in run-facts folds unsettled round-1 HIGH finding when round 2 finishes PASS with empty findings | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 30 |
| review open uses only the latest step-done attempt per round so dropped findings from a reformat retry do not stay in unsettledHigh | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 33 |
| buildBlock uses only the latest step-done attempt per round so a superseded null snapshot does not floor build challenge verdict | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 33 |
| review check supersedes a stale same-round rejected check instead of throwing EXIT_CONFLICT or replaying the stale sha | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 36 |
| continuedByOwner ignores non-UNSETTLED pauses whose body quotes Question: UNSETTLED | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 37 |
| review check enforces active worktree containment and rejects drive-letter evidence-file paths | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 38 |
| review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 41 |
| continuedByOwner reads decisionHeader Question for UNSETTLED and ignores Question UNSETTLED prose in other pauses | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 42 |
| review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 43 |
| buildBlock respects owner-accepted challenge findings when computing floored build.challenge.verdict | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 44 |
