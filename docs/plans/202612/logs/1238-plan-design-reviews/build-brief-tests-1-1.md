# Brief: group 1 — Shared section-item findings engine, steps finish, review open and verdict floor (tests)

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

- Group 1: Shared section-item findings engine, steps finish, review open and verdict floor — this group
  - TASK 1: Add plan and design section-item parsing, merging, `OPTIONAL` snapshot support, caller widening, and section verdict flooring to `review-findings.ts` and `challenge.ts` — open
  - TASK 2: Wire `bkit steps finish` for `plan-review` and `design-review` to validate item shape, type `Step.reviewFindings`, write snapshots, and sync `cli.md` — open
  - TASK 3: Extend `bkit review open` and `bkit review check` for plan/design snapshots, rejected/unsettled rendering, no code diff outside `build-challenge`, and `cli.md` sync — open
  - TASK 4: Wire the `reviewVerdict` floor into all `plan-review` and `design-review` verdict readers (`summary-findings.ts`, `summary.ts`, `status.ts`) — open
- Group 2: Plan and design prompts, workflows, documentation, mirrors, ceilings and dogfood verification — next
  - TASK 5: Update plan and design review and update prompts through `.bkit/instructions.md` § Clauses and sync (WS-8) — open
  - TASK 6: Update `bkit-plan.md` and `bkit-design.md` for `possible` `CRITICAL` checks, Spike check recording, resume-safe validation, and round-2 open-list carry-over (WS-9) — open
  - TASK 7: Update docs, indexes, mirrors, `dist/` build, capability graph, word-ceiling check, and dogfood verification (WS-11) — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add plan and design section-item parsing, merging, `OPTIONAL` snapshot support, caller widening, and section verdict flooring to `review-findings.ts` and `challenge.ts`
  - **READ:** `docs/architecture.md`: leaf-module boundary for `review-findings.ts`
  - **READ:** `docs/testing.md`: unit tier rules and naming conventions
  - **READ:** `docs/security.md`: input validation and public-repo content rules
  - **UPDATE:** `SnapshotFinding` in `.bkit/core/engine/commands/workflow/review-findings.ts`: widen `severity` to `ReviewSeverity` (`Severity | "OPTIONAL"`) and make `goal` optional while allowing empty `location` for plan and design reviews
  - **UPDATE:** `snapshotFindings` in `.bkit/core/engine/commands/workflow/review-findings.ts`: accept `"OPTIONAL"` severity and omitted `location` (defaulting `location` to `""`, leaving `goal` undefined when omitted for section reviews, preserving legacy build-challenge reads)
  - **UPDATE:** `assignFindingIds` in `.bkit/core/engine/commands/workflow/review-findings.ts`: widen type parameter to accept `severity: ReviewSeverity` and optional `location?: string` (defaulting `f.location ?? ""`) so `SectionFinding[]` compiles cleanly
  - **UPDATE:** `findingGoal` in `.bkit/core/engine/commands/workflow/review-findings.ts`: guard or widen handling for `ReviewSeverity` (`"OPTIONAL"` has no build-challenge goal)
  - **UPDATE:** `stripTitleFields` in `.bkit/core/engine/commands/workflow/review-findings.ts`: support stripping inline `**Location:**` beside `**Confidence:**`, `**Evidence:**`, and `**Prior:**` for section items before title extraction (D35)
  - **UPDATE:** `deriveFindingStatuses` in `.bkit/core/engine/commands/workflow/review-findings.ts`: sort budget candidates with `REVIEW_SEVERITY_ORDER` while keeping `needs-validation` limited to `possible` `CRITICAL`/`HIGH` (`OPTIONAL` stays `open`)
  - **UPDATE:** `reviewVerdict` in `.bkit/core/engine/commands/workflow/review-findings.ts`: add optional `criticalFloor?: "FAIL" | "CONCERNS"` (default `"FAIL"`) in `ReviewVerdictOptions` so build challenge stays unchanged while plan and design reviews floor raw `PASS` below `PASS` without upgrading addressable `CONCERNS` to `FAIL`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review-findings.ts`: add `SectionSeverity`, `ReviewSeverity`, `REVIEW_SEVERITY_ORDER`, `SectionFinding`, `parseSectionFindings` (parses `## CRITICAL` and `## OPTIONAL` top-level list items outside fences/comments; explicitly allows `NONE_LINE` (`None` / `None.`) and empty sections as zero findings; title = bold lead plus next sentence or first sentence with no bold lead per D25; sub-line fields win over first-line fields per D35; optional `Location` builds key from severity and title alone; refuses `###` headings and out-of-set `Confidence` naming list-item shape; defaults absent `Confidence` to unmarked `likely` and emits `[bkit-review]` warning when all findings omit it; ignores `## OUT OF SCOPE`), and `mergeSectionFindings` (dedupes by key keeping stronger confidence, preserves `CRITICAL`/`OPTIONAL` severity pairs, counts `unmarkedConfidence`)
  - **UPDATE:** `inGoalCount` in `.bkit/core/engine/commands/workflow/challenge.ts`: widen input type to accept `severity: ReviewSeverity` and optional `goal?: "in" | "out"` so `snapshotFindings` callers compile
  - **UPDATE:** `matchesChallengeDeferral` in `.bkit/core/engine/commands/workflow/challenge.ts`: widen `severity` parameter to `ReviewSeverity` so `DerivedFinding` callers in `summary-findings.ts` compile
  - **UPDATE:** `challengeCommand` in `.bkit/core/engine/commands/workflow/challenge.ts`: switch `SEVERITY_ORDER.indexOf(a.f.severity)` to `REVIEW_SEVERITY_ORDER.indexOf(a.f.severity)` so `pnpm typecheck` passes
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review-findings.test.ts`: add unit tests covering section-item parsing (including `None` and empty sections), tagged bold leads, `###` and bad-confidence refusal, unmarked-confidence default and warning, merging/ids/`Prior`, and plan/design `reviewVerdict` flooring
  - **DONE WHEN:** `parseSectionFindings`, `mergeSectionFindings`, `OPTIONAL` `snapshotFindings`, widened `assignFindingIds`/`challenge.ts` callers, and `criticalFloor` in `reviewVerdict` exist with zero new non-leaf imports in `review-findings.ts`, `pnpm typecheck` passes, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/challenge.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `parses plan and design section items with tagged bold leads, None sections, optional location, and first-line or indented fields` fails on `parseSectionFindings` being absent, refusing `None` / empty sections, or collapsing shared tagged bold leads into one title
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `refuses a level-3 heading or out-of-set confidence under CRITICAL or OPTIONAL` fails on `###` headings or invalid confidence values being accepted instead of throwing an error naming the list-item shape
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `defaults missing confidence to unmarked likely and emits all-unmarked warning` fails on missing confidence not defaulting to unmarked `likely` or omitting the `[bkit-review]` all-unmarked warning
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `merges section findings keeping stronger confidence, assigns P and D ids, and preserves Prior across rounds` fails on merged section findings dropping stronger confidence, losing severity pairs, or mis-assigning `P`/`D`/`Prior` ids
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `floors plan and design reviewVerdict below PASS on missing report, unchecked possible CRITICAL, or unsettled CRITICAL without upgrading CONCERNS` fails on `reviewVerdict` returning `PASS` or upgrading addressable `CONCERNS` to `FAIL` when `criticalFloor` is `CONCERNS`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Wire `bkit steps finish` for `plan-review` and `design-review` to validate item shape, type `Step.reviewFindings`, write snapshots, and sync `cli.md`
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Docs (MANDATORY for CLI spec text synced into `.bkit/core/.bkit/cli.md`: keep wording maximally dense, plain complete sentences with zero filler, zero `;` chaining, zero conditions inside `()`, and never name any consumer repo)
  - **READ:** `docs/data-schema.md`: `status.jsonl` `step-done` snapshot shape
  - **READ:** `docs/observability.md`: `[bkit-review]` warning and best-effort friction row contract
  - **READ:** `docs/testing.md`: unit tier rules for `steps.test.ts` and `cli-doc.test.ts`
  - **READ:** `REVIEW_AGENTS` in `.bkit/core/engine/commands/workflow/steps.ts`: existing review agent set and repairable-report flow
  - **UPDATE:** `Step` in `.bkit/core/engine/ledgers/status.ts`: add optional `reviewFindings?: unknown;` alongside `challengeFindings?: unknown;` (typing both `Step` and `StatusEvent`'s `step-done` member)
  - **UPDATE:** `bodyProblem` in `.bkit/core/engine/commands/workflow/steps.ts`: validate reports from `bkit-plan-review-1`, `bkit-plan-review-2`, `bkit-plan-scope-check`, `bkit-design-review-1`, and `bkit-design-review-2` through `parseSectionFindings` so `###` headings under `## CRITICAL`/`## OPTIONAL` and out-of-set `Confidence` values fail with `EXIT_INVALID` and `reask` naming the list-item shape, while keeping `Failures` / `countedItems` unchanged on plan reviews and adding no count rule to design reviews
  - **UPDATE:** `finish` in `.bkit/core/engine/commands/workflow/steps.ts`: for `plan/plan-review` (prefix `"P"`) and `design/design-review` (prefix `"D"`), derive `round` via `typeof extras.round === "number" ? extras.round : attempt ?? 1` (since `bkit-plan.md` passes `--attempt=next` without `--field=round=`), parse ordered reports via `parseSectionFindings`, merge via `mergeSectionFindings`, collect prior-round `reviewFindings` ids and snapshots from `activeRunRows`, assign ids via `assignFindingIds`, compute `match` via `matchRoundFindings` on round 2+, write `extras.round` and `extras.reviewFindings` (no derived status; `null` on parse failure), emit `unmarkedConfidence` in `ctx.emit`, and log `[bkit-review]` warning plus best-effort `.bkit/friction.jsonl` row (`steps-finish-unmarked-confidence/${step}`) when every finding omits `Confidence`
  - **UPDATE:** `stepsCommand` in `.bkit/core/engine/commands/workflow/steps.ts`: declare `unmarkedConfidence` in `stepsCommand.verbs.finish.output`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate via `pnpm cli:sync` (never hand-edit inside `<!-- cli:start -->...<!-- cli:end -->`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: add unit tests covering `plan-review` round 1 and round 2 snapshots/match/overwrite survival (including `--attempt=next` round derivation), `design-review` snapshots without `Failures`, `unmarkedConfidence` output, and `reask` report repair on `###` headings and invalid confidence
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `Step.reviewFindings` is typed, `bkit steps finish` writes `reviewFindings` and `round` on `plan-review` and `design-review` rows, prints `unmarkedConfidence`, refuses `###` headings and bad confidence via `reask`, `pnpm cli:sync` matches `.bkit/core/.bkit/cli.md`, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/tools/cli-doc.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence` fails on `plan-review` step-done row lacking `reviewFindings` with `P1-*` ids or output missing `unmarkedConfidence`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten` fails on round-2 `plan-review` losing round-1 snapshot, mis-stamping round as 1 under `--attempt=next`, or failing to record `match: "cited"` / `"key"` against round-1 `reviewFindings`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count` fails on `design-review` step-done row lacking `reviewFindings` with `D1-*` ids or rejecting valid design reports without `Failures`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses plan or design report with level-3 finding heading or invalid confidence via reask report repair` fails on `steps finish` accepting a `###` heading under `## CRITICAL`/`## OPTIONAL` or an out-of-set `Confidence` instead of returning `EXIT_INVALID` with `reask` naming the list-item shape

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Extend `bkit review open` and `bkit review check` for plan/design snapshots, rejected/unsettled rendering, no code diff outside `build-challenge`, and `cli.md` sync
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Docs (MANDATORY for CLI spec text synced into `.bkit/core/.bkit/cli.md`: keep wording maximally dense, plain complete sentences with zero filler, zero `;` chaining, zero conditions inside `()`, and never name any consumer repo)
  - **READ:** `docs/data-schema.md`: `finding-check` and `reviewFindings` record contract
  - **READ:** `docs/observability.md`: `[bkit-review]` diagnostic events
  - **READ:** `docs/security.md`: `--evidence-file` path containment and `scrubSecrets` redaction
  - **READ:** `docs/testing.md`: unit and integration tier boundaries for `review.test.ts`, `review.integration.test.ts`, and `cli-doc.test.ts`
  - **UPDATE:** `latestStepSnapshot` in `.bkit/core/engine/commands/workflow/review.ts`: fall back row round to `typeof r.attempt === "number" ? r.attempt : 1` when `r.round` is absent
  - **UPDATE:** `foldedStepSnapshot` in `.bkit/core/engine/commands/workflow/review.ts`: apply the same `round` → `attempt` → `1` fallback when folding across rounds
  - **UPDATE:** `renderOpenArtifact` in `.bkit/core/engine/commands/workflow/review.ts`: omit empty backticked location when `location` is empty, label unsettled `CRITICAL` findings clearly, and render a `## Rejected Findings` section listing each rejected finding's id, severity, optional location, title, check basis, and `why` reason
  - **UPDATE:** `reviewCommand` in `.bkit/core/engine/commands/workflow/review.ts`: apply the `round` → `attempt` → `1` fallback at `targetStepRow` and `r1Row`; use `latestStepSnapshot(active, step, requestedRound)` in `review open` when `step !== "build-challenge"` (keeping `foldedStepSnapshot` for `build-challenge`) so round-2 `plan-review` never resurrects fixed round-1 findings or breaks `review check --round=2` with `EXIT_NO_FINDING`; gate round-2 git diff scope generation (`tryWriteDiffArtifact`, `defaultRange`, `widenedDiffs`) to `step === "build-challenge" && targetRound >= 2` so `plan-review` and `design-review` emit the findings artifact without running git diff (D12); include `needsValidation` (unchecked `needs-validation` items not `overBudget`, highest severity then report order) and `rejected` arrays in `review open` JSON output; update `reviewCommand.verbs.open.summary` and `output`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate via `pnpm cli:sync` (never hand-edit inside `<!-- cli:start -->...<!-- cli:end -->`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.test.ts`: add unit tests for plan round-2 no-diff open artifact with rejected reasons, fixed round-1 findings not resurrected on `plan-review --round=2` (while `build-challenge` keeps folding), design omitted-location handling, and plan/design check recording including `attempt: 2` rows lacking `round`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: add real-CLI integration tests for round-1 plan snapshot survival across overwritten reports and design-spike evidence checks
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `bkit review open` uses `latestStepSnapshot` outside `build-challenge`, emits `needsValidation` and `rejected`, renders `## Rejected Findings` without empty location backticks or git diff outside `build-challenge`, `bkit review check` records checks against `plan-review` and `design-review` snapshots including `attempt`-keyed rows, `pnpm cli:sync` matches `.bkit/core/.bkit/cli.md`, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.integration.test.ts .bkit/core/engine/tools/cli-doc.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open for plan-review round 2 omits git diff and renders open, unsettled, and rejected findings with reasons` fails on `review open` trying to compute a git diff for `plan-review` round 2 or omitting `## Rejected Findings` with check reasons
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open for plan-review round 2 uses latestStepSnapshot and does not resurrect fixed round-1 findings` fails on `review open --step=plan-review --round=2` folding round-1 findings that are absent from round 2's snapshot back into `## Open Findings` or `needsValidation`
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open for design-review handles findings with omitted location and exposes needsValidation items` fails on empty location rendering empty backticks or JSON output missing `needsValidation` and `rejected`
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review check records finding-check row against plan-review attempt-2 row lacking round and design-review snapshots` fails on `review check` failing to resolve an `attempt: 2` `plan-review` row lacking `round` or rejecting valid `P2-*`/`D1-*` findings
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact` fails on end-to-end CLI flow losing round-1 findings or rejected reasons after round-2 report files overwrite round 1
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact` fails on end-to-end CLI flow rejecting `design-spike.md` evidence or omitting the rejection reason from `design-review-open.md`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Wire the `reviewVerdict` floor into all `plan-review` and `design-review` verdict readers (`summary-findings.ts`, `summary.ts`, `status.ts`)
  - **READ:** `docs/architecture.md`: command-layer dependency boundaries
  - **READ:** `docs/testing.md`: unit tier rules for `summary.test.ts` and `status.test.ts`
  - **READ:** `challengeRowVerdict` in `.bkit/core/engine/commands/workflow/summary-findings.ts`: existing build-challenge verdict flooring pattern
  - **READ:** `RESOLVED_BY` in `.bkit/core/engine/commands/workflow/summary.ts`: existing review resolution mapping
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary-findings.ts`: add `reviewRowAssessment(input, row, workflow, step)` using `snapshotFindings`, `deriveFindingStatuses` (passing `maxChecksPerRound: readBkitConfig(checkoutRoot(input.root ?? process.cwd())).tasks.maxPerGroup` so budget-capped findings classify as `unsettledCritical` rather than `uncheckedNeedsValidation`), and `reviewVerdict({ ..., criticalFloor: "CONCERNS" })` returning `{ effectiveVerdict, missingReport, uncheckedNeedsValidation, unsettledCritical }`
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: evaluate `plan-review` and `design-review` rows that carry `reviewFindings` through `reviewRowAssessment` in BOTH the main loop AND `displayVerdict` for `## Steps` and `## Assessment History`, never letting `plan-apply-review`/`design-apply-review` clear `missingReport` or `uncheckedNeedsValidation > 0` to `PASS`, keeping a `CONCERNS` note when `unsettledCritical > 0` remains for owner Gate 1 / `Risks & Open Questions`, and allowing clean `PASS` when all `possible` `CRITICAL` findings were `rejected` by check and the apply step passed
  - **UPDATE:** `route` in `.bkit/core/engine/commands/workflow/status.ts`: accept `cwd`, look up the active `plan-review`/`design-review` row in `activeRunRows(rows, workflow)` (backed by `Step.reviewFindings`), compute `round = round ?? attempt ?? 1`, `maxChecksPerRound = readBkitConfig(checkoutRoot(cwd)).tasks.maxPerGroup` (using the existing `readBkitConfig` import in `status.ts` and leaf `checkoutRoot` from `./review-findings.js`, never importing `planCaps` from `./tests.js`), and `staleIds` via `checkStaleEvidence` filtered to `result === "rejected"` checks (matching `review.ts`), and floor `out.verdict` via `reviewVerdict({ ..., criticalFloor: "CONCERNS" })` when `reviewFindings !== undefined` so a raw `PASS` row with missing report, unchecked/stale `possible` `CRITICAL`, or unsettled `CRITICAL` never returns `PASS` while addressable `CONCERNS` stays `CONCERNS` and reviewer `FAIL` stays `FAIL`
  - **UPDATE:** `statusCommand` in `.bkit/core/engine/commands/workflow/status.ts`: pass `ctx.cwd` into `route()`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: add unit tests verifying plan/design summary overall and `## Steps`/`## Assessment History` verdict flooring on missing reports, unchecked/unsettled `CRITICAL`, and the unchecked-to-rejected `CRITICAL` transition
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.test.ts`: add unit tests verifying `status route` verdict flooring on raw `PASS` (missing report, unchecked/stale `possible` `CRITICAL`, checked unsettled `CRITICAL`) and `CONCERNS` preservation on checked unsettled `CRITICAL`
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `summary.ts` (main loop plus `## Steps` and `## Assessment History`) and `status.ts` (with `cwd`, stale checks, budget, and `round ?? attempt ?? 1`) both floor `plan-review` and `design-review` verdicts through `reviewVerdict`, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/status.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `plan summary floors overall verdict and Steps and Assessment History tables below PASS when plan-review has reviewFindings null or an unchecked possible CRITICAL` fails on `buildSummary` returning `PASS` or printing raw `PASS` in `## Steps` or `## Assessment History` when `plan-review` has `reviewFindings: null` or an unchecked `needs-validation` `CRITICAL`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `design summary keeps CONCERNS in overall verdict and tables when an unsettled CRITICAL finding was applied for Risks and Open Questions` fails on `buildSummary` clearing an unsettled `CRITICAL` design finding to `PASS` after `design-apply-review`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `plan summary floors unchecked possible CRITICAL below PASS before check and reads PASS once rejected by finding-check with passing apply step` fails on `buildSummary` returning `PASS` before the `finding-check` `rejected` row is appended or failing to return `PASS` once rejected with a passing `plan-apply-review`
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route floors raw PASS plan-review row with reviewFindings null or unchecked or stale possible CRITICAL below PASS` fails on `status route --step=plan-review` returning raw header `PASS` despite `reviewFindings: null` or an unchecked or stale `needs-validation` `CRITICAL`
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route floors raw PASS plan-review with checked unsettled CRITICAL to CONCERNS while preserving CONCERNS without upgrading to FAIL` fails on `status route --step=plan-review` returning raw `PASS` for a checked `unsettled` `CRITICAL` or upgrading addressable `CONCERNS` to `FAIL`

<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Parses plan and design `## CRITICAL` and `## OPTIONAL` list items with tagged bold leads (`**(plan edit)**`, `**Task 9:**`), `None` / empty sections, optional `Location`, and first-line or indented sub-line `Confidence`/`Evidence`/`Prior` (sub-line wins, key invariant to placement) | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 1 |
| Refuses a `###` heading or out-of-set `Confidence` under `## CRITICAL` or `## OPTIONAL` with an error naming the list-item shape | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 1 |
| Defaults missing `Confidence` to unmarked `likely` (`confidenceMarked: false`) and emits the `[bkit-review]` warning when every finding in a section report omits it | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 1 |
| Merges section findings keeping stronger confidence for same key, preserves `CRITICAL`/`OPTIONAL` severity pairs, assigns `P`/`D` ids, and preserves cited `Prior` ids across rounds | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 1 |
| Floors plan and design `reviewVerdict` below `PASS` on missing report, unchecked `possible` `CRITICAL`, or unsettled `CRITICAL` without upgrading an addressable `CONCERNS` verdict to `FAIL` | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 1 |
| `steps finish --step=plan-review` validates section items, writes `reviewFindings` with `P1-*` ids, preserves `Failures` count checking, and emits `unmarkedConfidence` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 2 |
| `steps finish --step=plan-review` round 2 preserves round-1 `reviewFindings` in `status.jsonl` after report files are overwritten and records round-2 `match` (`cited`/`key`/`text`/`new`) | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 2 |
| `steps finish --step=design-review` writes `reviewFindings` with `D1-*` ids without requiring a `Failures` header count rule | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 2 |
| `steps finish` refuses plan or design reports containing a `###` heading under `## CRITICAL`/`## OPTIONAL` or an out-of-set `Confidence` via `EXIT_INVALID` and `reask` naming the list-item shape | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 2 |
| `bkit review open --step=plan-review --round=2 --artifact=...` omits git diff generation and renders open, unsettled, and `## Rejected Findings` (with reasons) cleanly | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 3 |
| `bkit review open --step=plan-review --round=2` reads only round 2's `latestStepSnapshot` so fixed round-1 findings are not resurrected (while `build-challenge` keeps `foldedStepSnapshot`) | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 3 |
| `bkit review open --step=design-review` handles findings with omitted `location` (no empty backticks) and exposes `needsValidation` and `rejected` arrays | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 3 |
| `bkit review check` validates and appends `finding-check` rows against `plan-review` (`P1-*`) and `design-review` (`D1-*`) `reviewFindings` snapshots including `attempt: 2` rows lacking `round` | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 3 |
| End-to-end CLI flow: `steps finish` round 1 → `review check` → overwrite plan review reports → `steps finish` round 2 → `review open --artifact` preserves round-1 findings and rejected reasons on disk | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| End-to-end CLI flow: `steps finish --step=design-review` → `review check` citing `design-spike.md` → `review open --artifact` renders rejected finding and reason for `bkit-design-update` | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| `buildSummary` for `plan` floors overall verdict and `## Steps`/`## Assessment History` tables below `PASS` when `plan-review` has `reviewFindings: null` or an unchecked `possible` `CRITICAL`, even after a passing `plan-apply-review` | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 4 |
| `buildSummary` for `design` keeps `CONCERNS` in overall verdict and tables when an unsettled `CRITICAL` finding was applied for `Risks & Open Questions` | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 4 |
| `buildSummary` for `plan` floors an unchecked `possible` `CRITICAL` below `PASS` before check and reads `PASS` once rejected by `finding-check` with a passing `plan-apply-review` | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 4 |
| `bkit status route --workflow=plan --step=plan-review --require=verdict` floors a raw `PASS` row with `reviewFindings: null` or an unchecked/stale `possible` `CRITICAL` below `PASS` | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 4 |
| `bkit status route --workflow=plan --step=plan-review --require=verdict` floors a raw `PASS` row with a checked unsettled `CRITICAL` to `CONCERNS` while preserving `CONCERNS` without upgrading to `FAIL` | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 4 |
