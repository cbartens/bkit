# Brief: group 3 — Prompts, Build Workflow, Docs, Mirrors & Release Checks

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
- Group 3: Prompts, Build Workflow, Docs, Mirrors & Release Checks — this group
  - TASK 7: Author the shared finding-fields clause and local entries in `.bkit/instructions.md` and apply them to `bkit-build-challenge-1.md` and `bkit-build-challenge-2.md` — open
  - TASK 8: Update `bkit-build.md` (`Resume`, Decision Pause, Step 11 `validate`/`CHECK_HARM`/`review open`, Step 15 `UNSETTLED` stop), hand-edit `.bkit/instructions.md` `#### bkit-build`, refresh render snapshots, and add workflow-shape guards — open
  - TASK 9: Update docs and indexes, refresh capability graph on working tree, check word ceilings, build `dist/`, render mirrors via `upgrade`, and run scratch consumer dogfood check — open

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Author the shared finding-fields clause and local entries in `.bkit/instructions.md` and apply them to `bkit-build-challenge-1.md` and `bkit-build-challenge-2.md`
  - **READ:** `docs/security.md`: § Public repo content (security evidence names location only, no exploit payload)
  - **UPDATE:** `.bkit/instructions.md`: add shared finding-fields clause under `## Clauses` (`**Confidence:** {proven|likely|possible}` in brace-delimited pipe form so `workflow-shape.test.ts:3653-3690` `filledBlock` expands cleanly, `**Evidence:**`, `**Prior:**` on round 2, reviewers never write a status, security evidence names place only, backticked / tight-union tokens for `prompt-notation.test.ts`, no `#NN` refs for `shipped-docs-refs.test.ts`, no forbidden wording for `agent-wording.test.ts`) and hand-edit `## Local Instructions` (`#### bkit-build-challenge-1`, `#### bkit-build-challenge-2`)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-challenge-1.md`: include shared finding-fields clause and update `## Findings Log` template with `**Confidence:** {proven|likely|possible}`, `**Evidence:**`, and round-2 `**Prior:**` (keeping `**Goal:**` build-only)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-challenge-2.md`: include shared finding-fields clause and update `## Findings Log` template with `**Confidence:** {proven|likely|possible}`, `**Evidence:**`, and round-2 `**Prior:**` (keeping `**Goal:**` build-only)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `pnpm instructions:sync` reports clean sync for the new clause, and `.bkit/core/engine/tools/instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `prompt-notation.test.ts`, `shipped-docs-refs.test.ts`, and `agent-wording.test.ts` pass
  - **TEST FIRST:** n/a — agent-read prompt wording synced through `pnpm instructions:sync`, verified by existing `instructions.test.ts`, `instructions-coverage.test.ts`, and `instructions-sources.test.ts`

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Update `bkit-build.md` (`Resume`, Decision Pause, Step 11 `validate`/`CHECK_HARM`/`review open`, Step 15 `UNSETTLED` stop), hand-edit `.bkit/instructions.md` `#### bkit-build`, refresh render snapshots, and add workflow-shape guards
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

- [ ] **TASK 9:** Update docs and indexes, refresh capability graph on working tree, check word ceilings, build `dist/`, render mirrors via `upgrade`, and run scratch consumer dogfood check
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

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Extract pure leaf module `review-findings.ts` and add confidence, evidence, `Prior`, first-line parsing, deterministic stronger-confidence merge, severity pairs, ids, and snapshot shape — `.bkit/core/engine/commands/workflow/review-findings.ts`, `.bkit/core/engine/commands/workflow/challenge.ts`, `.bkit/core/engine/commands/workflow/steps.ts`, `.bkit/core/engine/commands/workflow/summary-findings.ts`, `.bkit/core/engine/commands/conventions.test.ts`
- TASK 6 (group 2, done): Wire `open-decision.ts`, `counters.ts`, `step-table.ts`, `status.ts`, `decisions.ts`, and `workflows.ts` for `UNSETTLED` `Try again` allowance grant, `CHECK_HARM` Step-11 return route, and post-grant resume — `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/counters.ts`, `.bkit/core/engine/commands/workflow/step-table.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/.bkit/cli.md`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

Reuse Inventory rows left out: 2; Architecture entries left out: 2 — read them in docs/plans/202612/1237-shared-findings-engine-plan.md § Reuse Inventory and § Architecture & Component Changes.
