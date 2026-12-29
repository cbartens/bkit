# Brief: group 2 — Plan and design prompts, workflows, documentation, mirrors, ceilings and dogfood verification

Plan: Plan and Design Reviews on Shared Findings Implementation Plan

## Why and what

### Context

This plan covers **Suggested Plan P-2** (**WS-7**, **WS-8**, **WS-9**, **WS-11**) from `docs/plans/202612/883-validate-findings-make-design.md` for `#1238`.

- **Workstreams covered:** WS-7 (plan and design review engine integration), WS-8 (plan and design review and update prompts), WS-9 (plan and design workflows), WS-11 (plan and design docs, indexes, ceilings and release checks).
- **Workstream dependencies:** Prerequisite **P-1** (WS-1, WS-2, WS-3, WS-4, WS-5, WS-6, WS-10 — shared findings leaf module `review-findings.ts`, `bkit review open`/`check` verbs, `finding-check` status rows, build challenge integration) is already landed on `origin/dev` (`620a97b7f`, `#1237`).
- **Scope note:** Parent design sections belonging to P-1 are context only, not backlog for this plan. Per the 15 December 2026 issue comment, verification also checks that a quieter second review is justified by confirming a real omission is covered while an intentional exclusion is preserved, with zero dropped valid findings or unnecessary scope expansions.

**Related Issues:**

- #883 — Validate findings and make review converge (open) — https://github.com/cbartens/bkit/issues/883
- #1156 — Update step: engine judges whether each review finding was applied (open) — https://github.com/cbartens/bkit/issues/1156
- #785 — Review findings: add a confidence level next to severity (open) — https://github.com/cbartens/bkit/issues/785
- #1177 — Build challenge: judge each finding against the plan's goal (closed) — https://github.com/cbartens/bkit/issues/1177
- #1196 — Friction report: 26 entries from bkit 6.3.0 (open) — https://github.com/cbartens/bkit/issues/1196
- #1164 — Feature: one-time owner passes for confirm-only actions in workflows (open) — https://github.com/cbartens/bkit/issues/1164
- #1094 — Manage: v6.4 milestone (open) — https://github.com/cbartens/bkit/issues/1094
- #1092 — Manage: Future Releases milestone (open) — https://github.com/cbartens/bkit/issues/1092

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

All items below are declared out of scope by the parent design (`docs/plans/202612/883-validate-findings-make-design.md` § Out of Scope) or covered by prerequisite P-1 (`#1237`), with existing deferral rows in `docs/deferrals.jsonl`.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Checking that `bkit-plan-update` and `bkit-design-update` applied every finding id | `Exempt`: this plan defines `P`/`D` finding ids and skips `rejected` items; judging whether updates applied the rest is a separate issue (D9). | `#1156` (existing deferral `883-oos-update-steps-applied-check`) |
| Audit, build verify, and ship deferred sweep reports | `Exempt`: parent design Q8 restricts the shared finding format to build challenge, plan review (with scope check), and design review. | Future phase (existing deferral `883-oos-shared-finding-format-audit-verify-sweep`) |
| Checking `OPTIONAL` (plan/design) or `MEDIUM`/`LOW` (build) findings before apply/build | `Exempt`: parent design Q2/Q9 and D5 restrict orchestrator checks to `possible` `CRITICAL` items in plan and design reviews. | Future phase (existing deferral `883-oos-validate-medium-findings`) |
| Measured comparative trial of review quality before vs after, and review health stats | `Exempt`: owner dropped the comparative trial (Q5, `883-decide-review-practices-without-comparative-trial`). | `#43` / future phase (existing deferrals `883-oos-measure-check-quality`, `883-oos-review-health-stats`) |
| SARIF writer, seeding `bkit:test:file`, and merging duplicate location matchers | `Exempt`: reports stay Markdown with in-repo readers; existing advisories and P-1 matchers suffice. | Future phase (existing deferrals `883-oos-sarif-writer`, `883-oos-seed-test-file-script`, `883-oos-merge-location-matchers`) |
| Plan review round limit above 2 or design review second round | `Exempt`: parent design keeps plan review bounded at 2 rounds (`plan-review-fail-gets-one-bounded-re-review`) and design review at 1 round (D12). | Parent design § Out of Scope |

### Sensitive-file changes

**Sensitive-file changes:** None — no CI workflow, hook, guard, permission file, secret config, or `scripts/gate/bkit-text-ceiling.json` is edited by agents (any word-ceiling raise required by the new prompt/workflow wording is run by the owner at a terminal per D24).

## Where it fits

- Group 1: Shared section-item findings engine, steps finish, review open and verdict floor — done
  - TASK 1: Add plan and design section-item parsing, merging, `OPTIONAL` snapshot support, caller widening, and section verdict flooring to `review-findings.ts` and `challenge.ts` — done
  - TASK 2: Wire `bkit steps finish` for `plan-review` and `design-review` to validate item shape, type `Step.reviewFindings`, write snapshots, and sync `cli.md` — done
  - TASK 3: Extend `bkit review open` and `bkit review check` for plan/design snapshots, rejected/unsettled rendering, no code diff outside `build-challenge`, and `cli.md` sync — done
  - TASK 4: Wire the `reviewVerdict` floor into all `plan-review` and `design-review` verdict readers (`summary-findings.ts`, `summary.ts`, `status.ts`) — done
- Group 2: Plan and design prompts, workflows, documentation, mirrors, ceilings and dogfood verification — this group
  - TASK 5: Update plan and design review and update prompts through `.bkit/instructions.md` § Clauses and sync (WS-8) — open
  - TASK 6: Update `bkit-plan.md` and `bkit-design.md` for `possible` `CRITICAL` checks, Spike check recording, resume-safe validation, and round-2 open-list carry-over (WS-9) — open
  - TASK 7: Update docs, indexes, mirrors, `dist/` build, capability graph, word-ceiling check, and dogfood verification (WS-11) — open

## The work

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Update plan and design review and update prompts through `.bkit/instructions.md` § Clauses and sync (WS-8)
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Prompts Only, § Before You Save (MANDATORY: keep wording maximally dense, plain complete sentences with zero filler, zero `;` chaining, zero conditions inside `()`, route wording shared by 2+ shipped files through `.bkit/instructions.md` § Clauses, and never name any consumer repo)
  - **READ:** `docs/security.md`: § Public repo content (security evidence names the place, never an exploit payload, D18)
  - **READ:** `docs/testing.md`: § Authoring rule test coverage (`instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `prompt-notation.test.ts`, `verdict-vocabulary.test.ts`)
  - **UPDATE:** `.bkit/instructions.md`: add/extend shared clauses in § Clauses for finding `Confidence`/`Evidence`/`Location`/`Prior` (no status written; security evidence names the place, never an exploit payload), plan/design list-item shape (one top-level `-` item per finding under `## CRITICAL`/`## OPTIONAL`, bold lead plus next sentence, indented sub-lines, no `###` headings), and update-prompt `bkit review open` handling (skip `rejected` items and record their reasons; list unsettled `CRITICAL` items for owner review); hand-update `## Local Instructions` for any new standing lines (`instructions-store-clause-text-and-local-entries-need-hand-edits`); run `pnpm instructions:show`, `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, then `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-review-1.md`: apply the shared finding-fields and list-item-shape clauses (including `**Prior:**` on round 2 only), add a concise list-item example in `**Output format:**` preserving `None` (`allowNone: true`), no `## ` or `### ` headings inside examples, bare verdict tokens, backticked closed-vocabulary tokens inside `[...]`, and keep `Failures` count rule unchanged
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-review-2.md`: apply the shared finding-fields and list-item-shape clauses (including `**Prior:**` on round 2 only), add a concise list-item example in `**Output format:**` preserving `None` (`allowNone: true`), no `## ` or `### ` headings inside examples, bare verdict tokens, backticked closed-vocabulary tokens inside `[...]`, and keep `Failures` count rule unchanged
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-scope-check.md`: apply the shared finding-fields and list-item-shape clauses (including `**Prior:**` on round 2 only), add a concise list-item example in `**Output format:**` preserving `None` (`allowNone: true`), no `## ` or `### ` headings inside examples, bare verdict tokens, backticked closed-vocabulary tokens inside `[...]`, and keep `Failures` count rule unchanged
  - **UPDATE:** `.bkit/core/prompts/bkit-design-review-1.md`: apply the shared finding-fields and list-item-shape clauses (omitting `Prior`), add a concise list-item example in `**Output format:**` preserving `None` (`allowNone: true`), no `## ` or `### ` headings inside examples, bare verdict tokens, backticked closed-vocabulary tokens inside `[...]`, and keep `PASS` = no `CRITICAL` rule in prompt only with no `Failures` count rule (`958-design-review-1-pass-rule-stays-in-prompt`)
  - **UPDATE:** `.bkit/core/prompts/bkit-design-review-2.md`: apply the shared finding-fields and list-item-shape clauses (omitting `Prior`), add a concise list-item example in `**Output format:**` preserving `None` (`allowNone: true`), no `## ` or `### ` headings inside examples, bare verdict tokens, backticked closed-vocabulary tokens inside `[...]`, and add no `Failures` count rule
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: apply the shared update clause to read the `bkit review open` artifact when supplied, skip each `rejected` finding while recording its reason in the updated plan without expanding scope or removing intentional exclusions, apply open/confirmed/unsettled items, list unsettled `CRITICAL` items under `Open Questions & Assumptions` for Gate 1, and update Step 7 and Step 18 so `rejected` `CRITICAL` items skipped with their rejection reason logged count as handled (never triggering `Verdict: FAIL`)
  - **UPDATE:** `.bkit/core/prompts/bkit-design-update.md`: apply the shared update clause to read the `bkit review open` artifact when supplied, skip each `rejected` finding while recording its reason in the updated design, apply open/confirmed/unsettled items, list unsettled `CRITICAL` items under `Risks & Open Questions` for owner sign-off, and update Step 5 and Step 12 so `rejected` `CRITICAL` items skipped with their rejection reason logged count as handled (never triggering `Verdict: FAIL`)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add prompt-contract unit tests for the five review prompts and two update prompts
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** all seven prompts follow `.bkit/core/.bkit/authoring.md` (zero filler, zero `;` chaining, zero conditions inside `()`, shared wording synced from `.bkit/instructions.md` § Clauses, `## Local Instructions` updated, zero consumer names), and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions-sources.test.ts .bkit/core/engine/audits/workflows/prompt-notation.test.ts .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan and design review prompts declare shared confidence, evidence, and list-item shape without adding Failures to design review` fails on the five review prompts lacking the shared confidence/evidence/list-item fields, `None` example preservation, or `Prior` on plan review
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan and design update prompts read the open-findings artifact, skip rejected items with reasons without Verdict FAIL, and surface unsettled CRITICAL items` fails on `bkit-plan-update.md` or `bkit-design-update.md` lacking rejected-item skipping with reason, `Verdict: FAIL` exemption for logged `rejected` `CRITICAL` items, or unsettled `CRITICAL` surfacing

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Update `bkit-plan.md` and `bkit-design.md` for `possible` `CRITICAL` checks, Spike check recording, resume-safe validation, and round-2 open-list carry-over (WS-9)
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Workflows Only, § Before You Save (MANDATORY: keep wording maximally dense, plain complete sentences with zero filler, zero `;` chaining, zero conditions inside `()`, route wording shared by 2+ shipped files through `.bkit/instructions.md` § Clauses, and never name any consumer repo)
  - **READ:** `.bkit/core/workflows/bkit-build.md`: Step 11 `review open` and `review check` wording for cross-workflow alignment
  - **READ:** `docs/security.md`: § Input validation and harmful-check pause boundary
  - **READ:** `docs/testing.md`: § Authoring rule test coverage (`status-holes.test.ts`, `block-locality-audit.test.ts`, `slash-arg-expansion.test.ts`, `owner-wait-rows.test.ts`, `ask-point-authority.test.ts`, `question-option-format.test.ts`, `trackers.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`)
  - **READ:** `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: verify `bkit-plan.md` and `bkit-design.md` harmful-check `owner-pause`/`owner-answer` waits satisfy existing wait checks (`"bkit-plan.md"` is already in the expected workflow list)
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: in Step 2, drop `>/dev/null` on `runtime assert` and hold `runtimeHeadless` as `RUNTIME_HEADLESS` (so it is bound on fresh start and every resume); in Step 5, on `REVIEW_ROUND` = 2 write `plan-review-open.md` via `bkit review open --step=plan-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-review-open.md"` before launching reviewers and add `plan-review-open.md` to all three reviewers' `Read:` lists (re-reading the whole updated plan, D12), and after `steps finish` route `FAIL` with `Redesign = true` or `REVIEW_ROUND = 2` directly to **Failure Path** without checks (D32); in Step 6 (after counting `APPLY_ROUND` and before invoking `@bkit-plan-update`, making resume after `plan-review` idempotent and refreshing `plan-review-open.md` for both apply rounds), run `bkit review open --step=plan-review --round={APPLY_ROUND} --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-review-open.md"`, check each `needsValidation` item up to budget (reproduce via `bkit:test:file` else a timed read-only command, write no files; without `bkit:test:file`, use a read-only command and leave test-only claims `unsettled`; on a held test lock exit 81, timeout, or command refusal, record `unsettled` with cause and do not retry per D31; if a check risks harm and `RUNTIME_HEADLESS` = false, ask with `A) {option} — {effect}` per line, `Recommended:`, `Default if unanswered:`, exact `LETTER_REPLY_CLAUSE`, `--field=reason=decision`, and `record the wait ... → end turn → wait for the answer` with `owner-pause`/`owner-answer`, else headless record `unsettled`; record via `bkit review check --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND}`), then when any check ran refresh `plan-review-open.md` via an explicit branched `"{BKIT}" review open` command (`status-holes` compatibility), and pass `plan-review-open.md` in `@bkit-plan-update`'s `Read:` list for both apply rounds; keep Step 5's single `steps finish`, step numbers `[2..8]`, `status resume`, and Step 7 `status route` intact
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: in Step 2, drop `>/dev/null` on `runtime assert` and hold `runtimeHeadless` as `RUNTIME_HEADLESS` (so it is bound on fresh start and every resume, not only Step 3); keep Step 7 (`steps finish --step=design-spike`) committing `design-spike.md` as the step boundary so `design-spike.md` is at `HEAD` before spike checks are recorded; in Step 8 (Apply Review, before `@bkit-design-update`, making resume after `design-spike` idempotent and keeping `checkStaleEvidence` clean), run `bkit review open --step=design-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md"`, when `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists record each spike-settled `needsValidation` item via `bkit review check --step=design-review --round=1 --attempt=1 ... --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md"` first (D33), then check remaining `needsValidation` items up to budget (same stack-agnostic read-only / `bkit:test:file`, D31 non-retry/fallback, and `RUNTIME_HEADLESS` / `--field=reason=decision` / `question-option-format` harmful-check rules, recording via `bkit review check --step=design-review --round=1 --attempt=1`), when any check ran refresh `design-review-open.md` via an explicit branched `"{BKIT}" review open` command, and pass `design-review-open.md` in `@bkit-design-update`'s `Read:` list; preserve `status resume` across Steps 6–8
  - **UPDATE:** `.bkit/instructions.md`: register any shared workflow clause added across `bkit-plan.md` and `bkit-design.md` in § Clauses, hand-update `## Local Instructions`, and run `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: classify the `bkit-plan.md` Step 6 and `bkit-design.md` Step 8 harmful-check `owner-pause` (`reason=decision`) as Group 4 (`owner`) in § Managed-run ask-point authority
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: align Group 4 count, workflow pause coverage, and negative-control fixtures (which previously used `bkit-plan.md` with `reason=decision` as an unclassified example) with the new plan/design harmful-check `owner-pause` rows
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: regenerate after reviewing rendered diff via `pnpm exec vitest run .bkit/core/engine/render/trackers.test.ts -u`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: regenerate after reviewing rendered diff via `pnpm exec vitest run .bkit/core/engine/render/trackers.test.ts -u`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add workflow-shape, resume-trace, and 5-host render parity unit tests for `bkit-plan.md` and `bkit-design.md`
  - **DEPENDS ON:** 2, 3, 4, 5
  - **DONE WHEN:** `bkit-plan.md` and `bkit-design.md` follow `.bkit/core/.bkit/authoring.md` (zero filler, zero `;` chaining, zero conditions inside `()`, shared wording synced through `.bkit/instructions.md` § Clauses, `## Local Instructions` updated, zero consumer names), pass `status-holes`, `block-locality-audit`, `slash-arg-expansion`, `owner-wait-rows`, `question-option-format`, `trackers`, and `instructions` checks, and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/question-option-format.test.ts .bkit/core/engine/render/trackers.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions-sources.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan.md binds RUNTIME_HEADLESS in Step 2, carries round-1 open findings into round 2, bypasses checks on round-2 FAIL, and runs resume-safe validation in Step 6` fails on `bkit-plan.md` missing Step 2 `RUNTIME_HEADLESS`, round-2 `plan-review-open.md` wiring, round-2 `FAIL` bypass, or Step 6 `review open`/`review check` and D31/harmful-check rules
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings` fails on `bkit-design.md` missing Step 2 `RUNTIME_HEADLESS` or Step 8 spike `review check` (after `design-spike` commits) and remaining `review open`/`review check` wiring
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts` fails on any of the five host transforms dropping `review open`, `review check`, or the open-findings artifact paths

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Update docs, indexes, mirrors, `dist/` build, capability graph, word-ceiling check, and dogfood verification (WS-11)
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Docs, § Before You Save (MANDATORY: keep wording maximally dense, plain complete sentences with zero filler, zero `;` chaining, zero conditions inside `()`, and never name any consumer repo)
  - **READ:** `docs/architecture.md`: verify build output (`dist/`) and install mirror boundaries
  - **READ:** `docs/technology.md`: verify `dist/` build and conventions
  - **READ:** `docs/security.md`: verify word-ceiling owner boundary (D24)
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: current prompt and workflow ceilings (read-only; NEVER edit as an agent)
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: document `reviewFindings` and `round` on `plan-review` and `design-review` `step-done` rows (same snapshot entry shape, `CRITICAL|OPTIONAL` severity, optional `location`, no derived status, legacy-row compatibility)
  - **UPDATE:** `docs/data-schema.md`: document `reviewFindings` and `round` on `plan-review` and `design-review` `step-done` rows in § Checkout records
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update `/bkit-design` Steps 2, 6–8, `/bkit-plan` Steps 2, 5–6, and § Consumer rollback path for all three review steps
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: update catalog rows for `bkit-plan-review-1`, `bkit-plan-review-2`, `bkit-plan-scope-check`, `bkit-design-review-1`, `bkit-design-review-2`, `bkit-plan-update`, and `bkit-design-update` (`Index updates`)
  - **UPDATE:** `docs/deployments.md`: extend § Consumer rollback path item 5 to cover build challenge, plan review, and design review together (older versions ignore `finding-check` rows and extra `challengeFindings`/`reviewFindings` snapshot keys)
  - **UPDATE:** `docs/testing.md`: update § Key test files rows for the new plan and design review unit and integration coverage
  - **UPDATE:** `docs/capabilities.md`: refresh from the unstaged worktree via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (never `pnpm bkit:graph:refresh`, which reads the staged index per `bkit-generate-graph-refresh-reads-index-not-worktree`)
  - **DEPENDS ON:** 4, 5, 6
  - **DONE WHEN:** all docs and indexes match the code and follow `.bkit/core/.bkit/authoring.md` with zero consumer names; `pnpm instructions:sync`, `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, and `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` succeed leaving `bkit check` and `pnpm bkit:check:dist` green; `pnpm bkit:test:file .bkit/core/engine/tools/cli-doc.test.ts .bkit/core/engine/tools/instructions-sources.test.ts .bkit/core/engine/audits/workflows/catalog-parity.test.ts .bkit/core/engine/audits/workflows/ask-point-authority.test.ts` passes; `pnpm bkit:text:ceiling check` passes (or if it fails on the new prompt/workflow wording, stop and report the exact measured overrun per folder for the owner to run `pnpm bkit:text:ceiling update --reason "<why>"` per D24); and a fresh scratch consumer dogfood run (`node dist/cli.js install --all` + `node dist/cli.js check`) succeeds with the expected on-disk footprint (`Verify before complete`)
  - **TEST FIRST:** n/a — documentation, index updates, mirror/dist regeneration, ceiling check, and dogfood verification; behaviour tests are covered in Tasks 1–6

<!-- bkit:task 7 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Add plan and design section-item parsing, merging, `OPTIONAL` snapshot support, caller widening, and section verdict flooring to `review-findings.ts` and `challenge.ts` — `.bkit/core/engine/commands/workflow/review-findings.ts`, `.bkit/core/engine/commands/workflow/challenge.ts`, `.bkit/core/engine/commands/workflow/review-findings.test.ts`
- TASK 2 (group 1, done): Wire `bkit steps finish` for `plan-review` and `design-review` to validate item shape, type `Step.reviewFindings`, write snapshots, and sync `cli.md` — `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/steps.ts`, `.bkit/core/.bkit/cli.md`, `.bkit/core/engine/commands/workflow/steps.test.ts`
- TASK 3 (group 1, done): Extend `bkit review open` and `bkit review check` for plan/design snapshots, rejected/unsettled rendering, no code diff outside `build-challenge`, and `cli.md` sync — `.bkit/core/engine/commands/workflow/review.ts`, `.bkit/core/.bkit/cli.md`, `.bkit/core/engine/commands/workflow/review.test.ts`, `.bkit/core/engine/commands/workflow/review.integration.test.ts`
- TASK 4 (group 1, done): Wire the `reviewVerdict` floor into all `plan-review` and `design-review` verdict readers (`summary-findings.ts`, `summary.ts`, `status.ts`) — `.bkit/core/engine/commands/workflow/summary-findings.ts`, `.bkit/core/engine/commands/workflow/summary.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/summary.test.ts`, `.bkit/core/engine/commands/workflow/status.test.ts`

Reuse Inventory rows left out: 3; Architecture entries left out: 7 — read them in docs/plans/202612/1238-plan-design-reviews-plan.md § Reuse Inventory and § Architecture & Component Changes.
