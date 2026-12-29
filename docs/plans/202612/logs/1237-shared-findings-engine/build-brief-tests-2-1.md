# Brief: group 2 — Build Challenge Engine Integration — Finish, Merge, Summary, Verdict Floor & Pause Routing (tests)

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
- Group 2: Build Challenge Engine Integration — Finish, Merge, Summary, Verdict Floor & Pause Routing — this group
  - TASK 4: Wire `steps finish` (`build-challenge`) and `challenge merge` to shared findings, `validate` route, accept-by-key, finding-id outputs, and new merge counts — open
  - TASK 5: Wire `summary-findings.ts`, `summary.ts`, and `run-facts.ts` for summary lists, accept-by-key, and floored `reviewVerdict` — open
  - TASK 6: Wire `open-decision.ts`, `counters.ts`, `step-table.ts`, `status.ts`, `decisions.ts`, and `workflows.ts` for `UNSETTLED` `Try again` allowance grant, `CHECK_HARM` Step-11 return route, and post-grant resume — open
- Group 3: Prompts, Build Workflow, Docs, Mirrors & Release Checks — next
  - TASK 7: Author the shared finding-fields clause and local entries in `.bkit/instructions.md` and apply them to `bkit-build-challenge-1.md` and `bkit-build-challenge-2.md` — open
  - TASK 8: Update `bkit-build.md` (`Resume`, Decision Pause, Step 11 `validate`/`CHECK_HARM`/`review open`, Step 15 `UNSETTLED` stop), hand-edit `.bkit/instructions.md` `#### bkit-build`, refresh render snapshots, and add workflow-shape guards — open
  - TASK 9: Update docs and indexes, refresh capability graph on working tree, check word ceilings, build `dist/`, render mirrors via `upgrade`, and run scratch consumer dogfood check — open

## The work

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Wire `steps finish` (`build-challenge`) and `challenge merge` to shared findings, `validate` route, accept-by-key, finding-id outputs, and new merge counts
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

- [ ] **TASK 5:** Wire `summary-findings.ts`, `summary.ts`, and `run-facts.ts` for summary lists, accept-by-key, and floored `reviewVerdict`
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

- [ ] **TASK 6:** Wire `open-decision.ts`, `counters.ts`, `step-table.ts`, `status.ts`, `decisions.ts`, and `workflows.ts` for `UNSETTLED` `Try again` allowance grant, `CHECK_HARM` Step-11 return route, and post-grant resume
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

### Earlier tasks this group depends on

- TASK 3 (group 1, done): Add `bkit review` noun (`open` and `check` verbs), export `context.ts` diff writer and `scrubSecrets`, register `finding-check` in `ENGINE_ROW_TYPES` and both `MARK_ROWS` copies, and sync `.bkit/core/.bkit/cli.md` — `.bkit/core/engine/commands/workflow/review.ts`, `.bkit/core/engine/commands/workflow/context.ts`, `.bkit/core/engine/commands/registry.ts`, `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts`, `scripts/harvest/bkit-harvest.mjs`, `.bkit/core/.bkit/cli.md`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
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
