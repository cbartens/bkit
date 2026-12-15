# Brief: group 1 — Shared Findings Leaf Module, Status Derivation, Verdict Floor & `bkit review` Verbs (tests)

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

- Group 1: Shared Findings Leaf Module, Status Derivation, Verdict Floor & `bkit review` Verbs — this group
  - TASK 1: Extract pure leaf module `review-findings.ts` and add confidence, evidence, `Prior`, first-line parsing, deterministic stronger-confidence merge, severity pairs, ids, and snapshot shape — open
  - TASK 2: Add active-run status derivation, `finding-check` binding, `build-tests-red` plan-task join, round-2 `match`, stale-evidence check, check budget, and floored `reviewVerdict` to `review-findings.ts` — open
  - TASK 3: Add `bkit review` noun (`open` and `check` verbs), export `context.ts` diff writer and `scrubSecrets`, register `finding-check` in `ENGINE_ROW_TYPES` and both `MARK_ROWS` copies, and sync `.bkit/core/.bkit/cli.md` — open
- Group 2: Build Challenge Engine Integration — Finish, Merge, Summary, Verdict Floor & Pause Routing — next
  - TASK 4: Wire `steps finish` (`build-challenge`) and `challenge merge` to shared findings, `validate` route, accept-by-key, finding-id outputs, and new merge counts — open
  - TASK 5: Wire `summary-findings.ts`, `summary.ts`, and `run-facts.ts` for summary lists, accept-by-key, and floored `reviewVerdict` — open
  - TASK 6: Wire `open-decision.ts`, `counters.ts`, `step-table.ts`, `status.ts`, `decisions.ts`, and `workflows.ts` for `UNSETTLED` `Try again` allowance grant, `CHECK_HARM` Step-11 return route, and post-grant resume — open
- Group 3: Prompts, Build Workflow, Docs, Mirrors & Release Checks — later
  - TASK 7: Author the shared finding-fields clause and local entries in `.bkit/instructions.md` and apply them to `bkit-build-challenge-1.md` and `bkit-build-challenge-2.md` — open
  - TASK 8: Update `bkit-build.md` (`Resume`, Decision Pause, Step 11 `validate`/`CHECK_HARM`/`review open`, Step 15 `UNSETTLED` stop), hand-edit `.bkit/instructions.md` `#### bkit-build`, refresh render snapshots, and add workflow-shape guards — open
  - TASK 9: Update docs and indexes, refresh capability graph on working tree, check word ceilings, build `dist/`, render mirrors via `upgrade`, and run scratch consumer dogfood check — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Extract pure leaf module `review-findings.ts` and add confidence, evidence, `Prior`, first-line parsing, deterministic stronger-confidence merge, severity pairs, ids, and snapshot shape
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

- [ ] **TASK 2:** Add active-run status derivation, `finding-check` binding, `build-tests-red` plan-task join, round-2 `match`, stale-evidence check, check budget, and floored `reviewVerdict` to `review-findings.ts`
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

- [ ] **TASK 3:** Add `bkit review` noun (`open` and `check` verbs), export `context.ts` diff writer and `scrubSecrets`, register `finding-check` in `ENGINE_ROW_TYPES` and both `MARK_ROWS` copies, and sync `.bkit/core/.bkit/cli.md`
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
| `bkit review open` prints open findings with status basis and writes `--artifact` | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| `bkit review open` builds round-2 scope from round-1 step commit plus stale-evidence widened files, falling back to whole-run diff on unresolved base | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| `bkit review check` writes `finding-check` row with `scrubSecrets`, 500-char cap, and normalised repo-relative `evidence.files` | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| `bkit review check` replays identical retry with `replayed: true` and refuses a different result for an already-checked finding | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| `bkit review check` refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent check budget | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| `bkit status row --type=finding-check` refuses the engine-owned type and points to `review check` | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 3 |
| `bkit status resume` computes allowance-aware `challengeMax` and `challengeDone: false` after an `UNSETTLED` `Try again` grant | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 6 |
