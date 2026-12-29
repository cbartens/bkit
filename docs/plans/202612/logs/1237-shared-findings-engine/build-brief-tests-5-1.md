# Brief: group 5 — Challenge round 1 findings (tests)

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
- Group 5: Challenge round 1 findings — this group
  - TASK 16: `renderOpenArtifact` buries `# partial diff coverage` below line 1 and `widenedDiffs` diffs against `HEAD` on fallback (emitting empty diffs for committed files) and injects unclamped `git diff` stdout into the artifact — open
  - TASK 17: `checkStaleEvidence` fails open when `finding-check.sha` is empty, drops `staleFiles` on `git diff` failure, and misses edits to Unicode paths under default Git `core.quotePath` — open
  - TASK 18: `challenge merge` runs `checkStaleEvidence` on superseded Round-1 checks and skips `currentRoundChecks`, letting an unresolved superseded SHA trigger a spurious second `validate` route into the Failure Path — open
  - TASK 19: Unvalidated `finding-check` `sha` injects `git diff` options (overwriting/truncating arbitrary files) and empty `sha` silently bypasses stale-evidence invalidation — open
  - TASK 20: `CHECK_HARM` routes harmful check execution without verifying owner approval (`by: "owner"`) and `itemProblem` allows option recommendations and `Accept` on `CHECK_HARM`/`UNSETTLED` pauses so default `ask: false` headless apply settles hard blockers without the owner — open
- Group 6: Challenge round 1 findings — next
  - TASK 21: `bkit review check --evidence-file` accepts empty/`.` and out-of-repo paths, bypassing `--result=rejected` evidence and staleness checks and leaking local paths, consumer directory names, or unscrubbed strings into committed `status.jsonl` — open
  - TASK 22: `resolveAcceptedFindings` scans full item prose across all decision pause types, letting an accepted item mentioning a sibling finding ID or a headless `Accept (assumed)` on `UNPROVEN` silently mark unrelated `CRITICAL`/`HIGH` findings `accepted` and bypass Step 15 `UNSETTLED` and the `reviewVerdict` floor — open
  - TASK 23: `bkit review check` silently validates against an earlier round's snapshot when the requested `--round` has no `step-done` row yet, writing an orphaned check row that consumes a future round's budget — open
  - TASK 24: `review.ts` `readStatusRows` calls raw `JSON.parse` without error handling or non-object validation, crashing with unhandled `SyntaxError` or `TypeError` instead of structured `EXIT_NO_STATUS` — open
  - TASK 25: `parseFindings` fails to strip backticks on `Prior` and `Confidence`, and `metaFields` misparses a meta line that puts `Confidence`, `Evidence`, or `Prior` before `Severity` — open
- Group 7: Challenge round 1 findings — later
  - TASK 26: `bkit review check` falls back to an earlier round's snapshot when `--round` has no `step-done` snapshot, bypassing `EXIT_CONFLICT` and per-round check budget enforcement to override confirmed findings — open
  - TASK 27: `bkit review open` builds an unescaped `RegExp` from `--workflow`/`status.jsonl` (enabling ReDoS, crash, or cross-workflow decision matching) and passes unvalidated `--fid`/`--step` into `--reset-log` file truncation and `rawDirFor` outbox paths — open

## The work

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** `renderOpenArtifact` buries `# partial diff coverage` below line 1 and `widenedDiffs` diffs against `HEAD` on fallback (emitting empty diffs for committed files) and injects unclamped `git diff` stdout into the artifact
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review.ts:143` · **Round:** 1
  - **DONE WHEN:** `renderOpenArtifact` places `# partial diff coverage: ...` on line 1 whenever `diffText` is truncated, and `widenedDiffs` diffs widened files against the resolved range (including `defaultRange` on fallback) with explicit clamping / `maxBuffer` handling rather than `git diff HEAD` or unbounded raw stdout
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved` fails on line 1 of the written artifact not starting with `# partial diff coverage:` when truncated and on widened committed files getting empty diff blocks under fallback

<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** `checkStaleEvidence` fails open when `finding-check.sha` is empty, drops `staleFiles` on `git diff` failure, and misses edits to Unicode paths under default Git `core.quotePath`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review-findings.ts:628` · **Round:** 1
  - **DONE WHEN:** `checkStaleEvidence` treats any check row with missing or empty `sha` as stale (emitting a `[bkit-review]` warning per `docs/observability.md` § `[bkit-review]` prefix), returns all checked rows' normalized `evidence.files` in `staleFiles` when `git diff` fails, and invokes `git -c core.quotepath=false diff --name-only <sha> --` (`docs/security.md` § Shell Injection) so Unicode file paths match reliably
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths` fails on `sha: ""` staying fresh, `diffFailed` returning empty `staleFiles`, and edits to a non-ASCII filename not marking its check stale

<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->

- [ ] **TASK 18:** `challenge merge` runs `checkStaleEvidence` on superseded Round-1 checks and skips `currentRoundChecks`, letting an unresolved superseded SHA trigger a spurious second `validate` route into the Failure Path
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/challenge.ts:878` · **Round:** 1
  - **DONE WHEN:** `challenge merge` excludes prior-round checks already superseded by a fresh current-round check (matching by both `id` and `key`) before calling `checkStaleEvidence`, checks current-round `rejected` checks for staleness consistently with `review open`, and avoids overcounting superseded files in `widened`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `challenge merge ignores superseded round-1 checks with unresolved sha when round 2 holds a fresh check` fails on `challenge merge --round=2` routing `validate` for an unaffected Round-1 finding because the superseded Round-1 check's SHA fails `git diff`

<!-- bkit:task 18 end -->

<!-- bkit:task 19 start -->

- [ ] **TASK 19:** Unvalidated `finding-check` `sha` injects `git diff` options (overwriting/truncating arbitrary files) and empty `sha` silently bypasses stale-evidence invalidation
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review-findings.ts:634` · **Round:** 1
  - **DONE WHEN:** `checkStaleEvidence` validates every `FindingCheckRow.sha` against a strict hex commit SHA pattern before invoking `git`, treats any missing, empty, or non-hex `sha` as a diff failure (marking checked findings stale with a `[bkit-review]` warning and `diffFailed: true` without invoking `git`), passes `--end-of-options` / `--` to `git diff`, and `commitResolves` in `review.ts` validates hex SHA input before invoking `git rev-parse` (satisfying `docs/security.md` § Shell Injection and § CI Auto-Route Trust)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `checkStaleEvidence rejects leading-dash and empty sha without writing files and marks checks stale` fails on a leading-dash `git diff` output-redirection flag in `sha` creating or truncating a target file with `diffFailed: false` and on an empty `sha` leaving checked findings unstale

<!-- bkit:task 19 end -->

<!-- bkit:task 20 start -->

- [ ] **TASK 20:** `CHECK_HARM` routes harmful check execution without verifying owner approval (`by: "owner"`) and `itemProblem` allows option recommendations and `Accept` on `CHECK_HARM`/`UNSETTLED` pauses so default `ask: false` headless apply settles hard blockers without the owner
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1583` · **Round:** 1
  - **DONE WHEN:** `itemProblem` in `open-decision.ts` reads `decisionHeader(text).Question` (rather than a file-wide regex) and refuses any `UNSETTLED` or `CHECK_HARM` item that carries a non-`none` `Recommended:` option or an `Accept` option, and `decisions route` in `decisions.ts` returns `route: "challenge"` for `CHECK_HARM` only when every item has `i.by === "owner"` (otherwise returning `route: "stop"`, matching `UNSETTLED` and `docs/security.md` § Authorization)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED` fails on `decisions check` accepting a recommended option or `Accept` on `CHECK_HARM`/`UNSETTLED` and on `decisions route` returning `route: "challenge"` for a `by: "headless"` `Run check` answer in a non-headless checkout

<!-- bkit:task 20 end -->

### Derived Test Matrix rows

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
| `bkit challenge merge` routes `validate` without changing the plan when a `possible` `HIGH` or `CRITICAL` finding has no check this round | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 4 |
| `bkit challenge merge` excludes `rejected` findings from the plan and builds `confirmed`, `open`, and unsettled findings | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 4 |
| `bkit challenge merge` keeps a second distinct finding on the same line when the first is accepted by id/key (attempt-scoped snapshot, active run only, legacy location fallback when no id is named) | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 4 |
| `bkit challenge merge` derives stable ids across resume, exposes task and overflow finding ids additively, and prints all new counts in JSON and stderr | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 4 |
| `bkit challenge merge` preserves severity pairs as two findings and settles both with one check row | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 4 |
| `roundTrend` `inGoalCount` filters accepted findings by finding `key` instead of bare location | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 4 |
| `bkit decisions route` grants a `build.challenge` allowance, raises the challenge limit, recomputes `challengeRound`/`challengeDone`, and routes to Step 11 on owner `Try again` for `UNSETTLED` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| `bkit decisions route` routes to stop on `UNSETTLED` `Stop` and grants nothing in a headless run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| `bkit decisions route` returns `CHECK_HARM` `Run check` and `Skip check` to Step 11 and routes `Stop` to stop | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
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
