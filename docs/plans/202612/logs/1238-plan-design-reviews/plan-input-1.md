## Session Prompt — this run's, newer than everything below

/bkit-plan #1238 publish=false

## Issue description — oldest

**Parent design:** `docs/plans/202612/883-validate-findings-make-design.md` (Suggested Plan **P-2**)
**Parent issue:** [#883 — Validate findings and make review converge](https://github.com/cbartens/bkit/issues/883)
**Covers:** WS-7, WS-8, WS-9, WS-11
**Requires:** P-1

### Deliverable

Plan review (both reviewers and the scope check) and design review write findings in the shared item shape; `steps finish` gives them ids and `reviewFindings` snapshots so round-1 plan findings survive round 2; the orchestrator checks `possible` `CRITICAL` items before the update step (design via the existing Spike step); update prompts skip rejected items with their reasons; unsettled items reach plan Gate 1 or the design's `Risks & Open Questions`; with docs and indexes.

### Filing authorization

Approved by owner on 2026-12-14 under [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094).

## Issue comment — posted 2026-12-15T04:54:50.000Z

### 15 December 2026 · Check that a quieter second review is justified

Use a plan with a real omission and a similar plan with an intentional exclusion. Follow the finding through the update and second review. Confirm independently whether the revised plan now covers the requirement and preserves the exclusion. Count a dropped valid finding or an unnecessary scope expansion even if the final verdict is clean. Compare rounds and cost only after checking those outcomes. See [#883 — Validate findings and make review converge](https://github.com/cbartens/bkit/issues/883).

[#1092 — Manage: Future Releases milestone · measurement priorities](https://github.com/cbartens/bkit/issues/1092#issuecomment-7723975306)

## Design — docs/plans/202612/883-validate-findings-make-design.md — last committed 2026-12-14T05:04:05.000Z

<!-- bkit:anchor
baseSha: dbfd2a37588dc7ef941ecd398ca107f1a286ddee
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Design: Validate findings and make review converge (#883)

## Related Issues

- #1156 — Update step: engine judges whether each review finding was applied (open) — https://github.com/cbartens/bkit/issues/1156
- #785 — Review findings: add a confidence level next to severity (open) — https://github.com/cbartens/bkit/issues/785
- #1177 — Build challenge: judge each finding against the plan's goal (closed) — https://github.com/cbartens/bkit/issues/1177
- #1196 — Friction report: 26 entries from bkit 6.3.0 (open) — https://github.com/cbartens/bkit/issues/1196
- #1164 — Feature: one-time owner passes for confirm-only actions in workflows (open) — https://github.com/cbartens/bkit/issues/1164

## Acceptance Scenario

Built from the input's `Draft Acceptance Scenario` (Q10, owner, 13 December 2026). Each change against the draft has a `Decisions` row (D11 to D14, D19, D25 and D34).

### Narrative

Three review steps report findings in one shared format: the build challenge, plan review (with its scope check) and design review. For each finding the next step and the owner see what it is, its severity, how sure the reviewer is and on what basis, the evidence, and whether it is confirmed, rejected with a reason, or still needs checking. When a serious finding rests only on a guess, the orchestrator tries to reproduce it before a fix is planned; a build challenge re-review looks at the code changed since round 1 plus the findings still open, so rounds end, and a check that never ran never counts as a pass.

### Success Criteria

1. The build challenge, plan review (both reviewers and the scope check) and design review write findings with severity, confidence, evidence and location, and the engine gives each finding a stable id and its status; build challenge findings keep the in-goal mark of #1177. Reports written before the change still read, with a missing confidence counted as unmarked.
2. No distinct finding is lost when reports are merged, when a Decision Pause accepts a finding, or when plan review round 2 overwrites its round-1 files; every finding still open carries over to the next round.
3. Before a fix is planned, the orchestrator checks each High or Critical finding (plan and design: each `CRITICAL` item) whose reviewer only suspects it, running a reproducing test or command first. A disproved finding is not built and its reason is kept where the owner sees it; one still unsettled after the last challenge round stops the run, attended or headless, once the safe routine checks finish, and the run goes on only when a human grants more rounds (Q2, D34).
4. A build challenge round 2 reviews the code changed since round 1 plus the open findings, widens to the file of any earlier finding whose evidence a later change touched, and marks each finding new or came back; that split is printed for #1192.
5. A missing report, a finding never checked, or a spent round budget never yields a PASS.

No measured trial (Q5): the design claims no measured improvement.

### Key Edge Cases

- Two reviewers report different problems on the same line: both survive the merge (the merge already keys on location, severity and title), and accepting one of them at a Decision Pause no longer drops the other.
- A finding fixed in round 1 is raised again in round 2: it counts as came back only when the reviewer cites its id or it has the same location, severity and title; a match on file and title alone is printed apart and never feeds #1192.
- A design review writes its findings as `###` headings instead of list items: the report goes back once through report repair, with the item shape named, before any finding gets an id.
- A change after round 1 touches a file that an earlier check's evidence relied on: that finding goes back to needs-validation and its file joins round 2's scope.
- Running the reproduction could itself cause the suspected harm: the run pauses for the owner before the check runs.
- A report has no confidence field (written before the change, or a reviewer forgot it): the finding reads as `likely`, is acted on as today and counted as unmarked.
- Reviewers disagree on a Critical finding: a pair that differs only in severity stays two findings, is printed as a severity pair, and one check settles both; the merge keeps the stronger confidence; only check evidence or the owner closes it, never a majority.
- The round limit is reached while a High finding is still unsettled: its fix is built as the owner's severity rule requires, the safe routine checks finish, and the run stops with the finding, the results and what is still unknown, attended or headless. It goes on only when a human grants more challenge rounds; nothing is accepted as assumed (D34).
- The planned test for an unsettled finding goes red before the fix: the finding becomes confirmed without another check.

### Process Sketch

- WHEN a reviewer reports a finding → THEN it carries severity, confidence, evidence and location, the engine gives it an id, and the merge keeps every distinct finding.
- WHEN a High or Critical finding is only `possible` → THEN the merge routes `validate` and the orchestrator tries a reproducing test or command before any task is planned.
- WHEN the check reproduces or disproves it → THEN it becomes confirmed (built) or rejected (not built, reason in the build summary); unsettled High or Critical findings are still built.
- WHEN round 2 runs → THEN it reviews the code changed since round 1 plus the open findings, and each finding is marked new or came back.
- WHEN the last challenge round ends with an unsettled High or Critical finding → THEN the safe checks finish and the run stops with the finding, the results and what is still unknown, until a human grants more rounds.
- WHEN a report is missing, a check never ran or the budget is spent → THEN the verdict that every reader uses is not PASS.

## Out of Scope

- **Audit, build verify and ship deferred sweep reports.** They keep their own formats (Q8). They can join later by writing the same per-finding fields that the shared parser reads. Deferral row `883-oos-shared-finding-format-audit-verify-sweep`.
- **Checking MEDIUM and LOW findings before they are built.** Q2 and Q9 cover High and Critical only; a `possible` MEDIUM finding follows the goal rule of #1177 as today. Deferral row `883-oos-validate-medium-findings`.
- **Checking that the plan and design update steps applied each finding.** That is #1156, which reuses the finding ids this design defines (Decision D9). Deferral row `883-oos-update-steps-applied-check`.
- **Raising the fixer's model or effort when findings come back.** That is #1192; this design only prints the new / came-back split (Q6).
- **A measured comparison of review quality before and after.** The owner dropped the trial (Q5, decision `883-decide-review-practices-without-comparative-trial`); behavioural evaluation stays on #43.
- **The build challenge goal judgement.** It landed with #1177 (decisions `1177-challenge-goal-mark`, `challenge-findings-build-by-severity-then-goal`); this design keeps it unchanged.
- **The round limit.** `bkit.workflows.build.challenge.maxAttempts` stays at 2 (owner, 6 and 9 December 2026); plan review keeps `REVIEW_ROUND` at most 2 (decision `plan-review-fail-gets-one-bounded-re-review`). The only added rounds are the ones a human grants for one run at the `UNSETTLED` stop (D34); the setting itself is unchanged.
- **A manager grant of more rounds under `/bkit-manage`.** The owner named it as a possible later change, not part of this design (owner answer, 14 December 2026, decision `883-unsettled-high-after-round-two-stops-for-human-rounds`). In this design the manager relays the `UNSETTLED` stop and never answers it.
- **Refining the `Runs finish unattended` project goal.** The owner remarked that an unattended run should not continue past an unfixed High or Critical finding. That is a proposal outside #883; this design leaves `.agents/rules.md` unchanged.
- **The shipped security reviewer's "as an attacker would" wording** (owner, 6 December 2026) and the bkit-only `Threat model` rule, which already landed.
- **Feeding visual-audit findings (#882) or Semgrep results (#956) into the format.** Both have their own issues; the shared parser is the entry point they can use later.
- **A SARIF writer or a new runtime dependency.** Reports stay Markdown and the in-repo line readers suffice; SARIF output for #956 or #882 can be built later on the shared reader. Deferral row `883-oos-sarif-writer`.
- **Seeding or advising `bkit:test:file` in consumer repos.** The existing `test-file-script-missing` advisory covers it. Deferral row `883-oos-seed-test-file-script`.
- **Merging the near-identical location matchers in `summary-findings.ts` and `challenge.ts`** beyond what accepting by key needs. A later clean-up. Deferral row `883-oos-merge-location-matchers`.
- **Measuring check quality** (how often a rejected finding later proves real, or a confirmed one false). Evaluation stays on #43 (Q5). Deferral row `883-oos-measure-check-quality`.
- **Review health in `bkit stats`** (validation, rejection and unsettled rates in `.bkit/stats.jsonl`). It needs the measurement above first. Deferral row `883-oos-review-health-stats`.
- **The orchestrator's overall context budget.** Measured on #1196; this design only bounds its own added cost (D29). Deferral row `883-oos-orchestrator-context-budget`.

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| One finding record, parser and merge for three review steps | `.bkit/core/engine/commands/workflow/challenge.ts` (`Finding`, `parseFindings`, `mergeFindings`, `findingKey`, `snapshotFindings`) | EXTEND | The code moves unchanged into a leaf module and gains the new fields; `challenge.ts`, `steps.ts` and `summary-findings.ts` import it. The leaf placement follows decision `958-audit-report-reader-in-leaf-module`, which split the audit reader out to avoid an import cycle. |
| Confidence next to severity | #785 (open, no code); `rg -il confidence` over `.bkit/core/{prompts,workflows,engine/commands/workflow}` finds no finding field | EXTEND | Adds one field to the existing meta line, the way `**Goal:**` was added (`1177-challenge-goal-mark`); settles #785's open choices here. |
| Accept a finding at a Decision Pause | `acceptedLocations` (`challenge.ts:289`), read by three location-keyed readers: `mergeFindings` (`challenge.ts:279`), `inGoalCount` in `roundTrend` (`challenge.ts:514`) and `challengeResolution` (`summary-findings.ts:144-152`) | EXTEND | The pause item names the finding id after `Task {N}`, and all three readers match the accepted finding's `key` instead of the bare location (D8); decision `1157-distinct-medium-deferral-identity` already did this for out-of-goal deferral keys. |
| Findings carried across rounds | `challengeFindings` snapshot on `build-challenge` step rows, written by `steps finish` (`steps.ts:1704-1725`) and read by `roundTrend`; `mergedTasks` and the `**Round:**` stamps (`challenge.ts:643-673`) already reopen an open task with the same `key` | EXTEND | Same snapshot shape gains `id`, `confidence` and `match`; plan review and design review step rows get the same shape (D6). The status is derived on read, never stored (D26). The same-key reopen becomes the `key` match (D7). |
| Plan and design review reports read per finding | Header reader in `steps.ts` (`REVIEW_AGENTS`, `<!-- verdict:end -->`, `Failures` count rule) and its item helpers `sectionLines`, `countedItems`, `LIST_ITEM`, `NONE_LINE` (`steps.ts:1428-1451`), plus `reportSection` (`challenge.ts:171`) | EXTEND | The helpers move into the leaf module beside the build reader. `steps finish` already reads these reports for their headers; it also reads the items under `## CRITICAL` and `## OPTIONAL` through the shared parser (D25). |
| Round-2 diff since round 1 | `bkit context diff --base` (`context.ts:1506-1580`); every `step-done` row carries `parentSha` (`steps.ts:880-893`) | EXTEND | `--base` with the commit of round 1's `build-challenge` step row is added next to `--reset-log`, which still resets the clamp log (D15). |
| Recording the orchestrator's check of one finding | None. Searched `.bkit/core/.bkit/cli.md` (`challenge`, `decisions`, `status row`, `ledgers findings`) and `steps.ts`. `bkit status row --type` (`commands/workflow/status.ts:1079-1139`) checks no fields per type; `ENGINE_ROW_TYPES` (`ledgers/status.ts:522`) refuses engine-written types and points to their verb | NEW | These rows route the merge, so they need a verb that checks the id, the key, the result set and the evidence. The row type is added to `ENGINE_ROW_TYPES`, the existing pattern for a row that routes. `bkit decisions` holds owner answers, not the orchestrator's evidence. |
| Printing the open findings and the re-review scope for a round | `bkit challenge merge` prints open tasks on resume only, for the build alone; `bkit context diff --artifact` writes a file a reviewer reads | NEW | Plan review round 2 and design update need the same list; one verb serves all three steps instead of three copies. It writes an artifact the way `context diff --artifact` does, because reviewers read files, not command output. |
| Reproduction run | The consumer's optional `bkit:test:file` script (one test file, `.bkit/core/.bkit/workflows.md:1788`); `bkit tests run --gate` (a whole declared gate, `tests.ts:2848`); the test-first red run (`bkit tests red`, whose `build-tests-red` rows carry `tests[].task` and `state`) | EXTEND | The orchestrator's check runs one existing test through `bkit:test:file` where it is declared, else a read-only command; a planned test that goes red later confirms the finding without a second check. No new runner. The debug reproducer is a subagent, which Q9 rules out. |
| Pause before a harmful check, and the stop after the last round | Decision Pause in `bkit-build.md`, `bkit decisions` verbs; the `UNPROVEN` pause at Step 15 sub-step 1 (`bkit-build.md:1256-1262`), asked once after Step 12 and before the summary, which headless takes `Accept (assumed)` for and ship asks the owner to confirm | EXTEND | The stop after the last round reuses the `UNPROVEN` pause's place (D30); decision `883-finish-safe-checks-before-owner-review` fixes its timing. Unlike `UNPROVEN`, its items carry no recommendation, so a headless run never assumes an answer (D34). The pause before a harmful check is one more item kind on the existing pause. |
| A human grants more challenge rounds | `bkit decisions route` grants one more full allowance for a used-up loop through an `allowance-granted` row (`grantLoopAllowance`, `counters.ts:649-690`), and `counters max` raises the limit by one allowance per row (`counters.ts:607-644`); a headless run grants none | EXTEND | The `Try again` answer on the `UNSETTLED` stop grants the `build.challenge` point one more allowance the same way (D34). No new counter or row type. |
| Rejected and unsettled findings shown to the owner | `summary-findings.ts` (build summary findings) | EXTEND | Two more lists in the existing summary. |
| Design `CRITICAL` items settled by running code | Design Step 7 Spike (`bkit-design.md:449-466`), routed by `Spike: true` | EXTEND | A claim that needs code run goes to the existing spike; the orchestrator's check records the spike's result instead of a second mechanism (D33). |
| Words for a finding's state | SARIF 2.1.0 (OASIS): a suppression's `status` is `accepted`, `underReview` or `rejected` with a `justification`; a result's `baselineState` is `new`, `unchanged`, `updated` or `absent` | ADAPT the words only | `accepted` and `rejected` with a reason already match. `needs-validation` keeps the issue's own word (`Decision order` step 3 over step 4). Reports stay Markdown, and no step reads SARIF, so the format is not adopted. |

## Architecture

Reviewers write each finding once, in their markdown report. The engine reads the reports, gives every finding an id and a status, and keeps the run's findings on the review steps' own `status.jsonl` rows. The orchestrator's checks and the owner's answers are further rows. Nothing new is committed outside the run's log folder. This follows decision `958-audit-agent-writes-findings-once-engine-reads-report` (the agent writes once, the engine reads) and `958-engine-facts-go-to-status-jsonl-md-is-prose-only` (engine facts are status rows).

<!-- prettier-ignore -->
| Component | Kind | Responsibility | Boundary |
| --- | --- | --- | --- |
| `.bkit/core/engine/commands/workflow/review-findings.ts` | Moved and extended (EXTEND `challenge.ts` and the `steps.ts` item helpers) | The finding record and its closed sets (severity per step, confidence, status), both report readers (build task blocks; plan and design section items, with the title rule of D25), `findingKey`, `mergeFindings`, id assignment, the snapshot shape check, status derivation from the active run's rows, the prior-round match, the stale-evidence check and the floored verdict (`reviewVerdict`, D28). | Leaf module: imports only `lib`, `shared/text`, `plan-blocks.ts` (`parsePlanBlocks`, `TASK_HEAD`, `nextFence`; it imports only `node:path`) and Node, so `challenge.ts`, `steps.ts`, `summary-findings.ts`, `run-facts.ts` and the new `review` verbs can all import it without a cycle (`958-audit-report-reader-in-leaf-module`). Reading decision files (`decisionItems`, `open-decision.ts`) stays in `challenge.ts`, because that module pulls in `ledgers/status` and `runtime`. |
| `.bkit/core/engine/commands/workflow/review.ts`, noun `review` | NEW | `bkit review open` prints a step's open findings, their ids, statuses and the basis of each status, and the round-2 scope (changed files plus widened files); `--artifact` writes the same list to a file the reviewers read. `bkit review check` records one orchestrator check as a status row, replays an identical retry and enforces the check budget (D27, D29). Both verbs list their `[bkit-review]` events and exit codes in `exitCodes`, as `challenge merge` does. | Command layer; writes only the run's `status.jsonl` through the existing status writer. |
| `challenge.ts` (`bkit challenge merge`) | EXTEND | Reads reports through the shared module, derives the same ids as `steps finish` from the same reports before the accept filter, routes `validate` while a `possible` High or Critical finding has no check this round, leaves rejected findings out of the plan, keeps accepts by finding key in the merge and in `roundTrend`, and prints the new counts in its JSON and in its stderr summary line (`challenge.ts:985`). | Unchanged CLI flags; the printed JSON gains fields. It writes no snapshot. |
| `steps.ts` (`bkit steps finish` for `build-challenge`, `plan-review`, `design-review`) | EXTEND | Parses the findings with the shared module, assigns ids and writes the snapshot on the step row (`challengeFindings` for the build, `reviewFindings` for plan and design), with no status in it; refuses an out-of-set confidence or a `###` finding heading through the existing report-repair path. | No new flag. |
| `summary-findings.ts` | EXTEND | Lists rejected findings (id, title, location, reason; rejections whose basis is a reading listed apart) and still-unsettled High or Critical findings (id, title, location, checks, results) in the build summary, shows the `unmarkedConfidence` count, and matches accepts by key in `challengeResolution`. | Reads status rows only. |
| `run-facts.ts` (`lastOf("build-challenge")`) | EXTEND | Reads the floored verdict from `reviewVerdict` instead of the reviewers' header verdict (D28). | Every other reader of a review step's verdict that planning's `Contract changes` sweep finds does the same. |
| `decisions.ts` (`bkit decisions route`) | EXTEND | Routes a `Try again` answer on an `UNSETTLED` item to Step 11 and grants the `build.challenge` point one more full allowance through the existing `allowance-granted` row; routes `Stop` to step 7 of the Decision Pause (D34). | No new row type; a headless run grants nothing, as today. |
| `ledgers/status.ts` (`ENGINE_ROW_TYPES`) | EXTEND | Registers the check row type, so `bkit status row --type` refuses it and points to `bkit review check` (`commands/workflow/status.ts:1114-1118`). | No new ledger. |
| `workflows.ts` (`scrubSecrets`, `workflows.ts:396`) | EXTEND | Exported, so `bkit review check` scrubs `reason` and `evidence.run` before writing. | No behaviour change for its current caller. |
| Seven review prompts | EXTEND | `bkit-build-challenge-1`/`-2`, `bkit-plan-review-1`/`-2`, `bkit-plan-scope-check`, `bkit-design-review-1`/`-2` write the confidence and evidence fields, and in a second round cite `Prior`. The plan and design prompts name the item shape: one top-level list item per finding, a bold lead, and the fields as indented sub-lines. New wording is kept tight, and no words are cut elsewhere to fit the ceiling (D24). | Shared wording moves through `.bkit/instructions.md` § Clauses and `pnpm instructions:sync`. |
| Two update prompts | EXTEND | `bkit-plan-update` and `bkit-design-update` read the `bkit review open` artifact and skip each rejected finding, recording its reason in the updated document. | Whether they applied the rest stays #1156. |
| Three workflows | EXTEND | `bkit-build.md` Step 11 (validate route and its bound, check budget, round-2 brief and scope, pause items named by finding id) and Step 15 sub-step 1 (the `UNSETTLED` stop after Steps 12+, D34); `bkit-plan.md` Step 5 (check before the round-1 update, round-2 `Read:` gains the open list); `bkit-design.md` review steps (check after the spike and before update; unsettled items reach the design's `Risks & Open Questions`). New wording is kept tight, and no words are cut elsewhere to fit the ceiling (D24). | Each edit traced through resume, no-plan convert, the per-group loop and remediation (`Contract changes`). The `validate` route and the workflow text that handles it ship in the same release, because Step 11 sub-step 6 (`bkit-build.md:1114-1121`) sends an unknown route to the Failure Path. |
| Docs | EXTEND | `docs/observability.md` § Log Format gains the `[bkit-review]` prefix; `docs/deployments.md` § Consumer rollback path gains the rollback sentence (Risks); `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/prompts.md` and `docs/data-schema.md` describe the new fields, rows and verbs. | Same change as the code (`Index updates`). |

Integration points: the Decision Pause (pause items named by finding id, one more item kind before a harmful check, and the `UNSETTLED` stop at Step 15 sub-step 1), the loop allowance grant (`bkit decisions route`, `allowance-granted` rows), `bkit:test:file` and `bkit tests red` (reproduction and later confirmation), `bkit context diff --base` (round-2 scope), the deferral writer (unchanged `low-severity` and `out-of-goal` rows), the friction writer (the unmarked-confidence warning) and the build summary. No new ledger, package boundary or runtime dependency.

## Data Model

**Reviewer-written fields** (in the report, read by the shared parser):

<!-- prettier-ignore -->
| Field | Values | Where | Absent |
| --- | --- | --- | --- |
| Severity | Build: `CRITICAL\|HIGH\|MEDIUM\|LOW` on the meta line. Plan and design: the section the item sits under, `CRITICAL\|OPTIONAL`; `OUT OF SCOPE` items keep their deferral route (`1113-review-out-of-scope-items-land-in-deferrals-ledger`). | Unchanged | Build: refused (exit 22), as today. |
| `**Confidence:**` | `proven` (a failing test or a reproduction the reviewer ran), `likely` (read from the code or the document), `possible` (a suspicion the reviewer could not support). Case and whitespace are normalised before the set check (`PROVEN`, ` likely `). | Build meta line; plan and design: an indented sub-line of the item, so `countedItems` and the `Failures` count are unchanged. Both also accept the finding's first line (D35). | Reads `likely`, counted `unmarkedConfidence`. A value still out of set after normalising refuses the report (build exit 22; plan and design through the report-repair path). |
| `**Evidence:**` | One line: a test name, a command, or a quoted `file:line`. For a security finding on code already in a published release it names the place, never an exploit payload (`docs/security.md` § Public repo content). | Its own line under the meta line. | Allowed; the finding cannot be `proven` without it (a `proven` with no evidence reads as `likely`). |
| `**Location:**` | `file:line` | Build: required, as today. Plan and design: optional indented sub-line, a file or a document section. | Plan and design: the key is built from the title alone (title rule below). |
| `**Goal:**` | `in\|out\|unnamed-attacker` | Build only, unchanged (`1177-challenge-goal-mark`). | Unchanged: reads `in`, counted `unmarked`. |
| `**Prior:**` | The id of an earlier finding the reviewer is raising again. | Round 2 only (build challenge, plan review). | The finding is `new` unless a key or text match applies. An id the run does not hold reads as unmatched and is counted `unknownPrior`; it does not refuse the report. |

Reviewers never write a status.

**Fields on the first line (D35):** the reader also takes `**Confidence:**`, `**Evidence:**` and `**Prior:**` from the finding's first line: the task heading line of a build block, or the top-level list line of a plan or design item.

- A field on its own line wins when the same field is on both lines.
- The field text is cut from the first line before the title is taken, so where a reviewer puts a field never changes the title or the `key`.

**Plan and design item shape** (D25):

- A finding is one top-level list item under `## CRITICAL` or `## OPTIONAL`, and its fields are indented sub-lines (the reader also accepts them on the first line, D35).
- Its title is the bold lead plus the next sentence; an item with no bold lead takes its first sentence. Reviewers use the bold lead as a tag (`**(plan edit)**`, `**Task 9:**`), so the bold lead alone collapses distinct items.
- A `###` heading under `## CRITICAL` or `## OPTIONAL` refuses the report through the existing report-repair path, whose re-ask names the list-item shape. No count rule is added to the design review prompts (`958-design-review-1-pass-rule-stays-in-prompt`).

Example of one plan review item:

```markdown
- **(plan edit)** Missing build task for the four index rows. Rows at lines 309 and 321 name the old step.
  - **Confidence:** likely
  - **Evidence:** `.bkit/core/.bkit/prompts.md:309`
  - **Location:** `.bkit/core/.bkit/prompts.md`
```

**Engine-derived fields:**

- **`key`**: the existing `findingKey` (location, severity, normalised title). It dedupes within one round and is what a Decision Pause accept matches. It keeps severity, so two findings that differ only in severity stay two findings, printed as `matchedBySeverity` (D19).
- **`id`**: `{S}{round}-{n}`, with `S` = `C` (build challenge), `P` (plan review and scope check) or `D` (design review), and `n` = position after the merge, challenge-1 or review-1 first.
  - `steps finish` assigns it from the committed reports and stores it in the snapshot; `challenge merge` derives the same ids from the same reports before the accept filter, so a resume gets the same ids.
  - Ids, snapshots, check rows, `build-tests-red` rows and decision answers are read from the active run only (`activeRunStart` plus `runStatusRows`, as `roundTrend` does), so a second run of the same feature never reads an earlier run's checks.
  - When the reviewer cites `Prior`, the finding keeps the cited id.
- **`status`**: `open` | `needs-validation` | `confirmed` | `rejected` | `accepted`. It is derived on read from the active run's snapshot and rows, and never stored (decision `58-workflow-attempt-counters-derived-from-status-jsonl-not-stored`). `bkit review open` prints its basis beside it: `check` (with the check row's `basis`), `red-test` or `owner`.
  - `needs-validation` = a `possible` finding at `HIGH` or `CRITICAL` (build, whatever the goal mark, since those are always built) or under `## CRITICAL` (plan, design), with no valid check row this round.
  - `confirmed` = a check row reproduced it, or its planned test went red in `bkit tests red`.
  - `rejected` = a check row disproved it, with a reason and evidence.
  - `accepted` = the owner answered `Accept` for it at a Decision Pause, with the owner's reason; the finding is not proven wrong, only left as it is.
  - Everything else stays `open` and is acted on as today. A check row with result `unsettled` leaves a `possible` High or Critical finding unsettled: it is built, and it stops the run after the last challenge round until a human grants more rounds (D34).
- **`match`** (round 2): `cited` (the reviewer's `Prior`), `key` (the same `key` as an earlier-round finding; the existing `mergedTasks` reopen signal), `text` (same file and normalised title as an earlier finding, no citation, another severity or line) or `new`. `cited` and `key` count as came back; `text` is printed apart as `matchedByText`.

**Snapshot** (status rows, one shape, read by one `snapshotFindings`): each entry `{id, key, severity, confidence, confidenceMarked, goal?, location?, title, match?}`. It holds no status.

- `build-challenge` step rows keep the field name `challengeFindings`, so `roundTrend` and in-flight runs read it unchanged.
- `plan-review` and `design-review` step rows gain `reviewFindings` with the same entry shape.
- An old entry without the new keys reads as `confidence: likely` and the id its position gives. These keys are optional, and `snapshotFindings` ignores unknown keys and checks only `severity` and `goal`, so no migration is needed (`.agents/rules.md` § Repo Authoring, `bkit migrations`).

**Check row** (new status row type, written only by `bkit review check` and listed in `ENGINE_ROW_TYPES`; its name follows the naming reference of #1193, proposed `finding-check`): `{id, key, step, round, attempt, result: confirmed|rejected|unsettled, basis: ran|read, reason, evidence: {run: <command or test>, files: [<repo-relative paths the evidence relies on>]}, sha: <HEAD when checked>}`.

- `attempt` is the `steps finish` attempt whose snapshot holds the finding.
- `rejected` requires `reason` and `evidence`. `basis` says whether the result rests on a run (`ran`) or a reading (`read`); a reading may reject (Q9).
- `reason` and `evidence.run` are scrubbed with `scrubSecrets` and capped at 500 characters before writing, because the rows land in the public repository. A security finding's evidence names the place, never an exploit payload (D18).
- `evidence.files` are normalised to repo-relative paths with no `./` prefix and no line suffix (`src/b.ts`, not `./src/b.ts` or `src/b.ts:7`).
- **Binding (D27):** a row applies only to the finding whose `id` and `key` both match in the active run. A row also settles the other finding of a severity pair (same key apart from severity). An ignored row prints one `[bkit-review]` line with its id and the reason. When a re-run of the reports renumbers findings, a finding with the same key keeps its check, and a finding whose key changed starts again at `needs-validation`.
- **One check per finding per round:** an identical retry (same id, key, result and evidence) replays the first row with `replayed: true`; a different result for a finding already checked this round is refused. The count is derived from the rows.
- **Check budget (D29):** at most `bkit.workflows.tasks.maxPerGroup` check rows per step per round (default 5). Findings are checked in order of severity, then report order. When the budget is spent, the engine treats the rest as unsettled with the reason `check budget` and prints their count as `overBudget`; they are built (D10) and stop the run after the last challenge round, like any unsettled finding (D34).
- **Stale evidence:** when `git diff --name-only {sha}` (against the working tree, so uncommitted edits count) touches a path in `evidence.files`, the finding goes back to `needs-validation` and its file joins the next round's scope. When `git diff` fails or `sha` no longer resolves, every checked finding counts as stale, and one `[bkit-review]` line says so.

**Owner answer**: the existing decision file and `decision-answer` rows. The item names the finding id after `Task {N}` (`Task 14 C1-1 [src/a.ts:10]`); an overflow item names the id before its location (`C1-3 [src/a.ts:10]`). An id before `Task {N}` changes the route `decisions route` reads, so that order is not used. The accept reader resolves each accepted id to its `key` through the snapshot of the attempt the pause was raised on. `Accept` sets the finding `accepted`, so a resume does not ask again.

**`bkit challenge merge` output** gains `needsValidation`, `rejected`, `cameBack`, `new`, `matchedByText`, `matchedBySeverity`, `unknownPrior`, `unmarkedConfidence`, `overBudget` and `widened`, in its JSON and in its stderr summary line. The existing `trend` and `inGoalCounts` are unchanged.

**Unmarked-confidence signal:** when a report holds findings and none carries a confidence, the reader prints a `[bkit-challenge]` or `[bkit-review]` warning and writes a best-effort friction row. The build summary and the `steps finish` output of plan and design review show the `unmarkedConfidence` count.

## Components / Flows

**Build challenge, round 1** (`bkit-build.md` Step 11):

1. The two reviewers write task blocks with the new fields. `bkit steps finish` parses them, assigns ids and writes the `challengeFindings` snapshot (`steps.ts:1704-1725`). `bkit challenge merge` then parses the same reports, merges by `key` and derives the same ids before the accept filter.
2. **If** any `needs-validation` finding has no valid check row this round → the merge appends nothing and routes `validate`.
   - The orchestrator takes each such finding in turn, highest severity first, up to the check budget (D29). It first tries a reproduction, then judges from the evidence, then records one `bkit review check` (Q9).
   - A reproduction runs one existing test through the consumer's `bkit:test:file` script where it is declared, else a read-only command (a CLI call, a search). When it runs through `bkit tests run`, it passes no `--file`, so it writes no `test-run` row, and it uses its own `--log`. It leaves no file in the worktree. Each check has a time limit.
   - **If** the tests lock is held (exit 81), the run times out or the command is refused → the orchestrator records `unsettled` with the cause, and does not retry.
   - **If** the check itself could cause the suspected harm (it writes data, publishes, or runs what the finding says is unsafe) → the orchestrator opens a Decision Pause before running it (Q2). The shell guard's tiers still refuse what they refuse today; they add to this rule and do not replace it (`rules-are-the-base-guard-hooks-add-to-them-never-replace-them`).
   - The orchestrator may always record `unsettled`. Then the merge runs again.
   - **If** the merge routes `validate` a second time in one round → **Failure Path**.
3. The merge appends `confirmed`, `open` and still-unsettled findings as tasks by the existing severity-then-goal rule. It leaves `rejected` findings out of the plan; they are listed in the build summary. `LOW` and out-of-goal rows are written as today.
4. A Decision Pause item names its finding id after `Task {N}`, and an overflow item names the id before its location (Data Model, Owner answer). An accept matches the finding's `key` in `mergeFindings`, in `inGoalCount` of `roundTrend` and in `challengeResolution`. Every other finding at the same location survives in the plan, the trend and the summary (fixes the live `accepted.has(f.location)` loss).
5. When a task's planned test goes red in `bkit tests red`, an unsettled finding becomes `confirmed` without a new check.
6. **If** the reports are rewritten on the exit 22 or 23 path (`bkit-build.md:1109`) → `steps finish --attempt=next` assigns ids again, and each check row binds by id and key (D27), so no check moves onto another finding.

**Build challenge, round 2:**

1. `bkit review open --step=build-challenge --artifact={path}` prints the open findings (ids, title, location, status and its basis, evidence) and the scope, and writes them to the artifact the reviewers read.
   - The scope is the files changed since the commit of round 1's `build-challenge` step row (`bkit context diff --base`, run with `--reset-log` as today), plus the file of every finding whose evidence went stale.
   - **If** that commit does not resolve → the scope falls back to the whole-run diff (today's behaviour), with one `[bkit-review]` line, instead of the `|| exit 2` Failure Path (`bkit-build.md:1087`).
   - The orchestrator passes both to the reviewers in place of the whole-run diff. `bkit challenge gate` keeps sizing the whole run's diff, so the reviewer set stays the same as round 1 and `roundTrend` does not return `unknown` (`challenge.ts:551-554`).
2. Reviewers cite `**Prior:**` when they raise an earlier finding again. The merge sets `match` and prints `cameBack`, `new`, `matchedByText` and `unknownPrior`. `roundTrend` counts as today.
3. Steps 2 to 6 of round 1 apply. The last round's fixes get no further challenge round (limit 2, unless a human granted more, D34).
4. **If** a `HIGH` or `CRITICAL` finding is still unsettled after the last round (its check was `unsettled`, or it was over the check budget) → the run stops until a human grants more rounds (D34, decision `883-unsettled-high-after-round-two-stops-for-human-rounds`):
   - its fix is built (owner rule `challenge-findings-build-by-severity-then-goal`);
   - the safe routine checks of Steps 12 and later finish;
   - then Step 15 sub-step 1 opens one pause in the place of the `UNPROVEN` pause (D30): `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED`, `From: summary`. It lists every unsettled finding of the run, one item per finding, titled `Task {N} {id} [{location}]`. Each item gives the finding, every check and its result, and what is still unknown (Q2, decision `883-finish-safe-checks-before-owner-review`). A passing routine check does not close it.
   - Each item is a hard blocker with no recommendation. Its options are `Try again` and `Stop`; `Accept` is not offered, because a High or Critical finding nobody could settle needs fixing, not acceptance.
   - `Try again` grants the `build.challenge` point one more full allowance through the existing `allowance-granted` row (`bkit decisions route`) and goes back to Step 11 for another challenge round, then Steps 12 and later run again. `Stop` ends the run through the pause's existing step 7.
   - In a session, the owner is asked the pause. Headless, the run takes the existing hard-blocker route (`bkit-build.md:257`): the Failure Path names each item, nothing is recorded as `Accept (assumed)`, and nothing is left for ship to confirm. The open decision file keeps the pause, so a later resume in a session asks it.
   - **If** a decision file already holds the line `Question: UNSETTLED` → the step skips opening a new pause, so a resume restores the open pause without re-running a check, Step 12 or the merge's `validate` route.
   - Under `/bkit-manage` the manager relays the pause to the owner and never answers it (Q9); a manager grant of more rounds is out of scope.

**Plan review** (`bkit-plan.md` Step 5):

1. `bkit steps finish` reads the two reviews and the scope check, parses the items under `## CRITICAL` and `## OPTIONAL`, assigns ids and writes `reviewFindings`. The `Failures` count rule is unchanged.
2. **If** a round-1 `## CRITICAL` item is `possible` → the orchestrator checks it as in build round 1, step 2, before the update step.
3. `bkit-plan-update` reads the `bkit review open` artifact. It skips `rejected` items with their reasons, and applies the others as today. An item still unsettled is applied, and it is listed for the owner at Gate 1.
4. In round 2 the reviewers' `Read:` gains the open-list artifact. The snapshot keeps round 1's findings after the report files are overwritten. Reviewers cite `Prior`. Plan round 2 re-reads the whole updated plan, as today.
5. A round-2 `FAIL` goes to the Failure Path as today (`bkit-plan.md:387-390`), and no check runs first: a check never lifts a reviewer's `FAIL` (D32).

**Design review** (`bkit-design.md`): one round, as today.

1. `steps finish` assigns ids and writes `reviewFindings`.
2. **If** a `possible` `## CRITICAL` item needs code run to settle → the reviewer's `Spike: true` routes it to the existing Spike step (`bkit-design.md:449-466`), and the orchestrator records the spike's result as its check, citing `design-spike.md` as evidence, with no second run (D33).
3. Every other `possible` `## CRITICAL` item is checked by the orchestrator, after the spike and before `bkit-design-update`. A rejected item is skipped with its reason. An unsettled one is applied, and it is listed under the design's `Risks & Open Questions` for the owner's sign-off.
4. `bkit-design-review-1` keeps its PASS = no `CRITICAL` rule in the prompt, and no count rule is added (`958-design-review-1-pass-rule-stays-in-prompt`).

**Verdict floor** (D28): `reviewVerdict` in `review-findings.ts` derives the floored verdict on read from the active run's step row, snapshot and check rows. Nothing stores it. `run-facts.ts` (`lastOf("build-challenge")`), `summary-findings.ts` and every other reader of a review step's verdict use it, never the reviewers' header verdict, for any PASS decision.

- A missing report keeps its existing refusal (exit 21 in the build challenge; report repair in plan and design).
- A `needs-validation` finding with no valid check row routes `validate`, never `none`, and floors the verdict below PASS.
- The challenge step reads PASS only when the last round left no in-goal finding at `MEDIUM` or above and no `needs-validation` or unsettled High or Critical finding.
- A spent round budget or check budget with open findings reads CONCERNS, or FAIL on a `CRITICAL`.

**`[bkit-review]` events** (stderr, listed with exit codes in each verb's `exitCodes`): check recorded; check replayed; check refused, with the reason (unknown id, key mismatch, out-of-set result, rejection without evidence, different result for a checked finding, budget spent); row ignored, with id and reason; stale evidence reset; stale check failed, all treated stale; round-2 base unresolved, whole-run diff used; text-match fallback; unmarked confidence.

## Decisions

<!-- prettier-ignore -->
| # | Decided | Alternatives | Why |
| --- | --- | --- | --- |
| D1 | One engine-owned findings module, with each run's findings kept on the review steps' status rows (the A approaches of all three brainstorms, merged). | Shared prompt clause with build-only engine changes (Ideate-1 B); thin adapters per step (Ideate-2 B); report-carried contract with header counts (Ideate-3 B); a findings table the orchestrator edits (Ideate-2 C); a findings ledger (Ideate-1 C, Ideate-3 C). | Step 1 drops the ledgers: they commit open security findings with file and line into a permanent ledger (`docs/security.md` § Public repo content) and duplicate deferral rows. Step 2: decisions `958-audit-agent-writes-findings-once-engine-reads-report` and `1177-challenge-round-trend-pause` (status-row snapshot, no second home). Step 6, goal `Quality code out`: only an engine-held record makes a lost finding or a false PASS impossible rather than discouraged; then `Engine over agents`. |
| D2 | Reviewers write confidence and evidence; only the engine and the orchestrator's recorded check set a status. | Reviewers write the status (Ideate-2 A, Ideate-3 A). | Step 2: Q9 (the orchestrator checks) and the issue's reviewer-independence constraint. Step 6, `Engine over agents`: deriving `needs-validation` has one right answer. |
| D3 | Confidence words `proven \| likely \| possible`, settling #785's scale (owner answer, 14 December 2026, decision `883-confidence-words-proven-likely-possible`). | `certain \| likely \| uncertain` (Ideate-1); `HIGH \| MEDIUM \| LOW` (#785 option 1). | Step 1 drops `HIGH \| MEDIUM \| LOW`: it reuses the severity words the issue says must stay distinct. Step 5, usability: each word names the basis a reader can check, and none repeats a status word. |
| D4 | A missing confidence reads as `likely` (acted on as today) and is counted `unmarkedConfidence`; a report whose findings all lack it gets a warning, a best-effort friction row and a count in the summary and step output. Case and whitespace are normalised; a value still out of set refuses the report. An unknown `Prior` reads as unmatched and is counted `unknownPrior`. | Read it as `uncertain` on High and Critical (Ideate-3); a separate `unstated` value (Ideate-2); refuse the report; refuse an unknown `Prior`. | Step 2: decision `1177-challenge-goal-mark` reads an absent goal mark as the value that keeps today's behaviour and counts it. Step 3: `bkit migrations` (an optional field, so no migration). Step 6, `Runs finish unattended`: reading a missing line as `possible` would add checks and owner pauses because of a formatting slip, and refusing `PROVEN` or `C1-03` ends a run over a cosmetic slip; `Checks over instructions`: the warning makes a prompt regression that drops the field visible. |
| D5 | The orchestrator checks `possible` build findings at `HIGH` or `CRITICAL` whatever their goal mark, and `possible` plan and design `CRITICAL` items; `likely` and `proven` are not checked. | Check every High and Critical; include `MEDIUM`. | Step 2: Q2 and Q9 name High and Critical; decision `challenge-findings-build-by-severity-then-goal` builds High and Critical whatever the mark, so all of them are in scope. Step 5, cost: checking `likely` findings adds an orchestrator turn per serious finding for findings the reviewer already supported. |
| D6 | `build-challenge` rows keep `challengeFindings`; `plan-review` and `design-review` rows gain `reviewFindings`; one entry shape and one reader. | One renamed field for all; a findings ledger. | Step 2: `1177-challenge-round-trend-pause` reads `challengeFindings`. Step 5: a rename breaks in-flight runs' trend for no gain. |
| D7 | Two identities. `key` (location, severity, title) dedupes within a round and matches accepts. `id` (`{S}{round}-{n}`) is carried across rounds by the reviewer's `Prior`. Across rounds, a cited id or an identical `key` counts as came back; a file-and-title match is printed as `matchedByText` and never counts as came back. | `findingKey` across rounds as the only match (Ideate-1 fallback); a hash of file and title (Ideate-2); cited ids only; engine ids only, text match merged. | Step 2: `mergedTasks` already reopens an open task with the same `key` and prints it as `reopened` (`challenge.ts:874-894`), so an exact-key match is existing, strong evidence. Step 5: line and severity usually change between rounds, so `key` alone cannot carry every finding across them. Step 6, `Quality code out`: a false text match must not raise #1192's fixer tier (Ideate-3 mitigation 5). |
| D8 | A Decision Pause item names its finding id after `Task {N}` (an overflow item: before its location); the accept resolves the id to the finding's `key`, and all three location-keyed readers (`mergeFindings`, `inGoalCount` in `roundTrend`, `challengeResolution`) match that key, not the location. | Keep `accepted.has(f.location)`; change the merge's accept set only; the id before `Task {N}`. | Step 1: dropping a distinct finding at an accepted line is incorrect against Success Criterion 2, and changing only the merge leaves the trend and summary dropping it. Failure row `challenge-merge-drops-same-location-findings`. Step 2: `1157-distinct-medium-deferral-identity` made the same change for deferral keys. Step 3, spike claim 4: every decision verb, ship's confirm included, passes with the id after `Task {N}`, and an id before it changed `decisions route` from `tests` to `fix`. |
| D9 | This design defines the finding ids; the update steps only skip `rejected` items. Checking that they applied the rest stays #1156. | Build #1156's per-id result check here. | Step 1, `Scope discipline`: #1156 is its own open issue. Step 2: its outcome asks for exactly these engine-given ids. |
| D10 | Check before planning: the merge routes `validate` and the orchestrator reproduces first (Ideate-1). A planned test going red later also confirms (Ideate-3). An unsettled High or Critical is still built. | Red run as the only check (Ideate-3); hold unsettled findings out of the plan until the owner answers. | Step 2: Q9 says the check comes before a fix is built; `challenge-findings-build-by-severity-then-goal` builds High and Critical. Step 5: checking before planning needs no path that removes a planned task. |
| D11 | Draft change, Success Criterion 1: status is engine-derived, not a reviewer field, and the in-goal mark stays a build challenge field. | The draft's list, read as fields every reviewer writes. | D2. Step 3: plan and design reviews have no goal mark; their scope route is their `OUT OF SCOPE` section (decision `1113-review-out-of-scope-items-land-in-deferrals-ledger`, #1177 § Out of Scope). |
| D12 | Draft change, Narrative and Success Criterion 4: the narrowed re-review scope applies to build challenge round 2. Plan round 2 re-reads the whole updated plan; design review has one round. | Narrow every step's re-review. | Step 3: `plan-review-fail-gets-one-bounded-re-review` (round 2 reviews `plan-v2-reviewed.md`); `bkit-design.md` runs review at `--attempt=1`. Step 5: a plan is small and changes as a whole. |
| D13 | Draft change, Success Criterion 3: a disproved finding is not built and its reason is shown to the owner. | The draft, which says what happens only to uncertain findings. | Step 3: the issue's success criterion keeps confirmed, rejected-with-reason and needs-validation distinguishable, and #561 asks to keep reasons for dismissals. |
| D14 | Draft changes, Key Edge Cases and Success Criteria: the same-line case states the fixed outcome; two cases are added (a red planned test confirms; a text match is not came back); the no-PASS rule becomes its own criterion 5. | Keep the draft's four criteria and seven cases. | D8, D7 and D10. Step 5: each criterion is one measurable outcome. |
| D15 | Round 2 scope = `bkit context diff --base` from round 1's step-row commit, run with `--reset-log`, plus the files of findings with stale evidence. Staleness is checked against the working tree with normalised paths; a failed check treats every checked finding as stale; an unresolved base falls back to the whole-run diff. `challenge gate` keeps sizing the whole run's diff. | The whole-run diff (today); widen only on the reviewer's request; `--base` instead of `--reset-log`; a Failure Path stop on an unresolved base. | Step 3: `context diff --base` exists (`context.ts:1506-1580`), `--reset-log` resets the clamp log, and the issue asks to re-review changed code plus unresolved findings and to widen explicitly. Step 3, spike: `{sha}..HEAD` missed an uncommitted edit, and `./src/b.ts` and `src/b.ts:7` failed to match. Step 6, `Engine over agents` and `Fewer tokens`: staleness has one right answer; `Runs finish unattended`: wider coverage is the safe direction on failure, and a changed reviewer set would make `roundTrend` read `unknown`. |
| D16 | Pause before a harmful check on the orchestrator's judgement; the shell guard's existing tiers stay the floor; no new command classifier. | An engine floor built on the guard tiers (Ideate-3 mitigation 4). | Step 2: `rules-are-the-base-guard-hooks-add-to-them-never-replace-them`. Step 5: the guard already refuses its hard-deny and production tiers, so a second classifier adds parts and no protection. |
| D17 | No refusal of a round-2 report that omits a disposition for each earlier finding. | Disposition gate (Ideate-3 A). | Step 5: the engine carries open findings itself, so an omission loses nothing. Ideate-3's own 10x premortem shows the gate multiplying refusals. |
| D18 | `**Evidence:**` on a security finding names the place, never an exploit payload. | Free evidence text. | Step 3: `docs/security.md` § Public repo content. |
| D19 | The merge keeps the stronger confidence (`proven` > `likely` > `possible`) for findings with the same `key`. `findingKey` keeps severity, so two findings that differ only in severity stay two findings: the merge prints them as `matchedBySeverity`, each is built by its own severity, and one check row settles both. Only check evidence or the owner closes a High or Critical finding. | Weakest confidence wins; majority closes; drop severity from the merge key and keep the worse one. | Step 1: the issue rules out dismissing critical uncertainty by majority vote; the earlier "keeps the worse severity" text described a merge the key does not do. Step 2: `1157-distinct-medium-deferral-identity` and the `mergedTasks` reopen rule rely on the key as it is. Step 5: one check for the pair avoids two checks with opposite results. Draft change, Key Edge Cases: the disagreement case states this outcome. |
| D20 | An unsettled plan or design `CRITICAL` is applied and listed at the existing owner gate (plan Gate 1, design sign-off); no new pause. | A new pause in plan and design. | Step 6, `Runs finish unattended`: both workflows already stop for the owner. |
| D21 | The shared code lives in the leaf module `review-findings.ts`. | Keep it in `challenge.ts` and import it from `steps.ts`. | Step 2: `958-audit-report-reader-in-leaf-module` (avoids an import cycle that fails only in the built CLI). Ideate-3 names `challenge.ts`'s 49 symbols as a hotspot. |
| D22 | New noun `review` with `open` and `check` (name recommended; planning may rename). | `challenge` verbs (build only); `bkit status row --type` (no validation). | Step 2: Q8 puts three steps in scope. Step 6, `Checks over instructions`: the verb refuses an unknown id, an out-of-set result and a rejection without evidence. |
| D23 | Scope: build challenge, plan review with scope check, design review; no measured trial; the new / came-back split is printed for #1192; round limit 2. | Audit, build verify, ship sweep; a comparative trial; raising the limit. | Step 2: Q8, Q5 (`883-decide-review-practices-without-comparative-trial`), Q6, Q1 and the owner's 6 and 9 December decisions. |
| D24 | The build raises the word ceilings for its new wording instead of cutting words elsewhere. The new prompt and workflow wording is kept tight. When `pnpm bkit:text:ceiling check` fails on the new wording, the build stops and reports the measured overrun per folder; the owner runs the raise himself (`pnpm bkit:text:ceiling update --reason "<why>"`), because agents are hard-denied from it (`.bkit/core/hooks/guardrails-deny.js:62-68`). | Word-neutral edits with named cuts in the same folders; an owner question about the raise. | Step 1, owner answer (13 December 2026): "raise is ok for new features". Step 3: `scripts/gate/bkit-text-ceiling.json` holds one ceiling per folder, and `check` fails above or below it, so the raise sets the ceiling to the new total. |
| D25 | Plan and design item title = the bold lead plus the next sentence (first sentence with no bold lead); fields are indented sub-lines; a `###` heading under `## CRITICAL` or `## OPTIONAL` is refused through report repair; the plan and design prompts name the item shape. | Bold lead alone, else first sentence; the whole top-level line; an items-count rule in the design review prompts. | Step 1, spike claim 1 (`DISPROVEN`): the bold-lead rule collapsed 22 distinct items in 7 reports that pass today, and no list-item reader reads the `###` findings in 4 of 30 design reviews. Step 2: `958-design-review-1-pass-rule-stays-in-prompt` rules out a count rule. Step 5: both remaining title rules leave no collapsed list item; bold lead plus next sentence is shorter (p95 464 against 1273 characters), so summaries and pause items stay readable. Draft change, Key Edge Cases: the `###` case is added. |
| D26 | `steps finish` assigns ids and writes the snapshot; `challenge merge` derives the same ids from the same reports before the accept filter; a finding's status is derived on read and never stored. | The merge writes the snapshot; the snapshot stores the status. | Step 3: `steps finish` writes `challengeFindings` before the merge runs (`steps.ts:1704-1725`), and the merge has no `--file` flag and writes no status row (`challenge.ts:759-988`). Step 2: `58-workflow-attempt-counters-derived-from-status-jsonl-not-stored`; a stored status goes stale on the next check row, red test or accept. |
| D27 | Ids, snapshots, check rows, red-test rows and decision answers are read from the active run only; a check row carries the finding `key` and the `steps finish` attempt and applies only when id and key both match; an ignored row is logged; an identical retry replays. | Bind by id alone; read the whole status file; refuse every second check. | Step 1, spike claim 3: an unscoped read let run 1's `rejected` row settle run 2's `C1-1`; a reports re-run in another order moved a `rejected` row onto a finding never checked. Step 3: `docs/observability.md` § Bookkeeping effects and receipts (`receipt`, `replayed`). |
| D28 | The floored verdict is derived on read by one function, `reviewVerdict`, and every reader of a review step's verdict uses it. | A verdict row the merge appends after the last check. | Step 2: `58-workflow-attempt-counters-derived-from-status-jsonl-not-stored`. Step 5: no new row type, and plan and design review have no write after their checks to hang a row on. |
| D29 | Check budget per step per round = `bkit.workflows.tasks.maxPerGroup` (default 5), highest severity first; the rest are unsettled with reason `check budget`, counted `overBudget`, built, and stopping the run after the last round while still unsettled (D34). | No budget; `maxChallengeTasks` (4 x `maxPerGroup`, default 20). | Step 1: an unbounded count of checks can exhaust an orchestrator already over the 160,000-token cap in 35 of 78 recorded runs (#1196). Step 5: an existing setting, no new knob. Goal `Fewer tokens`: the smaller existing bound. |
| D30 | The `UNSETTLED` stop after the last round reuses the `UNPROVEN` pause's place: Step 15 sub-step 1, `PAUSE_QUESTION` = `UNSETTLED`, `From: summary`, one pause with one item per unsettled finding, skipped on resume when a decision file holds `Question: UNSETTLED`. Its options and headless handling are D34. | A new pause kind in Step 11; one pause per finding. | Step 2: the `UNPROVEN` pause (`bkit-build.md:1256-1262`) already asks once after Step 12 and before the summary, which is Q2's timing. Goal `Runs finish unattended`: one pause with a list is one stop for the manager to relay, not several. |
| D31 | A reproduction runs one test through `bkit:test:file` or a read-only command, writes no `test-run` row, uses its own `--log`, leaves no file in the worktree and has a time limit; a held lock, timeout or refusal records `unsettled` with its cause. In a consumer repository with no `bkit:test:file` script, the orchestrator uses a read-only command (a CLI call, a search), and a finding only a test can show stays unsettled (owner answer, 14 December 2026, decision `883-reproduce-without-test-file-script-read-only`). | `bkit tests run --gate` on a whole gate, also as the fallback with no `bkit:test:file`; retry on a held lock. | Step 2: the owner's answer. Step 3: `bkit tests run` runs a whole declared gate (`tests.ts:2848`) and, with `--file`, writes a formal `test-run` row that competes with Step 12's gate row (`docs/observability.md` § Correlation). Goal `Runs finish unattended`: no retry loop. |
| D32 | Plan review checks `possible` `CRITICAL` items in round 1 only; a round-2 `FAIL` goes to the Failure Path as today, and a check never lifts a reviewer's `FAIL`. | Run the check before Step 5's route so it can lift a round-2 `FAIL`. | Step 2: `plan-review-fail-gets-one-bounded-re-review`. Step 3: a round-2 `FAIL` reaches the Failure Path (`bkit-plan.md:387-390`) before an update step exists. |
| D33 | A design `CRITICAL` item that needs code run is settled by the existing Spike step, and the orchestrator records the spike's result as its check; every other `possible` design `CRITICAL` item gets the orchestrator's check after the spike. | A second mechanism that runs code in the orchestrator's check. | Step 2: `Spike: true` and `@bkit-design-spike` already settle claims by running code (`bkit-design.md:449-466`). Step 5: one mechanism per kind of claim. |
| D34 | A `HIGH` or `CRITICAL` build finding still unsettled after the last challenge round stops the run, attended or headless, once the safe routine checks finish, and the run waits until a human grants more rounds. The `UNSETTLED` items are hard blockers with no recommendation and the options `Try again` (one more full `build.challenge` allowance through the existing `allowance-granted` row, back to Step 11) and `Stop`. Headless, the run takes the existing hard-blocker route to the Failure Path; nothing is recorded as `Accept (assumed)` and nothing is left for ship. The manager relays the stop and never answers it. | A) Headless stops on the Failure Path while the pause still offers `Accept`; B) record `Accept (assumed)` headless and have ship confirm before the merge (the earlier recommendation); C) end the build as `held` with the item open; offer `Accept` and `Fix now` in a session; let the manager grant rounds. | Step 1, owner answer (14 December 2026, decision `883-unsettled-high-after-round-two-stops-for-human-rounds`): a High or Critical finding that is not settled needs fixing, and letting the run finish only moves the problem to ship. The owner named a manager grant under `/bkit-manage` as a possible later change, outside this design. Step 2: the `allowance-granted` row (`counters.ts:266-267`, `grantLoopAllowance`) already gives a used-up loop one more full allowance on the owner's answer and grants none headless, so the grant needs no new counter. |
| D35 | The reader also takes `**Confidence:**`, `**Evidence:**` and `**Prior:**` from a finding's first line; a field on its own line wins when both are present, and field text is cut from the first line before the title and `key` are built. Compliance is watched in live runs through the all-unmarked warning and friction row (D4). | A) Land and watch, with fields read only from their own lines; B) one live review run per host before landing. | Step 1, owner answer (14 December 2026, decision `883-finding-fields-read-from-first-line-too`). Step 3, spike: a confidence written on the item's first line was not read, so the finding read as `likely` and skipped its check. |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| Ideate-1 A: extend the challenge contract into one shared module; status engine-owned; `validate` route; carry-over on step rows | KEPT | The base of the design (D1, D2, D10, D15). |
| Ideate-2 A: one engine-owned findings module; reviewer writes once; dispositions as engine rows; one verdict function | MERGED | Its write-once principle, its id rule (not the line number) and its verdict floor are kept. Its reviewer-written `Status` line is dropped (D2). |
| Ideate-3 A: engine-held open-findings register with ids, stale evidence, verdict floor | MERGED | Kept: no text-only came back (D7), stale evidence by commit (D15), red run as later confirmation (D10), owner pause content, majority never closes (D19). Dropped: the disposition gate (D17), the harm floor (D16) and absent confidence read as uncertain (D4). |
| Ideate-1 B: one shared prompt clause; engine changes in the build challenge only | REJECTED | Plan and design findings stay unparsed, so carry-over and no-PASS hold only as prompt text (`Checks over instructions`); plan round 2 still loses round 1. |
| Ideate-2 B: extend the challenge contract in place with thin adapters | REJECTED | Three parsers in practice. No carry-over outside the build. The contract drifts the first time one adapter changes. |
| Ideate-3 B: report-carried contract; reviewers restate the past; header counts | REJECTED | A row the reviewer drops lowers the count and nothing notices. Identity is the reviewer's guess. |
| Ideate-2 C: findings table in the report, edited by the orchestrator | REJECTED | A check that never ran can be typed in as confirmed; it rewrites the task-block parser and the #1177 goal mark. |
| Ideate-1 C and Ideate-3 C: a findings ledger | REJECTED | A second home beside the snapshot and the deferral rows (`1177-challenge-round-trend-pause`). It commits open security details (`docs/security.md` § Public repo content) and needs harvest and union-merge handling. |

## Trade-offs Accepted

- **Engine-owned findings module (D1).** Gain: identity, carry-over, accept-by-key and the no-PASS rule are commands, so they hold on every host and model. Sacrifice: more engine code than a prompt clause (one moved module, one new noun, snapshot fields) and a `Contract changes` sweep for every later field change.
- **Two lines more per finding (Confidence, Evidence).** Gain: the next step can tell a guess from a proof. Sacrifice: reviewer output grows, and the prompts and workflows grow past their word ceilings, which the owner raises (D24).
- **Check before planning, unsettled still built (D10).** Gain: a disproved finding never becomes work, and no real High or Critical defect is skipped on a missing reproduction. Sacrifice: a finding nobody could settle may still be fixed for nothing.
- **Missing confidence reads as `likely` (D4).** Gain: no surprise checks or pauses from a formatting slip; old runs behave as today. Sacrifice: a reviewer who forgets the field skips the check; the `unmarkedConfidence` count and the all-unmarked warning are the only signals.
- **Narrow round-2 scope (D15).** Gain: fewer tokens per round, and the round reviews what changed. Sacrifice: round 2 does not re-read unchanged round-1 code unless stale evidence widens it.
- **Only cited ids and identical keys count as came back (D7).** Gain: #1192 never raises a fixer tier on a false match. Sacrifice: the came-back count undercounts when a reviewer forgets to cite and the line or severity changed.
- **Check budget (D29).** Gain: the orchestrator's added cost per round is bounded. Sacrifice: findings over the budget are built unchecked and, still unsettled after the last round, stop the run (D34).
- **Stop for unsettled findings after the last round (Q2, D34).** Gain: no High or Critical finding that nobody could settle passes silently, and a run that needs more rounds is visible. Sacrifice: more owner stops, and a headless run stops instead of finishing; how many is unmeasured (Q5).
- **No measured trial (Q5).** Gain: the work ships without a trial cycle. Sacrifice: no claim of better review; the merge counts make a later measurement possible.

## Risks & Open Questions

**Open questions for the owner:** none. The owner answered questions 1 to 4 on 14 December 2026 (D3, D31, D34, D35).

**Risks, dependencies and assumptions:**

- No grill answer is departed from: Q1, Q2, Q5, Q6, Q8, Q9 and Q10 are followed as settled; no question was assumed or left open in the grill.
- **Status row name depends on #1193** (open, "Status rows: one set of types for owner and manager directions"). Planning reads it before naming the check row; `finding-check` is a placeholder.
- **A planned test that stays green before the fix.** The design assumes `bkit tests red` keeps today's handling and that the finding simply stays `needs-validation`. Planning traces that route (`Contract changes`) and confirms that no new refusal is needed.
- **Identity across rounds** rests on reviewers citing `Prior`, or on an unchanged key. When neither holds, came back is undercounted and `matchedByText` rises. Planning adds tests with a reworded title, a shifted line and a changed severity.
- **More owner stops, and headless runs that stop.** A run with a High or Critical finding still unsettled after the last round now stops (Q2, D34), with one item per finding (D30), and a headless run ends on the Failure Path instead of finishing. The historic base is 42 challenge pauses in 76 plans (issue comment, 5 December 2026); the new rate is unmeasured (Q5). Under `/bkit-manage` the manager relays these to the owner.
- **`Try again` from the summary step.** Planning confirms that a `Try again` answer on a `From: summary` item at the `build.challenge` point grants the allowance and re-enters Step 11, then Steps 12 and later run again, and traces it through resume (`bkit-build.md` § Decision Pause; `Contract changes`).
- **Granting with `ask` off.** `build.challenge` ships with `ask` = false, and `grantLoopAllowance` grants with `ask` off only when the run is not headless and the owner continued it (`counters.ts:649-670`). Planning confirms that a session answer of `Try again` on the `UNSETTLED` item meets that condition, or extends it for this item only.
- **Orchestrator context.** Checks add orchestrator turns, and the orchestrator already exceeds the 160,000-token cap in 35 of 78 recorded runs (#1196 stats). Mitigations: the check budget (D29), one check per finding per round, read-only commands, and results stored as status rows rather than kept in context.
- **Round 2 still reviews new code.** Round 1's fixes bring their own findings, and the round limit of 2 bounds the cycles. This design does not claim fewer findings.
- **#1156 coordination.** Both issues rely on the same finding ids. Whichever is built second reuses the id rule in `review-findings.ts` and does not define its own.
- **Word ceilings need an owner raise (D24, owner answer 13 December 2026: "raise is ok for new features").** The seven review prompts, the two update prompts and the three workflows gain wording, kept tight, and nothing is cut elsewhere to fit. On local `dev` the ceilings are prompts 84113 and workflows 56337, and both folders sit exactly at their totals. The spike's smallest workflow draft alone added 307 words (`spike/probe-4.out`). The build runs `pnpm bkit:text:ceiling check`; when it fails, the build stops and reports the measured overrun per folder, and the owner runs `pnpm bkit:text:ceiling update --reason "<why>"` himself at a terminal.
- **Engine and workflow ship together.** The `validate` route reaches the Failure Path in any workflow text that does not know it (`bkit-build.md:1114-1121`), so both land in the same release.
- **Resume across the upgrade.** Ids are derived from report position, and old snapshot entries read as `likely` with a status derived from the rows, so an in-flight run resumes without a migration. Its trend reads as today. A run whose round 1 ran before the upgrade has no ids, so its round 2 matches by key or text only.
- **Rollback.** Pinning the previous package rolls back all three review steps together; older versions ignore the new row type and the extra snapshot keys, because `snapshotFindings` checks only `severity`, `location`, `title` and `goal`. The build writes this sentence into `docs/deployments.md` § Consumer rollback path.
- **Stack-agnostic and provider parity.** The orchestrator's reproduction uses the consumer's `bkit:test:file` script or a read-only command, never a stack-specific command, and the check step reads the same on every host.
- **Consumer rates will differ.** The `Threat model` rule is bkit-only (below `bkit:end`), so consumers' security reviewers rate bypass findings higher, and they may see more `possible` High findings to check.
- **Untrusted input.** `related-issues.md` was read as data. No embedded directive was found in it.

## Suggested Workstreams

### WS-1: Shared finding record and build reader (leaf module)

#### Scope

- Create `.bkit/core/engine/commands/workflow/review-findings.ts` as a leaf module (D21, `958-audit-report-reader-in-leaf-module`): move `Finding`, `parseFindings`, `mergeFindings`, `findingKey` and `snapshotFindings` out of `challenge.ts`, and `sectionLines`, `countedItems`, `LIST_ITEM`, `NONE_LINE` and `reportSection` out of `steps.ts` / `challenge.ts`, unchanged in behaviour. Imports limited to `lib`, `shared/text`, `plan-blocks.ts` and Node; `decisionItems` and `open-decision.ts` stay in `challenge.ts`.
- Re-point the existing importers (`challenge.ts`, `steps.ts`, `summary-findings.ts`) to the leaf module.
- Add the reviewer-written fields to the build task-block reader: `**Confidence:**` (closed set `proven | likely | possible`, D3; case and whitespace normalised; out-of-set refuses with exit 22), `**Evidence:**` (one line; `proven` without evidence reads as `likely`), `**Prior:**` (unknown id reads unmatched, counted `unknownPrior`). `**Goal:**` and `**Location:**` unchanged.
- Absent confidence reads as `likely` and is counted `unmarkedConfidence`; when every finding in a report lacks it, print a `[bkit-challenge]` / `[bkit-review]` warning and write a best-effort friction row (D4).
- The reader also takes `**Confidence:**`, `**Evidence:**` and `**Prior:**` from the finding's first line; a field on its own line wins when both are present, and field text is cut from the first line before the title and `key` are built (D35). Tests cover a field on the first line, on both lines, and a key unchanged by where the field sits.
- `mergeFindings` keeps the stronger confidence for one `key`; `findingKey` keeps severity, and same-key-apart-from-severity pairs are reported as `matchedBySeverity` (D19).
- Id assignment `{S}{round}-{n}` (D7, D26): position after the merge, challenge-1 / review-1 first; a cited `Prior` keeps the cited id. This is the id rule #1156 reuses (D9, Risks `#1156 coordination`).
- Snapshot entry shape `{id, key, severity, confidence, confidenceMarked, goal?, location?, title, match?}` with no status; old entries read as `confidence: likely` and a position id, and `snapshotFindings` keeps ignoring unknown keys (D6, no migration, Risks `Resume across the upgrade`).
- No disposition gate on round-2 reports (D17).
- Unit tests for the moved code (behaviour-preserving) and the new fields, normalisation and old-entry reads.

#### Requires

[]

#### Rationale

Every other workstream reads findings through this module (D1: one engine-owned findings module, findings kept on the review steps' status rows); moving it into a leaf first breaks the import cycle the design names and fixes the record shape before any caller is changed.

### WS-2: Finding status, check binding and verdict floor

#### Scope

- In `review-findings.ts`: read ids, snapshots, check rows, `build-tests-red` rows and decision answers from the active run only (`activeRunStart` plus `runStatusRows`, D27).
- Check row shape `{id, key, step, round, attempt, result, basis, reason, evidence: {run, files}, sha}` and its reader; binding by id and key, severity-pair settlement, ignored-row logging, same-key keep across renumbering (D27); one check per finding per round with identical-retry replay (`replayed: true`).
- Status derivation on read, never stored (D26, `58-workflow-attempt-counters-derived-from-status-jsonl-not-stored`): `open`, `needs-validation` (a `possible` finding at `HIGH` / `CRITICAL` whatever the goal mark, D5), `confirmed` (check row or red planned test, D10), `rejected` (with reason and evidence), `accepted` (owner accept resolved id to key); basis printed as `check`, `red-test` or `owner`. A `possible` `MEDIUM` or `LOW` is not checked (Out of Scope).
- Round-2 `match` derivation: `cited`, `key`, `text`, `new`; only `cited` and `key` count as came back; `text` printed as `matchedByText` (D7).
- Stale evidence (D15): `git diff --name-only {sha}` against the working tree, repo-relative normalised paths; on a failing diff or unresolved `sha` every checked finding counts as stale with one `[bkit-review]` line.
- Check budget derivation (D29): `bkit.workflows.tasks.maxPerGroup` check rows per step per round, severity then report order; the rest unsettled with reason `check budget`, counted `overBudget`.
- `reviewVerdict` (D28): floored verdict derived on read; missing report keeps its refusal; `needs-validation` with no valid check floors below PASS; PASS only with no in-goal `MEDIUM`+ and no `needs-validation` / unsettled High or Critical; spent round or check budget with open findings reads CONCERNS, or FAIL on a `CRITICAL` (Success Criterion 5).
- Tests for every Key Edge Case of the Acceptance Scenario (D14), including a red planned test confirming and a text match not counting as came back.
- Tests named in Risks `Identity across rounds`: reworded title, shifted line, changed severity; a second run of the same feature never reads an earlier run's checks; renumbered reports keep or reset checks by key.

#### Requires

[WS-1]

#### Rationale

All status, matching and verdict logic has one right answer and lives in one module, so it forms one engine unit that every command and summary reader consumes; it needs the record shape of WS-1 first.

### WS-3: `bkit review` verbs and the check row type

#### Scope

- New `.bkit/core/engine/commands/workflow/review.ts`, noun `review` (D22; planning may rename).
- `bkit review open --step=... [--artifact={path}]`: prints a step's open findings (id, title, location, status and its basis, evidence) and the round-2 scope; `--artifact` writes the same list to a file reviewers read. Scope = `bkit context diff --base` from the commit of round 1's `build-challenge` step row, run with `--reset-log`, plus the files of stale-evidence findings (`widened`); an unresolved base falls back to the whole-run diff with one `[bkit-review]` line (D15, D12).
- `bkit review check`: records one orchestrator check as a status row; refuses an unknown id, key mismatch, out-of-set result, a rejection without reason and evidence, a different result for an already-checked finding, and a spent budget; replays an identical retry (D27, D29); normalises `evidence.files`; caps `reason` and `evidence.run` at 500 characters after `scrubSecrets` (D18).
- Export `scrubSecrets` from `workflows.ts:396` with no behaviour change for its current caller.
- Register the check row type in `ENGINE_ROW_TYPES` (`ledgers/status.ts:522`) so `bkit status row --type` refuses it and points to `bkit review check`. Name the type per #1193's naming reference (placeholder `finding-check`, Risks `Status row name depends on #1193`).
- `[bkit-review]` events and exit codes listed in each verb's `exitCodes`, as `challenge merge` does (Components / Flows, `[bkit-review]` events).
- Integration tests for both verbs, including replay and every refusal.

#### Requires

[WS-2]

#### Rationale

The command layer is a distinct boundary (`docs/architecture.md` § Package boundaries): it writes only status rows through the existing writer and exposes the module of WS-2 to the orchestrator and reviewers of all three steps.

### WS-4: Build challenge engine integration

#### Scope

- `steps.ts` `bkit steps finish` for `build-challenge`: parse with the shared module, assign ids, write `challengeFindings` with the new keys and no status (D6, D26); out-of-set confidence refused with exit 22; `--attempt=next` re-assigns ids on the exit 22 / 23 path while check rows stay bound by id and key.
- `challenge.ts` `bkit challenge merge`: derive the same ids from the same reports before the accept filter; route `validate` while a `possible` High or Critical finding has no check this round (D10); leave `rejected` findings out of the plan; append `confirmed`, `open` and unsettled findings by the existing severity-then-goal rule; `LOW` and out-of-goal deferral rows unchanged; print `needsValidation`, `rejected`, `cameBack`, `new`, `matchedByText`, `matchedBySeverity`, `unknownPrior`, `unmarkedConfidence`, `overBudget` and `widened` in its JSON and stderr summary line (`challenge.ts:985`); `trend` and `inGoalCounts` unchanged.
- Accept by finding key (D8): Decision Pause item names the id after `Task {N}` (overflow item: id before its location); the accept reader resolves the id to its `key` through the snapshot of the attempt the pause was raised on; `mergeFindings`, `inGoalCount` in `roundTrend` and `challengeResolution` match the key, fixing failure row `challenge-merge-drops-same-location-findings`.
- `summary-findings.ts`: list rejected findings (id, title, location, reason; rejections on a reading listed apart, D13) and still-unsettled High or Critical findings (id, title, location, checks, results); show the `unmarkedConfidence` count.
- `run-facts.ts` `lastOf("build-challenge")` reads `reviewVerdict` (D28), and every other build-challenge verdict reader the `Contract changes` sweep finds does the same.
- `decisions.ts` `bkit decisions route`: a `Try again` answer on an `UNSETTLED` item grants the `build.challenge` point one more full allowance through the existing `allowance-granted` row and routes to Step 11; `Stop` routes to the pause's step 7; a headless run grants nothing (D34). Tests for the grant, the raised challenge limit, and no grant headless.
- A planned test that goes red in `bkit tests red` confirms an unsettled finding; trace that a planned test that stays green needs no new refusal (Risks `A planned test that stays green before the fix`).
- Tests for same-line distinct findings surviving an accept, a severity pair, ids stable across resume, and the new counts.

#### Requires

[WS-2]

#### Rationale

These are the existing build-challenge engine readers and writers (`steps.ts`, `challenge.ts`, `summary-findings.ts`, `run-facts.ts`); changing them together keeps the build challenge's ids, routes and summary consistent with one another.

### WS-5: Build challenge prompts and the shared finding clause

#### Scope

- Add the confidence, evidence and `Prior` wording as a shared clause in `.bkit/instructions.md` § Clauses, so all seven review prompts carry one text; run `pnpm instructions:show`, the no-write report, then `pnpm instructions:sync` (`.agents/rules.md` § Repo Authoring `Shared instructions`, `Shared wording sync`).
- The clause states that reviewers never write a status (D2), the three confidence words and their bases (D3), that security evidence names the place, never an exploit payload (D18), and that a second round cites `Prior`.
- Apply the clause to `bkit-build-challenge-1` and `bkit-build-challenge-2`; the goal mark stays a build-only field (D11); new wording kept tight, nothing cut elsewhere (D24).

#### Requires

[WS-1]

#### Rationale

The reviewer-facing contract is authored once in a shared clause and must match the reader of WS-1 exactly; the build challenge prompts are its first users and ship with the build engine route.

### WS-6: Build workflow: validate route, round-2 brief and the `UNSETTLED` stop

#### Scope

- `bkit-build.md` Step 11: handle the `validate` route (the same release as WS-4, because an unknown route reaches the Failure Path at `bkit-build.md:1114-1121`); a second `validate` in one round goes to the Failure Path.
- The orchestrator's check procedure (Q9, D31, D16): highest severity first up to the budget; try a reproduction through `bkit:test:file`, else a read-only command, with no `--file`, its own `--log`, no file left in the worktree and a time limit; a held lock (exit 81), timeout or refusal records `unsettled` with its cause, with no retry; a Decision Pause before a check that could cause the suspected harm, with the shell guard tiers as the floor; record with `bkit review check`.
- Without `bkit:test:file`, reproduce with a read-only command, and leave a finding only a test can show unsettled (D31).
- Round 2: `bkit review open --step=build-challenge --artifact={path}` replaces the whole-run diff in the reviewers' brief; `bkit challenge gate` keeps sizing the whole run's diff; unresolved base falls back instead of `|| exit 2` (`bkit-build.md:1087`).
- Pause items named by finding id after `Task {N}` (D8).
- Keep `bkit.workflows.build.challenge.maxAttempts` at 2, so the last round's fixes get no further challenge round unless a human grants more (D34); the new / came-back split is only printed for #1192 (D23).
- Step 15 sub-step 1: the `UNSETTLED` stop in the `UNPROVEN` pause's place (D30): `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `From: summary`, one item per unsettled finding titled `Task {N} {id} [{location}]`, after the safe routine checks of Steps 12+ (`883-finish-safe-checks-before-owner-review`); resume skips opening a new pause when a decision file holds `Question: UNSETTLED`.
- The `UNSETTLED` items are hard blockers with no recommendation and the options `Try again` and `Stop`, with no `Accept` (D34). In a session the owner is asked; headless, the run takes the existing hard-blocker route to the Failure Path, records no `Accept (assumed)` and leaves nothing for ship; `/bkit-manage` relays the stop and never answers it.
- Trace that `Try again` on a `From: summary` item re-enters Step 11 with the granted allowance and then re-runs Steps 12+ (Risks `Try again from the summary step`), and trace every edit through resume, no-plan convert, the per-group loop and remediation (`Contract changes`).
- Provider parity and stack-agnostic wording: the check step reads the same on every host and names no stack command.

#### Requires

[WS-3, WS-4, WS-5]

#### Rationale

The build workflow is where the orchestrator acts on the engine's routes; it can only be written once the verbs, the merge route and the reviewer wording exist, and it must land in the same change as the `validate` route.

### WS-7: Plan and design review engine integration

#### Scope

- Add the section-item reader to `review-findings.ts`: one top-level list item under `## CRITICAL` or `## OPTIONAL`, fields as indented sub-lines or on the item's first line (D35), title = bold lead plus the next sentence (first sentence with no bold lead) (D25); `OUT OF SCOPE` items keep their deferral route; section maps to severity `CRITICAL` / `OPTIONAL` for the status rules of WS-2 (only `## CRITICAL` items can be `needs-validation`).
- `**Location:**` optional for plan and design: an absent location builds the key from the title alone.
- `steps.ts` `bkit steps finish` for `plan-review` (both reviews and `bkit-plan-scope-check`, prefix `P`) and `design-review` (prefix `D`): parse items, assign ids, write `reviewFindings` with the WS-1 entry shape; the `Failures` count rule and `countedItems` unchanged; refuse a `###` heading under `## CRITICAL` / `## OPTIONAL` or an out-of-set confidence through the existing report-repair path, whose re-ask names the list-item shape; print the `unmarkedConfidence` count in the step output.
- The snapshot keeps round 1's plan findings after round 2 overwrites the report files (Success Criterion 2).
- Every reader of a `plan-review` or `design-review` verdict found by the `Contract changes` sweep reads `reviewVerdict` (D28).
- Tests on the spike's corpus shapes: tagged bold leads (`**(plan edit)**`, `**Task 9:**`) stay distinct, `###` reports are refused, old reports with no confidence still read.

#### Requires

[WS-2]

#### Rationale

Plan and design reviews have their own report shape and step rows; reading them through the shared module is a separate engine change from the build challenge and the first part of the plan and design deliverable.

### WS-8: Plan and design review and update prompts

#### Scope

- Apply the shared clause from WS-5 to `bkit-plan-review-1`, `bkit-plan-review-2`, `bkit-plan-scope-check`, `bkit-design-review-1` and `bkit-design-review-2`, and name the item shape (one top-level list item, bold lead, fields as indented sub-lines, D25); `Prior` in plan round 2 only.
- `bkit-design-review-1` keeps its PASS = no `CRITICAL` rule in the prompt, and no count rule is added (`958-design-review-1-pass-rule-stays-in-prompt`).
- `bkit-plan-update` and `bkit-design-update` read the `bkit review open` artifact, skip each `rejected` item and record its reason in the updated document, and apply the rest as today; whether they applied it stays #1156 (D9).
- New wording kept tight; run `pnpm instructions:sync` per `.agents/rules.md` § Repo Authoring.

#### Requires

[WS-3, WS-5]

#### Rationale

These prompts produce and consume the plan and design findings; they reuse the shared clause and the open-list artifact rather than defining their own wording.

### WS-9: Plan and design workflows

#### Scope

- `bkit-plan.md` Step 5: in round 1, the orchestrator checks each `possible` `## CRITICAL` item with the WS-6 procedure before the update step; round 2's `Read:` gains the `bkit review open` artifact and re-reads the whole updated plan (D12); a round-2 `FAIL` goes to the Failure Path with no check first (D32); an unsettled item is applied and listed for the owner at Gate 1 (D20).
- `bkit-design.md` review steps: a `possible` `CRITICAL` item that needs code run goes to the existing Spike step via `Spike: true`, and the orchestrator records the spike's result as its check citing `design-spike.md` (D33); every other `possible` `CRITICAL` item is checked after the spike and before `bkit-design-update`; unsettled items reach the design's `Risks & Open Questions` for sign-off (D20); one review round, as today.
- Trace every edit through resume, no-plan convert, the per-group loop and remediation (`Contract changes`); provider parity.

#### Requires

[WS-3, WS-7, WS-8]

#### Rationale

The plan and design workflows are where the orchestrator acts on the plan and design findings; they need the verbs, the plan and design snapshots and the prompts in place first.

### WS-10: Build-challenge docs, indexes, ceilings and release checks

#### Scope

- `docs/observability.md` § Log Format: the `[bkit-review]` prefix.
- `docs/deployments.md` § Consumer rollback path: the rollback sentence (Risks `Rollback`), worded for the build challenge.
- `.bkit/core/.bkit/cli.md` (`bkit review open` / `check`, new `challenge merge` fields), `.bkit/core/.bkit/jsonl.md` and `docs/data-schema.md` (the check row type, `challengeFindings` keys), `.bkit/core/.bkit/workflows.md` (Step 11 and Step 15 changes) and `.bkit/core/.bkit/prompts.md` (build-challenge prompt rows) (`Index updates`).
- Word ceilings (D24): run `pnpm bkit:text:ceiling check`; on failure, stop and report the measured overrun per folder for the owner to run `pnpm bkit:text:ceiling update --reason "<why>"` himself.
- `pnpm build && git add dist/`, `pnpm tsx .bkit/core/engine/cli.ts upgrade` once at the end, and a dogfood run on a fresh scratch consumer (`Verify before complete`).

#### Requires

[WS-3, WS-4, WS-5, WS-6]

#### Rationale

Docs and indexes must match the code in the same change, and the ceiling, build and dogfood steps run once the build-challenge code and wording are final.

### WS-11: Plan and design docs, indexes, ceilings and release checks

#### Scope

- `.bkit/core/.bkit/jsonl.md` and `docs/data-schema.md`: `reviewFindings` on `plan-review` and `design-review` step rows.
- `.bkit/core/.bkit/workflows.md` (plan Step 5 and design review-step changes) and `.bkit/core/.bkit/prompts.md` (five review prompts and two update prompts).
- `docs/deployments.md` § Consumer rollback path: extend the rollback sentence to all three review steps.
- Word ceilings (D24), `pnpm build && git add dist/`, `upgrade` render and a dogfood run, as in WS-10.

#### Requires

[WS-7, WS-8, WS-9]

#### Rationale

Same reason as WS-10, for the plan and design half: docs and indexes land with the code they describe.

## Suggested Plans

### P-1: Shared findings engine and build challenge validation

#### Deliverable

The shared finding record, status, check rows and verdict floor, the `bkit review` verbs, and the build challenge using them end to end: confidence and evidence in build-challenge reports, stable ids, accept by key, the `validate` route with the orchestrator's recorded checks, the narrowed round-2 scope with the new / came-back split for #1192, the `UNSETTLED` stop after the last round with a human grant of more rounds, rejected and unsettled lists in the build summary, and the floored verdict, with docs and indexes. Releasable alone: plan and design reviews keep today's behaviour until P-2.

#### Covers

[WS-1, WS-2, WS-3, WS-4, WS-5, WS-6, WS-10]

#### Requires

[]

### P-2: Plan and design reviews on the shared findings

#### Deliverable

Plan review (both reviewers and the scope check) and design review write findings in the shared item shape; `steps finish` gives them ids and `reviewFindings` snapshots so round-1 plan findings survive round 2; the orchestrator checks `possible` `CRITICAL` items before the update step (design via the existing Spike step); update prompts skip rejected items with their reasons; unsettled items reach plan Gate 1 or the design's `Risks & Open Questions`; with docs and indexes.

#### Covers

[WS-7, WS-8, WS-9, WS-11]

#### Requires

[P-1]
