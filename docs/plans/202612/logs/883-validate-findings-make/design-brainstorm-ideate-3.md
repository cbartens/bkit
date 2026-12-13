# Design Brainstorm & Ideas

Lens: Risk premortem — failure modes, scale, time, handover.

Inputs read: `design-input-1.md` (Grill decisions Q1-Q10 and the Draft Acceptance Scenario are the newest text and win), `related-decisions.md`, `.agents/rules.md` from `bkit:end`, `.agents/docs.md`, `docs/security.md` § Trust boundaries, § Untrusted Content & Prompt Injection and `:243-247`, `docs/architecture.md` § Package boundaries. Current code read: `.bkit/core/engine/commands/workflow/challenge.ts` (`Finding`, `mergeFindings`, `findingKey`, `META`, `SnapshotFinding`), the report headers of `bkit-plan-review-1/2.md`, `bkit-plan-scope-check.md`, `bkit-design-review-1/2.md`, the meta line of `bkit-build-challenge-1.md:116`, and `.bkit/core/workflows/bkit-plan.md:349-453` (`REVIEW_ROUND`, max 2).

The failure modes every approach is judged against:

- **F1 Lost finding.** A distinct finding disappears in a merge, a rerun or an accept (the #1178 class; still live today: `mergeFindings` filters by `accepted.has(f.location)`, so accepting one finding drops every other finding at that location).
- **F2 False clean.** A budget that ran out, a check that never ran or missing evidence reads as PASS.
- **F3 Identity drift.** Round 2 cannot tell "came back" from "new" because line numbers moved, the title was reworded or the severity changed; #1192 then raises the fixer tier on the wrong signal.
- **F4 Harmful or stalling validation.** The reproduction itself causes the suspected harm, or validation turns into an owner pause on every run (`Runs finish unattended`).
- **F5 Contract drift.** Three steps, two report families (task blocks in build, `## CRITICAL` lists in plan/design) and engine readers diverge over time.

## Approach A — Engine-held open-findings register: no finding can leave without a disposition ⭐ Recommended

**Summary.** One finding block shape for all three steps (the build challenge meta line extended with `**Id:**`, `**Confidence:**`, `**Status:**` and `**Evidence:**`), parsed by one engine parser generalised from `parseFindings`, with the run's open findings held on the existing `challengeFindings`-style snapshot on each review step's status row; the engine assigns ids, refuses a round-2 report that leaves a prior open High/Critical without a disposition, computes the re-review scope, marks evidence stale when its files change, and never returns PASS while a High/Critical is `needs-validation`.

Decided by `Decision order` step 6, goal `Quality code out` (a lost or falsely closed finding ships a defect), supported by `Runs finish unattended` (the #1178 worker had to write deferral rows by hand, which is a defect under that goal). Step 2 points the same way: `1177-challenge-round-trend-pause` already chose "the status row the summary already reads, so no new row type, no second shape check"; A extends that snapshot instead of adding a store. Step 5 does not decide: B beats A on moving parts and tokens, A beats B on usability (the owner sees a complete carry-over list).

Shape of the moving parts (for the premortems; not a design):

- **Identity.** The engine assigns a short id at first sighting (`{step}-{round}-{n}`), stored in the snapshot. Round-2 reviewers receive the open list with ids and write `**Id:**` on any finding they re-raise. An uncited finding that matches a prior open one on file + normalised title is flagged `matchedBy: text`, never silently merged.
- **Disposition gate.** For every prior open High/Critical id, the round-2 report must carry `fixed` (with evidence), `still-open` or `rejected` (with reason). A missing disposition refuses the report with its own exit code, as an out-of-set goal mark does today (exit 22).
- **Validation.** For a build challenge finding, the existing test-first red run is the reproduction: the planned test going red confirms it. A test that stays green leaves a High/Critical `uncertain`, not `rejected` (owner, 9 Dec 06:06Z: a passing routine check does not by itself resolve it). Findings with no runnable test (security without a harness, plan and design findings) get the orchestrator's judgement from cited evidence (Q9).
- **Scope.** The engine prints the round-2 scope: the diff since the round-1 review commit, plus the files of open findings, plus files whose evidence went stale.
- **Verdict floor.** Engine-computed: any High/Critical still `needs-validation` or `uncertain` after round 2 routes to the owner pause (Q2), or to the manager under `/bkit-manage`; missing evidence caps the verdict at CONCERNS.

**Premortem — 10x scale.**

- *What breaks:* a 10x diff gives round 1 ~10x findings; every open one is passed into round 2's prompt, so round-2 input grows linearly and the disposition gate multiplies refusals (one missing id refuses the whole report). Hotspot: `challenge.ts` already holds 49 symbols and is imported by `steps.ts`, `summary-findings.ts` and `plan-blocks`; adding plan and design parsing there widens its blast radius to all three workflows.
- *Observability:* the merge JSON already prints counts (`outOfGoal`, `deferred`, `trend`, `inGoalCounts`); add `open`, `cameBack`, `new`, `refusedForMissingDisposition`.
- *Recovery:* a refused report is re-spawned once with the refusal text; a second refusal pauses rather than looping.

**Premortem — 6 months later.**

- *What breaks:* the confidence vocabulary and the status vocabulary blur (an agent writes `Confidence: confirmed`), and the closed sets live in prompts, parser and `verdict-vocabulary.test.ts` at once. The id format becomes load-bearing for #1192 without being written down. The `normalizedTitle` text-match fallback quietly becomes the real identity, and its false matches are invisible.
- *Observability:* the out-of-set value refusal surfaces vocabulary drift on first use; text matches stay visible as `matchedBy: text` counts.
- *Recovery:* one exported vocabulary constant read by parser, prompts' verdict test and the summary; one `.bkit/jsonl.md` entry for the snapshot fields.

**Premortem — On-call at 3am.**

- *What breaks:* a manager wakes to a run paused on "uncertain HIGH after round 2" and cannot see why it stayed uncertain: the evidence is scattered across two challenge reports, a tests-red row and the orchestrator's reasoning.
- *Observability:* the pause item must carry, from the snapshot alone: id, title, severity, confidence, every check run with its result, and what is still unknown (this is the 9 Dec owner decision's required content).
- *Recovery:* the owner answers per id (Accept with reason, Fix now, Stop); an accept writes a `rejected` disposition with the owner as source, so a resume does not re-ask it.

**Premortem — Author leaves.**

- *What breaks:* the reasons the gate refuses (why a green test is not a pass; why text matches are not "came back"; why accept is by id) are tribal unless recorded.
- *Recovery:* a decision row per invariant, and one section in `.bkit/workflows.md` that states the finding lifecycle as a state table; the parser tests name each failure mode (F1-F5) in their titles.

**Risk-mitigation guidance (layer onto A).**

1. **Accept by id, not by location.** Replace `accepted.has(f.location)` with an id set; this closes the live F1 path the draft scenario lists as an edge case.
2. **Absent `Confidence:` reads as `uncertain` on High/Critical**, counted as `unmarked` (the pattern `1177-challenge-goal-mark` uses for an absent goal mark). This keeps old reports readable while failing toward validation, not away from it.
3. **Stale evidence is deterministic:** store the commit SHA with each evidence citation; when `git diff --name-only {sha}..HEAD` touches a cited file, the engine moves a `confirmed` finding back to `needs-validation` and adds its file to the round-2 scope.
4. **Harm pause has a deterministic floor:** any reproduction command the shell guard tiers as production or hard deny pauses before it runs; the orchestrator's own harm judgement only adds to that floor (decision `rules-are-the-base-guard-hooks-add-to-them-never-replace-them`).
5. **Only cited-id matches feed #1192's "came back" count;** text matches are reported apart, so a false match never raises a fixer tier.
6. **Keep design review 1's FAIL-without-CRITICAL legal** (`958-design-review-1-pass-rule-stays-in-prompt`): the shared format adds per-item fields, never a count rule on that report.
7. **Majority never dismisses a Critical:** if any reviewer keeps a Critical `still-open`, another reviewer's `rejected` does not close it; only validation evidence or the owner does.

## Approach B — Report-carried contract: the reviewer restates the past, the engine checks only the headers

**Summary.** The shared fields are added to each reviewer's report as prose-structured items; round-2 reviewers receive the round-1 report and write a "Prior findings" table with a disposition per item; the engine extends the existing header checks in `steps.ts` (worst-of verdicts, `Failures` summed) with `Open-High: n` and `Needs-validation: n` header fields and refuses PASS when either is non-zero.

**Premortem — 10x scale.**

- *What breaks:* the round-1 report is passed whole into round 2, so token cost grows with report size, not open-finding count. At 10x the reviewer's "Prior findings" table is where items silently fall out: a long list is exactly where an honest model drops a row (F1), and the engine holds no list to compare against.
- *Observability:* only header counts; a dropped row lowers `Open-High` and nothing notices.
- *Recovery:* by hand: diff the two reports.

**Premortem — 6 months later.**

- *What breaks:* the header counts drift from the body (the count rule in `steps.ts:244` checks `## CRITICAL` items, not the new statuses). Identity is whatever the reviewer chose to call it; #1192's came-back split is an agent estimate (F3).
- *Recovery:* add body-vs-header count checks, which moves B toward A piece by piece.

**Premortem — On-call at 3am.**

- *What breaks:* a pause on an uncertain High shows a header number, not the finding history; the manager must open both reports.
- *Recovery:* resume works, because state is in committed report files, but nothing reconstructs which checks ran.

**Premortem — Author leaves.**

- *What breaks:* the convergence guarantee lives in prompt sentences, which `Checks over instructions` says will not hold; a successor cannot tell from code what "no finding is lost" relies on.

**Risk-mitigation guidance (layer onto B).**

1. Have the engine count prior High/Critical items in the round-1 report and refuse a round-2 report whose dispositions are fewer.
2. Pass round 2 only the open items, not the whole report, to bound tokens.
3. Apply A's mitigations 1, 2 and 7, which need no register.

## Approach C — Ledger-backed findings: every finding is a ledger row with the triage ladder

**Summary.** Every finding is written at report time as a row in an append-only ledger (a new `findings` kind, or `docs/failures.jsonl`, following `574-audit-findings-land-in-failures-ledger`) using the OPEN → TRIAGED → CLOSED ladder from `telemetry-schema-field-semantics`; re-review, validation and dispositions append revisions; the verdict reads the ledger.

**Premortem — 10x scale.**

- *What breaks:* about 400 challenge-added tasks over 76 plans (issue comment, 5 Dec) means thousands of rows a year, most opened and closed inside one run. `merge=union` ledgers with many parallel builds (three on this machine) give interleaved revisions; the harvest (`HARVEST_COPY_FILES`) would copy consumer finding text across repos, which `380-no-consumer-task-detail-in-harvested-ledgers` forbids for stats and is the same concern here.
- *Recovery:* rollup or compaction, a new moving part.

**Premortem — 6 months later.**

- *What breaks:* the same finding has three homes (plan task, deferral row, findings row), against `One home per fact`. A committed open security finding with file and line sits in a permanent ledger, against `docs/security.md:247` (details of an exploitable, unfixed vulnerability in a published version go to a private advisory, never a commit); `1177-challenge-unnamed-attacker-medium-deferral-details-accepted` accepted this once for deferrals, not as a pattern.

**Premortem — On-call at 3am.**

- *Strength:* the best diagnosability: one query shows every finding's history across runs and resumes.
- *What breaks:* a corrupted or conflicting row blocks every review step that reads the ledger, not one run.

**Premortem — Author leaves.**

- *What breaks:* the ledger becomes a second triage system beside deferrals; knowing which ledger owns a finding at which stage is tribal.

**Risk-mitigation guidance (layer onto C).**

1. Write only findings that leave the run unresolved (which deferrals already do), and keep in-run state in the status snapshot; this collapses C into A.
2. Scrub security finding details before any committed row.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Recommend A: an engine-held open-findings register on the existing review-step status snapshot | B report-carried contract; C ledger-backed findings | Step 6, goal `Quality code out`: only A makes F1 and F2 impossible by construction; step 2, `1177-challenge-round-trend-pause` chose the status snapshot over a new row type. C breaks `One home per fact` and risks committing unfixed vulnerability details. |
| Identity = engine-assigned id, cited by reviewers; text match is flagged, never merged | `findingKey` (location, severity, title) as identity; content hash | Location and severity both change between rounds (F3); a hash of the title breaks on rewording. |
| Accept by finding id | Keep accept by location | Location accept is a live F1 path (`mergeFindings` filters `accepted.has(f.location)`). |
| Absent `Confidence:` on High/Critical reads as `uncertain`, counted `unmarked` | Refuse the report; read absent as confident | Old reports stay readable (Success Criteria 1) and the default fails toward validation; mirrors the absent goal mark in `1177-challenge-goal-mark`. Whether this needs a migration under `bkit migrations` is checked in the design. |
| Challenge validation reuses the test-first red run; green leaves High/Critical `uncertain` | A separate validation step per finding | Fewest moving parts; the 9 Dec 06:06Z owner decision says a passing routine check does not resolve the finding. |
| Stale evidence detected by the engine from the evidence commit | Reviewer judges staleness | One right answer (`Engine over agents`); feeds the widened re-review scope. |
| Harm pause has a guard-tier floor plus orchestrator judgement | Orchestrator judgement only | Decision `rules-are-the-base-guard-hooks-add-to-them-never-replace-them`; owner decision: pause before a check that could cause the harm. |
| Plan and design reports: open whether `## CRITICAL` / `## OPTIONAL` stay as routing headings or become per-item severity | Recommendation: keep the headings for routing and add the per-item fields | `bkit-plan-update` applies every CRITICAL item; re-scaling severity there changes behaviour outside this issue's goal. No step decides; recommendation stated. |

## Cross-Approach Risks

- **Old-shape reads vs `bkit migrations`.** Success Criteria 1 ("older reports still read correctly") meets the rule that engine code reads only the current shape. An optional field with a fail-safe default is current shape; a renamed field is not. The design must state, per field, which it is, and how many in-flight runs a resume across the upgrade would hit.
- **`Contract changes` rule.** Every new field crosses steps: grep `.bkit/core/workflows/`, `.bkit/core/prompts/`, `.bkit/core/docs/templates/` and trace resume, no-plan convert, per-group loop and remediation paths, plus `verdict-vocabulary.test.ts` and `summary-findings.ts`.
- **Round 2 still reviews new code.** Even with perfect identity, round 2 raises new findings on the fixes round 1 added (a third of added tasks are round 2, issue comment of 5 Dec). Convergence is bounded by `maxAttempts` = 2, not by the register; the design must not claim fewer findings.
- **Owner pauses vs `Runs finish unattended`.** Every uncertain High/Critical after round 2 is now a pause (Q2). Historic base: 42 challenge pauses in 76 plans. The design should state the expected pause count is unmeasured (Q5: no trial) and route to the manager under `/bkit-manage`.
- **#1177 interplay.** The shared contract must keep the `**Goal:**` mark and the severity-then-goal rule (`challenge-findings-build-by-severity-then-goal`); a High/Critical is always built, so validation only decides `uncertain` vs `confirmed`, never "skip the fix" without the owner.
- **Committed evidence for security findings.** Any approach that writes evidence (reproduction output, file and line) into committed reports widens the exposure that `docs/security.md:247` limits; decide what an evidence field may hold for a security finding.
- **No measured claim.** The trial is dropped (`883-decide-review-practices-without-comparative-trial`); emit the counts (`cameBack`, `new`, `confirmed`, `rejected`, `uncertain`) so a later measurement is possible, and claim nothing from them now.
- **Stack-agnostic and provider parity.** Reproduction runs only through `bkit tests run` or a named `package.json` script, never a stack command; the orchestrator's validation turn must behave the same on every host.
- **Shipped vs bkit-only.** The `Threat model` rule lives below `bkit:end` and does not ship; consumers' security reviewer still treats agents as attackers, so their uncertain-security-finding rate, and pause rate, will differ from bkit's own.
